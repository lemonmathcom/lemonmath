const test = require('node:test'), assert = require('node:assert/strict'), note = require('../../assets/week-note');
const t = Date.UTC(2026,11,16), index = { a:{title:'Vectors'}, b:{title:'Circles'} };
const run = (g, mistakes = [], lang = 'vi') => note({log:g ? [{l:'a',g,m:10,t}] : []},index,mistakes,t,'An',lang);
test('Empty',()=>assert.match(run(), /thử chọn/));
test('Good',()=>assert.match(run(9), /Làm tốt · Vectors/));
test('Revisit',()=>assert.match(run(6), /Cùng ôn · Vectors/));
test('Unresolved only',()=>{
  assert.match(run(9,[{l:'b'}]),/Cùng ôn · Circles/);
  assert.doesNotMatch(run(9,[{l:'b',fixed:t}]),/Circles/);
});
test('English, three different questions',()=>{
  const s=run(8,[],'en');
  assert.match(s,/Strengths · Vectors/);
  assert.equal(new Set(s.split('\n').filter(x=>x.startsWith('•'))).size,3);
  assert.ok(s.split(/\s+/).length<120);
});
