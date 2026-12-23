'use strict';
// node --test tools/test/share-cards.test.js — the exam pages show a picture when their link is shared (tools/share/cards.js)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { CARDS, withShareTags } = require('../share/cards');
const ROOT = path.join(__dirname, '../..');

test('every card has its picture, 1200 x 630', () => {
  for (const [dir, card] of Object.entries(CARDS)) {
    const png = fs.readFileSync(path.join(ROOT, 'assets/share', card.file + '.png'));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], dir);
  }
});

test('every public exam page gets one picture, title, description and address', async (t) => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'lemon-share-'));
  t.after(() => fs.rmSync(out, { recursive: true, force: true }));
  await require('../hk1')(out, '', 'https://lemonmath.com');
  require('../hcm22/de-that/page')(out, '', 'https://lemonmath.com');
  require('../hn18/render')(out, '');
  for (const dir of Object.keys(CARDS)) {
    const file = path.join(out, dir, 'index.html');
    if (!fs.existsSync(file)) { assert.ok(dir.includes('ha-noi-2026') && !require('../hn18/render').available, dir); continue; }
    const html = withShareTags(fs.readFileSync(file, 'utf8'), dir, 'https://lemonmath.com');
    for (const name of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt']) assert.equal(html.split('property="' + name + '"').length, 2, dir + ' ' + name);
    assert.ok(html.includes('content="https://lemonmath.com/assets/share/' + CARDS[dir].file + '.png"'), dir);
    assert.equal(withShareTags(html, dir, 'https://lemonmath.com'), html);
  }
  const slip = fs.readFileSync(path.join(out, 'vi/on-hk1/gv/9/index.html'), 'utf8');
  assert.equal(withShareTags(slip, 'vi/on-hk1/gv/9', 'https://lemonmath.com'), slip);
});
