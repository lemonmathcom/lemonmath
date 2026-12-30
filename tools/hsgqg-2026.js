'use strict';

const slug = 'toan-hsgqg-2026-2027-ngay-1';
const base = '/assets/de-kiem-tra/' + slug + '/';
const paper = {
  ma: 'hsgqga', lop: 12, loai: 'de-thi', ngay_dang: '2026-12-30',
  tieu_de: 'Đề Toán học sinh giỏi quốc gia THPT 2026–2027 · Ngày 1',
  dir: 'vi/tai-lieu/' + slug,
  tep_pdf: base + 'de-va-loi-giai-' + slug + '.pdf',
  exam: base + 'de-thi-' + slug + '.pdf',
  solutions: base + 'loi-giai-de-xuat-' + slug + '.pdf',
  description: 'Đề thi ngày 30/12/2026 gồm 4 câu tự luận, thời gian làm bài 180 phút. Tải PDF đề thi, lời giải và hướng dẫn chấm đề xuất cho từng câu.'
};

function body() {
  return `<nav class="crumbs" aria-label="Đường dẫn"><a href="/vi/">Trang chủ</a><span aria-hidden="true">›</span><a href="/vi/tai-lieu/">Thư viện</a><span aria-hidden="true">›</span><a href="/vi/tai-lieu/?dot=hsg">Học sinh giỏi</a></nav>
    <header>
      <p class="eyebrow">Ngày thi thứ nhất · 30/12/2026</p>
      <h1>${paper.tieu_de}</h1>
      <p class="lead">180 phút · 4 câu tự luận · 5 điểm mỗi câu</p>
    </header>
    <section aria-labelledby="tai-pdf" class="box no-print">
      <h2 id="tai-pdf">Tải PDF khổ A4</h2>
      <p>Lời giải và hướng dẫn chấm là <strong>bản đề xuất</strong>, không phải đáp án chính thức của Bộ Giáo dục và Đào tạo.</p>
      <p class="hero-actions">
        <a class="btn" download href="${paper.tep_pdf}">Đề và lời giải · 4 trang</a>
        <a class="btn btn-ghost" download href="${paper.exam}">Đề thi · 1 trang</a>
        <a class="btn btn-ghost" download href="${paper.solutions}">Lời giải đề xuất · 3 trang</a>
      </p>
    </section>
    <section aria-labelledby="de-thi">
      <h2 id="de-thi">Đề thi</h2>
      <p>Bốn câu lần lượt về hoán vị, vị trí đặt trạm phát sóng, giá trị lớn nhất của đa thức và trò chơi ghi các cặp số.</p>
      <a href="${paper.exam}"><img src="${base}de-thi.png" alt="Mở bản PDF đề thi Toán ngày 30/12/2026" width="1449" height="2048" style="display:block;width:100%;height:auto"></a>
      <p class="hero-actions no-print"><a class="btn btn-ghost" href="${paper.solutions}">Xem lời giải và hướng dẫn chấm đề xuất</a></p>
    </section>`;
}

module.exports = { paper, body };
