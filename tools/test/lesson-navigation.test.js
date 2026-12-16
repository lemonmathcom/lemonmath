'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { marked } = require('marked');
const katex = require('katex');
const { render } = require('../render');

test('each example has a stable link, independent of exercise numbering', () => {
  const examples = Array.from({ length: 5 }, () => ':::example\nTest\n:::');
  examples.splice(2, 0, ':::exercise\nTest\n::solution\nOK\n:::');
  for (const lang of ['vi', 'en']) {
    const { html } = render(examples.join('\n\n'), { marked, katex, lang });
    assert.deepEqual(html.match(/id="example-\d+"/g), [1, 2, 3, 4, 5].map(n => 'id="example-' + n + '"'));
    assert.match(html, /id="ex-1"/);
  }
});

test('picture choices preserve groups and pencil variation selectors without changing formulas or keys', () => {
  const { html } = render(':::quiz kids\n::mc NB\nChoose a picture\nA. None\nB. 🥚🥚🥚\nC. $4$\nD. ✏️✏️ ✏️✏️\n::key D\nTwo pairs.\n:::', { marked, katex, lang: 'en' });
  assert.equal((html.match(/class="qz-group"/g) || []).length, 3);
  assert.match(html, /<span class="qz-group">✏️✏️<\/span> <span class="qz-group">✏️✏️<\/span>/);
  assert.match(html, /data-key="D"/);
  assert.match(html, /class="katex"/);
});
