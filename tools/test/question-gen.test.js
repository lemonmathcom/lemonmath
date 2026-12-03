'use strict';
// node --test tools/test/question-gen.test.js
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { generateLesson, LESSONS } = require('../question-gen.js');
const cur = require(path.join(__dirname, '..', '..', 'data', 'curriculum.json'));

const lessonIds = new Set(cur.grades.flatMap((g) => g.chapters.flatMap((c) => c.lessons.map((l) => `g${g.n}/${l.id}`))));
const PER = 24;

test('mọi bài trong LESSONS có trong curriculum', () => {
  for (const rel of Object.keys(LESSONS)) assert.ok(lessonIds.has(rel), rel);
});

test('mỗi bài sinh đủ câu, không trùng, đúng định dạng', () => {
  const short = Object.keys(LESSONS).filter((rel) => generateLesson(rel, PER).length < PER);
  assert.deepStrictEqual(short, [], 'bài sinh thiếu câu');
  for (const rel of Object.keys(LESSONS)) {
    const qs = generateLesson(rel, PER);
    assert.strictEqual(new Set(qs.map((q) => q.q)).size, PER, `${rel}: trùng đề`);
    for (const q of qs) {
      const all = q.q + q.opts.join(' ') + q.expl;
      assert.ok(!/NaN|undefined|Infinity|null|\[object/.test(all), `${rel}: ${all.slice(0, 200)}`);
      assert.strictEqual((all.match(/\$/g) || []).length % 2, 0, `${rel}: số dấu $ lẻ: ${q.q}`);
      assert.ok(['NB', 'TH', 'VD', 'VDC'].includes(q.level), rel);
      if (q.type === 'mc') {
        assert.strictEqual(q.opts.length, 4, `${rel}: ${q.q}`);
        assert.strictEqual(new Set(q.opts).size, 4, `${rel}: phương án trùng ${q.opts}`);
        assert.match(q.key, /^[A-D]$/);
        assert.ok(q.expl.endsWith(`Vậy chọn **${q.key}**.`), rel);
      } else {
        assert.strictEqual(q.type, 'sa');
        assert.match(q.key, /^-?\d+(,\d+)?$/, `${rel}: ${q.key}`);
        assert.notStrictEqual(q.level, 'NB');
      }
    }
  }
});

test('cùng hạt giống thì cùng đề', () => {
  const a = generateLesson('g3/six-times-table', 10), b = generateLesson('g3/six-times-table', 10);
  assert.deepStrictEqual(a, b);
});

test('mỗi lớp 6–12 có câu theo bài ở mức thông hiểu và vận dụng', () => {
  for (let grade = 6; grade <= 12; grade++) {
    const ids = Object.keys(LESSONS).filter((id) => id.startsWith('g' + grade + '/'));
    const levels = new Set(ids.flatMap((id) => generateLesson(id, PER).map((q) => q.level)));
    assert.ok(levels.has('TH') && levels.has('VD'), 'Lớp ' + grade);
  }
});

test('kiểm tra lại đáp số hình học và ứng dụng tích phân từ dữ kiện đề', () => {
  const answer = (q) => q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)].replace(/\$|\\,/g, '');
  for (const q of generateLesson('g7/triangle-angle-sum', PER)) {
    const [a, b] = Array.from(q.q.matchAll(/(\d+)\^\\circ/g), (m) => Number(m[1]));
    assert.strictEqual(Number(answer(q)), 180 - a - b, q.q);
  }
  for (const q of generateLesson('g12/integral-applications', PER)) {
    const a = Number(/y=(\d*)x\^2/.exec(q.q)[1] || 1);
    const b = Number(/y=(\d+)x(?!\^)/.exec(q.q)[1]);
    const key = answer(q);
    const fraction = /^\\dfrac\{(\d+)\}\{(\d+)\}$/.exec(key);
    const [n, d] = fraction ? [Number(fraction[1]), Number(fraction[2])] : [Number(key), 1];
    assert.strictEqual(n * 6 * a * a, d * b ** 3, q.q);
    assert.ok(!q.expl.includes('${b}'), 'lời giải phải dùng hệ số trên đề');
  }
});

test('kiểm tra dữ kiện và đáp số của đường phân giác, tần số tương đối và phương sai ghép nhóm', () => {
  const answer = (q) => q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)].replace(/\$|\\,/g, '');
  for (const q of generateLesson('g8/angle-bisector-theorem', PER)) {
    const [, ab, ac, bc] = /AB=(\d+)\$.*AC=(\d+)\$.*BC=(\d+)\$/.exec(q.q).map(Number);
    assert.ok(Math.abs(ab - ac) < bc && bc < ab + ac);
    assert.strictEqual(Number(answer(q)) * (ab + ac), ab * bc);
  }
  for (const q of generateLesson('g9/relative-frequency-tables', PER)) {
    const [total, count] = Array.from(q.q.matchAll(/\$(\d+)\$/g), (m) => Number(m[1]));
    assert.strictEqual(Number(answer(q)) * total, 100 * count);
  }
  for (const q of generateLesson('g12/grouped-variance-sd', PER)) {
    const [, lo, hi] = /\[(\d+);(\d+)\)/.exec(q.q).map(Number);
    const key = answer(q);
    const fraction = /^\\dfrac\{(\d+)\}\{(\d+)\}$/.exec(key);
    const [n, d] = fraction ? [Number(fraction[1]), Number(fraction[2])] : [Number(key), 1];
    assert.strictEqual(3 * n, 2 * d * (hi - lo) ** 2);
  }
});

test('đáp án trắc nghiệm nằm đúng chỗ (kiểm lại bằng phép tính)', () => {
  // bảng nhân / chia: đọc hai số trong đề, tính lại
  for (const rel of ['g3/six-times-table', 'g3/nine-times-table', 'g2/two-times-table']) {
    for (const q of generateLesson(rel, PER)) {
      const m = q.q.match(/^Tính: \$(\d+)(\\times|:)(\d+)=\$ \?$/);
      if (!m) continue;
      const v = m[2] === ':' ? Number(m[1]) / Number(m[3]) : Number(m[1]) * Number(m[3]);
      const got = q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)].replace(/\$/g, '');
      assert.strictEqual(got, String(v), `${rel}: ${q.q}`);
    }
  }
  // cộng, trừ (số có thể có dấu cách nghìn \,)
  for (const rel of ['g2/regroup-add-2-digit', 'g3/addition-within-10000', 'g4/adding-large-numbers', 'g1/subtract-2-digit-numbers']) {
    for (const q of generateLesson(rel, PER)) {
      const m = q.q.replace(/\\,/g, '').match(/^Tính: \$(\d+)([+-])(\d+)=\$ \?$/);
      if (!m) continue;
      const v = m[2] === '+' ? Number(m[1]) + Number(m[3]) : Number(m[1]) - Number(m[3]);
      const got = (q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]).replace(/\$|\\,/g, '');
      assert.strictEqual(got, String(v), `${rel}: ${q.q}`);
    }
  }
});
