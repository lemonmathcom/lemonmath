---
name: lemonmath-ngan-hang-cau-hoi
description: 'Soạn, dịch, chấm mức độ và sửa câu hỏi cho ngân hàng câu hỏi lemonmath.com theo chương, theo lớp (trắc nghiệm, đúng sai, trả lời ngắn, tự luận; song ngữ Việt – Anh), rồi đăng và đếm lại trên Tạo đề. Dùng khi được giao thêm câu cho một chương hay lớp, khi chủ dự án nói chương nào ít câu, đề bị lặp câu, đáp án sai, "làm tiếp lớp …", hoặc khi sửa câu ở Tạo đề, Tạo phiếu, Luyện toán, kể cả khi không nhắc chữ "ngân hàng". Use when writing or fixing question-bank batches for lemonmath.com.'
---

# Soạn một đợt câu hỏi cho ngân hàng

Mục tiêu của chủ dự án (29/12): mỗi chương có nhiều câu thật sự khác nhau, không phải câu chỉ đổi số. Dạng mới quý hơn số lượng.

## 1. Chọn phần cần soạn
1. Đọc Hand-off trong `/channel_private/MEMORY.md` và dòng mới nhất về ngân hàng trong `/channel_private/projects.md`, rồi ghi chú thread "Nghiên cứu lại ngân hàng câu hỏi" (`.task-notes/…5hgZhjm…/working-notes.md`) để biết lớp nào đã xong.
2. Trong repo (xem skill lemonmath-dang-len-trang để gắn repo, tạo nhánh): đọc mục "Ngân hàng câu hỏi: câu khác nhau ở mỗi chương" và "Đề, phiếu ra nhiều lần không lặp câu" trong `CLAUDE.md`.
3. Đo khoảng trống: `giao-viec/ngan-hang/THIEU-DANG.md` (sinh lại bằng `npm run build && node tools/qa/do-da-dang.js --md giao-viec/ngan-hang/THIEU-DANG.md`). Mục tiêu mỗi bài lớp 10–12, chỉ tính câu không tự sinh: trắc nghiệm 8 NB · 12 TH · 10 VD · 4 VDC, 12 đúng sai, 12 trả lời ngắn, 5 tự luận. Bỏ qua bài là đề thi thử cố định và bài chiến lược làm bài (practice-paper-*, exam-format-strategy, entrance-exam-overview).
4. Mỗi đợt khoảng 100–370 câu, gọn trong một chương hay một lớp.

## 2. Viết câu
- Mỗi bài một tệp `giao-viec/ngan-hang/chuong/g<lớp>_<tên>.py` dùng `cau.py` (loại MC, TF, SA, TL). Câu có bài riêng thì đặt trường `lesson`.
- Nội dung:
  - Lời đề, lời giải theo phong cách SGK Kết nối tri thức; câu kiểu thi bám sát đề THPT quốc gia; lời giải chi tiết, có dẫn giải.
  - Tiếng Việt viết chuẩn, không văn nói ("Có bao nhiêu bạn…", không "Mấy bạn…").
  - Gắn mức độ đúng: Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao.
  - Trả lời ngắn: đáp số vừa 4 ô phiếu THPT 2026, có câu làm tròn cụ thể; bỏ số 0 thừa (1,1 không phải 1,10).
  - Không hỏi "tìm giá trị/điều kiện của tham số m" dưới bất kì cách diễn đạt nào.
  - Không phân số gạch chéo, không dấu $ sát dấu cách, dấu phẩy thập phân trong công thức viết `{,}`.
  - Theo chương trình: không đổi biến, không từng phần; lớp 11 hình không gian giải bằng cách tổng hợp (chưa học vectơ, toạ độ).
  - Câu có hình phải có hình SVG vẽ bằng mã, quan hệ hình học thử lại bằng số; không đăng câu thiếu hình.
  - Chuỗi có dấu phẩy trên (f'(x)) trong Python dùng r"…", không r'…'.
- Tính lại từng đáp án bằng máy (khoảng 3 phần trăm câu cũ trên web từng sai đáp án hoặc có hai phương án đúng, và thầy cô dùng thẳng câu để ra đề cho lớp) bằng sympy, toạ độ ngẫu nhiên, trước khi ghi; kiểm cả phương án nhiễu để không có hai phương án cùng đúng.
- Ghi vào dữ liệu: `python3 giao-viec/ngan-hang/chuong/them.py <tệp> <pack>` (ghi `data/question-bank-lemonmath.json`, tự rải đáp án A–D). Đặt tên pack `lm<lớp>-<viết tắt>`.
- Dạng câu tự sinh của chương đó: chấm lại mức độ trong `data/question-gen-levels.json` (khoá `<bài>|<dạng>`).

## 3. Bản tiếng Anh
1. `NODE_OPTIONS=--max-old-space-size=7000 LM_FIGURE_CHECK=0 node tools/translate-question-bank.js --refresh --audit`; mẫu còn thiếu ở `tmp/question-bank-english/pending.json`.
2. Viết các tệp `en_g<lớp>_*.py` gọi `soan-tay/dich.py`. Tiếng Anh tự nhiên, không chép chữ Việt vào bản Anh. Thuật ngữ: Ư/ƯC/ƯCLN/B/BC/BCNN → D/CD/GCD/M/CM/LCM.
3. Chạy lại audit đến khi remaining = 0, rồi `node tools/audit-question-bank-english.js`.

## 4. Kiểm và đăng
1. `check.js --all`, `node --test tools/test/*.test.js` (đạt hết), dựng web; kiểm mọi câu của pack có trong bản dựng và không câu nào bị bộ lọc tham số m ẩn.
2. Đo lại khoảng trống của lớp vừa soạn.
3. Đăng theo skill lemonmath-dang-len-trang (Hand-off có dòng "Question bank / site content batches: just do it"; nếu trong cuộc này chủ dự án đã yêu cầu hỏi trước từng đợt thì hỏi "Đưa lên trang").
4. Trang thật: mở /vi/giao-vien/ bằng trình duyệt, Tạo đề, chọn lớp và chương vừa soạn, ghi số mới so với số cũ (ví dụ "Lớp 11 (7.500), trước 7.387").
5. Ghi một dòng vào `projects.md` và ghi chú thread: pack nào, bao nhiêu câu, commit, số trên trang thật, lớp tiếp theo.
