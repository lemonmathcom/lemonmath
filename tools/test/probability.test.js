/* Tests for the Probability Simulator (assets/tools/probability-simulator.js). Run: node --test tools/test/*.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../../assets/tools/probability-simulator.js');
function seeded(seed) { let s = seed >>> 0; return (n) => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return Math.floor((s / 4294967296) * n); }; }
const items = [{ name: 'Đỏ', n: 5, color: '#f00' }, { name: 'Xanh', n: 3, color: '#00f' }, { name: 'Vàng', n: 2, color: '#ff0' }, { name: 'Tím', n: 0, color: '#a0f' }];

test('theoretical probabilities add up to 1', () => {
  for (const k of P.KINDS) {
    const o = P.outcomes(k, items, 'vi');
    assert.ok(o.length >= 2, k);
    assert.equal(o.reduce((s, x) => s + x.num / x.den, 0).toFixed(12), (1).toFixed(12), k);
  }
  const two = P.outcomes('dice2', null, 'en');
  assert.deepEqual(two.map((o) => o.num), [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]);
  assert.equal(P.outcomes('balls', items, 'vi').length, 3);   // a colour with 0 balls is left out
  assert.deepEqual(P.outcomes('coin', null, 'vi').map((o) => o.short), ['S', 'N']);
});

test('draws are spread like the probabilities', () => {
  for (const k of P.KINDS) {
    const st = P.fresh(k, items, 'en');
    P.run(st, 20000, seeded(7));
    assert.equal(st.n, 20000); assert.equal(st.counts.reduce((a, b) => a + b, 0), 20000); assert.equal(st.log.length, 20000);
    P.table(st).forEach((r) => assert.ok(Math.abs(r.rf - r.p) < 0.02, k + ' ' + r.label + ': ' + r.rf + ' vs ' + r.p));
  }
});

test('two dice record both faces and their sum', () => {
  const st = P.fresh('dice2', null, 'vi'); P.run(st, 30, seeded(3));
  st.last.forEach((t) => { assert.equal(t.faces[0] + t.faces[1], t.i + 2); assert.ok(t.faces.every((f) => f >= 1 && f <= 6)); });
  assert.ok(st.last.length <= 24);
});

test('never more than the maximum number of trials', () => {
  const st = P.fresh('coin', null, 'vi');
  assert.equal(P.run(st, P.MAX + 5, seeded(1)), P.MAX); assert.equal(P.run(st, 10, seeded(1)), 0); assert.equal(st.n, P.MAX);
  const none = P.fresh('balls', [{ name: 'x', n: 0 }], 'vi'); assert.equal(P.run(none, 10, seeded(1)), 0);
});

test('history follows the running relative frequency, on a log scale', () => {
  const st = P.fresh('coin', null, 'vi'); P.run(st, 10000, seeded(11));
  const h = P.history(st, 1, 300);
  assert.ok(h.length <= 340 && h.length > 100, String(h.length)); assert.equal(h[0][0], 1); assert.equal(h[h.length - 1][0], 10000);
  assert.equal(h[h.length - 1][1], st.counts[1] / 10000);
  for (let j = 1; j < h.length; j++) assert.ok(h[j][0] > h[j - 1][0]);
});

test('CSV: summary table then every trial', () => {
  const st = P.fresh('die', null, 'vi'); P.run(st, 50, seeded(5));
  const rows = P.csv(st, 'vi');
  assert.deepEqual(rows[0], ['Kết quả', 'Tần số', 'Tần số tương đối', 'Xác suất lí thuyết']);
  assert.equal(rows[1][3], '1/6'); assert.deepEqual(rows[7].slice(0, 2), ['Tổng', 50]);
  assert.equal(rows.length, 1 + 6 + 1 + 1 + 1 + 50);
  assert.ok(/^\d+(,\d+)?$/.test(String(rows[1][2])));
});
