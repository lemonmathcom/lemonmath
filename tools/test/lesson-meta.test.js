const test = require('node:test');
const assert = require('node:assert/strict');
const { lessonMeta } = require('../lesson-meta');

function search(lang, title, description, count, grade = { n: 5 }, type) {
  const meta = Object.freeze({ title, description, minutes: 40, type });
  const rendered = { html: '<aside class="box box-example"></aside>'.repeat(count) };
  return lessonMeta(lang, { grade, content: { [lang]: { meta, rendered } } });
}

test('keeps topic and grade and counts only rendered examples', () => {
  assert.deepEqual(search('vi', 'Phân số', 'Em học cách cộng phân số.', 2), {
    title: 'Phân số (Toán lớp 5)', description: 'Cách cộng phân số. Xem 2 ví dụ.'
  });
  assert.deepEqual(search('en', 'Fractions', 'Learn to add fractions.', 1), {
    title: 'Fractions (Grade 5)', description: 'Add fractions. See 1 example.'
  });
});

test('avoids repeating exam labels and duration', () => {
  assert.deepEqual(search('en', 'SAT Math practice', 'A 40-minute paper.', 0,
    { exam: true, id: 'sat', en: 'SAT Math' }, 'test'), {
    title: 'SAT Math practice (40 min)', description: 'Try a 40-minute paper.'
  });
});

test('preserves long descriptions and does not promise examples on guides', () => {
  const text = 'Compare formats. '.repeat(9).trim();
  const result = search('en', 'University exams', text, 0, { exam: true, id: 'danh-gia-nang-luc' }, 'guide');
  assert.equal(result.description, 'Guide – ' + text);
  assert.equal(result.title, 'University exams');
});
