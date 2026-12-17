// Follow-up work for each student, written answers handed in as photos, and a teacher's own papers (17/12/2026).
// Runs against a local worker, like api.test.mjs:
//   npx wrangler dev --local --port 8787   (with .dev.vars: PEPPER=..., ALLOW_LOCALHOST=1)
//   node test/own-work.test.mjs [http://127.0.0.1:8787]
import assert from 'node:assert/strict';

const API = process.argv[2] || 'http://127.0.0.1:8787';
let token = '';
async function call(method, path, body, tok) {
  const r = await fetch(API + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, (tok || token) && tok !== 'none' ? { Authorization: 'Bearer ' + (tok || token) } : {}), body: body ? JSON.stringify(body) : undefined });
  const type = r.headers.get('content-type') || '';
  if (!type.includes('json')) return { status: r.status, type, bytes: new Uint8Array(await r.arrayBuffer()) };
  return { status: r.status, ...(await r.json()) };
}
const pw = (s) => Array.from(s.padEnd(64, '0').slice(0, 64)).map((c) => (c.charCodeAt(0) % 16).toString(16)).join('');
let n = 0; const ok = (m) => { n++; console.log('  ✓ ' + m); };
const jpeg = (seed) => { const b = new Uint8Array(600); b[0] = 0xff; b[1] = 0xd8; b[2] = 0xff; b[3] = 0xe0; for (let i = 4; i < b.length; i++) b[i] = (i * seed) % 251; return Buffer.from(b).toString('base64'); };

let r = await call('POST', '/v1/auth/signup', { email: 'own' + Date.now() + '@example.com', name: 'Cô Mai', pw: pw('matkhau1'), agree: true }, 'none');
token = r.token;
r = await call('POST', '/v1/classes', { name: '9A', grade: 'g9', students: ['An', 'Bình', 'Châu'] });
const cls = r.class.id, [an, binh, chau] = r.students;
const now = Date.now();

console.log('Follow-up work for each student');
const pool = [
  { y: 'mc', q: 'P1', o: ['1', '2', '3', '4'], k: 'A', lt: 'Căn bậc hai', v: 'NB' },
  { y: 'mc', q: 'P2', o: ['1', '2', '3', '4'], k: 'B', lt: 'Căn bậc hai', v: 'TH' },
  { y: 'mc', q: 'P3', o: ['1', '2', '3', '4'], k: 'C', lt: 'Hàm số', v: 'VD' },
  { y: 'sa', q: 'P4', k: '7', lt: 'Hàm số', v: 'VD' }
];
const base = { class_id: cls, title: 'Bài chữa riêng', lang: 'vi', bank: 'g9', mode: 'home', open_at: now - 60e3, close_at: now + 3600e3, show_key: 'submit', items: pool };
r = await call('POST', '/v1/assignments', Object.assign({}, base, { per: { [an.id]: [0, 1] } })); assert.equal(r.error, 'bad_per'); ok('a set for anyone else ("*") is required');
r = await call('POST', '/v1/assignments', Object.assign({}, base, { per: { [an.id]: [0, 9], '*': [3] } })); assert.equal(r.error, 'bad_per'); ok('question numbers must be in the pool');
r = await call('POST', '/v1/assignments', Object.assign({}, base, { per: { [an.id]: [1, 0, 1], [binh.id]: [2, 3], '*': [3] } }));
assert.equal(r.status, 200); assert.equal(r.assignment.own, true); const fu = r.assignment.code; ok('follow-up work created');
r = await call('GET', '/v1/hw/' + fu, null, 'none'); assert.equal(r.own, true); assert.equal(r.n, 1); assert.deepEqual(r.parts, { mc: 0, tf: 0, sa: 1 }); ok('the page before starting says each student has their own set');
r = await call('POST', '/v1/hw/' + fu + '/start', { sid: an.id, pin: an.pin }, 'none');
assert.equal(r.items.length, 2); assert.deepEqual(r.items.map((x) => x.q).sort(), ['P1', 'P2']); const anTok = r.token; ok('An gets only the two questions picked for An');
const pick = (items) => { const out = {}; items.forEach((it, d) => { const src = pool.find((x) => x.q === it.q); out[d] = src.y === 'mc' ? 'ABCD'[it.o.indexOf(src.o['ABCD'.indexOf(src.k)])] : src.k; }); return out; };
r = await call('POST', '/v1/hw/' + fu + '/submit', { token: anTok, answers: pick(r.items) }, 'none');
assert.equal(r.result.got, 0.5); assert.equal(r.result.max, 0.5); assert.equal(r.result.review.length, 2); ok('marked out of An\'s own questions only (full marks)');
r = await call('POST', '/v1/hw/' + fu + '/start', { sid: chau.id, pin: chau.pin }, 'none'); assert.deepEqual(r.items.map((x) => x.q), ['P4']); ok('a student with no set of their own gets the general set');
r = await call('GET', '/v1/assignments/' + fu);
assert.deepEqual(r.per[an.id], [0, 1]); const anAt = r.attempts.find((x) => x.student_id === an.id); assert.deepEqual(anAt.ord.slice().sort(), [0, 1]); assert.equal(anAt.score / anAt.max, 1); ok('the teacher sees each student\'s set and score');

console.log('Written answers handed in as photos');
const written = [
  { y: 'mc', q: 'Q1', o: ['a', 'b', 'c', 'd'], k: 'A' },
  { y: 'es', q: 'Giải phương trình $x^2 = 4$.', e: 'x = 2 hoặc x = -2: 1 điểm mỗi nghiệm.', p: 2 },
  { y: 'es', q: 'Chứng minh.', p: 1.5 }
];
r = await call('POST', '/v1/assignments', Object.assign({}, base, { title: 'Tự luận', items: [{ y: 'es', q: 'x', p: 11 }], per: undefined })); assert.equal(r.error, 'bad_items'); ok('points of a written question stay within 10');
r = await call('POST', '/v1/assignments', Object.assign({}, base, { title: 'Tự luận', items: written, per: undefined, show_key: 'close', shuffle: false }));
const es = r.assignment.code;
r = await call('GET', '/v1/hw/' + es, null, 'none'); assert.deepEqual(r.parts, { mc: 1, tf: 0, sa: 0, es: 2 }); assert.equal(r.photos_on, true); ok('the page before starting counts written questions');
r = await call('POST', '/v1/hw/' + es + '/start', { sid: binh.id, pin: binh.pin }, 'none');
const bTok = r.token; assert.equal(r.items[1].y, 'es'); assert.equal(r.items[1].p, 2); assert.equal(r.items[1].e, undefined); ok('a written question arrives with its points, without the marking guide');
r = await call('POST', '/v1/hw/' + es + '/photo', { token: bTok, i: 0, data: jpeg(3) }, 'none'); assert.equal(r.error, 'not_written'); ok('photos only for written questions');
r = await call('POST', '/v1/hw/' + es + '/photo', { token: bTok, i: 1, data: Buffer.from('not a picture at all, just words. '.repeat(10)).toString('base64') }, 'none'); assert.equal(r.error, 'bad_photo'); ok('only JPEG pictures are kept');
r = await call('POST', '/v1/hw/' + es + '/photo', { token: bTok, i: 1, data: jpeg(3) }, 'none'); assert.equal(r.status, 200); const ph1 = r.photo.id; assert.equal(r.photo.i, 1);
r = await call('POST', '/v1/hw/' + es + '/photo', { token: bTok, i: 1, data: jpeg(5) }, 'none'); const ph2 = r.photo.id; ok('two photos for question 2');
for (let k = 0; k < 2; k++) await call('POST', '/v1/hw/' + es + '/photo', { token: bTok, i: 1, data: jpeg(7 + k) }, 'none');
r = await call('POST', '/v1/hw/' + es + '/photo', { token: bTok, i: 1, data: jpeg(11) }, 'none'); assert.equal(r.error, 'too_many_photos'); ok('at most four photos for one question');
r = await call('POST', '/v1/hw/' + es + '/start', { token: bTok }, 'none'); assert.equal(r.photos.length, 4); ok('opening the work again brings the photos back');
const extra = r.photos.slice(2).map((x) => x.id);
for (const id of extra) { r = await call('POST', '/v1/hw/' + es + '/photo/' + id + '/delete', { token: bTok }, 'none'); assert.equal(r.ok, true); }
ok('a student can take photos off before handing in');
r = await call('POST', '/v1/hw/' + es + '/photo/' + ph1, { token: bTok }, 'none'); assert.equal(r.type, 'image/jpeg'); assert.equal(r.bytes[1], 0xd8); ok('the student can see their own photo');
r = await call('POST', '/v1/hw/' + es + '/photo/' + ph1, { token: anTok }, 'none'); assert.equal(r.status, 401); ok('nobody else can, with another code');
r = await call('POST', '/v1/hw/' + es + '/submit', { token: bTok, answers: { 0: 'A' } }, 'none');
assert.equal(r.result.got, 0.25); assert.equal(r.result.max, 1.75); assert.equal(r.result.stats.es.wait, 1); assert.equal(r.result.review, null); assert.equal(r.result.written.length, 2);
ok('handed in: question 2 waits for the teacher, question 3 (no photo) counts 0');
r = await call('POST', '/v1/hw/' + es + '/photo', { token: bTok, i: 1, data: jpeg(13) }, 'none'); assert.equal(r.error, 'submitted'); ok('no more photos after handing in');
r = await call('GET', '/v1/assignments/' + es);
let bAt = r.attempts.find((x) => x.student_id === binh.id); assert.equal(bAt.photos.length, 2); assert.equal(bAt.wait, 1); assert.equal(bAt.photos[0].i, 1); ok('the teacher sees the photos and what is left to mark');
r = await call('GET', '/v1/assignments/' + es + '/photo/' + ph2); assert.equal(r.type, 'image/jpeg'); ok('the teacher can open the photo');
const other = await call('POST', '/v1/auth/signup', { email: 'own2' + Date.now() + '@example.com', name: 'Thầy Hải', pw: pw('abc'), agree: true }, 'none');
r = await call('GET', '/v1/assignments/' + es + '/photo/' + ph2, null, other.token); assert.equal(r.error, 'no_assignment'); ok('another teacher cannot');
r = await call('PUT', '/v1/assignments/' + es + '/essay', { student_id: binh.id, i: 1, p: 2.5 }); assert.equal(r.error, 'bad_points'); ok('no more than the question is worth');
r = await call('PUT', '/v1/assignments/' + es + '/essay', { student_id: binh.id, i: 1, p: 1.5, c: 'Thiếu nghiệm âm.', ink: { [ph1]: [{ c: 'r', p: [100, 100, 300, 120, 2000, -5] }] } });
assert.equal(r.score, 1.75); assert.equal(r.max, 3.75); assert.equal(r.wait, 0); ok('marked: 1.5 of 2, the score now counts every question');
r = await call('GET', '/v1/assignments/' + es); bAt = r.attempts.find((x) => x.student_id === binh.id);
assert.deepEqual(bAt.photos.find((x) => x.id === ph1).ink, [{ c: 'r', p: [100, 100, 300, 120, 1000, 0] }]); assert.equal(bAt.essay[1].c, 'Thiếu nghiệm âm.'); ok('pen marks kept inside the photo');
r = await call('POST', '/v1/hw/' + es + '/result', { token: bTok }, 'none');
const w2 = r.result.written.find((x) => x.n === 2); assert.equal(w2.pts, 1.5); assert.equal(w2.c, 'Thiếu nghiệm âm.'); assert.equal(w2.photos[0].ink[0].c, 'r'); assert.equal(w2.e, ''); assert.equal(r.result.got, 1.75);
ok('the student sees the marks, comment and pen marks before the key opens (not the marking guide)');
r = await call('POST', '/v1/assignments/' + es + '/reset', { student_id: binh.id }); assert.equal(r.ok, true);
r = await call('POST', '/v1/hw/' + es + '/photo/' + ph1, { token: bTok }, 'none'); assert.equal(r.status, 401);
r = await call('GET', '/v1/assignments/' + es + '/photo/' + ph1); assert.equal(r.error, 'no_photo'); ok('a reset removes the student\'s photos');

console.log('A teacher\'s own papers');
r = await call('POST', '/v1/papers', { title: 'Đề kiểm tra 15 phút', lang: 'vi', items: written }); assert.equal(r.status, 200); const pid = r.paper.id; assert.equal(r.paper.n, 3); ok('paper saved');
r = await call('GET', '/v1/papers'); assert.equal(r.papers.length, 1); assert.equal(r.papers[0].items, undefined); ok('list of papers (titles only)');
r = await call('GET', '/v1/papers/' + pid); assert.equal(r.paper.items[1].p, 2); ok('one paper with its questions');
r = await call('GET', '/v1/papers/' + pid, null, other.token); assert.equal(r.error, 'no_paper'); ok('another teacher cannot open it');
r = await call('PUT', '/v1/papers/' + pid, { title: 'Đề 15 phút (sửa)', items: written.slice(0, 2) }); assert.equal(r.paper.n, 2); ok('paper updated');
r = await call('GET', '/v1/me/export'); assert.equal(r.papers[0].title, 'Đề 15 phút (sửa)'); assert.equal(r.papers[0].questions.length, 2); ok('papers are in the copy of the account');
r = await call('DELETE', '/v1/papers/' + pid); r = await call('GET', '/v1/papers'); assert.equal(r.papers.length, 0); ok('paper deleted');

console.log('\nAll ' + n + ' checks passed.');
