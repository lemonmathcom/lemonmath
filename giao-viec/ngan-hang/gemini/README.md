# Gemini soạn câu hỏi từ tài liệu PDF (từ 08/12/2026)

Chủ dự án yêu cầu 08/12/2026: giao Gemini làm toàn bộ việc biến file trong `C:\TaiLieuToan\MATH 2 KNTT` thành câu hỏi đúng chuẩn
ngân hàng. Không điều khiển tài khoản Claude/Gemini trên trình duyệt (điều khoản dịch vụ không cho phép): chương trình gọi Gemini
qua **khoá API** (Google AI Studio, gói miễn phí), chạy trên máy chủ dự án theo lịch Windows mỗi giờ.

- Bản trên máy: `C:\TaiLieuToan\_lemonmath\gemini-nganhang\` (bản lưu ở thư mục này; sửa ở đây rồi chép sang máy).
- Hướng dẫn cho chủ dự án: `DOC-TRUOC.txt`. Cấu hình: `cau-hinh.json`. Danh sách bài lớp 6–9: `bai-hoc-6-9.json`
  (tạo lại từ data/curriculum.json, bỏ chương "Ôn thi vào lớp 10").
- Quy trình mỗi tài liệu: tải PDF lên Gemini (Files API) → đọc lướt (lớp, đơn vị/tác giả, trang chỉ có lời giải) →
  chép câu theo từng 6 trang (JSON theo mẫu, câu dài quá thì tự chia đôi) → giải lại độc lập từng câu, so đáp án.
  Hết hạn mức ngày (429 PerDay) thì ghi `nghi_den` và dừng; hạn mức Gemini đặt lại lúc nửa đêm giờ Mỹ (~15:00 giờ Việt Nam).
- Bỏ qua "Sách Giáo Khoa Toán THCS" (sách bài tập của NXB, tầng D), file .docx/.rar trùng PDF.

## Khi chủ dự án nhắn "nhận bài Gemini"
1. `device_request_folder_access` thư mục `C:\TaiLieuToan\_lemonmath\gemini-nganhang\ket-qua`, stage các `*.meta.json` + `*.jsonl`
   (không cần `*.can-xem.jsonl` trừ khi muốn vẽ hình cho câu cần hình).
2. `python3 tools/qa/gemini_nhap.py <thư mục đã stage>` (xem trước) rồi `--ghi` → `data/question-bank-tailieu.json`.
   Chỉ nhận câu đúng mẫu và khớp đáp án khi giải lại; câu lệch được liệt kê để xem tay.
3. Đọc tay vài câu mỗi tài liệu (đề có đúng tài liệu không, lời giải, mức độ, bài học), `node tools/qa/thieu-cau.js`, `npm run build`, push.

Thử chương trình không cần mạng: Gemini giả lập trong phiên 08/12/2026 (đọc file, chia trang, 429 theo phút và theo ngày,
câu trả lời bị cắt, giải lại lệch đáp án, chạy tiếp sau khi hết hạn mức) đều chạy đúng; chưa chạy với Gemini thật.
