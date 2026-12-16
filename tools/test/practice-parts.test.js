'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const split = require('../practice-parts');
const index = require('../practice-bank');

test('small chapters keep their original practice URLs', () => {
  const files = [[6, [{ l: 1, q: 'A' }]]];
  assert.deepEqual(split(files, assert.fail), files);
});

test('split chapters preserve the original offsets and resolve every practice ID to the same question', () => {
  const rows = Array.from({ length: 24 }, (_, i) => ({
    l: Math.floor(i / 8), q: 'Câu ' + i, e: 'Lời giải', k: String(i), y: 'sa', v: 'TH'
  }));
  const files = [[6, rows]];
  const original = JSON.stringify(files);
  const chunks = new Map();
  const parts = split(files, (name, json) => {
    assert.ok(Buffer.byteLength(json) <= 900);
    assert.ok(!chunks.has(name));
    chunks.set(name, JSON.parse(json).items);
  }, 900);
  assert.deepEqual([...chunks.keys()], ['6-l0-0', '6-l1-0', '6-l2-0']);
  assert.deepEqual([...chunks.values()].flat(), rows);
  assert.equal(JSON.stringify(files), original);
  assert.deepEqual(split(files, (key, json) => assert.deepEqual(JSON.parse(json).items, chunks.get(key)), 900), parts);
  const idx = { chapters: [{ lessons: [0, 1, 2].map(i => ({ i, b: -1 })) }] };
  const refs = files => index({ items: [] }, { idx, files }, /never/).chapters[0].lessons.flatMap(l => l.items);
  const before = refs(files), after = refs(parts);
  assert.equal(after.length, 24);
  after.forEach(({ file, at, id, key }, i) => {
    assert.deepEqual(chunks.get(file)[at], rows[before[i].at]);
    assert.deepEqual([id, key], [before[i].id, before[i].key]);
  });
});

test('a single large lesson uses fixed batches and a corrupt source fails visibly', () => {
  const rows = Array.from({ length: 201 }, () => ({ l: 5, q: 'A'.repeat(80) }));
  const parts = split([[2, rows]], () => {}, 11000);
  assert.deepEqual(parts.map(([name, group]) => [name, group.length]), [['2-l5-0', 100], ['2-l5-1', 100], ['2-l5-2', 1]]);
  assert.throws(() => split([[2, rows]], () => {}, 10), /Oversized/);
  assert.throws(() => split([[2, [...rows, { l: 6 }, rows[0]]]], () => {}, 11000), /order/);
});
