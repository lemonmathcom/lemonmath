'use strict';
// Synthetic data is passed in memory only. Never create a production paper.
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), os=require('node:os');
const render=require('./render');
const out=fs.mkdtempSync(path.join(os.tmpdir(),'hn18-check-'));
const make=(grade,count,code='')=>({
  grade,count,code,updated:'2026-12-18T'+(grade===5?'14:45':'15:35')+':00+07:00',
  links:['https://example.org/'],sourceChecked:true,
  questions:Array.from({length:count},(_,i)=>({label:'Câu '+(i+1),question:'Xét 1 < 2',answer:'2',recheck:'2',solution:'Bài kiểm thử.',checked:true}))
});
const p=make(5,8), nine=make(9,5), twelve=make(12,22,'001');
const run=(...a)=>render(out,'',a);
Date.now=()=>Date.parse('2026-12-18T15:34:59+07:00');
assert.throws(()=>run(nine));
Date.now=()=>Date.parse(nine.updated);
for(const patch of [{grade:12},{count:2},{sourceChecked:false},{updated:'2026-12-18T14:44:59+07:00'},
  {count:1,questions:[{...p.questions[0],recheck:'3'}]},{count:1,questions:[{...p.questions[0],checked:false}]},
  {count:2,questions:[p.questions[0],p.questions[0]]}]) assert.throws(()=>run({...p,...patch}));
assert.throws(()=>run(p,p));
run(p,nine,twelve);
for(const d of ['5','9','12/001']){
  const html=fs.readFileSync(path.join(out,'vi/on-hk1/ha-noi-2026/',d,'index.html'),'utf8');
  assert(html.includes('&lt;') && html.includes('href="#c0"') && html.includes('tham khảo'));
}
console.log('Release windows, grade pages and invalid data tests passed');
