'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { marked } = require('marked');
const katex = require('katex');
const { render } = require('../render');

function article(lang, file) {
  const text = fs.readFileSync(path.join(__dirname, '../../content', lang, file + '.md'), 'utf8')
    .replace(/^---[\s\S]*?\n---\s*/, '');
  const result = render(text, { marked, katex, lang, foldHints: file === 'history-challenges', warn: assert.fail });
  return { ...result, text };
}

test('Each challenge has a source, a lesson and a working link in both directions', () => {
  for (const lang of ['vi', 'en']) {
    const main = article(lang, 'history-of-maths');
    const tasks = article(lang, 'history-challenges');
    const dir = lang === 'vi' ? 'thu-thach/' : 'challenges/';
    assert.equal(tasks.headings.length, 8);
    const sections = tasks.html.split('<section class="print-answers"')[0].split('<h2 id="').slice(1);
    const lessons = new Set();
    for (const [i, { id }] of tasks.headings.entries()) {
      assert.ok(main.html.includes('href="' + dir + '#' + id + '"'), id);
      const part = sections[i];
      const context = part.match(/href="\.\.\/#([^"]+)"/);
      assert.ok(context && main.headings.some(h => h.id === context[1]), id);
      const lesson = [...part.matchAll(/href="lesson:([^"]+)"/g)];
      assert.equal(lesson.length, 1);
      lessons.add(lesson[0][1]);
      assert.match(part, /href="https:\/\/(mathshistory\.st-andrews\.ac\.uk|mathcs\.clarku\.edu)\//);
      assert.equal(part.match(/<details class="ex-sol folded-hint">/g)?.length, 1);
      assert.equal(part.match(/<details class="ex-sol">/g)?.length, 1);
    }
    assert.equal(lessons.size, 8);
    assert.equal(tasks.html.match(/class="pa-item"/g)?.length, 8);
    assert.doesNotMatch(main.html, /folded-hint/);
  }
});

test('The two languages use the same numbers, sources, lesson IDs and formulae', () => {
  const extract = lang => article(lang, 'history-challenges').text.split(/^## /m).slice(1)
    .map(s => s.replace(/\(\.\.\/#.*?\)/g, '').replaceAll('\\div', ':').replace(/(\d),(\d)/g, '$1.$2')
      .match(/https:[^)]+|lesson:[^)]+|\$[^$]+\$|\d+/g));
  assert.deepEqual(extract('vi'), extract('en'));
});

test('Recompute the eight answers and check them against both editions', () => {
  const range = n => Array.from({ length: n }, (_, i) => i + 1);
  const length = range(105).filter(d => 252 % d === 0 && 105 % d === 0).at(-1);
  const primes = range(50).filter(n => range(n).filter(d => n % d === 0).length === 2);
  const pebbles = range(105).find(n => n % 3 === 2 && n % 5 === 3 && n % 7 === 2);
  const balance = 45 - 3 * 18;
  const upper = 70 * 22 / 7;
  const lowerNumerator = 70 * 223;
  let row = [1];
  for (let i = 0; i < 5; i++) row = [0, ...row].map((n, j) => n + (row[j] || 0));
  const bWins = ['AA', 'AB', 'BA', 'BB'].filter(pair => !pair.includes('A')).length;
  const answers = [
    [length, 252 / length + 105 / length],
    [primes.length, primes.slice(0, -1).join(', '), primes.at(-1)],
    ['\\frac12+\\frac13', '\\frac' + (6 / 2 + 6 / 3) + '6'],
    [pebbles],
    [balance, balance + 18],
    [lowerNumerator, upper, '\\frac{' + (upper * 71 - lowerNumerator) + '}{71}'],
    [row.join(', '), row[2]],
    [24 * (4 - bWins) / 4, 24 * bWins / 4]
  ];
  for (const lang of ['vi', 'en']) {
    const solutions = article(lang, 'history-challenges').text.split('::solution').slice(1).map(x => x.split(':::')[0]);
    answers.forEach((values, i) => values.forEach(value => assert.ok(solutions[i].includes(String(value)), lang + ' #' + (i + 1) + ' missing ' + value)));
  }
});
