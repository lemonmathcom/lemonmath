'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { libraryArchive, dropboxPages, dropboxDownloadUrl } = require('../library-dropbox');
const { renderLibrary } = require('../library');

for (const lang of ['vi','en']) {
  test('All library folder files are indexed once, including their previews: ' + lang, () => {
    const archive = libraryArchive(lang);
    const pages = dropboxPages(lang, { library:'resources', exam:'papers' });
    const links = pages.filter(p => p.section === 'library').flatMap(p => (p.files || []).map(f => dropboxDownloadUrl(f.path)));
    assert.deepEqual(archive.map(row => row[3]).sort(), links.sort());
    assert.equal(new Set(links).size, links.length);
    const html = renderLibrary(lang, '', '', '', '', '');
    assert.deepEqual(JSON.parse(html.match(/id="library-data">([^<]+)<\/script>/)[1]).archive, archive);
    assert.ok(html.includes('data-pick="lop"'));
    for (const p of pages.filter(p => p.movedTo && p.movedTo.includes('resources/'))) {
      assert.ok(pages.some(item => item.dir === p.movedTo && item.files?.length));
    }
  });
}
test('Reviewed worksheets and lesson plans are routed to the correct folders', () => {
  const rows = libraryArchive('vi');
  // 17/12/2026 the owner had every lesson plan, teaching plan and book removed from the library ("Gỡ hết và xóa bỏ"):
  // these folders stay empty, so a new import that lands there fails here instead of going online.
  assert.ok(!rows.some(([, k]) => ['giao-an-bai-giang', 'ke-hoach-day-hoc', 'sach-tham-khao'].includes(k)));
  assert.ok(rows.some(([g,k,t]) => g === 10 && /Khái niệm vectơ và ứng dụng/.test(t)));
  for (const [g,k,t] of rows) {
    if (g > 0 && g <= 5) assert.doesNotMatch(t,/đạo hàm|tích phân|hình chóp|mặt cầu|vect[oơ]|mặt phẳng|cấp số cộng/i);
    if (/Giáo án Toán/.test(t)) assert.equal(k,'giao-an-bai-giang');
  }
});

test('folder pages list each file by its link alone, without size or description', () => {
  const { renderDropboxPage } = require('../library-dropbox');
  for (const lang of ['vi', 'en']) {
    for (const page of dropboxPages(lang, { library:'resources', exam:'papers' })) {
      if (!page.files) continue;
      const list = renderDropboxPage(lang, page).split('dropbox-archive-files">')[1].split('</ul>')[0];
      const rows = list.split('<li').slice(1);
      assert.equal(rows.length, page.files.length);
      for (const row of rows) {
        const text = row.slice(row.indexOf('>') + 1).replace(/<a [^>]*>.*?<\/a>/g, '').replace(/<[^>]+>/g, '').trim();
        assert.equal(text, '', page.dir + ': ' + text);
      }
    }
  }
});
