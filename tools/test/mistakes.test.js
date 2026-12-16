const test = require('node:test'), assert = require('node:assert/strict');
const { clean,record } = require('../../assets/mistakes');
const x = { l:'a',q:1,i:0,s:'x'.repeat(150),pick:'A' };
test('Corrupt and blank records',()=>assert.deepEqual(clean([null,{}],10),[]));
test('Deduplicate and bound excerpts',()=>{
  const a = record(record([],x,false,1),x,false,2);
  assert.deepEqual([a.length,a[0].s.length,a[0].t],[1,140,2]);
});
test('Correcting a mistake starts one seven-day period',()=>{
  const a = record(record([],x,false,1),x,true,2);
  assert.equal(a[0].fixed,2);
  assert.equal(clean(a,2+7*864e5).length,0);
  assert.equal(record([],x,true,2).length,0);
});
test('Only last 200 remain',()=>{
  let a=[];
  for(let i=0;i<201;i++) a=record(a,{...x,i},false,i);
  assert.equal(a[0].i,1);
});
