'use strict';
// Variation tables and function graphs 1/3 smaller (tools/fn-figures.js, 26/12/2026)
const test = require('node:test');
const assert = require('node:assert');
const { markHtml, markJson } = require('../fn-figures.js');
const { graph } = require('../figures.js');

test('a picture after "bảng biến thiên" or "đồ thị" is shown at 2/3 of its width, never below 200 px', () => {
  const a = markHtml('<p>Hàm số có bảng biến thiên như sau</p><p><img src="/x.png" width="520" height="200"></p>');
  assert.match(a, /--lm-w:347px/); assert.match(a, /width="520"/); assert.match(a, /lm-fn/);
  assert.match(markHtml('<p>có đồ thị như hình</p><img src="/x.png" width="240">'), /--lm-w:200px/);
  assert.doesNotMatch(markHtml('<p>có đồ thị như hình</p><img src="/x.png" width="160">'), /lm-fn/);
});

test('other pictures stay as they are, and running twice changes nothing more', () => {
  const s = '<p>Cho tam giác ABC như hình</p><img src="/x.png" width="520">';
  assert.equal(markHtml(s), s);
  const once = markHtml('<p>Bảng biến thiên:</p><img src="/x.png" width="520">');
  assert.equal(markHtml(once), once);
});

test('a table with ↗ ↘ arrows gets class lm-bbt', () => {
  assert.match(markHtml('<table><tr><td>$\\nearrow$</td></tr></table>'), /<table class="lm-bbt">/);
  assert.doesNotMatch(markHtml('<table><tr><td>1</td></tr></table>'), /lm-bbt/);
});

test('an option that is only a picture follows the words of its question', () => {
  const q = markJson({ prompt: 'Đường cong nào là đồ thị của hàm số $y=x^3$?', options: ['<img src="/a.png" width="300">', 'B'] }, {});
  assert.match(q.options[0], /--lm-w:200px/);
  const r = markJson({ prompt: 'Hình nào là hình vuông?', options: ['<img src="/a.png" width="300">'] }, {});
  assert.doesNotMatch(r.options[0], /lm-fn/);
});

test(':::graph is drawn on a canvas 2/3 as wide, labels keep their size', () => {
  const svg = graph('alt: đồ thị\nx: -5..5\ny: -5..5\nplot: x^2 - 2\npoint: (1, -1) "A"', { uid: 1, cls: 'graph' });
  const w = +/max-width:(\d+)px/.exec(svg)[1];
  assert.ok(w >= 240 && w <= 300, String(w));   // was 384 before 26/12/2026, about 324 at 3/4
  const line = graph('alt: trục số\nx: -5..5\ny: -1..1\npoint: (2, 0) "2"', { uid: 2, cls: 'graph' });
  assert.ok(+/max-width:(\d+)px/.exec(line)[1] >= 430);
});
