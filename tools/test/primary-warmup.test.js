'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {grades} = require('../../data/curriculum');
const {parseQuiz} = require('../render');

function lessonsOf(n) {
  return grades[n-1].chapters.flatMap(c => c.lessons.map(l => l.id));
}
function read(lang, n, id) {
  return fs.readFileSync('content/'+lang+'/g'+n+'/'+id+'.md','utf8').replace(/\r/g,'');
}
function arithmetic(expression) {
  // Multiplication and division before addition. No evaluation of source code.
  const parts = expression.replaceAll('\\times','*').replace(/\s/g,'').match(/[+-]?\d+(?:[*:]\d+)*/g);
  return parts.reduce((sum, term) => {
    const [first, ...rest] = term.split(/(?=[*:])/);
    return sum + rest.reduce((value, part) => part[0] === '*' ? value * +part.slice(1) : value / +part.slice(1), +first);
  },0);
}
for (const grade of [1,2]) {
  test('Grade '+grade+' • picture counts, quiz keys and elementary calculations agree', () => {
    let checked = 0;
    for (const id of lessonsOf(grade)) {
      const versions = ['vi','en'].map(lang => {
        const md = read(lang,grade,id);
        assert.match(md,/^young: true$/m,id);
        const pictures = [...md.matchAll(/^:::objects[^\n]*\n([\s\S]*?)^:::/gm)].map(m=>m[1].trim());
        const quiz = md.match(/^:::quiz kids\n([\s\S]*?)^:::/m);
        assert.ok(pictures.length && quiz,id);
        const items = parseQuiz(quiz[1]);
        assert.ok(items.length>=3 && items.length<=5,id);
        const teaching = md.split(':::quiz kids')[0];
        for (const [,formula] of teaching.matchAll(/\$([^$\n]+)\$/g)) {
          const clean = formula.replaceAll('\\times','*').replace(/\s/g,'');
          if (!/^\d+(?:[+*:-]\d+)*(?:=\d+(?:[+*:-]\d+)*)+$/.test(clean)) continue;
          const values = clean.split('=').map(arithmetic);
          for (const v of values) assert.equal(v,values[0],id+' '+formula);
          checked++;
        }
        return {pictures, keys:items.map(q=>[q.type,q.key])};
      });
      assert.deepEqual(versions[0],versions[1],id);
    }
    assert.ok(checked>30);
  });
}
test('Grade 9 • three bilingual warm-ups before the first quiz in every lesson', () => {
  for (const id of lessonsOf(9)) {
    const pair = ['vi','en'].map(lang => {
      const md = read(lang,9,id);
      assert.equal(md.split(':::warmup').length,2,id);
      const warm = md.split(':::quiz')[0].match(/^:::warmup\n([\s\S]*?)^:::/m);
      assert.ok(warm,id);
      assert.match(warm[1],/^(?:\? .+\n= .+\n){3}$/,id);
      return warm[1].replaceAll('{,}', '.').match(/\d+/g);
    });
    assert.deepEqual(pair[0],pair[1],id);
  }
});
test('One sock icon depicts one pair in both the example and the quiz', () => {
  for (const lang of ['vi','en']) {
    const first = read(lang,1,'addition-subtraction-facts-to-10');
    const second = read(lang,2,'two-times-table');
    assert.match(first,/^🧦 1 3$/m);
    assert.match(second,/^🧦 1 4$/m);
    const question = first.split(':::quiz kids')[1].split('\n\n')[0];
    const options = [...question.matchAll(/^([A-D])\. (🧦+)$/gmu)];
    const matching = options.filter(m => Array.from(m[2]).length === 3);
    assert.equal(matching.length,1);
    assert.equal(matching[0][1],question.match(/::key ([A-D])/)[1]);
  }
});
