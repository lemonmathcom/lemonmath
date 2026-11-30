'use strict';
/* Tests for assets/tools/expr.js: reading maths, drawing graphs with gaps, checking answers. Run: node --test tools/test/expr.test.js */
const test = require('node:test');
const assert = require('node:assert/strict');
const X = require('../../assets/tools/expr.js');
const val = (s, scope, opt) => X.compile(s, opt)(scope || {});
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, msg + ': ' + a + ' ≠ ' + b);

test('reads what students type', () => {
  const x = 2;
  [['2x+1', 5], ['3(x+1)', 9], ['(x+1)(x-1)', 3], ['x^2', 4], ['x²', 4], ['x³ - x', 6], ['-x^2', -4], ['2^-1', 0.5], ['2^3^2', 512],
    ['√x', Math.SQRT2], ['√(x+7)', 3], ['|x - 5|', 3], ['|x||x|', 4], ['sin x', Math.sin(2)], ['sin 2x', Math.sin(4)], ['sin^2 x', Math.sin(2) ** 2],
    ['e^x', Math.exp(2)], ['πx', 2 * Math.PI], ['x sin x', 2 * Math.sin(2)], ['2 × 3 ÷ 4', 1.5], ['x − 1', 1], ['1/x', 0.5], ['10/2/5', 1],
    ['root(3, -8)', -2], ['log(2, 8)', 3], ['log(100)', 2], ['ln(e)', 1], ['(-8)^(1/3)', -2], ['cbrt(27)', 3], ['abs(-3)', 3], ['arcsin(1)', Math.PI / 2]
  ].forEach(([s, v]) => near(val(s, { x }), v, s));
  assert.deepEqual(X.compile('a*x^2 + b*x + c').vars, ['a', 'b', 'c', 'x']);
  assert.deepEqual(X.compile('2pi + e').vars, [], 'pi and e are numbers, not letters');
});

test('decimal comma only when asked, and never inside two-number functions written with ";"', () => {
  near(val('0,5', {}, { decimalComma: true }), 0.5, '0,5');
  near(val('2,5x', { x: 2 }, { decimalComma: true }), 5, '2,5x');
  near(val('root(3; 8)', {}, { decimalComma: true }), 2, 'root(3; 8)');
  near(val('root(3, 8)', {}, { decimalComma: true }), 2, 'root(3, 8) with a space');
  assert.throws(() => X.compile('0,5'), /unexpected/, 'English pages: a comma is not a decimal point');
});

test('refuses what it cannot read instead of guessing', () => {
  ['', '2 3', 'x +', '(x+1', 'sin', 'x @ 2', 'root(8)', 'a'.repeat(500)].forEach((s) => assert.throws(() => X.compile(s), undefined, JSON.stringify(s)));
  assert.equal(X.tryCompile('x +'), null);
});

test('undefined values are NaN, never Infinity', () => {
  assert.ok(Number.isNaN(val('1/x', { x: 0 })));
  assert.ok(Number.isNaN(val('sqrt(x)', { x: -1 })));
  assert.ok(Number.isNaN(val('ln(x)', { x: 0 })));
  assert.ok(Number.isNaN(val('x', {})), 'a missing letter');
});

const segments = (r) => { const out = []; let cur = []; r.xs.forEach((x, i) => { if (Number.isNaN(r.ys[i])) { if (cur.length) out.push(cur); cur = []; } else cur.push([x, r.ys[i]]); }); if (cur.length) out.push(cur); return out; };

test('graphs: no line through the asymptote of 1/x or tan x', () => {
  const f1 = (x) => X.compile('1/x')({ x });
  const s1 = segments(X.sample(f1, -5, 5, -5, 5));
  assert.equal(s1.length, 2, '1/x has two branches');
  assert.ok(s1[0].every(([x]) => x < 0) && s1[1].every(([x]) => x > 0));
  const tan = (x) => Math.tan(x);
  const s2 = segments(X.sample(tan, -5, 5, -4, 4, 800));
  assert.equal(s2.length, 5, 'tan x on [-5, 5] has 5 pieces (poles at ±π/2 and ±3π/2)');
  s2.forEach((seg) => { for (let i = 1; i < seg.length; i++) assert.ok(!(seg[i - 1][0] < Math.PI / 2 && seg[i][0] > Math.PI / 2) && !(seg[i - 1][0] < -Math.PI / 2 && seg[i][0] > -Math.PI / 2)); });
});

test('graphs: a steep but continuous curve is not broken', () => {
  const s = segments(X.sample((x) => x ** 3, -5, 5, -2, 2));
  assert.equal(s.length, 1);
});

test('graphs: √x starts exactly where it is defined', () => {
  const r = X.sample((x) => Math.sqrt(x) || (x === 0 ? 0 : NaN), -3, 3, -1, 3, 300);
  const s = segments(r);
  assert.equal(s.length, 1);
  assert.ok(Math.abs(s[0][0][0]) < 1e-6, 'first point at x = 0, got ' + s[0][0][0]);
  const g = (x) => X.compile('sqrt(4 - x^2)')({ x });
  const sg = segments(X.sample(g, -3, 3, -1, 3, 300));
  assert.ok(Math.abs(sg[0][0][0] + 2) < 1e-6 && Math.abs(sg[0][sg[0].length - 1][0] - 2) < 1e-6, 'semicircle from -2 to 2');
});

test('answers: the same value in another form counts as correct', () => {
  const ok = (a, b, o) => assert.equal(X.equivalent(a, b, o).ok, true, a + ' = ' + b);
  const no = (a, b, o) => assert.equal(X.equivalent(a, b, o).ok, false, a + ' ≠ ' + b);
  ok('1 + x', 'x + 1'); ok('(2x+2)/2', 'x + 1'); ok('(x^2-1)/(x-1)', 'x + 1'); ok('x(x+1)', 'x^2 + x'); ok('2(a+b)', '2a + 2b');
  ok('1/2', '0,5', { decimalComma: true }); ok('0,5', '1/2', { decimalComma: true }); ok('0.5', '1/2'); ok('√8', '2√2'); ok('sin^2 x + cos^2 x', '1');
  ok('3.14', 'pi', { tol: 0.01 }); no('3.1', 'pi', { tol: 0.01 });
  no('x + 2', 'x + 1'); no('x^2', '2x'); no('2y', '2x'); no('x', 'x + y');
  assert.equal(X.equivalent('x +', 'x + 1').reason, 'syntax');
  assert.equal(X.equivalent('  ', 'x + 1').reason, 'empty');
  assert.throws(() => X.equivalent('1', 'x +'), /cannot be read/, 'a broken key is a content error');
});

test('LaTeX from MathLive', () => {
  const L = (t, o) => X.fromLatex(t, o);
  const same = (t, key, o) => assert.equal(X.equivalent(L(t, o), key, o).ok, true, t);
  same('\\frac{2x+2}{2}', 'x+1'); same('\\dfrac{1}{2}', '0.5'); same('\\sqrt{x}\\cdot\\sqrt{x}', 'x'); same('\\sqrt[3]{27}', '3');
  same('\\left|x\\right|', 'abs(x)'); same('x^{2}+2x+1', '(x+1)^2'); same('\\sin\\left(x\\right)^2+\\cos^2x', '1'); same('2\\pi', '2pi');
  same('0{,}5', '1/2', { decimalComma: true }); same('\\log_{2}8', '3'); same('e^{x}', 'exp(x)'); same('3\\times4', '12');
  assert.throws(() => L('x\\le 2'));
});

test('numbers written for each language', () => {
  assert.equal(X.fmt(2.5, 'vi'), '2,5');
  assert.equal(X.fmt(2.5, 'en'), '2.5');
  assert.equal(X.fmt(-0.00001, 'vi', 3), '0');
  assert.equal(X.fmt(-1.25, 'vi'), '−1,25');
  assert.equal(X.fmt(NaN, 'en'), '—');
});

test('roots and intersections', () => {
  const R = (src, a, b) => X.roots((x) => X.compile(src)({ x }), a, b).map((v) => Math.round(v * 1e6) / 1e6);
  assert.deepEqual(R('x^2 - 4x + 3', -5, 5), [1, 3]);
  assert.deepEqual(R('x^2', -5, 5), [0], 'a touching zero');
  assert.deepEqual(R('(x-1)^2(x+2)', -5, 5), [-2, 1]);
  assert.deepEqual(R('1/x', -5, 5), [], 'a pole is not a root');
  assert.deepEqual(R('tan x', -2, 2), [0]);
  assert.deepEqual(R('x^2 + 1', -5, 5), []);
  assert.deepEqual(R('sqrt(x) - 1', -5, 5), [1]);
  const meet = X.roots((x) => (x * x) - (x + 2), -5, 5).map((v) => Math.round(v * 1e6) / 1e6);
  assert.deepEqual(meet, [-1, 2], 'y = x² meets y = x + 2 at x = -1 and x = 2');
});

test('size tells a simplified answer from an unsimplified one', () => {
  assert.equal(X.size('x+1'), 3);
  assert.ok(X.size('(x^2-1)/(x-1)') > X.size('x+1') + 2);
  assert.ok(Math.abs(X.size('(x-2)/2') - X.size('x/2 - 1')) <= 2, 'two simplified forms are about as long');
  assert.ok(X.size('-1/(x+2)') <= X.size('(2-x)/(x^2-4)') - 3);
});
