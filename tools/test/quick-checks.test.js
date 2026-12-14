'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { copy, chapter, lesson, study, identities } = require('../quick-checks.js');
const curriculum = require('../../data/curriculum.json');
const keys = {
  'squares-identities': 1, 'cubes-of-sums-differences': 2, 'factorising-polynomials': 0,
  'lowest-common-multiple': 1, 'evidence-based-revision': 2, 'revision-plan': 0,
  'error-log': 1, 'exam-day-strategy': 1, 'calculator-skills': 2, 'calm-under-pressure': 0
};
const ids = new Set([...curriculum.grades, ...curriculum.exams].flatMap(g =>
  (g.chapters || []).flatMap(ch => (ch.lessons || []).map(ls => ls.id))));
function href(id) {
  assert.ok(ids.has(id), id);
  return '../' + id + '/';
}

for (const lang of ['vi', 'en']) {
  const t = copy[lang];
  test(lang + ' checks use reviewed keys, feedback and working lesson IDs', () => {
    assert.deepEqual(Object.keys(t.checks).sort(), Object.keys(keys).sort());
    for (const [id, q] of Object.entries(t.checks)) {
      assert.ok(ids.has(id));
      assert.equal(q.answer, keys[id]);
      assert.equal(q.to, copy.en.checks[id].to);
      assert.notEqual(id, q.to);
      assert.equal(q.options.length, 3);
      assert.equal(new Set(q.options.map(o => o[0])).size, 3);
      assert.ok(q.description.length <= 160);
      for (const text of [q.title,q.question,q.description,q.follow,q.solution,q.link,...q.options.flat()]) {
        assert.ok(text.trim().length);
      }
      const html = lesson(lang, id, href);
      assert.equal(html.split('<strong>' + t.right + '</strong>').length - 1, 1);
      assert.equal(html.split('<strong>' + t.retry + '</strong>').length - 1, 2);
      assert.ok(html.includes('href="' + href(q.to) + '"'));
      assert.doesNotMatch(html, /<script|data-quiz|data-lesson=|<form|undefined/);
    }
    assert.equal(lesson(lang, 'vector-sum-difference', href), '');
    assert.equal(chapter(lang, 'vectors', href), '');
  });
  test(lang + ' study menu covers all six lessons and each formula has an example', () => {
    const skills = curriculum.exams.find(e => e.id === 'study-skills').chapters[0].lessons;
    assert.deepEqual(Object.keys(t.skills).sort(), skills.map(s => s.id).sort());
    const menu = study(lang, href);
    for (const s of skills) assert.ok(menu.includes(href(s.id) + '#quick-check'));
    assert.equal(t.names.length, 7);
    const table = chapter(lang, 'g8-special-identities', href);
    assert.equal(identities.length, 7);
    for (const [lhs, rhs, example] of identities) {
      assert.ok(table.includes(lhs + ' = ' + rhs));
      assert.ok(table.includes(example));
    }
    assert.equal(table.split('#quick-check').length - 1, 8);
  });
}
test('The light sequences agree at 8 and 20, never with the odd offset', () => {
  const shared = offset => Array.from({length: 21}, (_, i) => i)
    .filter(n => n >= offset && n % 4 === 0 && (n - offset) % 6 === 0);
  assert.deepEqual(shared(0), [0, 12]);
  assert.deepEqual(shared(1), []);
  assert.deepEqual(shared(2), [8, 20]);
  for (const t of Object.values(copy)) {
    const q = t.checks['lowest-common-multiple'];
    assert.match(q.options[q.answer][0], /\b8\b/);
    assert.match(q.options[q.answer][1], /20/);
  }
});
