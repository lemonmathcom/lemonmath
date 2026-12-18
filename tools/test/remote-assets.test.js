'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { checkImages, imageStatus } = require('../figure-rules');

test('remote checks distinguish SVG and raster images from HTML error pages', async t => {
  const cases = [
    ['text/html', '<!doctype html><title>404</title>', 'missing'],
    ['image/png', '<html>Unavailable</html>', 'missing'],
    ['image/jpeg', '', 'missing'],
    ['application/octet-stream', Buffer.from('89504e470d0a1a0a', 'hex'), 'ok'],
    ['image/jpeg', Buffer.from('ffd8ffe0', 'hex'), 'ok'],
    ['image/webp', Buffer.from('52494646ff00000057454250', 'hex'), 'ok'],
    ['image/svg+xml', '<?xml version="1.0"?>\n<svg width="10"></svg>', 'ok']
  ];
  const urls = cases.map((_, i) => 'https://example.org/test-' + i + '.png');
  const flag = process.env.LM_FIGURE_CHECK;
  delete process.env.LM_FIGURE_CHECK;
  t.after(() => { if (flag !== undefined) process.env.LM_FIGURE_CHECK = flag; });
  t.mock.method(global, 'fetch', async url => {
    const [type, data] = cases[urls.indexOf(url)];
    return new Response(data, { headers: { 'content-type': type } });
  });
  await checkImages(urls);
  assert.deepEqual(urls.map(imageStatus), cases.map(c => c[2]));
});

test('library solutions use the same code and revision guides point to a same-grade worksheet', () => {
  const rows = require('../../data/library.json');
  for (const r of rows) {
    if (r.tep_loi_giai) {
      assert.ok(r.tep_loi_giai.includes('/' + r.ma + '/'), r.ma);
      assert.notEqual(r.tep_loi_giai, r.tep_pdf);
    } else if (r.loai === 'de-cuong') {
      assert.ok(rows.some(p => p.ma === r.phieu_on_cung_lop && p.lop === r.lop && p.tep_loi_giai), r.ma);
    } else if (r.loai === 'de-thi' || r.loai === 'phieu-on-tap') {
      assert.fail('Missing solutions for ' + r.ma);
    }
  }
});
