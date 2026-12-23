# Đề ôn tập (lớp 1–4, 6–8) và đề ôn thi vào lớp 10

23/12/2026, chủ dự án: "Tạo ra các bộ đề thi đăng web và đính chân trang kêu gọi tải về", chọn "10 đề" mỗi khối. Mỗi đề là một mục `loai: "de-luyen"` trong `data/library-online.json`, trang `/vi/tai-lieu/<slug>/` và `/resources/<slug>/`, cuối trang có khối "Tải đề về máy" (PDF, Word).

| Tệp | Đề | Cấu trúc |
|---|---|---|
| g1.py, g2.py | Đề ôn tập số 1–10 – Kiểm tra học kì 1 · Toán 1, 2 | 35 phút: 6 trắc nghiệm (3 điểm), 1 đúng sai (1), 2 trả lời ngắn (1), 3 tự luận (5) |
| g3.py, g4.py | Đề ôn tập số 1–10 – Kiểm tra học kì 1 · Toán 3, 4 | 40 phút: như trên, 4 tự luận (2 + 1 + 1,5 + 0,5) |
| g6.py, g7.py, g8.py | Đề ôn tập số 2–10 – Kiểm tra học kì 1 · Toán 6, 7, 8 (Đề 1 soạn tay 18/12) | 90 phút: 8 trắc nghiệm (2), 2 đúng sai (2), 4 trả lời ngắn (2), 4–5 tự luận (4) |
| v10.py, v10_hinh.py | Đề ôn thi vào lớp 10 số 1–10 · Toán 9 | 120 phút, 5 bài tự luận như đề Hà Nội 2025, 2026: I thống kê, xác suất (1,5); II biểu thức chứa căn (1,5); III lập phương trình, hệ, Viète (2,5); IV hình không gian thực tế + đường tròn (4); V tối ưu (0,5). Điểm từng ý ghi cuối lời giải của ý, "($0{,}5$ điểm)": trang dùng nó để lập bảng đáp án Câu · Ý · Đáp án · Điểm khi tải về |

Lớp 1–4 viết hoàn toàn bằng chữ (không cần hình), xưng "em". Đề vào 10 có 8 bài hình học phẳng (T1–T8 trong v10_hinh.py), Đề 9 và 10 dùng lại T2, T8 với số liệu khác.

## Cách sinh

Mỗi lớp một tệp, mỗi câu một hàm trong `SLOTS`. Số liệu chọn ngẫu nhiên theo hạt giống cố định (lớp, số đề), đáp án và lời giải tính bằng mã. `common.py` có các hàm viết số, phân số `\dfrac`, số thập phân có dấu phẩy và lớp `Paper` (rải đều đáp án A–D, câu đúng sai luôn có cả ý đúng và ý sai).

```
python3 tools/de-on-tap/dump.py 7 3            # xem Đề 3 lớp 7
python3 tools/de-on-tap/build.py 6,7,8         # kiểm, không ghi
python3 tools/de-on-tap/build.py --ghi 6,7,8   # ghi vào data/library-online.json
python3 tools/de-on-tap/build.py --ghi 1,2,3,4,v10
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

Trong `en.json`, mỗi `§` là một công thức theo thứ tự bản Việt; câu tiếng Anh đổi thứ tự thì viết `§1`, `§2`… cho mọi công thức. Câu tiếng Anh không được có chữ số (mọi số nằm trong `§`). Tên người, đồ vật đếm được, thứ trong tuần ở đề tiểu học được thay bằng `‹p›`, `‹n›`, `‹d›` (bảng NAMES, NOUNS, DAYS trong dich.py) nên một câu tiếng Anh dùng cho mọi đề.

## Đầu đề bản tải về

Đề của Lemonmath (`nguon_chan_trang: "Lemonmath"`) có đầu đề gọn (23/12/2026): tên đề ở giữa, dưới là môn, lớp, thời gian, rồi Họ và tên, Lớp; cuối đề có "HẾT". Không có bảng tên Sở, số báo danh, mã đề. Trang đáp án mở đầu bằng "ĐÁP ÁN VÀ LỜI GIẢI" và thang điểm. Chân trang mọi trang ghi "Biên soạn bởi Lemonmath" (không có dòng "Nguồn"). Mã ở `paperDownloadFooter` (tools/build.js) và `assets/paper-download.js`.
