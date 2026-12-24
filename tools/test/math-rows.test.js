// How a formula too wide for a phone is cut into lines (assets/site.js, "math rows").
// Run: node --test tools/test/math-rows.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../../assets/site.js'), 'utf8');
const code = src.slice(src.indexOf('/* math rows: start'), src.indexOf('/* math rows: end */'));
const mathRows = new Function(code + '\nreturn mathRows;')();
const all = (tex) => mathRows(tex).map((rows) => rows.map((r) => r.join(' & ')));
const ways = (tex) => all(tex).filter((rows) => !rows.some((r) => r.startsWith('\\quad '))); // without the last resort, tested below

test('two statements part between them, each keeps its ⇒ (the example the owner sent, 24/12/2026)', () => {
  const w = ways('x=0 \\Rightarrow y=-3, \\qquad y=0\\Rightarrow x=1.');
  assert.deepEqual(w[0], ['x=0 \\Rightarrow y=-3,', 'y=0\\Rightarrow x=1.']);
  assert.deepEqual(w[1], ['x=0', '\\Rightarrow y=-3,', 'y=0', '\\Rightarrow x=1.']);
  assert.equal(w.length, 2); // one "=" in each line already: nothing finer
});
test('a chain of equalities is lined up at "="', () => {
  assert.deepEqual(ways('S=a+b=3+4=7'), [['S & =a+b', ' & =3+4', ' & =7']]);
  assert.deepEqual(ways('3\\cdot 0-0=0\\ge 3 \\quad \\text{(sai)}.'), [['3\\cdot 0-0 & =0', ' & \\ge 3 \\quad \\text{(sai)}.']]);
});
test('⇔ comes before "="', () => {
  const w = ways('5t^2=45\\Leftrightarrow t^2=9\\Leftrightarrow t=3\\ \\text{ hoặc }\\ t=-3.');
  assert.deepEqual(w[0], ['5t^2=45\\Leftrightarrow t^2=9\\Leftrightarrow t=3', '\\text{ hoặc }\\ t=-3.']);
  assert.deepEqual(w[1], ['5t^2=45', '\\Leftrightarrow t^2=9', '\\Leftrightarrow t=3', '\\text{ hoặc }\\ t=-3.']);
});
test('a double inequality, a list of values and a set stay whole', () => {
  assert.deepEqual(ways('V(x)=x(30-2x)^2,\\qquad 0<x<15.')[0], ['V(x)=x(30-2x)^2,', '0<x<15.']);
  assert.deepEqual(ways('-1<x-2<3\\Leftrightarrow 1<x<5'), [['-1<x-2<3', '\\Leftrightarrow 1<x<5']]);
  assert.deepEqual(ways('u=v=1, 2, 3'), [['u & =v', ' & =1, 2, 3']]);
  assert.deepEqual(ways('x=1,234=y'), [['x & =1,234', ' & =y']]);
  assert.deepEqual(ways('E=\\{x\\mid x\\ne0, x\\le10\\}'), []);
});
test('half-open intervals and \\left … \\right count as one bracket', () => {
  assert.deepEqual(ways('x\\le 3\\Leftrightarrow x-3\\le 0,\\quad S=(-\\infty; 3]')[0], ['x\\le 3\\Leftrightarrow x-3\\le 0,', 'S=(-\\infty; 3]']);
  assert.deepEqual(ways('A=\\left(\\frac{1}{2}=\\frac12\\right)=B'), [['A & =\\left(\\frac{1}{2}=\\frac12\\right)', ' & =B']]);
});
test('one relation, systems and broken brackets are left alone', () => {
  for (const tex of ['a+b=c', '\\begin{cases}x=1\\\\y=2\\end{cases}=0=0', 'a=(b=c=d', '\\Leftrightarrow f(x)<g(x)']) assert.deepEqual(ways(tex), []);
});
test('last resort: a long left side stands on a line of its own, also in steps the writer lined up', () => {
  assert.deepEqual(all('S=a+b=3+4').at(-1), ['S', '\\quad =a+b', '\\quad =3+4']);
  assert.deepEqual(all('\\begin{aligned}(x+4)(x-3)&=x^2-3x+4x-12 \\\\ &=x^2+x-12.\\end{aligned}').at(-1),
    ['(x+4)(x-3)', '\\quad =x^2-3x+4x-12', '\\quad =x^2+x-12.']);
  assert.deepEqual(all('\\begin{aligned}&(1; 2): 4\\le5\\\\ &(3; 1): 7\\le5\\end{aligned}'), []);
  assert.deepEqual(all('\\begin{aligned}a&=b&c&=d\\end{aligned}'), []);
  // a list the writer lined up stays as written: each left side belongs with its own right side
  assert.deepEqual(all('\\begin{aligned}(1; 2)&:\\ 2\\cdot 1+2=4\\le 5\\\\ (3; 1)&:\\ 2\\cdot 3+1=7\\le 5\\end{aligned}'), []);
  assert.deepEqual(all('\\begin{aligned}x_1&=a+b\\\\ x_2&=a-b\\end{aligned}'), []);
});
