'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { gradeMeta, chapterMeta } = require('../curriculum-meta');
const { grades } = require('../../data/curriculum.json');

for (const count of [0, 9999]) {
  test('unique bilingual grade and chapter metadata with ' + count + ' practice questions', () => {
    const titles = new Set(), descriptions = new Set();
    function verify({ title, description }) {
      assert.ok(title.length && title.length <= 62, title);
      assert.ok(description.length && description.length <= 160, description);
      assert.doesNotMatch(title + description, /undefined|NaN|…|<[^>]*>/);
      assert.ok(!titles.has(title), title);
      assert.ok(!descriptions.has(description), description);
      titles.add(title);
      descriptions.add(description);
    }
    for (const lang of ['vi', 'en']) for (const g of grades) {
      const total = g.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
      verify(gradeMeta(lang, g, total));
      for (const ch of g.chapters) {
        const meta = chapterMeta(lang, { ...ch, grade: g }, count);
        verify(meta);
        if (!count) assert.doesNotMatch(meta.description, /câu luyện tập|practice questions/);
        if (lang === 'en') assert.doesNotMatch(meta.description, /\b1 lessons\b/);
      }
    }
  });
}

test('preserve the two previously published Vietnamese examples', () => {
  const g = grades.find(g => g.n === 5);
  assert.equal(gradeMeta('vi', g, 40).title, 'Toán lớp 5: bài học và bài tập có lời giải');
  const grade = grades.find(g => g.n === 11);
  const chapter = grade.chapters.find(c => c.id === 'derivatives');
  const meta = chapterMeta('vi', { ...chapter, grade }, 418);
  assert.equal(meta.title, 'Đạo hàm lớp 11: quy tắc tính, bài tập có lời giải');
  assert.match(meta.description, /418 câu hỏi/);
});
