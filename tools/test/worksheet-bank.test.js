/* Tests for the Worksheet Generator's question bank part (assets/tools/worksheet-generator.js). Run: node --test tools/test/*.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const W = require('../../assets/tools/worksheet-generator.js');
const E = require('../../assets/tools/exgen.js');
const U = require('../../assets/tools/worksheet-use.js');

const base = {
  name: 'Lớp 7',
  chapters: [{ t: 'Số hữu tỉ', lessons: [{ i: 0, t: 'Tập hợp Q' }, { i: 1, t: 'Cộng trừ' }] }],
  items: [
    { l: 1, y: 'mc', q: 'q-a', o: ['A', 'B', 'C', 'D'], k: 'C', v: 'TH' },
    { l: 0, y: 'sa', q: 'q-b', k: '7', v: 'NB' },
    { l: 0, y: 'mc', q: 'q-c', o: ['1', '2', '3', '4'], k: 'A', v: 'VD' },
    { l: 0, y: 'tf', q: 'q-d', o: ['a', 'b', 'c', 'd'], k: 'TFFT', v: 'NB TH VD VDC' }
  ]
};
const nh = {
  idx: { name: 'Lớp 7', src: ['Đề thi HK1 trường A'], chapters: [
    { t: 'Số hữu tỉ', f: 1, lessons: [{ i: 0, t: 'Tập hợp Q', b: 0 }, { i: 1, t: 'Cộng trừ', b: 1 }, { i: 2, t: 'Ôn tập', b: -1 }] }
  ] },
  files: [{ items: [{ l: 2, y: 'tl', q: 'q-e', a: '<p>lời giải</p>', v: 'VD', s: 0 }, { l: 2, y: 'mc', q: 'q-f', o: ['w', 'x', 'y', 'z'], k: 'D', s: 0, m: 1 }, { l: 9, y: 'mc', q: 'lost' }] }]
};

test('the two sources are merged on one tree, lesson by lesson, kind by kind, easy to hard', () => {
  const g = W.merge(base, nh);
  assert.equal(g.items.length, 6, 'a question of a lesson that is not in the tree is left out');
  assert.deepEqual(g.items.map((it) => it.q), ['q-c', 'q-d', 'q-b', 'q-a', 'q-f', 'q-e']);
  assert.deepEqual(g.cnt, { 0: 3, 1: 1, 2: 2 });
  assert.equal(g.lt[2], 'Ôn tập');
  assert.equal(g.items.find((it) => it.q === 'q-e').ref, 'n0.0');
  assert.equal(base.items[0].ref, undefined, 'the files read are not changed');
  const only = W.merge(base, null);
  assert.equal(only.items.length, 4); assert.deepEqual(only.src, []);
});

test('levels: a true/false question counts at its hardest statement', () => {
  assert.equal(W.lvOf({ v: 'NB TH VD VDC' }), 'VDC');
  assert.equal(W.lvOf({ v: ['TH', 'NB'] }), 'TH');
  assert.equal(W.lvOf({}), '');
});

test('choosing lessons and levels, counting what is there', () => {
  const g = W.merge(base, nh);
  assert.deepEqual(W.counts(W.pool(g, [0], W.LV)), { mc: 1, tf: 1, sa: 1, tl: 0 });
  assert.deepEqual(W.counts(W.pool(g, [0, 1, 2], ['NB', 'TH'])), { mc: 2, tf: 0, sa: 1, tl: 0 }, 'an unlabelled question (q-f) is never filtered out');
  assert.equal(W.pool(g, [], W.LV).length, 0);
});

test('picking: as many as asked or as there are, the same code gives the same worksheet', () => {
  const items = [];
  for (let i = 0; i < 40; i++) items.push({ l: i % 4, y: i % 3 ? 'mc' : 'sa', q: 'q' + i });
  const a = W.pick(items, { mc: 5, sa: 3, tl: 2 }, E.rng(42)), b = W.pick(items, { mc: 5, sa: 3, tl: 2 }, E.rng(42)), c = W.pick(items, { mc: 5, sa: 3 }, E.rng(43));
  assert.equal(a.mc.length, 5); assert.equal(a.sa.length, 3); assert.equal(a.tl.length, 0); assert.equal(a.tf.length, 0);
  assert.deepEqual(a.mc.map((x) => x.q), b.mc.map((x) => x.q));
  assert.notDeepEqual(a.mc.map((x) => x.q).join(), c.mc.map((x) => x.q).join());
  const pos = a.mc.map((x) => items.indexOf(x));
  assert.deepEqual(pos, pos.slice().sort((x, y) => x - y), 'kept in the order of the lessons');
  assert.equal(new Set(a.mc).size, 5, 'no question twice');
  assert.equal(W.pick(items, { mc: 500 }, E.rng(1)).mc.length, 26, 'never more than there are');
  const s = W.shuffled([1, 2, 3, 4, 5], E.rng(7));
  assert.deepEqual(s.slice().sort(), [1, 2, 3, 4, 5]);
});

test('answers, also after the options were shuffled', () => {
  const T = { T: 'Đúng', F: 'Sai' };
  assert.equal(W.answerOf({ y: 'mc', k: 'C' }, null, T), 'C');
  assert.equal(W.answerOf({ y: 'mc', k: 'C' }, [2, 0, 1, 3], T), 'A', 'option C was moved to the first place');
  assert.equal(W.answerOf({ y: 'tf', k: 'TFFT' }, null, T), 'a) Đúng; b) Sai; c) Sai; d) Đúng');
  assert.equal(W.answerOf({ y: 'sa', k: '<3' }, null, T), '&lt;3');
  assert.equal(W.answerOf({ y: 'tl', a: '<p>x</p>' }, null, T), '<p>x</p>');
});

test('a shared worksheet carries the selected questions independently of bank positions', () => {
  const items = W.merge(base, nh).items;
  const selected = [items[3], items[0], items[5]];
  const opts = { src: 'bank', bg: 'g7', title: 'Ôn tập lớp 7', seed: 42, space: 0, info: true, key: false, versions: 3, expl: true };
  const ids = selected.map(U.questionId);
  const signature = U.fingerprint(selected.map((it) => it.q));
  const shared = U.readHash(U.makeHash(opts, { ids, signature }), E);
  assert.deepEqual(shared, { ...opts, ids, sig: signature });

  const revised = items.slice().reverse().map((it, i) => ({ ...it, l: i, ref: 'n4.' + i }));
  const byId = new Map(revised.map((it) => [U.questionId(it), it]));
  assert.deepEqual(shared.ids.map((id) => byId.get(id).q), selected.map((it) => it.q));
  assert.notEqual(U.questionId(selected[0]), U.questionId({ ...selected[0], k: 'B' }));
});

test('a generated worksheet link accepts only its versioned settings', () => {
  const opts = { src: 'gen', seed: 42, title: 'Phiếu phân số', space: 1, info: false, key: true, versions: 2,
    grade: 5, topic: 'frac', kind: 'mix', level: 3, count: 60, max: 20, cols: 4, nice: false, lang: 'vi' };
  const sheet = { signature: U.fingerprint(['questions']), answers: ['a learner’s own answer'] };
  const roundTrip = (config) => U.readHash(U.makeHash(config, sheet), E);
  assert.deepEqual(roundTrip(opts), { ...opts, sig: sheet.signature });
  assert.throws(() => roundTrip({ ...opts, topic: 'unknown' }));
  assert.throws(() => roundTrip({ ...opts, count: 61 }));
  assert.throws(() => U.readHash('#worksheet=%', E));
  assert.equal(U.readHash('#settings', E), null);
});

test('worksheet grading uses the displayed choice order and checks all true-or-false statements', () => {
  const key = W.answerOf({ y: 'mc', k: 'C' }, [2, 0, 1, 3], {});
  assert.equal(U.markQuestion(key, ['A']), 'correct');
  assert.equal(U.markQuestion(key, ['C']), 'incorrect');
  assert.equal(U.markQuestion(key, ['']), 'blank');
  assert.equal(U.markQuestion('TFFT', ['T', 'F', 'F', 'T']), 'correct');
  assert.equal(U.markQuestion('TFFT', ['T', 'F', 'T', 'T']), 'incorrect');
  assert.equal(U.markQuestion('TFFT', ['T', '', 'F', 'T']), 'incomplete');
  assert.equal(U.markQuestion('TFFT', ['', '', '', '']), 'blank');
});

test('questions ticked one by one: only those of the chosen lessons, kind by kind in the bank order', () => {
  const P = require('../../assets/question-pick.js');
  const g = W.merge(base, nh);
  const ids = ['q-a', 'q-e', 'q-b', 'q-c'].map((q) => P.id(g.items.find((it) => it.q === q)));
  const all = W.chosen(g, [0, 1, 2], ids);
  assert.deepEqual(all.mc.map((it) => it.q), ['q-c', 'q-a']);
  assert.deepEqual(all.sa.map((it) => it.q), ['q-b']);
  assert.deepEqual(all.tl.map((it) => it.q), ['q-e']);
  assert.deepEqual(all.tf, []);
  const one = W.chosen(g, [0], ids);
  assert.deepEqual(['mc', 'tf', 'sa', 'tl'].map((k) => one[k].length), [1, 0, 1, 0], 'a ticked question of an unticked lesson waits');
  assert.deepEqual(W.chosen(g, [0, 1, 2], []).mc, []);
  assert.equal(P.id(g.items[0]), U.questionId(g.items[0]), 'a shared link reads the same ids');
});

test('"Theo dạng bài": the dạng of the chosen lessons, one name per dạng, most questions first', () => {
  const g = W.merge({ name: 'Lớp 12', chapters: [{ t: 'Hàm số', lessons: [{ i: 0, t: 'Cực trị' }, { i: 1, t: 'GTLN, GTNN' }] }], items: [
    { l: 1, y: 'mc', q: 'a', sk: 'Giá trị lớn nhất trên đoạn', g: 1 },
    { l: 1, y: 'sa', q: 'b', sk: 'giá trị lớn nhất trên đoạn.', g: 1 },
    { l: 1, y: 'mc', q: 'c', sk: 'Giá trị lớn nhất trên đoạn', g: 1 },
    { l: 1, y: 'tf', q: 'd', sk: 'Đọc bảng biến thiên' },
    { l: 0, y: 'mc', q: 'e', sk: 'Đếm điểm cực trị' },
    { l: 0, y: 'mc', q: 'f' }
  ] }, null);
  const d = W.dangs(g, [1, 0]);
  assert.deepEqual(d.map((x) => x.t), ['Cực trị', 'GTLN, GTNN'], 'in the order of the tree');
  assert.deepEqual(d[1].list.map((x) => [x.t, x.n]), [['Giá trị lớn nhất trên đoạn', 3], ['Đọc bảng biến thiên', 1]], 'case and a final stop do not make another dạng');
  assert.deepEqual(d[1].list[0].c, { mc: 2, tf: 0, sa: 1, tl: 0 });
  assert.deepEqual(W.dangs(g, [0])[0].list.map((x) => x.t), ['Đếm điểm cực trị'], 'a question without a dạng is not listed');
  const list = W.byDang(W.pool(g, [0, 1]), [d[1].list[0].k]);
  assert.deepEqual(list.map((x) => x.q).sort(), ['a', 'b', 'c']);
  assert.deepEqual(W.byDang(W.pool(g, [0, 1]), []), []);
  const same = W.pick(list, { mc: 2, sa: 1 }, E.rng(3));
  assert.equal(same.mc.length + same.sa.length, 3, 'one dạng still fills the worksheet with its questions');
});
