# 30 đề luyện cuối học kì I, mẫu Hà Nội 18/12/2026 (lớp 5, 9, 12)

- `<lớp>/de-NN.pdf`, `<lớp>/giai-NN.pdf` → /vi/on-hk1/luyen-2026/<lớp>/ (tools/hk1.js). Không còn mã nguồn dựng đề ban đầu.
- `src/dap-an.json`: chữ của lời giải, sửa nội dung đáp án ở đây. `src/dap_an.py <thư mục ra>` dựng **Đáp án – thang điểm** theo mẫu của Sở Hà Nội, vào 10 năm 2026 (dùng chung tools/hcm22/src/render.py). Điểm từng ý của lớp 5 (tự luận) và lớp 9 do Lemonmath chia (`POINTS`), đề chỉ ghi điểm cả bài.
- `src/de.py <đề chưa gắn chân trang> <thư mục ra>`: dựng lại những dòng có công thức (phân số có tử trên, mẫu dưới), thay đầu trang bằng "Đề ôn tập số N – Kiểm tra học kì 1", bỏ dòng giám thị, số báo danh, mã đề; hình và bảng giữ nguyên. Đề chưa gắn chân trang lấy từ git, bản trước 20/12/2026. Đã so từng kí tự phần đề ngày 23/12/2026: chỉ mất dấu gạch chéo và ngoặc thừa quanh tử, mẫu.
