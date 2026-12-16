const test = require('node:test'), assert = require('node:assert/strict'), plan = require('../../assets/plan');
const day = 86400000, now = Date.UTC(2026, 11, 16), lessons = ['a','b','c'].map(id => ({id}));
const row = (g, n, l = 'a') => ({l, g, m:10, t:now - n * day});
const cases = [
  [{}, 'current todo todo', 'a'],
  [{done:{a:now,b:now,c:now}}, 'done done done', null],
  [{log:[row(6,1)]}, 'review current todo', 'b', 'a'],
  [{log:[row(6,3),row(5,4)]}, 'review current todo', 'b', 'a'],
  [{done:{a:now-7*day}}, 'review current todo', 'b', 'a'],
  [{log:[row(9,0)]}, 'done current todo', 'b'],
  [{log:[null,{},row('bad',0)],done:{a:'bad'}}, 'current todo todo', 'a'],
  [{log:[row(5,1,'x')]}, 'current todo todo', 'a'],
  [{log:[row(7,3)],last:'c'}, 'todo todo current', 'b'],
  [{log:[row(7,7),row(4,1,'b')]}, 'review review current', 'c','b']
];
cases.forEach(([doc, statuses, next, review], i) => test('Path and original Today choices '+i, () => {
  const x = plan.schedule(lessons,doc,now);
  assert.equal(lessons.map(l=>x.states[l.id].status).join(' '), statuses);
  assert.equal(x.next && x.next.id, next);
  assert.equal(x.review && x.review.id, review);
}));

const w = (doc, t = now) => plan.week(doc, t);
test('Empty week', () => assert.equal(w({}).days,0));
test('Monday and Wednesday, distinct dates', () => {
  const x = w({log:[row(4,2),row(7,0)],done:{a:now}});
  assert.deepEqual([x.days,x.completed.length,x.improved],[2,1,1]);
});
test('Exclude previous Sunday', () => assert.equal(w({log:[row(9,3)]}).days,0));
test('Vietnam Sunday 23:30', () => assert.equal(w({},Date.UTC(2026,11,20,16,30)).w,w({}).w));
test('Reset hint counter on Monday', () => {
  const doc = {effort:{w:w({}).w,hint:3}};
  assert.equal(w(doc).hint,3);
  assert.equal(w(doc,Date.UTC(2026,11,20,17)).hint,0);
  assert.equal(w({}, Date.UTC(2027,0,1)).w,'2026-W53');
});
