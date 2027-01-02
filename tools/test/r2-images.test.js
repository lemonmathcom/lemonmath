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
  // (a PDF is looked up among the downloads, 01/01/2027)
  assert.deepEqual(store.calls.map(([, key]) => key), [config.prefix + 'assets/img/ngan-hang/khong-co.png', config.documents.prefix + 'assets/img/ngan-hang/bi-mat.pdf']);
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
  return { kept, sent, list: async () => new Map(kept), put: async (row) => { sent.push(row.name); if (!broken) kept.set(row.key, row.md5); } };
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

// ---- downloads (PDF, Word, ZIP) in R2, 01/01/2027
const DOC = 'vi/cuoi-hk2/tai-ve/ck2-10/ck2-10-de-01.pdf';
const DOC_KEY = config.documents.prefix + DOC;

function rangedBucket(objects) {
  const calls = [];
  const info = (key) => objects[key] && { httpEtag: '"' + objects[key].etag + '"', size: objects[key].body.length };
  return {
    calls,
    async head(key) { calls.push(['head', key]); return info(key) || null; },
    async get(key, options = {}) {
      calls.push(['get', key, options]);
      const o = objects[key];
      if (!o) return null;
      if (options.onlyIf?.etagDoesNotMatch === o.etag) return info(key);
      const r = options.range;
      if (!r) return { ...info(key), body: o.body };
      const start = 'suffix' in r ? Math.max(0, o.body.length - r.suffix) : r.offset;
      if (start >= o.body.length) throw new Error('range not satisfiable');
      const end = 'length' in r ? Math.min(o.body.length, start + r.length) : o.body.length;
      return { ...info(key), body: o.body.slice(start, end) };
    }
  };
}

test('The Worker serves downloads from R2 at their old address, with byte ranges for the PDF viewer', async () => {
  const worker = (await import('../../site/dropbox-preview-worker.mjs')).default;
  const store = rangedBucket({ [DOC_KEY]: { etag: 'd1', body: '0123456789' } });
  const ASSETS = site();
  const env = { ASSETS, LIBRARY_PDFS: store };

  const full = await worker.fetch(ask(DOC), env);
  assert.equal(full.status, 200);
  assert.equal(full.headers.get('Content-Type'), 'application/pdf');
  assert.equal(full.headers.get('Accept-Ranges'), 'bytes');
  assert.equal(full.headers.get('Content-Disposition'), null);   // opens in the browser; <a download> saves it
  assert.equal(await full.text(), '0123456789');

  const part = await worker.fetch(ask(DOC, { headers: { Range: 'bytes=2-5' } }), env);
  assert.equal(part.status, 206);
  assert.equal(part.headers.get('Content-Range'), 'bytes 2-5/10');
  assert.equal(part.headers.get('Content-Length'), '4');
  assert.equal(await part.text(), '2345');
  const tail = await worker.fetch(ask(DOC, { headers: { Range: 'bytes=-3' } }), env);
  assert.equal(tail.headers.get('Content-Range'), 'bytes 7-9/10');
  assert.equal(await tail.text(), '789');
  const open = await worker.fetch(ask(DOC, { headers: { Range: 'bytes=8-' } }), env);
  assert.equal(await open.text(), '89');
  assert.equal((await worker.fetch(ask(DOC, { headers: { Range: 'bytes=20-30' } }), env)).status, 416);
  const stale = await worker.fetch(ask(DOC, { headers: { Range: 'bytes=2-5', 'If-Range': '"old"' } }), env);
  assert.equal(stale.status, 200);
  assert.equal(await stale.text(), '0123456789');
  assert.equal((await worker.fetch(ask(DOC, { headers: { Range: 'bytes=2-5', 'If-Range': '"d1"' } }), env)).status, 206);
  assert.equal((await worker.fetch(ask(DOC, { headers: { 'If-None-Match': '"d1"' } }), env)).status, 304);
  const head = await worker.fetch(ask(DOC, { method: 'HEAD' }), env);
  assert.equal(head.headers.get('Content-Length'), '10');
  const word = rangedBucket({ [config.documents.prefix + 'assets/de-kiem-tra/a/De-01.docx']: { etag: 'w', body: 'PK' } });
  assert.equal((await worker.fetch(ask('assets/de-kiem-tra/a/De-01.docx'), { ASSETS, LIBRARY_PDFS: word })).headers.get('Content-Type'),
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  assert.deepEqual(ASSETS.calls, []);

  // not in the store, not a download, or a path trick: the site's own file or its 404 page
  for (const p of ['vi/khong-co.pdf', 'vi/lop-1/', 'assets/site.js', 'vi/%2e%2e/x.pdf', 'tep-web/' + DOC]) {
    assert.equal((await worker.fetch(ask(p), env)).status, 404, p);
  }
});

test('wrangler.jsonc sends every download type to the Worker', () => {
  const text = fs.readFileSync(path.join(__dirname, '../../site/wrangler.jsonc'), 'utf8');
  const list = /"run_worker_first":\s*\[([^\]]+)\]/.exec(text)[1];
  for (const type of config.documents.types) assert.ok(list.includes('"/*.' + type + '"'), type);
});

test('publish takes the downloads out of the built site only after they are in the store', async (t) => {
  const { documents } = require('../r2-images');
  const root = dist(t);
  for (const name of [DOC, 'assets/de-kiem-tra/a/De-01.docx', 'vi/on-hk1/tai-ve/qn-9/de-pdf.zip']) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), name);
  }
  assert.deepEqual(documents(root).map((row) => row.key).sort(),
    [DOC, 'assets/de-kiem-tra/a/De-01.docx', 'vi/on-hk1/tai-ve/qn-9/de-pdf.zip'].map((n) => config.documents.prefix + n).sort());
  // "upload" on the repository leaves downloads alone
  const repoStore = fakeStore();
  await upload(root, repoStore);
  assert.ok(repoStore.sent.every((name) => !/\.(pdf|docx|zip)$/.test(name)));
  // a download that did not arrive stops the publish, and nothing leaves the site
  await assert.rejects(upload(root, fakeStore(true), true), /chưa đúng trên kho/);
  assert.ok(fs.existsSync(path.join(root, DOC)));
  const store = fakeStore();
  const rows = await upload(root, store, true);
  assert.equal(store.sent.length, 5);
  takeOut(root, rows);
  assert.ok(!fs.existsSync(path.join(root, DOC)) && fs.existsSync(path.join(root, 'vi/index.html')));
});

// ---- full-text search index (Pagefind) in R2, 02/01/2027
test('The Worker serves the search index from R2 at /pagefind/ and leaves other paths alone', async () => {
  const worker = (await import('../../site/dropbox-preview-worker.mjs')).default;
  const S = config.search;
  const store = bucket({
    [S.prefix + 'pagefind/pagefind.js']: { etag: 'p1', body: 'export{}' },
    [S.prefix + 'pagefind/fragment/vi_1a2b3c4.pf_fragment']: { etag: 'f1', body: 'FRAG' }
  });
  const ASSETS = site();
  const env = { ASSETS, LIBRARY_PDFS: store };
  const js = await worker.fetch(ask('pagefind/pagefind.js'), env);
  assert.equal(js.status, 200);
  assert.match(js.headers.get('Content-Type'), /javascript/);
  assert.equal(js.headers.get('Cache-Control'), 'public, max-age=300');
  assert.equal(await js.text(), 'export{}');
  const frag = await worker.fetch(ask('pagefind/fragment/vi_1a2b3c4.pf_fragment'), env);
  assert.equal(frag.headers.get('Content-Type'), 'application/octet-stream');
  assert.equal(frag.headers.get('Cache-Control'), 'public, max-age=86400');
  assert.equal((await worker.fetch(ask('pagefind/pagefind.js', { headers: { 'If-None-Match': '"p1"' } }), env)).status, 304);
  // pagefind-entry.json?ts=… is asked with a query string
  assert.equal((await worker.fetch(ask('pagefind/khong-co.json?ts=1'), env)).status, 404);
  for (const p of ['pagefind/%2e%2e/x.js', 'vi/pagefind/pagefind.js', S.prefix + 'pagefind/pagefind.js']) {
    assert.equal((await worker.fetch(ask(p), env)).status, 404, p);
  }
  const text = fs.readFileSync(path.join(__dirname, '../../site/wrangler.jsonc'), 'utf8');
  assert.ok(/"run_worker_first":\s*\[[^\]]*"\/pagefind\/\*"/.test(text));
});

test('publish sends the search index, takes it out of the site, and later deletes only old unused index files', async (t) => {
  const { searchFiles, staleSearchKeys, pruneSearch } = require('../r2-images');
  const S = config.search;
  const root = dist(t);
  for (const name of ['pagefind/pagefind.js', 'pagefind/fragment/vi_aaaa.pf_fragment']) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), name);
  }
  const rows = searchFiles(root);
  assert.deepEqual(rows.map((row) => row.key).sort(), [S.prefix + 'pagefind/fragment/vi_aaaa.pf_fragment', S.prefix + 'pagefind/pagefind.js']);
  await assert.rejects(upload(root, fakeStore(true), true), /chưa đúng trên kho/);
  assert.ok(fs.existsSync(path.join(root, 'pagefind/pagefind.js')));
  const store = fakeStore();
  const all = await upload(root, store, true);
  assert.ok(store.sent.includes('pagefind/pagefind.js'));
  takeOut(root, all);
  assert.ok(!fs.existsSync(path.join(root, 'pagefind/pagefind.js')));

  const now = Date.parse('2027-01-10T00:00:00Z');
  const found = new Map([
    [S.prefix + 'pagefind/pagefind.js', 'x'],                      // in this build
    [S.prefix + 'pagefind/fragment/vi_old.pf_fragment', 'x'],      // gone, 5 days old: delete
    [S.prefix + 'pagefind/fragment/vi_new.pf_fragment', 'x'],      // gone, 1 day old: keep for readers mid-search
    [S.prefix + 'pagefind/fragment/vi_nodate.pf_fragment', 'x'],   // no date: keep
    [config.prefix + 'assets/img/ngan-hang/x.png', 'x'],           // another prefix: never
    [config.documents.prefix + 'vi/a.pdf', 'x']
  ]);
  found.dates = new Map([
    [S.prefix + 'pagefind/pagefind.js', now - 9 * 86400000],
    [S.prefix + 'pagefind/fragment/vi_old.pf_fragment', now - 5 * 86400000],
    [S.prefix + 'pagefind/fragment/vi_new.pf_fragment', now - 1 * 86400000],
    [config.prefix + 'assets/img/ngan-hang/x.png', now - 90 * 86400000],
    [config.documents.prefix + 'vi/a.pdf', now - 90 * 86400000]
  ]);
  assert.deepEqual(staleSearchKeys(rows, found, now), [S.prefix + 'pagefind/fragment/vi_old.pf_fragment']);
  const removed = [];
  const old = new Map([[S.prefix + 'pagefind/gone.js', 'x']]);
  old.dates = new Map([[S.prefix + 'pagefind/gone.js', 0]]);
  assert.equal(await pruneSearch({ list: async () => old, remove: async (key) => removed.push(key) }, rows), 1);
  assert.deepEqual(removed, [S.prefix + 'pagefind/gone.js']);
});
