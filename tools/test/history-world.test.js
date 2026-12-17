const {test}=require('node:test');
const assert=require('node:assert/strict');
const people=require('../../data/history-world.json');
const {draw,bridges}=require('../../assets/history-world');

test('Each era contains four distinct bilingual stories with sources and a working preview',()=>{
  assert.equal(people.length,16);
  assert.equal(new Set(people.map(p=>p.id)).size,16);
  for(const era of ['ancient','medieval','earlyModern','modern']){
    assert.equal(people.filter(p=>p.era===era).length,4);
  }
  for(const p of people){
    assert.match(p.id,/^[a-z-]+$/);
    assert.ok(p.sources.length && p.sources.every(s=>new URL(s.url).protocol==='https:' && s.label));
    for(const key of ['title','hook','first','second','game','goal','paper','question','answer']){
      assert.ok(p.vi[key]&&p.en[key]&&p.vi[key]!==p.en[key],p.id+' '+key);
    }
    for(const l of ['en','vi'])assert.match(draw(p.id,p.preview,l).art,/^<svg /);
  }
});

test('All reachable states, including wrong answers, have matching transitions and a path to a solution',()=>{
  const answer={euclid:4,archimedes:2,'liu-hui':4,brahmagupta:3,'al-khwarizmi':3,bhaskara:3,fibonacci:5,'yang-hui':3,pascal:6,newton:4,euler:513,gauss:6,'ada-lovelace':5,'emmy-noether':4,'katherine-johnson':5,'maryam-mirzakhani':4};
  for(const {id} of people){
    const todo=new Set([0]),solved=[],edges=new Map();
    for(const n of todo){
      assert.ok(Number.isInteger(n)&&n>=0&&n<=514);
      const vi=draw(id,n,'vi'),en=draw(id,n,'en');
      assert.equal(vi.done,en.done);
      assert.ok(vi.note && en.note && vi.note!==en.note);
      assert.doesNotMatch(vi.art+vi.note+en.art+en.note,/undefined|Infinity|NaN/);
      if(vi.done)solved.push(n);
      const next=vi.actions.map(a=>a[1]);
      assert.deepEqual(next,en.actions.map(a=>a[1]));
      edges.set(n,next);
      for(const to of next)todo.add(to);
    }
    assert.deepEqual(solved,[answer[id]],id);
    const canSolve=new Set(solved);
    for(let j=0;j<todo.size;j++)for(const [n,neighbors] of edges)if(neighbors.some(x=>canSolve.has(x)))canSolve.add(n);
    assert.equal(canSolve.size,todo.size,id);
  }
});

test('Each walk goes over an unused incident bridge and stops short of seven',()=>{
  assert.deepEqual([0,1,2,3].map(i=>bridges.filter(([x,y])=>x===i||y===i).length),[5,3,3,3]);
  let longest=0;
  function walk(n,used){
    longest=Math.max(longest,used.length);
    const edges=draw('euler',n,'en').actions.map(a=>a[1]).filter(x=>x<512);
    const valid=bridges.flatMap(([x,y],i)=>used.includes(i)||!(x===n%4||y===n%4)?[]:[i]);
    assert.equal(edges.length,valid.length);
    edges.forEach((to,j)=>{
      const i=valid[j];
      assert.equal((to>>2)^(n>>2),1<<i);
      assert.equal(to%4,bridges[i][0]===n%4?bridges[i][1]:bridges[i][0]);
      walk(to,used.concat(i));
    });
  }
  for(let start=0;start<4;start++)walk(start,[]);
  assert.equal(longest,6);
});

test('A prism spreads red and violet rays by 24 units per screen interval',()=>{
  for(let k=1;k<=3;k++){
    const svg=draw('newton',k,'en').art;
    const end=c=>Number(svg.match(new RegExp('L[0-9.]+ ([0-9.]+)" fill="none" stroke="'+c+'"'))[1]);
    assert.equal(end('#c891fa')-end('#fa5252'),24*k);
  }
});
