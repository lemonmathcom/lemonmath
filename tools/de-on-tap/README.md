# Đề ôn tập kiểm tra học kì 1 (lớp 6, 7, 8)

Đề ôn tập số 2–10 cho mỗi lớp 6, 7, 8 (23/12/2026, chủ dự án: "Tạo ra các bộ đề thi đăng web và đính chân trang kêu gọi tải về", chọn "10 đề" mỗi khối; Đề 1 có từ 18/12/2026). Mỗi đề là một mục `loai: "de-luyen"` trong `data/library-online.json`, trang `/vi/tai-lieu/<slug>/` và `/resources/<slug>/`, cuối trang có khối "Tải đề về máy" (PDF, Word).

## Cấu trúc đề

90 phút, theo chương trình Kết nối tri thức đến hết học kì 1:

- Phần I: 8 câu nhiều lựa chọn, 2 điểm (0,25 điểm/câu)
- Phần II: 2 câu đúng sai, 2 điểm
- Phần III: 4 câu trả lời ngắn, 2 điểm (0,5 điểm/câu)
- Phần IV: 5 bài tự luận (lớp 8: 4 bài), 4 điểm, điểm ghi đầu mỗi bài

## Cách sinh

Mỗi lớp một tệp (`g6.py`, `g7.py`, `g8.py`), mỗi câu một hàm trong `SLOTS`. Số liệu chọn ngẫu nhiên theo hạt giống cố định (lớp, số đề), đáp án và lời giải tính bằng mã. `common.py` có các hàm viết số, phân số `\dfrac`, số thập phân có dấu phẩy và lớp `Paper` (rải đều đáp án A–D, câu đúng sai luôn có cả ý đúng và ý sai).

```
python3 tools/de-on-tap/dump.py 7 3            # xem Đề 3 lớp 7
python3 tools/de-on-tap/build.py 6,7,8         # kiểm, không ghi
python3 tools/de-on-tap/build.py --ghi 6,7,8   # ghi vào data/library-online.json
```

`build.py` giữ nguyên mã (`ma`) và đường dẫn của đề đã có, đổi tên Đề 1 thành "Đề ôn tập số 1 – Kiểm tra học kì 1 · Toán N", và sinh lại câu nếu trùng một câu đã có ở đề khác cùng lớp. Sửa một hàm thì chạy lại `--ghi`: mọi đề của lớp đó đổi theo.

## Bản tiếng Anh

Mỗi câu chữ cần một mẫu tiếng Anh trong `data/question-bank-english.json`. Đề sinh tự động dùng lại một số ít câu, nên dịch theo câu ở `en.json` (604 câu) thay vì gọi Gemini:

```
node tools/translate-question-bank.js --refresh --audit   # liệt kê mẫu còn thiếu
python3 tools/de-on-tap/dich.py thieu                     # câu chưa có trong en.json, đánh số
python3 tools/de-on-tap/dich.py nhap <tệp "số|English">   # thêm câu
python3 tools/de-on-tap/dich.py --ghi                     # ghi mẫu tiếng Anh
```

Trong `en.json`, mỗi `§` là một công thức theo thứ tự bản Việt; câu tiếng Anh đổi thứ tự thì viết `§1`, `§2`… cho mọi công thức.

## Đầu đề bản tải về

Đề của Lemonmath (`nguon_chan_trang: "Lemonmath"`) có đầu đề gọn (23/12/2026): tên đề ở giữa, dưới là môn, lớp, thời gian, rồi Họ và tên, Lớp; cuối đề có "HẾT". Không có bảng tên Sở, số báo danh, mã đề. Trang đáp án mở đầu bằng "ĐÁP ÁN VÀ LỜI GIẢI" và thang điểm. Chân trang mọi trang ghi "Biên soạn bởi Lemonmath" (không có dòng "Nguồn"). Mã ở `paperDownloadFooter` (tools/build.js) và `assets/paper-download.js`.
