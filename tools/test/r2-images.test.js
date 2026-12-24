'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { config, pictures, upload, pointAtStore, takeOut } = require('../r2-images');

const PNG = 'assets/img/ngan-hang/hinh-1.png', COVER = 'assets/img/library/abc123.jpg', LESSON = 'assets/img/g1/dem.svg';
const KEY = config.prefix + PNG;

function bucket(objects) {
  const calls = [];
  const find = (key) => objects[key] && { httpEtag: '"' + objects[key].etag + '"', size: objects[key].body.length };
  return {
    calls,
    async head(key) { calls.push(['head', key]); return find(key) || null; },
    async get(key, options) {
      calls.push(['get', key]);
      const object = find(key);
      if (!object) return null;
      return options?.onlyIf?.etagDoesNotMatch === objects[key].etag ? object : { ...object, body: objects[key].body };
    }
  };
}
const site = () => {
  const calls = [];
  return { calls, fetch: async (req) => { calls.push(new URL(req.url).pathname); return new Response('404 page', { status: 404 }); } };
};
const ask = (p, options) => new Request('https://lemonmath.com/' + p, options);

test('The Worker serves the picture folders from R2 at their old address and leaves the rest to the site', async () => {
  const worker = (await import('../../site/dropbox-preview-worker.mjs')).default;
  const store = bucket({ [KEY]: { etag: 'e1', body: 'PNGDATA' } });
  const ASSETS = site();
  const env = { ASSETS, LIBRARY_PDFS: store };

  const ok = await worker.fetch(ask(PNG + '?v=2'), env);
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get('Content-Type'), 'image/png');
  assert.equal(await ok.text(), 'PNGDATA');
  const head = await worker.fetch(ask(PNG, { method: 'HEAD' }), env);
  assert.equal(head.status, 200);
  assert.equal(head.headers.get('Content-Length'), '7');
  for (const tag of ['"e1"', 'W/"e1"']) {
    const same = await worker.fetch(ask(PNG, { headers: { 'If-None-Match': tag } }), env);
    assert.equal(same.status, 304, tag);
    assert.equal(same.body, null);
  }
  assert.equal((await worker.fetch(ask(PNG, { headers: { 'If-None-Match': '"old"' } }), env)).status, 200);
  assert.deepEqual(ASSETS.calls, []);

  store.calls.length = 0;
  for (const p of ['assets/img/ngan-hang/khong-co.png', LESSON, 'vi/lop-1/', 'hinh-web/' + PNG, 'assets/img/ngan-hang/%2e%2e/x.png', 'assets/img/ngan-hang/bi-mat.pdf']) {
    assert.equal((await worker.fetch(ask(p), env)).status, 404, p);
  }
  assert.deepEqual(store.calls.map(([, key]) => key), [config.prefix + 'assets/img/ngan-hang/khong-co.png']);
});

test('wrangler.jsonc sends every folder of r2-images.json to the Worker', () => {
  const text = fs.readFileSync(path.join(__dirname, '../../site/wrangler.jsonc'), 'utf8');
  const list = /"run_worker_first":\s*\[([^\]]+)\]/.exec(text)[1];
  for (const folder of config.folders) assert.ok(list.includes('"/' + folder + '*"'), folder);
});

function dist(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'r2-images-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const page = `<img class="library-thumbnail" src="/${COVER}" alt=""><img src="/${PNG}" alt=""><img src="/${LESSON}" alt=""><img src="/assets/img/library/mat.jpg" alt="">`;
  for (const [name, text] of [[PNG, 'png'], [COVER, 'jpg'], [LESSON, '<svg/>'], ['vi/tai-lieu/index.html', page], ['vi/index.html', '<p>x</p>']]) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), text);
  }
  return root;
}
const fakeStore = (broken) => {
  const kept = new Map(), sent = [];
  return { kept, sent, list: async () => new Map(kept), put: async (row) => { sent.push(row.name); if (!broken) kept.set(config.prefix + row.name, row.md5); } };
};

test('Only new or changed pictures are sent, and a picture that did not arrive stops the publish', async (t) => {
  const root = dist(t), store = fakeStore();
  await upload(root, store);
  assert.deepEqual(store.sent.sort(), [COVER, PNG].sort());
  store.sent.length = 0;
  await upload(root, store);
  assert.deepEqual(store.sent, []);
  fs.writeFileSync(path.join(root, PNG), 'png moi');
  await upload(root, store);
  assert.deepEqual(store.sent, [PNG]);
  await assert.rejects(upload(root, fakeStore(true)), /chưa đúng trên kho/);
  assert.ok(fs.existsSync(path.join(root, PNG)));
});

test('Published pages point library covers at the store; other picture addresses do not change', (t) => {
  const root = dist(t), rows = pictures(root);
  const cover = rows.find((row) => row.name === COVER);
  assert.deepEqual(takeOut(root, rows), { links: 1, pages: 1 });
  const html = fs.readFileSync(path.join(root, 'vi/tai-lieu/index.html'), 'utf8');
  assert.ok(html.includes(`src="${config.origin}${config.prefix}${COVER}?v=${cover.md5.slice(0, 8)}"`));
  assert.ok(html.includes(`src="/${PNG}"`) && html.includes(`src="/${LESSON}"`) && html.includes('src="/assets/img/library/mat.jpg"'));
  assert.ok(!fs.existsSync(path.join(root, PNG)) && !fs.existsSync(path.join(root, COVER)) && fs.existsSync(path.join(root, LESSON)));
  assert.equal(pointAtStore('<a href="/' + COVER + '">', new Map([[COVER, 'x']])), '<a href="/' + COVER + '">');
});
