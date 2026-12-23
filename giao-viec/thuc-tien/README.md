# Bài toán thực tiễn: giao Gemini phần lớp 1–5 (23/12/2026)

Chủ dự án muốn mỗi bài học có ví dụ đời thường và mỗi bài kiểm tra mini kết thúc bằng một câu đời thường, nhẹ nhàng, thú vị.
Lớp 6–12 đã làm xong. Lớp 1–5 giao Gemini theo 10 gói (90 bài: 80 câu cuối bài kiểm tra, 47 ví dụ).

## Chủ dự án làm
1. Mở một cuộc trò chuyện mới với Gemini (bản Pro), đính kèm `LM-thuc-tien-giao-Gemini.txt`, gõ `Gói 1`.
2. Tải tệp `TT-01.txt` về hoặc bấm đưa lên Google Drive. Gõ `Tiếp` cho tới Gói 10.
3. Nhắn Claude: "nhận bài thực tiễn".

## Claude làm khi nhận
1. `python3 tools/qa/thuc_tien.py check <các tệp>`: soát khuôn, tính lại đáp số, so số hai bản. LỖI thì mục không được chèn; XEM là nên đọc lại.
2. Lỗi nhỏ thì sửa ngay trong tệp. Nhiều lỗi thì gửi chủ dự án một câu lệnh `Sửa gói N` kèm danh sách lỗi.
3. Đọc bằng mắt từng mục: có đúng phạm vi bài không, số liệu có thật được không, tiếng Anh có tự nhiên không. Máy không soát được ba điều này.
4. `python3 tools/qa/thuc_tien.py apply <các tệp>`, rồi `node tools/lesson-templates-en.js --ghi`.
5. `node tools/check.js --all && npm run build`, commit, push. `thuc_tien.py con-lai` in các mục còn thiếu.

## Các tệp
- `CHI-DAN.md`: chỉ dẫn cho Gemini. `viec.txt`: việc, bối cảnh, phạm vi từng bài. `bai-mau.txt`: năm bài mẫu (đã nằm trên web).
- `moc.txt`: số câu, số ví dụ của từng bài lúc giao, để biết bài nào đã nhận.
- Dựng lại tệp giao sau khi sửa: `python3 tools/qa/thuc_tien.py pack LM-thuc-tien-giao-Gemini.txt`.

## Làm trực tiếp trên Chrome của chủ dự án (23/12/2026)

- Xong cả 10 gói (127 mục), bản đã sửa ở `ket-qua/`. Gói 1 đến Gói 9 do Gemini soạn, Claude rà và sửa; Gói 10 (lớp 5) Claude tự viết vì Gemini hết hạn mức.
- Mỗi gói một cuộc trò chuyện mới, đính kèm một tệp chỉ gồm chỉ dẫn và dữ liệu của gói đó, lệnh "Gói N … in toàn bộ trong một khối mã". Mỗi gói mất khoảng 40 giây. Tài khoản miễn phí hết hạn mức sau khoảng 9 gói, vài giờ sau mới dùng lại được.
- Máy kiểm chỉ bắt lỗi số và khuôn. Đọc tay vẫn phải sửa phần lớn các mục: lời giải vượt phạm vi, phép nhân viết ngược, ví dụ thiếu câu hỏi, chi tiết gượng.
