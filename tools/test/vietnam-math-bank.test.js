'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const katex = require('katex');
const { collection, allocation, collectionId } = require('../vietnam-math-bank.js');
const { examBankPages, examTopicPools } = require('../exam-question-bank.js');

const entries = Object.entries(collection).flatMap(([exam, groups]) =>
  Object.entries(groups).flatMap(([group, { topic, questions }]) =>
    questions.map((q) => ({ exam, group, topic, q }))));

test('eight exams each have 125 original questions with bilingual solutions and valid maths', () => {
  assert.equal(entries.length, 1000);
  assert.equal(Object.keys(collection).length, 8);
  for (const [exam, types] of Object.entries(allocation)) {
    const examEntries = entries.filter((entry) => entry.exam === exam);
    assert.equal(examEntries.length, 125);
    for (const [type, count] of Object.entries(types)) {
      assert.equal(examEntries.filter(({ q }) => q.type === type).length, count);
    }
  }
  for (const lang of ['vi', 'en']) {
    const prompts = new Set();
    for (const { exam, group, q } of entries) {
      const { prompt, options, answer, solution } = q[lang];
      const ref = [exam, group, q.no, lang].join('/');
      assert.ok(prompt && answer && solution && !prompts.has(prompt), ref);
      prompts.add(prompt);
      assert.equal(new Set(options).size, options.length, ref);
      if (['mc','tf','multi'].includes(q.type)) assert.equal(options.length, 4, ref);
      for (const part of [prompt, ...options, solution]) {
        assert.equal((part.match(/\$/g) || []).length % 2, 0, ref);
        for (const match of part.matchAll(/\$([^$\n]+)\$/g)) {
          assert.doesNotThrow(() => katex.renderToString(match[1], { throwOnError: true }), ref);
        }
      }
    }
  }
});

test('the collection opens from the exam bank and every auto-marked item loads its worked solution', () => {
  for (const lang of ['vi','en']) {
    const root = '/' + lang + '/bank/';
    const pages = new Map(examBankPages(lang, root, '/' + lang + '/', '').map((page) => [page.suffix, page.body]));
    const index = pages.get(collectionId);
    const pools = examTopicPools(lang, root);
    const gradeable = new Map(Object.values(pools).flat().map((q) => [q.ref,q]));
    let grades = 0;
    for (const { exam,group,topic,q } of entries) {
      const suffix = exam + '/' + group;
      const anchor = '#cau-' + q.no;
      assert.ok(index.includes(root + exam + '/#' + collectionId));
      assert.ok(pages.get(exam).includes(root + suffix + '/'));
      assert.ok(pages.get(suffix).includes('id="' + anchor.slice(1) + '"'));
      if (q.type === 'tl') continue;
      const item = gradeable.get(suffix + '/' + q.no);
      assert.ok(item, suffix + anchor);
      assert.ok(pools[topic].includes(item));
      assert.ok(!item.exclude.includes(exam));
      assert.ok(item.solution.includes(root + suffix + '/' + anchor));
      if (q.type === 'sa' && exam === 'sp2e') {
        assert.equal(item.key.length, 2);
        assert.deepEqual(item.steps, [0,50,100]);
      }
      grades++;
    }
    assert.equal(grades,985);
  }
});
