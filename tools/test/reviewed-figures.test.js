'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const manifest = require('../reviewed-figure-replacements.json');
const sheets = require('../../data/library-online.json');
const root = path.join(__dirname, '../..');
const read = url => fs.readFileSync(path.join(root,url.slice(1)), 'utf8');
const byName = name => manifest.find(r=>r.source.endsWith('/'+name+'.png'));
const fn = name => vm.runInNewContext('('+byName(name).facts.formula+')');

test('every reviewed replacement is used, self-contained, and keeps its original',()=>{
 const data=JSON.stringify(sheets);
 assert.equal(new Set(manifest.map(r=>r.replacement)).size,manifest.length);
 for(const r of manifest){
  assert.ok(fs.existsSync(path.join(root,r.source.slice(1))),r.source);
  assert.ok(data.includes(r.replacement),r.replacement);
  assert.ok(!data.includes(r.source),r.source);
  const svg=read(r.replacement);
  assert.match(svg,/viewBox="0 0 \d+ \d+"/);
  assert.doesNotMatch(svg,/<(?:image|script|foreignObject)\b|(?:NaN|undefined)/);
 }
});
test('counting figures retain quantities from the worked answers',()=>{
 for(const [name,count] of [['mguide-dem-ghe',11],['mguide-dem-goi',19],['g1-bridge-dem-bi',26],['g1-bridge-dem-robot',15],['book10-banh-mi',5],['book07-keo-mut',5],['book01-bau-troi',1]]){
  assert.equal((read(byName(name).replacement).match(/data-object=/g)||[]).length,count,name);
 }
});
test('graphs pass through all marked coordinate projections',()=>{
 for(const r of manifest.filter(r=>r.facts.kind==='graph')){
  const f=vm.runInNewContext('('+r.facts.formula+')');
  for(const [x,y] of [...r.facts.guides,...r.facts.points])assert.ok(Math.abs(f(x)-y)<1e-8,r.source+' at '+x);
 }
 // Fixed source readings, independent of the generated guide list.
 for(const [name,pairs] of [
  ['gl0101-cuc-tri',[[-2,-4],[-1,2],[1,-2],[2,4]]],
  ['bn0102-do-thi',[[-1,4],[1,0]]],
  ['tn23-ba-giao-diem',[[-1,-3],[1,1]]],
  ['ha-tinh-2019-2020-do-thi',[[2,-3],[3,-2],[4,-3]]],
  ['tn9-t1-ham-so-7',[[0,0],[3,-4]]]
 ])for(const [x,y] of pairs)assert.ok(Math.abs(fn(name)(x)-y)<1e-8,name);
 assert.notEqual(fn('ha-tinh-2018-bac-ba')(0),0);
 assert.notEqual(fn('ha-tinh-2018-bac-ba')(0),2);
});
test('right-triangle vertices satisfy the right angle and altitude identity',()=>{
 for(const r of manifest.filter(r=>r.facts.kind==='right-triangle')){
  const f=r.facts,[a,b,c,h]=f.names.map(n=>f.points[n]);
  const dot=(b[0]-a[0])*(c[0]-a[0])+(b[1]-a[1])*(c[1]-a[1]);
  assert.ok(Math.abs(dot)<1e-7,r.source);
  if(h)assert.ok(Math.abs((a[1]-h[1])**2-(h[0]-b[0])*(c[0]-h[0]))<1e-7,r.source);
 }
});
test('compass comparison keeps the exact two equal-length pairs',()=>{
 const segs=byName('l6ocr-doan-thang').facts.segments;
 const length=s=>Math.hypot(s[4]-s[2],s[5]-s[3]);
 assert.equal(length(segs[0]),length(segs[4]));
 assert.equal(length(segs[1]),length(segs[2]));
 assert.ok(length(segs[3])<length(segs[1]));
});
test('variation arrows agree with the signs and endpoint values',()=>{
 const num=s=>s==='−∞'?-Infinity:s==='+∞'?Infinity:s==='5/2'?2.5:Number(s.replace('−','-'));
 for(const r of manifest.filter(r=>r.facts.kind==='variation'&&r.facts.values&&r.facts.signs.length)){
  const {values,signs}=r.facts;
  for(let i=0;i<signs.length;i++){
   const a=num((values[i].right||values[i])[0]),b=num((values[i+1].left||values[i+1])[0]);
   assert.equal(b>a,signs[i]==='+',r.source+' interval '+i);
  }
 }
});

test('circle points and perpendicular feet retain exact geometric relationships',()=>{
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const close=(a,b,msg)=>assert.ok(Math.abs(a-b)<1e-7,msg);
 for(const name of ['tn9-xddtr-9','tn9-daytam-4','tn9-daytam-9']){
  const f=byName(name).facts;
  for(const n of name==='tn9-xddtr-9'?['A','B','C']:name==='tn9-daytam-4'?['A','B','C','D']:['A','B','C','D','E'])close(distance(f.points.O,f.points[n]),f.radius,name+' '+n);
 }
 const {A,B,C,O,H,K}=byName('tn9-xddtr-9').facts.points;
 close(distance(A,H),distance(B,H),'H midpoint AB');close(distance(B,K),distance(C,K),'K midpoint BC');
 close((O[0]-H[0])*(B[0]-A[0])+(O[1]-H[1])*(B[1]-A[1]),0,'OH perpendicular AB');
 const p=byName('tn9-daytam-9').facts.points;
 close((p.E[0]-p.C[0])*(p.I[1]-p.C[1])-(p.E[1]-p.C[1])*(p.I[0]-p.C[0]),0,'C I E collinear');
 for(const name of ['tn9-xddtr-9','tn9-daytam-4','tn9-haidtr-8']){
  const svg=read(byName(name).replacement);
  assert.equal((svg.match(/data-equality-count="1"/g)||[]).length,2,name);
  assert.equal((svg.match(/data-equality-count="2"/g)||[]).length,2,name);
 }
});

test('intentional error-finding figure keeps the incorrect line used in the question',()=>{
 const r=byName('tn9-oniv-parabol-3');
 assert.equal(r.facts.intentionalIncorrectLine,true);
 assert.deepEqual(r.facts.curves,['x*x','-2*x']);
 const sheet=sheets.find(s=>JSON.stringify(s).includes(r.replacement));
 const q=sheet.questions.find(q=>q.prompt.includes(r.replacement));
 assert.ok(q.solution.includes('y=-2x'));
 assert.ok(q.answer.includes('y=2x'));
});

test('reconstructed shaded regions yield the areas in the worked solutions',()=>{
 const integrate=(fn,a,b,n=20000)=>{let s=0;for(let i=0;i<n;i++)s+=fn(a+(i+.5)*(b-a)/n);return s*(b-a)/n;};
 const a=integrate(x=>Math.abs(2*(x+2)*(x+1)*(x-1)),-2,1);
 const b=integrate(x=>Math.sqrt(2-x*x)-(2*x*x-1),-1,1);
 assert.ok(Math.abs(a-37/6)<1e-6);
 assert.ok(Math.abs(b-(5/3+Math.PI/2))<1e-6);
 const p=byName('tn9-sbtcd-bdt-tugiac').facts.points;
 const dot=(u,v)=>u[0]*v[0]+u[1]*v[1];
 assert.ok(Math.abs(dot([p.C[0]-p.H[0],p.C[1]-p.H[1]],[p.B[0]-p.A[0],p.B[1]-p.A[1]]))<1e-7);
});
