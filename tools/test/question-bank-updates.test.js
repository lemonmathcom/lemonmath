'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { latest, update } = require('../question-bank-updates');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');

test('latest batch ignores edits, order and removals but detects replacements', () => {
  const old = new Set(['a', 'b', 'c']);
  assert.deepEqual(latest(new Set(['c', 'a', 'b']), old, ['a', 'c']), ['a', 'c']);
  assert.deepEqual(latest(new Set(['c', 'b']), old, ['a', 'c']), ['c']);
  assert.deepEqual(latest(new Set(['c', 'b', 'd']), old, ['a', 'c']), ['d']);
  assert.deepEqual(latest(new Set(['a', 'd', 'e']), old, []), ['d', 'e']);
});

test('published IDs persist through a rebuild and include all sources', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lemonmath-updates-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, 'assets'));
  const index = path.join(dir, 'assets/question-bank-data.json');
  let old = { questions: [{ code: 'q', anchor: '1' }], counts: { questions: 1 }, latestKeys: [] };
  const next = { questions: [{ code: 'q', anchor: '1', prompt: 'edit' },
    {code: 'sach', anchor: 'x'}, {code: 'exam', anchor: '2'}], counts: { questions: 3 } };
  for (let n = 0; n < 2; n++) {
    fs.writeFileSync(index, JSON.stringify(next));
    assert.equal(await update(dir, next, async () => old), 2);
    old = JSON.parse(fs.readFileSync(index, 'utf8'));
    assert.deepEqual(old.latestKeys, ['sach#x', 'exam#2']);
  }
  await assert.rejects(update(dir, next, async () => ({...old, counts:{questions:4}})), /Incomplete/);
});
