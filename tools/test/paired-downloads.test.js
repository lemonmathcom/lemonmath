'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { PDFDocument } = require('pdf-lib');
const { unzipSync, strFromU8 } = require('fflate');
const { prepare } = require('../paired-downloads');

test('one PDF or Word per public paper, preserving both originals and the full pack', async t => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'paired-papers-'));
  t.after(() => fs.rmSync(out, { recursive: true, force: true }));
  const dir = '/assets/de-kiem-tra/dd10-2026-hk1/';
  const src = path.join(__dirname, '../..', dir);
  const dest = path.join(out, dir);
  fs.mkdirSync(dest, { recursive: true });
  const original = ['HS-02.docx', 'HS-02.pdf', 'GV-02.docx', 'GV-02.pdf'];
  for (const name of original) fs.copyFileSync(path.join(src, name), path.join(dest, name));
  const pack = '<details><summary>Tải trọn bộ 3 đề · Word, PDF và ZIP</summary><h3>Bản tổng hợp</h3><p>' +
    '<a class="btn btn-ghost" href="' + dir + 'HS-Tong-hop.pdf" download>Học sinh · PDF</a> <a class="btn btn-ghost" href="' + dir + 'GV-Tong-hop.pdf" download>Giáo viên · PDF</a> ' +
    '<a class="btn btn-ghost" href="' + dir + 'GV-Tong-hop.docx" download>Giáo viên · Word</a></p><h3>Tệp ZIP</h3><p><a class="btn btn-ghost" href="' + dir + 'GV-pdf.zip" download>Giáo viên · PDF (.zip)</a></p></details>' +
    '<p><a class="btn btn-ghost" href="/vi/tai-lieu/de-01/">Đề 01 · Lớp 10</a> <a class="btn btn-ghost" href="/vi/tai-lieu/de-02/">Đề 02 · Lớp 11</a></p></section>';
  const html = '<section id="tai-de"><h2>Tải đề 02</h2><p>' +
    original.map(name => '<a href="' + dir + name + '" download>Word hoặc PDF</a>').join('') + '</p>' + pack;
  const result = await prepare(out, { public: {}, other: {} }, { public: html, hidden: html.replaceAll('02', '03') });
  assert.deepEqual(Object.keys(result), ['public']);
  assert.match(result.public, /value="pdf" checked/);
  assert.match(result.public, /De-02-Dap-an\.pdf/);
  assert.match(result.public, /De-02-Dap-an\.docx/);
  // one quiet line under the button: the whole set with answers, and the other papers of the set (no ZIP, no student pack)
  assert.match(result.public, /<p class="paper-more">Cả bộ 3 đề kèm đáp án: <a download href="[^"]*GV-Tong-hop\.pdf">PDF<\/a> · <a download href="[^"]*GV-Tong-hop\.docx">Word<\/a><br>Cùng bộ: <a href="\/vi\/tai-lieu\/de-01\/">Đề 01 · Lớp 10<\/a><\/p><\/section>$/);
  assert.doesNotMatch(result.public, /\.zip|HS-Tong-hop|<details/);
  assert.doesNotMatch(result.public, /<h2>|HS-02|GV-02/);
  const read = name => fs.readFileSync(path.join(dest, name));
  const pages = async name => (await PDFDocument.load(read(name))).getPageCount();
  assert.equal(await pages('De-02-Dap-an.pdf'), await pages('HS-02.pdf') + await pages('GV-02.pdf'));
  const word = unzipSync(read('De-02-Dap-an.docx'));
  const xml = strFromU8(word['word/document.xml']);
  assert.equal(xml.match(/<w:sectPr\b/g).length, 2);
  assert.equal(xml.match(/<wp:docPr\b/g).length, 2);
  assert.deepEqual(word['word/footer1.xml'], unzipSync(read('HS-02.docx'))['word/footer1.xml']);
  assert.deepEqual(word['word/footer-answers.xml'], unzipSync(read('GV-02.docx'))['word/footer1.xml']);
  for (const name of original) assert.ok(read(name).equals(fs.readFileSync(path.join(src, name))));
});
