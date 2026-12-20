'use strict';
/*
 * Chân trang khi in cho các trang dựng riêng, không qua shell() của build.js (20/12/2026, chủ dự án: "mọi tài liệu tải về,
 * xuất ra từ trang web đều có chân trang là mã QR và link tải tài liệu từ lemonmath.com").
 * Trang qua shell() đã có chân trang do assets/document-settings.js vẽ khi in. Các trang dựng riêng (bản ngoại tuyến 12 kĩ
 * năng, trang "Ý nghĩa các bước tiến" của Lịch sử Toán học) không nạp tệp đó, nên chân trang ở đây là CSS @page có sẵn
 * trong trang: một hình SVG gồm mã QR, "lemonmath.com · Tải tài liệu, đáp án, lời giải:" và đường link, cùng số trang.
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

/* The footer pictures, 188 mm × 12 mm, bản nhẹ (20/12/2026): a hairline and small grey text. full: the invitation, the link
 * and a QR code about 1 cm wide (first page); otherwise only "lemonmath.com" (the pages after it). */
function footerSvg(url, lang = 'vi', full = true) {
  const label = url.replace(/^https:\/\//, '').replace(/\/$/, '');
  const prompt = lang === 'vi' ? 'Quét mã để xem lời giải và tài liệu cùng chủ đề: ' : 'Scan for solutions and more on this topic: ';
  const head = `<svg xmlns="http://www.w3.org/2000/svg" width="188mm" height="12mm" viewBox="0 0 188 12">` +
    `<path d="M0 .1H188" stroke="#ddd" stroke-width=".15"/><g font-family="Arial, sans-serif" font-size="2.47" fill="#777">`;
  if (!full) return head + '<text x="0" y="4.6">lemonmath.com</text></g></svg>';
  const qr = qrPath(url);
  return head + `<text x="0" y="4.6">${xml(prompt)}<tspan fill="#2f6b4a">${xml(label)}</tspan></text></g>` +
    `<g transform="translate(158 .6) scale(${(11 / qr.size).toFixed(5)})"><rect width="${qr.size}" height="${qr.size}" fill="#fff"/>` +
    `<path d="${qr.d}" fill="#333"/></g></svg>`;
}

/* CSS for a standalone page: the first printed page gets the QR footer, the others the small line, all a page number
 * (browsers with @page margin boxes). */
function printFooterCss(url, lang = 'vi') {
  const asset = (full) => `url("data:image/svg+xml,${encodeURIComponent(footerSvg(url, lang, full))}")`;
  const page = lang === 'vi' ? 'Trang' : 'Page';
  return `@page{margin-bottom:18mm;@bottom-left{content:${asset(false)};width:150mm;overflow:visible;vertical-align:middle;text-align:left}` +
    `@bottom-right{content:"${page} " counter(page) "/" counter(pages);font:7pt Arial,sans-serif;color:#777}}` +
    `@page:first{@bottom-left{content:${asset(true)}}}`;
}

module.exports = { footerSvg, printFooterCss, qrPath };
