# Ngân hàng câu hỏi: tăng số câu (từ 1/12/2026)

Chủ dự án nhắn 1/12/2026: "khi vào ngân hàng câu hỏi, số câu còn quá ít cho mỗi chủ đề, mỗi lớp". Chốt cùng ngày: làm cả ba làn.

Xem số câu từng bài và phần còn thiếu: `node tools/qa/thieu-cau.js [--target 30] [--grade N --list] [--json f]`.
Mục tiêu trước mắt: 30 câu/bài (1/12/2026 sau khi gộp câu bài học: còn thiếu ~5.870 câu, 90% ở lớp 1–9).

| Làn | Lớp | Ai làm | Giao việc | Ghép vào trang |
|---|---|---|---|---|
| Câu trong bài học | 1–12 | (có sẵn) | – | `lessonQuestions` trong tools/question-bank.js, tự động mỗi lần build (2.753 câu) |
| Tách câu đề thật | 6–9 | Codex | `CODEX-L6-9-TACH-CAU.md` | Codex thêm vào data/question-bank-archive.json, tự build + push |
| Đề cương tách sẵn (batchNN_raw.txt) | 6 | chủ dự án gửi file, Pro kiểm + ghép | `de-cuong/README.md` | `python3 giao-viec/ngan-hang/de-cuong/make.py .` → data/question-bank-decuong.json (`outlineQuestions`); 08/12/2026: 356 câu lớp 6 (THCS Long Toàn) |
| Câu Lemonmath soạn mới (gói NH) | 1–5 | 15 tài khoản Claude Free | `BANG-GIAO-NH-L1-5.md`, gói ở `goi/` | `python3 tools/qa/nganhang.py apply` → data/question-bank-lemonmath.json |
| Bộ sinh câu tự động | 105 bài tính toán lớp 1–5 | Pro (mã) | – | tools/question-gen.js (`LESSONS`: bài → các dạng), 24 câu/bài, `generatedQuestions` trong tools/question-bank.js; thêm bài = thêm một dòng vào `LESSONS`; kiểm thử `node --test tools/test/question-gen.test.js`. Câu tự sinh không tính trong thieu-cau.js |

## Khi chủ dự án nhắn "nhận bài NH" (việc của Pro)
1. Stage các file `*-NH-*-ketqua.md` trong Dropbox `Lemonmath.com/viec da lam`.
2. `python3 tools/qa/nganhang.py check <file>`: LỖI ở câu nào thì câu đó bị bỏ khi ghép; CẢNH BÁO (định mức, rải đáp án, họ câu) chỉ để xem.
   Giải lại bằng Python vài câu VD/VDC mỗi file (đáp án sai là lỗi nặng nhất); câu sai thì sửa trong file rồi mới ghép.
3. `python3 tools/qa/nganhang.py apply <file> ...` (chạy lại cùng file thì thay phần của gói đó, không chèn trùng).
4. `npm run build`, xem trang /vi/ngan-hang-cau-hoi/, commit + push; đánh dấu ☑ trong BANG-GIAO-NH-L1-5.md; chuyển file vào `viec da lam/da dang`.
5. Gói thiếu nhiều câu: tạo lại gói cho đúng bài bằng `nganhang.py pack --acc <TK> --n <k mới> <bài> ...`.

Chuẩn tiểu học: `CHUAN-NGAN-HANG-TIEU-HOC.md` + `vi-du-tieu-hoc.md` (16 câu/bài: mc 8, tf 2, sa 6; song ngữ; có lời giải; gắn YCCĐ, dạng, mức, họ câu).
Chuẩn THCS–THPT (24 câu/bài) có trong tài liệu Project `claude/LM-NH-chuan-ngan-hang.md`; chép thành `CHUAN-NGAN-HANG-THCS-THPT.md` + `vi-du-thcs-thpt.md` khi cần gói NH cho lớp 6–12.
