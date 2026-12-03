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
