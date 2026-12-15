'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { marked } = require('marked');
const katex = require('katex');
const { render } = require('../render');

test('contents preserve anchors and omit the print-only appendix', () => {
  const body = '## 1. Mở đầu\n\n## 2. Bài luyện\n\n:::exercise\n$2+3$\n::solution\n$5$\n:::';
  const { html, headings } = render(body, { marked, katex, lang: 'vi' });
  assert.deepEqual(headings, [{ id: '1-mo-dau', html: 'Mở đầu' }, { id: '2-bai-luyen', html: 'Bài luyện' }]);
  assert.match(html, /id="2-bai-luyen">2\. Bài luyện/);
  assert.match(html, /class="print-answers"/);
  assert.match(html, /Lời giải và đáp án/);
});

test('a number that does not match the list position remains visible', () => {
  const { headings } = render('## 12. Other projects', { marked, katex, lang: 'en' });
  assert.equal(headings[0].html, '12. Other projects');
});
