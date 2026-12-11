# Giao việc: tách câu từ đề thật lớp 6–9 vào Ngân hàng câu hỏi (từ 1/12/2026)

Người làm: **Codex** (đã làm 4.184 câu lớp 10–12 trong `data/question-bank-archive.json`, commit 57e4d71, cùng định dạng).
Chủ dự án chốt ngày 1/12/2026: lớp 6–9 tăng câu bằng cách tách câu từ **đề thật** trong `C:\TaiLieuToan`.

Cách giao (chủ dự án): mở Codex trong repo `lemonmathcom/lemonmath`, gõ
**"Làm theo giao-viec/ngan-hang/CODEX-L6-9-TACH-CAU.md, làm từng đợt, mỗi đợt commit và push."**

## 1. Mục tiêu

- Trang `/vi/ngan-hang-cau-hoi/`: mỗi bài học lớp 6, 7, 8, 9 có **ít nhất 30 câu** (đếm cả câu trong bài học, câu đề thật, câu tài liệu).
- Xem bài nào đang thiếu và thiếu bao nhiêu: `node tools/qa/thieu-cau.js --grade 9 --list` (bài thiếu nhiều nhất đứng đầu).
  Ngày 1/12/2026: lớp 6 thiếu 280 câu (22/29 bài), lớp 7 thiếu 358 (24/28), lớp 8 thiếu 445 (29/32), lớp 9 thiếu 715 (42/43).
- Thứ tự làm: **lớp 9 → 8 → 7 → 6** (lớp 9 đông người dùng nhất và thiếu nhiều nhất). Trong một lớp, chọn đề sao cho câu rơi vào các bài đang thiếu.
- Không cần làm các bài đã đủ 30 câu; gặp câu của bài đã đủ thì vẫn được lấy nếu câu hay, nhưng ưu tiên bài thiếu.

## 2. Nguồn (chỉ tầng A + B: đề của Bộ, Sở, Phòng, trường)

- `C:\TaiLieuToan\thcs.toanmath.com\…` và `C:\TaiLieuToan\toanmath.com\…`: đề giữa HK1, cuối HK1, giữa HK2, cuối HK2 lớp 6–9; đề khảo sát; đề tuyển sinh vào lớp 10 (chính thức, thi thử của Sở/Phòng/trường); đề học sinh giỏi cấp huyện/tỉnh (chỉ lấy câu hợp chương trình, thường là VDC).
- Ưu tiên năm học mới (2026–2027, 2025–2026, 2024–2025), đề có đáp án hoặc hướng dẫn chấm, đề theo chương trình GDPT 2018 (sách Kết nối tri thức trước; Chân trời sáng tạo, Cánh Diều vẫn được vì cùng chương trình).
- KHÔNG dùng: SGK, sách in, tài liệu đang bán (tailieumontoan), thư mục `From Dropbox`, lời giải "Được thực hiện bởi AI" của trang khác làm lời giải của mình (chỉ để đối chiếu).
- Đề vào 10: gắn câu vào bài lớp 9 (hoặc lớp 8, lớp 7 nếu nội dung câu thuộc bài lớp đó, ví dụ hằng đẳng thức → lớp 8).
- Tránh trùng: cùng một đề có thể nằm ở hai thư mục; một câu hay bị chép lại ở nhiều đề. Bỏ câu có đề (sau khi bỏ khoảng trắng, dấu câu) trùng câu đã có trong ngân hàng.

## 3. Cách làm mỗi đề (giống lô lớp 10–12)

1. Mã tài liệu 6 kí tự như các lô trước (base32 chữ thường của SHA-1 file nguồn, `[a-z2-7]{6}`), không trùng mã đã có.
2. Tải file gốc lên R2: `kho-de-thi/nguon-ngan-hang/lop-0N/<mã>/de-goc.<docx|pdf>` (qua `tools/r2/TAI-LEN-R2.bat` hoặc cách đã dùng ở lô 10–12).
   `sourceQuestions` trong `tools/question-bank.js` hiện chỉ nhận `de-goc.docx`: nếu nguồn là PDF thì sửa kiểm tra đó cho nhận cả `de-goc.pdf` (giữ nguyên các điều kiện khác).
3. Thêm vào `data/question-bank-archive.json`:
   - `documents[<mã>] = { grade, title, href, sha1 }`; `title` giữ tên đơn vị ra đề, ví dụ "Đề cuối học kì 1 Toán 9 năm 2025 – 2026 phòng GD&ĐT Cầu Giấy – Hà Nội".
   - mỗi câu một mục trong `questions`: `{ code, type, anchor, title, lesson, skill, levels, prompt, options, answer, solution }`, đúng như các câu lớp 10–12.
4. Tách câu:
   - Trắc nghiệm 4 phương án → `mc` (`answer` A–D); đúng sai 4 ý → `tf` (`answer` 4 chữ T/F, `levels` 4 mức theo thứ tự a–d); trả lời ngắn → `sa`; tự luận → `tl`.
   - Bài tự luận nhiều ý: ý nào đứng độc lập được (đủ dữ kiện khi đứng một mình) thì tách thành câu riêng; ý dùng kết quả ý trước thì chép kèm dữ kiện cần thiết vào đề hoặc giữ chung một câu.
   - Hình học cần hình vẽ: mô tả đủ bằng lời; nếu không mô tả được thì bỏ câu (không chèn ảnh chụp đề).
   - Nếu buộc phải giữ hình lấy từ file Word (như lô 10–12): viết `<img src="…/hinh/<tên>.png" alt="Hình trong tài liệu gốc" width="<rộng px>">` đúng chỗ của hình (rộng = `wp:extent cx / 9525`, hoặc `width` trong style VML × 4/3 nếu tính bằng pt). Công thức dạng ảnh nằm giữa câu thì để liền trong câu, KHÔNG thêm dòng trống trước/sau (lỗi 12/2026: mỗi ảnh thành một đoạn, hình xếp thành cột dọc). Hình đứng một mình trên dòng thì để một dòng riêng. Không lấy bản `mc:Fallback` (ảnh bị lặp). Hình ghép từ nhiều ảnh/hình vẽ (nhóm `wpg:wgp`, `v:group`) phải dựng lại thành một ảnh theo vị trí trong nhóm; bảng nằm trong hộp văn bản (`w:txbxContent`) phải chép thành bảng Markdown. `npm run build` dừng nếu gặp ảnh Markdown, ảnh thiếu width hoặc 5 ảnh liền nhau.
   - Mỗi đoạn của file Word là một dòng (xuống dòng đơn); trang web hiện mỗi dòng trên một dòng riêng.
   - Đề giữ nguyên lời và số liệu của đề thật (đây là câu đề thật, có ghi nguồn); chỉ sửa lỗi chính tả, đổi công thức sang LaTeX trong `$…$`.
5. Lời giải: viết lời giải Lemonmath theo văn phong SGK Kết nối tri thức ("Ta có …", "Suy ra …", kết thúc "Vậy …"), đủ bước như bài làm đạt điểm tối đa; có đáp án/hướng dẫn chấm của đề thì đối chiếu. **Giải lại mọi câu bằng Python** (sympy hoặc tính số); câu nào đáp án đề gốc sai thì sửa theo kết quả đúng và ghi trong commit.
6. Nhãn:
   - `lesson`: đúng một mã bài trong `data/curriculum.json` của lớp đó (`g9/…`); `skill`: tên dạng bài, tối đa 12 chữ.
   - `levels`: thang 4 mức trong `giao-viec/muc-do/THANG-DO.md`, xét theo học sinh đúng lớp vừa học xong bài. Phân vân thì chọn mức thấp hơn. Lô 10–12 gần như không có NB và VDC: ở lô này hãy gắn đúng mức thật, câu cuối đề và câu HSG thường là VDC.
7. Quy ước viết như các câu lớp 10–12 đã có: công thức LaTeX trong `$…$` hoặc `$$…$$` (không `\(` `\[`), số thập phân `2{,}5` trong công thức, toạ độ và khoảng `(1; 2)`, `[0; 3]`, số từ 4 chữ số `6\,400`, không dùng `$` cho tiền (viết "đồng", "nghìn đồng").

## 4. Mỗi đợt (khoảng 15–20 đề hoặc 400–600 câu)

1. `npm run build` phải chạy xong (sourceQuestions sẽ dừng build nếu thiếu trường, sai đáp án mc/tf, sai mã bài).
2. `node tools/qa/thieu-cau.js --grade <lớp>` ghi số trước/sau vào commit.
3. Commit + push lên `main` (GitHub Actions tự đăng lên Cloudflare). Tên commit dạng: "Ngân hàng: thêm N câu đề thật lớp 9 (M đề), lớp 9 còn thiếu K câu".
4. Ghi một dòng vào bảng tiến độ dưới đây.

## 5. Tiến độ

| Ngày | Lớp | Số đề | Số câu thêm | Còn thiếu (lớp đó) | Commit |
|---|---|---|---|---|---|
| 1/12/2026 | (bắt đầu) | | | L6 280 · L7 358 · L8 445 · L9 715 | |
| 11/12/2026 | 6 | 1 | 11 | L6: 3 → 1 | f0141f50 |
| 11/12/2026 | 6 | 1 | 18 | L6: 1 → 0 | 7bcd5b6c |
