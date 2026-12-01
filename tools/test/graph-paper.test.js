/* Tests for the Graph Paper Generator (assets/tools/graph-paper-generator.js). Run: node --test tools/test/ */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const GP = require('../../assets/tools/graph-paper-generator.js');

const inside = (doc, i, tol = 0.01) => {
  const pts = i.t === 'l' ? [[i.x1, i.y1], [i.x2, i.y2]] : i.t === 'p' ? i.pts : [[i.x, i.y]];
  return pts.every(([x, y]) => x >= -tol && y >= -tol && x <= doc.w + tol && y <= doc.h + tol);
};

test('settings are checked and kept in range', () => {
  const o = GP.clean({ kind: 'nope', paper: 'b5', cell: 999, weight: 7, xmin: 3, xmax: 3, per: 5, angle: 7, color: 'red' });
  assert.equal(o.kind, 'square'); assert.equal(o.paper, 'a4'); assert.equal(o.cell, 40); assert.equal(o.weight, 2);
  assert.equal(o.xmax, 4); assert.equal(o.per, 1); assert.equal(o.angle, 30); assert.equal(o.color, '#9CA3AF');
  assert.equal(GP.clean({ kind: 'oli', cell: 1 }).cell, 4);
});

test('square grid fills the page inside the margins, bold every 5 squares', () => {
  const doc = GP.layout({ kind: 'square', paper: 'a4', cell: 5, major: 5, margin: 10 });
  assert.equal(doc.w, 210); assert.equal(doc.h, 297);
  const lines = doc.items.filter((i) => i.t === 'l');
  assert.equal(lines.length, (38 + 1) + (55 + 1));   // 190 mm / 5 = 38 squares across, 277 / 5 = 55 down
  assert.ok(lines.every((i) => i.x1 >= 10 - 1e-9 && i.x2 <= 200 + 1e-9 && i.y1 >= 10 - 1e-9 && i.y2 <= 287 + 1e-9));
  assert.equal(lines.filter((i) => i.w === 0.42).length, 8 + 12);   // 0, 5, …, 35 across; 0, 5, …, 55 down
  const land = GP.layout({ kind: 'square', paper: 'a5', land: true });
  assert.equal(land.w, 210); assert.equal(land.h, 148);
});

test('exercise-book paper: 4 thin rows in every big square', () => {
  const doc = GP.layout({ kind: 'oli', cell: 8, margin: 10 });
  const lines = doc.items.filter((i) => i.t === 'l'), by = Math.floor(277 / 8), bx = Math.floor(190 / 8);
  const flat = lines.filter((i) => i.y1 === i.y2), up = lines.filter((i) => i.x1 === i.x2);
  assert.equal(flat.length, by * 4 + 1); assert.equal(up.length, bx + 1);
});

test('triangle grid: lines stay in the frame and slant at 60 degrees', () => {
  const doc = GP.layout({ kind: 'iso', cell: 10 });
  const slants = doc.items.filter((i) => i.t === 'l' && Math.abs(i.y2 - i.y1) > 1e-6);
  assert.ok(slants.length > 40);
  slants.forEach((i) => {
    const deg = Math.atan2(Math.abs(i.y2 - i.y1), Math.abs(i.x2 - i.x1)) * 180 / Math.PI;
    assert.ok(Math.abs(deg - 60) < 1e-6, 'angle ' + deg);
  });
  assert.ok(doc.items.every((i) => inside(doc, i)));
});

test('Oxy grids: 4 to a page, arrows, numbers and the origin', () => {
  const doc = GP.layout({ kind: 'axes', per: 4, xmin: -5, xmax: 5, ymin: -5, ymax: 5, lang: 'vi' });
  assert.equal(doc.items.filter((i) => i.t === 'p').length, 8);
  const texts = doc.items.filter((i) => i.t === 't').map((i) => i.s);
  assert.equal(texts.filter((s) => s === 'O').length, 4);
  assert.ok(texts.includes('−5') && texts.includes('4') && !texts.includes('0'));
  assert.ok(doc.items.every((i) => inside(doc, i)));
  const big = GP.layout({ kind: 'axes', xmin: -50, xmax: 50, ymin: -50, ymax: 50, cell: 10 });   // range too wide: the unit shrinks to fit
  assert.ok(big.items.every((i) => inside(big, i)));
});

test('unit circle: 16 marked points, labels in radians', () => {
  const doc = GP.layout({ kind: 'unit', rad: true });
  assert.equal(doc.items.filter((i) => i.t === 'd').length, 16);
  const texts = doc.items.filter((i) => i.t === 't').map((i) => i.s);
  ['π/6', '3π/4', '11π/6', 'π'].forEach((s) => assert.ok(texts.includes(s), s));
  const deg = GP.layout({ kind: 'unit', per: 6, rad: false });
  assert.ok(deg.items.some((i) => i.s === '225°'));
  assert.ok(deg.items.every((i) => inside(deg, i)));
});

test('polar grid: rings and rays', () => {
  const doc = GP.layout({ kind: 'polar', rings: 6, angle: 15 });
  assert.equal(doc.items.filter((i) => i.t === 'c').length, 6);
  assert.equal(doc.items.filter((i) => i.t === 'l').length, 24);
});

test('the SVG draws every shape', () => {
  const doc = GP.layout({ kind: 'axes', title: 'Bài <1> & "2"', header: true, lang: 'vi' });
  const s = GP.svg(doc);
  assert.match(s, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="210mm" height="297mm"/);
  assert.equal((s.match(/<line /g) || []).length, doc.items.filter((i) => i.t === 'l').length);
  assert.ok(s.includes('Bài &lt;1&gt; &amp; &quot;2&quot;') && s.includes('Họ và tên:'));
});

test('the PDF is well formed: every object sits where the cross-reference table says', () => {
  const doc = GP.layout({ kind: 'unit', rad: true, header: true, title: 'Lượng giác', lang: 'vi' });
  const bytes = GP.pdf(doc), text = Buffer.from(bytes).toString('latin1');
  assert.ok(text.startsWith('%PDF-1.4') && text.trimEnd().endsWith('%%EOF'));
  const start = Number(text.match(/startxref\n(\d+)/)[1]);
  assert.equal(text.slice(start, start + 4), 'xref');
  const offs = text.slice(start).match(/^\d{10} 00000 n $/gm).map((l) => Number(l.slice(0, 10)));
  assert.equal(offs.length, 7);
  offs.forEach((o, n) => assert.equal(text.slice(o, o + String(n + 1).length + 6), (n + 1) + ' 0 obj'));
  const len = Number(text.match(/7 0 obj\n<< \/Length (\d+) >>/)[1]), body = text.indexOf('stream\n', text.indexOf('7 0 obj')) + 7;
  assert.equal(text.slice(body + len, body + len + 10), '\nendstream');
  assert.ok(text.includes('/S ') && text.includes('(p/6) Tj') === false && text.includes('(p) Tj'));   // π is spelt with the Symbol font
  assert.ok(text.includes('(Ho va ten:) Tj'));   // without a picture maker, Vietnamese falls back to plain letters
});

test('the PDF places a picture for text the built-in fonts cannot spell', () => {
  const doc = GP.layout({ kind: 'square', header: true, lang: 'vi' });
  const jpeg = new Uint8Array([0xFF, 0xD8, 0xFF, 0xD9]);
  const text = Buffer.from(GP.pdf(doc, () => ({ bytes: jpeg, px: [10, 4], mm: [8, 3], base: 2.5 }))).toString('latin1');
  assert.ok(text.includes('/XObject << /Im1 8 0 R /Im2 9 0 R >>'));   // "Ngày:" is spelt by Helvetica (à is in its alphabet)
  assert.ok(text.includes('(Ng\\340y:) Tj'));
  assert.ok(text.includes('/Filter /DCTDecode /Length 4'));
  assert.deepEqual(GP.encode('30°'), [{ f: 'H', b: [51, 48, 0xB0] }]);
  assert.deepEqual(GP.encode('−1'), [{ f: 'H', b: [0x96, 49] }]);
  assert.equal(GP.encode('Lớp'), null);
});
