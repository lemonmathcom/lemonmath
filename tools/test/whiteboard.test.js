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

/* ---------- dynamic geometry ---------- */
const C = WB.CELL;
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
function fig(...objs) { return objs.map((o, i) => Object.assign({ id: 'g' + (i + 1) }, o)); }

test('geometry: midpoint, segment, perpendicular and parallel follow their points', () => {
  const g = fig({ t: 'P', x: 0, y: 0, lb: 'A' }, { t: 'P', x: 4 * C, y: 0, lb: 'B' }, { t: 'S', a: 'g1', b: 'g2' }, { t: 'M', a: 'g1', b: 'g2', lb: 'M' },
    { t: 'P', x: C, y: 3 * C, lb: 'C' }, { t: 'PL', p: 'g5', l: 'g3' }, { t: 'PA', p: 'g5', l: 'g3' }, { t: 'I', a: 'g6', b: 'g3', k: 0, lb: 'H' });
  let V = WB.geoCompute(g);
  assert.deepEqual([V.g4.x, V.g4.y], [2 * C, 0]);
  assert.ok(near(V.g8.x, C) && near(V.g8.y, 0), 'H is the foot of the perpendicular from C');
  assert.ok(near((V.g7.y2 - V.g7.y1), 0), 'the parallel through C is level like AB');
  g[1].x = 6 * C; g[1].y = 6 * C;   // drag B
  V = WB.geoCompute(g);
  assert.deepEqual([V.g4.x, V.g4.y], [3 * C, 3 * C]);
  const hx = V.g8.x, hy = V.g8.y;
  assert.ok(near((hx - V.g5.x) * (V.g2.x - V.g1.x) + (hy - V.g5.y) * (V.g2.y - V.g1.y), 0, 1e-6), 'CH still perpendicular to AB after the drag');
  g[1].x = 0.5 * C; g[1].y = -4 * C;   // the foot of the perpendicular now falls outside segment AB
  V = WB.geoCompute(g);
  assert.equal(V.g8, undefined, 'an intersection outside a segment does not exist');
});

test('geometry: line-circle and circle-circle intersections keep their order', () => {
  const g = fig({ t: 'P', x: 0, y: 0 }, { t: 'P', x: 5 * C, y: 0 }, { t: 'C', c: 'g1', p: 'g2' }, { t: 'P', x: -8 * C, y: 3 * C }, { t: 'P', x: 8 * C, y: 3 * C },
    { t: 'L', a: 'g4', b: 'g5' }, { t: 'I', a: 'g6', b: 'g3', k: 0 }, { t: 'I', a: 'g3', b: 'g6', k: 1 });
  let V = WB.geoCompute(g);
  assert.ok(near(V.g7.x, -4 * C) && near(V.g7.y, 3 * C) && near(V.g8.x, 4 * C), 'roots along the line, from its first point: (-4, 3) then (4, 3)');
  g[3].y = g[4].y = 6 * C;
  V = WB.geoCompute(g);
  assert.equal(V.g7, undefined, 'the line misses the circle: no point');
  const two = fig({ t: 'P', x: 0, y: 0 }, { t: 'P', x: 5 * C, y: 0 }, { t: 'C', c: 'g1', p: 'g2' }, { t: 'P', x: 6 * C, y: 0 }, { t: 'P', x: 11 * C, y: 0 }, { t: 'C', c: 'g4', p: 'g5' }, { t: 'I', a: 'g3', b: 'g6', k: 0 }, { t: 'I', a: 'g3', b: 'g6', k: 1 });
  V = WB.geoCompute(two);
  assert.ok(near(V.g7.x, 3 * C) && near(Math.abs(V.g7.y), 4 * C) && near(V.g7.y, -V.g8.y), 'circles meet at (3, ±4)');
  assert.equal(WB.meet({ cx: 0, cy: 0, r: 1 }, { cx: 10, cy: 0, r: 1 }).length, 0);
  assert.equal(WB.meet({ x1: 0, y1: 0, x2: 1, y2: 1, k: 'L' }, { x1: 0, y1: 1, x2: 1, y2: 2, k: 'L' }).length, 0, 'parallel lines do not meet');
  const ray = WB.meet({ x1: 0, y1: 0, x2: 1, y2: 0, k: 'R' }, { x1: -5, y1: -1, x2: -5, y2: 1, k: 'L' });
  assert.equal(ray[0].ok, false, 'behind the start of a ray');
});

test('geometry: a point on a circle or a segment stays on it', () => {
  const g = fig({ t: 'P', x: 0, y: 0 }, { t: 'P', x: 2 * C, y: 0 }, { t: 'C', c: 'g1', p: 'g2' }, { t: 'O', on: 'g3', s: Math.PI / 2 }, { t: 'P', x: 0, y: 4 * C }, { t: 'S', a: 'g1', b: 'g5' }, { t: 'O', on: 'g6', s: 0.25 });
  let V = WB.geoCompute(g);
  assert.ok(near(V.g4.x, 0) && near(V.g4.y, 2 * C));
  assert.ok(near(V.g7.y, C));
  g[1].x = 3 * C; V = WB.geoCompute(g);
  assert.ok(near(Math.hypot(V.g4.x, V.g4.y), 3 * C), 'the radius grew, the point follows the circle');
  assert.ok(near(WB.project({ x1: 0, y1: 0, x2: 10, y2: 0, k: 'S' }, 30, 5), 1), 'dragging past the end of a segment stops at the end');
  assert.ok(near(WB.project({ cx: 0, cy: 0, r: 5 }, 0, -9), -Math.PI / 2));
});

test('geometry: angle bisector and measures', () => {
  const g = fig({ t: 'P', x: 4 * C, y: 0, lb: 'A' }, { t: 'P', x: 0, y: 0, lb: 'O' }, { t: 'P', x: 0, y: -4 * C, lb: 'B' }, { t: 'B', a: 'g1', o: 'g2', b: 'g3' },
    { t: 'D', m: 'ang', a: 'g1', o: 'g2', b: 'g3' }, { t: 'D', m: 'len', a: 'g1', b: 'g3' }, { t: 'G', ps: ['g1', 'g2', 'g3'] }, { t: 'D', m: 'area', of: 'g7' });
  const V = WB.geoCompute(g);
  const dx = V.g4.x2 - V.g4.x1, dy = V.g4.y2 - V.g4.y1;
  assert.ok(near(Math.atan2(-dy, dx) * 180 / Math.PI, 45, 1e-9), 'the bisector of a right angle makes 45°');
  assert.ok(near(V.g5.val, 90) && near(V.g6.val, Math.sqrt(32)) && near(V.g8.val, 8));
  assert.equal(WB.geoText(g, g[4], V.g5, 'vi'), '∠AOB = 90,0°');
  assert.equal(WB.geoText(g, g[5], V.g6, 'en'), 'AB = 5.66');
  assert.equal(WB.geoText(g, g[7], V.g8, 'vi'), 'S(AOB) = 8,00');
  const flat = WB.geoCompute(fig({ t: 'P', x: C, y: 0 }, { t: 'P', x: 0, y: 0 }, { t: 'P', x: -C, y: 0 }, { t: 'B', a: 'g1', o: 'g2', b: 'g3' }));
  assert.ok(near(flat.g4.x2 - flat.g4.x1, 0), 'a straight angle: the bisector stands upright');
  const circ = WB.geoCompute(fig({ t: 'P', x: 0, y: 0 }, { t: 'P', x: C, y: 0 }, { t: 'C', c: 'g1', p: 'g2' }, { t: 'D', m: 'area', of: 'g3' }));
  assert.ok(near(circ.g4.val, Math.PI));
});

test('geometry: picking, deleting with what was built on it, dragging, names', () => {
  const g = fig({ t: 'P', x: 0, y: 0, lb: 'A' }, { t: 'P', x: 4 * C, y: 0, lb: 'B' }, { t: 'S', a: 'g1', b: 'g2' }, { t: 'M', a: 'g1', b: 'g2', lb: 'C' },
    { t: 'P', x: 0, y: 3 * C, lb: 'D' }, { t: 'G', ps: ['g1', 'g2', 'g5'] }, { t: 'D', m: 'len', a: 'g4', b: 'g5' });
  const V = WB.geoCompute(g);
  assert.equal(WB.geoHit(g, V, 2 * C + 3, 2, 8, 'any'), 'g4', 'a point wins over the segment under it');
  assert.equal(WB.geoHit(g, V, C, 3, 8, 'any'), 'g3', 'then the segment');
  assert.equal(WB.geoHit(g, V, C, C, 8, 'any'), 'g6', 'then the inside of the polygon');
  assert.equal(WB.geoHit(g, V, 9 * C, 9 * C, 8, 'any'), null);
  assert.deepEqual(WB.geoNear(g, V, C, 2, 8), ['g3']);
  assert.deepEqual(WB.geoRemove(g, 'g2').map((o) => o.id), ['g1', 'g5'], 'B goes with AB, its midpoint, the polygon and the measure');
  assert.deepEqual(WB.geoMovers(g, 'g3'), ['g1', 'g2'], 'a segment between two free points can be dragged');
  assert.deepEqual(WB.geoMovers(g, 'g4'), [], 'a midpoint cannot');
  assert.equal(WB.nextLabel(g), 'E');
  assert.equal(WB.nextLabel('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((l, i) => ({ id: 'g' + i, t: 'P', lb: l }))), 'A1');
  const bb = WB.geoBox(g, V);
  assert.deepEqual([bb.left, bb.top, bb.width, bb.height], [0, 0, 4 * C, 3 * C]);
});

test('geometry from a file is checked', () => {
  const g = WB.cleanGeo({ o: [
    { id: 'g1', t: 'P', x: 0, y: 0, lb: 'A<script>', ci: 2 }, { id: 'g2', t: 'P', x: 'x', y: 0 }, { id: 'g3', t: 'P', x: 40, y: 0, st: 1, col: 'red' },
    { id: 'g4', t: 'S', a: 'g1', b: 'g2' }, { id: 'g5', t: 'S', a: 'g1', b: 'g3' }, { id: 'g6', t: 'S', a: 'g1', b: 'g9' }, { id: 'g7', t: 'PL', p: 'g1', l: 'g1' },
    { id: 'g8', t: 'Z' }, { id: 'g9', t: 'D', m: 'area', of: 'g5' }, { id: 'g3', t: 'P', x: 1, y: 1 }, { id: 'g20', t: 'I', a: 'g5', b: 'g5', k: 1 }
  ] });
  assert.deepEqual(g.o.map((o) => o.id), ['g1', 'g3', 'g5', 'g20']);
  assert.equal(g.o[0].lb, 'A<scri');   // cut to 6 letters; drawn on a canvas, never as HTML
  assert.equal(g.o[1].col, undefined); assert.equal(g.o[1].st, 1);
  assert.equal(g.n, 21);
  assert.deepEqual(WB.cleanGeo(null), { n: 1, o: [] });
  const b = WB.cleanBoard({ app: 'lemonmath-whiteboard', pages: [{ objects: [], geo: { o: [{ id: 'g1', t: 'P', x: 1, y: 2 }] } }] });
  assert.equal(b.pages[0].geo.o.length, 1);
});

test('geometry: a coloured circle keeps its centre (colour is "ci", the centre is "c")', () => {
  const g = WB.cleanGeo({ o: [{ id: 'g1', t: 'P', x: 0, y: 0 }, { id: 'g2', t: 'P', x: 3 * C, y: 4 * C }, { id: 'g3', t: 'C', c: 'g1', p: 'g2', ci: 4, col: '#123456', w: 2, st: 1 }] });
  assert.deepEqual(g.o[2], { id: 'g3', t: 'C', c: 'g1', p: 'g2', ci: 4, col: '#123456', w: 2, st: 1 });
  assert.ok(near(WB.geoCompute(g.o).g3.r, 5 * C));
  const d = WB.cleanGeo({ o: [{ id: 'g1', t: 'P', x: 0, y: 0 }, { id: 'g2', t: 'P', x: 1, y: 0 }, { id: 'g3', t: 'D', m: 'len', a: 'g1', b: 'g2', dx: 12.5, dy: 'x' }, { id: 'g4', t: 'P', x: 0, y: 0, dx: 9 }] });
  assert.equal(d.o[2].dx, 12.5); assert.equal(d.o[2].dy, undefined); assert.equal(d.o[3].dx, undefined, 'only measures keep a text offset');
});

/* ---------- geometry, part 2: transformations, vectors, axes, loci, hiding ---------- */
test('geometry: images of a point under the five transformations', () => {
  const g = fig({ t: 'P', x: 2 * C, y: -C, lb: 'A' }, { t: 'P', x: 0, y: 0, lb: 'O' }, { t: 'P', x: 0, y: -4 * C }, { t: 'L', a: 'g2', b: 'g3' },
    { t: 'P', x: C, y: 0 }, { t: 'P', x: 4 * C, y: 2 * C },
    { t: 'X', p: 'g1', f: 'ref', l: 'g4' }, { t: 'X', p: 'g1', f: 'sym', c: 'g2' }, { t: 'X', p: 'g1', f: 'tr', a: 'g5', b: 'g6' },
    { t: 'X', p: 'g1', f: 'rot', c: 'g2', ang: 90 }, { t: 'X', p: 'g1', f: 'hom', c: 'g2', k: -0.5 });
  const V = WB.geoCompute(g), at = (id, x, y) => assert.ok(near(V[id].x, x * C) && near(V[id].y, y * C), id + ' at ' + x + ', ' + y + ' squares, got ' + V[id].x / C + ', ' + V[id].y / C);
  at('g7', -2, -1);   // the y axis is the mirror
  at('g8', -2, 1);
  at('g9', 5, 1);
  at('g10', -1, -2);  // A is 2 right and 1 up of O; a quarter turn anticlockwise: 1 left and 2 up (the board's y points down)
  at('g11', -1, 0.5);
  g[1].x = C; const W = WB.geoCompute(g);   // the images follow when the centre moves
  assert.ok(near(W.g8.x, 0) && near(W.g8.y, C));
});

test('geometry: the image of a whole figure, with names A\', B\' and one image per point', () => {
  let g = fig({ t: 'P', x: 0, y: 0, lb: 'A' }, { t: 'P', x: 3 * C, y: 0, lb: 'B' }, { t: 'P', x: 0, y: 2 * C, lb: 'C' }, { t: 'G', ps: ['g1', 'g2', 'g3'] },
    { t: 'S', a: 'g1', b: 'g2' }, { t: 'S', a: 'g2', b: 'g3' }, { t: 'S', a: 'g3', b: 'g1' }, { t: 'P', x: -2 * C, y: -2 * C, lb: 'O' });
  const r = WB.transformFig(g, 9, 'g4', { f: 'sym', c: 'g8' }, { ci: 2 });
  const by = Object.fromEntries(r.list.map((o) => [o.id, o]));
  assert.equal(by[r.img].t, 'G');
  assert.deepEqual(by[r.img].ps.map((id) => by[id].lb), ["A'", "B'", "C'"]);
  assert.equal(r.made.length, 3 + 1 + 3, 'three image points, the polygon and its three sides');
  assert.ok(r.made.every((id) => by[id].ci === 2));
  const V = WB.geoCompute(r.list), A1 = by[r.img].ps[0];
  assert.ok(near(V[A1].x, -4 * C) && near(V[A1].y, -4 * C));
  const r2 = WB.transformFig(r.list, r.n, 'g5', { f: 'sym', c: 'g8' }, {});
  assert.equal(r2.made.length, 1, 'segment AB again: only the segment is new, A\' and B\' are used again');
  const r3 = WB.transformFig(r2.list, r2.n, 'g1', { f: 'rot', c: 'g8', ang: 90 }, {});
  assert.equal(r3.list.find((o) => o.id === r3.img).lb, "A''", 'A\' is taken');
  assert.equal(WB.transformFig(g, 9, 'g99', { f: 'sym', c: 'g8' }, {}), null);
  g = WB.cleanGeo({ o: r3.list }).o;
  assert.equal(g.length, r3.list.length, 'everything made is accepted back from a file');
});

test('geometry: a perpendicular and a circle are transformed through hidden helper points', () => {
  const g = fig({ t: 'P', x: 0, y: 0 }, { t: 'P', x: 4 * C, y: 0 }, { t: 'S', a: 'g1', b: 'g2' }, { t: 'P', x: C, y: C, lb: 'M' }, { t: 'PL', p: 'g4', l: 'g3' },
    { t: 'P', x: 0, y: 3 * C, lb: 'I' }, { t: 'C', c: 'g6', p: 'g1' }, { t: 'P', x: 5 * C, y: 0 }, { t: 'V', a: 'g1', b: 'g8' });
  const r = WB.transformFig(g, 10, 'g5', { f: 'tr', a: 'g1', b: 'g8' }, { st: 1 });
  const by = Object.fromEntries(r.list.map((o) => [o.id, o]));
  const help = r.list.filter((o) => o.aux);
  assert.equal(help.length, 2, 'a hidden point on the perpendicular and its hidden image');
  assert.ok(help.every((o) => o.h === 1 && !o.lb));
  assert.equal(by[r.img].t, 'L'); assert.equal(by[r.img].st, 1);
  const V = WB.geoCompute(r.list), L2 = V[r.img];
  assert.ok(near(L2.x1, 6 * C) && near(L2.x2, 6 * C), 'the image of the perpendicular x = 1 moved by 5 squares is x = 6');
  const c = WB.transformFig(r.list, r.n, 'g7', { f: 'hom', c: 'g1', k: 2 }, {});
  const W = WB.geoCompute(c.list);
  assert.ok(near(W[c.img].r, 6 * C) && near(W[c.img].cy, 6 * C), 'twice as big, centre twice as far');
  assert.equal(V.g9.vec, 1); assert.equal(V.g9.k, 'S');
  assert.equal(WB.transformFig(g, 10, 'g9', { f: 'ref', l: 'g3' }, {}).list.find((o) => o.t === 'V' && o.id !== 'g9').t, 'V', 'a vector stays a vector');
});

test('geometry: axes, coordinates of a point, hidden objects', () => {
  const g = fig({ t: 'AX', x: 2 * C, y: 2 * C, lb: 'O' }, { t: 'P', x: 5 * C, y: 0, lb: 'A' }, { t: 'D', m: 'xy', a: 'g2', ax: 'g1' },
    { t: 'P', x: 2.5 * C, y: 3.25 * C, lb: 'B' }, { t: 'D', m: 'xy', a: 'g4', ax: 'g1' }, { t: 'S', a: 'g1', b: 'g2', h: 1 });
  const V = WB.geoCompute(g);
  assert.equal(WB.geoText(g, g[2], V.g3, 'vi'), 'A(3; 2)');
  assert.equal(WB.geoText(g, g[4], V.g5, 'vi'), 'B(0,5; −1,25)');
  assert.equal(WB.geoText(g, g[4], V.g5, 'en'), 'B(0.5, −1.25)');
  assert.deepEqual(WB.geoMovers(g, 'g1'), ['g1'], 'the origin can be dragged');
  assert.equal(WB.geoHit(g, V, 3.5 * C, C, 8, 'any'), null, 'a hidden segment cannot be picked');
  assert.deepEqual(WB.geoNear(g, V, 3.5 * C, C, 8), []);
  assert.deepEqual(WB.geoRemove(g, 'g1').map((o) => o.id), ['g2', 'g4'], 'without the axes: no coordinates');
  const h = WB.cleanGeo({ o: g.concat([{ id: 'g7', t: 'D', m: 'xy', a: 'g2', ax: 'g2' }, { id: 'g8', t: 'P', x: 0, y: 0, aux: 1, tr: 1 }]) });
  assert.deepEqual(h.o.map((o) => o.id), ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g8'], 'coordinates need axes');
  assert.equal(h.o[5].h, 1); assert.equal(h.o[6].h, 1, 'a helper is always hidden'); assert.equal(h.o[6].tr, 1);
});

test('geometry: locus of a point while another runs along a circle or a segment', () => {
  // M is the midpoint of A and P, P runs on the circle (O, 2): M runs on a circle of radius 1 about the midpoint of A and O
  const g = fig({ t: 'P', x: 0, y: 0 }, { t: 'P', x: 2 * C, y: 0 }, { t: 'C', c: 'g1', p: 'g2' }, { t: 'O', on: 'g3', s: 1 }, { t: 'P', x: 4 * C, y: 0 },
    { t: 'M', a: 'g4', b: 'g5' }, { t: 'Q', p: 'g6', d: 'g4' });
  const V = WB.geoCompute(g), q = V.g7;
  assert.ok(q.closed && q.path.length > 100);
  assert.ok(q.path.every((p) => near(Math.hypot(p.x - 2 * C, p.y), C, 1e-6)));
  assert.ok(WB.dependsOn(g, 'g6', 'g4') && !WB.dependsOn(g, 'g5', 'g4') && !WB.dependsOn(g, 'g4', 'g4'));
  assert.equal(WB.geoHit(g, V, 2 * C, C + 3, 6, 'curve'), 'g7', 'the locus can be picked');
  const s = fig({ t: 'P', x: 0, y: 0 }, { t: 'P', x: 4 * C, y: 0 }, { t: 'S', a: 'g1', b: 'g2' }, { t: 'O', on: 'g3', s: 0.5 }, { t: 'P', x: 0, y: 2 * C },
    { t: 'X', p: 'g4', f: 'rot', c: 'g5', ang: 90 }, { t: 'Q', p: 'g6', d: 'g4' });
  const W = WB.geoCompute(s).g7;
  assert.ok(!W.closed);
  assert.ok(near(W.path[0].x, -2 * C) && near(W.path[0].y, 2 * C) && near(W.path[W.path.length - 1].x, -2 * C) && near(W.path[W.path.length - 1].y, -2 * C), 'the segment turned a quarter about (0, 2): the board points from (-2, 2) to (-2, -2)');
  assert.equal(WB.geoCompute(s, true).g7, undefined, 'loci inside a locus are not worked out');
  assert.equal(WB.cleanGeo({ o: s.concat([{ id: 'g8', t: 'Q', p: 'g6', d: 'g5' }]) }).o.length, 7, 'the point that runs must be a point on a line or circle');
});

test('geometry: numbers typed for a rotation or a dilation', () => {
  assert.equal(WB.parseNum('90°'), 90);
  assert.equal(WB.parseNum('−60'), -60);
  assert.equal(WB.parseNum('1/2'), 0.5);
  assert.equal(WB.parseNum('-3/4'), -0.75);
  assert.equal(WB.parseNum('1,5'), 1.5);
  assert.ok(Number.isNaN(WB.parseNum('2x')) && Number.isNaN(WB.parseNum('1/0')) && Number.isNaN(WB.parseNum('')));
  assert.equal(WB.imageLabel([{ lb: "A'" }], 'A'), "A''");
});
