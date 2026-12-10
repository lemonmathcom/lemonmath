'use strict';
// node --test tools/test/word-preview.test.js — Word previews of the library (10/12/2026): the site, the conversion
// workflow (tools/xem-truoc/) and the preview endpoint (site/dropbox-preview.mjs) must agree on every R2 key.
const test = require('node:test');
const assert = require('node:assert');
const { wordPreviewJobs, dropboxPages, renderDropboxPage } = require('../library-dropbox.js');

test('every Word file has a preview job whose key the endpoint serves', async () => {
  const { serveDropboxPreview } = await import('../../site/dropbox-preview.mjs');
  const jobs = wordPreviewJobs();
  assert.ok(jobs.length > 1000);
  assert.equal(new Set(jobs.map((job) => job.key)).size, jobs.length);
  let asked;
  const bucket = { get: async (key) => { asked = key; return { body: null, size: 10, httpEtag: '"e"' }; } };
  for (const job of jobs) {
    assert.match(job.key, /^tai-lieu\/kho-dropbox-xem\/v2\/(?:sach|goc)\/.+\.docx?\.\d+\.pdf$/);
    assert.match(job.url, /^https:\/\/kho-goc\.lemonmath\.com\/tai-lieu\/kho-dropbox(?:-sach)?\//);
    const path = 'word/' + job.id;
    const url = 'https://lemonmath.com/api/dropbox-preview/' + path.split('/').map(encodeURIComponent).join('/');
    asked = undefined;
    const response = await serveDropboxPreview(new Request(url), bucket, null);
    assert.equal(response.status, 200, path);
    assert.equal(asked, job.key, path);
  }
});

test('folder pages link Word and PDF files to the viewer, without a quick-preview button', () => {
  const pages = dropboxPages('vi', { exam: 'vi/kho-de-thi', library: 'vi/tai-lieu' }).filter((page) => page.files);
  let word = 0, pdf = 0;
  for (const page of pages) {
    const html = renderDropboxPage('vi', page);
    assert.doesNotMatch(html, /dropbox-preview-trigger|Xem nhanh/);
    for (const row of html.matchAll(/<li data-dropbox-preview="([^"]+)" data-preview-kind="([^"]+)" data-preview-size="([^"]+)"><a href="[^"]+" data-preview-open/g)) {
      if (row[1].startsWith('word/')) { word++; assert.equal(row[2], 'Word'); } else pdf++;
      assert.match(row[3], /^[\d.,]+ (?:KB|MB)$/);
    }
  }
  assert.ok(word > 1000 && pdf > 100, `${word} Word, ${pdf} PDF`);
});

test('the conversion workflow makes exactly the previews the site asks for', () => {
  const { execFileSync } = require('node:child_process');
  const path = require('node:path');
  const listed = JSON.parse(execFileSync(process.execPath, [path.join(__dirname, '../xem-truoc/danh-sach.js')], { maxBuffer: 64 * 1024 * 1024 }));
  assert.deepStrictEqual(listed, wordPreviewJobs());
});
