/* Tests for assets/question-pick.js (random questions without repeats). Run: node --test tools/test/*.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../../assets/question-pick.js');
const E = require('../../assets/tools/exgen.js');
const U = require('../../assets/tools/worksheet-use.js');

const box = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, String(v)); } }; };
const rnd = (seed) => { const R = E.rng(seed); return () => R.next(); };
// two lessons: 4 generated patterns of 20 copies and 16 single questions each
const bank = () => [0, 1].flatMap((l) => [
  ...Array.from({ length: 80 }, (_, i) => ({ l, y: 'mc', g: 1, sk: 'pattern ' + l + (i % 4), q: 'copy ' + l + '-' + i })),
  ...Array.from({ length: 16 }, (_, i) => ({ l, y: 'mc', q: 'single ' + l + '-' + i }))]);

test('the fingerprint is the one of shared worksheets', () => {
  const it = { y: 'mc', q: 'q', o: ['1', '2'], k: 'A', l: 3 };
  assert.equal(P.id({ ...it }), U.questionId(it));
});

test('a pattern with 20 copies is drawn as often as a single question', () => {
  let generated = 0;
  const next = rnd(5);
  for (let i = 0; i < 400; i++) generated += P.take(bank(), 10, { next }).filter((it) => it.g).length;
  assert.ok(Math.abs(generated / 4000 - 8 / 40) < 0.03, 'about 1 in 5, not 4 in 5: ' + generated / 4000);
});

test('tests made one after another use every pattern and question once before any comes back', () => {
  const memory = P.memory('g1', box()), next = rnd(9), list = bank(), seen = new Set();
  for (let i = 0; i < 4; i++) {
    const stats = {}, got = P.take(list, 10, { next, memory, stats });
    got.forEach((it) => { const u = P.fam(it) || it.q; assert.ok(!seen.has(u), 'test ' + (i + 1) + ' repeats ' + u); seen.add(u); });
    assert.equal(stats.again || 0, 0);
    memory.note(got);
  }
  assert.equal(seen.size, 40);
  // everything has been used: a known pattern with new numbers comes before a question seen word for word
  const stats = {}, fifth = P.take(list, 8, { next, memory, stats });
  assert.ok(fifth.every((it) => it.g && !memory.has(it)));
  assert.equal(stats.again || 0, 0);
  memory.note(fifth);
  const old = P.take(list.filter((it) => !it.g), 10, { next, memory, stats });
  assert.equal(stats.again, 10, 'repeats are counted so that the page can say so');
  assert.equal(new Set(old).size, 10);
});

test('no pattern twice in a test, across its parts, until nothing else is left', () => {
  const list = bank().filter((it) => it.g), used = {}, stats = {}, next = rnd(3);
  const a = P.take(list, 5, { next, used, stats }), b = P.take(list.filter((it) => !a.includes(it)), 3, { next, used, stats });
  assert.equal(new Set([...a, ...b].map(P.fam)).size, 8);
  assert.equal(stats.same || 0, 0);
  const all = P.take(list, 20, { next, stats });
  assert.equal(all.length, 20); assert.equal(new Set(all).size, 20); assert.equal(stats.same, 12);
  const per = {}; all.forEach((it) => { per[P.fam(it)] = (per[P.fam(it)] || 0) + 1; });
  assert.ok(Math.max(...Object.values(per)) <= 3, 'the extra copies are shared out over the patterns');
  assert.equal(P.take(list, 500, { next }).length, 160, 'never more than there are');
});

test('lessons take turns, unused ones first; the same seed gives the same questions', () => {
  const list = Array.from({ length: 30 }, (_, i) => ({ l: i % 3, y: 'sa', q: 'x' + i })), memory = P.memory('g2', box());
  const nine = P.take(list, 9, { next: rnd(1) });
  assert.deepEqual([0, 1, 2].map((l) => nine.filter((it) => it.l === l).length), [3, 3, 3]);
  assert.deepEqual(P.take(list, 9, { next: rnd(1) }), nine);
  memory.note(list.filter((it) => it.l < 2));
  assert.ok(P.take(list, 1, { next: rnd(4), memory })[0].l === 2);
});

test('the memory is kept per grade, can be cleared, and survives without storage', () => {
  const store = box(), a = P.memory('g1', store), q = { y: 'mc', q: 'one' };
  a.note([q]);
  assert.ok(P.memory('g1', store).has(q)); assert.equal(P.memory('g1', store).size(), 1);
  assert.ok(!P.memory('g2', store).has(q));
  a.clear(); assert.equal(P.memory('g1', store).size(), 0);
  const full = { getItem: () => null, setItem: () => { throw new Error('full'); } };
  for (const s of [null, full]) { const m = P.memory('g1', s); m.note([q]); m.note([{ y: 'mc', q: 'two' }]); assert.ok(m.has(q)); assert.equal(m.size(), 2); m.clear(); assert.equal(m.size(), 0); }
});
