'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { beacon, ensureBeacon } = require('../page-analytics');
const tag = beacon('a'.repeat(32));

test('Adds the configured beacon exactly once across page formats', () => {
  for (const [body, end] of [['<body>404', '</body></html>'], ['<article>Exam</article>', '</html>'], ['Offline', '']]) {
    const html = body + end;
    assert.equal(ensureBeacon(html, ''), html);
    const out = ensureBeacon(html, tag);
    assert.equal(out, body + tag + end);
    assert.equal(ensureBeacon(out, tag), out);
  }
});

test('Refuses duplicates, conflicting tokens and malformed configuration', () => {
  assert.throws(() => ensureBeacon(tag + tag, tag, '404.html'), /404.html/);
  assert.throws(() => ensureBeacon(beacon('b'.repeat(32)), tag, 'index.html'), /index.html/);
  assert.throws(() => beacon('bad'), /analytics/);
});
