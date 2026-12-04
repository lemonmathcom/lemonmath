'use strict';

const assert = require('node:assert/strict');
const { test } = require('node:test');
const { levelAfter, plan, dateAt, dateIndex, examDay, weekly } = require('../../assets/vietnam-mock-roadmap');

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

const topics = [
  { topic: 'alg', score: 40, level: 1, weight: 5, due: dateIndex(start) },
  { topic: 'prob', score: 70, level: 1, weight: 4, due: dateIndex(start) + 2 },
  { topic: 'int', score: 90, level: 2, weight: 7, due: dateIndex(start) + 6 },
  { topic: 'geo', level: 1, weight: 3, due: null }
];

test('the weekly schedule runs from today up to the day before the exam', () => {
  const target = { date: '2026-12-15', target: 4000 };
  const result = weekly(topics, target, 5000, [], [], 10, start);
  assert.equal(result.weeks.length, 3);
  assert.equal(result.weeks[0].start, dateIndex(start));
  assert.equal(result.weeks[0].end, examDay('2026-12-06'));
  assert.equal(result.weeks[0].tasks[0].kind, 'mock');
  assert.equal(result.weeks[0].tasks[1].topic, 'alg');
  assert.equal(result.weeks.at(-1).end, examDay('2026-12-14'));
  assert.equal(result.weeks.at(-1).final, true);
  assert.equal(weekly(topics, { ...target, date: '2026-12-04' }, 5000, [], [], 5, start).total, 0);
  assert.equal(weekly(topics, { ...target, date: '2026-12-03' }, 5000, [], [], 5, start).total, 0);
  assert.equal(examDay('2027-02-29'), null);
  assert.notEqual(examDay('2028-02-29'), null);
});

test('actual scores change the priority, remaining sessions and mock frequency', () => {
  const exam = { date: '2027-01-11', target: 4500 };
  const baseline = [{ submittedAt: start - 5 * day, score: 3500, max: 5000 }];
  const before = weekly(topics, exam, 5000, baseline, [], 7, start);
  assert.equal(before.weeks[0].tasks[0].topic, 'alg');
  assert.equal(before.weeks[1].tasks[0].kind, 'mock');
  const after = weekly(topics.map((row) => row.topic === 'alg'
    ? { ...row, score: 100, level: 2, due: dateIndex(start) + 7 }
    : row), { ...exam, target: 3700 }, 5000, baseline, [run('alg', 500)], 7, start);
  assert.equal(after.weeks[0].done, 1);
  assert.equal(after.weeks[0].tasks.length, 2);
  assert.notEqual(after.weeks[0].tasks[0].topic, 'alg');
  assert.notEqual(after.weeks[1].tasks[0].kind, 'mock');
  assert.equal(after.latest.score, 3500);
  const final = after.weeks.at(-1);
  assert.equal(final.final, true);
  assert.equal(final.tasks[0].kind, 'mock');
});

test('a blank submission or repeat of one topic does not use another weekly slot', () => {
  const target = { date: '2027-01-11', target: 4500 };
  const blank = { marks: [{ blank: true }] };
  const mocks = [{ submittedAt: start - day, score: 3800, max: 5000 },
    { submittedAt: start, score: 0, max: 5000, ...blank }];
  const drills = [run('int', 500, 2, -5000), run('int', 450, 2, -1000), { ...run('geo', 0), ...blank }];
  const result = weekly(topics, target, 5000, mocks, drills, 5, start);
  assert.equal(result.latest.score, 3800);
  assert.equal(result.weeks[0].done, 2);
  assert.equal(result.weeks[0].tasks.length, 1);
  assert.equal(result.weeks[0].tasks[0].topic, 'alg');
});

test('the next mock checkpoint stays on the same calendar week as the plan rolls forward', () => {
  const target = { date: '2027-01-31', target: 4500 };
  const mocks = [{ submittedAt: start, score: 3500, max: 5000 }];
  const first = weekly(topics, target, 5000, mocks, [], 5, start);
  const later = weekly(topics, target, 5000, mocks, [], 5, start + 3 * day);
  const nextMock = (result) => result.weeks.find((week) => week.tasks.some((task) => task.kind === 'mock'));
  assert.equal(nextMock(first).start, examDay('2026-12-14'));
  assert.equal(nextMock(later).start, nextMock(first).start);
});

test('the final mock moves earlier when the last week has only one study day', () => {
  const target = { date: '2026-12-15', target: 4000 };
  const mocks = [{ submittedAt: start, score: 4000, max: 5000 }];
  const result = weekly(topics, target, 5000, mocks, [], 5, start);
  assert.equal(result.weeks[1].start, examDay('2026-12-07'));
  assert.ok(result.weeks[1].tasks.some((task) => task.kind === 'mock' && task.final));
  assert.ok(result.weeks.at(-1).tasks.every((task) => task.kind === 'topic'));
  const tomorrow = weekly(topics, { ...target, date: '2026-12-05' }, 5000, [], [], 5, start);
  assert.equal(tomorrow.weeks[0].tasks.length, 1);
  assert.equal(tomorrow.weeks[0].tasks[0].kind, 'topic');
});
