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

/* The footer picture, 188 mm × 16 mm: rule, text on the left, QR code towards the right (the page number sits after it). */
function footerSvg(url, lang = 'vi') {
  const label = url.replace(/^https:\/\//, '').replace(/\/$/, '');
  const prompt = lang === 'vi' ? 'Tải tài liệu, đáp án, lời giải: ' : 'Resources, answers and solutions: ';
  const qr = qrPath(url);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="188mm" height="16mm" viewBox="0 0 188 16">` +
    `<path d="M0 .1H188" stroke="#ccc" stroke-width=".2"/>` +
    `<g font-family="Arial, sans-serif" font-size="2.82" fill="#555">` +
    `<text x="0" y="6.2"><tspan fill="#202124" font-weight="bold">lemonmath.com</tspan><tspan> · ${xml(prompt)}</tspan></text>` +
    `<text x="0" y="10"><tspan fill="#125631" font-weight="bold">${xml(label)}</tspan></text></g>` +
    `<g transform="translate(152 .5) scale(${(15 / qr.size).toFixed(5)})"><rect width="${qr.size}" height="${qr.size}" fill="#fff"/>` +
    `<path d="${qr.d}" fill="#000"/></g></svg>`;
}

/* CSS for a standalone page: every printed page gets the footer (browsers with @page margin boxes) and its page number. */
function printFooterCss(url, lang = 'vi') {
  const asset = `url("data:image/svg+xml,${encodeURIComponent(footerSvg(url, lang))}")`;
  const page = lang === 'vi' ? 'Trang' : 'Page';
  return `@page{margin-bottom:20mm;@bottom-left{content:${asset};width:150mm;overflow:visible;vertical-align:middle;text-align:left}` +
    `@bottom-right{content:"${page} " counter(page) "/" counter(pages);font:8pt Arial,sans-serif;color:#555}}`;
}

module.exports = { footerSvg, printFooterCss, qrPath };
