'use strict';
// Trang ôn kiểm tra học kì 1 môn Toán của Hải Phòng (29/12/2026): 10 đề mỗi lớp 5, 9, 12, đề số 1 làm ngay trên màn hình.
// PDF và <lớp>/de-01.html sinh bởi tools/hp29/src (xem README.md cùng thư mục).
const fs = require('node:fs');
const path = require('node:path');
const ROOT = 'vi/on-hk1/hai-phong-2026';
const SO = 'https://haiphong.edu.vn/tin-tuc-su-kien/to-chuc-kiem-tra-danh-gia-cac-bai-kiem-tra-dinh-ky-cuoi-hk-i-cuoi-nam-hoc-doi-v/ctmb/10/6879';
const CUM = 'https://toanmath.com/2026/12/de-khao-sat-toan-12-lan-1-nam-2026-2027-cum-truong-thpt-hai-phong.html';
const INFO = {
  5: {
    time: '15h55 đến 16h35', mins: '40 phút', how: 'làm trực tiếp trên đề', parts: '6 câu khoanh đáp án, 1 câu đúng sai và 5 câu tự luận', you: 'em',
    basis: 'Sở chưa công bố số câu và cách chia điểm của đề Toán 5. Lemonmath chia 4 điểm trắc nghiệm, 6 điểm tự luận theo đề học kì 1 năm học trước của một số trường tiểu học ở Hải Phòng. Đề ngày 29/12 có thể khác đôi chút.',
    topics: [
      ['Đọc, viết, so sánh, làm tròn số thập phân', ['introducing-decimals', 'measures-as-decimals']],
      ['Đổi đơn vị đo diện tích, độ dài, khối lượng', ['square-kilometres-hectares', 'measures-as-decimals']],
      ['Đặt tính rồi tính với số thập phân', ['adding-decimals', 'subtracting-decimals', 'multiplying-decimals', 'dividing-decimals']],
      ['Tính nhanh, nhân chia với 10; 100; 0,1; 0,01', ['decimals-by-powers-of-ten']],
      ['Hình tam giác, hình thang', ['area-of-a-triangle']],
      ['Chu vi và diện tích hình tròn', ['circumference-area-circle']]
    ], head: ['Nội dung và bài học để ôn']
  },
  9: {
    time: '15h30 đến 17h00', mins: '90 phút', how: 'làm trên phiếu trả lời trắc nghiệm', parts: '12 câu nhiều lựa chọn, 4 câu đúng sai và 6 câu trả lời ngắn', you: 'bạn',
    basis: 'Sở nói đề làm trên phiếu trả lời trắc nghiệm nhưng không đăng ma trận. Khung 12, 4, 6 câu và chủ đề từng câu ở đây lấy theo các bộ đề ôn của giáo viên, ghi là soạn theo ma trận của Sở GD&amp;ĐT Hải Phòng. Đề ngày 29/12 có thể khác đôi chút.',
    topics: [
      ['Phần I · Câu 1', 'Căn bậc hai, căn bậc ba', ['square-roots-radicals', 'cube-roots']],
      ['Câu 2', 'Tính giá trị biểu thức có căn', ['square-roots-multiply-divide']],
      ['Câu 3', 'Rút gọn biểu thức có căn', ['simplifying-root-expressions']],
      ['Câu 4', 'Điều kiện xác định của căn thức', ['square-roots-radicals']],
      ['Câu 5', 'Nhận biết phương trình, hệ phương trình bậc nhất hai ẩn', ['simultaneous-equations-intro']],
      ['Câu 6', 'Cặp số là nghiệm của hệ', ['simultaneous-equations-intro']],
      ['Câu 7', 'Giải hệ rồi tính giá trị biểu thức', ['solving-simultaneous-equations']],
      ['Câu 8', 'Bất đẳng thức, bất phương trình bậc nhất', ['inequalities-and-properties', 'linear-inequalities-one-unknown']],
      ['Câu 9', 'Tỉ số lượng giác của góc nhọn', ['acute-angle-trig-ratios']],
      ['Câu 10', 'Đường tròn, vị trí của điểm, tâm và trục đối xứng', ['intro-to-circles']],
      ['Câu 11', 'Vị trí tương đối của hai đường tròn', ['two-circle-positions']],
      ['Câu 12', 'Đường thẳng và đường tròn, tiếp tuyến', ['line-circle-positions']],
      ['Phần II · Câu 1', 'Biểu thức chứa căn', ['simplifying-root-expressions']],
      ['Câu 2', 'Bài toán lập hệ phương trình', ['simultaneous-equation-problems']],
      ['Câu 3', 'Lượng giác trong thực tế', ['right-triangle-side-angle-relations']],
      ['Câu 4', 'Đường tròn, tiếp tuyến, dây cung', ['line-circle-positions', 'arcs-and-chords']],
      ['Phần III · Câu 1', 'Hệ phương trình đưa về bậc nhất', ['solving-simultaneous-equations']],
      ['Câu 2', 'Bất phương trình và bài toán thực tế', ['linear-inequalities-one-unknown']],
      ['Câu 3', 'Căn thức', ['simplifying-root-expressions']],
      ['Câu 4', 'Phương trình chứa ẩn ở mẫu', ['equations-reducible-to-linear']],
      ['Câu 5', 'Lượng giác trong thực tế', ['right-triangle-side-angle-relations']],
      ['Câu 6', 'Đường tròn', ['arcs-and-chords', 'two-circle-positions']]
    ], head: ['Câu', 'Nội dung và bài học để ôn']
  },
  12: {
    time: '15h30 đến 17h00', mins: '90 phút', how: 'làm trên phiếu trả lời trắc nghiệm', parts: '12 câu nhiều lựa chọn, 4 câu đúng sai và 6 câu trả lời ngắn', you: 'bạn',
    basis: `Sở nói đề làm trên phiếu trả lời trắc nghiệm nhưng không đăng ma trận. Khung 12, 4, 6 câu ở đây giống <a href="${CUM}" rel="noopener">đề khảo sát ngày 28/11/2026 của cụm trường THPT Hải Phòng</a> và đề thi tốt nghiệp THPT. Tỉ lệ điểm giữa ba chương là do Lemonmath chọn. Đề ngày 29/12 có thể khác đôi chút.`,
    topics: [
      ['Ứng dụng đạo hàm: đơn điệu, cực trị, giá trị lớn nhất và nhỏ nhất, tiệm cận, đồ thị, bài toán thực tế', ['monotonicity-extrema', 'max-min-values', 'asymptotes', 'graphing-functions', 'derivative-real-problems'], '5 điểm'],
      ['Vectơ và tọa độ trong không gian', ['vectors-in-space', 'coordinate-system-space', 'vector-coordinate-operations'], '2,75 điểm'],
      ['Khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn của mẫu ghép nhóm', ['grouped-range-iqr', 'grouped-variance-sd'], '2,25 điểm']
    ], head: ['Nội dung và bài học để ôn', 'Điểm trong đề ôn']
  }
};
const css = `@font-face{font-family:Toan;src:url(/${ROOT}/toan.woff2) format("woff2");font-display:swap}
*{box-sizing:border-box}body{font:17px/1.6 system-ui,sans-serif;color:#173832;max-width:720px;padding:20px;margin:auto;overflow-wrap:anywhere}h1{font-size:clamp(25px,5vw,34px);line-height:1.25;margin:.5em 0}h2{font-size:clamp(20px,4vw,25px);line-height:1.3;margin:1.6em 0 .5em;scroll-margin-top:12px}h3{font-size:18px;margin:1.6em 0 .4em}
a{color:#005a4d;font-weight:600;text-underline-offset:3px}nav{display:flex;flex-wrap:wrap;gap:6px 18px}nav a{padding:8px 0}
.papers{padding:0;list-style:none}.papers li{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #c9ded7;padding:10px 0}.papers a{padding:10px}.papers a:first-child{background:#005a4d;color:#fff;border-radius:9px;padding:10px 18px;text-decoration:none}
.note{background:#fff7d2;border-radius:10px;padding:10px 14px}small{color:#47625b}
.wide{overflow-x:auto}.wide table{border-collapse:collapse;width:100%}.wide th,.wide td{border:1px solid #bfd8cd;padding:7px 9px;text-align:left;vertical-align:top;overflow-wrap:normal}.wide th{background:#eef7f2}
.q{border-top:1px solid #c9ded7;padding:14px 0}.q p{margin:.35em 0}.opts{display:grid;gap:2px 14px;padding-left:14px}.fig{margin:10px 0;text-align:center;overflow-x:auto}.fig svg{max-width:100%;height:auto}.num{border-collapse:collapse;margin:10px auto;display:block;overflow-x:auto;width:fit-content;max-width:100%}.num td{border:1px solid #6d857d;padding:4px 9px;text-align:center;white-space:nowrap}.num td:first-child{white-space:normal}
details{background:#eef7f2;border-radius:10px;padding:0 14px;margin-top:10px}details[open]{padding-bottom:10px}summary{cursor:pointer;font-weight:650;color:#075b4b;padding:10px 0}
math{font-family:Toan,"STIX Two Math","Cambria Math",math}mtd{text-align:left;padding:.08em 0}
.goc{padding-top:.3em;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 20' preserveAspectRatio='none'%3E%3Cpath d='M2 18 50 3 98 18' fill='none' stroke='black' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E") top/100% .3em no-repeat}
a:focus-visible,summary:focus-visible{outline:3px solid #bc5200}@media(max-width:520px){.num{font-size:14px}.num td{padding:4px}.opts{grid-template-columns:repeat(2,1fr)!important}.opts.one{grid-template-columns:1fr!important}}
@media print{nav,.papers,footer{display:none}}`;
// Chrome chừa khoảng trống sau dấu căn khi công thức nằm trong dòng: thu lại, kể cả trong lời giải vừa mở
const ROOTS = `<script>{const fit=(at)=>at.querySelectorAll('msqrt,mroot').forEach((r)=>{const x=r.tagName.toLowerCase()==='mroot'?r.firstElementChild:r.lastElementChild,gap=r.getBoundingClientRect().right-x.getBoundingClientRect().right;if(gap>1.5)r.style.marginRight=(1-gap)+'px'});
document.fonts.ready.then(()=>fit(document));document.addEventListener('toggle',(e)=>fit(e.target),true)}</script>`;

function page(siteUrl, dir, title, desc, body, analytics) {
  const url = `${siteUrl}/${ROOT}/${dir}`;
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Lemonmath</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}">
<style>${css}</style>${analytics}</head><body>${body}${body.includes('<msqrt') ? ROOTS : ''}</body></html>`;
}

/* id bài học -> [địa chỉ, tên]; bài đổi tên hay bị xoá thì build báo lỗi ngay */
function lessonIndex() {
  const { grades } = JSON.parse(fs.readFileSync(path.join(__dirname, '../../data/curriculum.json'), 'utf8'));
  const at = {};
  for (const g of grades) for (const ch of g.chapters) for (const l of ch.lessons) at[g.n + '/' + l.id] = [`/vi/lop-${g.n}/${ch.id}/${l.id}/`, l.vi];
  return (g, id) => {
    if (!at[g + '/' + id]) throw Error(`[Hải Phòng] không có bài ${id} ở lớp ${g}`);
    return `<a href="${at[g + '/' + id][0]}">${at[g + '/' + id][1]}</a>`;
  };
}

module.exports = function hp(out, analytics = '', siteUrl = 'https://lemonmath.com') {
  const link = lessonIndex();
  const write = (dir, html) => { const d = path.join(out, ROOT, dir); fs.mkdirSync(d, {recursive: true}); fs.writeFileSync(path.join(d, 'index.html'), html); };
  const grades = Object.keys(INFO);
  fs.mkdirSync(path.join(out, ROOT), {recursive: true});
  fs.copyFileSync(path.join(__dirname, 'toan.woff2'), path.join(out, ROOT, 'toan.woff2'));
  write('', page(siteUrl, '', 'Đề ôn kiểm tra học kì 1 môn Toán Hải Phòng lớp 5, 9, 12 (29/12/2026)',
    'Lịch kiểm tra học kì 1 môn Toán của Hải Phòng ngày 29/12/2026 và 10 đề ôn mỗi lớp 5, 9, 12, có đáp án, thang điểm và lời giải từng câu.',
    `<nav><a href="/vi/">Lemonmath</a><a href="../">Ôn học kì I</a></nav><main><h1>Đề ôn kiểm tra học kì 1 môn Toán Hải Phòng</h1>
<p>Học sinh lớp 5, 9 và 12 của Hải Phòng kiểm tra chung môn Toán vào <b>chiều thứ Ba 29/12/2026</b>. Lemonmath soạn sẵn 10 đề ôn cho mỗi lớp. Đề nào cũng có đáp án, thang điểm và lời giải từng câu.</p>
<ul class="papers">${grades.map(g => `<li><a href="${g}/">Toán ${g} · 10 đề ôn</a><span>${INFO[g].mins}</span></li>`).join('')}</ul>
<h2>Lịch kiểm tra môn Toán ngày 29/12/2026</h2>
<div class="wide"><table><thead><tr><th>Lớp</th><th>Giờ làm bài</th><th>Cách làm bài</th></tr></thead><tbody>${grades.map(g => `<tr><td><b>${g}</b></td><td>${INFO[g].time}<br>(${INFO[g].mins})</td><td>${INFO[g].how[0].toUpperCase() + INFO[g].how.slice(1)}</td></tr>`).join('')}</tbody></table></div>
<p><small>Theo <a href="${SO}" rel="noopener">hướng dẫn trên trang của Sở GD&amp;ĐT Hải Phòng</a>. Cùng buổi chiều, trước môn Toán, lớp 5 làm bài Tiếng Việt, lớp 9 và 12 làm bài Ngữ văn. Giờ có mặt và phòng kiểm tra, các em xem thông báo của trường.</small></p>
<p class="note">Sở đã công bố ngày, giờ và cách làm bài, chưa công bố số câu của từng đề. Trang mỗi lớp ghi rõ Lemonmath dựa vào đâu để soạn. Đây là đề ôn tập, không phải đề của Sở.</p>
<h2>Ôn thế nào trong những ngày còn lại?</h2>
<p>Làm một đề mỗi ngày và bấm giờ như lúc kiểm tra. Làm xong mới mở đáp án cùng số để tự chấm. Câu nào sai thì xem lại bài học ở cuối trang của lớp, hôm sau tự làm lại câu đó.</p>
<p>Thầy cô có thể in thẳng tệp PDF khổ A4 cho cả lớp, hoặc gửi link trang này vào nhóm lớp.</p>
<p>Bạn thấy chỗ nào chưa ổn, xin <a href="/vi/lien-he/">báo cho Lemonmath</a> kèm lớp, số đề và số câu.</p></main>`, analytics));
  for (const g of grades) {
    const it = INFO[g], You = it.you[0].toUpperCase() + it.you.slice(1);
    const rows = Array.from({length: 10}, (_, i) => {
      const id = String(i + 1).padStart(2, '0');
      return `<li><a href="de-${id}.pdf">Đề ${id}</a><a href="giai-${id}.pdf" aria-label="Đáp án, thang điểm đề ${id}">Đáp án – thang điểm</a></li>`;
    }).join('');
    // tên nội dung và các bài học đứng chung một ô, để bảng vừa màn hình điện thoại
    const topics = it.topics.map(r => {
      const at = r.findIndex(Array.isArray);
      return `<tr>${r.map((c, i) => i === at ? '' : `<td>${i === at - 1 ? `<b>${c}</b><br>${r[at].map(id => link(g, id)).join('<br>')}` : c}</td>`).join('')}</tr>`;
    }).join('');
    // phương án dài một cột thì giữ một cột cả trên điện thoại
    const first = fs.readFileSync(path.join(__dirname, g, 'de-01.html'), 'utf8').replace(/<div class="opts" style="grid-template-columns:repeat\([12],1fr\)">/g, m => m.replace('class="opts"', 'class="opts one"'));
    write(g + '/', page(siteUrl, g + '/', `10 đề ôn học kì 1 Toán ${g} Hải Phòng có đáp án`,
      `10 đề ôn kiểm tra học kì 1 Toán lớp ${g} cho học sinh Hải Phòng (29/12/2026), ${it.mins}: ${it.parts}. Có đáp án và lời giải từng câu, tải PDF miễn phí.`,
      `<nav><a href="/vi/">Lemonmath</a><a href="../">Đề ôn Hải Phòng</a></nav><main><h1>10 đề ôn học kì 1 · Toán ${g} · Hải Phòng</h1>
<p><b>Chiều thứ Ba 29/12/2026, ${it.time} (${it.mins}), ${it.how}.</b></p>
<p>Mỗi đề có ${it.parts}. ${You} in đề khổ A4 và bấm giờ ${it.mins}. Làm xong, ${it.you} mở đáp án cùng số để tự chấm.</p>
<nav aria-label="Trong trang này"><a href="#de-so-1">Làm đề số 1 ngay trên màn hình</a><a href="#noi-dung">Nội dung cần ôn</a></nav>
<h2>Tải 10 đề và đáp án (PDF)</h2><ul class="papers">${rows}</ul>
<p class="note">${it.basis}</p>
<h2 id="de-so-1">Đề số 1</h2><p>${You} làm ra giấy trước, rồi mở lời giải từng câu. Câu nào sai, ${it.you} xem bài học ở <a href="#noi-dung">bảng cuối trang</a>.</p>
${first}
<h2 id="noi-dung">Nội dung cần ôn</h2><div class="wide"><table><thead><tr>${it.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${topics}</tbody></table></div></main>
<nav aria-label="Chọn lớp">${grades.filter(k => k !== g).map(k => `<a href="../${k}/">10 đề ôn Toán ${k}</a>`).join('')}<a href="/vi/lop-${g}/">Các bài học Toán ${g}</a></nav>
<footer><p><small>Đề ôn tập do Lemonmath biên soạn, không phải đề của Sở. <a href="/vi/lien-he/">Báo chỗ chưa ổn</a></small></p></footer>`, analytics));
    for (const f of fs.readdirSync(path.join(__dirname, g))) if (f.endsWith('.pdf')) fs.copyFileSync(path.join(__dirname, g, f), path.join(out, ROOT, g, f));
  }
  return [ROOT, ...grades.map(g => ROOT + '/' + g)];
};
module.exports.ROOT = ROOT;
