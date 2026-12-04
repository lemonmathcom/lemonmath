const assert = require('node:assert/strict');
const test = require('node:test');
const prioritise = require('../../assets/classwork-priority.js');

test('the result and journey share a queue of unsubmitted work due within 48 hours', () => {
  const now = 1796400000000, hour = 3600e3;
  function row(code, status, hours, mode = 'home') {
    return { code, status, close_at: now + hours * hour, mode };
  }
  const work = [row('TEST02', 'pending', 3, 'test'), row('SUBMIT', 'submitted', 0.5),
    row('FIRST1', 'pending', 1), row('LATR01', 'pending', 48.5), row('RANGE1', 'pending', 48),
    row('OPTL01', 'pending', 0.25, 'free'), row('EXPIRE', 'pending', 0), row('MISSED', 'overdue', -4),
    row('old?', 'pending', 0.25), null];
  const journey = prioritise(work, now);
  const result = prioritise(work, now, 'FIRST1');
  assert.deepEqual(journey.due.map(({ code }) => code), ['FIRST1', 'TEST02', 'RANGE1']);
  assert.deepEqual(result.due.map(({ code }) => code), ['TEST02', 'RANGE1']);
  assert.deepEqual(result.overdue.map(({ code }) => code), ['MISSED']);
  assert.equal(result.nextChange, now + hour / 2);
  assert.equal(prioritise([row('SUBMIT', 'submitted', 1), row('LATR01', 'pending', 60)], now).due.length, 0);
});
