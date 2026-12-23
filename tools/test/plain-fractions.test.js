'use strict';
// node --test tools/test/plain-fractions.test.js
// tools/plain-fractions.js: a fraction typed as plain words is drawn numerator over denominator (23/12/2026, chủ dự án:
// "đừng bao giờ viết kiểu phân số 16/20"); dates, units and names keep the slash.
const test = require('node:test');
const assert = require('node:assert');
const { stackFractions, stackWords } = require('../plain-fractions.js');
const { marked } = require('marked');
const katex = require('katex');
const { render } = require('../render.js');
const tex = (s) => stackFractions(s, (t) => '$' + t + '$');

test('fractions in words are stacked', () => {
  for (const [a, b] of [
    ['P(A) = 1/5 và (x² − 4)/(x − 2)', 'P(A) = $\\dfrac{1}{5}$ và $\\dfrac{x^{2}-4}{x-2}$'],
    ['(x − 2)(x + 1)/(x − 2)', '$\\dfrac{(x-2)(x+1)}{x-2}$'],
    ['(9/40)/(15/40)', '$\\dfrac{\\dfrac{9}{40}}{\\dfrac{15}{40}}$'],
    ['sin 30°/2', '$\\dfrac{\\sin 30^\\circ }{2}$'],
    ['360°/5', '$\\dfrac{360^\\circ }{5}$'],
    ['P(X ∩ T)/P(T)', '$\\dfrac{P(X\\cap T)}{P(T)}$'],
    ['On Tuesday, 7/8 of the class came', 'On Tuesday, $\\dfrac{7}{8}$ of the class came'],
    ['N = (sqrt(x)+4)/(sqrt(x)-4)', 'N = $\\dfrac{\\sqrt{x}+4}{\\sqrt{x}-4}$'],
    ['a) P = 20x^2 - 9/16y^2', 'a) P = 20x² - $\\dfrac{9}{16}$y²'],
    ['2024^2025 < 2025.2024^2024; x^{10}', '2024²⁰²⁵ < 2025.2024²⁰²⁴; x¹⁰'],
    ['½ cốc', '$\\dfrac{1}{2}$ cốc'],
  ]) assert.strictEqual(tex(a), b);
});

test('dates, units, names, counters and addresses keep the slash', () => {
  for (const s of ['ngày 22/12, tháng 5/2027', 'Tuesday, 13/6', 'TP.HCM 22/12', 'từ 17/2 đến 11/3', '05/03', 'tốc độ 5 km/h, 100 MB/s',
    'IB SL/HL', '4/4 cẩm nang', 'P(A/B)', 'https://a.b/1/2']) assert.strictEqual(tex(s), s);
});

test('stackWords: finished HTML, class keep-slash is left alone', () => {
  const html = stackWords('<p>lấy 2/5 số kẹo ngày 22/12 <span class="keep-slash">5/2</span></p>');
  assert.match(html, /<lm-n>2<\/lm-n><lm-s>\/<\/lm-s><lm-d>5<\/lm-d>/);
  assert.match(html, /ngày 22\/12 <span class="keep-slash">5\/2<\/span>/);
  assert.strictEqual(stackWords(html), html);             // a second pass changes nothing
});

test('a formula holding \\$ is still one formula', () => {
  const html = render('Vé giá $\\$12{,}5$ một chiếc, bán được $\\dfrac{2}{5}$ số vé.', { marked, katex, lang: 'vi', warn() {} }).html;
  const seen = html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
  assert.ok(!/\\\$|\\dfrac/.test(seen), seen);
});
