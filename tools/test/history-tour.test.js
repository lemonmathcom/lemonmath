'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const {scenes, stage, order, translate}=require('../../assets/history-tour');
const vi=translate('vi'), en=translate('en');

test('All 11 chapters have activities, including 4 new Vietnamese stories and paper versions',()=>{
  assert.equal(order.length,11);
  for(const lang of ['vi','en']){
    const flat=order.map((key,i)=>{
      const html=stage(i,lang);
      const ids=[...html.matchAll(/data-tour="([^"]+)"/g)].map(m=>m[1]);
      assert.deepEqual(ids,key==='vn'?['voi','ruong','tuy','imo']:[key]);
      assert.equal(html.match(/class="ht-paper"/g).length,ids.length);
      assert.doesNotMatch(html,/undefined|NaN/);
      return ids;
    }).flat();
    assert.deepEqual(flat.sort(),Object.keys(scenes).sort());
  }
});

test('Every reachable state is valid, bilingual and has correct success criteria',()=>{
  const win={
    dem:[11],gio:[2],gap:[13],dat:[49],tho:[12],khong:[2],vuong:[4],
    'ban-do':[15],cap:[2],ai:[4],ruong:[5],imo:[7],tuy:[6],
    voi:[13,48,83] // (12,0), (7,2), (2,4)
  };
  for(const [key,scene] of Object.entries(scenes)){
    const pending=new Set([0]), successes=[];
    for(const n of pending){
      assert.ok(Number.isInteger(n)&&n>=0&&n<=121,key+' '+n);
      const a=scene.draw(n,vi), b=scene.draw(n,en);
      assert.ok(a.note&&b.note&&a.note!==b.note,key+' '+n);
      assert.doesNotMatch(a.art+b.art+a.note+b.note,/NaN|undefined|Infinity/);
      const steps=frame=>frame.actions.map(row=>row.slice(1));
      assert.deepEqual(steps(a),steps(b));
      assert.equal(a.done,b.done);
      if(a.done)successes.push(n);
      for(const [,value,disabled] of a.actions)if(!disabled)pending.add(value);
    }
    assert.deepEqual(successes.sort((a,b)=>a-b),win[key],key);
  }
});

test('Check all stone combinations on both sides of the line and the three exact matches',()=>{
  for(let a=0;a<=15;a++)for(let b=0;b<=6;b++){
    const mass=100*a+250*b;
    if(mass>1500)continue;
    const frame=scenes.voi.draw(1+a+20*b,vi);
    assert.equal(frame.done,mass===1200);
    assert.equal(frame.actions[2][2],a===0);
    assert.equal(frame.actions[3][2],b===0);
    assert.match(frame.note,mass<1200?/trên mặt nước/:mass>1200?/ngập/:/Khớp/);
  }
  assert.match(scenes.voi.draw(83,vi).note,/ít nhất/);
  assert.match(scenes.tuy.draw(5,vi).note,/lân cận/);
  assert.match(scenes.imo.draw(7,vi).note,/146/);
});
