'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { supplement } = require('../english-supplement');
const { forTest, chapters } = require('../book-questions');

test('Missing English records are identified by paper and anchor, not the translated text', () => {
  const a = { code: 'a', anchor: 'q1' }, b = { code: 'b', anchor: 'q1' };
  const vi = { questions: [a,b], papers: { a: 'A', b: 'B' } };
  assert.deepEqual(supplement(vi, { questions: [a] }), { papers: { b: 'B' }, questions: [b] });
  assert.throws(() => supplement(vi, { questions: [a,a] }), /duplicate/);
  assert.throws(() => supplement(vi, { questions: [{ ...a, anchor: 'q2' }] }), /unmatched/);
});
test('English book questions preserve the diagram and mark exactly four statements', () => {
  const q = { language: 'en', type: 'tf', options: [], answers: ['a) True; b) False; c) False; d) True.'],
    prompt: '<p>Which are true?</p><p>a) A</p><p>b) B</p><p>c) C</p><p>d) D</p><svg></svg>' };
  const converted = forTest(q);
  assert.deepEqual(converted.options, ['A','B','C','D']);
  assert.equal(converted.prompt, '<p>Which are true?</p><svg></svg>');
  assert.deepEqual(converted.answers, ['TFFT']);
  const five = { ...q, answers: [q.answers[0] + ' e) False.'], prompt: q.prompt + '<p>e) E</p>' };
  assert.deepEqual(forTest(five), { ...five, type: 'tl' });
});
test('English book titles link to the same lesson IDs', () => {
  const a = { sourceKind: 'book', anchor: 'test', book: 'v', grade: 6,
    tags: [{ lesson: 'g6/sach-v-test', skill: 'Arithmetic' }], title: 'Question 3 · Integers' };
  const [ch] = chapters([a], 'en', [{ id: 'v', name: 'Textbook' }]);
  assert.equal(ch.en, 'Textbook · Arithmetic');
  assert.equal(ch.lessons[0].id, 'sach-v-test');
  assert.equal(ch.lessons[0].content.en.meta.title, 'Integers');
});

test('Supplement preserves all protected values and Vietnamese letters used as mathematical data', () => {
  const { validate } = require('../question-bank-english');
  const entries = Object.values(require('../../data/english-supplement.json'));
  assert.ok(entries.length);
  for (const { source, en } of entries) {
    validate(source, en);
    assert.doesNotMatch(en, /◆/);
    for (const phrase of ['SƠN LA', 'HOA HỒNG']) {
      if (source.includes(phrase)) assert.ok(en.includes(phrase));
    }
  }
});
