const test = require('node:test');
const assert = require('node:assert/strict');

const table = { 'lop-6-51aac8a': '/vi/lop-6/', 'en-sheet': '/grade-6/fractions/' };
const assets = (calls) => ({ fetch: async (req) => {
  calls.push(new URL(req.url).pathname);
  if (new URL(req.url).pathname === '/mo/links.json') return Response.json(table);
  return new Response('static', { status: 404 });
} });

test('Printed short links redirect from one table and unknown ones fall through to the 404 page', async () => {
  const { documentLink, resetDocumentLinks } = await import('../../site/document-links.mjs');
  const worker = (await import('../../site/dropbox-preview-worker.mjs')).default;
  resetDocumentLinks();
  const calls = [];
  const env = { ASSETS: assets(calls) };
  for (const path of ['/mo/lop-6-51aac8a/', '/mo/lop-6-51aac8a']) {
    const res = await worker.fetch(new Request('https://lemonmath.com' + path), env);
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('Location'), 'https://lemonmath.com/vi/lop-6/');
  }
  const head = await documentLink(new Request('https://lemonmath.com/mo/en-sheet/', { method: 'HEAD' }), env.ASSETS);
  assert.equal(head.headers.get('Location'), 'https://lemonmath.com/grade-6/fractions/');
  assert.equal(calls.filter((p) => p === '/mo/links.json').length, 1, 'the table is read once per isolate');
  for (const path of ['/mo/missing/', '/mo/links.json', '/mo/constructor/', '/mo/__proto__/', '/vi/lop-6/']) {
    assert.equal(await documentLink(new Request('https://lemonmath.com' + path), env.ASSETS), null, path);
  }
  assert.equal(await documentLink(new Request('https://lemonmath.com/mo/lop-6-51aac8a/', { method: 'POST' }), env.ASSETS), null);
  const missing = await worker.fetch(new Request('https://lemonmath.com/mo/missing/'), env);
  assert.equal(missing.status, 404);
});

test('A failed table read is retried, not cached', async () => {
  const { documentLink, resetDocumentLinks } = await import('../../site/document-links.mjs');
  resetDocumentLinks();
  let fail = true;
  const flaky = { fetch: async () => fail ? new Response('', { status: 500 }) : Response.json(table) };
  assert.equal(await documentLink(new Request('https://lemonmath.com/mo/lop-6-51aac8a/'), flaky), null);
  fail = false;
  const res = await documentLink(new Request('https://lemonmath.com/mo/lop-6-51aac8a/'), flaky);
  assert.equal(res.status, 302);
});
