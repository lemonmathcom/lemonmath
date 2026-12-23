'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { authoredHints, html } = require('../authored-hints.js');
const { hintSteps, withNote } = require('../../assets/tools/hint-steps.js');
const { topicsFor } = require('../../assets/insight-core.js');

const DIR = path.join(__dirname, '../../data/hints');
const entry = (k = 'C') => ({ k, h: ['Bước $a<b$', 'hai', 'ba'], w: { A: 'sai $x^2$', B: 'b', C: 'c', D: 'd' } });
const without = (row) => { delete row.w[row.k]; return row; };

test('a written hint is published only while its question keeps the same answer', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lm-hints-')), warnings = [];
  fs.mkdirSync(path.join(dir, 'vi'));
  fs.writeFileSync(path.join(dir, 'vi/g10-x.json'), JSON.stringify({ one: without(entry()), two: without(entry()), gone: without(entry()) }));
  const answers = new Map([['one', 'C'], ['two', 'A']]);
  const out = authoredHints('vi', 'g10', answers, (w) => warnings.push(w), dir);
  assert.deepEqual(Object.keys(out), ['one']);
  assert.equal(out.one.h[0], 'Bước <span class="tex">a&lt;b</span>');
  assert.equal(out.one.w.A, 'sai <span class="tex">x^2</span>');
  assert.equal(warnings.length, 1);
  assert.equal(authoredHints('vi', 'g1', answers, () => {}, dir), null);   // g1 must not read the files of g10
  assert.equal(authoredHints('en', 'g10', answers, () => {}, dir), null);
  fs.writeFileSync(path.join(dir, 'vi/g11-x.json'), JSON.stringify({ one: entry() }));
  assert.throws(() => authoredHints('vi', 'g11', answers, () => {}, dir), /3 phương án sai/);
  fs.rmSync(dir, { recursive: true });
});

test('written hints replace the steps cut from the solution, and nothing changes without them', () => {
  const item = { y: 'mc', q: 'q', o: ['1', '2', '3', '4'], k: 'C', e: '<p>Một bước đầu tiên. Một bước thứ hai. Vậy đáp án C.</p>' };
  const row = without(entry()), noted = withNote(item, row);
  assert.deepEqual(hintSteps(noted), row.h);
  assert.equal(noted.why.A, 'sai $x^2$');
  assert.equal(withNote(item, undefined), item);
  assert.equal(topicsFor({ chapters: [], hints: true }).hints, true);
  assert.equal(topicsFor({ chapters: [] }).hints, false);
});

test('every written hint reads well and never states the answer letter', () => {
  for (const lang of fs.readdirSync(DIR)) for (const file of fs.readdirSync(path.join(DIR, lang))) {
    assert.match(file, /^g(?:[1-9]|1[0-2])-[a-z0-9-]+\.json$/);
    for (const [key, row] of Object.entries(JSON.parse(fs.readFileSync(path.join(DIR, lang, file), 'utf8')))) {
      const where = file + ' ' + key;
      assert.match(key, /^[0-9a-f]{16}$/, where);
      for (const text of [...row.h, ...Object.values(row.w)]) {
        const prose = text.replace(/\$[^$]*\$/g, 'X');
        assert.doesNotMatch(prose, /(?:phương án|đáp án|câu|option|answer) [A-D](?![\p{L}])/u, where);
        assert.doesNotMatch(text, /\d\/\d/, where + ': phân số phải có tử trên, mẫu dưới');
        for (const sentence of prose.split(/(?<=[.?!])\s+/)) assert.ok(sentence.split(/\s+/).length <= 26, where + ': ' + sentence);
        assert.doesNotMatch(html(text), /\$/, where);
      }
    }
  }
});
