/* Tests for the Variation Table & Sign Chart Maker (assets/tools/variation-table.js). Run: node --test tools/test/*.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const V = require('../../assets/tools/variation-table.js');
const est = (tex) => ({ w: V.plain(tex).length * 9 + 4, h: tex.indexOf('frac') >= 0 ? 34 : 18 });

test('templates are complete tables', () => {
  for (const [k, t] of Object.entries(V.templates)) {
    const c = V.clean(t);
    assert.deepEqual(c, V.clean(c), k);
    c.rows.forEach((r) => { assert.equal(r.nodes.length, c.xs.length, k); if (r.t === 'sign') assert.equal(r.cells.length, c.xs.length - 1, k); });
  }
});

test('clean keeps sizes in step and refuses odd values', () => {
  const c = V.clean({ xs: ['a'], rows: [{ t: 'sign', nodes: ['7', '0', 'x'], cells: ['*', '-'] }, { t: 'var', nodes: [{ v: '1', p: 'z' }] }, { t: 'sign' }, {}, {}, {}, {}, {}, {}] });
  assert.equal(c.xs.length, 2); assert.equal(c.rows.length, 8);
  assert.deepEqual(c.rows[0].nodes, ['', '0']); assert.deepEqual(c.rows[0].cells, ['']);
  assert.deepEqual(c.rows[1].nodes, [{ v: '1', p: 'm' }, { v: '', p: 'm' }]);
  assert.equal(V.clean({ xs: new Array(20).fill('1') }).xs.length, 12);
});

test('adding and removing x marks keeps every row the right length', () => {
  let m = V.clean(V.templates.cubic);
  m = V.addCol(m, 1);
  assert.equal(m.xs.length, 5); assert.equal(m.xs[2], ''); m.rows.forEach((r) => assert.equal(r.nodes.length, 5)); assert.equal(m.rows[0].cells.length, 4);
  assert.deepEqual(m.rows[0].cells, ['+', '-', '-', '+']);   // the new interval copies its neighbour's sign
  m = V.delCol(m, 2); assert.deepEqual(m, V.clean(V.templates.cubic));
  assert.equal(V.delCol(V.clean({ xs: ['a', 'b'] }), 0).xs.length, 2);
});

test('arrows follow the values: up, down or flat', () => {
  const c = V.clean(V.templates.cubic), r = c.rows[1];
  assert.deepEqual([0, 1, 2].map((i) => V.arrowDir(r, i)), ['up', 'down', 'up']);
  const h = V.clean(V.templates.homographic).rows[1];
  assert.deepEqual([0, 1].map((i) => V.arrowDir(h, i)), ['down', 'down']);
  assert.equal(V.arrowDir({ nodes: [{ v: '1', p: 't' }, { v: '1', p: 't' }] }, 0), 'flat');
});

test('layout: columns left to right, one arrow per interval, double bars at undefined points', () => {
  const cub = V.layout(V.templates.cubic, est);
  for (let i = 1; i < cub.X.length; i++) assert.ok(cub.X[i] - cub.X[i - 1] >= 76);
  const arrows = cub.items.filter((i) => i.t === 'a');
  assert.equal(arrows.length, 3);
  assert.ok(arrows[0].y2 < arrows[0].y1 && arrows[1].y2 > arrows[1].y1 && arrows[2].y2 < arrows[2].y1);
  arrows.forEach((a) => assert.ok(a.x2 > a.x1 + 8));
  const texts = cub.items.filter((i) => i.t === 't').map((i) => i.tex);
  ['x', "y'", 'y', '-\\infty', '+\\infty', '0', '+', '-', '3', '-1'].forEach((t) => assert.ok(texts.includes(t), t));
  assert.ok(cub.items.every((i) => (i.t !== 'l' && i.t !== 'a') || (i.x1 >= 0 && i.x2 <= cub.w && i.y1 >= 0 && i.y2 <= cub.h)));
  const hom = V.layout(V.templates.homographic, est);
  const bars = hom.items.filter((i) => i.t === 'l' && i.x1 === i.x2 && Math.abs(i.x1 - hom.X[1]) < 3);
  assert.equal(bars.length, 4);   // ‖ in the sign row and in the variation row
  assert.equal(hom.items.filter((i) => i.t === 'a').length, 2);
  const quo = V.layout(V.templates.quotient, est);
  assert.equal(quo.items.filter((i) => i.t === 'a').length, 0); assert.equal(quo.items.filter((i) => i.tex === '0').length, 3);
});

test('a plain-text stand-in while formulas load', () => {
  assert.equal(V.plain('-\\infty'), '−∞'); assert.equal(V.plain('\\dfrac{1}{2}'), '1/2'); assert.equal(V.plain('\\sqrt{3}'), '√3'); assert.equal(V.plain("y'"), "y'");
});
