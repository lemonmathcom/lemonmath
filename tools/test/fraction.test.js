/* Tests for the Fraction Calculator (assets/tools/fraction-calculator.js). Run: node --test tools/test/ */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../../assets/tools/fraction-calculator.js');
const fr = (r) => String(r.n) + '/' + String(r.d);

test('reads fractions, mixed numbers, whole numbers and decimals', () => {
  const p = (s) => { const v = F.parse(s); return String(v.n) + '/' + String(v.d) + ':' + v.kind; };
  assert.equal(p('3/4'), '3/4:frac'); assert.equal(p(' -3 / 4 '), '-3/4:frac'); assert.equal(p('3/-4'), '-3/4:frac');
  assert.equal(p('2 1/3'), '7/3:mixed'); assert.equal(p('−2 1/3'), '-7/3:mixed'); assert.equal(p('5'), '5/1:int');
  assert.equal(p('0,75'), '75/100:dec'); assert.equal(p('1.5'), '15/10:dec'); assert.equal(p('0,(3)'), '3/9:rep'); assert.equal(p('0,8(3)'), '75/90:rep'); assert.equal(p('1,(3)'), '12/9:rep');
  for (const [s, code] of [['', 'empty'], ['1/0', 'zero'], ['1/2/3', 'syntax'], ['abc', 'syntax'], ['2^3', 'syntax'], ['1'.repeat(41), 'long']]) assert.throws(() => F.parse(s), (e) => e.code === code, s);
});

test('HCF, LCM and prime factors', () => {
  assert.equal(F.gcd(84n, 60n), 12n); assert.equal(F.gcd(-45n, 75n), 15n); assert.equal(F.lcm(4n, 6n), 12n);
  assert.deepEqual(F.factor(360n), [[2, 3], [3, 2], [5, 1]]); assert.deepEqual(F.factor(97n), [[97, 1]]); assert.equal(F.factor(1n), null);
});

test('the four operations give exact, simplified answers', () => {
  const c = (a, op, b) => fr(F.calc(a, op, b, 'vi').result);
  assert.equal(c('1/2', '+', '1/3'), '5/6'); assert.equal(c('3/4', '-', '5/6'), '-1/12'); assert.equal(c('2 1/3', '*', '3/7'), '1/1');
  assert.equal(c('5/8', '/', '-15/16'), '-2/3'); assert.equal(c('0,5', '+', '2/3'), '7/6'); assert.equal(c('-1/4', '-', '-1/4'), '0/1');
  assert.equal(c('123456789/987654321', '*', '987654321/123456789'), '1/1');
  const big = F.calc('999999999999999/2', '*', '999999999999999/3', 'en').result;   // past 2^53: BigInt keeps it exact
  assert.equal(String(big.n), (999999999999999n * 999999999999999n / 3n).toString()); assert.equal(big.d, 2n);
  const z = F.calc('1/2', '/', '0/5', 'vi'); assert.equal(z.error, 'divzero');
});

test('the steps follow the textbook: common denominator, then add, then simplify', () => {
  const r = F.calc('5/6', '+', '1/4', 'vi'), all = JSON.stringify(r.steps);
  assert.match(r.steps[0].p, /BCNN\(\$6\$, \$4\$\) \$= 12\$/);
  assert.ok(all.includes('\\\\dfrac{5 \\\\times 2}{6 \\\\times 2} = \\\\dfrac{10}{12}'));
  assert.ok(all.includes('\\\\dfrac{10 + 3}{12} = \\\\dfrac{13}{12}'));
  assert.ok(all.includes('1\\\\dfrac{1}{12}'));   // as a mixed number
  const m = F.calc('2/9', '*', '3/4', 'en'); assert.equal(fr(m.result), '1/6'); assert.ok(JSON.stringify(m.steps).includes('hcf'));
});

test('simplify, common denominator, compare', () => {
  assert.equal(fr(F.simplify('84/60', 'vi').result), '7/5'); assert.equal(fr(F.simplify('-45/75', 'en').result), '-3/5');
  assert.equal(F.simplify('7/9', 'vi').steps[0].p, 'Phân số $\\dfrac{7}{9}$ đã tối giản.');
  const c = F.common(['1/4', '5/6', '7/9'], 'vi'); assert.equal(c.M, 36n); assert.deepEqual(c.list.map(fr), ['9/36', '30/36', '28/36']);
  assert.throws(() => F.common(['1/2', '', ''], 'vi'), (e) => e.code === 'two');
  assert.equal(F.compare('3/4', '5/7', 'vi').sign, '>'); assert.equal(F.compare('-2/3', '-3/5', 'vi').sign, '<'); assert.equal(F.compare('2/4', '0,5', 'vi').sign, '=');
});

test('mixed numbers both ways', () => {
  assert.equal(F.mixed('17/5', 'vi').tex, '3\\dfrac{2}{5}'); assert.equal(F.mixed('-22/6', 'vi').tex, '-3\\dfrac{2}{3}');
  assert.equal(fr(F.mixed('3 2/5', 'vi').result), '17/5'); assert.equal(F.mixed('45/9', 'vi').tex, '5'); assert.ok(F.mixed('2/7', 'en').none);
});

test('decimals: terminating, recurring, and back again', () => {
  assert.equal(F.expand(3n, 8n).text, '0.375'); assert.equal(F.expand(5n, 6n).text, '0.8(3)'); assert.equal(F.expand(-2n, 7n).text, '-0.(285714)');
  assert.equal(F.expand(1n, 97n).rep.length, 96 > 60 ? 0 : 96); assert.ok(F.expand(1n, 97n).cut);
  assert.equal(F.decimal('3/8', 'vi').tex, '0{,}375'); assert.equal(F.decimal('5/6', 'en').tex, '0.8(3)');
  assert.equal(fr(F.decimal('0,375', 'vi').result), '3/8'); assert.equal(fr(F.decimal('0,8(3)', 'vi').result), '5/6'); assert.equal(fr(F.decimal('-1,(6)', 'vi').result), '-5/3');
  assert.ok(JSON.stringify(F.decimal('0,8(3)', 'vi').steps).includes('\\\\dfrac{83 - 8}{90}'));
});

test('try it first: a typed answer is right, unsimplified, a decimal, wrong or unreadable', () => {
  const r = { n: 5n, d: 6n };
  assert.equal(F.check('5/6', r), 'right');
  assert.equal(F.check('10/12', r), 'unsimplified');
  assert.equal(F.check('-5/-6', r), 'unsimplified');
  assert.equal(F.check('0,8(3)', r), 'decimal');
  assert.equal(F.check('1/6', r), 'wrong');
  assert.equal(F.check('năm phần sáu', r), 'bad');
  assert.equal(F.check('1 2/3', { n: 5n, d: 3n }), 'right');
  assert.equal(F.check('1 4/6', { n: 5n, d: 3n }), 'unsimplified');
  assert.equal(F.check('2', { n: 2n, d: 1n }), 'right');
});
