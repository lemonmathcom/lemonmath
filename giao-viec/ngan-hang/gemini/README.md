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

Lần chạy thật đầu tiên (09/12/2026 05:34, gemini-3.5-flash): đọc lướt xong trong 11 giây, nhưng lần chép "trang 4–6" không trả
lời sau hơn 7 phút (thư viện google-genai mặc định chờ mãi). Đã sửa: chờ tối đa `cho_toi_da_giay` (420) giây, quá giờ thử lại một lần
rồi chia đôi phần trang; mất mạng thử lại 3 lần; đọc lướt và chép câu dùng `thinking_level` = `muc_suy_nghi_khi_chep` ("low"; mô hình
không nhận thì tự bỏ); nhóm câu giải lại bị lỗi được làm lại ở lần chạy sau (trạng thái `cho-kiem-tra`, tối đa 3 lần);
`dang-chay.lock` của cửa sổ đã đóng không còn chặn lần chạy sau (kiểm PID còn sống).

Thử chương trình không cần mạng: Gemini giả lập trong phiên 08/12/2026 (đọc file, chia trang, 429 theo phút và theo ngày,
câu trả lời bị cắt, giải lại lệch đáp án, chạy tiếp sau khi hết hạn mức) đều chạy đúng; chưa chạy với Gemini thật.

## Làm sạch tài liệu để đăng thành file tải về (từ 09/12/2026)

Chủ dự án yêu cầu 08/12/2026: các file trong MATH 2 KNTT được căn chỉnh lại, bỏ đầu trang, chân trang, watermark, thành PDF
(và Word nếu có bản Word) để đăng tải trên web. Chương trình `lam_sach.py` (chạy bằng `LAM-SACH.bat`, không dùng Gemini):

- Đầu/chân trang = dòng ở 9% trên/dưới của trang lặp lại đúng chữ, đúng chỗ trên ≥ 35% số trang (số trang so theo mẫu
  "Trang #/#"), hoặc chữ của trang web chia sẻ. Số đứng riêng chỉ bỏ khi lặp lại ở cùng chỗ (tài liệu 1–2 trang: khi nằm ở mép ngoài).
  Không bỏ dòng "Họ và tên/Lớp/Điểm", dòng chấm. Dòng "Câu 12.", "Bài 4." không bao giờ khớp vì so đúng chữ (đã thử: quy số
  về # thì xoá nhầm câu hỏi).
- Hình trang trí: trong luồng nội dung PDF (pikepdf), bỏ mọi đường vẽ, ảnh, hình nhóm nằm trọn trong dải mép trang chỉ chứa
  đầu/chân trang (dải dừng trước dòng nội dung đầu tiên), và hình lặp lại cùng chỗ ở dải không sạch. Đường cắt (clip) giữ nguyên.
- Watermark: chữ chéo lặp lại cùng chỗ ≥ 30% số trang, chữ ≥ 16pt lặp lại giữa trang ≥ 60%, chữ của trang web chia sẻ,
  ảnh 3–60% trang lặp lại giữa trang ≥ 60%, watermark Acrobat (/PieceInfo, /Artifact /Watermark, /OC), chú thích /Watermark.
  Gỡ trong luồng nội dung theo vị trí + cỡ chữ, nên chữ bài nằm dưới watermark không bị đụng. Bỏ cả lệnh tự mở web khi mở file.
- Kiểm tra sau khi gỡ: mỗi trang không được mất chữ nào ngoài các dòng đã định bỏ; mất thì ghi "nên xem lại".
- Chân trang mới: "<tác giả/đơn vị lấy từ đầu/chân trang cũ, hoặc 'Biên soạn: …', hoặc cuối tên file> … Tải miễn phí tại
  lemonmath.com · Trang i/n" (Arial cắt gọn bằng fontTools; chữ sáng trên nền tối).
- Word (.docx cùng tên hoặc trong .rar cùng tên): xoá đầu/chân trang cũ và watermark, chân trang mới có trường PAGE/NUMPAGES.
  Máy có Word (pywin32) thì PDF xuất lại từ Word.
- Kết quả: `tai-lieu-sach\tai-lieu\lop-NN\<loai>\<nam-hoc>\<ma>\lemonmath_LNN_<ma>_<ten>.pdf` (đúng mẫu khoá R2 mà
  tools/library.js nhận), `danh-sach.json`, `bao-cao-lam-sach.txt`. Mã = mã của chương trình Gemini (sha1 nội dung file).

Đã thử 09/12/2026 trên 5 file thật (Toán 6–9) + 2 file gắn watermark giả: không mất chữ nội dung, giữ trang bìa, dòng chấm.

### Khi chủ dự án nhắn "xem tài liệu sạch"
1. Stage `tai-lieu-sach\danh-sach.json`, `bao-cao-lam-sach.txt` và vài PDF (nhất là file "NÊN XEM LẠI"), mở vài trang mỗi file
   so với bản gốc trong MATH 2 KNTT.
2. Ghi `tai-lieu-sach\duyet.json` = `{"ma": [các mã đạt]}` lên máy (SendUserFile rồi device_commit_files).
3. Chủ dự án chạy `DUA-LEN-DROPBOX.bat` (chép file đã duyệt sang Dropbox\Lemonmath.com\tai-lieu-r2, máy không có Dropbox thì sang
   `C:\TaiLieuToan\_lemonmath\tai-lieu-r2`) rồi `TAI-LEN-R2.bat`.
4. Khi nhắn "đã tải tài liệu sạch lên R2": đưa các mục vào Thư viện (data/library.json cần thêm trường ghi tác giả/đơn vị gốc,
   chưa làm), build, push.
