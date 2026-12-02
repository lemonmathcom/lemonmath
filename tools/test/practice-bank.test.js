'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const practiceBank = require('../practice-bank.js');
const selectQuestions = require('../../assets/tools/math-practice-bank.js');
const { sampleIndexes } = require('../../assets/tools/core.js');

const chapters = [{ t: 'Numbers', lessons: [{ i: 0, t: 'Fractions' }] }];
const question = { y: 'mc', l: 0, q: '<p>Half</p>', o: ['0.1', '0.2', '0.5', '1'], k: 'C', e: 'Divide one by two.', v: 'TH' };

test('indexes questions with a markable key and a solution while preserving their bank positions', () => {
  const base = { chapters, items: [
    { ...question, e: ' ' },
    question,
    { ...question, y: 'sa', o: undefined, q: 'Another half', k: '0,5', v: 'NB' },
    { ...question, y: 'sa', o: undefined, q: 'Text answer', k: 'Half' },
    { ...question, y: 'tf', q: 'New statements', k: 'TFTF', v: ['NB', 'VDC', 'TH', 'VD'] },
    { ...question, y: 'tf', q: 'Incomplete key', k: 'TFT' },
    { ...question, y: 'tl', q: 'Written question' }
  ] };
  const index = practiceBank(base, null, /previous/i);
  assert.deepEqual(index.chapters[0].lessons[0].items.map(({ file, at, level }) => [file, at, level]),
    [['base', 1, 'TH'], ['base', 2, 'NB'], ['base', 4, 'VDC']]);
});

test('uses the extended topic mapping, with one identity for a duplicate across topics', () => {
  const base = { chapters, items: [question] };
  const extra = {
    idx: { chapters: [{ t: 'Numbers', lessons: [{ b: 0, i: 1, t: 'Fractions' }, { b: -1, i: 2, t: 'Decimals' }] }], src: ['Test'] },
    files: [[0, [
      { ...question, l: 1 },
      { ...question, l: 2 },
      { ...question, l: 2, q: 'Use the previous question.' },
      { ...question, l: 2, q: 'Tenths', g: 1 }
    ]]]
  };
  const index = practiceBank(base, extra, /previous/i);
  const [fractions, decimals] = index.chapters[0].lessons;
  assert.deepEqual(index.sources, ['Test']);
  assert.deepEqual(fractions.items.map(({ file, at }) => [file, at]), [['base', 0]]);
  assert.deepEqual(decimals.items.map(({ file, at }) => [file, at]), [['0', 1], ['0', 3]]);
  assert.equal(fractions.items[0].id, decimals.items[0].id);
  assert.notEqual(decimals.items[0].id, decimals.items[1].id);
  assert.equal(decimals.items[1].generated, true);
  assert.equal(fractions.items[0].generated, undefined);
});

test('uses generated questions only when the matching authored questions cannot fill the set', () => {
  const pool = [{ id: 1, generated: true }, { id: 2 }, { id: 3 }, { id: 4, generated: true }, { id: 5 }];
  const draw = (count, previous = []) => selectQuestions(pool, count, new Set(previous), sampleIndexes).map((item) => item.id);
  assert.ok(draw(3).every((id) => [2, 3, 5].includes(id)));
  assert.deepEqual(draw(3, [2, 3]).sort(), [2, 3, 5]);
  assert.deepEqual(draw(5, [3, 4]).map((id) => [2, 5].includes(id) ? 0 : id), [0, 0, 3, 1, 4]);
  assert.equal(new Set(draw(5)).size, pool.length);
});
