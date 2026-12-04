'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { levelAfter, plan, dateAt } = require('../../assets/vietnam-mock-roadmap');

const start = Date.parse('2026-12-04T08:00:00+07:00');
const day = 86400000;
const run = (topic, score, level, offset = 0) => ({ topic, score, level, max: 500, submittedAt: start + offset });

test('two consecutive strong sets raise the level; a missed target at the advanced level resets it', () => {
  const good = run('alg', 400);
  const weak = run('alg', 300);
  const advanced = run('alg', 320, 2);
  assert.equal(levelAfter([good]), 1);
  assert.equal(levelAfter([good, weak, good]), 1);
  assert.equal(levelAfter([good, good]), 2);
  assert.equal(levelAfter([good, good, advanced]), 1);
  assert.equal(levelAfter([good, good, run('alg', 325, 2)]), 2);
  assert.equal(levelAfter([good, good, advanced, good]), 1);
  assert.equal(levelAfter([good, good, advanced, good, good]), 2);
});

test('topics keep separate evidence and receive calendar-day review reminders in Vietnam', () => {
  const evidence = new Map([['alg', run('alg', 200)], ['prob', run('prob', 350)], ['xyz', run('xyz', 450)]]);
  const weights = { alg: 3, prob: 7, xyz: 1, exp: 4 };
  const fresh = plan(weights, [], evidence, start);
  assert.equal(fresh[0].topic, 'alg');
  assert.equal(fresh[0].reason, 'weak');
  assert.equal(dateAt(fresh[0].due), Date.parse('2026-12-05T00:00:00+07:00'));
  assert.equal(plan(weights, [], evidence, start + day)[0].reason, 'due');
  assert.equal(dateAt(fresh.find((row) => row.topic === 'prob').due), Date.parse('2026-12-07T00:00:00+07:00'));
  assert.equal(dateAt(fresh.find((row) => row.topic === 'xyz').due), Date.parse('2026-12-11T00:00:00+07:00'));
  assert.equal(fresh.find((row) => row.topic === 'exp').reason, 'unseen');
});

test('practice and mock evidence respect the latest submission and mocks do not promote a level', () => {
  const recent = run('data', 450, 1, 3000);
  const evidence = new Map([['data', run('data', 200, 1, 1000)]]);
  const weights = { data: 6 };
  const result = plan(weights, [run('data', 450, 1, 2000), recent], evidence, start + 5000)[0];
  assert.equal(result.level, 2);
  assert.equal(result.reason, 'advance');
  assert.equal(result.source, 'practice');
  const newerExam = new Map([['data', run('data', 450, 1, 4000)]]);
  const other = plan(weights, [recent], newerExam, start + 5000)[0];
  assert.equal(other.source, 'exam');
  assert.equal(other.level, 1);
});
