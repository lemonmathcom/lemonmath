# Câu tách từ đề cương → Ngân hàng câu hỏi (từ 08/12/2026)

Đợt đầu: file `batch01_raw.txt` chủ dự án gửi 08/12/2026 (168 dòng JSON, cùng bộ với `Dropbox/Lemonmath.com/outputs/lemonmath-batch01-20261208`):
Đề cương ôn tập cuối HK1 Toán 6 năm học 2024–2025, Trường THCS Long Toàn, TP Bà Rịa, 12 đề × 7 bài, mỗi bài kèm một biến thể.

- Dữ liệu: `data/question-bank-decuong.json` (`documents` + `questions`), đọc bằng `outlineQuestions` trong `tools/question-bank.js`.
- Hình: `assets/img/ngan-hang/<mã>-deNN[-bt]-baiK.svg` (SVG thuần, vẽ bằng `figs.py`).
- Tạo lại: `python3 giao-viec/ngan-hang/de-cuong/make.py .` (cần `pip install sympy`). Mọi đáp số tính bằng mã và so với đáp án của bản trích; lệch là dừng.

## Cách làm

- Bài nhiều ý độc lập được tách thành từng câu (Bài 1 a–f, Bài 2 a–c, Bài 3 a–b, Bài 4 a–b), mỗi câu gắn đúng bài học lớp 6 và mức của riêng nó.
  Ý dùng chung dữ kiện (Bài 5, 6, 7) giữ thành một câu.
- Câu gốc: giữ lời đề của trường, ghi nguồn bằng tên tài liệu. Chưa có file gốc trên R2 nên `href` để trống và nút dưới câu mở bài học;
  khi có file thì điền `href` (câu tự chuyển sang "Xem tài liệu gốc").
- Câu biến thể (`"variant": true`): của Lemonmath, xếp theo bài học (công cụ giáo viên không ghi tên trường cho câu này).
- Lời giải viết lại theo văn phong SGK (Ta có…, Suy ra…, Vậy…), không dùng lời giải vắn tắt của bản trích.
- Câu nhận biết hình (Bài 6), biểu đồ tranh, biểu đồ cột kép: vẽ lại hình. Hình 4 ô xếp 2 × 2 để đọc được trên điện thoại.
  Khi trong hình có hình vuông/hình thoi/hình chữ nhật mà đề hỏi hình bình hành (hoặc hình vuông khi hỏi hình chữ nhật), lời giải có *Lưu ý* về hình đặc biệt.

## Không đưa lên (lí do)

| Câu | Lí do |
|---|---|
| Đề 5 Bài 4b | "giảm mấy lần" không rõ nghĩa (bản trích ghi CAN_KIEM_TRA) |
| Đề 8 Bài 6, Đề 12 Bài 6 | lời đề tự mâu thuẫn (hỏi hình này, nêu cạnh hình kia) và trùng hình với Đề 1, Đề 11 |
| Đề 9 Bài 2c | mất số mũ khi trích |
| Đề 9 Bài 5, Đề 10 Bài 6 | không có số liệu/hình |
| Đề 11 Bài 7 | không kiểm được hình "lục giác đều ghép từ hình thang cân đáy 1 m, 3 m, cao 2 m" |
| Đề 12 Bài 7 | không rõ dải cỏ ở trong hay ngoài vườn |
| Đề 3 Bài 5 | cùng dữ liệu với Đề 4 Bài 5 |
| Đề 6 Bài 7 | gần trùng Đề 4 Bài 7 (chỉ khác cửa 5 m/6 m) |
| Đề 6 Bài 2d, Đề 10 Bài 3b, Đề 11 Bài 1d, các ý 1f lặp lại | trùng nguyên văn câu khác |
| Biến thể Đề 12 Bài 4b | trùng số liệu biến thể Đề 1 Bài 4b |

Biến thể đã sửa: Đề 11 Bài 7 (bỏ chữ "lục giác đều": 6 hình thang đáy 2 m, 4 m, cao 2 m không ghép được lục giác đều vừa bức tường),
Bài 6 của Đề 3, 6, 11, 12 (đổi một hình để chỉ có một đáp án), Đề 9 Bài 5 (vẽ biểu đồ thay cho câu cho sẵn số).
Đề 11 Bài 5 (gốc): số liệu cột đọc từ bản trích, đã vẽ lại biểu đồ đúng các số đó.

## Đợt sau

Các file `batchNN_raw.txt` cùng định dạng: thêm một tài liệu vào `documents`, viết phần dữ liệu cho từng bài theo mẫu trong `bai1.py`…`bai5_7.py`
(hoặc tách thành module mới), chạy `make.py`, rồi `node tools/qa/thieu-cau.js --grade N` và `npm run build`.
