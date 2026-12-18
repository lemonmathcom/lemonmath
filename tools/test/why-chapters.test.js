'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { grades } = require('../../data/curriculum.json');
const cases = require('../../data/why-chapters.json');
const { examples, links } = require('../why-chapters');
const { esc } = require('../render');

test('every school chapter has two distinct bilingual stories', () => {
  const ids = grades.flatMap(g => g.chapters.map(ch => ch.id));
  assert.deepEqual(Object.keys(cases).sort(), ids.sort());
  for (const lang of ['vi', 'en']) {
    const questions = new Set();
    for (const id of ids) {
      assert.equal(cases[id].length, 2, id);
      for (const story of cases[id]) {
        assert.equal(story.vi.length, story.en.length, id);
        const lines = story[lang];
        assert(lines.length >= 7 && lines.every(x => typeof x === 'string' && x.trim()), id);
        assert(!questions.has(lines[1]), id);
        questions.add(lines[1]);
      }
    }
  }
});

for (const lang of ['vi', 'en']) {
  test(lang + ' chapter directory, hints, worked steps and return links', () => {
    for (const grade of grades) {
      const menu = links(lang, grade.chapters, ch => '/' + ch.id + '/');
      for (const ch of grade.chapters) {
        assert(menu.includes('href="/' + ch.id + '/#thuc-te"'));
        const html = examples(lang, { ...ch, grade }, '/back/');
        assert(html.includes('id="thuc-te"') && html.includes('href="/back/"'));
        assert.equal((html.match(/<details/g) || []).length, 6);
        assert.equal((html.match(/class="wc-result"/g) || []).length, 2);
        for (const story of cases[ch.id]) {
          for (const s of story[lang]) assert(html.includes(esc(s)), ch.id);
        }
      }
    }
  });
}
