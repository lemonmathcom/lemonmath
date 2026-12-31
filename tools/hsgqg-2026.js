'use strict';

const slug = 'toan-hsgqg-2026-2027-ngay-1';
const base = '/assets/de-kiem-tra/' + slug + '/';
const wordFile = pdf => pdf.replace(/\.pdf$/, '.docx');
const paper = {
  ma: 'hsgqga', lop: 12, loai: 'de-thi', ngay_dang: '2026-12-30',
  tieu_de: 'Đề Toán học sinh giỏi quốc gia THPT 2026–2027 · Ngày 1',
  dir: 'vi/tai-lieu/' + slug,
  tep_pdf: base + 'de-va-loi-giai-' + slug + '.pdf',
  exam: base + 'de-thi-' + slug + '.pdf',
  solutions: base + 'loi-giai-de-xuat-' + slug + '.pdf',
  word: base + 'de-va-loi-giai-' + slug + '.docx',
  description: 'Đề thi ngày 30/12/2026 gồm 4 câu tự luận, thời gian làm bài 180 phút. Đọc lời giải và hướng dẫn chấm đề xuất từng câu, xem 5 bài bình luận và làm 5 đề luyện có lời giải.'
};

function body(katex) {
  return `<nav class="crumbs" aria-label="Đường dẫn"><a href="/vi/">Trang chủ</a><span aria-hidden="true">›</span><a href="/vi/tai-lieu/">Thư viện</a><span aria-hidden="true">›</span><a href="/vi/tai-lieu/?dot=hsg">Học sinh giỏi</a></nav>
    <header>
      <p class="eyebrow">Ngày thi thứ nhất · 30/12/2026</p>
      <h1>${paper.tieu_de}</h1>
      <p class="lead">180 phút · 4 câu tự luận · 5 điểm mỗi câu</p>
    </header>
    <nav class="hs-nav no-print" aria-label="Nội dung tài liệu">
      <a href="/vi/tai-lieu/toan-hsgqg-2026-2027/">Tổng hợp cả hai ngày thi</a>
      <a href="#de-thi">Xem đề thi</a>
      <a href="#loi-giai">Đọc lời giải và hướng dẫn chấm</a>
      <a href="#binh-luan">5 bài bình luận</a>
      <a href="#de-luyen">5 đề luyện có lời giải</a>
      <a href="/vi/tai-lieu/toan-hsgqg-2026-2027-ngay-2/">Đề và lời giải ngày 2 →</a>
    </nav>
    <section aria-labelledby="tai-pdf" class="box no-print">
      <h2 id="tai-pdf">Tải đề thi và lời giải</h2>
      <p>Bản Word cho phép chỉnh sửa văn bản, công thức toán và bảng điểm. Bản PDF giữ nguyên các trang gốc để in trên giấy A4.</p>
      <p>Lời giải và hướng dẫn chấm là <strong>bản đề xuất</strong>, không phải đáp án chính thức của Bộ Giáo dục và Đào tạo.</p>
      ${[
        ['Đề và lời giải', paper.tep_pdf],
        ['Đề thi', paper.exam],
        ['Lời giải và hướng dẫn chấm đề xuất', paper.solutions]
      ].map(([label, pdf]) => `<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.6rem;padding:.8rem 0;border-top:1px solid var(--line)">
        <strong>${label}</strong>
        <span style="display:flex;gap:.55rem;flex-wrap:wrap">
          <a class="btn" download href="${wordFile(pdf)}" aria-label="Tải ${label} dạng Word">Word</a>
          <a class="btn btn-ghost" download href="${pdf}" aria-label="Tải ${label} dạng PDF">PDF</a>
        </span>
      </div>`).join('')}
      <p><a download href="${base}word-${slug}.zip">Tải cả 3 tệp Word (.zip)</a></p>
    </section>
    <section aria-labelledby="de-thi">
      <h2 id="de-thi">Đề thi</h2>
      <p>Bốn câu lần lượt về hoán vị, vị trí đặt trạm phát sóng, giá trị lớn nhất của đa thức và trò chơi ghi các cặp số.</p>
      <a href="${paper.exam}"><img src="${base}de-thi.png" alt="Mở bản PDF đề thi Toán ngày 30/12/2026" width="1449" height="2048" style="display:block;width:100%;height:auto"></a>
    </section>
    ${require('./hsgqg-2026-solutions.js').solutions(katex)}
    ${require('./hsgqg-2026-more.js').hub()}`;
}

module.exports = { paper, body };
