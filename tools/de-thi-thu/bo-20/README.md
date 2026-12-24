# 20 đề thi thử tốt nghiệp THPT, số 2 đến số 21 (24/12/2026)

Đề soạn mới của Lemonmath: mỗi đề 12 câu nhiều lựa chọn, 4 câu đúng sai, 6 câu trả lời ngắn, 90 phút. Mỗi câu sinh từ một khuôn có số liệu cố định, đáp án tính bằng mã.

- `khung.py`: hàm `mc`, `tf`, `sa`, viết số, đa thức, mặt phẳng, hình SVG. Chữ trong `<...>` là phép tính Python.
- `mc1.py`, `mc2.py`: phần I, 12 ô × 7 khuôn × 3 bộ số. `tf1.py`, `tf2.py`: phần II, 4 ô × 10 khuôn × 2 bộ số. `sa1.py`, `sa2.py`: phần III, 6 ô × 10 khuôn × 2 bộ số.
- `ghep.py <thư mục>`: chia khuôn cho 20 đề (hai đề chung nhau nhiều nhất 2 khuôn, không để hai câu cùng ý tưởng trong một đề), rải đều đáp án A–D, ghi `de.json`, `dich.json`, `hinh/`. Hạt giống cố định, chạy lại ra y hệt.
- `kiem.py <thư mục>/dich.json`: đọc số từ đề bài rồi tính lại bằng cách khác (sympy, tích phân số, duyệt hết). Câu đọc đồ thị, bảng biến thiên (ct1, ct2, ct4, ct5, mx2, mx3, mx5, tc7) và phần II phải xem bằng mắt.
- `chen_bo.py <thư mục>`: chèn vào data/library-online.json, chép hình, thêm câu tiếng Anh vào tools/de-on-tap/en.json. Sau đó chạy `node tools/translate-question-bank.js --refresh --audit`, `python3 tools/de-on-tap/dich.py --ghi`, `node tools/audit-question-bank-english.js`.
- `thu.py <mô-đun> [khuôn|all]`: thử và đọc từng khuôn. `anh.py <mô-đun>`: xem mọi hình của một mô-đun.

Sửa một câu: sửa ở khuôn, chạy lại ghep → kiem → chen_bo. Đừng đặt hai hệ phương trình `cases` trong cùng một dòng đề: bản PDF tải về bị chồng chữ.
