const {test}=require('node:test');
const assert=require('node:assert/strict');
const people=require('../../data/history-people.json');
const {draw,route,sandStep}=require('../../assets/history-people');

test('Every Vietnamese maths story has sources, a paper version and a solvable game in both languages',()=>{
  const solutions={'vu-huu':4,'luong-the-vinh':2,'le-van-thiem':10,'hoang-xuan-sinh':5,'ngo-bao-chau':4,'pham-huu-chung':5,'nguyen-huu-than':4,'hoang-xuan-han':4,'hoang-tuy':3,'phan-dinh-dieu':4,'vu-ha-van':3,'le-thi-thanh-nhan':3,'phan-thi-ha-duong':5};
  assert.deepEqual(people.map(p=>p.id).sort(),Object.keys(solutions).sort());
  for(const p of people){
    assert.ok(p.sources.length && p.sources.every(s=>new URL(s.url).protocol==='https:'));
    assert.deepEqual(Object.keys(p.vi),Object.keys(p.en));
    for(const key of Object.keys(p.vi))assert.ok(p.vi[key]&&p.en[key]&&p.vi[key]!==p.en[key]);
    const states=new Set([0]),solved=[];
    for(const n of states){
      assert.ok(Number.isInteger(n)&&n>=0&&n<=11);
      const a=draw(p.id,n,'vi'),b=draw(p.id,n,'en');
      assert.deepEqual(a.actions.map(x=>x[1]),b.actions.map(x=>x[1]));
      assert.equal(a.done,b.done);
      assert.ok(a.note&&b.note&&a.note!==b.note);
      assert.doesNotMatch(a.art+b.art,/NaN|undefined|Infinity/);
      if(a.done)solved.push(n);
      for(const [,to] of a.actions)states.add(to);
    }
    assert.deepEqual(solved,[solutions[p.id]]);
  }
});

test('Each wet cell touches the previous one and no rock permits a shortcut',()=>{
  assert.equal(route.length,10);
  for(let i=0;i<route.length;i++){
    for(let j=0;j<i;j++){
      const d=Math.abs(route[i][0]-route[j][0])+Math.abs(route[i][1]-route[j][1]);
      assert.ok(i===j+1?d===1:d>1);
    }
  }
  assert.match(draw('le-van-thiem',11,'vi').note,/đá/);
});

test('Worked answers match the diagrams',()=>{
  assert.match(draw('vu-huu',4,'vi').note,/22 viên/);
  assert.match(draw('luong-the-vinh',2,'en').note,/4 m tall/);
  assert.match(draw('hoang-xuan-sinh',4,'en').note,/top left.*bottom right/);
  assert.match(draw('ngo-bao-chau',4,'en').note,/25/);
});

test('Stories use chronological groups and a six-grain pile settles without losing grains',()=>{
  const dates=people.map(p=>parseInt(p.date,10));
  assert.deepEqual(dates,dates.slice().sort((a,b)=>a-b));
  assert.deepEqual([...new Set(people.map(p=>p.era))],['early','modern','today']);
  let h=[6,0,0,0];
  for(let n=0;n<4;n++){
    h=sandStep(h);
    assert.equal(h.reduce((a,b)=>a+b),6);
  }
  assert.deepEqual(h,[3,2,1,0]);
  assert.deepEqual(sandStep(h),h);
  assert.deepEqual(sandStep([4,2,1,0]),[3,3,1,0]);
});
