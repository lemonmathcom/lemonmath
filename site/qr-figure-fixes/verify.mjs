import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { setTimeout } from 'node:timers/promises';

const base = 'https://lemonmath.com';
const manifest = JSON.parse(await readFile(new URL('./figures.json', import.meta.url)));
const config = JSON.parse(await readFile(new URL('./wrangler.json', import.meta.url)));
const assetRoot = new URL('./assets/', import.meta.url);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const paths = manifest.map(figure => figure.path);

assert(manifest.length > 0);
assert.deepEqual(config.routes.map(route => route.pattern).sort(), paths.map(path => base + path + '*').sort());
assert.equal(new Set(paths).size, manifest.length);
const files = await readdir(assetRoot, { recursive: true, withFileTypes: true });
assert.equal(files.filter(file => file.isFile()).length, manifest.length);

for (const { code, path, sha256, old_sha256: previousHash } of manifest) {
  assert.match(code, /^[a-z0-9]{6}$/);
  assert(path.startsWith('/d/assets/hinh/' + code + '/'));
  assert.match(path.split('/').at(-1), /^[\w-]+\.png$/);
  assert.notEqual(sha256, previousHash);
  const png = await readFile(new URL(path.slice(1), assetRoot));
  assert.equal(png.subarray(1,4).toString('ascii'), 'PNG');
  assert.equal(hash(png), sha256);
}

if (!process.argv.includes('--live')) {
  console.log('Verified ' + manifest.length + ' source crops and route patterns.');
  process.exit(0);
}

async function request(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15_000),
    headers: { 'Cache-Control': 'no-cache' },
  });
  assert(response.ok, url + ' returned ' + response.status);
  return response;
}

const pages = new Map();
for (const { code, anchor, path, sha256 } of manifest) {
  if (!pages.has(code)) {
    pages.set(code, await (await request(base + '/d/' + code)).text());
  }
  const html = pages.get(code);
  const questionStart = html.indexOf('id="' + anchor + '"');
  assert(questionStart >= 0, 'Missing question anchor ' + anchor + ' on ' + code);
  const questionEnd = html.indexOf('</details>', questionStart);
  assert(questionEnd > questionStart, 'Missing end of question on ' + code);
  assert(html.slice(questionStart, questionEnd).includes('src="' + path + '"'),
    'Question has a different image on ' + code + ' at ' + anchor);
  for (const suffix of ['', '?verify=' + (process.env.GITHUB_SHA ?? 'crop')]) {
    const url = base + path + suffix;
    for (let attempt = 1; ; attempt++) {
      try {
        const res = await request(url);
        assert.match(res.headers.get('content-type') ?? '', /^image\/png\b/);
        assert.equal(hash(Buffer.from(await res.arrayBuffer())), sha256, url + ' still has different bytes');
        break;
      } catch (error) {
        if (attempt === 10) throw error;
        await setTimeout(3500);
      }
    }
  }
  console.log('Verified ' + code + '#' + anchor + ' ' + path);
}