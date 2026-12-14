'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const archive = require('../../data/question-bank-archive.json');
const worksheets = require('../../data/question-bank-package.json');
const materials = require('../../data/question-bank-tailieu.json');

test('grade 6 imports preserve ordinary digits, exponents and signed terms', () => {
  const cases = [
    ['lm-f818c0f9d3', '102\\cdot17', 'c) $1700$'],
    ['lm-f818c0f9d3', '72-54:9\\cdot3+7', 'd) $61$'],
    ['lm-f818c0f9d3', '+2^7:2^4', 'f) $2165$'],
    ['lm-a7e2618c02', '5\\cdot3^2-32:4^2', 'i) $43$'],
    ['lm-20ecb4d1d6', '-52-(34-52)+(-65+34)', 'd) $-65$'],
  ];
  for (const [anchor, expression, result] of cases) {
    const q = materials.questions.find(item => item.anchor === anchor);
    assert.ok(q.prompt.includes(expression), anchor + ' ' + expression);
    assert.ok(q.answer.includes(result), anchor + ' ' + result);
  }
  const mc = materials.questions.find(q => q.anchor === 'lm-6f673156d1');
  assert.ok(mc.prompt.includes('17+3\\cdot2^3'));
  assert.equal(mc.options['ABCD'.indexOf(mc.answer)], '$41$');
});

test('grade 6 divisibility includes both zero and negative dividends', () => {
  const q = materials.questions.find(item => item.anchor === 'lm-cc4e9e5fcc');
  assert.ok(q.prompt.includes('d) $28-7n$ chia hết cho $n+3$'));
  // n + 3 must divide 49, so 46 is the largest possible n.
  const solutions = Array.from({ length: 47 }, (_, n) => n)
    .filter(n => (28 - 7 * n) % (n + 3) === 0);
  assert.ok(q.answer.includes('d) $n\\in\\{' + solutions.join(',') + '\\}$'));
});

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

test('multi-digit upper limits and Newton binomial coefficients survive import', () => {
  for (const bank of [archive, worksheets, materials]) {
    for (const q of bank.questions) {
      for (const field of [q.prompt, q.solution, q.answer, ...q.options]) {
        assert.doesNotMatch(field, /\\sum(?:\s*\\limits)?\s*_\s*\{[^{}]*\}\s*\^\s*\d{2}/, q.code + '#' + q.anchor);
      }
    }
  }
  const q = worksheets.questions.find(item => item.code === 'jg2uvh' && item.anchor === 'goi-1300-cau-9');
  // Repeatedly multiply 1 + 2x by 3 + x, retaining terms through degree 9.
  const coefficients = [1, 2, ...Array(8).fill(0)];
  for (let i = 0; i < 11; i++) {
    for (let j = 9; j >= 0; j--) {
      coefficients[j] = 3 * coefficients[j] + (j ? coefficients[j - 1] : 0);
    }
  }
  assert.equal(q.answer, String(coefficients[9]));
});

test('imported questions retain signs, data rows and adjacent formulas', () => {
  for (const bank of [archive, worksheets, materials]) {
    for (const q of bank.questions) {
      const ref = q.code + '#' + q.anchor;
      for (const text of [q.prompt, q.solution, q.answer, ...q.options]) {
        assert.equal((text.match(/\$/g) || []).length % 2, 0, ref);
        assert.doesNotMatch(text, /\\begin\{array\}\{[^{}]*\}\s*\\end/, ref);
        if (bank !== materials) assert.doesNotMatch(text, /\$\$/, ref);
      }
    }
  }
  const outline = require('../../data/question-bank-decuong.json');
  const item = (bank, id) => bank.questions.find(q => q.code + '#' + q.anchor === id);
  assert.equal(item(outline, 'tqcjdi#cau-1').options[0], '$-2$');
  const orders = item(archive, '3xxdns#cau-sa-596-13');
  const values = orders.prompt.match(/\d+/g).map(Number);
  assert.equal(values.length, 12);
  assert.equal(values.reduce((a, b) => a + b, 0) / values.length, +orders.answer);
  const cables = Array.from({ length: 21 }, (_, i) => 0.8 + (5 - 0.8) * ((i - 10) / 10) ** 2);
  const total = 2 * 1.05 * cables.reduce((a, b) => a + b, 0);
  assert.equal(total.toFixed(1).replace('.', ','), item(archive, 'x4gwri#cau-sa-842-2').answer);
  assert.equal(item(archive, '6il34c#cau-tf-73-5').answer, 'TFFF');
});
