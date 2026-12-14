'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const skills = require('../../data/core-skills.json');
const { offline, link, dir } = require('../core-skills.js');

const keys = {
  S03: ['7','9','5'], S04: ['4 + 4 + 4','5 + 5 + 5','6 + 6 + 6'],
  S05: ['3','5','6'], S06: ['9','10','12'], S07: ['6','2','3'],
  S08: ['23/20','5/6','17/12'], S09: ['<','>','>'], S10: ['60 000','96 000','170 000'],
  S16: ['16','32','130'], S17: ['3','2','5/2'], S20: ['5','6','7'], S21: ['6','5','41']
};

test('Bilingual skills have distinct options and independently checked keys', () => {
  assert.deepEqual(skills.map(s => s.id),Object.keys(keys));
  assert.equal(new Set(skills.map(s=>s.lesson)).size,12);
  for (const skill of skills) {
    assert.deepEqual(skill.items.map(q=>q.choices[0]),keys[skill.id]);
    for (const q of skill.items) {
      assert.equal(new Set(q.choices).size,3);
      for (const pair of [skill.title,skill.teach,skill.home,skill.hint,q.q,q.why]) {
        assert.equal(pair.length,2);
        assert.ok(pair.every(t=>t.trim()));
      }
    }
  }
});

for (const lang of ['vi','en']) {
  test(lang + ' pilot has three separate tasks per lesson and no remote dependencies offline', () => {
    const html=offline(lang);
    assert.doesNotMatch(html,/\bsrc=|<link |<form |<details open|\bfetch\s*\(/);
    assert.equal(link(lang,'unrelated',dir(lang)),'');
    for(const s of skills) {
      assert.ok(link(lang,s.lesson,dir(lang)).includes('#'+s.id+'"'));
      for(const phase of 'ABC') {
        assert.ok(html.includes('id="'+s.id+'-'+phase+'"'));
      }
    }
    assert.equal((html.match(/<li><b>/g)||[]).length,36);
    assert.equal((html.match(/<button type="button" data-print/g)||[]).length,48);
  });
}

test('Primary models are restricted to practice and distinguish wrong options', () => {
  const [balance,shares,line,amount] = skills;
  assert.deepEqual(balance.items.map(item=>+item.choices[0]), [9+4-6,8+5-4,9+3-7]);
  shares.items.forEach((item,i)=>{
    const good = item.choices.filter(x=>{
      const parts = x.split(' + ').map(Number);
      return new Set(parts).size===1 && parts.reduce((a,b)=>a+b)===[12,15,18][i];
    });
    assert.deepEqual(good,[item.choices[0]]);
  });
  line.items.forEach((item,i)=>{
    const [,extent,count]=item.chart.split(':');
    assert.equal(+item.choices[0]*extent/count,[3/4,5/4,3/4][i]);
  });
  assert.deepEqual(amount.items.map(item=>+item.choices[0]),[12*3/4,15*2/3,20*3/5]);
  for(const skill of skills){
    const feedback=skill.items[1].feedback;
    assert.equal(feedback.length,2);
    for(const lang of [0,1]){
      assert.ok(feedback.every(pair=>pair[lang].length>15));
      assert.notEqual(feedback[0][lang],feedback[1][lang]);
    }
  }
  for (const lang of ['vi','en']) {
    const page=offline(lang);
    assert.equal((page.match(/class="c-lab"/g)||[]).length,12);
    assert.equal((page.match(/ data-feedback="/g)||[]).length,24);
    for (const part of page.split('<details class="c-task"').slice(1)) {
      const one = part.split('</details>')[0];
      assert.equal(one.includes('class="c-lab"'),/id="S[0-9]{2}-B"/.test(one));
    }
  }
});

test('S07–S10 each have exactly one mathematically valid option',()=>{
  const [equal,sum,decimal,discount]=skills.slice(4,8);
  const unique=(item,valid)=>assert.deepEqual(item.choices.filter(valid),[item.choices[0]]);
  equal.items.forEach((item,i)=>unique(item,x=>+x===[3*8/4,8*3/12,12*4/16][i]));
  sum.items.forEach((item,i)=>unique(item,x=>{
    const [a,b,c,d]=[[3,4,2,5],[1,2,1,3],[2,3,3,4]][i];
    const [p,q]=x.split('/').map(Number);
    return q>0 && p*b*d===(a*d+c*b)*q;
  }));
  decimal.items.forEach((item,i)=>unique(item,x=>{
    const [a,b]=[[35,40],[75,70],[60,58]][i];
    return x===(a<b?'<':a>b?'>':'=');
  }));
  discount.items.forEach((item,i)=>unique(item,x=>Number(x.replaceAll(' ',''))===
    [80000,120000,200000][i]*(100-[25,20,15][i])/100));
  assert.equal(200000-25000-Number(discount.items[2].choices[0].replaceAll(' ','')),5000);
});

test('Check chart readings, height ratios, signed equations and least whole numbers',()=>{
  const [scale,bars,linear,threshold]=skills.slice(8);
  const number=x=>{ const [p,q=1]=x.replace('−','-').split('/').map(Number); return p/q; };
  const unique=(item,check)=>assert.deepEqual(item.choices.filter(v=>check(number(v))),[item.choices[0]]);
  scale.items.forEach(item=>{
    const [,lo,hi,count,steps]=item.chart.split(':').map(Number);
    unique(item,x=>x===lo+(hi-lo)*steps/count);
  });
  bars.items.forEach(item=>{
    const [,base,a,b]=item.chart.split(':').map(Number);
    assert.ok(base<a && a<b);
    unique(item,x=>x*(a-base)===b-base);
    assert.notEqual(number(item.choices[0]),b/a);
  });
  linear.items.forEach((item,i)=>unique(item,x=>[3*x+5===20,4*x-3===21,26-3*x===5][i]));
  threshold.items.forEach((item,i)=>{
    const cheaper=x=>[5+x<2*x,12+2*x<5*x,61000+1000*x<2500*x][i];
    unique(item,x=>Number.isInteger(x)&&x>=0&&cheaper(x)&&!Array.from({length:x},(_,n)=>n).some(cheaper));
  });
});
