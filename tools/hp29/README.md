# Đề ôn Toán học kì 1 cho học sinh Hải Phòng (kiểm tra ngày 29/12/2026)

Trang: /vi/on-hk1/hai-phong-2026/ (lịch kiểm tra) và /5/, /9/, /12/ (10 đề mỗi lớp, đề số 1 làm ngay trên màn hình). Dựng bởi `page.js`, gọi từ `tools/hk1.js`.

## Điều đã biết chắc và điều suy ra (kiểm 24/12/2026)

- Theo [trang của Sở GD&ĐT Hải Phòng](https://haiphong.edu.vn/tin-tuc-su-kien/to-chuc-kiem-tra-danh-gia-cac-bai-kiem-tra-dinh-ky-cuoi-hk-i-cuoi-nam-hoc-doi-v/ctmb/10/6879) (văn bản 8324/KH-SGDĐT): thứ Ba 29/12/2026, buổi chiều. Toán 5: 15h55–16h35, 40 phút, làm trên đề. Toán 9 và 12: 15h30–17h00, 90 phút, phiếu trả lời trắc nghiệm, có mã đề. Trang có nói tới ma trận nhưng không đăng, không nêu số câu.
- Lớp 9: khung 12 + 4 + 6 và chủ đề từng câu theo các bộ đề ôn của giáo viên chia sẻ trên mạng, ghi là soạn theo ma trận của Sở Hải Phòng. Chưa thấy bản ma trận gốc.
- Lớp 12: khung 12 + 4 + 6 như đề khảo sát 28/11/2026 của cụm trường THPT Hải Phòng và đề tốt nghiệp; tỉ lệ ba chương (5; 2,75; 2,25 điểm) lấy như đề TP.HCM.
- Lớp 5: 4 điểm trắc nghiệm, 6 điểm tự luận theo đề học kì 1 năm học 2025–2026 của vài trường tiểu học ở Hải Phòng.
- Có tin chính thức khác thì sửa `basis` và `topics` trong `page.js`.

## Dựng lại

- Đề sinh từ hạt giống cố định, mười đề của một lớp không lặp câu (`src/uniq.py`). Câu hỏi soạn mới, không chép đề của trường hay giáo viên khác.
- Cần: `pip install pymupdf qrcode zxing-cpp reportlab sympy playwright fonttools brotli`, Chrome.
- `cd tools/hp29/src && python3 verify.py` (đọc lại chữ in trong đề rồi giải lại; phải in "Không phát hiện lỗi."), `python3 build.py .. 5,9,12` (60 PDF), `python3 web.py` (đề số 1 dạng HTML và phông `toan.woff2`).
- `src/render_hp.py` dùng khung của `tools/hcm22/src/render.py`: lớp 5 gọn trong 2 trang, lớp 9 và 12 gọn trong 3 trang.
- Sau buổi kiểm tra, làm trang đề thật và lời giải theo mục 2 của `tools/hcm22/README.md` (chỉ đăng khi chủ dự án đồng ý).
