'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { marked } = require('marked');
const katex = require('../../assets/tex-style.js').patch(require('katex'));
const { render, parseQuiz } = require('../render.js');

const page = (lang, id) => readFileSync(path.join(__dirname, '../../content', lang, 'exams', id + '.md'), 'utf8').replace(/\r/g, '');
const rounds = (s, type) => Array.from(s.matchAll(new RegExp('^:::quiz ' + type + '\\n([\\s\\S]*?)^:::$', 'gm')), m => parseQuiz(m[1]));
for (const [id, mins, tags] of [
  ['sat/sat-overview', 4, ['sat.bounds', 'sat.base']],
  ['danh-gia-nang-luc/v-act-huong-dan', 5, ['vact.rates', 'vact.evidence']],
  ['ap-calculus/apcalc-frq-strategies', 7, ['calc.accumulate', 'calc.accumulate', 'calc.extrema', 'calc.extrema']]
]) {
  test(id + ' · parallel rounds cover the same skills and match across languages', () => {
    const versions = ['vi', 'en'].map(lang => {
      const section = page(lang, id).split('<section id="practice-ab"')[1];
      const [a, b] = section.split('<details class="drill-b"');
      for (const part of [a, b]) {
        assert.match(part, new RegExp(mins + (lang === 'vi' ? ' phút' : ' min')));
        assert.deepEqual(Array.from(part.matchAll(/data-drill-skill="([^"]+)"/g), m => m[1]), tags);
      }
      const questions = rounds(section, 'retry').flat();
      assert.equal(new Set(questions.map(q => q.q.trim())).size, questions.length);
      for (const q of questions) assert.equal((q.q.match(/data-drill-skill=/g) || []).length, 1);
      return questions.map(q => [q.key, q.type, q.opts.length, q.q.match(/\d+/g)]);
    });
    assert.deepEqual(versions[0], versions[1]);
  });
}
for (const lang of ['vi', 'en']) {
  test(lang + ' · SAT practice has two uninterrupted 35-minute modules and no score prediction', () => {
    for (const n of [1, 2]) {
      const s = page(lang, 'sat/sat-practice-test-' + n);
      assert.match(s, /satsuite\.collegeboard\.org\/sat\/whats-on-the-test\/structure/);
      assert.match(s, lang === 'vi' ? /Làm ngay Module 2 trong 35 phút/ : /Start Module 2 immediately .*35 minutes/);
      assert.doesNotMatch(s, /Nghỉ tối đa 10 phút|Take a break of 10 minutes|18 câu trở lên|18 or more/);
      assert.deepEqual(rounds(s, 'test').map(q => q.length), [22, 22]);
    }
  });

  const rental = Math.floor((33 - 6) / 4);
  const buckets = Math.ceil((50 - 17) / 6);
  for (const [id, answers] of [
    ['sat/sat-overview', [[rental, 240 / 1.2], [buckets, Math.round(84 / 0.7)]]],
    ['danh-gia-nang-luc/v-act-huong-dan', [[Math.round(100 * (30 / 40 - 52 / 80)), 'C'], [15 - 8, 'D']]],
    ['ap-calculus/apcalc-frq-strategies', []]
  ]) {
    test(lang + ' · ' + id + ' has independent A/B practice with solutions', () => {
      const s = page(lang, id).split('<section id="practice-ab"')[1];
      assert.ok(s);
      const { html } = render(s, { lang, marked, katex, warn: assert.fail });
      assert.equal((html.match(/id="practice-b"/g) || []).length, 1);
      const blocks = rounds(s, 'retry');
      assert.equal(blocks.length, answers.length);
      if (answers.length) {
        assert.equal((html.match(/data-quiz data-count/g) || []).length, 2);
        assert.equal((html.match(/class="qz-item"/g) || []).length, 4);
        blocks.forEach((items, i) => {
          assert.equal(items.length, 2);
          items.forEach((q, j) => {
            assert.ok(q.expl);
            const expected = answers[i][j];
            if (q.type === 'mc') assert.equal(q.opts.length, 4);
            if (typeof expected === 'string') assert.equal(q.key, expected);
            else assert.equal(Number(q.type === 'sa' ? q.key : q.opts['ABCD'.indexOf(q.key)]), expected);
          });
        });
      } else {
        const lists = [...html.matchAll(/<ol>([\s\S]*?)<\/ol>/g)];
        assert.deepEqual(lists.map(m => m[1].match(/<li>/g).length), [4, 4]);
        assert.match(s, /18\$ (litres|lít)/);
        assert.match(s, /12(\{,\}|\.)5\$ (metres|mét)/);
      }
    });
  }
}
