const test = require('node:test'), assert = require('node:assert/strict');
const { level } = require('../../assets/mastery');
const DAY = 864e5, R = '/vi/lop-6/chuong-1/on-tap/';
const q = (t, g, m = 4, l = 'a') => ({ id: 'x' + t, t, l, g, m });
const lv = (rows, review = R, now = 10 * DAY) => level(rows, 'a', review, now).lv;
test('First try sets the starting level', () => {
  assert.equal(lv([]), 0);
  assert.equal(lv([q(1, 1)]), 1);
  assert.equal(lv([q(1, 3)]), 2);
  assert.equal(lv([q(1, 4)]), 3);
});
test('3/4 right moves up one level, under half moves down, never below Đã thử', () => {
  assert.equal(lv([q(1, 1), q(2, 3)]), 2);
  assert.equal(lv([q(1, 1), q(2, 3), q(3, 3)]), 3);
  assert.equal(lv([q(1, 1), q(2, 4)]), 3);
  assert.equal(lv([q(1, 3), q(2, 1)]), 1);
  assert.equal(lv([q(1, 1), q(2, 0)]), 1);
  assert.equal(lv([q(1, 3), q(2, 2)]), 2);
});
test('Other lessons do not count', () => {
  assert.equal(lv([q(1, 4, 4, 'b')]), 0);
});
test('Vững comes from the chapter test once the lesson is at Thạo', () => {
  const review = (t, g) => ({ id: 'r' + t, t, l: '', p: R, g, m: 10 });
  assert.equal(lv([review(1, 10)]), 0);
  assert.equal(lv([q(1, 3), review(2, 9)]), 2);
  assert.equal(lv([q(1, 4), review(2, 8)]), 4);
  assert.equal(lv([q(1, 4), review(2, 8), review(3, 2)]), 3);
  assert.equal(lv([q(1, 4), q(2 * DAY, 4)]), 3);
});
test('Without a chapter test, Vững comes from a later day', () => {
  assert.equal(lv([q(1, 4), q(1000, 4)], ''), 3);
  assert.equal(lv([q(1, 4), q(DAY + 5, 3)], ''), 4);
});
test('Thạo and Vững slip one level after 45 days without practice', () => {
  const r = level([q(1, 4)], 'a', R, 46 * DAY);
  assert.deepEqual(r, { lv: 2, stale: true });
  assert.equal(level([q(1, 4)], 'a', R, 40 * DAY).lv, 3);
});
