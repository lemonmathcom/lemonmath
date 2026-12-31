'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { grades } = require('../../data/curriculum.json');
const { generateLesson, generateAdvancedLesson, primaryCoverage } = require('../question-gen.js');
const { publicationBatches } = require('../question-gen-publication.js');
const { BATCH, PER_FAMILY } = require('../question-gen-true-false.js');

test('ngân hàng có đúng 100 câu ở mỗi bài mới (68 bài) và 27.936 câu ở 328 bài đã có', () => {
  const bank = publicationBatches(grades);
  const totals = { covered: 0, existing: 0, targeted: 0, tf: 0 };
  const previousPrompts = new Set();
  const addedPrompts = [];
  let coveredLessons = 0;
  assert.equal(bank.size, 396);
  function previousQuestions(id) {
    const advanced = [
      [undefined, ''],
      [{ supplemental: true }, '-bo-sung'],
      [{ batch: 'additional' }, '-mo-rong']
    ];
    return [
      ['tu-sinh', generateLesson(id, 24)],
      ...advanced.flatMap(([config, suffix]) => ['VD', 'VDC'].map((level) =>
        ['tu-sinh'+suffix+'-'+level.toLowerCase(), generateAdvancedLesson(id, level, 12, config)]))
    ];
  }
  for (const [id, batches] of bank) {
    const questions = batches.flatMap(([, , items]) => items);
    assert.ok(questions.length, id);
    assert.equal(new Set(questions.map((item) => item.q)).size, questions.length, id);
    if (Object.hasOwn(primaryCoverage, id)) {
      assert.equal(questions.length, 100, id);
      assert.ok(questions.every((item) => item.expl && item.dang), id);
      addedPrompts.push(...questions.map((item) => item.q));
      totals.covered += questions.length;
      coveredLessons++;
    } else {
      const original = previousQuestions(id);
      assert.deepEqual(batches.slice(0, original.length).map(([prefix, , items]) => [prefix, items]), original, id);
      for (const [, items] of original) {
        for (const item of items) previousPrompts.add(item.q);
      }
      addedPrompts.push(...batches.slice(original.length).flatMap(([, , items]) => items.map((item) => item.q)));
      for (const [prefix, , items] of batches) {
        if (prefix === BATCH) {
          totals.tf += items.length;
          assert.equal(items.length, PER_FAMILY, id);
          assert.equal(new Set(items.map((item) => item.key)).size, 16, id);
          assert.ok(items.every((item) => item.type === 'tf' && item.opts.length === 4 &&
            /^[TF]{4}$/.test(item.key) && (item.expl.match(/\*\*[a-d]\)/g) || []).length === 4), id);
          continue;
        }
        if (!prefix.startsWith('tu-sinh-luyen-tap-')) {
          totals.existing += items.length;
          continue;
        }
        totals.targeted += items.length;
        assert.equal(items.length, 12, id);
        assert.ok(items.every((item) => item.level === prefix.split('-').at(-1).toUpperCase()), id);
      }
    }
  }
  const combinatorics = bank.get('g10/permutations-combinations');
  for (const prefix of ['tu-sinh-luyen-tap-vdc', 'tu-sinh-luyen-tap-2-vd', 'tu-sinh-luyen-tap-2-vdc', 'tu-sinh-luyen-tap-3-vd', 'tu-sinh-luyen-tap-3-vdc', 'tu-sinh-luyen-tap-4-vd', 'tu-sinh-luyen-tap-4-vdc', 'tu-sinh-luyen-tap-5-vd', 'tu-sinh-luyen-tap-5-vdc']) {
    assert.equal(combinatorics.find(([name]) => name === prefix)?.[2].length, 12, prefix);
  }
  assert.equal(coveredLessons, 68);
  assert.deepEqual(totals, { covered: 6800, existing: 27936, targeted: 1584, tf: 240 });
  assert.equal(new Set(addedPrompts).size, addedPrompts.length);
  assert.ok(addedPrompts.every((prompt) => !previousPrompts.has(prompt)));
});

test('hình đếm lớp 1 và lời giải có cùng số lượng', () => {
  for (const [id, min, max] of [['g1/numbers-0-to-5', 0, 5], ['g1/numbers-6-to-10', 6, 10]]) {
    for (const item of generateLesson(id, 100)) {
      assert.equal(item.type, 'mc');
      const answer = Number(item.opts['ABCD'.indexOf(item.key)].replace(/\$/g, ''));
      assert.ok(answer >= min && answer <= max, id);
      const inAnswerGroup = [...item.q.matchAll(/<circle cx="([0-9]+)"/g)]
        .filter((match) => Number(match[1]) < 100).length;
      assert.equal(inAnswerGroup, answer, item.q);
    }
  }
});
