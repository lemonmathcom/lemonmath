'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { marked } = require('marked');
const katex = require('katex');
const { render } = require('../render');

const items = [
  '::mc NB\n1 + 1?\nA. 1\nB. 2\nC. 3\nD. 4\n::key B',
  '::tf TH\n1 + 1\na) 2\nb) 3\nc) 4\nd) 5\n::key TFFF',
  '::sa VD\n2 + 3?\n::key 5'
];

for (const lang of ['vi', 'en']) {
  const make = (mask, opts) => render(':::quiz\n' + items.filter((_, i) => mask & (1 << i)).join('\n') + '\n:::', {
    lang, marked, katex, ...opts
  }).html;
  test(lang + ' chapter headings and keys are consecutive for every combination of question types', () => {
    for (let mask = 1; mask <= 7; mask++) {
      const html = make(mask, { chapterReview: true });
      const numbers = ['I', 'II', 'III'].slice(0, items.filter((_, i) => mask & (1 << i)).length);
      assert.match(html, /data-chapter-review/);
      assert.match(html, /(?:thang|out of) 10/);
      assert.deepEqual(Array.from(html.matchAll(/(?:PHẦN|PART) ([IV]+)\./g), m => m[1]), numbers);
      const keys = html.split('<section class="print-answers"');
      assert.equal(keys.length, 2);
      for (const section of keys) {
        assert.deepEqual(Array.from(section.matchAll(/(?:Phần|Part) ([IV]+),/g), m => m[1]), numbers);
      }
      if (mask === 5) assert.match(html, /II\. (Trả lời ngắn|Short answer)/);
    }
  });
  test(lang + ' real papers retain their original numbering', () => {
    const html = make(5, { paper: true });
    assert.match(html, /III\. (Trả lời ngắn|Short answer)/);
    assert.doesNotMatch(html, /data-chapter-review/);
  });
}
