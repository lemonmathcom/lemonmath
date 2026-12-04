'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const sheets = require('../../data/library-online.json');
const { renderOnlineWorksheet } = require('../question-bank.js');

test('footer credits use the exam year or book title without editorial notes', () => {
  const triSon = sheets.find(({ slug }) => slug === 'de-hsg-toan-10-trieu-son-4');
  const workbook = sheets.find(({ slug }) => slug === 'toan-9-phieu-can-bac-ba');
  assert.equal(triSon.nguon_chan_trang, 'Đề HSG Toán 10, Triệu Sơn 4, Thanh Hóa, năm học 2024–2025');
  assert.equal(workbook.nguon_chan_trang, 'Bài tập trắc nghiệm Toán 9, tập 1');
  assert.match(renderOnlineWorksheet(triSon), /Hướng dẫn giải trong tệp ghi tên Phạm Thành Luân/);
});

test('an online worksheet renders padded inline math in questions and solutions', () => {
  const sheet = sheets.find(({ slug }) => slug === 'de-hsg-toan-11-gia-lam-long-bien');
  const html = renderOnlineWorksheet(sheet).replace(/<annotation\b[\s\S]*?<\/annotation>/g, '');
  const [questions, solutions] = html.split('<h2 id="loi-giai">');

  assert.match(questions, /<mroot>/);
  assert.match(questions, /<mtable\b/);
  assert.match(solutions, /<mfrac>/);
  assert.doesNotMatch(html, /\$|\\mathop/);
});

test('online library papers mark true-false questions and their solutions for formula layout', () => {
  const sheet = sheets.find(({ slug }) => slug === 'thi-thu-tot-nghiep-toan-2026-can-tho-0116');
  const [questions, solutions] = renderOnlineWorksheet(sheet).split('<h2 id="loi-giai">');

  assert.match(questions, /<section aria-labelledby="cau-13" data-question-type="tf">/);
  assert.match(solutions, /<section data-question-type="tf"><h3>Câu 13<\/h3>/);
  assert.match(questions, /<section aria-labelledby="cau-1">/);
});

for (const [slug, expected] of [
  ['de-hsg-toan-11-le-hong-phong-nam-dinh', [[1, /<mfrac>/], [3, /<mtable\b/]]],
  ['de-hsg-toan-12-cam-xuyen', [[2, /<mfrac>/], [6, /<mfrac>/]]]
]) {
  test(slug + ' renders the corrected solution formulas', () => {
    const sheet = sheets.find((entry) => entry.slug === slug);
    const [, solutions] = renderOnlineWorksheet(sheet).split('<h2 id="loi-giai">');
    const solutionSections = solutions.match(/<section\b[^>]*>[\s\S]*?<\/section>/g);

    for (const [number, pattern] of expected) {
      assert.match(solutionSections[number - 1], pattern);
    }

    const visibleSolutions = solutions.replace(/<annotation\b[\s\S]*?<\/annotation>/g, '');
    assert.doesNotMatch(visibleSolutions, /\$|\\[a-zA-Z]{2,}/);
  });
}
