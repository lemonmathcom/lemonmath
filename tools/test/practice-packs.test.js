'use strict';
// Practice packs (type: pack), 24/12/2026: fraction keys, question numbers that run on, and the exam tracks written in one language.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { render, parseQuiz, SA_KEY } = require('../render.js');
const { marked } = require('marked');
const katex = require('katex');
const ROOT = path.join(__dirname, '..', '..');
const site = fs.readFileSync(path.join(ROOT, 'assets/site.js'), 'utf8');

// the marking functions, taken from the page script itself
const from = site.indexOf('    var num = function (s) {'), to = site.indexOf('    var fmt = function (x)', from);
const same = new Function(site.slice(from, to) + '; return same;')();

test('a typed answer is marked against every spelling of the key', () => {
  for (const [typed, key] of [['8.5', '17/2 | 8.5'], ['17/2', '17/2 | 8.5'], ['34/4', '17/2'], ['8,5', '17/2'], ['−3', '-3'], ['1.667', '5/3'], ['1.666', '5/3'], ['0.3333', '1/3']])
    assert.equal(same(typed, key), true, typed + ' ~ ' + key);
  for (const [typed, key] of [['', '0'], ['1.67', '5/3'], ['1.6', '5/3'], ['8', '17/2 | 8.5'], ['1.668', '5/3'], ['3/0', '3'], ['abc', '1'], ['12.34', '12.345']])
    assert.equal(same(typed, key), false, typed + ' is not ' + key);
});

test('fraction keys are shown stacked and a second quiz can continue the numbering', () => {
  const html = render(':::quiz test\n::from 15\n::sa VD\nSolve $2x = 17$.\n::key 17/2 | 8.5\nDivide by $2$.\n\n::mc TH\nPick $1$.\nA. $1$\nB. $2$\nC. $3$\nD. $4$\n::key A\nIt is $1$.\n:::', { marked, katex, lang: 'en', pack: true, warn: (w) => assert.fail(w) }).html;
  assert.match(html, /Question 15\./);
  assert.match(html, /Question 16\./);
  assert.match(html, /data-key="17\/2 \| 8\.5"/);
  assert.match(html, /<lm-fr|mfrac/);
});

test('every pack is in the contents, exists in both languages and names the language of its body', () => {
  const cur = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/curriculum.json'), 'utf8'));
  let packs = 0;
  for (const e of cur.exams) {
    const dir = (l) => path.join(ROOT, 'content', l, 'exams', e.id);
    if (!fs.existsSync(dir('vi'))) continue;
    const listed = new Set((e.chapters || []).flatMap((c) => c.lessons.map((x) => x.id)));
    for (const f of fs.readdirSync(dir('vi'))) {
      const vi = fs.readFileSync(path.join(dir('vi'), f), 'utf8');
      if (!/^type: pack$/m.test(vi.split('\n---\n')[0])) continue;
      packs++;
      const en = fs.readFileSync(path.join(dir('en'), f), 'utf8');
      assert.ok(listed.has(f.replace('.md', '')), f + ' is not in data/curriculum.json');
      const tag = (t) => (/^textlang: (vi|en)$/m.exec(t.split('\n---\n')[0]) || [])[1];
      assert.notEqual(tag(vi), 'vi'); assert.notEqual(tag(en), 'en');
      if (e.only === 'vi') assert.equal(tag(en), 'vi', f);
      for (const t of [vi, en]) for (const b of t.matchAll(/^:::quiz[^\n]*\n([\s\S]*?)^:::[ \t]*$/gm))
        parseQuiz(b[1]).forEach((i) => assert.ok(i.type !== 'sa' || i.key.split(/\s*\|\s*/).every((k) => SA_KEY.test(k)), f + ': ' + i.key));
    }
  }
  assert.ok(packs >= 80, 'only ' + packs + ' packs found');
});

test('every example and exercise of the gifted geometry set has its figure in both languages', () => {
  const list = ['vi', 'en'].map((lang) => {
    const md = fs.readFileSync(path.join(ROOT, 'content', lang, 'exams/hoc-sinh-gioi-thcs/hsg-geometry.md'), 'utf8');
    const boxes = md.match(/^:::(?:example|exercise)\n[\s\S]*?^:::$/gm);
    assert.equal(boxes.length, 23);
    boxes.forEach((b) => assert.match(b.split(/^(?:\*\*(?:Lời giải|Solution)\.|::solution)/m)[0], /^!\[[^\]]{40,}\]\(\/assets\/img\/hinh-hoc-hsg\//m));
    return [...md.matchAll(/\]\((\/assets\/img\/hinh-hoc-hsg\/[^)]+)\)/g)].map((m) => m[1]);
  });
  assert.equal(list[0].length, 29);
  assert.deepEqual(list[0], list[1]);
  list[0].forEach((src) => assert.ok(fs.existsSync(path.join(ROOT, src)), src));
});
