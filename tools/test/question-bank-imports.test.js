'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const archive = require('../../data/question-bank-archive.json');
const worksheets = require('../../data/question-bank-package.json');
const materials = require('../../data/question-bank-tailieu.json');

test('prose after an imported Markdown table starts outside the final row', () => {
  for (const bank of [archive, worksheets, materials]) {
    for (const q of bank.questions) {
      for (const field of ['prompt', 'solution']) {
        const text = q[field] || '';
        if (!/^\|\s*:?-{3,}:?\s*\|/m.test(text)) continue;
        assert.doesNotMatch(text, /^\|[^\n]*\|\r?\n(?=[^|\s])/m, q.code + '#' + q.anchor + ' ' + field);
      }
    }
  }
});

test('imported worksheets include the reasoning after the question', () => {
  for (const q of worksheets.questions) {
    assert.notEqual(q.solution.trim(), q.prompt.trim(), q.code + '#' + q.anchor);
    assert.doesNotMatch(q.solution.trim(), /\bLời giải\s*[:.]?$/i, q.code + '#' + q.anchor);
  }
});

test('a solution does not include another numbered question or a second short answer', () => {
  for (const q of archive.questions) {
    const ref = q.code + '#' + q.anchor;
    assert.doesNotMatch(q.solution, /(?:^|\n)\s*Câu\s+\d+\s*:/u, ref);
    if (q.type === 'sa') {
      const keys = q.solution.match(/(?:^|\n)\s*(?:Trả lời|Đáp số|Đáp án)\s*:/giu) || [];
      assert.ok(keys.length <= 1, ref);
    }
  }
});

test('imported questions have resolved answers and distinct, nonempty choices', () => {
  for (const bank of [archive, worksheets, materials]) {
    for (const q of bank.questions) {
      const ref = q.code + '#' + q.anchor;
      assert.doesNotMatch(String(q.answer), /CAN_KIEM_TRA/, ref);
      if (q.type !== 'mc') continue;
      const choices = q.options.map(option => option.replace(/[\s$]/g, '').replace(/\.$/, ''));
      assert.ok(choices.every(Boolean), ref);
      assert.equal(new Set(choices).size, choices.length, ref);
    }
  }
});

test('multiline numbered lists do not mix inline and automatic numbering', () => {
  for (const bank of [archive, worksheets, materials]) {
    for (const q of bank.questions) {
      for (const field of ['prompt', 'solution']) {
        const text = q[field] || '';
        if ((text.match(/^\d+\) /gm) || []).length < 2) continue;
        const prose = text.replace(/\$[^$\n]*\$/g, '');
        assert.doesNotMatch(prose, /^\d+\) .*?[ \t]\d+\) /m, q.code + '#' + q.anchor + ' ' + field);
      }
    }
  }
});
