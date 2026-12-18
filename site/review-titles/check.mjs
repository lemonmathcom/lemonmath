// Run from the repository root. Only four explicit document paths are managed here.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { reviewHandler } from './index.mjs';

const worker = 'lemonmath-review-titles';
const host = 'lemonmath.com';
const documents = JSON.parse(readFileSync('data/library.json', 'utf8'));
const titles = new Map();
for (const [index, code] of ['suymum', 'ayqgyy', 'qfqxz4', '5jbtlp'].entries()) {
  const row = documents.find(r => r.ma === code);
  assert.equal(row.lop, index + 6);
  assert.ok(row.tieu_de.startsWith('Đề ôn tập Toán ' + row.lop + ' · '));
  titles.set('/d/' + code, row.tieu_de);
}
assert.equal(new Set(titles.values()).size, 4);
const local = reviewHandler(titles);
const expected = new Map();
const clean = html => html.replace(/<script\b[^>]*static\.cloudflareinsights\.com[^>]*><\/script>\s*/g, '').trim();
async function page(path) {
  const r = await fetch('https://' + host + path, { redirect: 'error', signal: AbortSignal.timeout(18000) });
  assert.equal(r.status, 200, path);
  return clean(await r.text());
}
for (const [path, title] of titles) {
  const doc = documents.find(r => path === '/d/' + r.ma);
  const before = await page(path);
  const response = await local.fetch(new Request('https://' + host + path), {
    QR: { fetch: () => new Response(before, {headers: {'content-type': 'text/html'}}) }
  });
  const html = await response.text();
  assert.ok(html.includes('<title>' + title + ' | Lemonmath</title>'));
  assert.ok(html.includes('<h1>' + title + '</h1>'));
  assert.ok(html.includes('rel="canonical" href="https://' + host + path + '"'));
  assert.ok(html.includes('id="loi-giai"') && html.includes(doc.tep_pdf) && html.includes(doc.tep_loi_giai));
  assert.equal(html.match(/<summary>/g)?.length, 5);
  expected.set(path, html);
}
expected.set('/d/pf7o25', await page('/d/pf7o25'));
console.log('Validated four source documents and a control page');
export { host, worker, titles, page, expected };
