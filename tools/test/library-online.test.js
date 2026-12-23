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
  assert.equal(triSon.nguon, triSon.nguon_chan_trang);
  const html = renderOnlineWorksheet(triSon);
  assert.ok(html.includes(`<p class="library-source-print">Nguồn: ${triSon.nguon_chan_trang}</p>`));
  assert.match(html, /<p class="library-source-details"><a[^>]+>Tải tài liệu gốc<\/a><\/p>/);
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

test('online library papers mark each question type and its solution for formula layout', () => {
  for (const [slug, expected] of [
    ['thi-thu-tot-nghiep-toan-2026-can-tho-0116', [[3, 'mc'], [13, 'tf'], [21, 'sa']]],
    ['de-hsg-toan-10-lien-cum-ha-noi', [[5, 'tl']]],
    ['de-hsg-toan-11-gia-lam-long-bien', [[1, 'tl']]]
  ]) {
    const sheet = sheets.find((entry) => entry.slug === slug);
    const [questions, solutions] = renderOnlineWorksheet(sheet).split('<h2 id="loi-giai">');
    for (const [number, type] of expected) {
      const localNumber = sheet.questions.slice(0, number).filter((question) => question.type === type).length;
      assert.ok(questions.includes(`<section aria-labelledby="cau-${number}" data-question-type="${type}"><h4 id="cau-${number}">Câu ${localNumber}.</h4>`),
        `${slug} question ${number} should keep its anchor and use the number within ${type}`);
      assert.ok(solutions.includes(`<section data-question-type="${type}"><h4>Câu ${localNumber}.</h4>`),
        `${slug} solution ${number} should use the matching number within ${type}`);
    }
    assert.equal((questions.match(/class="lm-doc-part"/g) || []).length, new Set(sheet.questions.map(({ type }) => type)).size);
    // parts are numbered in order among the parts the paper has (a paper of written questions only: PHẦN I. Tự luận)
    const present = ['mc', 'tf', 'sa', 'tl'].filter((type) => sheet.questions.some((question) => question.type === type));
    if (present.includes('tl')) assert.ok(questions.includes(`PHẦN ${['I', 'II', 'III', 'IV'][present.indexOf('tl')]}. Tự luận`));
    else assert.ok(!questions.includes('Tự luận'));
  }
});

test('online library papers number their parts in a row, in the questions and in the answers', () => {
  // the parts a paper has are numbered I, II, III… without gaps: a paper with written questions only starts at "PHẦN I. Tự luận"
  const names = { mc: 'Trắc nghiệm nhiều phương án lựa chọn', tf: 'Trắc nghiệm đúng sai', sa: 'Trả lời ngắn', tl: 'Tự luận' };
  const headings = (html) => [...html.matchAll(/class="lm-doc-part"[^>]*>([^<]+)/g)].map((match) => match[1].trim());
  for (const sheet of sheets) {
    const [questions, solutions] = renderOnlineWorksheet(sheet).split('<h2 id="loi-giai">');
    const types = ['mc', 'tf', 'sa', 'tl'].filter((type) => questions.includes(`data-question-type="${type}"`));
    const expected = types.map((type, index) => `PHẦN ${['I', 'II', 'III', 'IV'][index]}. ${names[type]}`);
    assert.ok(expected.length > 0, `${sheet.slug} should have questions`);
    assert.deepEqual(headings(questions), expected, `${sheet.slug} question parts`);
    assert.deepEqual(headings(solutions), expected, `${sheet.slug} answer parts`);
  }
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
