'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../../data/spot-error.json');
const spot = require('../spot-error');

const grades = require('../../data/curriculum.json').grades;
const all = grades.flatMap(spot.topics);
const extra = require('../../data/spot-topics.json');

const die = [1,2,3,4,5,6];
const prime = n => n > 1 && !die.some(k => k > 1 && k < n && n % k === 0);
const keys = [8-2, 9+6, 5*4, 3*15/5, 60*(1-0.1), 1/4+1/6, 20/4*7, (11+4)/3,
  Math.sqrt((-7)**2), -8/(2*2), die.filter(n=>n%2===0 || prime(n)).length/6, 2*1**2+3];
function numeric(s) {
  const [num, den=1] = s.replace('−','-').split('/');
  return Number(num)/Number(den);
}

test('Original grade examples with independently checked transfer answers', () => {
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
  const packs=[];
  const {body}=spot.render(lang, d=>'../'+d.lesson+'/', '../journey/#mistakes', (n,html) => {
    packs.push(html);
    return 'g'+n+'.json';
  });
  assert.equal(packs.length,12);
  assert.equal((body.match(/<template data-index/g)||[]).length,12);
  assert.equal((body.match(/<option value/g)||[]).length,12+121);
  const rendered=body+packs.join('');
  assert.equal((rendered.match(/data-key/g)||[]).length,363);
  for(const item of all) {
    const parts=rendered.split('data-topic="'+item.hash+'"');
    assert.equal(parts.length,2,item.hash);
    const live=parts[1].split('<div class="se-paper">')[0];
    const paper=parts[1].split('<div class="se-paper">')[1].split('</section>')[0];
    assert.equal((paper.match(/<li>/g)||[]).length,3);
    assert.equal((live.match(/data-key/g)||[]).length,3);
    assert.ok(!/data-key|se-solution|se-live|se-flag|se-result/.test(paper));
  }
  assert.equal((body.match(/data-key/g)||[]).length,36);
  const sheets=body.split('<div class="se-paper">').slice(1);
  assert.equal(sheets.length,12);
  sheets.forEach((s,i)=>{
    const p=s.split('</section>')[0], c=data[i][lang];
    assert.equal((p.match(/<li>/g)||[]).length,3);
    assert.ok(!p.includes('data-key') && !p.includes(c.solution) && !p.includes(c.fix) && !p.includes(c.reasons[0]));
  });
});

test('Every chapter has one bilingual activity with a unique stable link and a lesson in that chapter',()=>{
  assert.equal(all.length,121);
  assert.equal(new Set(all.map(d=>d.hash)).size,121);
  assert.equal(extra.length,109);
  for (const d of all) {
    assert.ok(d.hash.startsWith('g'+d.grade+'-'));
    assert.ok([1,2,3].includes(d.step));
    assert.equal(d.answers.length,3);
    assert.ok([0,1].includes(d.reasonPos));
    assert.ok([0,1,2].includes(d.answerPos));
    for(const c of [d.vi,d.en]){
      assert.equal(c.steps.length,3);
      assert.equal(c.reasons.length,2);
      assert.equal(new Set(c.steps).size,3);
      assert.equal(new Set(c.reasons).size,2);
      assert.notEqual(c.question,c.next);
      assert.ok([c.title,c.question,c.check,c.fix,c.next,c.solution,c.home,...c.steps,...c.reasons]
        .every(v=>v.trim()&&!v.includes('�')),d.hash);
    }
  }
});

// Recompute transfer answers independently of the answer options, in curriculum order.
test('New transfer tasks have one and only one correct numeric answer',()=>{
  const expected=[
    4+2,4,2,5*10+2,Math.max(7,4),32+5,6,
    3-1,4+3,45+8,5+3,3*60,5*3,4,6*10,50/10,312+124,3,
    720-348,72/6,14/2,3*10+5,213*4,5000+200+8,4+6+7+9,2319+1239,50000+3000+200+40+1,
    31240+14320,4*5,12240*4,2+2+4,
    Math.round(57600/1000)*1000,65,7*10000,3*100,24608+12105,360/90,37*16,5,1/2+1/8,3/5*5/8,
    2*4+3,8+4/100,5*1000**2,3.26+1.5,6*7/2,3*2*5,2*12,14*2.5,10-5,2/5+1/3,
    3+4*5,43%8,-6+9,3*9,4,1.7+2.30,8+5,4*3,
    -1/2+3/4,Math.sqrt(16),47,180-38-87,1,3*6-4,2/6,Math.max(6,9),4**3,
    4*3,Math.sqrt(49),360-70-110-80,8*3/4,(100-80)/80*100,
    (8*2**2+12*2)/(4*2),4/8,6*8/4,4,(9+3)/2,
    (10+2)/3,5/Math.hypot(12,5),0,5**2-2*4,15/50*100,1/4,84/2,2**2*6/3,Math.sqrt(36+28)-3,
    new Set([1,2,2,4,6]).size,Math.floor((17-4)/3),5**2+7**2-2*5*7*Math.cos(Math.PI/3),
    Math.hypot(3+3,2+6),[1,3,5,7,9][2],-1-2*2,6*5/2,4/8,
    Math.cos(240*Math.PI/180),2+5*4,(5+15*3)/4,0,3/2,Math.log2(16)+Math.log(27)/Math.log(3),10*1+3,90,
    0,1-3,(10+(15-8)*5/8)-(5+(5-3)*5/5),-2*2,3/5,3**2-2**2
  ];
  assert.equal(expected.length,extra.length);
  extra.forEach((d,i)=>{
    const numbers=d.answers.map(numeric);
    assert.ok(numbers.every(Number.isFinite),d.lesson);
    assert.equal(new Set(numbers).size,3,d.lesson);
    assert.ok(Math.abs(numbers[0]-expected[i])<1e-9,d.lesson);
  });
});
