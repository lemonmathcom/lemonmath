import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { setTimeout } from 'node:timers/promises';

const root = 'https://lemonmath.com';
const archive = 'https://lemonmath-qr.chanh101.workers.dev';
const imagePrefix = '/d/assets/hinh/tai-lieu-goc/';
const manifest = JSON.parse(await readFile(new URL('./figures.json', import.meta.url)));
const config = JSON.parse(await readFile(new URL('./wrangler.json', import.meta.url)));
const assetDirectory = new URL('./assets/', import.meta.url);
const routes = [root + imagePrefix + '*'];
const seen = new Set();
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
let questions = 0;

for (const [code, items] of Object.entries(manifest.pages)) {
  assert.match(code, /^[a-z0-9]{6}$/);
  routes.push(root + '/d/' + code + '*');
  for (const [anchor, { images }] of Object.entries(items)) {
    questions += 1;
    assert.match(anchor, /^(?:cau-[ivx]+-|tu-luan-)\d+$/);
    assert(images.length);
    for (const image of images) {
      assert(image.path.startsWith(imagePrefix + code + '/'));
      assert.match(image.path.split('/').at(-1), /^[a-z\d-]+\.png$/);
      assert(!seen.has(image.path));
      assert(image.alt.trim() && image.width > 0 && image.height > 0);
      const source = new URL(image.source);
      assert.equal(source.hostname, 'tai-lieu.lemonmath.com');
      assert(source.pathname.includes('/' + code + '/'));
      assert(image.page > 0);
      const bytes = await readFile(new URL(image.path.slice(1), assetDirectory));
      assert.equal(bytes.subarray(0,8).toString('hex'), '89504e470d0a1a0a');
      assert.equal(hash(bytes), image.sha256);
      seen.add(image.path);
    }
  }
}
const assets = await readdir(assetDirectory, { recursive: true, withFileTypes: true });
assert.equal(assets.filter(entry => entry.isFile()).length, seen.size);
assert.deepEqual(config.routes.map(({ pattern }) => pattern).sort(), routes.sort());
console.log('Validated ' + seen.size + ' source images for ' + questions + ' questions.');

if (!process.argv.includes('--live')) process.exit(0);

async function get(url, contentType) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000), headers: { 'Cache-Control': 'no-cache' } });
  assert.equal(res.status, 200, url);
  assert((res.headers.get('content-type') || '').startsWith(contentType), url);
  return res;
}

async function retry(check) {
  for (let attempt = 1;; attempt++) {
    try {
      return await check();
    } catch (error) {
      if (attempt === 8) throw error;
      await setTimeout(3500);
    }
  }
}

await Promise.all(Object.entries(manifest.pages).map(async ([code, items]) => {
  const checkPage = async suffix => {
    const url = root + '/d/' + code + suffix;
    const html = await (await get(url, 'text/html')).text();
    for (const [anchor, { images }] of Object.entries(items)) {
      const index = html.indexOf('id="' + anchor + '"');
      assert(index >= 0, url + ' missing ' + anchor);
      const end = html.indexOf('</details>', index);
      assert(end > index);
      const section = html.slice(index, end);
      const statement = section.slice(0, section.indexOf('<h4'));
      assert(statement.includes('class="statement"'));
      for (const image of images) {
        const src = 'src="' + image.path + '"';
        assert.equal(html.split(src).length - 1, 1, url + ' did not insert the image exactly once');
        assert(statement.includes(src), url + ' missing ' + anchor + ' ' + image.path);
      }
      if (!suffix) console.log('Verified ' + url + '#' + anchor + ' (' + images.length + ' image(s))');
    }
    return html;
  };
  const version = '?verify=' + (process.env.GITHUB_SHA ?? 'added-figures');
  const html = await retry(() => checkPage(''));
  await retry(() => checkPage(version));
  const original = await (await get(archive + '/d/' + code, 'text/html')).text();
  assert.equal(html.replace(/\n(?:<p class="exam-source-figure"><img [^>]+><\/p>\n)+/g, ''), original,
    'Modified the original page outside the verified images for ' + code);
}));

await Promise.all(Object.values(manifest.pages).flatMap(Object.values).flatMap(item => item.images).map(async image => {
  const response = await retry(() => get(root + image.path, 'image/png'));
  assert.equal(hash(Buffer.from(await response.arrayBuffer())), image.sha256, image.path);
}));
console.log('Verified image bytes against the source crops and original HTML on all changed pages.');
