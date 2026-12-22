'use strict';
/*
 * Chân trang khi in cho các trang dựng riêng, không qua shell() của build.js (20/12/2026, chủ dự án: "mọi tài liệu tải về,
 * xuất ra từ trang web đều có chân trang là mã QR và link tải tài liệu từ lemonmath.com").
 * Trang qua shell() đã có chân trang do assets/document-settings.js vẽ khi in. Các trang dựng riêng (bản ngoại tuyến 12 kĩ
 * năng, trang "Ý nghĩa các bước tiến" của Lịch sử Toán học) không nạp tệp đó, nên chân trang ở đây là CSS @page có sẵn
 * trong trang: quả chanh nhỏ ở góc dưới mỗi trang, và một lần sau dòng cuối: lời mời, đường link, mã QR (21/12/2026).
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

/* The footer picture, 188 mm × 10 mm, bản nhẹ (21/12/2026): a hairline, the invitation in small grey text, the link and a QR
 * code about 1 cm wide. It sits once, after the last line of the page. */
function footerSvg(url, lang = 'vi') {
  const label = url.replace(/^https:\/\//, '').replace(/\/$/, '');
  const prompt = lang === 'vi' ? 'Lời giải và tài liệu cùng chủ đề: ' : 'Solutions and more on this topic: ';
  const qr = qrPath(url);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="188mm" height="10mm" viewBox="0 0 188 10">` +
    `<path d="M0 .1H188" stroke="#ddd" stroke-width=".15"/><g font-family="Arial, sans-serif" font-size="2.3" fill="#777">` +
    `<text x="0" y="5.6">${xml(prompt)}<tspan fill="#2f6b4a">${xml(label)}</tspan></text></g>` +
    `<g transform="translate(179 .6) scale(${(9 / qr.size).toFixed(5)})"><rect width="${qr.size}" height="${qr.size}" fill="#fff"/>` +
    `<path d="${qr.d}" fill="#333"/></g></svg>`;
}

/* The small yellow lemon (the same picture as at the foot of the site), 5 mm. */
function lemonSvg() {
  const svg = require('fs').readFileSync(require('path').join(__dirname, 'footer', 'lemon.svg'), 'utf8');
  return svg.replace('<svg ', '<svg width="5mm" height="5mm" ');
}

/* CSS for a standalone page: every printed page has the lemon in the bottom corner, and the QR footer comes once after the
 * last line (browsers with @page margin boxes show the lemon; the footer after the text prints everywhere). */
function printFooterCss(url, lang = 'vi') {
  const data = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const page = lang === 'vi' ? 'Trang' : 'Page';   // 22/12/2026: a small page number in the corner of every page
  return `@page{margin-top:7mm;margin-bottom:9mm;@bottom-left{content:${data(lemonSvg())};vertical-align:middle;text-align:left}` +
    `@bottom-right{content:"${page} " counter(page) "/" counter(pages);vertical-align:middle;text-align:right;font:6.5pt Arial,sans-serif;color:#888}}` +
    `@media print{body::after{content:${data(footerSvg(url, lang))};display:block;margin-top:4mm;break-inside:avoid}}`;
}

module.exports = { footerSvg, printFooterCss, qrPath };
