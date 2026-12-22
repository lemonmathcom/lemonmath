# Đề Toán TP.HCM, kiểm tra cuối học kì I ngày 22/12/2026

Theo hướng dẫn của Sở GD&ĐT TP.HCM (hướng dẫn gửi các trường ngày 03/12/2026, hoatieu.vn ghi số Công văn 13086/SGDĐT-GDPT; VnExpress, Giáo dục Việt Nam, Đời sống và Pháp luật đưa tin 03–11/12/2026): lớp 5, 9, 12 kiểm tra chung môn Toán thứ Ba 22/12/2026, Ngữ văn (lớp 5: Tiếng Việt) ngày 21/12. Giờ làm bài chưa thấy công bố.

Cấu trúc đề Sở công bố (dùng cho bộ đề ôn):
- Lớp 5: 35 phút, 6 ý trắc nghiệm (3 điểm) + 6 ý tự luận (7 điểm); Số và phép tính 6 điểm, Hình học và đo lường 4 điểm.
- Lớp 9: 90 phút, 6 câu tự luận (Phụ lục 5): căn thức; PT tích, PT chứa ẩn ở mẫu, BPT; tỉ số lượng giác; biểu thức diện tích/chu vi có hình tròn, hình quạt, vành khuyên; bài toán lập PT/hệ PT; đường tròn và tiếp tuyến.
- Lớp 12: 90 phút, 12 câu nhiều lựa chọn (3 điểm), 4 câu đúng sai (4 điểm), 6 câu trả lời ngắn (3 điểm); chương I 5 điểm, chương II 2,75 điểm, chương III 2,25 điểm; 4 mã đề, phiếu trắc nghiệm của Bộ.

## 1. Bộ 10 đề ôn mỗi lớp (đã làm)

- Mã nguồn: `src/` (Python 3; in bằng Chrome qua playwright, hình vẽ bằng ReportLab, chân trang bằng PyMuPDF + qrcode + zxing-cpp; kiểm đáp số cần SymPy). Đề sinh từ hạt giống cố định nên chạy lại ra đúng nội dung cũ.
- `render.py` (viết lại 23/12/2026): lời giải là **Đáp án – thang điểm** theo mẫu của Sở Hà Nội, kì thi vào 10 năm 2026 (bảng Câu · Ý · Đáp án · Điểm); công thức qua `tools/footer/toan_mathml.py`, phân số luôn có tử trên, mẫu dưới; gặp phân số gạch chéo thì dừng, báo lỗi. Điểm lấy từ chính đề (`points`).
- Dựng lại PDF: `cd tools/hcm22/src && python3 build.py .. 12,9,5`
- Kiểm đáp số: `python3 verify.py` (phải in "Không phát hiện lỗi."). Bộ kiểm đọc lại chính chữ in trong đề (phương trình, bất phương trình, căn thức, biểu thức, tọa độ…), chuyển sang SymPy và giải lại; câu khoảng đơn điệu thì xét dấu đạo hàm trên từng phương án; câu đúng sai tính lại từng ý.
- Trang web: `page.js` (gọi từ `tools/hk1.js`) → /vi/on-hk1/tphcm-2026/ và /vi/on-hk1/tphcm-2026/<lớp>/.

## 2. Trang đề thật và lời giải tham khảo (khung đã có, chưa đăng)

`de-that/page.js` chỉ dựng trang khi có `de-that/papers/<lớp>.json`. Mẫu file: `de-that/mau/12.json`.

Việc cần làm sau buổi thi (chỉ đăng khi chủ dự án đồng ý):
1. Chờ hết giờ làm bài của lớp đó ở mọi trường; điền giờ kết thúc vào `END` trong `de-that/page.js`.
2. Lấy đề từ nguồn đáng tin (thông báo của Sở, của trường, hoặc 2 báo lớn đăng cùng một bản). Ghi đủ địa chỉ vào `links`, đặt `sourceChecked: true`. Không dùng logo, không chép đáp án của nơi khác.
3. Gõ lại nguyên văn từng câu vào `questions` (kí hiệu Unicode như các đề ôn). Lớp 12 đủ 22 câu, có `code` là mã đề.
4. Giải lần 1 → `answer` + `solution`. Giải lần 2 độc lập, không nhìn lần 1 → `recheck`. Trang từ chối dựng nếu hai lần khác nhau.
5. Kiểm bằng máy: với mỗi câu có thể tính (phương trình, đạo hàm, cực trị, tọa độ, thống kê…), viết phép tính SymPy vào `de-that/check_<lớp>.py` (theo cách của `src/verify.py`) và chạy cho đến khi khớp; câu chứng minh thì đọc soát tay theo từng bước.
6. Đối chiếu với đáp án công bố khác (nếu có) → `keyCompared: true`; câu nào lệch thì giải lại, ghi rõ trong lời giải.
7. Đặt `checked: true` cho từng câu đã qua cả hai lần giải và kiểm máy; `updated` là giờ Việt Nam (+07:00).
8. Dựng thử trên nhánh riêng, xem trang và bản in; chỉ hợp nhất vào main khi chủ dự án đồng ý.
