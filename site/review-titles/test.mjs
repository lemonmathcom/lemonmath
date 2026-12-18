import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewHandler } from './index.mjs';

const path = '/d/suymum';
const url = 'https://lemonmath.com' + path;
const handler = reviewHandler(new Map([[path, 'Đề ôn tập Toán 6 · A & B']]));
const original = '<title>Old</title><h1>Old</h1><details><summary>Đề</summary>Old</details>';
const env = { QR: { fetch: () => new Response(original, {headers: {
  'content-type': 'text/html; charset=utf-8', etag: 'old', 'content-security-policy': "default-src 'none'"
}}) }};
test('only the title and h1 change, HTML stays escaped and original security headers survive', async () => {
  const r = await handler.fetch(new Request(url), env);
  assert.equal(await r.text(), '<title>Đề ôn tập Toán 6 · A &amp; B | Lemonmath</title><h1>Đề ôn tập Toán 6 · A &amp; B</h1><details><summary>Đề</summary>Old</details>');
  assert.equal(r.headers.get('etag'), null);
  assert.equal(r.headers.get('content-security-policy'), "default-src 'none'");
});
test('unrelated codes, downloads, and upstream errors are left alone', async () => {
  for (const u of [url + 'x', url + '/asset.png','https://lemonmath.com/d/other']) {
    assert.equal(await (await handler.fetch(new Request(u), env)).text(), original);
  }
  for (const init of [{status:404, headers:{'content-type':'text/html'}},{headers:{'content-type':'application/pdf'}}]) {
    const response = new Response(original, init);
    assert.equal(await handler.fetch(new Request(url), {QR:{fetch:()=>response}}),response);
  }
});
test('HEAD returns no body and cached validators never suppress an updated title', async () => {
  const req = new Request(url,{method:'HEAD',headers:{'if-none-match':'old'}});
  const r = await handler.fetch(req,{QR:{fetch:request=>{
    assert.ok(!request.headers.has('if-none-match'));
    return env.QR.fetch();
  }}});
  assert.equal(r.body,null);
  assert.equal(req.headers.get('if-none-match'),'old');
});
