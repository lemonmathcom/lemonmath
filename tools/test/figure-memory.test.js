'use strict';
// node --test tools/test/figure-memory.test.js — a build only asks the network about images no recent build has
// checked (tools/figure-rules.js, 23/12/2026)
const test = require('node:test');
const assert = require('node:assert/strict');

const PNG = Buffer.from('89504e470d0a1a0a', 'hex');
const LIST = 'https://lemonmath.com/hinh-da-kiem.json';
const today = Math.floor(Date.now() / 86400000);

// A new copy of the module is a new build. Returns the image addresses that build asked for, and its results.
async function build(t, urls, { list, flag, gone = [] } = {}) {
  delete require.cache[require.resolve('../figure-rules')];
  const rules = require('../figure-rules');
  const before = process.env.LM_FIGURE_CHECK;
  if (flag === undefined) delete process.env.LM_FIGURE_CHECK; else process.env.LM_FIGURE_CHECK = flag;
  const asked = [];
  const mock = t.mock.method(global, 'fetch', async (url) => {
    if (url === LIST) {
      asked.push('list');
      if (list === undefined) throw new Error('offline');
      return new Response(list, { status: list === '404' ? 404 : 200 });
    }
    asked.push(url);
    return gone.includes(url) ? new Response('', { status: 404 }) : new Response(PNG, { headers: { 'content-type': 'image/png' } });
  });
  try {
    const result = await rules.checkImages(urls);
    return { rules, result, list: asked.filter((x) => x === 'list').length, asked: asked.filter((x) => x !== 'list').sort(),
      file: rules.checkedImagesFile(), status: urls.map(rules.imageStatus) };
  } finally {
    mock.mock.restore();
    if (before === undefined) delete process.env.LM_FIGURE_CHECK; else process.env.LM_FIGURE_CHECK = before;
  }
}
const urls = Array.from({ length: 40 }, (_, i) => 'https://tai-lieu.lemonmath.com/hinh/' + i + '.png');

test('the second build asks only about the new image', async (t) => {
  const first = await build(t, urls);
  assert.deepEqual(first.asked, [...urls].sort());
  const extra = 'https://tai-lieu.lemonmath.com/hinh/moi.png';
  const second = await build(t, [...urls, extra], { list: first.file });
  assert.equal(second.list, 1);
  assert.deepEqual(second.asked, [extra]);
  assert.deepEqual(second.result, { checked: 1, remembered: 40, skipped: 0 });
  assert.ok(second.status.every((s) => s === 'ok'));
  assert.equal(Object.keys(JSON.parse(second.file).ok).length, 41);
});

test('a missing image is never remembered, and is asked about again', async (t) => {
  const first = await build(t, urls, { gone: [urls[3]] });
  assert.equal(first.status[3], 'missing');
  assert.equal(JSON.parse(first.file).ok[first.rules.imageKey(urls[3])], undefined);
  const second = await build(t, urls, { list: first.file, gone: [urls[3]] });
  assert.deepEqual(second.asked, [urls[3]]);
  assert.equal(second.status[3], 'missing');
});

test('an image is checked again after 3 to 6 days, and the day is not moved on without a check', async (t) => {
  const { rules } = await build(t, []);
  const aged = (days) => JSON.stringify({ v: 1, ok: Object.fromEntries(urls.map((u) => [rules.imageKey(u), today - days])) });
  const at2 = await build(t, urls, { list: aged(2) });
  assert.deepEqual(at2.asked, []);
  assert.ok(Object.values(JSON.parse(at2.file).ok).every((day) => day === today - 2));
  const at4 = await build(t, urls, { list: aged(4) });
  assert.ok(at4.asked.length > 0 && at4.asked.length < urls.length);
  assert.deepEqual((await build(t, urls, { list: aged(6) })).asked, [...urls].sort());
  assert.deepEqual((await build(t, urls, { list: aged(-1) })).asked, [...urls].sort());   // a day in the future is not trusted
});

test('no list, a broken list or LM_FIGURE_CHECK=full: every image is checked', async (t) => {
  const good = (await build(t, urls)).file;
  for (const list of [undefined, '404', '<!doctype html>', '{}', 'null', '{"v":1,"ok":{"x":"y"}}', '{"v":2,"ok":{}}']) {
    const run = await build(t, urls, { list });
    assert.equal(run.asked.length, urls.length, String(list));
    assert.ok(run.status.every((s) => s === 'ok'));
  }
  const full = await build(t, urls, { list: good, flag: 'full' });
  assert.equal(full.list, 0);
  assert.equal(full.asked.length, urls.length);
});

test('LM_FIGURE_CHECK=0 asks nothing and publishes no image as checked', async (t) => {
  const run = await build(t, urls, { flag: '0' });
  assert.equal(run.list + run.asked.length, 0);
  assert.deepEqual(run.status, urls.map(() => 'unknown'));
  assert.equal(run.file, '{"v":1,"ok":{}}');
});
