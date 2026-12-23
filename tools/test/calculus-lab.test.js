'use strict';
/* node --test tools/test/calculus-lab.test.js */
const test = require('node:test'), assert = require('node:assert');
const M = require('../../assets/tools/calculus-lab.js');
const near = (a, b, e) => assert.ok(Math.abs(a - b) <= e, a + ' vs ' + b);

test('exact integrals agree with a very fine midpoint sum', () => {
  M.SUMS.forEach((S) => near(M.sum(S.f, M.nodes(S.a, S.b, 20000), 'mid'), S.exact, 1e-5));
});
test('the stated over/underestimates are true, with equal and unequal subintervals', () => {
  M.SUMS.forEach((S) => ['left', 'right', 'mid', 'trap'].forEach((k) => [1, 2, 3, 4, 7, 15, 40].forEach((n) => [false, true].forEach((u) => {
    const b = M.bias(S, k), xs = M.nodes(S.a, S.b, n, u);
    xs.forEach((x, i) => { if (i) assert.ok(x > xs[i - 1], 'nodes increase'); });
    if (b) assert.ok((M.sum(S.f, xs, k) - S.exact) * b > 0, S.tex + ' ' + k + ' n=' + n);
  }))));
});
test('f′ and f″ are the derivatives of f, and the axes hold every value', () => {
  M.CURVES.forEach((C) => {
    for (let i = 0; i <= 40; i++) {
      const t = C.a + (C.b - C.a) * i / 40, h = 1e-5;
      near((C.f[0](t + h) - C.f[0](t - h)) / (2 * h), C.f[1](t), 1e-6);
      near((C.f[1](t + h) - C.f[1](t - h)) / (2 * h), C.f[2](t), 1e-6);
      C.f.forEach((f, k) => assert.ok(f(t) >= C.y[k][0] && f(t) <= C.y[k][1], C.tex + ' graph ' + k + ' at ' + t));
    }
  });
  const S = M.CURVES[0]; // v = (t-1)(t-3), a = 2t-4
  assert.strictEqual(M.state(S, 1.5).speed, 1); assert.strictEqual(M.state(S, 2.5).speed, -1); assert.strictEqual(M.state(S, 3.5).speed, 1); assert.strictEqual(M.state(S, 1).dir, 0);
});
test('RK4 follows known solutions; Euler matches hand work', () => {
  const [xy, half, , gauss] = M.FIELDS, end = (r) => r[r.length - 1][1];
  near(end(M.solve(xy.F, -1, 1, 2, 400)), 2 - 1 + 3 * Math.exp(-3), 1e-8); // y = x - 1 + Ce^{-x}, C = 3e^{-1}
  near(end(M.solve(half.F, -2, 0, 3, 400)), 9 / 4 - 1, 1e-9);
  near(end(M.solve(gauss.F, -2, .5, 1, 400)), .5 * Math.exp(2 - .5), 1e-7);
  const e = M.euler((x, y) => 4 * x - 2 * y, 0, 1, .25, 2); // free-response exam BC, question 5
  assert.deepStrictEqual(e.map((p) => p.y), [1, .5, .5]);
});
test('Taylor: polynomials and a Lagrange bound the true error never exceeds', () => {
  assert.strictEqual(M.poly(M.SERIES[0], 3, 2), 2 - 8 / 6);
  near(M.poly(M.SERIES[2], 15, 1), Math.E, 1e-12);
  M.SERIES.forEach((S) => { for (let n = 0; n <= 15; n++) for (let i = 0; i <= 80; i++) {
    const x = S.x[0] + (S.x[1] - S.x[0]) * i / 80, B = M.bound(S, n, x);
    if (B == null) { assert.ok(Math.abs(x) >= 1); continue; }
    assert.ok(Math.abs(S.f(x) - M.poly(S, n, x)) <= B * (1 + 1e-9) + 1e-9, S.id + ' n=' + n + ' x=' + x);
  } });
});
