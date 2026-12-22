'use strict';
/*
 * Chân trang khi in cho các trang dựng riêng, không qua shell() của build.js (20/12/2026, chủ dự án: "mọi tài liệu tải về,
 * xuất ra từ trang web đều có chân trang là mã QR và link tải tài liệu từ lemonmath.com").
 * Trang qua shell() đã có chân trang do assets/document-settings.js vẽ khi in. Các trang dựng riêng (bản ngoại tuyến 12 kĩ
 * năng, trang "Ý nghĩa các bước tiến" của Lịch sử Toán học) không nạp tệp đó, nên chân trang có sẵn trong trang.
 * Không cần mạng, không thêm tệp nào cho trang web.
 */
const QRCode = require('qrcode');

const xml = (text) => String(text).replace(/[<&>"]/g, (c) => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;', '"': '&quot;' })[c]);

/* The QR code as one SVG path (1 unit = 1 module, quiet zone included). */
function qrPath(url) {
  const { modules } = QRCode.create(url, { errorCorrectionLevel: 'M' });
  const n = modules.size, quiet = 2, d = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!modules.get(r, c)) continue;
      let w = 1;
      while (c + w < n && modules.get(r, c + w)) w++;
      d.push(`M${c + quiet} ${r + quiet}h${w}v1h-${w}z`);
      c += w - 1;
    }
  }
  return { d: d.join(''), size: n + 2 * quiet };
}

/* The footer of a page Lemonmath wrote (22/12/2026, chủ dự án: "áp dụng tại mọi trang của tài liệu biên soạn bởi trang"), on
 * every printed page: a hairline, "Lời giải và tài liệu cùng chủ đề: <link>", "Biên soạn bởi Lemonmath", the page number
 * (from the page margin) and a QR code of 9 mm. A real element fixed at the foot of the page, so the link can be clicked in
 * a saved PDF; the body keeps the room for it at every page break. Browsers that cannot (Safari) print it once, after the
 * last line. Returns the CSS for <head> and the HTML to put before </body>. */
function printFooter(url, lang = 'vi') {
  const label = url.replace(/^https:\/\//, '').replace(/\/$/, '');
  const [prompt, note] = lang === 'vi' ? ['Lời giải và tài liệu cùng chủ đề: ', 'Biên soạn bởi Lemonmath']
    : ['Solutions and more on this topic: ', 'Prepared by Lemonmath'];
  const qr = qrPath(url);
  const css = '.lm-pf{display:none}@page{size:A4;margin-top:7mm;margin-bottom:9mm}@media print{' +
    '.lm-pf{display:grid;grid-template-columns:minmax(0,1fr) 9mm;align-items:center;gap:15mm;box-sizing:border-box;height:10mm;margin:4mm 0 0;' +
    'border-top:.15mm solid #ddd;color:#777;print-color-adjust:exact;-webkit-print-color-adjust:exact;font:6.5pt/1.25 Arial,sans-serif;text-align:left;break-inside:avoid}' +
    '.lm-pf a{color:#2f6b4a;text-decoration:none}.lm-pf svg{display:block;width:9mm;height:9mm}' +
    '@supports (box-decoration-break:clone){body{background:none!important;padding-top:2mm!important;padding-bottom:12mm!important;box-decoration-break:clone}' +
    '.lm-pf{position:fixed;left:0;right:0;bottom:0;margin:0;z-index:9}}}' +
    '@supports (box-decoration-break:clone){@page{margin-top:5mm;margin-bottom:3mm;@bottom-right{content:counter(page) "/" counter(pages);box-sizing:border-box;' +
    'height:10mm;margin-top:-10mm;padding-right:11mm;text-align:right;vertical-align:middle;font:6.5pt Arial,sans-serif;color:#777;print-color-adjust:exact}}}';
  const html = `<div class="lm-pf"><div>${prompt}<a href="${xml(url)}">${xml(label)}</a><br>${note}</div>` +
    `<a href="${xml(url)}"><svg viewBox="0 0 ${qr.size} ${qr.size}" role="img" aria-label="QR Lemonmath"><rect width="${qr.size}" height="${qr.size}" fill="#fff"/>` +
    `<path d="${qr.d}" fill="#333"/></svg></a></div>`;
  return { css, html };
}

module.exports = { printFooter, qrPath };
