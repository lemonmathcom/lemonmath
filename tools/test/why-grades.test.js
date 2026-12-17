'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const stories = require('../../data/why-grades.json');
const { grades } = require('../../data/curriculum.json');
const { render, storyId } = require('../why-maths');

function gcd(a, b) { return b ? gcd(b, a % b) : a; }
const expected = [
  8 - 5, 20 - 8 - 7, 2 * (12 + 8), 36 - 36 / 3 - 36 / 4, 60 * 30 * (40 - 5) / 1000,
  gcd(48, 60), 320 * 6 / 4, Math.hypot(8, 6), 24 - 2 * 10,
  [22, 18, 70, 21, 23, 20, 22].sort((a,b) => a-b)[3],
  400 - Array.from({length:15}, (_,i)=>12+2*i).reduce((a,b)=>a+b), 20 ** 2 / 8
];
test('one story and a matching lesson in every grade', () => {
  assert.deepEqual(stories.map(s=>s.grade), Array.from({length:12}, (_,i)=>i+1));
  for (const s of stories) {
    const g = grades.find(g=>g.n === s.grade);
    assert(g.chapters.some(c=>c.lessons.some(l=>l.id === s.lesson)), s.lesson);
  }
});
for (const lang of ['vi','en']) {
  test(lang + ' has complete reasoning and independently verified choices', () => {
    const {body} = render(lang, '/parents/', id=>'/' + id + '/');
    for (const s of stories) {
      const c = s[lang];
      const id = storyId(lang, s.grade);
      assert(body.includes('id="' + id + '"'));
      assert(body.includes('href="#' + id + '"'));
      assert(body.includes('href="/' + s.lesson + '/"'));
      assert.equal(new Set(c.choices).size,3);
      assert.equal(c.feedback.length,3);
      assert(c.steps.length >= 3);
      assert([c.question,c.hint,...c.steps,c.why,c.practice,c.solution,...c.feedback].every(x=>x.trim()));
      assert.equal(parseInt(c.choices[s.answer],10), expected[s.grade-1]);
    }
  });
}
test('both languages use the same numbers in the problem, choices and practice', () => {
  const numbers = s => (s.match(/\d+/g)||[]).sort();
  for (const s of stories) {
    for(const key of ['question','practice','choices']) {
      assert.deepEqual(numbers(String(s.vi[key])), numbers(String(s.en[key])), s.grade + ' ' + key);
    }
  }
});
