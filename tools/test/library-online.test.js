'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const sheets = require('../../data/library-online.json');
const { renderOnlineWorksheet } = require('../question-bank.js');

test('an online worksheet renders padded inline math in questions and solutions', () => {
  const sheet = sheets.find(({ slug }) => slug === 'de-hsg-toan-11-gia-lam-long-bien');
  const html = renderOnlineWorksheet(sheet).replace(/<annotation\b[\s\S]*?<\/annotation>/g, '');
  const [questions, solutions] = html.split('<h2 id="loi-giai">');

  assert.match(questions, /<mroot>/);
  assert.match(questions, /<mtable\b/);
  assert.match(solutions, /<mfrac>/);
  assert.doesNotMatch(html, /\$|\\mathop/);
});

for (const [slug, expected] of [
  ['de-hsg-toan-11-le-hong-phong-nam-dinh', [[1, /<mfrac>/], [3, /<mtable\b/]]],
  ['de-hsg-toan-12-cam-xuyen', [[2, /<mfrac>/], [6, /<mfrac>/]]]
]) {
  test(slug + ' renders the corrected solution formulas', () => {
    const sheet = sheets.find((entry) => entry.slug === slug);
    const [, solutions] = renderOnlineWorksheet(sheet).split('<h2 id="loi-giai">');
    const solutionSections = solutions.match(/<section>[\s\S]*?<\/section>/g);

    for (const [number, pattern] of expected) {
      assert.match(solutionSections[number - 1], pattern);
    }

    const visibleSolutions = solutions.replace(/<annotation\b[\s\S]*?<\/annotation>/g, '');
    assert.doesNotMatch(visibleSolutions, /\$|\\[a-zA-Z]{2,}/);
  });
}
