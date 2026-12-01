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
