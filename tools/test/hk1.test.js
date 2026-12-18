'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const review = require('../hk1');

test('only the original HKI guide is indexable and each quiz keeps its channel', async t => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'lemon-hk1-'));
  t.after(() => fs.rmSync(out, { recursive: true, force: true }));
  const dir = await review(out, '', 'https://example.org');
  assert.equal(dir, 'vi/on-hk1');
  const read = slug => fs.readFileSync(path.join(out, dir, slug, 'index.html'), 'utf8');
  const html = read('');
  assert.match(html, /rel="canonical" href="https:\/\/example\.org\/vi\/on-hk1\/"/);
  assert.doesNotMatch(html, /noindex/i);
  assert.match(html, /name="description"/);
  assert.equal(html.match(/<details>/g).length, 6);
  for (const grade of [5, 9, 12]) {
    assert.ok(html.includes('href="/vi/on-hk1/' + grade + '/"'));
    assert.ok(html.includes('id="lop-' + grade + '"'));
  }
  for (const channel of ['', 'gv/', 'qr/', 'nhom-1/', 'nhom-2/', 'nhom-3/', 'nhom-4/', 'nhom-5/']) {
    if (channel) assert.match(read(channel), /name="robots" content="noindex"/);
    for (const grade of [5, 9, 12]) {
      const slug = channel + grade + '/';
      const quiz = read(slug);
      assert.match(quiz, /name="robots" content="noindex"/);
      assert.match(read(slug + 'giai/'), /name="robots" content="noindex"/);
      for (const other of [5, 9, 12]) {
        assert.ok(quiz.includes('href="/vi/on-hk1/' + channel + other + '/"'));
      }
    }
  }
});
