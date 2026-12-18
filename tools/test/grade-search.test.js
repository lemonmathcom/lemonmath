'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const script = fs.readFileSync(path.join(__dirname, '../../assets/site.js'), 'utf8');
const start = script.indexOf('var fold =', script.indexOf("var box = $('.searchbox')"));
const end = script.indexOf('var load = function', start);
function search(isVi, rows) {
  const { fold, titleHits, searchTerms } = vm.runInNewContext(
    script.slice(start, end) + '\n({fold, titleHits, searchTerms})', { isVi });
  const index = rows.map(r => ({ ...r, titleKey: fold(r.t), k: fold(r.t + ' ' + r.s) }));
  return q => Array.from(titleHits(index, searchTerms(fold(q))), r => r.u);
}

test('grade aliases and exact grade boundaries', () => {
  for (const vi of [true, false]) {
    const rows = [10, 11, 12, 1, 5].map(n => ({ t: (vi ? 'Lớp ' : 'Grade ') + n, s: '', u: (vi ? 'lop-' : 'grade-') + n }));
    const find = search(vi, rows);
    assert.deepEqual(find(vi ? 'toan lop 1' : 'grade 1 math'), [rows[3].u]);
    assert.deepEqual(find(vi ? 'Toán  lớp5' : 'Maths Grade 5'), [rows[4].u]);
  }
});

test('exact titles beat partial and context matches, duplicate URLs appear once', () => {
  const rows = ['Quy tắc', 'Đạo hàm cấp hai', 'Đạo hàm', 'Đạo hàm'].map((t, i) =>
    ({ t, s: 'Lớp 11 · Đạo hàm', u: 'lop-11/' + Math.min(i, 2) }));
  const find = search(true, rows);
  assert.deepEqual(find('dao ham lop 11'), ['lop-11/2', 'lop-11/1', 'lop-11/0']);
  assert.deepEqual(find('đạo hàm lớp 1'), []);
});

// Set OUT_DIR to run against a freshly generated site as well.
if (process.env.OUT_DIR) for (const vi of [true, false]) {
  test('grade HTML and search destinations ' + (vi ? 'vi' : 'en'), () => {
    const base = path.resolve(__dirname, '../..', process.env.OUT_DIR, vi ? 'vi' : '');
    const rows = JSON.parse(fs.readFileSync(path.join(base, 'search-index.json')));
    const find = search(vi, rows);
    for (let n = 1; n <= 12; n++) {
      const dir = (vi ? 'lop-' : 'grade-') + n;
      const html = fs.readFileSync(path.join(base, dir, 'index.html'), 'utf8');
      assert.equal(find(vi ? 'toan lop ' + n : 'grade ' + n + ' math')[0], dir);
      assert.equal(html.match(/<h1\b/g)?.length, 1);
      assert.ok(html.includes('<h1>' + (vi ? 'Toán lớp ' + n : 'Grade ' + n + ' Maths') + '</h1>'));
      assert.ok(html.includes('BreadcrumbList'));
      for (const [lang, slug] of [['en', 'grade-'], ['vi', 'vi/lop-']]) {
        assert.ok(html.includes('hreflang="' + lang + '" href="https://lemonmath.com/' + slug + n + '/"'));
      }
      const jump = html.match(/<details class="chapter-jump">([\s\S]*?)<\/details>/)?.[1];
      assert.ok(jump, dir);
      for (const [, href] of jump.matchAll(/href="([^"]+)"/g)) {
        assert.ok(fs.existsSync(path.join(base, dir, href, 'index.html')), dir + '/' + href);
        if (/(on-tap|review)\/$/.test(href)) assert.ok(rows.some(r => r.u + '/' === dir + '/' + href));
      }
    }
    if (vi) assert.equal(find('dao ham lop 11')[0], 'lop-11/derivatives');
  });
}
