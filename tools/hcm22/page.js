'use strict';
// 10 đề ôn mỗi lớp 5, 9, 12 theo cấu trúc đề chung TP.HCM (kiểm tra cuối học kì I, 22/12/2026).
// PDF sinh bởi tools/hcm22/src (python3 build.py tools/hcm22 12,9,5), đáp số kiểm lại bằng verify.py.
const fs = require('node:fs');
const path = require('node:path');
const ROOT = 'vi/on-hk1/tphcm-2026';
const INFO = {
  5: ['35 phút', '6 câu trắc nghiệm (3 điểm) và 6 câu tự luận (7 điểm)', 'Số thập phân và các phép tính, đổi đơn vị đo diện tích, tam giác, hình thang, hình tròn.'],
  9: ['90 phút', '6 câu tự luận (10 điểm)', 'Căn thức, phương trình tích, phương trình chứa ẩn ở mẫu, bất phương trình, tỉ số lượng giác, hình quạt và hình vành khuyên, giải bài toán bằng cách lập hệ phương trình, tiếp tuyến của đường tròn.'],
  12: ['90 phút', '12 câu nhiều lựa chọn, 4 câu đúng sai và 6 câu trả lời ngắn', 'Ứng dụng đạo hàm để khảo sát hàm số (5 điểm), vectơ và hệ tọa độ trong không gian (2,75 điểm), các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm (2,25 điểm).']
};
const css = 'body{font:17px/1.6 system-ui;color:#173832;max-width:680px;padding:20px;margin:auto}h1{font-size:clamp(25px,5vw,34px);line-height:1.25}a{color:#005a4d;font-weight:600}ul{padding:0;list-style:none}li,nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #c9ded7;padding:10px 0}li a{padding:10px}li a:first-child{background:#005a4d;color:white;border-radius:9px;padding:10px 18px;text-decoration:none}.note{background:#fff7d2;border-radius:10px;padding:10px 14px}small{color:#47625b}';
function page(siteUrl, dir, title, desc, body, analytics) {
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Lemonmath</title><meta name="description" content="${desc}"><link rel="canonical" href="${siteUrl}/${ROOT}/${dir}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${siteUrl}/${ROOT}/${dir}">
<style>${css}</style>${analytics}</head><body>${body}</body></html>`;
}
module.exports = function hcm(out, analytics = '', siteUrl = 'https://lemonmath.com') {
  const src = __dirname;
  const write = (dir, html) => { const d = path.join(out, ROOT, dir); fs.mkdirSync(d, {recursive: true}); fs.writeFileSync(path.join(d, 'index.html'), html); };
  const grades = Object.keys(INFO);
  const cards = grades.map(g => `<li><a href="${g}/">Toán ${g} · 10 đề ôn</a><span>${INFO[g][0]} · ${INFO[g][1]}</span></li>`).join('');
  write('', page(siteUrl, '', 'Đề ôn kiểm tra cuối học kì I môn Toán TP.HCM lớp 5, 9, 12 (22/12/2026)',
    'Mỗi lớp 5, 9, 12 có 10 đề ôn PDF theo cấu trúc đề chung của Sở GD&ĐT TP.HCM, kèm hướng dẫn giải chi tiết từng câu.',
    `<nav><a href="/vi/">Lemonmath</a><a href="../">Ôn học kì I</a></nav><main><h1>Đề ôn kiểm tra cuối học kì I môn Toán TP.HCM</h1>
<p>Theo hướng dẫn của Sở GD&amp;ĐT TP.HCM, học sinh lớp 5, 9 và 12 kiểm tra chung môn Toán vào <b>thứ Ba 22/12/2026</b>. Lemonmath soạn sẵn 10 đề ôn cho mỗi lớp, bám đúng cấu trúc đề Sở đã công bố, để các em luyện tay và quen nhịp làm bài.</p>
<ul>${cards}</ul>
<p class="note">Đây là đề ôn tập do Lemonmath biên soạn, không phải đề chính thức của Sở. Mọi đáp số đã được máy tính lại độc lập từ chính đề in ra. Nếu em thấy chỗ nào chưa ổn, hãy <a href="/vi/lien-he/">báo cho Lemonmath</a> kèm lớp, số đề và số câu nhé.</p>
<p><b>Đề chính thức ngày 22/12/2026 đã có lời giải tham khảo:</b> <a href="de-that/12/">Toán 12</a> · <a href="de-that/9/">Toán 9</a></p>
<p>Gợi ý: mỗi ngày làm một đề, bấm giờ như thi thật. Làm xong mới mở lời giải cùng số, rồi tự làm lại những câu còn vướng vào hôm sau.</p></main>`, analytics));
  for (const g of grades) {
    const [mins, parts, topics] = INFO[g];
    const rows = Array.from({length: 10}, (_, i) => {
      const id = String(i + 1).padStart(2, '0');
      return `<li><a href="de-${id}.pdf">Đề ${id}</a><a href="giai-${id}.pdf" aria-label="Đáp án, thang điểm đề ${id}">Đáp án – thang điểm</a></li>`;
    }).join('');
    write(g + '/', page(siteUrl, g + '/', `10 đề ôn kiểm tra cuối học kì I Toán ${g} TP.HCM có lời giải`,
      `10 đề ôn Toán lớp ${g} theo cấu trúc đề chung TP.HCM ngày 22/12/2026: ${mins}, ${parts}. Tải PDF đề và hướng dẫn giải.`,
      `<nav><a href="/vi/">Lemonmath</a><a href="../">Đề ôn TP.HCM</a></nav><main><h1>10 đề ôn cuối học kì I · Toán ${g} · TP.HCM</h1>
<p><b>${mins} · ${parts}</b></p><p><small>Nội dung: ${topics}</small></p>
<p>Chọn một đề, in khổ A4 và bấm giờ ${mins}. Làm xong, em mở lời giải cùng số để tự chấm và xem cách làm từng câu.</p>
<ul>${rows}</ul>
<p class="note">Đề ôn tập do Lemonmath biên soạn theo cấu trúc đề chung của Sở GD&amp;ĐT TP.HCM, không phải đề chính thức.</p></main>
<nav aria-label="Chọn lớp"><a href="../5/">Lớp 5</a><a href="../9/">Lớp 9</a><a href="../12/">Lớp 12</a></nav>`, analytics));
    for (const f of fs.readdirSync(path.join(src, g))) if (f.endsWith('.pdf')) fs.copyFileSync(path.join(src, g, f), path.join(out, ROOT, g, f));
  }
  return [ROOT, ...grades.map(g => ROOT + '/' + g)];
};
module.exports.ROOT = ROOT;
