/* Tests for the Whiteboard (assets/tools/whiteboard.js, the plain part). Run: node --test tools/test/*.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const WB = require('../../assets/tools/whiteboard.js');
const LMX = require('../../assets/tools/expr.js');

/** the corner points of path data made of M, L, C and Z */
function points(d) {
  const nums = d.replace(/[MLCZ]/g, ' ').trim().split(/\s+/).filter(Boolean).map(Number);
  const out = [];
  for (let i = 0; i < nums.length; i += 2) out.push([nums[i], nums[i + 1]]);
  return out;
}
/** path data -> Fabric-style commands, as Fabric stores them */
function cmds(d) {
  const out = [], re = /([MLQCZ])([^MLQCZ]*)/g;
  let m;
  while ((m = re.exec(d))) out.push([m[1]].concat(m[2].trim() ? m[2].trim().split(/\s+/).map(Number) : []));
  return out;
}

test('line, arrow and the 45° snap', () => {
  const l = WB.shapePath('line', { x: 0, y: 0 }, { x: 100, y: 3 }, {});
  assert.equal(l.d, 'M 0 0 L 100 3'); assert.equal(l.closed, false);
  const s = WB.shapePath('line', { x: 0, y: 0 }, { x: 100, y: 8 }, { shift: true });
  assert.deepEqual(points(s.d)[1].map(Math.round), [100, 0]);   // snapped level
  const s45 = points(WB.shapePath('line', { x: 0, y: 0 }, { x: 60, y: 50 }, { shift: true }).d)[1];
  assert.ok(Math.abs(s45[0] - s45[1]) < 0.02, 'snapped to 45°');
  const a = WB.shapePath('arrow', { x: 0, y: 0 }, { x: 100, y: 0 }, { head: 10 });
  const p = points(a.d);
  assert.equal(p.length, 5);   // shaft + two head strokes meeting at the tip
  assert.deepEqual(p[3], [100, 0]);
  assert.ok(p[2][0] < 100 && p[4][0] < 100 && p[2][1] * p[4][1] < 0, 'the head points back from the tip, one stroke on each side');
  assert.equal(WB.shapePath('arrow', { x: 5, y: 5 }, { x: 5, y: 5 }, {}).size, 0);
});

test('rectangles, squares, circles and drawing from the centre', () => {
  const r = WB.shapePath('rect', { x: 50, y: 40 }, { x: 10, y: 0 }, {});   // dragged up and left
  assert.deepEqual(points(r.d), [[10, 0], [50, 0], [50, 40], [10, 40]]);
  assert.equal(r.closed, true);
  const sq = points(WB.shapePath('rect', { x: 0, y: 0 }, { x: 30, y: 80 }, { shift: true }).d);
  assert.deepEqual(sq[2], [80, 80]);
  const c = points(WB.shapePath('ellipse', { x: 0, y: 0 }, { x: 40, y: 20 }, {}).d);
  const xs = c.map((q) => q[0]), ys = c.map((q) => q[1]);
  assert.equal(Math.min(...xs), 0); assert.equal(Math.max(...xs), 40); assert.equal(Math.min(...ys), 0); assert.equal(Math.max(...ys), 20);
  const cc = points(WB.shapePath('ellipse', { x: 100, y: 100 }, { x: 130, y: 110 }, { center: true, shift: true }).d);
  assert.equal(Math.min(...cc.map((q) => q[0])), 70); assert.equal(Math.max(...cc.map((q) => q[1])), 130);   // a circle of radius 30 around (100, 100)
});

test('triangles: isosceles, equilateral with Shift, right angle', () => {
  const t = points(WB.shapePath('tri', { x: 0, y: 0 }, { x: 60, y: 40 }, {}).d);
  assert.deepEqual(t, [[30, 0], [60, 40], [0, 40]]);
  const up = points(WB.shapePath('tri', { x: 0, y: 40 }, { x: 60, y: 0 }, {}).d);
  assert.deepEqual(up[0], [30, 40]);   // dragged upwards: apex where the drag started
  const eq = points(WB.shapePath('tri', { x: 0, y: 0 }, { x: 100, y: 10 }, { shift: true }).d);
  const side = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  assert.ok(Math.abs(side(eq[0], eq[1]) - side(eq[1], eq[2])) < 0.05 && Math.abs(side(eq[1], eq[2]) - side(eq[2], eq[0])) < 0.05, 'equilateral');
  const rt = points(WB.shapePath('rtri', { x: 0, y: 0 }, { x: 30, y: 40 }, {}).d);
  const [A, B, C] = rt, dot = (B[0] - A[0]) * (C[0] - B[0]) + (B[1] - A[1]) * (C[1] - B[1]);
  assert.equal(dot, 0);   // right angle at B (bottom left)
});

test('pen outline -> closed path of quadratic curves', () => {
  assert.equal(WB.strokeD([]), '');
  const ring = [];
  for (let k = 0; k < 24; k++) ring.push([50 + 10 * Math.cos(k / 24 * 2 * Math.PI), 50 + 10 * Math.sin(k / 24 * 2 * Math.PI)]);
  const d = WB.strokeD(ring);
  assert.match(d, /^M [\d.]+ [\d.]+ Q/); assert.match(d, /Z$/);
  assert.equal((d.match(/Q/g) || []).length, 24);
  const polys = WB.flatten(cmds(d));
  assert.equal(polys.length, 1); assert.equal(polys[0].closed, true);
  assert.ok(WB.hit(polys, 50, 50, 0, true), 'the inside of a filled stroke counts');
  assert.ok(!WB.hit(polys, 50, 50, 0, false), 'not when only the outline counts');
  assert.ok(!WB.hit(polys, 75, 50, 5, true) && WB.hit(polys, 63, 50, 5, true));
});

test('eraser hit test on lines, curves and filled shapes', () => {
  const line = WB.flatten(cmds('M 0 0 L 100 0'));
  assert.ok(WB.hit(line, 50, 4, 5, false)); assert.ok(!WB.hit(line, 50, 6, 5, false)); assert.ok(!WB.hit(line, 106, 0, 5, false));
  const curve = WB.flatten(cmds('M 0 0 C 0 100 100 100 100 0'));
  assert.equal(curve[0].length, 11);
  assert.ok(WB.hit(curve, 50, 75, 1, false), 'the middle of the curve is at (50, 75)');
  assert.ok(!WB.hit(curve, 50, 40, 5, false), 'the space under an open curve is not part of it');
  const sq = WB.flatten(cmds('M 0 0 L 40 0 L 40 40 L 0 40 Z'));
  assert.ok(!WB.hit(sq, 20, 20, 3, false) && WB.hit(sq, 20, 20, 3, true));
  assert.equal(WB.winding(sq[0], 20, 20) !== 0, true); assert.equal(WB.winding(sq[0], 60, 20), 0);
  assert.ok(Math.abs(WB.segDist(5, 5, 0, 0, 10, 0) - 5) < 1e-12);
});

test('background lines follow the board and thin out when zoomed far out', () => {
  const v = { x: -10, y: -10, w: 420, h: 220 };
  const sq = WB.grid('square', v, 1);
  assert.ok(sq.major.some((s) => s[0] === 0 && s[2] === 0), 'a thick line through 0');
  assert.ok(sq.major.some((s) => s[0] === 200), 'every fifth square is thick');
  assert.ok(sq.minor.some((s) => s[0] === 40) && sq.minor.every((s) => (s[0] === s[2] ? s[0] % 200 !== 0 : s[1] % 200 !== 0)));
  const far = WB.grid('square', { x: 0, y: 0, w: 16000, h: 9000 }, 0.1);
  assert.ok(far.minor.length + far.major.length < 2000 && far.minor.length > 0 && far.major.length > 0, 'still a readable grid at 10 %');
  assert.ok(far.minor.every((s) => (s[0] === s[2] ? s[0] : s[1]) % 200 === 0), 'far out, the small squares are the big ones of 100 %');
  const dots = WB.grid('dots', v, 1);
  assert.ok(dots.dots.length > 0 && dots.dots.every((q) => q[0] % 40 === 0 && q[1] % 40 === 0));
  assert.ok(WB.grid('dots', { x: 0, y: 0, w: 1e5, h: 1e5 }, 0.01).dots.length <= 20000);
  const oli = WB.grid('oli', { x: 0, y: 0, w: 80, h: 80 }, 1);
  assert.deepEqual(oli.minor.map((s) => s[1]), [10, 20, 30, 50, 60, 70]);   // 3 light lines inside each square
  assert.equal(oli.major.filter((s) => s[1] === s[3]).length, 3);
  assert.deepEqual(WB.grid('none', v, 1), { minor: [], major: [], dots: [] });
  assert.equal(WB.grid('lines', v, 1).major.every((s) => s[1] === s[3]), true);
});

test('fit: everything on screen, not blown up', () => {
  const v = WB.fit({ left: 100, top: 50, width: 400, height: 200 }, 1000, 600, 30, 0.1, 2);
  assert.equal(v[0], 2);   // capped at 200 %
  assert.equal(v[4] + (100 + 200) * v[0], 500); assert.equal(v[5] + (50 + 100) * v[0], 300);   // centred
  assert.ok(WB.fit({ left: 0, top: 0, width: 20000, height: 100 }, 1000, 600, 30, 0.1, 2)[0] === 0.1);
});

test('coordinate grid: options, ticks, labels, graphs clipped to the box', () => {
  assert.equal(WB.axesOpts({ xmin: 3, xmax: 1 }), null);
  assert.equal(WB.axesOpts({ xmin: -30, xmax: 30 }), null);
  const r = WB.axesOpts({ xmin: '−3', xmax: '3', ymin: '-2', ymax: '4,4', unit: 36, fns: ['x^2', ' ', 'a', 'b', 'c'] });
  assert.deepEqual([r.xmin, r.xmax, r.ymin, r.ymax], [-3, 3, -2, 4]);
  assert.deepEqual(r.fns, ['x^2', 'a', 'b']);
  const f = LMX.compile('x^2 - 1'), s = LMX.sample((x) => f({ x }), r.xmin, r.xmax, r.ymin, r.ymax, 300);
  const m = WB.axesModel(r, [s], (v) => LMX.fmt(v, 'vi'));
  assert.equal(m.grid.length, 7 + 7);
  assert.ok(m.labels.some((l) => l.t === 'O') && m.labels.some((l) => l.t === 'x') && m.labels.some((l) => l.t === 'y'));
  assert.ok(m.labels.some((l) => l.t === '−3'), 'Vietnamese minus sign on the labels');
  assert.equal(m.heads.length, 2);
  const pad = Math.round(36 * 0.9), top = pad, bottom = pad + 6 * 36;
  const pts = m.curves[0].flat();
  assert.ok(pts.length > 50 && pts.every((q) => q[1] >= top - 1e-6 && q[1] <= bottom + 1e-6), 'the parabola is cut at the top of the box');
  assert.equal(m.curves[0].length, 1, 'enters the box once and leaves once: one piece');
  const inv = LMX.compile('1/x'), s2 = LMX.sample((x) => inv({ x }), -3, 3, -2, 4, 300);
  const m2 = WB.axesModel(r, [s2]);
  assert.ok(m2.curves[0].length >= 2 && m2.curves[0].every((pl) => pl.every((q) => q[0] !== pad + 3 * 36 || Math.abs(q[1]) < 1e9)), 'no line through the asymptote');
  const off = WB.axesModel(WB.axesOpts({ xmin: 2, xmax: 6, ymin: 1, ymax: 5 }), []);
  assert.ok(!off.labels.some((l) => l.t === 'O'), 'no origin label when 0 is not in view');
  assert.equal(WB.tickStep(48), 1); assert.equal(WB.tickStep(20), 2); assert.equal(WB.tickStep(10), 5);
});

test('opening a file: only Lemonmath boards, no outside links', () => {
  assert.equal(WB.cleanBoard(null), null);
  assert.equal(WB.cleanBoard({ pages: [{}] }), null);
  const b = WB.cleanBoard({
    app: 'lemonmath-whiteboard', theme: 'chalk', grid: 'oli', cur: 9,
    imgs: { a1: 'data:image/png;base64,AAAA', bad: 'https://example.com/x.png', 'x y': 'data:image/png;base64,AA' },
    pages: [
      { vpt: [2, 0, 0, 2, 10, 10], objects: [
        { type: 'Path', path: [['M', 0, 0], ['L', 1, 1]], fill: { type: 'pattern', source: 'https://example.com/p.png' }, clipPath: { type: 'Rect' } },
        { type: 'Image', src: 'https://example.com/spy.png' },
        { type: 'Image', src: 'lmimg:a1' },
        { type: 'Rect', width: 3 },
        { type: 'IText', text: 'Xin chào', styles: { 0: { 0: { fill: { type: 'pattern' } } } }, path: [['M', 0, 0]] },
        { type: 'Group', objects: [{ type: 'Path', path: [] }, { type: 'Image', src: 'http://x/y.png' }] }
      ] },
      { vpt: [1, 0.5, 0, 1, 0, 0], objects: 'nope' }
    ]
  });
  assert.equal(b.theme, 'chalk'); assert.equal(b.grid, 'oli'); assert.equal(b.cur, 1);
  assert.deepEqual(Object.keys(b.imgs), ['a1']);
  const o = b.pages[0].objects;
  assert.deepEqual(o.map((x) => x.type), ['Path', 'Image', 'IText', 'Group']);
  assert.equal(o[0].fill, undefined); assert.equal(o[0].clipPath, undefined);
  assert.equal(o[2].styles, undefined); assert.equal(o[2].path, undefined);
  assert.equal(o[3].objects.length, 1);
  assert.deepEqual(b.pages[0].vpt, [2, 0, 0, 2, 10, 10]); assert.deepEqual(b.pages[1].vpt, [1, 0, 0, 1, 0, 0]);
  assert.deepEqual(b.pages[1].objects, []);
});

test('pictures are kept once and found again', () => {
  const imgs = {}, objs = [{ type: 'Image', lmImg: 'p1', src: 'data:image/png;base64,QUJD' }, { type: 'Group', objects: [{ type: 'Image', lmImg: 'p2', src: 'data:image/jpeg;base64,REVG' }] }];
  WB.refsOut(objs, imgs);
  assert.equal(objs[0].src, 'lmimg:p1'); assert.equal(objs[1].objects[0].src, 'lmimg:p2');
  assert.deepEqual(Object.keys(imgs).sort(), ['p1', 'p2']);
  assert.deepEqual(WB.usedImgs([{ objects: objs }]), { p1: 1, p2: 1 });
  const back = WB.refsIn(JSON.parse(JSON.stringify(objs)), { p1: imgs.p1 });
  assert.equal(back[0].src, 'data:image/png;base64,QUJD');
  assert.equal(back[1].objects.length, 0, 'a picture whose data is missing is left out');
});

test('file names, PDF page layout, picture size', () => {
  const day = new Date(2026, 11, 1);
  assert.equal(WB.fileName('vi', day), 'bang-viet-2026-12-01.json');
  assert.equal(WB.fileName('en', day, 'png', 2), 'whiteboard-2026-12-01-page-2.png');
  assert.equal(WB.fileName('vi', day, 'png', 3), 'bang-viet-2026-12-01-trang-3.png');
  const wide = WB.pdfLayout(1600, 900), tall = WB.pdfLayout(800, 1200);
  assert.equal(wide.orient, 'landscape'); assert.equal(tall.orient, 'portrait');
  for (const L of [wide, tall]) {
    assert.ok(L.x >= 10 - 1e-9 && L.x + L.w <= L.pw - 10 + 1e-9 && L.y >= 10 - 1e-9 && L.y + L.h <= L.ph - 10 + 1e-9, 'inside the margins');
    assert.ok(Math.abs(L.w / L.h - (L === wide ? 16 / 9 : 2 / 3)) < 0.01, 'not stretched');
  }
  assert.deepEqual(WB.imageSize(4400, 2200, 2200), { w: 2200, h: 1100, scaled: true });
  assert.deepEqual(WB.imageSize(800, 600, 2200), { w: 800, h: 600, scaled: false });
  assert.equal(WB.hexRgba('#FF8000', 0.5), 'rgba(255,128,0,0.5)');
  assert.equal(WB.PAL.L.length, WB.PAL.D.length);
});
