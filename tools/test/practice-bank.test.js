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

test('cuts a worked solution into hints that stop before the answer', () => {
  const { hintSteps, solutionSteps } = selectQuestions;
  const tex = (s) => '<span class="tex">' + s + '</span>';
  assert.deepEqual(solutionSteps('<p>First ' + tex('x=1.5') + '. Then b. Last.</p>'), ['First ' + tex('x=1.5') + '.', 'Then b.', 'Last.']);
  const mc = { y: 'mc', k: 'C', o: ['1', '2', tex('16'), '4'], e: '<p>Diện tích đáy là ' + tex('4') + '. Chiều cao gấp đôi đáy. Thể tích là ' + tex('16') + '. Vậy chọn C.</p>' };
  assert.deepEqual(hintSteps(mc), ['Diện tích đáy là ' + tex('4') + '.']);
  const named = { ...mc, e: '<p>Look at the units first. Then compare both sides. Option B forgets the square.</p>' };
  assert.deepEqual(hintSteps(named), ['Look at the units first.']);
  const sa = { y: 'sa', k: '2,5', o: [], e: '<p>Set up the equation 2x = 5 carefully. Divide both sides by two. So x = 2,5.</p>' };
  assert.deepEqual(hintSteps(sa), ['Set up the equation 2x = 5 carefully.']);
  const tf = { y: 'tf', k: 'TF', o: [], e: '<p>a) Đúng: vì tổng hai góc bằng 90 độ. b) Sai vì cạnh huyền dài nhất.</p>' };
  assert.deepEqual(hintSteps(tf), ['a) tổng hai góc bằng 90 độ.', 'b) cạnh huyền dài nhất.']);
  assert.deepEqual(hintSteps({ y: 'mc', k: 'A', o: ['x'], e: '<p>Vậy chọn A.</p>' }), []);
  assert.deepEqual(hintSteps({ y: 'mc', k: 'A', o: ['x'] }), []);
});
