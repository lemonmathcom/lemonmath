'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { grades } = require('../../data/curriculum.json');
const chapters = require('../../data/why-chapters.json');
const stories = require('../../data/why-lessons.json');
const { show, menu } = require('../why-lessons');
const { esc } = require('../render');

test('stories match all school lessons, including review and mock tests', () => {
  const ids = grades.flatMap(g => g.chapters.flatMap(ch => ch.lessons.map(ls => ls.id)));
  assert.deepEqual(Object.keys(stories).sort(), ids.sort());
  for (const id of ids) assert.equal(stories[id].vi.length, stories[id].en.length, id);
});

for (const lang of ['vi', 'en']) {
  test(lang + ' questions are unique, with separate hints, worked steps and a conclusion', () => {
    const seen = new Set(Object.values(chapters).flat().map(s => s[lang][1]));
    for (const g of grades) for (const ch of g.chapters) {
      const index = menu(lang, ch.lessons, ls => '/' + ls.id + '/');
      for (const ls of ch.lessons) {
        const lines = stories[ls.id][lang];
        assert(lines.length >= 6 && lines.every(s => typeof s === 'string' && s.trim()), ls.id);
        assert(!seen.has(lines[0]), ls.id);
        seen.add(lines[0]);
        assert(index.includes('href="/' + ls.id + '/#wl-thuc-te"'), ls.id);
        const html = show(lang, ls, '../');
        assert(html.includes('id="wl-thuc-te"') && html.includes('href="../#thuc-te"'));
        assert.equal((html.match(/<details/g) || []).length, 2);
        assert.equal((html.match(/<li>/g) || []).length, lines.length - 3);
        for (const line of lines) assert(html.includes(esc(line)), ls.id);
      }
    }
  });
}

test('a missing story cannot silently ship', () => {
  assert.throws(() => show('vi', { id: 'missing' }, '../'), /Missing worked story/);
});

test('each translated pair uses the same numeric values', () => {
  const numbers = lines => [...new Set(lines.join(' ').match(/\d+/g) || [])].sort();
  for (const [id, item] of Object.entries(stories)) {
    assert.deepEqual(numbers(item.vi), numbers(item.en), id);
  }
});
