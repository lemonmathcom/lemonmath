// node --test tools/test/newsletter.test.js — the mail files in newsletters/ (tools/newsletter.js, 13/12/2026)
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { parseMail } = require('../newsletter.js');

test('the template parses, with both languages', () => {
  const m = parseMail(fs.readFileSync(path.join(__dirname, '..', '..', 'newsletters', '_mau.md'), 'utf8'), '_mau.md');
  assert.ok(m.subject_vi && m.body_vi && m.subject_en && m.body_en);
  assert.equal(m.grade, null);
  assert.ok(!m.body_vi.includes('English'));
});

test('a grade, Vietnamese only, and the mistakes it catches', () => {
  const m = parseMail('---\nsubject: Đề mới\ngrade: 9\n---\nXem: https://lemonmath.com/vi/lop-9/\n', 'a.md');
  assert.equal(m.grade, 9);
  assert.equal(m.body_en, '');
  assert.throws(() => parseMail('Không có phần đầu', 'b.md'), /---/);
  assert.throws(() => parseMail('---\ngrade: 13\nsubject: x\n---\nhi', 'c.md'), /grade/);
  assert.throws(() => parseMail('---\nsubject: x\n---\n[bấm](https://lemonmath.com/)', 'd.md'), /đường dẫn/);
  assert.throws(() => parseMail('---\nsubject: x\n---\n', 'e.md'), /nội dung/);
});
