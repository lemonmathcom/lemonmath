'use strict';
// Keys match the published question anchors (zero-based only for grade 5).
const topics = {
  5: [[0,'Câu 1–3 · Số thập phân'],[3,'Câu 4 · Xếp thẻ số'],[4,'Câu 5 · Đường cao'],[5,'Câu 6 · Phân số'],[6,'Câu 7 · Đổi đơn vị'],[7,'Câu 8 · Chạy quanh vườn'],[8,'Bài 1 · Đặt tính'],[9,'Bài 2 · Diện tích hình thang'],[10,'Bài 3 · So sánh chiều cao'],[11,'Bài 4 · Tính nhanh']],
  9: [[1,'I · Căn thức'],[2,'II · Phương trình, bất phương trình và bài toán sản xuất'],[3,'III · Bồn hoa hình tròn'],[4,'IV · Hai tiếp tuyến của đường tròn'],[5,'V · Tối đa số vở được tặng']],
  12: [[1,'I · 12 câu trắc nghiệm'],[13,'II.1 · Thống kê'],[14,'II.2 · Hàm phân thức'],[15,'II.3 · Lăng trụ đứng'],[16,'II.4 · Lợi nhuận'],[17,'III.1 · Đọc đồ thị'],[18,'III.2 · Vectơ cùng phương'],[19,'III.3 · Tọa độ máy bay'],[20,'III.4 · Thể tích chóp cụt'],[21,'III.5 · Cực trị'],[22,'III.6 · Tích vô hướng']]
};
module.exports = grade => {
  const links = topics[grade].map(([id,label]) => `<a href="#c${id}">${label}</a>`).join('');
  return `<div class="topics"><strong>Chọn dạng bài</strong><nav aria-label="Dạng bài">${links}</nav>
    <p><a href="/vi/news/#g${grade}">Phân tích các bài trong đề</a> · <a href="/vi/lop-${grade}/">Ôn Toán lớp ${grade}</a></p></div>`;
};
