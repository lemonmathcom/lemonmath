# Trợ lý Gemini cho giáo viên

Nhánh `tro-ly-gemini` (08/12/2026). Chưa đăng: chủ dự án nhắn "đăng đi" thì gộp vào `main`.

## Có gì

- Trang **Lớp học của tôi** (/vi/lop-hoc/, /classroom/): sau khi giáo viên đăng nhập có thẻ "✨ Trợ lý Gemini" và trang `#/tro-ly`.
- Năm việc: soạn câu hỏi, viết lời giải chi tiết, gợi ý cách dạy, soát lỗi đề/lời giải, hỏi tự do; chọn lớp 1–12 hoặc không chọn.
- Câu trả lời hiện công thức bằng KaTeX, có nút chép.
- Mỗi giáo viên 40 lượt/ngày, cả web 400 lượt/ngày (bảng `rate`, tự xoá sau 2 ngày). Lemonmath không lưu câu hỏi, câu trả lời.

## Vì sao chỉ cho giáo viên

Điều khoản Gemini API (bản hiệu lực 23/3/2026) cấm dùng API trong website "hướng tới hoặc có khả năng được người dưới 18 tuổi truy cập". Học sinh không thấy và không gọi được tính năng này: máy chủ đòi phiên đăng nhập giáo viên (`auth`). Không mở tính năng này cho học sinh khi chưa có hướng hợp lệ (chủ dự án chốt 08/12/2026: "chỉ dùng gemini cho giáo viên có tài khoản").

## Mã nguồn

- `api/src/gemini.js`: kiểm tra yêu cầu, lời dặn hệ thống (theo SGK Kết nối tri thức, LaTeX trong `$...$`, dấu phẩy thập phân), gọi `generateContent`, bỏ phần "thought".
- `api/src/index.js`: `POST /v1/ai/ask` (hàm `aiAsk`), `/v1/info` trả `ai: true` khi có khoá.
- Mẫu máy: biến `GEMINI_MODEL` trong `api/wrangler.toml` (đang `gemini-3.6-flash`); bận hoặc lỗi thì thử `gemini-3.5-flash` một lần. Ngày 08/12/2026 gói miễn phí báo 3.7/3.8 Flash quá tải.
- `assets/classroom.js`: `aiView`, `mdLite` (đọc Markdown đơn giản: tiêu đề, danh sách, đậm, bảng, công thức), chữ ở `T.ai`; CSS `.cr-ai-*` trong `assets/style.css`.
- Trang Bảo mật hai thứ tiếng đã thêm mục Trợ lý Gemini, dòng trong bảng "Lưu bao lâu", Google (Gemini API) trong "Ai khác được tiếp cận". Khi đăng, đổi ngày cập nhật ở đầu trang thành ngày đăng.
- Thử: `node --test api/test/gemini.test.mjs` (6 phép thử, không cần mạng). Đã thử thật 08/12/2026 với worker cục bộ + khoá thật: đăng nhập, hỏi, công thức hiện đúng, cả Việt và Anh; `node api/test/api.test.mjs` vẫn đủ 74 phép thử.

## Bật lên (chủ dự án làm)

1. Google AI Studio, tài khoản thichgiaitoan@gmail.com → API Keys → Create API key (nên đặt tên "Lemonmath website", tách khỏi khoá "Claude - Lemonmath" mà Claude dùng).
2. Nên bật thanh toán (Set up billing) cho dự án của khoá: ở gói miễn phí Google dùng nội dung gửi lên để cải thiện sản phẩm và người của Google có thể đọc; giới hạn cũng rất thấp (5 lượt/phút với Flash).
3. GitHub → lemonmathcom/lemonmath → Settings → Secrets and variables → Actions → New repository secret: tên `GEMINI_API_KEY`, dán khoá.
4. Gộp nhánh vào `main`: workflow `api.yml` tự đưa khoá lên Worker; thiếu secret thì trợ lý chỉ hiện "chưa được bật".
