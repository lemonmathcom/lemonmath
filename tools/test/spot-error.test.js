'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../../data/spot-error.json');
const spot = require('../spot-error');

const die = [1,2,3,4,5,6];
const prime = n => n > 1 && !die.some(k => k > 1 && k < n && n % k === 0);
const keys = [8-2, 9+6, 5*4, 3*15/5, 60*(1-0.1), 1/4+1/6, 20/4*7, (11+4)/3,
  Math.sqrt((-7)**2), -8/(2*2), die.filter(n=>n%2===0 || prime(n)).length/6, 2*1**2+3];
function numeric(s) {
  const [num, den=1] = s.replace('−','-').split('/');
  return Number(num)/Number(den);
}

test('One worked example per grade with independently checked transfer answers', () => {
  assert.deepEqual(data.map(d=>d.grade),Array.from({length:12},(_,i)=>i+1));
  assert.deepEqual(data.map(d=>d.step),[2,3,1,2,3,1,2,3,1,2,3,3]);
  data.forEach((d,i)=>{
    assert.equal(d.answers.length,3);
    assert.ok(Math.abs(numeric(d.answers[0])-keys[i]) < 1e-10);
    assert.ok(d.answers.slice(1).every(a=>!(Math.abs(numeric(a)-keys[i]) < 1e-10)));
    assert.ok([0,1].includes(d.reasonPos));
    assert.ok([0,1,2].includes(d.answerPos));
    for(const c of [d.vi,d.en]) {
      assert.equal(new Set(c.steps).size,3);
      assert.equal(new Set(c.reasons).size,2);
      assert.ok([c.title,c.question,c.check,c.fix,c.next,c.solution,c.home,...c.steps,...c.reasons].every(v=>v.trim()));
    }
  });
});
for(const lang of ['vi','en']) test(lang+' worksheets contain no answer key or correction',()=>{
  const {body}=spot.render(lang, d=>'../'+d.lesson+'/', '../journey/#mistakes');
  assert.equal((body.match(/data-key/g)||[]).length,36);
  const sheets=body.split('<div class="se-paper">').slice(1);
  assert.equal(sheets.length,12);
  sheets.forEach((s,i)=>{
    const p=s.split('</section>')[0], c=data[i][lang];
    assert.equal((p.match(/<li>/g)||[]).length,3);
    assert.ok(!p.includes('data-key') && !p.includes(c.solution) && !p.includes(c.fix) && !p.includes(c.reasons[0]));
  });
});
