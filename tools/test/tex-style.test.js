'use strict';
// node --test tools/test/tex-style.test.js
// assets/tex-style.js: a/b printed as a stacked fraction, the range under max/min/lim (09/12/2026, chủ dự án yêu cầu).
const test = require('node:test');
const assert = require('node:assert');
const katex = require('katex');
const { lmTex, patch } = require('../../assets/tex-style.js');

const SAME = (t) => [t, t];
const CASES = [
  // the formulas from the photos the owner sent
  ['y=(2x-1)/(x-1)', 'y=\\dfrac{2x-1}{x-1}'],
  ['y=\\sqrt{9-x^2}/(x^2-3x-4)', 'y=\\dfrac{\\sqrt{9-x^2}}{x^2-3x-4}'],
  ['f(x)=(x+a)/(x+1)', 'f(x)=\\dfrac{x+a}{x+1}'],
  ['\\max_{[0;3]} f(x)=1/3', '\\max\\limits_{[0;3]} f(x)=\\dfrac{1}{3}'],
  ['\\min_{[0; 3]} y', '\\min\\limits_{[0; 3]} y'],
  ['\\lim_{x\\to0}\\sin x/x', '\\lim\\limits_{x\\to0}\\dfrac{\\sin x}{x}'],
  // what a slash takes on each side
  ['a\\sqrt3/x+a/y=1', '\\dfrac{a\\sqrt3}{x}+\\dfrac{a}{y}=1'],
  ['-b/(2a)', '-\\dfrac{b}{2a}'],
  ['(5-m)/(t-m)^2', '\\dfrac{5-m}{(t-m)^2}'],
  ['(x-a)^2/[x(x+a)^2]', '\\dfrac{(x-a)^2}{x(x+a)^2}'],
  ['MN/AB=1/2', '\\dfrac{MN}{AB}=\\dfrac{1}{2}'],
  ['f\'(x)/g\'(x)', '\\dfrac{f\'(x)}{g\'(x)}'],
  ['1/\\sin^2x', '\\dfrac{1}{\\sin^2x}'],
  ['S=1/2(a+b)h', 'S=\\dfrac{1}{2}(a+b)h'],
  ['\\int_0^1 x/2\\,dx', '\\int_0^1 \\dfrac{x}{2}\\,dx'],
  ['k=1/2\\cdot 3', 'k=\\dfrac{1}{2}\\cdot 3'],
  ['s = 48 / 6 = 8', 's = \\dfrac{48}{6} = 8'],
  ['0{,}5/2', '\\dfrac{0{,}5}{2}'],
  ['x/1\\,000', '\\dfrac{x}{1\\,000}'],
  // small fractions in exponents, indices and inside other fractions
  ['a^{2/3}', 'a^{\\frac{2}{3}}'],
  ['\\log_{1/2}x', '\\log_{\\frac{1}{2}}x'],
  ['\\dfrac{1}{\\sqrt{0.75(0.25)/240}}', '\\dfrac{1}{\\sqrt{\\frac{0.75(0.25)}{240}}}'],
  // brackets grow with the fraction they hold
  ['(\\pi/4;\\pi/2)', '\\left(\\dfrac{\\pi}{4};\\dfrac{\\pi}{2}\\right)'],
  ['\\ln(x/a)', '\\ln\\left(\\dfrac{x}{a}\\right)'],
  ['m\\in[-2/3;0)', 'm\\in\\left[-\\dfrac{2}{3};0\\right)'],
  ['\\big((1+9)/2;(4-6)/2\\big)', '\\left(\\dfrac{1+9}{2};\\dfrac{4-6}{2}\\right)'],
  ['1/(\\sqrt[3]3+1)', '\\dfrac{1}{\\sqrt[3]3+1}'],
  ['\\begin{cases}x=1/2\\\\y=3\\end{cases}', '\\begin{cases}x=\\dfrac{1}{2}\\\\y=3\\end{cases}'],
  // left as written
  SAME('AB//CD'),
  SAME('v=60\\text{ km/h}'),
  SAME('22m/s^2'),
  SAME('3~{ \\mathrm{ m } }/{ \\mathrm{ s } }'),
  SAME('180000/kg'),
  SAME('P(A/B)'),
  SAME('/2'),
  SAME('\\dfrac{1}{2}'),
  SAME('\\max\\limits_{x} f'),
  SAME('S_{\\max}'),
  SAME('50% /2'),
  SAME('{a/b')
];

test('a/b becomes a stacked fraction, max/min/lim take their range underneath', () => {
  for (const [input, want] of CASES) assert.strictEqual(lmTex(input), want, input);
});

test('every result is valid TeX for KaTeX and does not change a second time', () => {
  for (const [input] of CASES) {
    const once = lmTex(input);
    assert.strictEqual(lmTex(once), once, input);
    if (input === '{a/b' || input === '50% /2') continue; // not valid TeX to begin with
    assert.doesNotThrow(() => katex.renderToString(once, { throwOnError: true, strict: 'ignore' }), input);
  }
});

test('patch() sends every formula through lmTex', () => {
  const fake = { renderToString: (t) => t, render: (t) => t };
  patch(fake);
  assert.strictEqual(fake.renderToString('1/2'), '\\dfrac{1}{2}');
  assert.strictEqual(fake.render('1/2'), '\\dfrac{1}{2}');
  assert.strictEqual(patch(fake), fake);
  assert.strictEqual(fake.renderToString('1/2'), '\\dfrac{1}{2}', 'patched once only');
});

test('a rewrite KaTeX cannot draw falls back to the formula as written', () => {
  const calls = [];
  const fake = { renderToString(t, o) { calls.push(t); if (t.includes('dfrac') && o && o.throwOnError) throw new Error('parse'); return t; }, render() {} };
  patch(fake);
  assert.strictEqual(fake.renderToString('1/2', { throwOnError: false }), '1/2');
  assert.deepStrictEqual(calls, ['\\dfrac{1}{2}', '1/2']);
});
