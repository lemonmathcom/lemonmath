'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { addBookQuestions, teacherBankItems } = require('../question-bank');
const { chapters } = require('../book-questions');

test('Book lessons and answers survive export to the test builder', () => {
  const bank = addBookQuestions({ questions: [] });
  const { byLesson, skipped } = teacherBankItems(bank, /above/i);
  assert.equal(skipped, 0);
  const ids = new Set();
  let count = 0;
  for (const ch of chapters(bank.questions)) {
    assert.ok(!ids.has(ch.id));
    ids.add(ch.id);
    for (const ls of ch.lessons) {
      const key = 'g' + ch.grade + '/' + ls.id;
      const rows = byLesson.get(key);
      assert.ok(rows?.length, key);
      assert.ok(ls.content.vi.meta.title);
      for (const row of rows) {
        assert.ok(row.q && row.e && (row.k || row.a), key);
        if (row.y === 'tf' || row.y === 'mc') {
          assert.equal(row.o.length, 4);
          assert.match(row.k, row.y === 'tf' ? /^[TF]{4}$/ : /^[A-D]$/);
        }
        count++;
      }
      byLesson.delete(key);
    }
  }
  assert.equal(byLesson.size, 0);
  assert.equal(count, bank.counts.bookQuestions);
  assert.ok(count > 0);
  const tf = bank.questions.filter(q => q.type === 'tf');
  assert.ok(tf.length);
  assert.ok(tf.every(q => q.options.length === 0), 'Public prompts should remain intact');
});
