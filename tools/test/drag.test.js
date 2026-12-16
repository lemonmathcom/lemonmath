const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs');
const figures = require('../figures'), calc = require('../../assets/drag');
const ids = 'linear-inequality-two-variables systems-linear-inequalities trig-ratios-0-180 vector-sum-difference scalar-multiplication dot-product sign-of-quadratic equation-of-a-line circles conic-sections'.split(' ');
for (const id of ids) test('Unchanged print SVG for ' + id, () => {
  for (const lang of ['vi', 'en']) {
    const s = fs.readFileSync('content/'+lang+'/g10/'+id+'.md','utf8').replace(/\r/g,'');
    const [,type,body] = s.match(/^:::(graph|diagram).*\n(drag: .*\n[\s\S]*?)^:::$/m);
    const svg = body => figures[type](body, {lang,uid:0,cls:'fig'}).match(/<svg[\s\S]*?<\/svg>/)[0];
    assert.equal(svg(body),svg(body.slice(body.indexOf('\n')+1)));
  }
});
test('Invalid drag',()=>assert.throws(()=>figures.graph('drag: huh',{}),/drag/));
const cases = {
  half:[[[1,2],[true]], [[3,1],[false]], [[-1,3],[true]]],
  system:[[[0,0],[true,true,true,true]], [[3,2],[true,true,false,true]], [[4,-1],[true,false,true,false]]],
  trig:[[[0,1],[1,0,null]], [[1,0],[0,1,0]], [[-.6,.8],[.8,-.6,-4/3]]],
  sum:[[[0,0],[1,0,-1,0]], [[1,2],[2,2,0,2]], [[-1,3],[0,3,-2,3]]],
  scale:[[[1,2],[2,4]], [[-1,0],[-2,0]], [[0,0],[0,0]]],
  dot:[[[1,0],[1,0]], [[0,1],[0,90]], [[-2,0],[-2,180]]],
  sign:[[[1,-5,6],[2,3]], [[-1,0,0],[0]], [[1,0,1],[]]],
  line:[[[1,2],[2,0,-2]], [[-1,0],[0,2,0]], [[0,3],[3,1,-3]]],
  circle:[[[1,2],[4]], [[-1,0],[4]], [[0,3],[10]]],
  ellipse:[[[5,0],[9,1]], [[0,3],[5,5]], [[-5,0],[1,9]]]
};
for (const [kind, rows] of Object.entries(cases)) test(kind+' · three positions',()=>{
  for(const [a,expected] of rows){
    const actual=calc(kind,a,[1,0],kind==='sign'?a:[2]);
    assert.equal(actual.length,expected.length);
    actual.forEach((x,i)=>assert.ok(typeof x==='number'?Math.abs(x-expected[i])<1e-7:x===expected[i]));
  }
});
