/*
 * Lemonmath classroom API (Cloudflare Worker + D1).
 *
 * Teachers sign up with Google or with email and a password. The browser hashes the password with PBKDF2, the
 * server keeps HMAC(PEPPER, that hash), and a recovery code is shown once at password sign-up.
 * Classes hold a list of students, each with a 4-digit personal code. An assignment is a snapshot of questions from
 * the site's question bank, open to one class between open_at and close_at. The server decides the time: answers that
 * reach it after the deadline are refused, except answers locked on the student's phone before the deadline and sent
 * within GRACE (no connection at the time); those are marked late.
 *
 * Routes (JSON in, JSON out):
 *   POST /v1/auth/signup | /v1/auth/login | /v1/auth/recover | /v1/auth/logout
 *   POST /v1/auth/google (exchange a Google authorization code for a teacher session)
 *   GET  /v1/me            DELETE /v1/me (removes the account and everything in it)
 *   GET  /v1/classes       POST /v1/classes        GET|PATCH|DELETE /v1/classes/:id
 *   GET  /v1/classes/:id/assignments              POST /v1/assignments
 *   GET  /v1/classes/:id/report
 *   POST /v1/classes/:id/student-report-link    POST /v1/student-report
 *   POST /v1/student-report/lookup    POST /v1/student-report/refresh
 *   GET|PATCH|DELETE /v1/assignments/:code        POST /v1/assignments/:code/reset
 *     (PATCH: title, open_at, close_at, duration_min, late_min (tests), show_key, require_pin, shuffle, track_away, close_now)
 *   GET  /v1/hw/:code      POST /v1/hw/:code/start   PUT /v1/hw/:code/save   POST /v1/hw/:code/submit   POST /v1/hw/:code/result
 *   POST /v1/hw/:code/join (a student types their own name, when the class allows it)
 *   POST /v1/hw/:code/photo (a photo of written work)   POST /v1/hw/:code/photo/:id (see it)   POST /v1/hw/:code/photo/:id/delete
 *   PUT  /v1/assignments/:code/essay (mark a written answer)   GET /v1/assignments/:code/photo/:id
 *   GET|POST /v1/papers   GET|PUT|DELETE /v1/papers/:id (a teacher's own question papers, never public)
 *   POST /v1/journey/new | /sync | /view | /delete | /mocks (a student's learning code and saved mock exams)
 *   POST /v1/groups/new | /peek | /join | /sync | /cheer | /room | /admin | /leave | /delete (study groups, no accounts)
 *   GET  /v1/info (e-mail and Google availability)   POST /v1/auth/reset-request | /v1/auth/reset (6-digit code by e-mail)   POST /v1/me/recovery (new recovery code)
 *   POST /v1/auth/signup-link | /v1/auth/signup-check (sign-up by a one-time link mailed to the address; with e-mail on,
 *     POST /v1/auth/signup needs the link's key t)
 * Two kinds of assignment: homework (mode "home", any window, time limit optional) and tests (mode "test": a start time,
 * a time limit, a few minutes to come in late, personal code and shuffling always on, answers shown after closing).
 * E-mail (welcome mail with the recovery code, password reset codes) goes through Resend when the secret RESEND_API_KEY
 * is set. Without it, password accounts can use their recovery code to set a new password.
 * A daily cron removes detailed assignments and answers after 30 days, keeping teacher report records through the following calendar year.
 * It also removes expired sessions
 * and tidies study groups (members away 60 days, groups quiet for 90 days).
 *
 * Privacy (Luật Bảo vệ dữ liệu cá nhân 2025, Nghị định 356/2025): every consent tick is stored with its time and the
 * version of the policy (CONSENT_VER); a teacher who agreed to an older version is asked again before using classes
 * (428 need_consent, POST /v1/me/consent). GET /v1/me/export gives a teacher a copy of everything in the account.
 * People with an assignment code see only short names ("N. V. An"). A second daily cron removes accounts unused for
 * two years (warned by e-mail 30 days before) and live rooms on Firebase that nobody closed (POST /v1/live/room).
 */

import { compareFamilyAttempts, familyReport, familyWork } from './family-report.js';
import { reportCalendar, reportCalendarPeriod, reportDateRange, reportMonthPeriod, reportSchoolYearPeriod, reportWeeks, summarizeClassReport } from './class-report.js';
import { generateInsightHint, insightPrompt } from './insight.js';

const MIN = 60e3, DAY = 864e5;
const GRACE = 15 * MIN;            // offline students: answers locked before the deadline may arrive this much later
const SLACK = 5000;                // clock and network slack at the deadline
const SESSION_DAYS = 30, KEEP_DAYS = 30, MAX_PIN_FAILS = 8, MAX_LOGIN_FAILS = 8;
const MAXP = { mc: 0.25, tf: 1, sa: 0.5 }, TFP = [0, 0.1, 0.25, 0.5, 1];
const CODE_ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const MAIL_PER_DAY = 90;           // Resend's free plan allows 100 e-mails a day
const RESET_MIN = 15, RESET_TRIES = 5, RESET_PER_HOUR = 3;
// Sign-up by e-mail link (30/12/2026): the link works this many minutes, at most SIGNUP_PER_HOUR mails an hour to one
// address, at most SIGNUP_PER_IP requests a day from one network.
const SIGNUP_MIN = 60, SIGNUP_PER_HOUR = 3, SIGNUP_PER_IP = 20;
// Date of the privacy policy and teacher terms in force. Change it (and the "updated" line of both pages) when a change
// needs fresh consent: teachers then confirm again before they can use their classes.
const CONSENT_VER = '2026-12-19';
// New-materials mail list (13/12/2026): consent text version, confirmation mails a day (the rest of the Resend
// allowance stays for teachers' codes), sign-ups a day from one network, one confirmation mail an hour per address.
const SUB_CONSENT_VER = '2026-12-13', SUB_MAIL_PER_DAY = 30, SUB_PER_IP = 10, SUB_RESEND = 60 * MIN, SUB_PENDING = 7 * DAY;
// Mails about new materials go out in batches: at most NEWS_BATCH per run (one Resend batch call), and only while the
// day's mail count leaves NEWS_RESERVE free for teachers' codes and confirmation mails.
const NEWS_BATCH = 50, NEWS_RESERVE = 25, NEWS_CRON = '7 1 * * *';
const IDLE_TEACHER = 730 * DAY, IDLE_WARN = 30 * DAY;   // unused for 2 years: e-mail, then removal 30 days later
const LIVE_KEEP = 12 * 60 * MIN;   // live rooms registered more than 12 hours ago are deleted from Firebase

class HttpError extends Error {
  constructor(status, code, extra) { super(code); this.status = status; this.code = code; this.extra = extra || {}; }
}
const fail = (status, code, extra) => { throw new HttpError(status, code, extra); };

export default {
  async fetch(req, env, ctx) {
    const cors = corsHeaders(env, req.headers.get('origin') || '');
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    let res;
    try {
      res = await route(req, env, ctx);
    } catch (e) {
      if (e instanceof HttpError) res = json(Object.assign({ error: e.code, now: Date.now() }, e.extra), e.status);
      else { console.error(e && e.stack ? e.stack : String(e)); res = json({ error: 'server' }, 500); }
    }
    Object.keys(cors).forEach((k) => res.headers.set(k, cors[k]));
    return res;
  },
  // Two crons, so each run stays within the free plan's per-run limits: the classroom tidy-up, then accounts and rooms.
  // A third, in the morning, sends the next batch of a mail about new materials (newsletterBatch).
  async scheduled(event, env, ctx) { ctx.waitUntil(event.cron === NEWS_CRON ? newsletterBatch(env) : event.cron === '47 19 * * *' ? tidyPrivacy(env, ctx) : cleanup(env)); }
};

function corsHeaders(env, origin) {
  const allow = String(env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const ok = allow.includes(origin) || (env.ALLOW_LOCALHOST === '1' && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
  const h = { 'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' };
  if (ok) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

async function readBody(req, limit) {
  const t = await req.text();
  if (t.length > (limit || 64e3)) fail(413, 'too_big');
  if (!t) return {};
  try { const b = JSON.parse(t); if (b && typeof b === 'object' && !Array.isArray(b)) return b; } catch (e) { /* fall through */ }
  fail(400, 'bad_json');
}

async function route(req, env, ctx) {
  const url = new URL(req.url), p = url.pathname.replace(/\/+$/, '').split('/').slice(1), m = req.method;
  if (p[0] !== 'v1') return !p.length ? json({ ok: true, service: 'lemonmath-api' }) : fail(404, 'not_found');
  const [, a, b, c] = p;
  if (a === 'worksheet-image' && !b && m === 'GET') return worksheetImage(req, env, url);
  if (a === 'insight' && b === 'hint' && p.length === 3 && m === 'POST') return insightHint(req, env);
  if (a === 'auth') {
    if (m === 'POST' && b === 'signup') return signup(req, env, ctx);
    if (m === 'POST' && b === 'signup-link') return signupLink(req, env, ctx);
    if (m === 'POST' && b === 'signup-check') return signupCheck(req, env);
    if (m === 'POST' && b === 'reset-request') return resetRequest(req, env, ctx);
    if (m === 'POST' && b === 'reset') return resetWithCode(req, env);
    if (m === 'POST' && b === 'login') return login(req, env);
    if (m === 'POST' && b === 'google') return googleAuth(req, env);
    if (m === 'POST' && b === 'recover') return recover(req, env);
    if (m === 'POST' && b === 'logout') return logout(req, env);
  }
  if (a === 'journey' && m === 'POST') {
    if (b === 'new') return journeyNew(req, env);
    if (b === 'sync') return journeySync(req, env);
    if (b === 'view') return journeyView(req, env);
    if (b === 'delete') return journeyDelete(req, env);
    if (b === 'mocks' && !c) return journeyMocks(req, env);
  }
  if (a === 'family' && m === 'POST' && p.length === 3) return family(req, env, b);
  if (a === 'groups' && m === 'POST') {
    if (b === 'new') return groupNew(req, env);
    if (b === 'peek') return groupPeek(req, env);
    if (b === 'join') return groupJoin(req, env);
    if (b === 'sync') return groupSync(req, env);
    if (b === 'cheer') return groupCheer(req, env);
    if (b === 'room') return groupRoom(req, env);
    if (b === 'admin') return groupAdmin(req, env);
    if (b === 'leave') return groupLeave(req, env);
    if (b === 'delete') return groupDelete(req, env);
  }
  if (a === 'subscribe' && m === 'POST' && p.length <= 3) {
    if (!b) return subscribe(req, env, ctx);
    if (b === 'confirm') return subscribeConfirm(req, env);
    if (b === 'leave') return subscribeLeave(req, env);
  }
  if (a === 'admin' && b === 'newsletter' && !c && m === 'POST') return newsletterAdmin(req, env);
  if (a === 'info' && !b && m === 'GET') return json({ email: !!env.RESEND_API_KEY, google: googleClientId(env), now: Date.now() });
  if (a === 'student-report' && !b && m === 'POST') return studentReport(req, env);
  if (a === 'student-report' && b === 'lookup' && !c && m === 'POST') return studentReportLookup(req, env);
  if (a === 'student-report' && b === 'refresh' && !c && m === 'POST') return studentReportRefresh(req, env);
  if (a === 'me' && b === 'recovery' && m === 'POST') return newRecovery(req, env, ctx);
  if (a === 'me' && b === 'consent' && !c && m === 'POST') return consentMe(req, env);
  if (a === 'me' && b === 'export' && !c && m === 'GET') return exportMe(req, env);
  if (a === 'me' && !b) {
    if (m === 'GET') { const t = await auth(req, env, true); return json({ teacher: pubTeacher(t), now: Date.now() }); }
    if (m === 'DELETE') return deleteMe(req, env);
  }
  if (a === 'live' && b === 'room' && !c && m === 'POST') return liveRoom(req, env);
  if (a === 'classes') {
    if (!b && m === 'GET') return listClasses(req, env);
    if (!b && m === 'POST') return createClass(req, env);
    if (b && !c && m === 'GET') return getClass(req, env, b);
    if (b && !c && m === 'PATCH') return patchClass(req, env, b);
    if (b && !c && m === 'DELETE') return deleteClass(req, env, b);
    if (b && c === 'assignments' && m === 'GET') return listAssignments(req, env, b);
    if (b && c === 'report' && m === 'GET') return classReport(req, env, b, url.searchParams);
    if (b && c === 'student-report-link' && m === 'POST') return studentReportLink(req, env, b);
  }
  if (a === 'assignments') {
    if (!b && m === 'POST') return createAssignment(req, env);
    if (b && !c && m === 'GET') return getAssignment(req, env, b.toUpperCase());
    if (b && !c && m === 'PATCH') return patchAssignment(req, env, b.toUpperCase());
    if (b && !c && m === 'DELETE') return deleteAssignment(req, env, b.toUpperCase());
    if (b && c === 'reset' && m === 'POST') return resetAttempt(req, env, b.toUpperCase());
    if (b && c === 'essay' && !p[4] && m === 'PUT') return markEssay(req, env, b.toUpperCase());
    if (b && c === 'photo' && p[4] && !p[5] && m === 'GET') return teacherPhoto(req, env, b.toUpperCase(), p[4]);
  }
  if (a === 'papers') {
    if (!b && m === 'GET') return listPapers(req, env);
    if (!b && m === 'POST') return savePaper(req, env, null);
    if (b && !c && m === 'GET') return getPaper(req, env, b);
    if (b && !c && m === 'PUT') return savePaper(req, env, b);
    if (b && !c && m === 'DELETE') return deletePaper(req, env, b);
  }
  if (a === 'hw' && b) {
    const code = b.toUpperCase();
    if (!c && m === 'GET') return hwInfo(env, code);
    if (c === 'start' && m === 'POST') return hwStart(req, env, code);
    if (c === 'join' && m === 'POST') return hwJoin(req, env, code);
    if (c === 'save' && (m === 'PUT' || m === 'POST')) return hwSave(req, env, code, false);   // POST: navigator.sendBeacon when the page is closed
    if (c === 'submit' && m === 'POST') return hwSave(req, env, code, true);
    if (c === 'result' && m === 'POST') return hwResult(req, env, code);
    if (c === 'photo' && !p[4] && m === 'POST') return hwPhoto(req, env, code);
    if (c === 'photo' && p[4] && p[5] === 'delete' && m === 'POST') return hwPhotoDelete(req, env, code, p[4]);
    if (c === 'photo' && p[4] && !p[5] && m === 'POST') return hwPhotoView(req, env, code, p[4]);
  }
  fail(404, 'not_found');
}

async function worksheetImage(req, env, url) {
  if (!corsHeaders(env, req.headers.get('origin') || '')['Access-Control-Allow-Origin']) fail(403, 'origin');
  const path = url.searchParams.get('path') || '';
  const imagePath = /^\/(?:kho-de-thi|tai-lieu)\/(?:[a-z\d][a-z\d._-]*\/)+hinh\/[a-z\d][a-z\d._-]*\.(?:png|jpe?g)$/i;
  if (path.length > 512 || !imagePath.test(path)) fail(400, 'image_path');
  const source = await env.WORKSHEET_ASSETS.get(path.slice(1));
  if (!source) fail(404, 'image_unavailable');
  const type = path.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg';
  return new Response(source.body, {
    headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' }
  });
}

/* ------------------------------------------------------------------ crypto helpers */
const enc = new TextEncoder();
const hex = (buf) => Array.from(new Uint8Array(buf), (x) => x.toString(16).padStart(2, '0')).join('');
async function sha256(s) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(s))); }
async function hmac(env, s) {
  if (!env.PEPPER || String(env.PEPPER).length < 16) fail(500, 'config');
  const key = await crypto.subtle.importKey('raw', enc.encode(env.PEPPER), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(s)));
}
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
function randBytes(n) { return crypto.getRandomValues(new Uint8Array(n)); }
function randId(n) { const abc = 'abcdefghijkmnopqrstuvwxyz23456789'; return Array.from(randBytes(n || 16), (x) => abc[x % abc.length]).join(''); }
function randCode(n) { return Array.from(randBytes(n), (x) => CODE_ABC[x % CODE_ABC.length]).join(''); }
function randInt(n) { const x = new Uint32Array(1); crypto.getRandomValues(x); return x[0] % n; }
function shuffled(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function newPin(used) { for (let k = 0; k < 50; k++) { const s = String(randInt(10000)).padStart(4, '0'); if (!used.has(s)) { used.add(s); return s; } } return String(randInt(10000)).padStart(4, '0'); }

/* ------------------------------------------------------------------ validation helpers */
const clean = (s, max) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
const normEmail = (s) => String(s || '').trim().toLowerCase();
const isEmail = (s) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(s) && s.length <= 254;
const isPwHash = (s) => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s);
const normRc = (s) => String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
function num(v, lo, hi, dflt) { const n = Number(v); if (!Number.isFinite(n)) return dflt; return Math.min(hi, Math.max(lo, Math.round(n))); }
function nickOf(name) { const w = String(name).trim().split(/\s+/); return w[w.length - 1] || name; }
/* What anyone holding an assignment code sees of a name: initials, then the last word ("Nguyễn Văn An" -> "N. V. An"). */
function shortName(name) {
  const w = String(name).trim().split(/\s+/).filter(Boolean);
  if (w.length < 2) return w[0] || '';
  return w.slice(0, -1).map((x) => Array.from(x.normalize('NFC'))[0].toUpperCase() + '.').join(' ') + ' ' + w[w.length - 1];
}
/* A student's name must not carry other personal data: phone numbers, dates of birth, e-mail or web addresses. */
function privateBits(name) {
  const s = String(name);
  return s.replace(/\D/g, '').length >= 5 || /@|https?:|www\./i.test(s) || /\d{1,2}\s*[\/.\-]\s*\d{1,2}\s*[\/.\-]\s*\d{2,4}/.test(s);
}

/* ------------------------------------------------------------------ teacher accounts */
function pubTeacher(t) {
  const teacher = { id: t.id, email: t.email, name: t.name, school: t.school, consent_ok: t.consent_ver === CONSENT_VER };
  if (t.google_sub) teacher.google = true;
  return teacher;
}

async function newSession(env, teacherId) {
  const token = hex(randBytes(32)), now = Date.now();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO sessions (token, teacher_id, expires_at) VALUES (?, ?, ?)').bind(await sha256(token), teacherId, now + SESSION_DAYS * DAY),
    env.DB.prepare('UPDATE teachers SET seen_at = ?, warned_at = NULL WHERE id = ?').bind(now, teacherId)
  ]);
  return token;
}

/* The signed-in teacher. Unless `any`, the teacher must have agreed to the policy version in force (CONSENT_VER):
   the classroom page then shows the new terms and asks again (POST /v1/me/consent). */
async function auth(req, env, any) {
  const h = req.headers.get('authorization') || '', m = /^Bearer ([0-9a-f]{64})$/.exec(h);
  if (!m) fail(401, 'login');
  const row = await env.DB.prepare('SELECT t.* , s.expires_at AS exp FROM sessions s JOIN teachers t ON t.id = s.teacher_id WHERE s.token = ?').bind(await sha256(m[1])).first();
  const now = Date.now();
  if (!row || row.exp < now) fail(401, 'login');
  if (!(row.seen_at > now - DAY)) await env.DB.prepare('UPDATE teachers SET seen_at = ?, warned_at = NULL WHERE id = ?').bind(now, row.id).run();
  if (!any && row.consent_ver !== CONSENT_VER) fail(428, 'need_consent', { version: CONSENT_VER });
  return row;
}

/* Sign-up by e-mail link. Step 1 (signup-link): the teacher types an address and Lemonmath mails a one-time link to
   the classroom page (#/dang-ki/<key>); the page posts the key, so a mail scanner that opens links does nothing.
   The answer is the same whether or not the address already has an account (that address gets a mail saying so).
   Step 2 (signup-check): the page shows the address the link belongs to. Step 3 (signup with t): the account is made
   for that address only, and the link stops working. Without RESEND_API_KEY, sign-up stays one step (no link). */
const signupPage = (env, lang) => String(env.SITE_URL || 'https://lemonmath.com').replace(/\/+$/, '') + (lang === 'en' ? '/classroom/' : '/vi/lop-hoc/');
function mailSignup(env, lang, key) {
  const link = signupPage(env, lang) + (lang === 'en' ? '#/signup/' : '#/dang-ki/') + key;
  return lang === 'en' ? {
    subject: 'Your link to create a Lemonmath teacher account',
    text: 'Hello,\n\nSomeone (probably you) started creating a Lemonmath teacher account with this e-mail address. To go on, open this link:\n' + link +
      '\n\nThe link works for ' + SIGNUP_MIN + ' minutes, once. If it was not you, just ignore this mail: no account is created.\n\nLemonmath'
  } : {
    subject: 'Link tạo tài khoản giáo viên Lemonmath',
    text: 'Kính chào thầy cô,\n\nThầy cô vừa bắt đầu tạo tài khoản giáo viên Lemonmath bằng email này. Để tiếp tục, thầy cô mở link sau:\n' + link +
      '\n\nLink dùng được trong ' + SIGNUP_MIN + ' phút và chỉ dùng một lần. Nếu không phải thầy cô, xin cứ bỏ qua thư này: sẽ không có tài khoản nào được tạo.\n\nLemonmath'
  };
}
function mailHaveAccount(env, lang) {
  const page = signupPage(env, lang);
  return lang === 'en' ? {
    subject: 'You already have a Lemonmath teacher account',
    text: 'Hello,\n\nSomeone (probably you) asked to create a Lemonmath teacher account with this e-mail address, but it already has one. Sign in at:\n' + page +
      '\n\nForgot the password? Choose "Forgot your password?" on that page. If you signed up with Google, choose "Sign in with Google".\n\nLemonmath'
  } : {
    subject: 'Email này đã có tài khoản giáo viên Lemonmath',
    text: 'Kính chào thầy cô,\n\nCó người (có lẽ là thầy cô) vừa yêu cầu tạo tài khoản giáo viên Lemonmath bằng email này, nhưng email đã có tài khoản rồi. Thầy cô đăng nhập tại:\n' + page +
      '\n\nNếu quên mật khẩu, thầy cô chọn "Quên mật khẩu?" trên trang đó. Nếu đã đăng ký bằng Google, thầy cô chọn "Đăng nhập bằng Google".\n\nLemonmath'
  };
}
async function signupLink(req, env, ctx) {
  const b = await readBody(req, 4000), email = normEmail(b.email), lang = b.lang === 'en' ? 'en' : 'vi', now = Date.now();
  if (!env.RESEND_API_KEY) fail(503, 'email_off');
  if (!isEmail(email)) fail(400, 'bad_email');
  const rk = await rateKey(env, req, 'signup', SIGNUP_PER_IP, now);
  await rateBump(env, rk, now);
  const r = await env.DB.prepare('SELECT * FROM signup_links WHERE email = ?').bind(email).first();
  const inHour = r && r.window_start > now - 3600e3 ? r.sent : 0;
  const answer = { ok: true, minutes: SIGNUP_MIN, now };
  if (inHour >= SIGNUP_PER_HOUR) return json(answer);
  const key = randId(24);
  await env.DB.prepare('INSERT INTO signup_links (email, token, expires_at, sent, window_start) VALUES (?, ?, ?, 1, ?) ON CONFLICT (email) DO UPDATE SET token = excluded.token, expires_at = excluded.expires_at, sent = CASE WHEN signup_links.window_start > ? THEN signup_links.sent + 1 ELSE 1 END, window_start = CASE WHEN signup_links.window_start > ? THEN signup_links.window_start ELSE excluded.window_start END')
    .bind(email, await hmac(env, 'signup:' + key), now + SIGNUP_MIN * MIN, now, now - 3600e3, now - 3600e3).run();
  const taken = await env.DB.prepare('SELECT 1 FROM teachers WHERE email = ?').bind(email).first();
  if (!await mailLater(env, ctx, 'signup', email, taken ? mailHaveAccount(env, lang) : mailSignup(env, lang, key))) fail(503, 'mail_busy');
  if (env.MAIL_DEBUG === '1') return json(Object.assign(answer, taken ? { debug_taken: true } : { debug_key: key }));   // local tests only (.dev.vars)
  return json(answer);
}
/* The sign-up link a page holds: the address it belongs to, while it still works. */
async function signupRow(env, key, now) {
  if (typeof key !== 'string' || !/^[a-z0-9]{24}$/.test(key)) fail(400, 'bad_link');
  const r = await env.DB.prepare('SELECT * FROM signup_links WHERE token = ?').bind(await hmac(env, 'signup:' + key)).first();
  if (!r || r.expires_at < now) fail(404, 'bad_link');
  return r;
}
async function signupCheck(req, env) {
  const b = await readBody(req, 1000), now = Date.now(), r = await signupRow(env, b.t, now);
  if (await env.DB.prepare('SELECT 1 FROM teachers WHERE email = ?').bind(r.email).first()) fail(409, 'email_taken');
  return json({ email: r.email, minutes: Math.max(1, Math.round((r.expires_at - now) / MIN)), now });
}

async function signup(req, env, ctx) {
  const b = await readBody(req), email = normEmail(b.email), name = clean(b.name, 80), school = clean(b.school, 120), now = Date.now();
  if (b.agree !== true) fail(400, 'need_agree');
  if (!isEmail(email)) fail(400, 'bad_email');
  if (!name) fail(400, 'bad_name');
  if (!isPwHash(b.pw)) fail(400, 'bad_password');
  // With e-mail on, an account is made only through the link mailed to that address (the password hash is salted
  // with the address in the browser, so the page sends the address of the link).
  let link = null;
  if (env.RESEND_API_KEY) {
    if (b.t == null) fail(400, 'need_link');
    link = await signupRow(env, b.t, now);
    if (link.email !== email) fail(400, 'bad_link');
  }
  const id = randId(16), rc = randCode(12);
  const created = await env.DB.prepare('INSERT INTO teachers (id, email, name, school, pw, rc, created_at, consent_ver, consent_at, seen_at, verified_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING RETURNING id')
    .bind(id, email, name, school, await hmac(env, 'pw:' + email + ':' + b.pw), await hmac(env, 'rc:' + email + ':' + rc), now, CONSENT_VER, now, now, link ? now : null).first();
  if (!created) fail(409, 'email_taken');
  if (link) await env.DB.prepare('DELETE FROM signup_links WHERE email = ?').bind(email).run();
  const token = await newSession(env, id), shown = rc.match(/.{4}/g).join('-');
  const mailed = await mailLater(env, ctx, 'welcome', email, mailWelcome(name, shown, b.lang === 'en'));
  return json({ token, teacher: { id, email, name, school, consent_ok: true }, recovery: shown, mailed, now });
}

/* A teacher who agreed to an older version of the policy (or before consent was recorded) agrees to the current one. */
async function consentMe(req, env) {
  const t = await auth(req, env, true), b = await readBody(req), now = Date.now();
  if (b.agree !== true) fail(400, 'need_agree');
  await env.DB.prepare('UPDATE teachers SET consent_ver = ?, consent_at = ? WHERE id = ?').bind(CONSENT_VER, now, t.id).run();
  return json({ teacher: pubTeacher(Object.assign({}, t, { consent_ver: CONSENT_VER })), now });
}

/* A copy of everything the account holds (the right to a copy of one's data). Five queries, whatever the size. */
async function exportMe(req, env) {
  const t = await auth(req, env, true), all = async (sql) => (await env.DB.prepare(sql).bind(t.id).all()).results;
  const [classes, students, assignments, attempts, report, papers, photos] = await Promise.all([
    all('SELECT id, name, grade, self_join, created_at FROM classes WHERE teacher_id = ? ORDER BY created_at'),
    all(`SELECT s.class_id, s.no, s.name, s.pin, s.active, s.self, s.joined_at FROM students s JOIN classes c ON c.id = s.class_id
      WHERE c.teacher_id = ? ORDER BY s.class_id, s.no`),
    all(`SELECT a.class_id, a.id AS code, a.title, a.mode, a.open_at, a.close_at, a.duration_min, a.n, a.created_at, a.purge_at
      FROM assignments a WHERE a.teacher_id = ? ORDER BY a.open_at`),
    all(`SELECT x.assignment_id AS code, s.no, s.name, x.started_at, x.submitted_at, x.auto, x.late, x.score, x.max, x.answers, x.essay
      FROM attempts x JOIN assignments a ON a.id = x.assignment_id JOIN students s ON s.id = x.student_id
      WHERE a.teacher_id = ? ORDER BY x.assignment_id, s.no`),
    all(`SELECT r.class_id, r.id AS code, r.title, r.mode, r.open_at, r.close_at, s.no, s.name, x.submitted_at, x.score, x.max
      FROM class_report_assignments r JOIN classes c ON c.id = r.class_id JOIN class_report_scores x ON x.assignment_id = r.id
      JOIN students s ON s.id = x.student_id WHERE c.teacher_id = ? ORDER BY r.close_at, s.no`),
    all('SELECT title, lang, items, created_at, updated_at FROM papers WHERE teacher_id = ? ORDER BY created_at'),
    all(`SELECT p.assignment_id AS code, s.no, p.item, p.size, p.created_at FROM photos p JOIN attempts x ON x.id = p.attempt_id
      JOIN assignments a ON a.id = p.assignment_id JOIN students s ON s.id = x.student_id WHERE a.teacher_id = ? ORDER BY p.assignment_id, s.no`)
  ]);
  const work = {};
  attempts.forEach((x) => { let answers = {}; try { answers = JSON.parse(x.answers); } catch {} (work[x.code] = work[x.code] || []).push(Object.assign({}, x, { code: undefined, answers, essay: parse(x.essay, undefined) })); });
  const out = classes.map((c) => ({
    name: c.name, grade: c.grade, students_type_names: !!c.self_join, created_at: c.created_at,
    students: students.filter((s) => s.class_id === c.id).map(({ class_id, ...s }) => s),
    assignments: assignments.filter((a) => a.class_id === c.id).map(({ class_id, ...a }) => Object.assign(a, { work: work[a.code] || [],
      ...(photos.some((p) => p.code === a.code) ? { photos_of_written_work: photos.filter((p) => p.code === a.code).map(({ code, ...p }) => p) } : {}) })),
    report_scores: report.filter((r) => r.class_id === c.id).map(({ class_id, ...r }) => r)
  }));
  const body = {
    exported_at: Date.now(), service: 'lemonmath.com', times: 'milliseconds since 1970-01-01 UTC',
    teacher: { email: t.email, name: t.name, school: t.school, signed_up_with: t.google_sub ? 'google' : 'password', created_at: t.created_at, email_confirmed_at: t.verified_at || null,
      consent_version: t.consent_ver, consent_at: t.consent_at, last_used_at: t.seen_at },
    classes: out,
    // the photos themselves stay in the account: open the assignment's results to see them
    papers: papers.map((x) => ({ title: x.title, lang: x.lang, created_at: x.created_at, updated_at: x.updated_at, questions: parse(x.items, []) }))
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'content-disposition': 'attachment; filename="lemonmath-du-lieu-cua-toi.json"' } });
}

/* Everything in a teacher's account, removed together (deleting the account, or an account unused for two years). */
function deleteTeacherStmts(env, id) {
  return [
    env.DB.prepare('DELETE FROM attempts WHERE assignment_id IN (SELECT id FROM assignments WHERE teacher_id = ?)').bind(id),
    env.DB.prepare('DELETE FROM assignments WHERE teacher_id = ?').bind(id),
    env.DB.prepare('DELETE FROM class_report_scores WHERE assignment_id IN (SELECT r.id FROM class_report_assignments r JOIN classes c ON c.id = r.class_id WHERE c.teacher_id = ?)').bind(id),
    env.DB.prepare('DELETE FROM class_report_assignments WHERE class_id IN (SELECT id FROM classes WHERE teacher_id = ?)').bind(id),
    env.DB.prepare('DELETE FROM family_class_links WHERE class_id IN (SELECT id FROM classes WHERE teacher_id = ?)').bind(id),
    env.DB.prepare('DELETE FROM students WHERE class_id IN (SELECT id FROM classes WHERE teacher_id = ?)').bind(id),
    env.DB.prepare('DELETE FROM classes WHERE teacher_id = ?').bind(id),
    env.DB.prepare('DELETE FROM papers WHERE teacher_id = ?').bind(id),
    env.DB.prepare('DELETE FROM sessions WHERE teacher_id = ?').bind(id),
    env.DB.prepare('DELETE FROM teachers WHERE id = ?').bind(id)
  ];
}

function googleClientId(env) {
  return env.GOOGLE_CLIENT_SECRET && env.GOOGLE_CLIENT_ID ? env.GOOGLE_CLIENT_ID : null;
}

async function googleProfile(env, code, verifier, redirectUri) {
  try {
    const token = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
      body: new URLSearchParams({
        grant_type: 'authorization_code', client_id: googleClientId(env), client_secret: env.GOOGLE_CLIENT_SECRET,
        code, code_verifier: verifier, redirect_uri: redirectUri
      })
    });
    if (!token.ok) return null;
    const { access_token: accessToken } = await token.json();
    if (typeof accessToken !== 'string' || !accessToken) return null;
    const profile = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: 'Bearer ' + accessToken }, redirect: 'error', signal: AbortSignal.timeout(10000)
    });
    return profile.ok ? await profile.json() : null;
  } catch {
    return null;
  }
}

async function googleAuth(req, env) {
  if (!googleClientId(env)) fail(503, 'google_off');
  const origin = req.headers.get('origin') || '';
  if (!corsHeaders(env, origin)['Access-Control-Allow-Origin']) fail(403, 'origin');
  const b = await readBody(req, 8e3), isSignup = b.mode === 'signup';
  if (typeof b.code !== 'string' || !b.code || b.code.length > 2048 ||
      typeof b.verifier !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(b.verifier) ||
      (b.lang !== 'vi' && b.lang !== 'en') || (!isSignup && b.mode !== 'login')) fail(400, 'google_failed');
  if (isSignup && b.agree !== true) fail(400, 'need_agree');
  const redirectUri = origin + (b.lang === 'vi' ? '/vi/lop-hoc/' : '/classroom/');
  const profile = await googleProfile(env, b.code, b.verifier, redirectUri);
  if (typeof profile?.sub !== 'string' || !/^[\x21-\x7e]{1,255}$/.test(profile.sub)) fail(401, 'google_failed');
  const email = normEmail(profile.email);
  if (profile.email_verified !== true || !isEmail(email)) fail(401, 'google_email_unverified');

  const findTeacher = () => env.DB.prepare('SELECT * FROM teachers WHERE google_sub = ?').bind(profile.sub).first();
  let t = await findTeacher();
  if (!t && !isSignup) {
    if (await env.DB.prepare('SELECT 1 FROM teachers WHERE email = ?').bind(email).first()) fail(409, 'google_email_taken');
    fail(404, 'google_missing');
  }
  if (!t) {
    // Only the openid and email scopes are asked for, so the name is the one the teacher typed (else the e-mail's first part).
    const name = clean(b.name, 80) || clean(email.split('@')[0], 80), now = Date.now();
    // The empty password and recovery fields disable those methods for Google accounts.
    await env.DB.prepare("INSERT INTO teachers (id, email, name, school, pw, rc, created_at, google_sub, consent_ver, consent_at, seen_at, verified_at) VALUES (?, ?, ?, ?, '', '', ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING")
      .bind(randId(16), email, name, clean(b.school, 120), now, profile.sub, CONSENT_VER, now, now, now).run();
    t = await findTeacher();
    if (!t) fail(409, 'google_email_taken');
  }
  return json({ token: await newSession(env, t.id), teacher: pubTeacher(t), now: Date.now() });
}

async function checkLock(t) { if (t && t.locked_until > Date.now()) fail(429, 'locked', { until: t.locked_until }); }
async function noteFail(env, t) {
  if (!t) return;
  const f = t.fails + 1, lock = f >= MAX_LOGIN_FAILS;
  await env.DB.prepare('UPDATE teachers SET fails = ?, locked_until = ? WHERE id = ?').bind(lock ? 0 : f, lock ? Date.now() + 15 * MIN : t.locked_until, t.id).run();
}

async function login(req, env) {
  const b = await readBody(req), email = normEmail(b.email);
  if (!isEmail(email) || !isPwHash(b.pw)) fail(401, 'bad_login');
  const t = await env.DB.prepare("SELECT * FROM teachers WHERE email = ? AND pw <> ''").bind(email).first();
  await checkLock(t);
  if (!t || !same(await hmac(env, 'pw:' + email + ':' + b.pw), t.pw)) { await noteFail(env, t); fail(401, 'bad_login'); }
  if (t.fails) await env.DB.prepare('UPDATE teachers SET fails = 0 WHERE id = ?').bind(t.id).run();
  return json({ token: await newSession(env, t.id), teacher: pubTeacher(t), now: Date.now() });
}

async function recover(req, env) {
  const b = await readBody(req), email = normEmail(b.email), rc = normRc(b.recovery);
  if (!isEmail(email) || rc.length !== 12 || !isPwHash(b.pw)) fail(401, 'bad_recovery');
  const t = await env.DB.prepare("SELECT * FROM teachers WHERE email = ? AND pw <> ''").bind(email).first();
  await checkLock(t);
  if (!t || !same(await hmac(env, 'rc:' + email + ':' + rc), t.rc)) { await noteFail(env, t); fail(401, 'bad_recovery'); }
  const nrc = randCode(12);
  await env.DB.batch([
    env.DB.prepare('UPDATE teachers SET pw = ?, rc = ?, fails = 0, locked_until = 0 WHERE id = ?').bind(await hmac(env, 'pw:' + email + ':' + b.pw), await hmac(env, 'rc:' + email + ':' + nrc), t.id),
    env.DB.prepare('DELETE FROM sessions WHERE teacher_id = ?').bind(t.id)
  ]);
  return json({ token: await newSession(env, t.id), teacher: pubTeacher(t), recovery: nrc.match(/.{4}/g).join('-'), now: Date.now() });
}

async function logout(req, env) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(req.headers.get('authorization') || '');
  if (m) await env.DB.prepare('DELETE FROM sessions WHERE token = ?').bind(await sha256(m[1])).run();
  return json({ ok: true });
}

async function deleteMe(req, env) {
  const t = await auth(req, env, true);
  const b = await readBody(req);
  if (normEmail(b.email) !== t.email) fail(400, 'confirm');
  await env.DB.batch(deleteTeacherStmts(env, t.id));
  await sweepPhotos(env, null);
  return json({ ok: true });
}

/* ------------------------------------------------------------------ classes */
async function ownClass(env, t, id) {
  const c = await env.DB.prepare(`SELECT c.*, k.prefix AS student_code_prefix FROM classes c
    JOIN class_student_codes k ON k.class_id = c.id WHERE c.id = ? AND c.teacher_id = ?`).bind(id, t.id).first();
  if (!c) fail(404, 'no_class');
  return c;
}
function cleanNames(list) {
  if (!Array.isArray(list)) return [];
  const names = list.map((s) => clean(String(s).replace(/^\s*\d+[.)\-:\s]+/, ''), 60)).filter(Boolean).slice(0, 80);
  const bad = names.find(privateBits);
  if (bad) fail(400, 'private_in_name', { name: bad });
  return names;
}
const studentCode = (prefix, no) => prefix + '-' + String(no).padStart(2, '0');
const MAX_STUDENTS = 80;
const normName = (s) => clean(s, 60).normalize('NFC').toLowerCase();
function insertStudents(env, classId, names, used) {
  const stmts = [], joinedAt = Date.now();
  for (let i = 0; i < names.length; i += 16) {
    const chunk = names.slice(i, i + 16), vals = [], args = [];
    chunk.forEach((name, j) => { vals.push('(?, ?, ?, ?)'); args.push(randId(12), j + 1, name, newPin(used)); });
    stmts.push(env.DB.prepare(`WITH base AS MATERIALIZED (SELECT COALESCE(max(no), 0) AS last_no FROM students WHERE class_id = ?),
      incoming(id, offset, name, pin) AS (VALUES ${vals.join(', ')})
      INSERT INTO students (id, class_id, no, name, pin, joined_at)
      SELECT incoming.id, ?, base.last_no + incoming.offset, incoming.name, incoming.pin, ? FROM incoming CROSS JOIN base`)
      .bind(classId, ...args, classId, joinedAt));
  }
  return stmts;
}
async function studentsOf(env, classId, all) {
  const r = await env.DB.prepare('SELECT id, no, name, pin, active, self FROM students WHERE class_id = ?' + (all ? '' : ' AND active = 1') + ' ORDER BY no').bind(classId).all();
  return r.results;
}

async function listClasses(req, env) {
  const t = await auth(req, env);
  const r = await env.DB.prepare('SELECT c.id, c.name, c.grade, c.self_join, c.created_at, (SELECT count(*) FROM students s WHERE s.class_id = c.id AND s.active = 1) AS n, (SELECT count(*) FROM assignments a WHERE a.class_id = c.id) AS hw FROM classes c WHERE c.teacher_id = ? ORDER BY c.created_at DESC').bind(t.id).all();
  return json({ classes: r.results, now: Date.now() });
}

async function createClass(req, env) {
  const t = await auth(req, env), b = await readBody(req, 32e3);
  const name = clean(b.name, 60), grade = clean(b.grade, 12), names = cleanNames(b.students);
  if (!name) fail(400, 'bad_name');
  // no list: the students type their own names the first time (and the teacher can still add a list later)
  const selfJoin = !names.length || b.self_join === true ? 1 : 0;
  const n = await env.DB.prepare('SELECT count(*) AS n FROM classes WHERE teacher_id = ?').bind(t.id).first();
  if (n.n >= 40) fail(400, 'too_many_classes');
  const id = randId(12);
  await env.DB.batch([env.DB.prepare('INSERT INTO classes (id, teacher_id, name, grade, created_at, self_join) VALUES (?, ?, ?, ?, ?, ?)').bind(id, t.id, name, grade, Date.now(), selfJoin)].concat(insertStudents(env, id, names, new Set())));
  return classDetails(env, await ownClass(env, t, id));
}

async function classDetails(env, c) {
  return json({ class: { id: c.id, name: c.name, grade: c.grade, self_join: !!c.self_join, student_code_prefix: c.student_code_prefix },
    students: await studentsOf(env, c.id, false), now: Date.now() });
}

async function getClass(req, env, id) {
  const t = await auth(req, env);
  return classDetails(env, await ownClass(env, t, id));
}

async function patchClass(req, env, id) {
  const t = await auth(req, env), b = await readBody(req, 32e3), stmts = [];
  await ownClass(env, t, id);
  if (b.name != null) { const n = clean(b.name, 60); if (!n) fail(400, 'bad_name'); stmts.push(env.DB.prepare('UPDATE classes SET name = ? WHERE id = ?').bind(n, id)); }
  if (b.grade != null) stmts.push(env.DB.prepare('UPDATE classes SET grade = ? WHERE id = ?').bind(clean(b.grade, 12), id));
  if (typeof b.self_join === 'boolean') stmts.push(env.DB.prepare('UPDATE classes SET self_join = ? WHERE id = ?').bind(b.self_join ? 1 : 0, id));
  const all = await studentsOf(env, id, true), mine = new Set(all.map((s) => s.id)), used = new Set(all.map((s) => s.pin));
  (Array.isArray(b.rename) ? b.rename : []).slice(0, 80).forEach((r) => { const n = clean(r && r.name, 60); if (privateBits(n)) fail(400, 'private_in_name', { name: n }); if (r && mine.has(r.id) && n) stmts.push(env.DB.prepare('UPDATE students SET name = ?, self = 0 WHERE id = ?').bind(n, r.id)); });
  (Array.isArray(b.confirm) ? b.confirm : []).slice(0, 80).forEach((sid) => { if (mine.has(sid)) stmts.push(env.DB.prepare('UPDATE students SET self = 0 WHERE id = ?').bind(sid)); });
  (Array.isArray(b.remove) ? b.remove : []).slice(0, 80).forEach((sid) => { if (mine.has(sid)) stmts.push(env.DB.prepare('UPDATE students SET active = 0 WHERE id = ?').bind(sid)); });
  (Array.isArray(b.repin) ? b.repin : []).slice(0, 80).forEach((sid) => { if (mine.has(sid)) stmts.push(env.DB.prepare('UPDATE students SET pin = ? WHERE id = ?').bind(newPin(used), sid)); });
  const add = cleanNames(b.add);
  if (add.length) {
    if (all.filter((s) => s.active).length + add.length > MAX_STUDENTS) fail(400, 'too_many_students');
    stmts.push(...insertStudents(env, id, add, used));
  }
  if (stmts.length) await env.DB.batch(stmts);
  return classDetails(env, await ownClass(env, t, id));
}

async function deleteClass(req, env, id) {
  const t = await auth(req, env); await ownClass(env, t, id);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM attempts WHERE assignment_id IN (SELECT id FROM assignments WHERE class_id = ?)').bind(id),
    env.DB.prepare('DELETE FROM assignments WHERE class_id = ?').bind(id),
    env.DB.prepare('DELETE FROM students WHERE class_id = ?').bind(id),
    env.DB.prepare('DELETE FROM classes WHERE id = ?').bind(id)
  ]);
  await sweepPhotos(env, null);
  return json({ ok: true });
}

/* ------------------------------------------------------------------ assignments (teacher side) */
function cleanItems(list) {
  if (!Array.isArray(list) || !list.length || list.length > 80) fail(400, 'bad_items');
  const s = (v, max) => { if (typeof v !== 'string' || v.length > max) fail(400, 'bad_items'); return v; };
  return list.map((it) => {
    if (!it || typeof it !== 'object') fail(400, 'bad_items');
    const y = it.y, out = { y, q: s(it.q, 20000), e: it.e ? s(it.e, 20000) : '', lt: it.lt ? s(it.lt, 200) : '' };
    if (y === 'mc' || y === 'tf') {
      if (!Array.isArray(it.o) || it.o.length !== 4) fail(400, 'bad_items');
      out.o = it.o.map((o) => s(o, 5000));
    }
    if (y === 'mc') { if (!/^[ABCD]$/.test(it.k)) fail(400, 'bad_items'); out.c = num(it.c, 1, 4, 1); out.x = it.x ? 1 : 0; }
    else if (y === 'tf') { if (!/^[TF]{4}$/.test(it.k)) fail(400, 'bad_items'); }
    else if (y === 'sa') { s(it.k, 40); if (!String(it.k).trim()) fail(400, 'bad_items'); }
    else if (y === 'es') {
      // written on paper and handed in as photos: no key, the teacher marks it; p = points, in quarters, 0.25 to 10
      const p = Math.round(Number(it.p) * 4) / 4;
      if (!(p >= 0.25 && p <= 10)) fail(400, 'bad_items');
      out.p = p;
      if (it.v != null) out.v = Array.isArray(it.v) ? it.v.slice(0, 4).map((x) => clean(x, 4)) : clean(it.v, 4);
      return out;
    }
    else fail(400, 'bad_items');
    out.k = it.k;
    if (it.v != null) out.v = Array.isArray(it.v) ? it.v.slice(0, 4).map((x) => clean(x, 4)) : clean(it.v, 4);
    return out;
  });
}

/* Follow-up work for each student: { "<student id>": [question numbers in the pool], "*": [for anyone else] }. */
function cleanPer(per, n) {
  if (per == null) return null;
  if (typeof per !== 'object' || Array.isArray(per)) fail(400, 'bad_per');
  const keys = Object.keys(per);
  if (!keys.includes('*') || keys.length > MAX_STUDENTS + 1) fail(400, 'bad_per');
  const out = {};
  keys.forEach((k) => {
    const v = per[k];
    if ((k !== '*' && !/^[a-z0-9]{12}$/.test(k)) || !Array.isArray(v) || !v.length || v.length > 40) fail(400, 'bad_per');
    if (!v.every((i) => Number.isInteger(i) && i >= 0 && i < n)) fail(400, 'bad_per');
    out[k] = [...new Set(v)].sort((x, y) => x - y);
  });
  return out;
}
function perOf(a, sid) {
  if (!a.per) return null;
  const per = JSON.parse(a.per);
  return per[sid] || per['*'] || null;
}

async function ownAssignment(env, t, code, withItems) {
  const a = await env.DB.prepare('SELECT ' + (withItems ? '*' : 'id, teacher_id, class_id, title, lang, bank, mode, open_at, close_at, duration_min, require_pin, track_away, show_key, shuffle, n, created_at, purge_at, per IS NOT NULL AS own') + ' FROM assignments WHERE id = ? AND teacher_id = ?').bind(code, t.id).first();
  if (!a) fail(404, 'no_assignment');
  return a;
}
function pubAssignment(a) {
  return { code: a.id, class_id: a.class_id, title: a.title, lang: a.lang, bank: a.bank, mode: a.mode, open_at: a.open_at, close_at: a.close_at, duration_min: a.duration_min, require_pin: !!a.require_pin, track_away: tracksAway(a), show_key: a.show_key, shuffle: !!a.shuffle, n: a.n, created_at: a.created_at, own: !!(a.own || a.per) };
}
function tracksAway(a) { return a.mode === 'test' || (a.mode === 'home' && !!a.track_away); }
function window_(b, a) {
  const now = Date.now(), open = num(b.open_at, 0, 4e12, a ? a.open_at : now), close = num(b.close_at, 0, 4e12, a ? a.close_at : now + DAY);
  if (close <= open) fail(400, 'bad_time');
  if (close - open > 62 * DAY) fail(400, 'too_long');
  if (close < now - MIN && (!a || close !== a.close_at)) fail(400, 'past');
  return { open, close };
}

async function createAssignment(req, env) {
  const t = await auth(req, env), b = await readBody(req, 1.8e6), c = await ownClass(env, t, String(b.class_id || ''));
  const items = cleanItems(b.items), w = window_(b, null), title = clean(b.title, 120) || 'Bài tập', per = cleanPer(b.per, items.length);
  const mode = ['home', 'test', 'class2', 'free'].includes(b.mode) ? b.mode : 'home';
  const test = mode === 'test';
  if (test && !(num(b.duration_min, 0, 300, 0) >= 1)) fail(400, 'need_duration');
  if (test && w.close - w.open < num(b.duration_min, 0, 300, 0) * MIN) fail(400, 'bad_time');
  const showKey = test ? 'close' : b.show_key === 'submit' ? 'submit' : 'close';
  const recent = await env.DB.prepare('SELECT count(*) AS n FROM assignments WHERE teacher_id = ? AND created_at > ?').bind(t.id, Date.now() - DAY).first();
  if (recent.n >= 60) fail(429, 'too_many_today');
  let code = '';
  for (let k = 0; k < 6 && !code; k++) {
    const x = randCode(6);
    if (!(await env.DB.prepare('SELECT 1 FROM assignments WHERE id = ? UNION ALL SELECT 1 FROM class_report_assignments WHERE id = ? LIMIT 1').bind(x, x).first())) code = x;
  }
  if (!code) fail(500, 'no_code');
  const a = { id: code, class_id: c.id, title, lang: b.lang === 'en' ? 'en' : 'vi', bank: clean(b.bank, 20), mode, open_at: w.open, close_at: w.close, duration_min: num(b.duration_min, 0, 300, 0), require_pin: test || b.require_pin !== false ? 1 : 0, track_away: mode === 'home' && b.track_away === true ? 1 : 0, show_key: showKey, shuffle: test || b.shuffle !== false ? 1 : 0, n: items.length, created_at: Date.now(), own: !!per };
  await env.DB.prepare('INSERT INTO assignments (id, teacher_id, class_id, title, lang, bank, mode, open_at, close_at, duration_min, require_pin, track_away, show_key, shuffle, n, items, created_at, purge_at, per) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(a.id, t.id, a.class_id, a.title, a.lang, a.bank, a.mode, a.open_at, a.close_at, a.duration_min, a.require_pin, a.track_away, a.show_key, a.shuffle, a.n, JSON.stringify(items), a.created_at, a.close_at + KEEP_DAYS * DAY, per ? JSON.stringify(per) : null).run();
  return json({ assignment: pubAssignment(a), now: Date.now() });
}

async function listAssignments(req, env, classId) {
  const t = await auth(req, env); await ownClass(env, t, classId);
  const r = await env.DB.prepare('SELECT a.id, a.class_id, a.title, a.lang, a.bank, a.mode, a.open_at, a.close_at, a.duration_min, a.require_pin, a.track_away, a.show_key, a.shuffle, a.n, a.created_at, a.per IS NOT NULL AS own, (SELECT count(*) FROM attempts x WHERE x.assignment_id = a.id AND x.started_at IS NOT NULL) AS started, (SELECT count(*) FROM attempts x WHERE x.assignment_id = a.id AND x.submitted_at IS NOT NULL) AS done FROM assignments a WHERE a.class_id = ? ORDER BY a.open_at DESC').bind(classId).all();
  return json({ assignments: r.results.map((a) => Object.assign(pubAssignment(a), { started: a.started, done: a.done })), now: Date.now() });
}

async function classReport(req, env, classId, query) {
  const t = await auth(req, env), c = await ownClass(env, t, classId);
  const exportDetails = query.get('export') === 'xlsx';
  const now = Date.now(), weeks = reportWeeks(now);
  const scope = exportDetails ? query.get('scope') || 'four' : 'four';
  let periods = weeks;
  if (scope === 'week') {
    periods = weeks.filter((week) => week.start === Number(query.get('start')));
    if (!periods.length) fail(400, 'report_period');
  } else if (scope === 'month' || scope === 'quarter' || scope === 'year') {
    const today = reportCalendar(now), year = Number(query.get('year'));
    if (!Number.isInteger(year) || year < today.year - 1 || year > today.year) fail(400, 'report_period');
    const quarter = scope === 'quarter' ? Number(query.get('quarter')) : null;
    if (scope === 'month') {
      const month = Number(query.get('month'));
      if (!Number.isInteger(month) || month < 1 || month > (year === today.year ? today.month : 12)) fail(400, 'report_period');
      periods = [reportMonthPeriod(year, month)];
    } else {
      if (quarter !== null && (!Number.isInteger(quarter) || quarter < 1 || quarter > (year === today.year ? today.quarter : 4))) fail(400, 'report_period');
      periods = [reportCalendarPeriod(year, quarter)];
    }
  } else if (scope === 'school-year') {
    const year = Number(query.get('year'));
    const today = reportCalendar(now), current = today.year - Number(today.month < 9);
    if (!Number.isInteger(year) || year < today.year - 2 || year > current) fail(400, 'report_period');
    periods = [reportSchoolYearPeriod(year)];
  } else if (scope === 'semester') {
    const period = reportDateRange(query.get('from'), query.get('to'));
    if (!period || period.start < reportCalendarPeriod(reportCalendar(now).year - 1).start) fail(400, 'report_period');
    periods = [period];
  } else if (scope !== 'four') fail(400, 'report_period');
  return json({ class: { id: c.id, name: c.name, grade: c.grade }, export_details: exportDetails, export_scope: scope,
    ...reportPayload(await classReportData(env, classId, { now, periods, exportDetails })) });
}

function reportPayload({ weeks, roster, assignments, attempts, now, personal, exportDetails }) {
  return { now, ...summarizeClassReport(weeks, roster, assignments, attempts, now, GRACE, { personal, exportDetails }) };
}

async function classReportData(env, classId, { studentId = null, now = Date.now(), periods: weeks = reportWeeks(now), exportDetails = false } = {}) {
  const lastEnd = weeks[weeks.length - 1].end;
  const reportPeriods = studentId === null ? weeks : weeks.concat({ start: lastEnd, end: Infinity });
  const scope = 'a.class_id = ? AND a.close_at >= ? AND a.close_at < ? AND a.open_at <= ?';
  const retainedSince = exportDetails ? reportCalendarPeriod(reportCalendar(now).year - 1).start : weeks[0].start;
  const args = [classId, Math.max(weeks[0].start, retainedSince), studentId === null ? lastEnd : Number.MAX_SAFE_INTEGER, now];
  const liveScope = scope + (exportDetails ? '' : ' AND a.purge_at >= ?');
  const liveArgs = exportDetails ? args : args.concat(now);
  const due = 'MIN(a.close_at, CASE WHEN a.duration_min > 0 THEN x.started_at + a.duration_min * ? ELSE a.close_at END) + ? < ?';
  const queries = [
    env.DB.prepare('SELECT id, no, name, joined_at FROM students WHERE class_id = ? AND active = 1 AND (? IS NULL OR id = ?) ORDER BY no').bind(classId, studentId, studentId),
    env.DB.prepare('SELECT a.id AS code, a.title, a.mode, a.open_at, a.close_at, a.created_at FROM assignments a WHERE ' + liveScope + ' ORDER BY a.close_at, a.id').bind(...liveArgs),
    env.DB.prepare(`SELECT x.assignment_id, x.student_id, x.submitted_at, x.score, x.max,
      CASE WHEN x.submitted_at IS NULL AND ${due} THEN 1 ELSE 0 END AS due,
      CASE WHEN x.submitted_at IS NULL AND (a.mode = 'test' OR (? = 1 AND a.mode IN ('home', 'class2'))) AND ${due} THEN x.answers END AS pending_answers, x.id AS attempt_id, x.frame AS pending_frame, x.essay AS pending_essay
      FROM assignments a JOIN attempts x ON x.assignment_id = a.id JOIN students s ON s.id = x.student_id
      WHERE ${liveScope} AND s.class_id = a.class_id AND s.active = 1 AND x.started_at IS NOT NULL AND (? IS NULL OR s.id = ?)`)
      .bind(MIN, GRACE, now, Number(studentId !== null || exportDetails), MIN, GRACE, now, ...liveArgs, studentId, studentId)
  ];
  if (exportDetails) queries.push(
    env.DB.prepare('SELECT a.id AS code, a.title, a.mode, a.open_at, a.close_at, a.created_at FROM class_report_assignments a WHERE ' + scope).bind(...args),
    env.DB.prepare(`SELECT x.assignment_id, x.student_id, x.submitted_at, x.score, x.max FROM class_report_assignments a
      JOIN class_report_scores x ON x.assignment_id = a.id JOIN students s ON s.id = x.student_id AND s.active = 1 WHERE ${scope}`).bind(...args)
  );
  const [roster, assignments, attempts, archivedAssignments, archivedAttempts] = await env.DB.batch(queries);
  // Include auto-submissions after the same grace period as the results board, without writing from the report.
  const pendingTests = new Map();
  for (const attempt of attempts.results) {
    if (!attempt.due) continue;
    if (attempt.pending_answers == null) {
      attempt.submitted_at = now;
      continue;
    }
    if (!pendingTests.has(attempt.assignment_id)) pendingTests.set(attempt.assignment_id, []);
    pendingTests.get(attempt.assignment_id).push(attempt);
  }
  const codes = [...pendingTests.keys()];
  for (let i = 0; i < codes.length; i += 50) {
    const chunk = codes.slice(i, i + 50);
    const items = await env.DB.prepare('SELECT id, items FROM assignments WHERE class_id = ? AND id IN (' + chunk.map(() => '?').join(',') + ')')
      .bind(classId, ...chunk).all();
    for (const row of items.results) {
      const questions = JSON.parse(row.items), counts = await photoCounts(env, row.id, questions);
      for (const attempt of pendingTests.get(row.id)) {
        const sc = markAtt(questions, { id: attempt.attempt_id, answers: attempt.pending_answers, frame: attempt.pending_frame, essay: attempt.pending_essay }, counts);
        Object.assign(attempt, { submitted_at: now, score: sc.score, max: sc.max });
      }
    }
  }
  if (exportDetails) {
    assignments.results = assignments.results.concat(archivedAssignments.results).sort((a, b) => a.close_at - b.close_at || a.code.localeCompare(b.code));
    attempts.results = attempts.results.concat(archivedAttempts.results);
  }
  return { now, weeks: reportPeriods, roster: roster.results, assignments: assignments.results, attempts: attempts.results, personal: studentId !== null, exportDetails };
}

const studentReportProof = async (env, id) => (await hmac(env, 'student-report-link:' + id)).slice(0, 32);
const STUDENT_VIEW_MS = 6 * 60 * MIN;

function signStudentView(env, student, expires) {
  return hmac(env, 'student-report-view:' + student.id + ':' + student.pin + ':' + expires);
}

async function studentForView(env, viewToken) {
  const match = typeof viewToken === 'string' && /^([a-z0-9]{12})\.(\d{13})\.([a-f0-9]{64})$/.exec(viewToken);
  const now = Date.now();
  if (!match || Number(match[2]) <= now || Number(match[2]) > now + STUDENT_VIEW_MS) fail(401, 'student_view_expired');
  const student = await env.DB.prepare(`SELECT s.id, s.no, s.pin, s.class_id, k.name AS class_name, k.prefix AS student_code_prefix
    FROM students s JOIN class_student_codes k ON k.class_id = s.class_id WHERE s.id = ? AND s.active = 1`).bind(match[1]).first();
  if (!student || !same(await signStudentView(env, student, match[2]), match[3])) fail(401, 'student_view_expired');
  return student;
}

async function studentReportRefresh(req, env) {
  const { view_token } = await readBody(req, 1024);
  const student = await studentForView(env, view_token);
  return personalReport(env, student, 'student_view_expired');
}

async function studentReportLink(req, env, classId) {
  const teacher = await auth(req, env);
  await ownClass(env, teacher, classId);
  const { sid } = await readBody(req, 1024);
  if (typeof sid !== 'string' || !/^[a-z0-9]{12}$/.test(sid)) fail(404, 'no_student');
  const student = await env.DB.prepare('SELECT id FROM students WHERE class_id = ? AND id = ? AND active = 1')
    .bind(classId, sid).first();
  if (!student) fail(404, 'no_student');
  return json({ sid, proof: await studentReportProof(env, sid) });
}

async function verifyStudentReport(env, { sid, proof, pin }) {
  if (typeof sid !== 'string' || !/^[a-z0-9]{12}$/.test(sid) ||
      typeof proof !== 'string' || !/^[0-9a-f]{32}$/.test(proof) ||
      !same(await studentReportProof(env, sid), proof)) fail(403, 'bad_report_link');
  if (typeof pin !== 'string' || !/^\d{4}$/.test(pin)) fail(403, 'bad_pin');
  const student = await env.DB.prepare(`SELECT s.id, s.no, s.pin, s.class_id, k.name AS class_name, k.prefix AS student_code_prefix
    FROM students s JOIN class_student_codes k ON k.class_id = s.class_id WHERE s.id = ? AND s.active = 1`).bind(sid).first();
  if (!student) fail(403, 'bad_report_link');
  // Reserve a guess atomically before checking the PIN, even across devices.
  const hour = Math.floor(Date.now() / (60 * MIN));
  const key = 'student-report:' + sid + ':' + hour;
  if (!await reserveReportGuess(env, key, (hour + 1) * 60 * MIN, MAX_PIN_FAILS)) fail(429, 'too_many');
  if (!same(student.pin, pin)) fail(403, 'bad_pin');
  await releaseReportGuess(env, key).run();
  return student;
}

async function studentReport(req, env) {
  const student = await verifyStudentReport(env, await readBody(req, 1024));
  return personalReport(env, student, 'bad_report_link');
}

function reserveReportGuess(env, key, until, max) {
  return env.DB.prepare(`INSERT INTO rate (k, n, until) VALUES (?, 1, ?)
    ON CONFLICT (k) DO UPDATE SET n = n + 1 WHERE n < ? RETURNING n`).bind(key, until, max).first();
}

function releaseReportGuess(env, key) {
  return env.DB.prepare('UPDATE rate SET n = n - 1 WHERE k = ? AND n > 0').bind(key);
}

async function verifyStudentCode(req, env, { code, pin }) {
  const match = typeof code === 'string' && /^(.{1,130})-(\d{1,10})$/.exec(code.trim());
  if (!match || !Number(match[2]) || typeof pin !== 'string' || !/^\d{4}$/.test(pin)) fail(403, 'bad_student_credentials');
  const prefix = clean(match[1], 130), no = Number(match[2]);
  if (!prefix) fail(403, 'bad_student_credentials');

  // Match SQLite NOCASE when counting guesses so alternate spellings share the same limit.
  const folded = prefix.replace(/[a-z]/g, (letter) => letter.toUpperCase());
  const [network, target] = await Promise.all([
    hmac(env, 'report-ip:' + (req.headers.get('CF-Connecting-IP') || '')),
    hmac(env, 'report-code:' + studentCode(folded, no))
  ]);
  const day = Math.floor(Date.now() / DAY), until = (day + 1) * DAY;
  const networkKey = 'report-network:' + network.slice(0, 32) + ':' + day;
  const targetKey = 'report-target:' + target.slice(0, 32) + ':' + day;
  if (!await reserveReportGuess(env, networkKey, until, 40)) fail(429, 'too_many');
  if (!await reserveReportGuess(env, targetKey, until, 16)) {
    await releaseReportGuess(env, networkKey).run();
    fail(429, 'too_many');
  }

  const student = await env.DB.prepare(`SELECT s.id, s.no, s.pin, s.class_id, k.name AS class_name, k.prefix AS student_code_prefix
    FROM class_student_codes k JOIN students s ON s.class_id = k.class_id
    WHERE k.prefix = ? AND s.no = ? AND s.active = 1 AND s.pin = ?`).bind(prefix, no, pin).first();
  if (!student) fail(403, 'bad_student_credentials');
  await env.DB.batch([releaseReportGuess(env, networkKey), releaseReportGuess(env, targetKey)]);
  return student;
}

async function studentReportLookup(req, env) {
  const body = await readBody(req, 1024);
  const student = await verifyStudentCode(req, env, body);
  const { remember_view } = body;
  let viewToken;
  if (remember_view === true) {
    const expires = Date.now() + STUDENT_VIEW_MS;
    viewToken = student.id + '.' + expires + '.' + await signStudentView(env, student, expires);
  }
  return personalReport(env, student, 'bad_student_credentials', viewToken);
}

function personalClassWeeks(report, signals = false) {
  return report.weeks.map((week) => {
    const row = week.students[0];
    const work = new Map(week.work.map(({ code, title, mode, close_at }) => [code, { title, mode, close_at }]));
    const result = { start: week.start, end: week.end, average: row.average, test_count: row.test_count,
      homework: row.homework, results: row.results.map((item) => ({ ...work.get(item.code), ...item })) };
    if (signals) result.signals = { low: row.low, missing: row.missing, high: row.high, improved: row.improved, change: row.change };
    return result;
  });
}

async function personalReport(env, student, errorCode, viewToken) {
  const report = reportPayload(await classReportData(env, student.class_id, { studentId: student.id }));
  if (!report.roster.length) fail(403, errorCode);
  const weeks = personalClassWeeks(report);
  const upcoming = weeks.pop().results;
  return json({
    student: { name: report.roster[0].name, code: studentCode(student.student_code_prefix, student.no) },
    class_name: student.class_name,
    weeks,
    upcoming,
    view_token: viewToken
  });
}

async function getAssignment(req, env, code) {
  const t = await auth(req, env), a = await ownAssignment(env, t, code, true), items = JSON.parse(a.items);
  await finalizeDue(env, a, items);
  const students = await studentsOf(env, a.class_id, true);
  const r = await env.DB.prepare('SELECT id, student_id, answers, frame, essay, pin_fails, started_at, saved_at, submitted_at, auto, late, score, max, away FROM attempts WHERE assignment_id = ?').bind(code).all();
  const cls = await env.DB.prepare('SELECT name, grade, self_join FROM classes WHERE id = ?').bind(a.class_id).first();
  const ph = hasEs(items) ? (await env.DB.prepare('SELECT id, attempt_id, item, ink FROM photos WHERE assignment_id = ? ORDER BY created_at').bind(code).all()).results : [];
  return json({
    assignment: pubAssignment(a), class: cls, items, now: Date.now(), per: parse(a.per, null), photos_on: !!env.ESSAY_PHOTOS,
    students: students.map((s) => ({ id: s.id, no: s.no, name: s.name, active: s.active })),
    attempts: r.results.map((x) => {
      const mine = ph.filter((p) => p.attempt_id === x.id), frame = parse(x.frame, null);
      return { student_id: x.student_id, answers: JSON.parse(x.answers || '{}'), pin_locked: x.pin_fails >= MAX_PIN_FAILS, started_at: x.started_at, saved_at: x.saved_at, submitted_at: x.submitted_at, auto: !!x.auto, late: !!x.late, score: x.score, max: x.max, away: x.away || 0,
        ...(frame && a.per ? { ord: frame.ord } : {}),
        ...(ph.length || x.essay ? { essay: parse(x.essay, {}), photos: mine.map((p) => ({ id: p.id, i: p.item, ink: parse(p.ink, null) })), wait: x.submitted_at ? markAtt(items, x, countOf(x, mine)).wait : 0 } : {}) };
    })
  });
}

/* The teacher edits an assignment after setting it: title, timetable, options. The questions and the kind of assignment
   never change (the students' marks would stop matching). Once a student has started: the opening time stays put; a
   test's time allowed, late window and closing time never shrink (to stop early there is "close now"); a homework
   limit per student never shrinks or appears (its due time may still move, like "close now"); page-leaving tracking
   cannot be switched on behind the students' backs. A test that has closed with students in it is not reopened: its
   answers are already on their screens. Times within a minute of the old ones count as unchanged (the form's clock
   has no seconds). */
async function patchAssignment(req, env, code) {
  const t = await auth(req, env), a = await ownAssignment(env, t, code, false), b = await readBody(req), now = Date.now();
  const started = (await env.DB.prepare('SELECT count(*) AS n FROM attempts WHERE assignment_id = ? AND started_at IS NOT NULL').bind(code).first()).n;
  const test = a.mode === 'test', closed = a.close_at <= now;
  const title = b.title != null ? clean(b.title, 120) || a.title : a.title;
  const moved = (v, old) => v != null && Math.abs(num(v, 0, 4e12, old) - old) >= MIN;
  const curLate = test ? Math.max(0, Math.round((a.close_at - a.open_at) / MIN) - a.duration_min) : 0;
  let w = { open: a.open_at, close: a.close_at }, dur = a.duration_min;
  if (b.close_now) w = { open: Math.min(a.open_at, now), close: now };
  else if (test && (moved(b.open_at, a.open_at) || (b.duration_min != null && num(b.duration_min, 0, 300, dur) !== dur) || (b.late_min != null && num(b.late_min, 0, 1440, curLate) !== curLate))) {
    // a test is set by its start, the time allowed and the late window; the closing time follows from them
    const open = moved(b.open_at, a.open_at) ? num(b.open_at, 0, 4e12, a.open_at) : a.open_at;
    dur = b.duration_min != null ? num(b.duration_min, 0, 300, a.duration_min) : a.duration_min;
    const late = b.late_min != null ? num(b.late_min, 0, 1440, curLate) : curLate;
    if (!(dur >= 1)) fail(400, 'need_duration');
    if (started && closed) fail(409, 'test_closed');
    if (started && open !== a.open_at) fail(409, 'started');
    if (started && (dur < a.duration_min || late < curLate)) fail(409, 'started_shorter');
    w = window_({ open_at: open, close_at: open + (late + dur) * MIN }, null);
  } else if (moved(b.open_at, a.open_at) || moved(b.close_at, a.close_at)) {
    const open = moved(b.open_at, a.open_at) ? num(b.open_at, 0, 4e12, a.open_at) : a.open_at;
    const close = moved(b.close_at, a.close_at) ? num(b.close_at, 0, 4e12, a.close_at) : a.close_at;
    if (started && open !== a.open_at) fail(409, 'started');
    if (test && started && closed && close > now) fail(409, 'test_closed');
    if (test && started && close < a.close_at) fail(409, 'started_shorter');
    if (test && close - open < dur * MIN) fail(400, 'bad_time');
    w = window_({ open_at: open, close_at: close }, a);
  }
  if (!test && b.duration_min != null) {
    dur = num(b.duration_min, 0, 300, a.duration_min);
    // homework: a limit per student may grow or go away once someone has started, never shrink or appear
    if (started && dur !== a.duration_min && (dur && (!a.duration_min || dur < a.duration_min))) fail(409, 'started_shorter');
  }
  const showKey = test ? 'close' : b.show_key === 'submit' || b.show_key === 'close' ? b.show_key : a.show_key;
  const pin = test ? 1 : typeof b.require_pin === 'boolean' ? (b.require_pin ? 1 : 0) : a.require_pin;
  const shuffle = test ? 1 : typeof b.shuffle === 'boolean' ? (b.shuffle ? 1 : 0) : a.shuffle;
  let away = a.track_away ? 1 : 0;
  if (a.mode === 'home' && typeof b.track_away === 'boolean' && (b.track_away ? 1 : 0) !== away) {
    if (started && b.track_away) fail(409, 'started');
    away = b.track_away ? 1 : 0;
  }
  await env.DB.prepare('UPDATE assignments SET title = ?, open_at = ?, close_at = ?, duration_min = ?, show_key = ?, require_pin = ?, shuffle = ?, track_away = ?, purge_at = ? WHERE id = ?')
    .bind(title, w.open, w.close, dur, showKey, pin, shuffle, away, w.close + KEEP_DAYS * DAY, code).run();
  return json({ assignment: pubAssignment(Object.assign(a, { title, open_at: w.open, close_at: w.close, duration_min: dur, show_key: showKey, require_pin: pin, shuffle, track_away: away })), started, now });
}

async function deleteAssignment(req, env, code) {
  const t = await auth(req, env); await ownAssignment(env, t, code, false);
  await env.DB.batch([env.DB.prepare('DELETE FROM attempts WHERE assignment_id = ?').bind(code), env.DB.prepare('DELETE FROM assignments WHERE id = ?').bind(code)]);
  await sweepPhotos(env, code);
  return json({ ok: true });
}

async function resetAttempt(req, env, code) {
  const t = await auth(req, env); await ownAssignment(env, t, code, false);
  const b = await readBody(req);
  await env.DB.prepare('DELETE FROM attempts WHERE assignment_id = ? AND student_id = ?').bind(code, String(b.student_id || '')).run();
  await sweepPhotos(env, code);
  return json({ ok: true });
}

/* ------------------------------------------------------------------ written answers handed in as photos */
const PHOTO_MAX = 900e3, PHOTOS_PER_Q = 4, PHOTOS_PER_ATTEMPT = 12, INK_MAX = 60e3;
const photoKey = (id) => 'bai-lam/' + id + '.jpg';
function photoStore(env) { if (!env.ESSAY_PHOTOS) fail(503, 'photos_off'); return env.ESSAY_PHOTOS; }
async function photoBytes(env, id) {
  const obj = await photoStore(env).get(photoKey(id));
  if (!obj) fail(404, 'no_photo');
  return new Response(obj.body, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, no-store' } });
}
/* Photos whose attempt is gone (reset, removed after 30 days, a deleted assignment, class or account) leave the bucket. */
async function sweepPhotos(env, code) {
  const r = await env.DB.prepare('SELECT p.id FROM photos p WHERE (? IS NULL OR p.assignment_id = ?) AND NOT EXISTS (SELECT 1 FROM attempts x WHERE x.id = p.attempt_id) LIMIT 500').bind(code || null, code || null).all();
  if (!r.results.length) return 0;
  const ids = r.results.map((x) => x.id);
  if (env.ESSAY_PHOTOS) await env.ESSAY_PHOTOS.delete(ids.map(photoKey));
  await env.DB.prepare('DELETE FROM photos WHERE id IN (' + ids.map(() => '?').join(',') + ')').bind(...ids).run();
  return ids.length;
}

/* a student adds a photo of the work for one written question (display number i), before handing in */
async function hwPhoto(req, env, code) {
  const store = photoStore(env), b = await readBody(req, 1.3e6), now = Date.now();
  const a = await assignmentByCode(env, code, true), att = await attemptByToken(env, code, b.token), items = JSON.parse(a.items);
  if (att.submitted_at) fail(409, 'submitted');
  if (now > deadlineOf(a, att) + SLACK) fail(410, 'closed', { deadline: deadlineOf(a, att) });
  const frame = JSON.parse(att.frame), ci = frame.ord[num(b.i, 0, 999, -1)];
  if (ci == null || !items[ci] || items[ci].y !== 'es') fail(400, 'not_written');
  if (typeof b.data !== 'string') fail(400, 'bad_photo');
  let bytes;
  try { bytes = Uint8Array.from(atob(b.data.replace(/^data:image\/jpeg;base64,/, '')), (c) => c.charCodeAt(0)); } catch { fail(400, 'bad_photo'); }
  if (bytes.length < 200 || bytes.length > PHOTO_MAX || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) fail(400, 'bad_photo');
  const have = (await env.DB.prepare('SELECT item, count(*) AS n FROM photos WHERE attempt_id = ? GROUP BY item').bind(att.id).all()).results;
  if (have.reduce((s, x) => s + x.n, 0) >= PHOTOS_PER_ATTEMPT || (have.find((x) => x.item === ci) || { n: 0 }).n >= PHOTOS_PER_Q) fail(429, 'too_many_photos');
  const id = randId(20);
  await store.put(photoKey(id), bytes, { httpMetadata: { contentType: 'image/jpeg' } });
  await env.DB.prepare('INSERT INTO photos (id, assignment_id, attempt_id, item, size, created_at) VALUES (?, ?, ?, ?, ?, ?)').bind(id, code, att.id, ci, bytes.length, now).run();
  return json({ photo: { id, i: frame.ord.indexOf(ci) }, now });
}
async function hwPhotoDelete(req, env, code, id) {
  const b = await readBody(req), att = await attemptByToken(env, code, b.token);
  if (att.submitted_at) fail(409, 'submitted');
  const row = await env.DB.prepare('SELECT id FROM photos WHERE id = ? AND attempt_id = ?').bind(id, att.id).first();
  if (!row) fail(404, 'no_photo');
  await photoStore(env).delete(photoKey(id));
  await env.DB.prepare('DELETE FROM photos WHERE id = ?').bind(id).run();
  return json({ ok: true, now: Date.now() });
}
async function hwPhotoView(req, env, code, id) {
  const b = await readBody(req), att = await attemptByToken(env, code, b.token);
  if (!(await env.DB.prepare('SELECT 1 FROM photos WHERE id = ? AND attempt_id = ?').bind(id, att.id).first())) fail(404, 'no_photo');
  return photoBytes(env, id);
}
async function teacherPhoto(req, env, code, id) {
  const t = await auth(req, env); await ownAssignment(env, t, code, false);
  if (!(await env.DB.prepare('SELECT 1 FROM photos WHERE id = ? AND assignment_id = ?').bind(id, code).first())) fail(404, 'no_photo');
  return photoBytes(env, id);
}
/* The teacher marks one written question of one student: points (or null to clear), a comment, pen marks on photos. */
async function markEssay(req, env, code) {
  const t = await auth(req, env), a = await ownAssignment(env, t, code, true), items = JSON.parse(a.items), b = await readBody(req, 300e3);
  const att = await env.DB.prepare('SELECT * FROM attempts WHERE assignment_id = ? AND student_id = ?').bind(code, String(b.student_id || '')).first();
  if (!att || !att.started_at) fail(404, 'no_attempt');
  const ci = num(b.i, 0, 999, -1), it = items[ci];
  if (!it || it.y !== 'es') fail(400, 'not_written');
  const essay = parse(att.essay, {});
  if (b.p === null) delete essay[ci];
  else {
    const p = Math.round(Number(b.p) * 4) / 4;
    if (!(p >= 0 && p <= it.p)) fail(400, 'bad_points');
    essay[ci] = { p, c: clean(b.c, 500) };
  }
  const stmts = [];
  if (b.ink && typeof b.ink === 'object') {
    const mine = (await env.DB.prepare('SELECT id FROM photos WHERE attempt_id = ? AND item = ?').bind(att.id, ci).all()).results.map((x) => x.id);
    Object.keys(b.ink).forEach((id) => {
      if (!mine.includes(id)) fail(400, 'no_photo');
      const ink = b.ink[id] == null ? null : JSON.stringify(cleanInk(b.ink[id]));
      if (ink && ink.length > INK_MAX) fail(413, 'too_big');
      stmts.push(env.DB.prepare('UPDATE photos SET ink = ? WHERE id = ?').bind(ink, id));
    });
  }
  const photos = await photosOf(env, att, items), next = Object.assign({}, att, { essay: JSON.stringify(essay) }), sc = markAtt(items, next, countOf(att, photos));
  stmts.push(env.DB.prepare('UPDATE attempts SET essay = ?, score = CASE WHEN submitted_at IS NULL THEN score ELSE ? END, max = CASE WHEN submitted_at IS NULL THEN max ELSE ? END WHERE id = ?').bind(JSON.stringify(essay), sc.score, sc.max, att.id));
  await env.DB.batch(stmts);
  return json({ essay, score: att.submitted_at ? sc.score : att.score, max: att.submitted_at ? sc.max : att.max, wait: sc.wait, now: Date.now() });
}
/* pen marks: up to 200 strokes of up to 400 points, each point x, y in 0..1000 of the photo; colour red or green */
function cleanInk(ink) {
  if (!Array.isArray(ink) || ink.length > 200) fail(400, 'bad_ink');
  return ink.map((st) => {
    if (!st || !Array.isArray(st.p) || st.p.length > 800) fail(400, 'bad_ink');
    return { c: st.c === 'g' ? 'g' : 'r', p: st.p.map((v) => num(v, 0, 1000, 0)) };
  });
}

/* ------------------------------------------------------------------ the teacher's own papers (never public) */
const PAPERS_MAX = 300;
async function listPapers(req, env) {
  const t = await auth(req, env);
  const r = await env.DB.prepare('SELECT id, title, lang, n, created_at, updated_at FROM papers WHERE teacher_id = ? ORDER BY updated_at DESC').bind(t.id).all();
  return json({ papers: r.results, now: Date.now() });
}
async function getPaper(req, env, id) {
  const t = await auth(req, env), x = await env.DB.prepare('SELECT * FROM papers WHERE id = ? AND teacher_id = ?').bind(id, t.id).first();
  if (!x) fail(404, 'no_paper');
  return json({ paper: { id: x.id, title: x.title, lang: x.lang, n: x.n, items: JSON.parse(x.items), created_at: x.created_at, updated_at: x.updated_at }, now: Date.now() });
}
async function savePaper(req, env, id) {
  const t = await auth(req, env), b = await readBody(req, 1.8e6), items = cleanItems(b.items), now = Date.now();
  const title = clean(b.title, 120) || 'Đề của tôi', lang = b.lang === 'en' ? 'en' : 'vi';
  if (id) {
    const r = await env.DB.prepare('UPDATE papers SET title = ?, lang = ?, items = ?, n = ?, updated_at = ? WHERE id = ? AND teacher_id = ?').bind(title, lang, JSON.stringify(items), items.length, now, id, t.id).run();
    if (!r.meta.changes) fail(404, 'no_paper');
  } else {
    if ((await env.DB.prepare('SELECT count(*) AS n FROM papers WHERE teacher_id = ?').bind(t.id).first()).n >= PAPERS_MAX) fail(429, 'too_many_papers');
    id = randId(12);
    await env.DB.prepare('INSERT INTO papers (id, teacher_id, title, lang, items, n, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(id, t.id, title, lang, JSON.stringify(items), items.length, now, now).run();
  }
  return json({ paper: { id, title, lang, n: items.length, updated_at: now }, now });
}
async function deletePaper(req, env, id) {
  const t = await auth(req, env);
  await env.DB.prepare('DELETE FROM papers WHERE id = ? AND teacher_id = ?').bind(id, t.id).run();
  return json({ ok: true, now: Date.now() });
}

/* ------------------------------------------------------------------ marking */
function numVal(s) { s = String(s).replace(/\s/g, '').replace(',', '.'); return s === '' || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s) ? NaN : Number(s); }
function has(it, a) { a = a == null ? '' : String(a); return it.y === 'tf' ? /[TF]/.test(a) : a.trim() !== ''; }
function tfRight(it, a) { let c = 0; for (let j = 0; j < 4; j++) if (String(a).charAt(j) === it.k.charAt(j)) c++; return c; }
function pts(it, a) {
  if (!has(it, a)) return 0;
  a = String(a);
  if (it.y === 'mc') return a === it.k ? MAXP.mc : 0;
  if (it.y === 'tf') return TFP[tfRight(it, a)];
  const v = numVal(a), w = numVal(it.k);
  if (!isNaN(v) && !isNaN(w)) return Math.abs(v - w) < 1e-9 ? MAXP.sa : 0;
  const n = (s) => String(s).toLowerCase().replace(/\s/g, '').replace(/,/g, '.');
  return n(a) === n(it.k) ? MAXP.sa : 0;
}
const maxOf = (it) => it.y === 'es' ? it.p : MAXP[it.y];
const r3 = (x) => Math.round(x * 1000) / 1000;
/* ord: the questions this student got (all of them unless the work was made for each student).
   Written answers (es) count once the teacher has marked them; one handed in with photos and not marked yet stays out
   of both the score and the maximum (wait), one with no photo counts as 0. */
function mark(items, answers, ord, essay, photoN) {
  let got = 0, max = 0, wait = 0;
  (ord || items.map((_, i) => i)).forEach((i) => {
    const it = items[i];
    if (!it) return;
    if (it.y === 'es') {
      const g = essay && essay[i];
      if (g && typeof g.p === 'number') { got += Math.min(g.p, it.p); max += it.p; }
      else if (photoN && photoN[i]) wait++;
      else max += it.p;
      return;
    }
    got += pts(it, answers[i]); max += MAXP[it.y];
  });
  return { score: r3(got), max: r3(max), wait };
}
const parse = (s, d) => { try { return s ? JSON.parse(s) : d; } catch { return d; } };
const hasEs = (items) => items.some((it) => it.y === 'es');
/* how many photos each attempt has for each written question: { attemptId: { index: n } } */
async function photoCounts(env, code, items) {
  const out = {};
  if (!hasEs(items)) return out;
  const r = await env.DB.prepare('SELECT attempt_id, item, count(*) AS n FROM photos WHERE assignment_id = ? GROUP BY attempt_id, item').bind(code).all();
  r.results.forEach((x) => { (out[x.attempt_id] = out[x.attempt_id] || {})[x.item] = x.n; });
  return out;
}
function markAtt(items, att, counts) {
  const frame = parse(att.frame, null);
  return mark(items, parse(att.answers, {}), frame ? frame.ord : null, parse(att.essay, {}), counts && counts[att.id]);
}

/* The student's own order of questions and options. Answers are kept in the teacher's order (canonical). */
function makeFrame(items, shuffle, only) {
  const idx = only || items.map((_, i) => i), perm = {};
  if (!shuffle) return { ord: idx, perm };
  idx.forEach((i) => { if (items[i].y === 'mc' && !items[i].x) perm[i] = shuffled([0, 1, 2, 3]); });
  // keep the parts (multiple choice, true/false, short answer, written) together, shuffle inside each part
  const ord = [].concat(...['mc', 'tf', 'sa', 'es'].map((y) => shuffled(idx.filter((i) => items[i].y === y))));
  return { ord, perm };
}
function toCanon(frame, items, disp) {
  const out = {};
  if (!disp || typeof disp !== 'object') return out;
  Object.keys(disp).forEach((k) => {
    const d = Number(k), ci = frame.ord[d];
    if (!Number.isInteger(d) || ci == null) return;
    let a = String(disp[k] == null ? '' : disp[k]).slice(0, 20);
    const it = items ? items[ci] : null, p = frame.perm[ci];
    if (p && /^[ABCD]$/.test(a)) a = 'ABCD'[p['ABCD'.indexOf(a)]];
    if (it && it.y === 'tf' && !/^[TF-]{4}$/.test(a)) return;
    if (a.trim()) out[ci] = a;
  });
  return out;
}
function toDisp(frame, canon) {
  const out = {};
  frame.ord.forEach((ci, d) => {
    let a = canon[ci];
    if (a == null) return;
    const p = frame.perm[ci];
    if (p && /^[ABCD]$/.test(a)) a = 'ABCD'[p.indexOf('ABCD'.indexOf(a))];
    out[d] = a;
  });
  return out;
}
function studentItems(items, frame) {
  return frame.ord.map((ci) => {
    const it = items[ci], p = frame.perm[ci], o = { y: it.y, q: it.q };
    if (it.o) o.o = p ? p.map((j) => it.o[j]) : it.o;
    if (it.c) o.c = it.c;
    if (it.y === 'es') o.p = it.p;
    return o;
  });
}
function deadlineOf(a, att) {
  const d = a.duration_min && att && att.started_at ? att.started_at + a.duration_min * MIN : Infinity;
  return Math.min(a.close_at, d);
}

/* Attempts whose time is up but were never handed in: mark what was saved. */
async function finalizeDue(env, a, items) {
  const now = Date.now();
  const r = await env.DB.prepare('SELECT id, started_at, answers, frame, essay FROM attempts WHERE assignment_id = ? AND submitted_at IS NULL AND started_at IS NOT NULL').bind(a.id).all();
  const due = r.results.filter((x) => deadlineOf(a, x) + GRACE < now);
  if (!due.length) return;
  const counts = await photoCounts(env, a.id, items);
  await env.DB.batch(due.map((x) => {
    const s = markAtt(items, x, counts);
    return env.DB.prepare('UPDATE attempts SET submitted_at = ?, auto = 1, score = ?, max = ? WHERE id = ? AND submitted_at IS NULL').bind(deadlineOf(a, x), s.score, s.max, x.id);
  }));
}

/* ------------------------------------------------------------------ student side */
async function assignmentByCode(env, code, withItems) {
  if (!/^[0-9A-Z]{6}$/.test(code)) fail(404, 'no_assignment');
  const a = await env.DB.prepare('SELECT ' + (withItems ? 'a.*' : 'a.id, a.class_id, a.teacher_id, a.title, a.lang, a.mode, a.open_at, a.close_at, a.duration_min, a.require_pin, a.track_away, a.show_key, a.shuffle, a.n') + ', c.name AS class_name, c.self_join AS self_join, t.name AS teacher_name, k.prefix AS student_code_prefix FROM assignments a JOIN classes c ON c.id = a.class_id JOIN teachers t ON t.id = a.teacher_id JOIN class_student_codes k ON k.class_id = a.class_id WHERE a.id = ?').bind(code).first();
  if (!a) fail(404, 'no_assignment');
  return a;
}

async function hwInfo(env, code) {
  const a = await assignmentByCode(env, code, true), items = JSON.parse(a.items);
  // Anyone with the code can open this, so full names stay with the teacher: the list shows "12. N. V. An".
  const roster = (await studentsOf(env, a.class_id, false)).map((s) => ({ id: s.id, no: s.no, nick: shortName(s.name), code: studentCode(a.student_code_prefix, s.no) }));
  // work made for each student: the numbers shown before starting are those of the general set ("*")
  const only = perOf(a, '*'), parts = { mc: 0, tf: 0, sa: 0 };
  (only || items.map((_, i) => i)).forEach((i) => { parts[items[i].y] = (parts[items[i].y] || 0) + 1; });
  return json({
    code: a.id, title: a.title, class_name: a.class_name, teacher: a.teacher_name, lang: a.lang, mode: a.mode,
    open_at: a.open_at, close_at: a.close_at, duration_min: a.duration_min, require_pin: !!a.require_pin, track_away: tracksAway(a), show_key: a.show_key,
    n: only ? only.length : a.n, own: !!only, photos_on: !!env.ESSAY_PHOTOS, parts, roster, self_join: !!a.self_join, now: Date.now()
  });
}

/* A student who is not on the list types their name (only when the class allows it). They get a personal code at once,
   shown on their screen to write down; the teacher sees the name marked "added by the student". */
async function hwJoin(req, env, code) {
  const b = await readBody(req), now = Date.now(), a = await assignmentByCode(env, code, false);
  if (!a.self_join) fail(403, 'no_self_join');
  if (now < a.open_at) fail(425, 'not_open', { open_at: a.open_at });
  if (now >= a.close_at) fail(410, 'closed', { close_at: a.close_at });
  if (a.mode === 'test' && a.duration_min && now > a.close_at - a.duration_min * MIN + SLACK) fail(410, 'late_start', { last_start: a.close_at - a.duration_min * MIN });
  const name = clean(b.name, 60);
  if (name.length < 3 || !/\p{L}/u.test(name)) fail(400, 'bad_name');
  if (privateBits(name)) fail(400, 'private_in_name');
  const all = await studentsOf(env, a.class_id, true), act = all.filter((s) => s.active);
  if (act.some((s) => normName(s.name) === normName(name))) fail(409, 'name_taken');
  if (act.length >= MAX_STUDENTS) fail(400, 'class_full');
  const id = randId(12), pin = newPin(new Set(all.map((s) => s.pin)));
  const { no } = await env.DB.prepare(`INSERT INTO students (id, class_id, no, name, pin, self, joined_at)
    SELECT ?, ?, COALESCE(max(no), 0) + 1, ?, ?, 1, ? FROM students WHERE class_id = ? RETURNING no`)
    .bind(id, a.class_id, name, pin, now, a.class_id).first();
  return json({ sid: id, pin, no, name, code: studentCode(a.student_code_prefix, no), now });
}

async function attemptByToken(env, code, token) {
  if (typeof token !== 'string' || !/^[0-9a-f]{64}$/.test(token)) fail(401, 'token');
  const x = await env.DB.prepare('SELECT * FROM attempts WHERE token = ? AND assignment_id = ?').bind(await sha256(token), code).first();
  if (!x) fail(401, 'token');
  return x;
}

/* photos: this attempt's photos ({ id, item, ink }), for the written questions */
function resultOf(a, items, frame, att, now, photos) {
  const canon = JSON.parse(att.answers || '{}'), disp = toDisp(frame, canon), sitems = studentItems(items, frame), essay = parse(att.essay, {});
  const open = a.show_key === 'submit' || now >= a.close_at;
  const st = { n: frame.ord.length, blank: 0, wrong: [], tf: { pts: 0, max: 0 }, sa: { n: 0, ok: 0 }, written: [], es: { n: 0, wait: 0 } };
  let got = 0, max = 0;
  const mine = (ci) => (photos || []).filter((x) => x.item === ci).map((x) => ({ id: x.id, ink: parse(x.ink, null) }));
  const review = frame.ord.map((ci, d) => {
    const it = items[ci];
    if (it.y === 'es') {
      // marked by the teacher; the marks, comment and pen marks show as soon as they are given
      const g = essay[ci], ph = mine(ci), marked = !!(g && typeof g.p === 'number'), p = marked ? Math.min(g.p, it.p) : 0;
      st.es.n++;
      if (marked || !ph.length) { got += p; max += it.p; if (p < it.p) st.wrong.push(String(d + 1)); }
      else st.es.wait++;
      if (!ph.length) st.blank++;
      return { ...sitems[d], e: open ? it.e || '' : '', photos: ph, pts: marked ? p : null, max: it.p, c: g && g.c ? g.c : '', lt: it.lt || '', v: it.v };
    }
    const p = pts(it, canon[ci]);
    got += p; max += MAXP[it.y];
    if (p < MAXP[it.y]) st.wrong.push(String(d + 1));
    if (!has(it, canon[ci])) st.blank++;
    if (it.y === 'tf') { st.tf.max += 1; st.tf.pts += p; }
    if (it.y === 'sa') { st.sa.n++; if (p) st.sa.ok++; }
    if (!open) return null;
    const perm = frame.perm[ci];
    let k = it.k;
    if (perm && it.y === 'mc') k = 'ABCD'[perm.indexOf('ABCD'.indexOf(it.k))];
    return { ...sitems[d], k, e: it.e || '', mine: disp[d] ?? '', pts: p, max: MAXP[it.y],
      lt: it.lt || '', v: it.v, grade: it.grade, lesson_id: it.lesson_id, topic_id: it.topic_id, topic_title: it.topic_title,
      ...(it.x ? { x: 1 } : {}) };
  });
  // written answers come back with the teacher's marks even before the key opens; the other questions stay hidden
  return { got: r3(got), max: r3(max), stats: st, auto: !!att.auto, late: !!att.late, submitted_at: att.submitted_at, review: open ? review : null, key_at: open ? null : a.close_at,
    ...(st.es.n && !open ? { written: frame.ord.map((ci, d) => items[ci].y === 'es' ? Object.assign({ n: d + 1 }, review[d]) : null).filter(Boolean) } : {}) };
}

async function hwStart(req, env, code) {
  const b = await readBody(req), now = Date.now(), a = await assignmentByCode(env, code, true), items = JSON.parse(a.items);
  const viewer = b.view_token == null ? null : await studentForView(env, b.view_token);
  if (viewer && viewer.class_id !== a.class_id) fail(403, 'student_view_class');
  let att = null;
  if (b.token) {
    att = await attemptByToken(env, code, b.token).catch(() => null);
    if (viewer && att?.student_id !== viewer.id) att = null;
  }
  let token = att ? b.token : null;
  if (!att) {
    const sid = viewer ? viewer.id : String(b.sid || '');
    const s = viewer || await env.DB.prepare('SELECT * FROM students WHERE id = ? AND class_id = ? AND active = 1').bind(sid, a.class_id).first();
    if (!s) fail(404, 'no_student');
    att = await env.DB.prepare('SELECT * FROM attempts WHERE assignment_id = ? AND student_id = ?').bind(code, sid).first();
    if (a.require_pin && att?.pin_fails >= MAX_PIN_FAILS) fail(423, 'pin_locked');
    if (a.require_pin && !viewer) {
      if (String(b.pin || '').replace(/\D/g, '') !== s.pin) {
        if (att) await env.DB.prepare('UPDATE attempts SET pin_fails = pin_fails + 1 WHERE id = ?').bind(att.id).run();
        else await env.DB.prepare('INSERT INTO attempts (id, assignment_id, student_id, pin_fails) VALUES (?, ?, ?, 1) ON CONFLICT (assignment_id, student_id) DO UPDATE SET pin_fails = pin_fails + 1').bind(randId(16), code, sid).run();
        const f = (att ? att.pin_fails : 0) + 1;
        fail(403, f >= MAX_PIN_FAILS ? 'pin_locked' : 'bad_pin', { left: Math.max(0, MAX_PIN_FAILS - f) });
      }
    } else if (!viewer && att && att.token) fail(409, 'taken');
    if (now < a.open_at) fail(425, 'not_open', { open_at: a.open_at });
    if (now >= a.close_at && !(att && att.started_at)) fail(410, 'closed', { close_at: a.close_at });
    // a test: everyone gets the full time, so nobody may start after the last start time (close - duration)
    if (a.mode === 'test' && a.duration_min && !(att && att.started_at) && now > a.close_at - a.duration_min * MIN + SLACK) fail(410, 'late_start', { last_start: a.close_at - a.duration_min * MIN });
    token = hex(randBytes(32));
    const th = await sha256(token);
    const frame0 = JSON.stringify(makeFrame(items, a.shuffle, perOf(a, sid)));
    if (att) {
      await env.DB.prepare('UPDATE attempts SET token = ?, pin_fails = 0, started_at = COALESCE(started_at, ?), frame = COALESCE(frame, ?) WHERE id = ?').bind(th, now, frame0, att.id).run();
    } else {
      await env.DB.prepare('INSERT INTO attempts (id, assignment_id, student_id, token, frame, started_at) VALUES (?, ?, ?, ?, ?, ?)').bind(randId(16), code, sid, th, frame0, now).run();
    }
    att = await env.DB.prepare('SELECT * FROM attempts WHERE assignment_id = ? AND student_id = ?').bind(code, sid).first();
  } else if (now < a.open_at) fail(425, 'not_open', { open_at: a.open_at });
  const s = await env.DB.prepare('SELECT name, no FROM students WHERE id = ?').bind(att.student_id).first();
  const frame = JSON.parse(att.frame), deadline = deadlineOf(a, att), photos = await photosOf(env, att, items);
  if (!att.submitted_at && deadline + GRACE < now) {
    const sc = markAtt(items, att, countOf(att, photos));
    await env.DB.prepare('UPDATE attempts SET submitted_at = ?, auto = 1, score = ?, max = ? WHERE id = ?').bind(deadline, sc.score, sc.max, att.id).run();
    att.submitted_at = deadline; att.auto = 1; att.score = sc.score; att.max = sc.max;
  }
  return json({
    photos: photos.map((x) => ({ id: x.id, i: frame.ord.indexOf(x.item) })),
    // without a personal code anyone could start as anyone, so the page then gets only the given name
    token, name: s ? (a.require_pin ? s.name : nickOf(s.name)) : '', no: s ? s.no : 0, now, deadline, close_at: a.close_at, started_at: att.started_at, duration_min: a.duration_min, submitted: !!att.submitted_at,
    items: studentItems(items, frame), answers: toDisp(frame, JSON.parse(att.answers || '{}')), away: att.away || 0,
    result: att.submitted_at ? resultOf(a, items, frame, att, now, photos) : null
  });
}
/* one attempt's photos (only when the work has written questions) */
async function photosOf(env, att, items) {
  if (!hasEs(items)) return [];
  return (await env.DB.prepare('SELECT id, item, ink FROM photos WHERE attempt_id = ? ORDER BY created_at').bind(att.id).all()).results;
}
function countOf(att, photos) {
  const n = {};
  photos.forEach((x) => { n[x.item] = (n[x.item] || 0) + 1; });
  return { [att.id]: n };
}

/* save = keep a draft; submit = hand in and get marked. body: { token, answers (student's order), locked_at? } */
async function hwSave(req, env, code, submit) {
  const b = await readBody(req, 64e3), now = Date.now();
  const a = await assignmentByCode(env, code, submit), att = await attemptByToken(env, code, b.token);
  if (att.submitted_at) fail(409, 'submitted');
  const deadline = deadlineOf(a, att);
  if (now < a.open_at) fail(425, 'not_open', { open_at: a.open_at });
  let late = 0;
  if (now > deadline + SLACK) {
    const lockedAt = Number(b.locked_at);
    // the phone locked the answers in time but had no connection: accept within GRACE, marked late
    if (!(Number.isFinite(lockedAt) && lockedAt <= deadline + SLACK && now <= deadline + GRACE)) fail(410, 'closed', { deadline });
    late = 1; submit = true;
  }
  const frame = JSON.parse(att.frame);
  const items = submit ? JSON.parse(a.items || (await assignmentByCode(env, code, true)).items) : null;
  const canon = toCanon(frame, items, b.answers);
  const away = tracksAway(a) ? num(b.away, 0, 999, 0) : 0;
  if (!submit) {
    await env.DB.prepare('UPDATE attempts SET answers = ?, saved_at = ?, away = MAX(away, ?) WHERE id = ? AND submitted_at IS NULL').bind(JSON.stringify(canon), now, away, att.id).run();
    return json({ ok: true, now, deadline });
  }
  const photos = await photosOf(env, att, items), sc = markAtt(items, Object.assign({}, att, { answers: JSON.stringify(canon) }), countOf(att, photos));
  await env.DB.prepare('UPDATE attempts SET answers = ?, saved_at = ?, submitted_at = ?, late = ?, score = ?, max = ?, away = MAX(away, ?) WHERE id = ? AND submitted_at IS NULL').bind(JSON.stringify(canon), now, now, late, sc.score, sc.max, away, att.id).run();
  const done = Object.assign({}, att, { answers: JSON.stringify(canon), submitted_at: now, late, score: sc.score, max: sc.max });
  return json({ ok: true, now, deadline, result: resultOf(a, items, frame, done, now, photos) });
}

async function hwResult(req, env, code) {
  const b = await readBody(req), now = Date.now(), a = await assignmentByCode(env, code, true), att = await attemptByToken(env, code, b.token), items = JSON.parse(a.items);
  const frame = JSON.parse(att.frame), deadline = deadlineOf(a, att), photos = await photosOf(env, att, items);
  if (!att.submitted_at) {
    if (deadline + GRACE >= now) return json({ result: null, now, deadline });
    const sc = markAtt(items, att, countOf(att, photos));
    await env.DB.prepare('UPDATE attempts SET submitted_at = ?, auto = 1, score = ?, max = ? WHERE id = ?').bind(deadline, sc.score, sc.max, att.id).run();
    att.submitted_at = deadline; att.auto = 1;
  }
  return json({ result: resultOf(a, items, frame, att, now, photos), now, deadline });
}

/* ------------------------------------------------------------------ e-mail (Resend) */
const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function mailWelcome(name, rc, en) {
  return en ? {
    subject: 'Welcome to Lemonmath: your recovery code',
    text: 'Hello ' + name + ',\n\nYour Lemonmath teacher account is ready.\n\nRecovery code: ' + rc + '\n\nKeep this e-mail. If you forget your password, open https://lemonmath.com/classroom/#/recover and use this code (or ask for a reset code by e-mail).\n\nLemonmath'
  } : {
    subject: 'Chào mừng thầy cô đến với Lemonmath: mã khôi phục tài khoản',
    text: 'Kính chào ' + name + ',\n\nTài khoản giáo viên Lemonmath của thầy cô đã sẵn sàng.\n\nMã khôi phục: ' + rc + '\n\nThầy cô giữ lại email này. Khi quên mật khẩu, mở https://lemonmath.com/vi/lop-hoc/#/khoi-phuc và dùng mã này (hoặc nhận mã đặt lại qua email).\n\nLemonmath'
  };
}
function mailCode(code, en) {
  return en ? {
    subject: 'Lemonmath password reset code: ' + code,
    text: 'Your code to set a new Lemonmath password: ' + code + '\n\nIt works for ' + RESET_MIN + ' minutes. If you did not ask for it, ignore this e-mail; your password has not changed.\n\nLemonmath'
  } : {
    subject: 'Mã đặt lại mật khẩu Lemonmath: ' + code,
    text: 'Mã để đặt mật khẩu mới cho tài khoản Lemonmath của thầy cô: ' + code + '\n\nMã dùng được trong ' + RESET_MIN + ' phút. Nếu thầy cô không yêu cầu, hãy bỏ qua email này; mật khẩu vẫn giữ nguyên.\n\nLemonmath'
  };
}
function mailRecovery(name, rc, en) {
  return en ? {
    subject: 'Your new Lemonmath recovery code',
    text: 'Hello ' + name + ',\n\nYou made a new recovery code. The old one no longer works.\n\nRecovery code: ' + rc + '\n\nLemonmath'
  } : {
    subject: 'Mã khôi phục mới của tài khoản Lemonmath',
    text: 'Kính chào ' + name + ',\n\nThầy cô vừa tạo mã khôi phục mới; mã cũ không dùng được nữa.\n\nMã khôi phục: ' + rc + '\n\nLemonmath'
  };
}
/* Counts against the daily cap first; returns true when the mail was handed to Resend (sent in the background). */
async function mailLater(env, ctx, kind, to, msg) {
  if (!env.RESEND_API_KEY) return false;
  const now = Date.now(), day = await env.DB.prepare('SELECT count(*) AS n FROM mail_log WHERE at > ?').bind(now - DAY).first();
  if (day.n >= MAIL_PER_DAY) return false;
  await env.DB.prepare('INSERT INTO mail_log (kind, at) VALUES (?, ?)').bind(kind, now).run();
  const send = fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM || 'Lemonmath <khong-tra-loi@lemonmath.com>', to: [to], subject: msg.subject, text: msg.text, html: '<div style="font:16px/1.6 sans-serif">' + escH(msg.text).replace(/\n/g, '<br>') + '</div>' })
  }).then((r) => { if (!r.ok) return r.text().then((t) => console.error('resend ' + r.status + ' ' + t.slice(0, 300))); }).catch((e) => console.error('resend ' + e));
  if (ctx && ctx.waitUntil) ctx.waitUntil(send); else await send;
  return true;
}

/* ------------------------------------------------------------------ new-materials mail list */
/* A parent or teacher leaves an e-mail to hear when new materials come out. Double opt-in: the address is kept only
   once the link in the confirmation mail is opened (on the site page, which posts the key here, so a mail scanner
   that opens links does not confirm or unsubscribe anyone). The answer is the same whether or not the address is
   already on the list. */
// The unsubscribe key of an address: the same every time, so any mail to the list can carry it.
const subLeaveKey = async (env, email) => (await hmac(env, 'subleave:' + email)).slice(0, 24);
const subPage = (env, lang) => String(env.SITE_URL || 'https://lemonmath.com').replace(/\/+$/, '') + (lang === 'en' ? '/new-materials/' : '/vi/nhan-tai-lieu/');
function mailSubscribe(env, lang, key) {
  const page = subPage(env, lang);
  return lang === 'en' ? {
    subject: 'Confirm: new materials from Lemonmath',
    text: 'Hello,\n\nSomeone (probably you) asked for an e-mail when Lemonmath publishes new materials, using this address. To confirm, open this link:\n' + page + '#confirm=' + key +
      '\n\nIf it was not you, just ignore this mail: the address is deleted by itself after 7 days.\n\nLemonmath uses this address only to send new materials: no advertising, never shared. Every mail has a link to stop them.\n\nLemonmath'
  } : {
    subject: 'Xác nhận nhận tài liệu mới từ Lemonmath',
    text: 'Chào bạn,\n\nCó người (có lẽ là bạn) vừa đăng ký nhận email khi Lemonmath có tài liệu mới bằng địa chỉ này. Để xác nhận, bạn mở liên kết:\n' + page + '#confirm=' + key +
      '\n\nNếu không phải bạn, cứ bỏ qua thư này: địa chỉ sẽ tự xoá sau 7 ngày.\n\nLemonmath chỉ dùng địa chỉ này để gửi tài liệu mới, không quảng cáo, không chia sẻ cho ai. Thư nào cũng có liên kết để thôi nhận.\n\nLemonmath'
  };
}
async function subscribe(req, env, ctx) {
  const b = await readBody(req, 4000), email = normEmail(b.email), now = Date.now();
  const lang = b.lang === 'en' ? 'en' : 'vi', g = Number(b.grade), grade = Number.isInteger(g) && g >= 1 && g <= 12 ? g : null;
  if (b.website) return json({ ok: true, now });   // a field people never see: only robots fill it
  if (b.agree !== true) fail(400, 'need_agree');
  if (!isEmail(email)) fail(400, 'bad_email');
  if (!env.RESEND_API_KEY) fail(503, 'email_off');
  const rk = await rateKey(env, req, 'sub', SUB_PER_IP, now);
  await rateBump(env, rk, now);
  const row = await env.DB.prepare('SELECT confirmed_at, mailed_at FROM subscribers WHERE email = ?').bind(email).first();
  if (row && row.confirmed_at) {   // already on the list: keep the old links working, only note a new grade
    if (grade) await env.DB.prepare('UPDATE subscribers SET grade = ? WHERE email = ?').bind(grade, email).run();
    return json({ ok: true, now });
  }
  if (row && row.mailed_at > now - SUB_RESEND) return json({ ok: true, now });
  const sent = await env.DB.prepare("SELECT count(*) AS n FROM mail_log WHERE kind = 'subscribe' AND at > ?").bind(now - DAY).first();
  if (sent.n >= SUB_MAIL_PER_DAY) fail(503, 'mail_busy');
  const key = randId(24);
  await env.DB.prepare(`INSERT INTO subscribers (email, lang, grade, token, leave_token, consent_ver, consent_at, mailed_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT (email) DO UPDATE SET lang = excluded.lang, grade = excluded.grade, token = excluded.token, consent_ver = excluded.consent_ver,
    consent_at = excluded.consent_at, mailed_at = excluded.mailed_at, created_at = excluded.created_at`)
    .bind(email, lang, grade, await hmac(env, 'sub:' + key), await hmac(env, 'sub:' + await subLeaveKey(env, email)), SUB_CONSENT_VER, now, now, now).run();
  if (!await mailLater(env, ctx, 'subscribe', email, mailSubscribe(env, lang, key))) fail(503, 'mail_busy');
  if (env.MAIL_DEBUG === '1') return json({ ok: true, now, debug_key: key });   // local tests only (.dev.vars)
  return json({ ok: true, now });
}
async function subscriber(req, env) {
  const b = await readBody(req, 1000), key = String(b.t || '');
  if (!/^[a-z0-9]{24}$/.test(key)) fail(400, 'bad_link');
  return { token: await hmac(env, 'sub:' + key) };
}
async function subscribeConfirm(req, env) {
  const { token } = await subscriber(req, env), now = Date.now();
  const r = await env.DB.prepare('UPDATE subscribers SET confirmed_at = COALESCE(confirmed_at, ?) WHERE token = ? RETURNING email, lang, grade').bind(now, token).first();
  if (!r) fail(404, 'bad_link');
  return json({ ok: true, lang: r.lang, grade: r.grade, leave: await subLeaveKey(env, r.email), now });   // the page offers "stop" at once
}
async function subscribeLeave(req, env) {
  const { token } = await subscriber(req, env);
  const gone = await env.DB.prepare('DELETE FROM subscribers WHERE leave_token = ? RETURNING email').bind(token).first();
  if (gone) await env.DB.prepare('DELETE FROM newsletter_sent WHERE email = ?').bind(gone.email).run();
  return json({ ok: true, now: Date.now() });   // the same answer when the address was already gone
}

/* The owner's mail about new materials, started by the "Send new-materials email" workflow
   (.github/workflows/newsletter.yml, tools/newsletter.js), which sets a fresh NEWSLETTER_KEY secret for each run and
   replaces it when done. mode "count": how many confirmed sign-ups it would reach; "test": the mail to one address only;
   "send": record the mail (once per ref) and send the first batch; the morning cron sends the rest, day by day. */
const NEWS_FOOT = {
  vi: (page, key) => '\n\n--\nBạn nhận thư này vì đã đăng ký nhận tài liệu mới ở lemonmath.com. Muốn thôi nhận, mở liên kết này: ' + page + '#leave=' + key,
  en: (page, key) => '\n\n--\nYou get this mail because you signed up for new materials at lemonmath.com. To stop, open this link: ' + page + '#leave=' + key
};
async function newsletterMail(env, n, sub) {
  const en = sub.lang === 'en' && n.subject_en && n.body_en, lang = en ? 'en' : 'vi';
  return { to: sub.email, subject: en ? n.subject_en : n.subject_vi, text: (en ? n.body_en : n.body_vi) + NEWS_FOOT[lang](subPage(env, lang), await subLeaveKey(env, sub.email)) };
}
const linkify = (t) => escH(t).replace(/https:\/\/[^\s<]+[^\s<.,;:!?)]/g, (u) => '<a href="' + u + '">' + u + '</a>').replace(/\n/g, '<br>');
async function resendBatch(env, mails) {
  const from = env.MAIL_FROM || 'Lemonmath <khong-tra-loi@lemonmath.com>';
  const r = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST', headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(mails.map((x) => ({ from, to: [x.to], reply_to: 'support@lemonmath.com', subject: x.subject, text: x.text, html: '<div style="font:16px/1.6 sans-serif">' + linkify(x.text) + '</div>' })))
  });
  if (!r.ok) { console.error('resend batch ' + r.status + ' ' + (await r.text()).slice(0, 300)); return false; }
  return true;
}
const newsAudience = "FROM subscribers s WHERE s.confirmed_at IS NOT NULL AND s.confirmed_at <= ? AND (? IS NULL OR s.grade IS NULL OR s.grade = ?)";
/* One batch of an unfinished mail (the oldest first); returns { sent, left }. */
async function newsletterBatch(env) {
  const n = await env.DB.prepare('SELECT * FROM newsletters WHERE done_at IS NULL ORDER BY id LIMIT 1').first();
  if (!n || !env.RESEND_API_KEY) return { sent: 0, left: 0 };
  const now = Date.now(), day = await env.DB.prepare('SELECT count(*) AS n FROM mail_log WHERE at > ?').bind(now - DAY).first();
  const room = Math.min(NEWS_BATCH, MAIL_PER_DAY - NEWS_RESERVE - day.n);
  const all = (await env.DB.prepare('SELECT s.email, s.lang ' + newsAudience + ' AND NOT EXISTS (SELECT 1 FROM newsletter_sent x WHERE x.newsletter_id = ? AND x.email = s.email) ORDER BY s.confirmed_at LIMIT ?')
    .bind(n.created_at, n.grade, n.grade, n.id, NEWS_BATCH + 1).all()).results;
  if (!all.length) {
    await env.DB.batch([env.DB.prepare('UPDATE newsletters SET done_at = ? WHERE id = ?').bind(now, n.id), env.DB.prepare('DELETE FROM newsletter_sent WHERE newsletter_id = ?').bind(n.id)]);
    return { sent: 0, left: 0 };
  }
  if (room <= 0) return { sent: 0, left: all.length };
  const batch = all.slice(0, room), mails = [];
  for (const sub of batch) mails.push(await newsletterMail(env, n, sub));
  if (!await resendBatch(env, mails)) return { sent: 0, left: all.length, error: 'resend' };
  const marks = batch.map(() => '(?, ?, ?)').join(', '), logs = batch.map(() => "('news', ?)").join(', ');
  await env.DB.batch([
    env.DB.prepare('INSERT OR IGNORE INTO newsletter_sent (newsletter_id, email, at) VALUES ' + marks).bind(...batch.flatMap((x) => [n.id, x.email, now])),
    env.DB.prepare('INSERT INTO mail_log (kind, at) VALUES ' + logs).bind(...batch.map(() => now))
  ]);
  const left = all.length - batch.length;
  if (!left && all.length <= NEWS_BATCH) {
    await env.DB.batch([env.DB.prepare('UPDATE newsletters SET done_at = ? WHERE id = ?').bind(now, n.id), env.DB.prepare('DELETE FROM newsletter_sent WHERE newsletter_id = ?').bind(n.id)]);
  }
  return { sent: batch.length, left };
}
async function newsletterAdmin(req, env) {
  const auth = String(req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!env.NEWSLETTER_KEY || String(env.NEWSLETTER_KEY).length < 32 || !same(auth, String(env.NEWSLETTER_KEY))) fail(404, 'not_found');
  const b = await readBody(req, 100e3), now = Date.now(), mode = b.mode;
  const ref = clean(b.ref, 120), g = Number(b.grade), grade = Number.isInteger(g) && g >= 1 && g <= 12 ? g : null;
  const n = { ref, grade, subject_vi: clean(b.subject_vi, 150), body_vi: String(b.body_vi || '').trim().slice(0, 20000), subject_en: clean(b.subject_en, 150) || null, body_en: String(b.body_en || '').trim().slice(0, 20000) || null, created_at: now };
  const counts = (await env.DB.prepare("SELECT s.lang, count(*) AS n " + newsAudience + " GROUP BY s.lang").bind(now, grade, grade).all()).results;
  const reach = { vi: 0, en: 0 }; counts.forEach((r) => { reach[r.lang === 'en' ? 'en' : 'vi'] += r.n; });
  if (mode === 'count') {
    const pending = (await env.DB.prepare('SELECT count(*) AS n FROM subscribers WHERE confirmed_at IS NULL').first()).n;
    return json({ ok: true, reach, pending, now });
  }
  if (!ref || !n.subject_vi || !n.body_vi) fail(400, 'need_content');
  if (!env.RESEND_API_KEY) fail(503, 'email_off');
  if (mode === 'test') {
    const to = normEmail(b.to);
    if (!isEmail(to)) fail(400, 'bad_email');
    const mails = [await newsletterMail(env, n, { email: to, lang: 'vi' })];
    if (n.subject_en && n.body_en) mails.push(await newsletterMail(env, n, { email: to, lang: 'en' }));
    if (!await resendBatch(env, mails)) fail(502, 'resend');
    await env.DB.prepare('INSERT INTO mail_log (kind, at) VALUES ' + mails.map(() => "('news-test', ?)").join(', ')).bind(...mails.map(() => now)).run();
    return json({ ok: true, test: mails.length, reach, now });
  }
  if (mode !== 'send') fail(400, 'bad_mode');
  const old = await env.DB.prepare('SELECT id, done_at FROM newsletters WHERE ref = ?').bind(ref).first();
  if (old && old.done_at) return json({ ok: true, already: true, now });
  if (!old) await env.DB.prepare('INSERT INTO newsletters (ref, subject_vi, body_vi, subject_en, body_en, grade, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(ref, n.subject_vi, n.body_vi, n.subject_en, n.body_en, grade, now).run();
  const r = await newsletterBatch(env);
  return json(Object.assign({ ok: true, continued: !!old, reach }, r, { now }));
}

/* Forgot password, by e-mail: always answers the same, whether or not the address has an account. */
async function resetRequest(req, env, ctx) {
  const b = await readBody(req), email = normEmail(b.email), now = Date.now();
  if (!env.RESEND_API_KEY) fail(503, 'email_off');
  if (!isEmail(email)) fail(400, 'bad_email');
  const t = await env.DB.prepare("SELECT id FROM teachers WHERE email = ? AND pw <> ''").bind(email).first();
  if (t) {
    const r = await env.DB.prepare('SELECT * FROM resets WHERE email = ?').bind(email).first();
    const inHour = r && r.window_start > now - 3600e3 ? r.sent : 0;
    if (inHour < RESET_PER_HOUR) {
      const code = String(randInt(1000000)).padStart(6, '0');
      await env.DB.prepare('INSERT INTO resets (email, code, expires_at, tries, sent, window_start) VALUES (?, ?, ?, 0, 1, ?) ON CONFLICT (email) DO UPDATE SET code = excluded.code, expires_at = excluded.expires_at, tries = 0, sent = CASE WHEN resets.window_start > ? THEN resets.sent + 1 ELSE 1 END, window_start = CASE WHEN resets.window_start > ? THEN resets.window_start ELSE excluded.window_start END')
        .bind(email, await hmac(env, 'reset:' + email + ':' + code), now + RESET_MIN * MIN, now, now - 3600e3, now - 3600e3).run();
      await mailLater(env, ctx, 'reset', email, mailCode(code, b.lang === 'en'));
      if (env.MAIL_DEBUG === '1') return json({ ok: true, minutes: RESET_MIN, now, debug_code: code });   // local tests only (.dev.vars)
    }
  }
  return json({ ok: true, minutes: RESET_MIN, now });
}

async function resetWithCode(req, env) {
  const b = await readBody(req), email = normEmail(b.email), code = String(b.code || '').replace(/\D/g, ''), now = Date.now();
  if (!isEmail(email) || code.length !== 6 || !isPwHash(b.pw)) fail(400, 'bad_code');
  const r = await env.DB.prepare('SELECT * FROM resets WHERE email = ?').bind(email).first();
  if (!r || r.expires_at < now || r.tries >= RESET_TRIES) fail(400, 'bad_code');
  if (!same(await hmac(env, 'reset:' + email + ':' + code), r.code)) {
    await env.DB.prepare('UPDATE resets SET tries = tries + 1 WHERE email = ?').bind(email).run();
    fail(400, 'bad_code', { left: Math.max(0, RESET_TRIES - r.tries - 1) });
  }
  const t = await env.DB.prepare("SELECT * FROM teachers WHERE email = ? AND pw <> ''").bind(email).first();
  if (!t) fail(400, 'bad_code');
  await env.DB.batch([
    env.DB.prepare('UPDATE teachers SET pw = ?, fails = 0, locked_until = 0 WHERE id = ?').bind(await hmac(env, 'pw:' + email + ':' + b.pw), t.id),
    env.DB.prepare('DELETE FROM sessions WHERE teacher_id = ?').bind(t.id),
    env.DB.prepare('DELETE FROM resets WHERE email = ?').bind(email)
  ]);
  return json({ token: await newSession(env, t.id), teacher: pubTeacher(t), now: Date.now() });
}

/* A new recovery code for a teacher who is logged in (shown once, and e-mailed when e-mail is on). */
async function newRecovery(req, env, ctx) {
  const t = await auth(req, env);
  if (!t.pw) fail(400, 'google_only');
  const b = await readBody(req), rc = randCode(12), shown = rc.match(/.{4}/g).join('-');
  await env.DB.prepare('UPDATE teachers SET rc = ? WHERE id = ?').bind(await hmac(env, 'rc:' + t.email + ':' + rc), t.id).run();
  const mailed = await mailLater(env, ctx, 'recovery', t.email, mailRecovery(t.name, shown, b.lang === 'en'));
  return json({ recovery: shown, mailed, now: Date.now() });
}

/* ------------------------------------------------------------------ learning code (student progress, no account) */
const J_LOG = 2000, J_DONE = 3000, J_IDLE = 365 * DAY, J_NEW_PER_DAY = 200;
const LV = ['NB', 'TH', 'VD', 'VDC'], KINDS = ['quiz', 'test', 'paper'];
const okId = (x) => typeof x === 'string' && /^[a-z0-9-]{1,80}$/.test(x);
const okT = (t) => Number.isFinite(t) && Math.abs(t) > 1e12 && Math.abs(t) < 4e12;
const fnum = (x, lo, hi) => { const n = Number(x); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n * 1000) / 1000)) : null; };
/* Keep only what the page writes, with sane sizes: a forged or broken document can never grow the row. */
function cleanDoc(d) {
  d = d && typeof d === 'object' ? d : {};
  const out = { v: 1, nick: clean(d.nick, 30), nt: okT(+d.nt) ? +d.nt : 0, goal: num(d.goal, 1, 14, 3), gt: okT(+d.gt) ? +d.gt : 0, done: {}, log: [] };
  const done = d.done && typeof d.done === 'object' ? d.done : {};
  Object.keys(done).slice(0, J_DONE).forEach((k) => { const t = +done[k]; if (okId(k) && (okT(t) || t === 1 || t === -1)) out.done[k] = Math.round(t); });
  (Array.isArray(d.log) ? d.log : []).slice(-J_LOG * 2).forEach((e) => {
    if (!e || typeof e !== 'object' || !okT(+e.t)) return;
    const m = fnum(e.m, 0, 200), g = fnum(e.g, 0, 200);
    if (!m || g == null) return;
    const r = { t: Math.round(+e.t), l: okId(e.l) ? e.l : '', q: num(e.q, 0, 99, 0), k: KINDS.includes(e.k) ? e.k : 'quiz', g: Math.min(g, m), m };
    if (typeof e.id === 'string' && /^[a-z0-9]{4,16}$/.test(e.id)) r.id = e.id;
    if (!r.l && typeof e.p === 'string') r.p = e.p.slice(0, 160);
    if (e.v && typeof e.v === 'object') {
      const v = {};
      LV.forEach((L) => { const x = e.v[L]; if (Array.isArray(x)) { const n = num(x[1], 0, 999, 0), k = Math.min(num(x[0], 0, 999, 0), n); if (n) v[L] = [k, n]; } });
      if (Object.keys(v).length) r.v = v;
    }
    out.log.push(r);
  });
  return out;
}
/* Two copies of one journey (two phones, or a phone and the server): nothing is ever lost.
   Ticks: the later action wins. Results: the union (an attempt re-marked keeps its id and the later version). */
function mergeDocs(a, b) {
  const out = { v: 1, nick: b.nt >= a.nt ? b.nick : a.nick, nt: Math.max(a.nt, b.nt), goal: b.gt >= a.gt ? b.goal : a.goal, gt: Math.max(a.gt, b.gt), done: Object.assign({}, a.done), log: [] };
  Object.keys(b.done).forEach((k) => { if (!(k in out.done) || Math.abs(b.done[k]) >= Math.abs(out.done[k])) out.done[k] = b.done[k]; });
  const seen = new Map(), key = (e) => e.id || e.t + '|' + e.l + '|' + e.q;
  a.log.concat(b.log).forEach((e) => { const k = key(e), o = seen.get(k); if (!o || e.t >= o.t) seen.set(k, e); });
  out.log = Array.from(seen.values()).sort((x, y) => x.t - y.t).slice(-J_LOG);
  return out;
}
const codeOf = (c) => String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
async function journeyId(env, code) {
  const c = codeOf(code);
  if (c.length !== 12) fail(400, 'bad_code');
  return hmac(env, 'jr:' + c);
}
async function journeyRow(env, code) {
  const id = await journeyId(env, code);
  return { id, row: await env.DB.prepare('SELECT * FROM journeys WHERE id = ?').bind(id).first() };
}
async function journeyNew(req, env) {
  const b = await readBody(req, 400e3), now = Date.now();
  if (b.consent !== true) fail(400, 'consent');   // "I have asked, and my parent agrees", stored below with the time
  // at most J_NEW_PER_DAY new codes a day from one network (a school's wifi included)
  const ip = await hmac(env, 'ip:' + (req.headers.get('CF-Connecting-IP') || '')), rk = 'jnew:' + ip.slice(0, 20) + ':' + Math.floor(now / DAY);
  const r = await env.DB.prepare('SELECT n FROM rate WHERE k = ?').bind(rk).first();
  if (r && r.n >= J_NEW_PER_DAY) fail(429, 'too_many');
  await env.DB.prepare('INSERT INTO rate (k, n, until) VALUES (?, 1, ?) ON CONFLICT (k) DO UPDATE SET n = n + 1').bind(rk, now + 2 * DAY).run();
  const doc = cleanDoc(b.data), code = randCode(12), id = await hmac(env, 'jr:' + code);
  await env.DB.prepare('INSERT INTO journeys (id, data, created_at, updated_at, consent_ver, consent_at) VALUES (?, ?, ?, ?, ?, ?)').bind(id, JSON.stringify(doc), now, now, CONSENT_VER, now).run();
  return json({ code: code.match(/.{4}/g).join('-'), data: doc, at: now });
}
async function journeySync(req, env) {
  const b = await readBody(req, 400e3), incoming = cleanDoc(b.data);
  let { id, row } = await journeyRow(env, b.code);
  for (let attempt = 0; attempt < 5; attempt++) {
    if (!row) fail(404, 'no_journey');
    const now = Date.now(), doc = mergeDocs(cleanDoc(JSON.parse(row.data)), incoming);
    const result = await env.DB.prepare('UPDATE journeys SET data = ?, updated_at = ? WHERE id = ? AND data = ?')
      .bind(JSON.stringify(doc), now, id, row.data).run();
    if (result.meta.changes) return json({ data: doc, at: now });
    row = await env.DB.prepare('SELECT data FROM journeys WHERE id = ?').bind(id).first();
  }
  fail(409, 'sync_busy');
}
async function journeyView(req, env) {
  const b = await readBody(req), { row } = await journeyRow(env, b.code);
  if (!row) fail(404, 'no_journey');
  return json({ data: cleanDoc(JSON.parse(row.data)), at: row.updated_at });
}
async function journeyDelete(req, env) {
  const b = await readBody(req), { id, row } = await journeyRow(env, b.code);
  if (!row) fail(404, 'no_journey');
  await env.DB.prepare('DELETE FROM journeys WHERE id = ?').bind(id).run();
  return json({ ok: true });
}

/* ------------------------------------------------------------------ family assignments and learning reports */
const FAMILY_MAX = 150, FAMILY_KEEP = 180 * DAY, FAMILY_CLASS_MAX = 6;

const familyDeadline = (row) => Math.min(row.due_at, row.started_at + row.duration_min * MIN);

async function finishFamilyTests(env, id, now) {
  const { results } = await env.DB.prepare(`SELECT id, due_at, started_at, duration_min, answers, paper
    FROM family_assignments WHERE journey_id = ? AND kind = 'family-test' AND started_at IS NOT NULL
      AND cancelled_at IS NULL AND completed_at IS NULL AND MIN(due_at, started_at + duration_min * ?) <= ?`).bind(id, MIN, now).all();
  if (results.length) await env.DB.batch(results.map((row) => {
    const scored = mark(JSON.parse(row.paper), JSON.parse(row.answers));
    return env.DB.prepare(`UPDATE family_assignments SET completed_at = ?, score = ? WHERE id = ?
      AND completed_at IS NULL AND cancelled_at IS NULL AND answers = ?`)
      .bind(Math.min(row.due_at - 1, familyDeadline(row)), scored.score / scored.max * 10, row.id, row.answers);
  }));
}

async function familyPaper(env, id, body, action, now) {
  if (!okId(body.id)) fail(404, 'no_assignment');
  const get = () => env.DB.prepare(`SELECT * FROM family_assignments
    WHERE id = ? AND journey_id = ? AND kind <> 'lesson' AND cancelled_at IS NULL`).bind(body.id, id).first();
  let row = await get();
  if (!row) fail(404, 'no_assignment');
  const test = row.kind === 'family-test';
  if (test && !row.completed_at) {
    if (row.started_at && familyDeadline(row) <= now) {
      await finishFamilyTests(env, id, now);
      row = await get();
    }
    if (!row) fail(404, 'no_assignment');
    if (action === 'paper-open' && !row.started_at && !row.completed_at) {
      if (row.due_at - now < row.duration_min * MIN) fail(409, 'paper_closed');
      await env.DB.prepare(`UPDATE family_assignments SET started_at = ? WHERE id = ? AND started_at IS NULL
        AND cancelled_at IS NULL AND due_at >= ?`).bind(now, row.id, now + row.duration_min * MIN).run();
      row = await get();
    }
  }
  if (!row) fail(404, 'no_assignment');
  const items = JSON.parse(row.paper), frame = makeFrame(items, false);
  if (action !== 'paper-open' && !row.completed_at) {
    if (test && (!row.started_at || familyDeadline(row) <= now)) fail(409, 'paper_closed');
    const answers = toCanon(frame, items, body.answers), serialized = JSON.stringify(answers);
    const submit = action === 'paper-submit';
    const scored = submit ? mark(items, answers) : null;
    const write = await env.DB.prepare(`UPDATE family_assignments SET answers = ?, completed_at = ?, score = ?
      WHERE id = ? AND completed_at IS NULL AND cancelled_at IS NULL
        AND (kind <> 'family-test' OR (started_at IS NOT NULL AND MIN(due_at, started_at + duration_min * ?) > ?))`)
      .bind(serialized, submit ? now : null, scored ? scored.score / scored.max * 10 : null, row.id, MIN, now).run();
    row = await get();
    if (!row) fail(404, 'no_assignment');
    if (!write.meta.changes && !row.completed_at) fail(409, 'paper_closed');
  }
  if (action === 'paper-save' && !row.completed_at) return json({ ok: true });
  return json({
    work: familyWork(row, now), items: studentItems(items, frame), answers: JSON.parse(row.answers), now,
    deadline: test && row.started_at ? familyDeadline(row) : null
  });
}

async function familyAssignments(env, id) {
  const { results } = await env.DB.prepare(`SELECT id, lesson_id, note, created_at, due_at, cancelled_at, completed_at,
    score, kind, title, duration_min, started_at, review_source_id, plan_id FROM family_assignments WHERE journey_id = ? ORDER BY due_at, created_at DESC, id`)
    .bind(id).all();
  return results;
}

async function summarizeTopicPaper(row) {
  const answers = JSON.parse(row.answers);
  const normalize = (value) => value.trim().replace(/\s+/g, ' ');
  return Promise.all(JSON.parse(row.paper).map(async (item, index) => {
    const options = (item.o || []).map(normalize);
    const key = item.y === 'mc' ? options['ABCD'.indexOf(item.k)] : normalize(item.k);
    const identity = JSON.stringify([item.y, normalize(item.q),
      item.y === 'mc' && !item.x ? options.slice().sort() : options, key]);
    const mine = answers[index];
    const summary = {
      key: (await sha256(identity)).slice(0, 24), kind: item.y, index, earned: pts(item, mine), max: MAXP[item.y],
      grade: item.grade, lesson_id: item.lesson_id, lesson: item.lt, topic_id: item.topic_id, topic: item.topic_title,
      prompt: clean(item.q.replace(/<\/?[a-z][^>]*>/gi, ' '), 200)
    };
    if (item.y === 'tf') summary.parts = Array.from(item.k, (key, i) => Number(mine?.[i] === key));
    return summary;
  }));
}

async function familyTopicPage(env, key, before) {
  if (before != null && (!okT(before.at) || !okId(before.id))) fail(400, 'bad_topic_cursor');
  const pageSize = 12;
  const previous = before ? ' AND (a.completed_at < ? OR (a.completed_at = ? AND a.id < ?))' : '';
  const args = before ? [key, before.at, before.at, before.id, pageSize + 1] : [key, pageSize + 1];
  const { results } = await env.DB.prepare(`SELECT a.id, a.title, a.completed_at, a.topic_summary
    FROM family_assignments a JOIN journeys j ON j.id = a.journey_id
    WHERE j.parent_key = ? AND a.paper IS NOT NULL AND a.completed_at IS NOT NULL AND a.cancelled_at IS NULL` + previous +
    ' ORDER BY a.completed_at DESC, a.id DESC LIMIT ?').bind(...args).all();
  const rows = results.slice(0, pageSize);
  const uncached = rows.filter((row) => row.topic_summary == null);
  if (uncached.length) {
    const { results: submissions } = await env.DB.prepare(`SELECT a.id, a.paper, a.answers
      FROM family_assignments a JOIN journeys j ON j.id = a.journey_id
      WHERE j.parent_key = ? AND a.id IN (${uncached.map(() => '?').join(', ')})`)
      .bind(key, ...uncached.map((row) => row.id)).all();
    const summaries = await Promise.all(submissions.map(async (row) => [row.id, JSON.stringify(await summarizeTopicPaper(row))]));
    if (summaries.length) await env.DB.batch(summaries.map(([id, data]) =>
      env.DB.prepare('UPDATE family_assignments SET topic_summary = ? WHERE id = ? AND topic_summary IS NULL').bind(data, id)));
    const byId = new Map(summaries);
    for (const row of uncached) row.topic_summary = byId.get(row.id);
  }
  const last = rows.at(-1);
  return json({
    attempts: rows.filter((row) => row.topic_summary).map(({ id, title, completed_at, topic_summary }) =>
      ({ id, title, at: completed_at, items: JSON.parse(topic_summary) })),
    next: results.length > pageSize ? { at: last.completed_at, id: last.id } : null
  });
}

async function familyClassLinks(env, id) {
  const { results } = await env.DB.prepare(`SELECT l.class_id, l.student_id, c.name AS class_name
    FROM family_class_links l JOIN classes c ON c.id = l.class_id
    WHERE l.journey_id = ? ORDER BY c.name, c.id`).bind(id).all();
  return results;
}

async function familyClassReports(env, id, now) {
  const links = await familyClassLinks(env, id);
  const reports = await Promise.all(links.map(async ({ student_id, class_id, class_name }) => {
    const report = reportPayload(await classReportData(env, class_id, { studentId: student_id, now }));
    return report.roster.length ? { id: class_id, name: class_name, weeks: personalClassWeeks(report, true).slice(0, -1) } : null;
  }));
  if (!reports.length) return [];
  const current = new Set((await familyClassLinks(env, id)).map(({ class_id, student_id }) => `${class_id}:${student_id}`));
  return reports.filter((report, i) => report && current.has(`${links[i].class_id}:${links[i].student_id}`));
}

async function linkFamilyClass(req, env, id, body) {
  if (body.consent !== true) fail(400, 'class_consent');
  const student = body.sid ? await verifyStudentReport(env, body) :
    await verifyStudentCode(req, env, { code: body.student_code, pin: body.pin });
  // Verify that the PIN and membership are still current when the link is written.
  const result = await env.DB.prepare(`INSERT INTO family_class_links (journey_id, class_id, student_id)
    SELECT j.id, s.class_id, s.id FROM students s JOIN journeys j ON j.id = ?
    WHERE s.id = ? AND s.pin = ? AND s.active = 1 AND j.parent_key IS NOT NULL
      AND ((SELECT COUNT(*) FROM family_class_links WHERE journey_id = j.id) < ?
        OR EXISTS (SELECT 1 FROM family_class_links WHERE journey_id = j.id AND class_id = s.class_id))
    ON CONFLICT (journey_id, class_id) DO UPDATE SET student_id = excluded.student_id`)
    .bind(id, student.id, body.pin, FAMILY_CLASS_MAX).run();
  if (!result.meta.changes) fail(409, 'class_link_unavailable');
}

const familyClassOptions = async (env, id) => (await familyClassLinks(env, id)).map(({ class_id, class_name }) => ({ id: class_id, name: class_name }));

async function familyPaperSubmission(env, key, id, now) {
  if (!okId(id)) return null;
  const row = await env.DB.prepare(`SELECT a.* FROM family_assignments a JOIN journeys j ON j.id = a.journey_id
    WHERE j.parent_key = ? AND a.id = ? AND a.paper IS NOT NULL AND a.completed_at IS NOT NULL AND a.cancelled_at IS NULL`)
    .bind(key, id).first();
  if (!row) return null;
  const items = JSON.parse(row.paper);
  const result = resultOf({ show_key: 'submit' }, items, makeFrame(items, false),
    { answers: row.answers, submitted_at: row.completed_at, late: row.completed_at >= row.due_at }, now);
  return { row, result };
}

async function familyClassSubmission(env, key, classId, id, now) {
  if (!okId(classId) || typeof id !== 'string' || !/^[A-Z0-9]{6}$/.test(id)) return null;
  const row = await env.DB.prepare(`SELECT a.title, a.bank, a.items, a.close_at, a.duration_min, a.show_key,
      x.id AS attempt_id, x.answers, x.frame, x.started_at, x.submitted_at, x.auto, x.late
    FROM family_class_links l JOIN journeys j ON j.id = l.journey_id
    JOIN students s ON s.id = l.student_id AND s.class_id = l.class_id AND s.active = 1
    JOIN assignments a ON a.class_id = l.class_id AND a.id = ?
    JOIN attempts x ON x.assignment_id = a.id AND x.student_id = s.id
    WHERE j.parent_key = ? AND l.class_id = ? AND a.purge_at >= ? AND x.started_at IS NOT NULL`)
    .bind(id, key, classId, now).first();
  if (!row) return null;
  if (!row.submitted_at) {
    const due = deadlineOf(row, row);
    if (now <= due + GRACE) return null;
    row.submitted_at = due;
    row.auto = 1;
  }
  const items = JSON.parse(row.items);
  const frame = row.frame ? JSON.parse(row.frame) : makeFrame(items, false);
  const result = resultOf(row, items, frame, row, now);
  return { row, result };
}

const sameQuestion = (a, b) => a && a.y === b.y && a.q === b.q && a.k === b.k && JSON.stringify(a.o) === JSON.stringify(b.o);

function baselineQuestions(review, indexes) {
  return indexes.map((index) => ({ number: index + 1, mine: review[index].mine, pts: review[index].pts }));
}

async function prepareFamilyBaseline(env, key, source, items, now) {
  const { id, class_id = '', indexes, submitted_at } = source || {};
  const validSource = class_id === '' ? okId(id) : okId(class_id) && typeof id === 'string' && /^[A-Z0-9]{6}$/.test(id);
  if (!validSource || !Array.isArray(indexes) || indexes.length !== items.length ||
      new Set(indexes).size !== indexes.length || indexes.some((index) => !Number.isInteger(index) || index < 0)) fail(400, 'bad_review_source');
  const previous = class_id ? await familyClassSubmission(env, key, class_id, id, now) : await familyPaperSubmission(env, key, id, now);
  const review = previous?.result.review;
  if (!review || previous.result.submitted_at !== submitted_at) fail(409, 'comparison_unavailable');
  if (indexes.some((index, i) => !sameQuestion(review[index], items[i]) || review[index].pts >= review[index].max)) fail(400, 'bad_review_source');
  const baseline = { title: previous.row.title, submitted_at,
    ...(class_id ? { attempt_id: previous.row.attempt_id, indexes } : { questions: baselineQuestions(review, indexes) }) };
  return { id, classId: class_id, baseline: JSON.stringify(baseline) };
}

async function prepareSelectedReview(env, key, picks, now) {
  if (!Array.isArray(picks) || !picks.length || picks.length > 20 || picks.some((pick) =>
    !pick || !okId(pick.id) || !Number.isInteger(pick.index) || pick.index < 0 || !okT(pick.at))) fail(400, 'bad_review_source');
  if (new Set(picks.map(({ id, index }) => id + ':' + index)).size !== picks.length) fail(400, 'bad_review_source');
  const ids = [...new Set(picks.map(({ id }) => id))];
  const previous = await Promise.all(ids.map((id) => familyPaperSubmission(env, key, id, now)));
  if (previous.some((item) => !item)) fail(409, 'comparison_unavailable');
  const submissions = new Map(previous.map(({ row, result }) => [row.id, { row, result, items: JSON.parse(row.paper) }]));
  const items = [], questions = [];
  for (const { id, index, at } of picks) {
    const { row, result, items: paper } = submissions.get(id);
    if (result.submitted_at !== at) fail(409, 'comparison_unavailable');
    const question = result.review[index];
    if (!question || question.pts >= question.max) fail(400, 'bad_review_source');
    items.push(paper[index]);
    questions.push({ ...baselineQuestions(result.review, [index])[0], source_title: row.title });
  }
  const sources = previous.map(({ row, result }) => ({ id: row.id, title: row.title, submitted_at: result.submitted_at }));
  const baseline = { title: sources[0].title, submitted_at: Math.max(...sources.map((item) => item.submitted_at)), sources, questions };
  return { items, source: { id: ids[0], classId: '', baseline: JSON.stringify(baseline) } };
}

async function familyComparison(env, key, row, result, now) {
  if (!row.review_source_id || !row.review_baseline) return null;
  const baseline = JSON.parse(row.review_baseline);
  let questions = baseline.questions;
  let title = baseline.title;
  if (row.review_source_class) {
    // The comparison only uses class answers while the link and original submission still exist.
    const source = await familyClassSubmission(env, key, row.review_source_class, row.review_source_id, now);
    if (!source?.result.review || source.row.attempt_id !== baseline.attempt_id || source.result.submitted_at !== baseline.submitted_at ||
        baseline.indexes.some((index, i) => !sameQuestion(source.result.review[index], result.review[i]))) return { unavailable: true };
    questions = baselineQuestions(source.result.review, baseline.indexes);
    title = source.row.title;
  }
  return { title, submitted_at: baseline.submitted_at, source_count: baseline.sources?.length,
    ...compareFamilyAttempts(result.review, questions) };
}

async function followUpPapers(env, key, id, classId = '') {
  const { results } = await env.DB.prepare(`SELECT a.id, a.title, a.score, a.completed_at
    FROM family_assignments a JOIN journeys j ON j.id = a.journey_id
    WHERE j.parent_key = ? AND a.review_source_class = ? AND a.cancelled_at IS NULL AND
      (a.review_source_id = ? OR (? = '' AND EXISTS (SELECT 1 FROM json_each(a.review_baseline, '$.sources') s
        WHERE json_extract(s.value, '$.id') = ?)))
    ORDER BY a.completed_at IS NULL, a.created_at DESC LIMIT 10`).bind(key, classId, id, classId, id).all();
  return results;
}

async function parentPaperReview(env, key, id, now) {
  const review = await familyPaperSubmission(env, key, id, now);
  if (!review) fail(404, 'review_unavailable');
  const { row, result } = review;
  const [comparison, follow_ups] = await Promise.all([familyComparison(env, key, row, result, now), followUpPapers(env, key, id)]);
  return json({ title: row.title, ...result, comparison, follow_ups });
}

async function parentClassReview(env, key, classId, id, now) {
  const review = await familyClassSubmission(env, key, classId, id, now);
  if (!review) fail(404, 'review_unavailable');
  const { row, result } = review;
  if (!result.review) return json({ title: row.title, got: result.got, max: result.max,
    submitted_at: result.submitted_at, key_at: result.key_at, review: null });
  return json({ title: row.title, grade: row.bank, ...result, follow_ups: await followUpPapers(env, key, id, classId) });
}

const familyWeekStart = (now) => reportWeeks(now).at(-1).start;
const familyDate = (date) => {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
  const at = Date.parse(date + 'T00:00:00+07:00');
  return Number.isFinite(at) && vnDay(at) === date ? at : NaN;
};

async function familyPlans(env, id, work, now) {
  const { results } = await env.DB.prepare(`SELECT id, week_start, goal FROM family_week_plans WHERE journey_id = ? ORDER BY week_start DESC`)
    .bind(id).all();
  return results.map((plan) => {
    const steps = work.filter((item) => item.plan_id === plan.id).map((item) => familyWork(item, now));
    return { ...plan, steps, total: steps.length, completed: steps.filter((item) => item.completed_at).length };
  }).filter((plan) => plan.total);
}

async function familyPlanStep(env, key, step, now, monday) {
  const date = familyDate(step?.date), end = date + DAY;
  if (!Number.isFinite(date) || date < monday || date >= monday + 7 * DAY || end <= now) fail(400, 'plan_date');
  if (!step.source) {
    if (!okId(step.lesson)) fail(400, 'bad_lesson');
    return { end, lesson: step.lesson, kind: 'lesson' };
  }
  const { id, indexes, submitted_at } = step.source;
  if (!okId(id) || !Array.isArray(indexes) || !indexes.length || indexes.length > 20 ||
      new Set(indexes).size !== indexes.length || indexes.some((i) => !Number.isInteger(i) || i < 0)) fail(400, 'bad_review_source');
  const previous = await familyPaperSubmission(env, key, id, now);
  const review = previous?.result.review;
  if (!review || previous.result.submitted_at !== submitted_at || indexes.some((i) => !review[i] || review[i].pts >= review[i].max)) {
    fail(409, 'comparison_unavailable');
  }
  const items = indexes.map((i) => {
    const { mine, pts, max, ...question } = review[i];
    return question;
  });
  return { end, kind: 'worksheet', paper: JSON.stringify(items), title: clean(step.title, 90) || previous.row.title,
    sourceId: id, baseline: JSON.stringify({ title: previous.row.title, submitted_at, questions: baselineQuestions(review, indexes) }) };
}

async function createFamilyPlan(env, key, journeyId, body, now) {
  const monday = familyDate(body.week), current = familyWeekStart(now);
  if (monday !== current && monday !== current + 7 * DAY) fail(400, 'plan_week');
  if (!Array.isArray(body.steps) || !body.steps.length || body.steps.length > 7) fail(400, 'plan_steps');
  const goal = clean(body.goal, 200);
  if (!goal) fail(400, 'plan_goal');
  const request = typeof body.request_id === 'string' && /^[a-f0-9]{24}$/.test(body.request_id) ? body.request_id : '';
  const id = request ? (await hmac(env, 'family-plan:' + JSON.stringify([journeyId, request, monday, goal, body.steps]))).slice(0, 32) : randId();
  const existing = await env.DB.prepare('SELECT id FROM family_week_plans WHERE journey_id = ? AND week_start = ?').bind(journeyId, monday).first();
  if (existing?.id === id) return json({ ok: true });
  if (existing) fail(409, 'plan_exists');
  const steps = await Promise.all(body.steps.map((step) => familyPlanStep(env, key, step, now, monday)));
  const lessonIds = steps.flatMap((step) => step.lesson ? [step.lesson] : []);
  if (new Set(lessonIds).size !== lessonIds.length) fail(409, 'plan_lesson_conflict');
  const insert = env.DB.prepare(`INSERT INTO family_week_plans (id, journey_id, week_start, goal, created_at)
    SELECT ?, j.id, ?, ?, ? FROM journeys j WHERE j.parent_key = ?
      AND (SELECT COUNT(*) FROM family_assignments WHERE journey_id = j.id) <= ?
    ON CONFLICT DO NOTHING`).bind(id, monday, goal, now, key, FAMILY_MAX - steps.length);
  const writes = steps.map((step, index) => {
    const workId = id + '-' + (index + 1);
    return env.DB.prepare(`INSERT INTO family_assignments (id, journey_id, lesson_id, created_at, due_at, kind, title, paper,
        review_source_id, review_baseline, plan_id)
      SELECT ?, p.journey_id, ?, ?, ?, ?, ?, ?, ?, ?, p.id
      FROM family_week_plans p JOIN journeys j ON p.journey_id = j.id
      WHERE p.id = ? AND j.parent_key = ?
      ON CONFLICT(id) DO NOTHING`).bind(workId, step.lesson || 'family-' + workId, now, step.end, step.kind,
        step.title || null, step.paper || null, step.sourceId || null, step.baseline || null, id, key);
  });
  try {
    const [created] = await env.DB.batch([insert, ...writes]);
    if (created.meta.changes) return json({ ok: true });
  } catch (error) {
    if (/UNIQUE constraint failed: family_assignments\.journey_id, family_assignments\.lesson_id/.test(error.message)) fail(409, 'plan_lesson_conflict');
    throw error;
  }
  const currentPlan = await env.DB.prepare(`SELECT p.id FROM family_week_plans p JOIN journeys j ON p.journey_id = j.id
    WHERE p.week_start = ? AND j.parent_key = ?`).bind(monday, key).first();
  if (currentPlan?.id === id) return json({ ok: true });
  fail(409, currentPlan ? 'plan_exists' : 'assignment_conflict');
}

async function family(req, env, action) {
  const b = await readBody(req, action === 'assign' ? 600e3 : 4096), now = Date.now();
  if (['connect', 'revoke', 'inbox', 'class-link', 'class-unlink', 'paper-open', 'paper-save', 'paper-submit'].includes(action)) {
    const { id, row } = await journeyRow(env, b.code);
    if (!row) fail(404, 'no_journey');
    if (action.startsWith('paper-')) return familyPaper(env, id, b, action, now);
    if (action === 'inbox') {
      await finishFamilyTests(env, id, now);
      const [assignments, classes] = await Promise.all([familyAssignments(env, id), familyClassOptions(env, id)]);
      const work = assignments.filter((item) => !item.cancelled_at);
      const plans = await familyPlans(env, id, assignments, now);
      return json({ linked: !!row.parent_key, work: work.map((item) => familyWork(item, now)), classes, plans, week_start: familyWeekStart(now), now });
    }
    if (action === 'class-link' || action === 'class-unlink') {
      if (action === 'class-link') {
        if (!row.parent_key) fail(403, 'parent_disabled');
        await linkFamilyClass(req, env, id, b);
      }
      else {
        if (!okId(b.id)) fail(400, 'bad_report_link');
        await env.DB.prepare('DELETE FROM family_class_links WHERE journey_id = ? AND class_id = ?').bind(id, b.id).run();
      }
      return json({ classes: await familyClassOptions(env, id) });
    }
    const code = action === 'connect' ? randCode(20) : '';
    const key = code ? await hmac(env, 'family:' + code) : null;
    const updated = await env.DB.prepare('UPDATE journeys SET parent_key = ? WHERE id = ?').bind(key, id).run();
    if (!updated.meta.changes) fail(404, 'no_journey');
    return json({ linked: !!key, code: code ? code.match(/.{4}/g).join('-') : null });
  }

  if (!['view', 'assign', 'edit', 'cancel', 'paper-preview', 'paper-review', 'class-review', 'topics', 'plan-assign', 'plan-goal', 'review-draft'].includes(action)) fail(404, 'not_found');
  const code = codeOf(b.code);
  if (!/^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{20}$/.test(code)) fail(400, 'bad_parent_code');
  const key = await hmac(env, 'family:' + code);
  const row = await env.DB.prepare('SELECT id, data, updated_at FROM journeys WHERE parent_key = ?').bind(key).first();
  if (!row) fail(404, 'no_family');
  if (action === 'review-draft') {
    const { items } = await prepareSelectedReview(env, key, b.picks, now);
    return json({ items });
  }
  if (action === 'plan-assign') return createFamilyPlan(env, key, row.id, b, now);
  if (action === 'plan-goal') {
    const goal = clean(b.goal, 200);
    if (!goal) fail(400, 'plan_goal');
    const updated = await env.DB.prepare(`UPDATE family_week_plans SET goal = ? WHERE id = ?
        AND week_start >= ? AND journey_id = (SELECT id FROM journeys WHERE parent_key = ?)`)
      .bind(goal, typeof b.id === 'string' ? b.id : '', familyWeekStart(now), key).run();
    if (!updated.meta.changes) fail(404, 'plan_unavailable');
    return json({ ok: true });
  }
  if (action === 'topics') {
    await finishFamilyTests(env, row.id, now);
    return familyTopicPage(env, key, b.before);
  }
  if (action === 'paper-review') {
    await finishFamilyTests(env, row.id, now);
    return parentPaperReview(env, key, b.id, now);
  }
  if (action === 'class-review') return parentClassReview(env, key, b.class_id, b.id, now);
  if (action === 'paper-preview') {
    const paper = await env.DB.prepare('SELECT title, paper FROM family_assignments WHERE id = ? AND journey_id = ? AND paper IS NOT NULL')
      .bind(typeof b.id === 'string' ? b.id : '', row.id).first();
    if (!paper) fail(404, 'no_assignment');
    const items = JSON.parse(paper.paper);
    return json({ title: paper.title, items: studentItems(items, makeFrame(items, false)) });
  }
  if (action === 'view') {
    await finishFamilyTests(env, row.id, now);
    const doc = cleanDoc(JSON.parse(row.data));
    const [work, classes] = await Promise.all([familyAssignments(env, row.id), familyClassReports(env, row.id, now)]);
    const plans = await familyPlans(env, row.id, work, now);
    return json({ nick: doc.nick, at: row.updated_at, now, ...familyReport(doc, work, now), classes, plans, week_start: familyWeekStart(now) });
  }

  let result;
  if (action === 'cancel') {
    if (!okId(b.id)) fail(400, 'bad_assignment');
    result = await env.DB.prepare(`UPDATE family_assignments SET cancelled_at = ?
      WHERE id = ? AND journey_id = (SELECT id FROM journeys WHERE parent_key = ?)
        AND completed_at IS NULL AND cancelled_at IS NULL`).bind(now, b.id, key).run();
  } else {
    const due = typeof b.due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.due) ? Date.parse(b.due + 'T00:00:00+07:00') : NaN;
    const end = due + DAY;
    if (!Number.isFinite(end) || vnDay(due) !== b.due || end <= now || end > now + 91 * DAY) fail(400, 'bad_due');
    const note = clean(b.note, 200);
    if (action === 'edit') {
      if (!okId(b.id)) fail(400, 'bad_assignment');
      result = await env.DB.prepare(`UPDATE family_assignments SET due_at = ?, note = ?
        WHERE id = ? AND journey_id = (SELECT id FROM journeys WHERE parent_key = ?)
          AND completed_at IS NULL AND cancelled_at IS NULL AND started_at IS NULL
          AND (plan_id IS NULL OR EXISTS (SELECT 1 FROM family_week_plans p WHERE p.id = plan_id AND ? > p.week_start AND ? <= p.week_start + ?))`)
        .bind(end, note, b.id, key, end, end, 7 * DAY).run();
    } else if (b.kind === 'worksheet' || b.kind === 'family-test') {
      const picked = b.review_picks != null;
      if (picked && (b.kind !== 'worksheet' || b.review_of != null)) fail(400, 'bad_review_source');
      const duration = b.kind === 'family-test' ? num(b.duration_min, 5, 120, 30) : 0;
      const title = clean(b.title, 90);
      if (!title) fail(400, 'bad_name');
      if (end - now < duration * MIN) fail(400, 'bad_due');
      const requestId = typeof b.request_id === 'string' && /^[a-f0-9]{24}$/.test(b.request_id) ? b.request_id : '';
      const identity = picked ? JSON.stringify([row.id, requestId, title, end, note, b.review_picks]) : row.id + ':' + requestId;
      const id = requestId ? (await hmac(env, 'family-paper:' + identity)).slice(0, 32) : randId();
      const alreadyAssigned = () => env.DB.prepare(`SELECT 1 FROM family_assignments a JOIN journeys j ON j.id = a.journey_id
          WHERE a.id = ? AND j.parent_key = ?`).bind(id, key).first();
      if (requestId && (picked || b.review_of) && await alreadyAssigned()) return json({ ok: true });
      let items, source;
      if (picked) {
        ({ items, source } = await prepareSelectedReview(env, key, b.review_picks, now));
      } else {
        if (!Array.isArray(b.items) || b.items.length > 20) fail(400, 'bad_items');
        items = cleanItems(b.items).map((item, i) => {
          const { grade, lesson_id, topic_id, topic_title } = b.items[i];
          if (typeof grade === 'string' && /^g(?:[1-9]|1[0-2])$/.test(grade)) item.grade = grade;
          if (okId(lesson_id)) item.lesson_id = lesson_id;
          if (okId(topic_id)) item.topic_id = topic_id;
          if (typeof topic_title === 'string') item.topic_title = clean(topic_title, 180);
          return item;
        });
        if (b.review_of) source = await prepareFamilyBaseline(env, key, b.review_of, items, now);
      }
      result = await env.DB.prepare(`INSERT INTO family_assignments (id, journey_id, lesson_id, note, created_at, due_at, kind, title, paper, duration_min,
          review_source_id, review_source_class, review_baseline)
        SELECT ?, j.id, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? FROM journeys AS j WHERE j.parent_key = ?
          AND (SELECT COUNT(*) FROM family_assignments WHERE journey_id = j.id) < ?
        ON CONFLICT DO NOTHING`).bind(id, 'family-' + id, note, now, end, b.kind, title, JSON.stringify(items), duration,
          source?.id || null, source?.classId || '', source?.baseline || null, key, FAMILY_MAX).run();
      if (requestId && !result.meta.changes && await alreadyAssigned()) return json({ ok: true });
    } else {
      if (!okId(b.lesson)) fail(400, 'bad_lesson');
      result = await env.DB.prepare(`INSERT INTO family_assignments (id, journey_id, lesson_id, note, created_at, due_at)
        SELECT ?, j.id, ?, ?, ?, ? FROM journeys AS j WHERE j.parent_key = ?
          AND (SELECT COUNT(*) FROM family_assignments WHERE journey_id = j.id) < ?
        ON CONFLICT DO NOTHING`).bind(randId(), b.lesson, note, now, end, key, FAMILY_MAX).run();
    }
  }
  if (!result.meta.changes) fail(409, action === 'assign' ? 'assignment_conflict' : 'assignment_closed');
  return json({ ok: true });
}

/* A paper version is stored once per learning code. Submissions are immutable and
 * have a sequence for incremental sync, independent of the student's device clock. */
const MOCK_PAPER = /^(hsa|vact|tsa|spt|h-sca|v-sat|sp2e|bo-cong-an|vao-10-hai-phong|tot-nghiep-thpt):(vi-VN|en):[0-9a-f]{12}$/;
const MOCK_SCORES = { hsa: 5000, vact: 3000, tsa: 4000, spt: 700, 'h-sca': 4000, 'v-sat': 15000, sp2e: 1000,
  'bo-cong-an': 3500, 'vao-10-hai-phong': 1000, 'tot-nghiep-thpt': 1000 };
const MOCK_UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const MOCK_TYPES = new Set(['mc', 'multi', 'tf', 'sa', 'match', 'tl']);
const MOCK_PAGE = 25;
const mockInt = (n, min, max) => Number.isSafeInteger(n) && n >= min && n <= max;

function mockAttempt(x, now) {
  if (!x || typeof x.id !== 'string' || !MOCK_UUID.test(x.id) || typeof x.paper !== 'string' ||
      MOCK_PAPER.exec(x.paper)?.[1] !== x.exam || typeof x.exam !== 'string' ||
      !mockInt(x.submittedAt, 1e12, now + DAY) || typeof x.expired !== 'boolean' ||
      (x.elapsed !== null && !mockInt(x.elapsed, 0, 180 * MIN)) ||
      !Array.isArray(x.answers) || !Array.isArray(x.marks) ||
      !mockInt(x.answers.length, 1, 50) || x.marks.length !== x.answers.length) fail(400, 'bad_mock_attempt');
  let score = 0, max = 0, chars = 0;
  const marks = x.marks.map((mark, index) => {
    const answer = x.answers[index];
    const written = mark === null;
    if (!Array.isArray(answer) || answer.length > (written ? 1 : 5) ||
        answer.some((part) => typeof part !== 'string' || part.length > (written ? 8000 : 36))) fail(400, 'bad_mock_attempt');
    chars += answer.reduce((total, part) => total + part.length, 0);
    if (written) return null;
    if (!mark || !mockInt(mark.max, 1, 600) || !mockInt(mark.earned, 0, mark.max) || typeof mark.blank !== 'boolean') fail(400, 'bad_mock_attempt');
    score += mark.earned;
    max += mark.max;
    return { earned: mark.earned, max: mark.max, blank: mark.blank };
  });
  if (chars > 25000 || max === 0 || x.max !== max || x.score !== score) fail(400, 'bad_mock_attempt');
  const result = { id: x.id, exam: x.exam, paper: x.paper, submittedAt: x.submittedAt, elapsed: x.elapsed,
    expired: x.expired, answers: x.answers, marks, score, max };
  if (x.topic !== undefined) {
    if (typeof x.topic !== 'string' || !/^[a-z]{2,12}$/.test(x.topic) || x.expired ||
        !Array.isArray(x.refs) || x.refs.length !== marks.length || x.refs.length > 5 ||
        new Set(x.refs).size !== x.refs.length ||
        x.refs.some((ref) => typeof ref !== 'string' || !/^[a-z0-9-]{1,60}\/[a-z0-9-]{1,80}\/[1-9]\d{0,2}$/.test(ref)) ||
        marks.some((mark) => mark?.max !== 100)) fail(400, 'bad_mock_attempt');
    result.topic = x.topic;
    result.refs = x.refs;
    if (x.level !== undefined) {
      if (!mockInt(x.level, 1, 2)) fail(400, 'bad_mock_attempt');
      result.level = x.level;
    }
  }
  return result;
}

function mockPaper(paper, attempt) {
  if (!paper || paper.id !== attempt.paper || paper.lang !== (paper.id.includes(':vi-VN:') ? 'vi' : 'en') ||
      typeof paper.questions !== 'string' || !paper.questions || typeof paper.solutions !== 'string' || !paper.solutions ||
      !Array.isArray(paper.specs) || paper.specs.length !== attempt.answers.length) fail(400, 'bad_mock_paper');
  const specs = paper.specs.map((spec, index) => {
    if (!spec || !mockInt(spec.no, 1, 120) || !MOCK_TYPES.has(spec.type) ||
        (index > 0 && spec.no !== paper.specs[index - 1].no + 1) ||
        (spec.type === 'tl') !== (attempt.marks[index] === null)) fail(400, 'bad_mock_paper');
    return { no: spec.no, type: spec.type };
  });
  const value = JSON.stringify({ id: paper.id, lang: paper.lang, specs, questions: paper.questions, solutions: paper.solutions });
  if (new TextEncoder().encode(value).byteLength > 900000) fail(413, 'too_big');
  return value;
}

async function journeyMocks(req, env) {
  const b = await readBody(req, 1000000), now = Date.now(), id = await journeyId(env, b.code);
  const journey = await env.DB.prepare('SELECT updated_at FROM journeys WHERE id = ?').bind(id).first();
  if (!journey) fail(404, 'no_journey');
  if (journey.updated_at < now - DAY) {
    await env.DB.prepare('UPDATE journeys SET updated_at = MAX(updated_at, ?) WHERE id = ?').bind(now, id).run();
  }
  if (b.action === 'goals') {
    const goals = b.goals ?? [];
    if (!Array.isArray(goals) || goals.length > Object.keys(MOCK_SCORES).length) fail(400, 'bad_mock_goal');
    const writes = goals.map((goal) => {
      if (!goal || !Object.hasOwn(MOCK_SCORES, goal.exam) || !mockInt(goal.target, 1, MOCK_SCORES[goal.exam]) ||
          !mockInt(goal.updatedAt, 1e12, now + DAY) || typeof goal.date !== 'string' ||
          !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(goal.date)) fail(400, 'bad_mock_goal');
      const date = new Date(goal.date + 'T00:00:00Z');
      if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== goal.date) fail(400, 'bad_mock_goal');
      return env.DB.prepare(
        'INSERT INTO journey_mock_goals (journey_id, exam, exam_date, target, updated_at) VALUES (?, ?, ?, ?, ?) ' +
        'ON CONFLICT (journey_id, exam) DO UPDATE SET exam_date=excluded.exam_date, target=excluded.target, ' +
        'updated_at=excluded.updated_at WHERE excluded.updated_at > journey_mock_goals.updated_at'
      ).bind(id, goal.exam, goal.date, goal.target, goal.updatedAt);
    });
    if (writes.length) await env.DB.batch(writes);
    const { results } = await env.DB.prepare(
      'SELECT exam, exam_date AS date, target, updated_at AS updatedAt FROM journey_mock_goals WHERE journey_id = ?'
    ).bind(id).all();
    return json({ goals: results });
  }
  if (b.action === 'list') {
    const after = b.after ?? 0;
    if (!mockInt(after, 0, Number.MAX_SAFE_INTEGER)) fail(400, 'bad_mock_cursor');
    const { results } = await env.DB.prepare(
      'SELECT seq, data FROM journey_mock_attempts WHERE journey_id = ? AND seq > ? ORDER BY seq LIMIT ?'
    ).bind(id, after, MOCK_PAGE + 1).all();
    const page = results.slice(0, MOCK_PAGE);
    return json({ attempts: page.map((row) => JSON.parse(row.data)), after: page.at(-1)?.seq ?? after, more: results.length > MOCK_PAGE });
  }
  if (b.action === 'paper') {
    if (typeof b.id !== 'string' || !MOCK_PAPER.test(b.id)) fail(400, 'bad_mock_paper');
    const row = await env.DB.prepare('SELECT data FROM journey_mock_papers WHERE journey_id = ? AND id = ?').bind(id, b.id).first();
    if (!row) fail(404, 'no_mock_paper');
    return json({ paper: JSON.parse(row.data) });
  }
  if (b.action !== 'put') fail(400, 'bad_mock_action');
  const attempt = mockAttempt(b.attempt, now);
  const knownPaper = await env.DB.prepare('SELECT 1 FROM journey_mock_papers WHERE journey_id = ? AND id = ?').bind(id, attempt.paper).first();
  const writes = [];
  if (!knownPaper) {
    if (!b.paper) fail(409, 'need_mock_paper');
    writes.push(env.DB.prepare(
      'INSERT INTO journey_mock_papers (journey_id, id, data) VALUES (?, ?, ?) ON CONFLICT (journey_id, id) DO NOTHING'
    ).bind(id, attempt.paper, mockPaper(b.paper, attempt)));
  }
  writes.push(env.DB.prepare(
    'INSERT INTO journey_mock_attempts (journey_id, id, paper_id, data) VALUES (?, ?, ?, ?) ON CONFLICT (journey_id, id) DO NOTHING'
  ).bind(id, attempt.id, attempt.paper, JSON.stringify(attempt)));
  await env.DB.batch(writes);
  return json({ ok: true });
}

/* ------------------------------------------------------------------ study groups (no accounts) */
/* A group is opened by its 8-character code; each member holds a member key on their device. Members see nicknames,
   avatars, practice counts for the week and today's challenge score of the others; nothing else, and no free text but
   the group name and nicknames. Cheers are four fixed emojis and a nudge. The page sends its own summary ("stats"). */
const G_MAX = 30, G_NEW_PER_DAY = 30, G_JOIN_PER_DAY = 300, G_BAD_PER_DAY = 60;
const G_MEMBER_IDLE = 60 * DAY, G_IDLE = 90 * DAY, G_ROOM_MIN = 30, G_INBOX = 20;
const AVATARS = ['🍋', '🦊', '🐼', '🐯', '🐸', '🐧', '🦉', '🐳', '🦄', '🐝', '🐢', '🐙', '🌻', '🚀', '⭐', '🎈'];
const CHEERS = ['👏', '💪', '🌟', '🍋'], NUDGE = '🔔';
const DECK_RE = /^[a-z0-9-]{2,24}$/, DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const VN = 7 * 3600e3;   // weeks and days follow Vietnam time (Monday to Sunday)
const vnDay = (t) => new Date(t + VN).toISOString().slice(0, 10);
const vnDow = (t) => (new Date(t + VN).getUTCDay() + 6) % 7;
const weekOf = (t) => vnDay(t - vnDow(t) * DAY);
const safeJson = (s, d) => { try { const x = JSON.parse(s); return x == null ? d : x; } catch (e) { return d; } };

async function rateKey(env, req, kind, max, now) {
  const ip = await hmac(env, 'ip:' + (req.headers.get('CF-Connecting-IP') || '')), k = kind + ':' + ip.slice(0, 20) + ':' + Math.floor(now / DAY);
  const r = await env.DB.prepare('SELECT n FROM rate WHERE k = ?').bind(k).first();
  if (r && r.n >= max) fail(429, 'too_many');
  return k;
}
const rateBump = (env, k, now) => env.DB.prepare('INSERT INTO rate (k, n, until) VALUES (?, 1, ?) ON CONFLICT (k) DO UPDATE SET n = n + 1').bind(k, now + 2 * DAY).run();

async function insightHint(req, env) {
  if (!corsHeaders(env, req.headers.get('origin') || '')['Access-Control-Allow-Origin']) fail(403, 'origin');
  if (!env.OPENAI_API_KEY) fail(503, 'insight_unavailable');
  const data = insightPrompt(await readBody(req, 24000));
  if (!data) fail(400, 'bad_exercise');

  // Reserve both allowances before making a paid call. The conditional update
  // is atomic even when requests arrive at the same time.
  const now = Date.now(), day = Math.floor(now / DAY);
  const ip = await hmac(env, 'ip:' + (req.headers.get('CF-Connecting-IP') || ''));
  const reserve = (key, limit) => env.DB.prepare('INSERT INTO rate (k, n, until) VALUES (?, 1, ?) ' +
    'ON CONFLICT (k) DO UPDATE SET n = n + 1 WHERE n < ? RETURNING n').bind(key, now + 2 * DAY, limit).first();
  if (!await reserve('insight:' + ip.slice(0, 20) + ':' + day, 30) ||
      !await reserve('insight:all:' + day, 500)) fail(429, 'too_many');

  let hint;
  try { hint = await generateInsightHint(env.OPENAI_API_KEY, data); } catch { /* the client can still offer a hint */ }
  if (!hint) fail(503, 'insight_unavailable');
  return json({ hint });
}

function cleanStats(s) {
  s = s && typeof s === 'object' ? s : {};
  const out = { wk: DAY_RE.test(s.wk) ? s.wk : '', n: num(s.n, 0, 999, 0), days: /^[01]{7}$/.test(s.days) ? s.days : '0000000', lw: num(s.lw, 0, 999, 0), st: num(s.st, 0, 9999, 0), ld: DAY_RE.test(s.ld) ? s.ld : '' };
  if (s.dc && typeof s.dc === 'object' && DAY_RE.test(s.dc.d) && DECK_RE.test(s.dc.k)) out.dc = { d: s.dc.d, k: s.dc.k, s: num(s.dc.s, 0, 2000, 0) };
  return out;
}
function cleanMember(b) {
  const nick = clean(b.nick, 20), av = AVATARS.includes(b.av) ? b.av : AVATARS[0];
  if (!nick) fail(400, 'bad_nick');
  return { nick, av };
}
async function groupOf(env, code) {
  const c = codeOf(code);
  if (c.length !== 8) fail(400, 'bad_code');
  const id = await hmac(env, 'gr:' + c);
  return { id, c, g: await env.DB.prepare('SELECT * FROM groups WHERE id = ?').bind(id).first() };
}
/* A wrong code counts against the network (at most G_BAD_PER_DAY a day), so codes cannot be guessed by trying. */
async function groupOrFail(env, req, code, now) {
  const k = await rateKey(env, req, 'gbad', G_BAD_PER_DAY, now), x = await groupOf(env, code);
  if (!x.g) { await rateBump(env, k, now); fail(404, 'no_group'); }
  return x;
}
async function memberOf(env, req, b, now) {
  const x = await groupOrFail(env, req, b.code, now), mid = typeof b.mid === 'string' && /^[a-z0-9]{8,24}$/.test(b.mid) ? b.mid : '';
  const m = mid ? await env.DB.prepare('SELECT * FROM group_members WHERE gid = ? AND mid = ?').bind(x.id, mid).first() : null;
  if (!m || !same(m.key, await hmac(env, 'gm:' + x.id + ':' + String(b.key || '')))) fail(403, 'not_member');
  return Object.assign(x, { m });
}
async function addMember(env, gid, b, now) {
  const { nick, av } = cleanMember(b), mid = randId(12), key = randId(24);
  await env.DB.prepare('INSERT INTO group_members (gid, mid, key, nick, av, stats, inbox, joined_at, seen_at, consent_ver, consent_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(gid, mid, await hmac(env, 'gm:' + gid + ':' + key), nick, av, JSON.stringify(cleanStats(b.st)), '[]', now, now, CONSENT_VER, now).run();
  return { mid, key };
}
/* What a member sees. Counts from an old week are shown as zero; a streak not kept up to yesterday is zero. */
async function groupView(env, x, meId, now) {
  const { id, c } = x, g = await env.DB.prepare('SELECT * FROM groups WHERE id = ?').bind(id).first();
  const rows = (await env.DB.prepare('SELECT mid, nick, av, stats, inbox, joined_at FROM group_members WHERE gid = ? ORDER BY joined_at, mid').bind(id).all()).results || [];
  const wk = weekOf(now), lwk = weekOf(now - 7 * DAY), today = vnDay(now), yday = vnDay(now - DAY), di = vnDow(now);
  const who = {}, sent = {};
  let total = 0, last = 0;
  const members = rows.map((r) => {
    const s = cleanStats(safeJson(r.stats, {})), cur = s.wk === wk, days = cur ? s.days : '0000000';
    who[r.mid] = { nick: r.nick, av: r.av };
    total += cur ? s.n : 0; last += cur ? s.lw : s.wk === lwk ? s.n : 0;
    const o = { id: r.mid, nick: r.nick, av: r.av, n: cur ? s.n : 0, days, today: days.charAt(di) === '1', st: s.ld === today || s.ld === yday ? s.st : 0 };
    if (s.dc && s.dc.d === today) o.dc = { k: s.dc.k, s: s.dc.s };
    if (r.mid === g.owner) o.lead = true;
    safeJson(r.inbox, []).forEach((e) => { if (e.f === meId && vnDay(e.t) === today) (sent[r.mid] = sent[r.mid] || []).push(e.e === NUDGE ? 'n' : 'c'); });
    return o;
  });
  const me = rows.find((r) => r.mid === meId);
  const inbox = me ? safeJson(me.inbox, []).filter((e) => e.t > now - 7 * DAY).map((e) => ({ by: who[e.f] || null, e: e.e, t: e.t })) : [];
  return {
    code: c.match(/.{4}/g).join('-'), name: g.name, goal: g.goal || Math.max(3, 3 * rows.length), auto: !g.goal, wk, today, total, last,
    me: meId, lead: g.owner === meId, members, inbox, sent, max: G_MAX,
    room: g.room && g.room_until > now ? { code: g.room, deck: g.room_deck || '', until: g.room_until } : null, now
  };
}
async function groupNew(req, env) {
  const b = await readBody(req), now = Date.now();
  if (b.consent !== true) fail(400, 'consent');
  const name = clean(b.name, 40);
  if (!name) fail(400, 'bad_name');
  cleanMember(b);
  const k = await rateKey(env, req, 'gnew', G_NEW_PER_DAY, now);
  const c = randCode(8), id = await hmac(env, 'gr:' + c);
  const goal = b.goal == null ? 0 : num(b.goal, 0, 999, 0);
  await env.DB.prepare('INSERT INTO groups (id, name, goal, owner, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)').bind(id, name, goal, '-', now, now).run();
  const mem = await addMember(env, id, b, now);
  await env.DB.prepare('UPDATE groups SET owner = ? WHERE id = ?').bind(mem.mid, id).run();
  await rateBump(env, k, now);
  return json(Object.assign(mem, { group: await groupView(env, { id, c }, mem.mid, now) }));
}
async function groupPeek(req, env) {
  const b = await readBody(req), now = Date.now(), x = await groupOrFail(env, req, b.code, now);
  const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM group_members WHERE gid = ?').bind(x.id).first()).n;
  return json({ code: x.c.match(/.{4}/g).join('-'), name: x.g.name, n, full: n >= G_MAX, max: G_MAX });
}
async function groupJoin(req, env) {
  const b = await readBody(req), now = Date.now();
  if (b.consent !== true) fail(400, 'consent');
  cleanMember(b);
  const k = await rateKey(env, req, 'gjoin', G_JOIN_PER_DAY, now), x = await groupOrFail(env, req, b.code, now);
  const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM group_members WHERE gid = ?').bind(x.id).first()).n;
  if (n >= G_MAX) fail(409, 'full', { max: G_MAX });
  const mem = await addMember(env, x.id, b, now);
  await env.DB.prepare('UPDATE groups SET updated_at = ? WHERE id = ?').bind(now, x.id).run();
  await rateBump(env, k, now);
  return json(Object.assign(mem, { group: await groupView(env, x, mem.mid, now) }));
}
/* The page reports its summary (and may change the member's nickname or avatar), then gets the group back. */
async function groupSync(req, env) {
  const b = await readBody(req), now = Date.now(), x = await memberOf(env, req, b, now);
  const set = ['seen_at = ?'], val = [now];
  if (b.st) { set.push('stats = ?'); val.push(JSON.stringify(cleanStats(b.st))); }
  if (b.nick != null || b.av != null) { const p = cleanMember({ nick: b.nick == null ? x.m.nick : b.nick, av: b.av == null ? x.m.av : b.av }); set.push('nick = ?', 'av = ?'); val.push(p.nick, p.av); }
  await env.DB.batch([
    env.DB.prepare('UPDATE group_members SET ' + set.join(', ') + ' WHERE gid = ? AND mid = ?').bind(...val, x.id, x.m.mid),
    env.DB.prepare('UPDATE groups SET updated_at = ? WHERE id = ?').bind(now, x.id)
  ]);
  return json({ group: await groupView(env, x, x.m.mid, now) });
}
/* One cheer and one nudge a day from one member to another. */
async function groupCheer(req, env) {
  const b = await readBody(req), now = Date.now(), x = await memberOf(env, req, b, now);
  const e = b.e === NUDGE || CHEERS.includes(b.e) ? b.e : '';
  if (!e) fail(400, 'bad_cheer');
  if (b.to === x.m.mid) fail(400, 'self');
  const to = typeof b.to === 'string' ? await env.DB.prepare('SELECT inbox FROM group_members WHERE gid = ? AND mid = ?').bind(x.id, b.to).first() : null;
  if (!to) fail(404, 'no_member');
  const box = safeJson(to.inbox, []), today = vnDay(now), kind = (y) => (y === NUDGE ? 'n' : 'c');
  if (box.some((y) => y.f === x.m.mid && vnDay(y.t) === today && kind(y.e) === kind(e))) fail(429, 'already');
  box.push({ f: x.m.mid, e, t: now });
  await env.DB.prepare('UPDATE group_members SET inbox = ? WHERE gid = ? AND mid = ?').bind(JSON.stringify(box.slice(-G_INBOX)), x.id, b.to).run();
  return json({ group: await groupView(env, x, x.m.mid, now) });
}
/* An arena room opened for the group: its code stays on the group page for G_ROOM_MIN minutes ("" removes it). */
async function groupRoom(req, env) {
  const b = await readBody(req), now = Date.now(), x = await memberOf(env, req, b, now);
  const room = /^\d{6}$/.test(String(b.room || '')) ? String(b.room) : '', deck = DECK_RE.test(b.deck) ? b.deck : '';
  await env.DB.prepare('UPDATE groups SET room = ?, room_deck = ?, room_until = ?, updated_at = ? WHERE id = ?').bind(room || null, room ? deck : null, room ? now + G_ROOM_MIN * MIN : null, now, x.id).run();
  return json({ group: await groupView(env, x, x.m.mid, now) });
}
/* The group leader renames the group, sets the weekly goal (0 = automatic) or removes a member. */
async function groupAdmin(req, env) {
  const b = await readBody(req), now = Date.now(), x = await memberOf(env, req, b, now);
  if (x.g.owner !== x.m.mid) fail(403, 'not_lead');
  const q = [];
  if (b.name != null) { const name = clean(b.name, 40); if (!name) fail(400, 'bad_name'); q.push(env.DB.prepare('UPDATE groups SET name = ? WHERE id = ?').bind(name, x.id)); }
  if (b.goal != null) q.push(env.DB.prepare('UPDATE groups SET goal = ? WHERE id = ?').bind(num(b.goal, 0, 999, 0), x.id));
  if (b.remove != null) {
    if (b.remove === x.m.mid) fail(400, 'self');
    q.push(env.DB.prepare('DELETE FROM group_members WHERE gid = ? AND mid = ?').bind(x.id, String(b.remove)));
  }
  if (q.length) await env.DB.batch(q);
  return json({ group: await groupView(env, x, x.m.mid, now) });
}
/* Leaving removes the member and what they sent; a leader who leaves hands the group to the longest-standing member,
   and the last one out deletes the group. */
async function groupLeave(req, env) {
  const b = await readBody(req), now = Date.now(), x = await memberOf(env, req, b, now);
  await env.DB.prepare('DELETE FROM group_members WHERE gid = ? AND mid = ?').bind(x.id, x.m.mid).run();
  const next = await env.DB.prepare('SELECT mid FROM group_members WHERE gid = ? ORDER BY joined_at, mid LIMIT 1').bind(x.id).first();
  if (!next) await env.DB.prepare('DELETE FROM groups WHERE id = ?').bind(x.id).run();
  else if (x.g.owner === x.m.mid) await env.DB.prepare('UPDATE groups SET owner = ? WHERE id = ?').bind(next.mid, x.id).run();
  return json({ ok: true });
}
async function groupDelete(req, env) {
  const b = await readBody(req), now = Date.now(), x = await memberOf(env, req, b, now);
  if (x.g.owner !== x.m.mid) fail(403, 'not_lead');
  await env.DB.batch([env.DB.prepare('DELETE FROM group_members WHERE gid = ?').bind(x.id), env.DB.prepare('DELETE FROM groups WHERE id = ?').bind(x.id)]);
  return json({ ok: true });
}

/* ------------------------------------------------------------------ daily cleanup */
async function cleanup(env) {
  const now = Date.now();
  const retainedSince = reportCalendarPeriod(reportCalendar(now).year - 1).start;
  const expiredReportWork = "a.purge_at < ? AND a.close_at >= ? AND a.mode IN ('test', 'home', 'class2')";
  const pending = await env.DB.prepare(`SELECT a.id, a.close_at, a.duration_min FROM assignments a WHERE ${expiredReportWork}
    AND EXISTS (SELECT 1 FROM attempts x WHERE x.assignment_id = a.id AND x.started_at IS NOT NULL AND x.submitted_at IS NULL)`)
    .bind(now, retainedSince).all();
  for (const assignment of pending.results) {
    const row = await env.DB.prepare('SELECT items FROM assignments WHERE id = ? AND purge_at < ?').bind(assignment.id, now).first();
    if (row) await finalizeDue(env, assignment, JSON.parse(row.items));
  }
  await env.DB.batch([
    // Keep the summary and delete the original work in the same transaction.
    env.DB.prepare(`INSERT INTO class_report_assignments (id, class_id, title, mode, open_at, close_at, created_at)
      SELECT a.id, a.class_id, a.title, a.mode, a.open_at, a.close_at, a.created_at FROM assignments a
      JOIN classes c ON c.id = a.class_id WHERE ${expiredReportWork}`).bind(now, retainedSince),
    env.DB.prepare(`INSERT INTO class_report_scores (assignment_id, student_id, submitted_at, score, max)
      SELECT x.assignment_id, x.student_id, x.submitted_at, x.score, x.max FROM assignments a JOIN attempts x ON x.assignment_id = a.id
      JOIN class_report_assignments archived ON archived.id = a.id
      JOIN students s ON s.id = x.student_id AND s.class_id = a.class_id AND s.active = 1
      WHERE ${expiredReportWork} AND x.submitted_at IS NOT NULL`).bind(now, retainedSince),
    env.DB.prepare('DELETE FROM attempts WHERE assignment_id IN (SELECT id FROM assignments WHERE purge_at < ?)').bind(now),
    env.DB.prepare('DELETE FROM assignments WHERE purge_at < ?').bind(now),
    env.DB.prepare('DELETE FROM class_report_assignments WHERE close_at < ?').bind(retainedSince),
    env.DB.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(now),
    env.DB.prepare('DELETE FROM resets WHERE expires_at < ?').bind(now - DAY),
    env.DB.prepare('DELETE FROM signup_links WHERE expires_at < ?').bind(now - DAY),
    env.DB.prepare('DELETE FROM mail_log WHERE at < ?').bind(now - 2 * DAY),
    env.DB.prepare('DELETE FROM subscribers WHERE confirmed_at IS NULL AND created_at < ?').bind(now - SUB_PENDING),
    env.DB.prepare('DELETE FROM journeys WHERE updated_at < ?').bind(now - J_IDLE),
    env.DB.prepare('DELETE FROM family_assignments WHERE MAX(due_at, COALESCE(cancelled_at, 0), COALESCE(completed_at, 0)) < ?').bind(now - FAMILY_KEEP),
    env.DB.prepare('DELETE FROM family_week_plans WHERE NOT EXISTS (SELECT 1 FROM family_assignments a WHERE a.plan_id = family_week_plans.id)'),
    env.DB.prepare('DELETE FROM rate WHERE until < ?').bind(now),
    // study groups: members away for 60 days leave, quiet groups go after 90 days, a group without its leader gets a new one
    env.DB.prepare('DELETE FROM group_members WHERE seen_at < ?').bind(now - G_MEMBER_IDLE),
    env.DB.prepare('DELETE FROM group_members WHERE gid IN (SELECT id FROM groups WHERE updated_at < ?)').bind(now - G_IDLE),
    env.DB.prepare('DELETE FROM groups WHERE updated_at < ? OR id NOT IN (SELECT DISTINCT gid FROM group_members)').bind(now - G_IDLE),
    env.DB.prepare('UPDATE groups SET owner = (SELECT mid FROM group_members WHERE gid = groups.id ORDER BY joined_at, mid LIMIT 1) WHERE owner NOT IN (SELECT mid FROM group_members WHERE gid = groups.id)')
  ]);
  // photos of written work go with their attempts (a few rounds of 500, within one run's limits)
  for (let k = 0; k < 6 && (await sweepPhotos(env, null)) === 500; k++);
}

/* ------------------------------------------------------------------ privacy upkeep (second daily cron) */
/* A page that opens a live class test or an arena room on Firebase registers its 6-digit code here. Firebase cannot
   list rooms, so this is how rooms nobody closed get deleted (the database rules let anyone with the code delete it). */
async function liveRoom(req, env) {
  if (!corsHeaders(env, req.headers.get('origin') || '')['Access-Control-Allow-Origin']) fail(403, 'origin');
  const b = await readBody(req, 200), code = String(b.code || ''), now = Date.now();
  if (!/^[0-9]{6}$/.test(code)) fail(400, 'bad_code');
  const k = await rateKey(env, req, 'live', 300, now);
  await env.DB.prepare('INSERT INTO live_rooms (code, at) VALUES (?, ?) ON CONFLICT (code) DO UPDATE SET at = excluded.at').bind(code, now).run();
  await rateBump(env, k, now);
  return json({ ok: true, keep_hours: LIVE_KEEP / 3600e3 });
}

function mailIdle(name, days) {
  return {
    subject: 'Lemonmath: tài khoản giáo viên sắp bị xoá / your teacher account will be deleted',
    text: 'Chào ' + name + ',\n\nTài khoản giáo viên của thầy cô trên lemonmath.com đã không được dùng trong 2 năm. Để không giữ dữ liệu của học sinh lâu hơn cần thiết, Lemonmath sẽ xoá tài khoản, cùng mọi lớp, danh sách học sinh và bài làm, sau ' + days + ' ngày nữa.\n\nMuốn giữ tài khoản, thầy cô chỉ cần đăng nhập một lần tại https://lemonmath.com/vi/lop-hoc/ trước thời hạn đó. Muốn lưu một bản dữ liệu, sau khi đăng nhập vào mục Tài khoản và bấm "Tải dữ liệu của tôi".\n\n---\n\nHello ' + name + ',\n\nYour Lemonmath teacher account has not been used for 2 years. So that students\' data is not kept longer than needed, Lemonmath will delete the account, with every class, class list and piece of work, in ' + days + ' days.\n\nTo keep it, just sign in once at https://lemonmath.com/classroom/ before then. To keep a copy of your data, sign in, open Account and press "Download my data".\n\nLemonmath · support@lemonmath.com'
  };
}

async function tidyPrivacy(env, ctx) {
  const now = Date.now(), days = Math.round(IDLE_WARN / DAY);
  // 1. Accounts unused for two years: warn by e-mail (a few a day, within the e-mail quota), remove 30 days after the warning.
  const warn = await env.DB.prepare('SELECT id, email, name FROM teachers WHERE seen_at < ? AND warned_at IS NULL ORDER BY seen_at LIMIT 5').bind(now - IDLE_TEACHER + IDLE_WARN).all();
  for (const t of warn.results) {
    await mailLater(env, null, 'idle', t.email, mailIdle(t.name, days)).catch((e) => console.error('idle mail ' + e));
    await env.DB.prepare('UPDATE teachers SET warned_at = ? WHERE id = ? AND warned_at IS NULL').bind(now, t.id).run();
  }
  const gone = await env.DB.prepare('SELECT id FROM teachers WHERE seen_at < ? AND warned_at IS NOT NULL AND warned_at < ? ORDER BY seen_at LIMIT 3').bind(now - IDLE_TEACHER, now - IDLE_WARN).all();
  for (const t of gone.results) await env.DB.batch(deleteTeacherStmts(env, t.id));
  // 2. Live rooms nobody closed.
  const base = String(env.LIVE_DB || '').replace(/\/+$/, '');
  if (!/^https:\/\/[a-z0-9.-]+\.(firebasedatabase\.app|firebaseio\.com)$/.test(base)) return;
  const rooms = await env.DB.prepare('SELECT code FROM live_rooms WHERE at < ? ORDER BY at LIMIT 30').bind(now - LIVE_KEEP).all(), done = [];
  for (const { code } of rooms.results) {
    try {
      const r = await fetch(base + '/live/' + code + '.json', { method: 'DELETE', redirect: 'error', signal: AbortSignal.timeout(8000) });
      if (r.ok) done.push(code); else console.error('live delete ' + code + ' ' + r.status);
    } catch (e) { console.error('live delete ' + code + ' ' + e); }
  }
  if (done.length) await env.DB.prepare('DELETE FROM live_rooms WHERE code IN (' + done.map(() => '?').join(', ') + ')').bind(...done).run();
}

export const _test = { CONSENT_VER, subLeaveKey, linkify, shortName, privateBits, cleanStats, weekOf, vnDay, cleanDoc, mergeDocs, mark, makeFrame, toCanon, toDisp, studentItems, pts, nickOf, cleanNames };
