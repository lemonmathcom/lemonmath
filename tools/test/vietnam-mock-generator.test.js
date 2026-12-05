'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { selectPaper } = require('../../assets/vietnam-mock-generator.js');
const { markSelection } = require('../../assets/vietnam-mock-exam.js');
const { collection } = require('../vietnam-math-bank.js');
const { examGeneratedPools } = require('../exam-question-bank.js');
const papers = require('../../data/exam-mock-vietnam.json');

test('H-SCA awards full credit for every correct choice and half credit for one correct choice', () => {
  const steps = [0, 50, 100];
  const key = ['A', 'B', 'D'];
  assert.equal(markSelection(key, steps, ['D', 'A', 'B']), 100);
  assert.equal(markSelection(key, steps, ['B']), 50);
  assert.equal(markSelection(key, steps, ['A', 'D']), 0);
  assert.equal(markSelection(key, steps, ['A', 'B', 'C', 'D']), 0);
  assert.equal(markSelection(key, steps, []), 0);
  assert.equal(markSelection(['B', 'D'], steps, ['B', 'D']), 100);
  assert.equal(markSelection(['B', 'D'], [0, 100], ['D']), 0);
});

test('new mock papers match the eight exam blueprints and only draw from the 1,000-question bank', () => {
  let state = 14;
  const random = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 2**32;
  };
  const pools = examGeneratedPools('vi', '/vi/on-thi/ngan-hang/');
  for (const paper of papers) {
    const pool = pools[paper.id];
    const refs = new Set(Object.entries(collection[paper.id]).flatMap(([group, { questions }]) =>
      questions.map(({ no }) => paper.id + '/' + group + '/' + no)));
    assert.equal(pool.questions.length, 125);
    assert.equal(refs.size, 125);
    assert.ok(pool.questions.every(({ref}) => refs.has(ref)));
    const types = paper.sections.map(({ type, count }) => [type, count]);
    let previous = [];
    for (let i = 0; i < 20; i++) {
      const draw = selectPaper(pool, previous, random);
      assert.equal(draw.firstNumber, paper.firstNumber || 1);
      assert.deepEqual(draw.sections.map(({ groups }) =>
        [groups[0].items[0].spec.type, groups.reduce((n, group) => n + group.items.length, 0)]), types);
      for (const [s, { groups }] of draw.sections.entries()) {
        for (const [g, group] of groups.entries()) {
          const original = paper.sections[s].groups[g];
          assert.equal(group.shared, Boolean(original.passage));
          assert.equal(group.items.length, original.items.length);
          assert.ok(group.items.every((q) => q.spec.type === paper.sections[s].type));
          if (group.shared) {
            assert.ok(group.items.every((q) => q.context.length > 0));
            assert.equal(new Set(group.items.map((q) => q.family)).size, 1);
          }
        }
      }
      const questions = draw.sections.flatMap(({ groups }) => groups.flatMap(({ items }) => items));
      const drawn = questions.map(({ ref }) => ref);
      assert.equal(new Set(drawn).size, drawn.length);
      assert.ok(drawn.some((ref) => !previous.includes(ref)));
      assert.ok(questions.every(({ ref, fields, solution, url }) => refs.has(ref) && fields && solution && url));
      previous = drawn;
    }
  }
  const sp2e = pools.sp2e.questions.find((q) => q.spec.type === 'sa');
  assert.equal(sp2e.spec.key.length, 2);
  assert.deepEqual(sp2e.spec.steps, [0, 25, 50]);
  assert.ok(pools.spt.questions.some((q) => q.spec.type === 'tl' && q.fields.includes('<textarea')));
});
