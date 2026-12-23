'use strict';
// Khung trang "Đề và lời giải tham khảo" cho đề kiểm tra chung TP.HCM ngày 22/12/2026 (lớp 5, 9, 12).
// Chỉ dựng trang khi có file papers/<lớp>.json (đề thật đã gõ lại và đã kiểm). Không có file thì không làm gì.
// Cấu trúc trang theo trang đề Hà Nội (tools/hn18): tra nhanh đáp án, từng câu kèm "Xem đáp án và hướng dẫn giải", nguồn, báo lỗi.
const fs = require('node:fs');
const path = require('node:path');
const ROOT = 'vi/on-hk1/tphcm-2026/de-that';
const EXAM = 'Kiểm tra định kỳ cuối học kỳ I năm học 2026–2027';
const ISSUER = 'Sở Giáo dục và Đào tạo TP.HCM';
const DATE = '22/12/2026';
// Mốc "sau giờ thi" của từng lớp. Sở không công bố giờ kết thúc từng buổi; đề và đáp án đã được công bố công khai
// trên VnExpress lúc 11:09 ngày 22/12/2026, nên lấy mốc đó (lớp 5 chưa có đề đã kiểm).
const END = {5: null, 9: '2026-12-22T11:09:00+07:00', 12: '2026-12-22T11:09:00+07:00'};
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const valid = s => typeof s === 'string' && s.trim() && !/TODO|TBD|\?\?\?|^\s*…\s*$|ĐIỀN/i.test(s);
function check(ok, msg) { if (!ok) throw Error('[đề thật TP.HCM] ' + msg); }

function validate(p, now = Date.now()) {
  const g = p.grade;
  check([5, 9, 12].includes(g), 'lớp phải là 5, 9 hoặc 12');
  check(END[g], 'chưa điền giờ kết thúc buổi kiểm tra lớp ' + g + ' (END trong page.js)');
  const end = Date.parse(END[g]);
  check(Date.parse(p.updated) >= end && Date.parse(p.updated) <= now && p.updated.endsWith('+07:00'), 'thời điểm cập nhật phải sau giờ thi, theo giờ Việt Nam');
  check(p.sourceChecked === true && Array.isArray(p.links) && p.links.length >= 1 && p.links.every(l => new URL(l).protocol === 'https:'), 'chưa xác minh nguồn đề');
  check(p.keyCompared === true, 'chưa đối chiếu đáp án với nguồn thứ hai hoặc lần giải thứ hai');
  check(Number.isInteger(p.count) && p.questions.length === p.count && new Set(p.questions.map(r => r.label)).size === p.count, 'thiếu hoặc trùng câu');
  if (g === 12) check(p.count === 22 && /^\d{4}$/.test(p.code), 'lớp 12 cần đủ 22 câu và mã đề 4 chữ số');
  for (const r of p.questions) {
    check([r.label, r.question, r.answer, r.solution].every(valid), 'câu chưa điền đủ: ' + r.label);
    check(r.checked === true && String(r.answer).trim() === String(r.recheck).trim(), 'đáp án hai lần giải chưa khớp: ' + r.label);
  }
}

function keyTable(k) {
  check(Array.isArray(k.head) && k.rows.every(r => r.length === k.head.length && r.every(valid)), 'bảng đáp án các mã đề chưa đủ');
  return `<details><summary>Đáp án bốn mã đề</summary><p>${esc(k.note)}</p><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%"><tr>${k.head.map(h => `<th style="border:1px solid #bfd8cd;padding:.3rem">${esc(h)}</th>`).join('')}</tr>${k.rows.map(r => `<tr>${r.map(c => `<td style="border:1px solid #bfd8cd;padding:.3rem;text-align:center">${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div></details>`;
}

function gradePage(p) {
  const g = p.grade, q = p.questions;
  const title = `${EXAM} – Môn Toán lớp ${g} – ${ISSUER} – ${DATE}${p.code ? ' · Mã ' + p.code : ''}`;
  const body = `<p>${g === 5 ? 35 : 90} phút${p.code ? ' · Mã đề ' + esc(p.code) : ''}</p>
<p class="note">Đề được gõ lại từ bản công bố (nguồn bên dưới). Lời giải tham khảo của Lemonmath, đã giải hai lần độc lập và kiểm bằng máy. Đây không phải đáp án chính thức của Sở.</p>
<details><summary>Tra nhanh đáp án</summary><nav>${q.map((r, i) => `<a href="#c${i + 1}">${esc(r.label)} · ${esc(r.answer)}</a>`).join('')}</nav></details>
${p.keys ? keyTable(p.keys) : ''}
${q.map((r, i) => `<article id="c${i + 1}"><h2>${esc(r.label)}${r.points ? ' <small>(' + esc(r.points) + ' điểm)</small>' : ''}</h2><div class="q">${esc(r.question)}</div>
<details><summary>Xem đáp án và hướng dẫn giải</summary><strong>${esc(r.answer)}</strong><div class="q">${esc(r.solution)}</div></details></article>`).join('\n')}
<footer><p>Nguồn đề: ${p.links.map((l, i) => `<a href="${esc(l)}" rel="nofollow noopener">nguồn ${i + 1}</a>`).join(' · ')}</p>
<p>Cập nhật ${new Date(p.updated).toLocaleString('vi-VN', {timeZone: 'Asia/Ho_Chi_Minh'})} · <a href="/vi/lien-he/">Báo lỗi kèm lớp${p.code ? ', mã đề' : ''} và số câu</a></p>
<p><a href="../../${g}/">Luyện thêm 10 đề ôn Toán ${g} theo cấu trúc TP.HCM</a></p></footer>`;
  return {title, body, short: `Đề kiểm tra học kì 1 Toán lớp ${g} TP.HCM 2026${p.code ? ' mã ' + p.code : ''} có lời giải`,
    about: `Đề kiểm tra học kì 1 Toán lớp ${g} TP.HCM ngày ${DATE}${p.code ? ', mã đề ' + p.code : ''}, kèm đáp án và lời giải tham khảo từng câu của Lemonmath.`};
}

function html(siteUrl, dir, {title, body, short, about}, analytics) {
  const url = `${siteUrl}/${ROOT}/${dir}`;
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(short || title)} | Lemonmath</title><meta name="description" content="${esc(about)}"><link rel="canonical" href="${url}"><meta property="og:title" content="${esc(short || title)}"><meta property="og:url" content="${url}">
<style>body{max-width:46rem;margin:auto;padding:1rem;color:#18352f;font:1.1rem/1.6 system-ui;overflow-wrap:anywhere}h1{font-size:1.6rem;line-height:1.3}h2{font-size:1.15rem}a,strong{color:#086353}nav{display:flex;flex-wrap:wrap;gap:.5rem}nav a{background:#eef7ed;padding:.6rem;border-radius:.5rem}article{border-top:1px solid #bfd8cd;padding:.8rem 0}.q{white-space:pre-line}details{background:#eef7f2;padding:.7em;border-radius:.6em;margin:.8em 0}summary{cursor:pointer;font-weight:650;color:#075b4b}.note{background:#fff7d2;border-radius:10px;padding:.6rem .9rem}@media print{nav,footer{display:none}}</style>${analytics}</head>
<body><a href="/vi/">Lemonmath</a> · <a href="${dir ? '../' : '../'}">${dir ? 'Chọn lớp' : 'Đề ôn TP.HCM'}</a><main><h1>${esc(title)}</h1>${body}</main></body></html>`;
}

module.exports = function publish(out, analytics = '', siteUrl = 'https://lemonmath.com', dir = path.join(__dirname, 'papers'), now = Date.now()) {
  if (!fs.existsSync(dir)) return [];
  const papers = fs.readdirSync(dir).filter(f => /^(5|9|12)\.json$/.test(f)).map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  if (!papers.length) return [];
  papers.forEach(p => validate(p, now));
  const write = (d, s) => { const t = path.join(out, ROOT, d); fs.mkdirSync(t, {recursive: true}); fs.writeFileSync(path.join(t, 'index.html'), s); };
  const pages = papers.map(p => [p.grade + '/', gradePage(p)]);
  write('', html(siteUrl, '', {title: `${EXAM} – Môn Toán – ${ISSUER} – ${DATE}`, short: 'Đề Toán học kì 1 TP.HCM 2026 lớp 5, 9, 12 và lời giải',
    about: `Đề kiểm tra học kì 1 môn Toán TP.HCM ngày ${DATE} (lớp ${papers.map(p => p.grade).sort((a, b) => a - b).join(', ')}), kèm đáp án và lời giải tham khảo từng câu của Lemonmath.`,
    body: `<p>Chọn lớp để xem đề và lời giải tham khảo từng câu.</p><nav>${pages.map(([d, p]) => `<a href="${d}">${esc(p.short)}</a>`).join('')}</nav>`}, analytics));
  for (const [d, p] of pages) write(d, html(siteUrl, d, p, analytics));
  return [ROOT, ...pages.map(([d]) => ROOT + '/' + d.replace(/\/$/, ''))];
};
module.exports.validate = validate;
module.exports.END = END;
