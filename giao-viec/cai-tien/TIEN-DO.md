# Sổ tiến độ cải tiến lemonmath.com (Đợt 2–4)

Đã phát hành tới Đợt 4 trên [lemonmath.com](https://lemonmath.com/vi/).
Cập nhật lần cuối ngày 16/12/2026 lúc 22:35:29 (giờ Việt Nam).

## Số liệu ban đầu và sau mỗi đợt

| Lúc | Bài test đạt | Cảnh báo khi dựng | Số file dist | Dung lượng dist | Gói vi-g10 (byte) | Gói en-g10 (byte) |
|---|---|---|---|---|---|---|
| Đầu Đợt 2 | 210 | Thiếu 26 mẫu | — | — | — | — |
| Cuối Đợt 2 / đầu Đợt 3 | 212 | 2 | 12971 | 716 MB | 1973757 | 1885939 |
| Cuối Đợt 3 / đầu Đợt 4 | 236 | 2 | 12975 | 714 MB | 2052791 | 1944005 |
| Cuối Đợt 4 | 271 | 2 | 12971 | 708 MB | 2052950 | 1944135 |

## Bảng việc

| Mã | Việc | Trạng thái | Commit | Ghi chú ngắn |
|---|---|---|---|---|
| 2.1 | Lấy code, ghi số liệu ban đầu, mở sổ tiến độ | ĐÃ LÊN TRANG | 6eb573c |  |
| 2.2 | Thêm 26 mẫu câu tiếng Anh còn thiếu | ĐÃ LÊN TRANG | 6eb573c |  |
| 2.3 | Chạy đủ bộ kiểm tra như GitHub Actions | ĐÃ LÊN TRANG | 6eb573c |  |
| 2.4 | Xem thử Đợt 2 trên trình duyệt, sửa lỗi nhỏ | ĐÃ LÊN TRANG | 6eb573c |  |
| 2.5 | Chốt Đợt 2: commit, đẩy `dot2`, tóm tắt đợt trong sổ | ĐÃ LÊN TRANG | 6eb573c |  |
| 3.0 | Tạo nhánh `dot3`, ghi số liệu ban đầu | ĐÃ LÊN TRANG | 5707e63 | Tạo từ main 6eb573c đã chứa dot2. |
| 3.1 | G3 Con đường bài học (và `assets/plan.js`) | ĐÃ LÊN TRANG | 14dec51 | 10 ca lịch học đạt. Kiểm tra tích hợp ở 3.11. |
| 3.2 | T6 Ghi nhận nỗ lực trong tuần | ĐÃ LÊN TRANG | 046d3a7 | 15 ca lịch và tuần đạt, gồm giao tuần chủ nhật và đầu năm. |
| 3.3 | T5 Mã QR cho mã học tập | ĐÃ LÊN TRANG | 3159f94 | Dùng thư viện QR sẵn có. Cần thử quét trên điện thoại thật. |
| 3.4 | N8 Sổ lỗi sai + câu "Tìm lỗi sai" lớp 10 | ĐÃ LÊN TRANG | 3062b26 | 27 câu song ngữ, 3 mẫu mới, remaining 0. Bốn ca sổ lỗi đạt. |
| 3.5 | G5 Lemon dẫn đường | ĐÃ LÊN TRANG | e3aec88 | Dùng lại lemonmath-mark.svg. Một khung lời khuyên tại một thời điểm. |
| 3.6 | T11 Tóm tắt tuần cho bố mẹ | ĐÃ LÊN TRANG | 002939d | 5 ca kiểm thử đạt. Chỉ chia sẻ khi người học chủ động chọn. |
| 3.7 | T3 "Bạn đã sẵn sàng?" (và cách đặt nội dung theo chương) | ĐÃ LÊN TRANG | 8ef401c | 45 câu có nguồn từ bài nền, 18 tệp qua kiểm tra. |
| 3.8 | N3 "Toán để làm gì?" | ĐÃ LÊN TRANG | 0eebd28 | 18 hộp ứng dụng, 9 nguồn đã mở. |
| 3.9 | N9 Bài tương ứng trong ba bộ sách | ĐÃ LÊN TRANG | e542fed | 81 ô đối chiếu qua sáu mục lục NXB. Bờm soát giúp cột Cánh Diều. |
| 3.10 | N5 Câu chuyện toán học | ĐÃ LÊN TRANG | 550fc0b | 9 chuyện, 18 bản từ 252 đến 271 từ. Đủ hai nguồn mỗi chuyện. |
| 3.11 | Chốt Đợt 3: bộ kiểm tra đầy đủ, xem thử, tóm tắt đợt | ĐÃ LÊN TRANG | 4deb56e | 236/236, kiểm tra nội dung và dựng đạt. 12 tổ hợp giao diện cùng thử ngoại tuyến đạt. |
| 4.0 | Tạo nhánh `dot4`, ghi số liệu ban đầu | ĐÃ LÊN TRANG | bd028ea | Từ dot3 4deb56e. Mốc gợi ý VI 3493/4991, EN 3445/4948. |
| 4.1 | T4 Hình kéo thả cho 10 bài lớp 10 | ĐÃ LÊN TRANG | eb0a731 | Đủ 10 hình × 2 ngôn ngữ. 30 vị trí tính tay cùng số đo đối chiếu ghi ở tools/test/drag.test.js. Chrome 360 px kéo chạm mô phỏng, 1280 px kéo chuột, cả hai dùng phím và kiểm tra SVG khi in, 20/20 đạt. |
| 4.2 | N10 Câu sinh theo tham số, chương Vectơ | ĐÃ LÊN TRANG | 035f699 | 9 dạng NB/TH, 180.000 lượt sinh được đối chiếu độc lập. Chrome 360 px mỗi ngôn ngữ 20 đề khác nhau, chấm đúng, mở lại theo seed và type. Mở rộng bằng cách tạo mô đun như vector-questions.js, trả q/o/k/e/seed/kind, khai báo ở data/tools.json, lọc chương khi chọn chế độ và bổ sung kiểm thử độc lập từng dạng. Không lưu câu sinh vào Góc giáo viên. Dời thanh công cụ phía trên hình động để không che điểm kéo. |
| 4.3 | N2 Khởi động và gợi ý từng bước (theo lô, định mức ở 4.3) | ĐÃ LÊN TRANG | 805111e | Lời giải lô 13 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 520 câu. Lớp 9 đã đủ 43 bài khởi động. Lớp 10 trước đợt VI 3493/4991 và EN 3445/4948. |
| 4.4 | N1 Khuôn bài tiểu học lớp 1–2 (theo lô, định mức ở 4.4) | ĐÃ LÊN TRANG | 90ed2ae | Lớp 2 lô 7 · 1 bài song ngữ, qua check.js. |
| 4.5 | Chốt Đợt 4: bộ kiểm tra đầy đủ, xem thử, tóm tắt đợt | ĐÃ LÊN TRANG | 854b384 | Đủ 29 lô. 271/271 kiểm thử, kiểm nội dung và dựng đạt. 708 MB, 12.971 tệp. Gợi ý VI 80,40%, EN 80,13%. Đã phát hành. |

## Lựa chọn tự quyết

- 3.1 Giữ ngưỡng 5 điểm cho gợi ý cũ và 8 điểm cho trạng thái trên đường học. Gộp lượt dựng đầy đủ ở mốc chốt đợt.

- 3.4 Đặt câu tìm lỗi sau đề tạo tự động để giữ số thứ tự q.

- 3.6 Rút ngắn danh sách và tên dài khi bản tóm tắt vượt 119 từ.

## Tóm tắt từng đợt

### Đợt 2
5/5 đã lên trang, dot2 57cd46b, main 6eb573c. Đủ 26 mẫu. Đã xem /vi/ và / trên trang thật ngày 16/12/2026.

### Đợt 3 · dot3
- 12 mục từ 3.0–3.11. Đã phát hành cùng Đợt 4. Xem /vi/lop-10/statements-sets/, /grade-10/statements-sets/, /vi/hanh-trinh/ và /my-progress/.
- npm ci hoàn tất, npm không chạy script cài của canvas và core-js theo cấu hình. Kiểm tiếng Anh 14/14, audit 0 lỗi và 0 cần xem lại. 236/236 kiểm thử và check --all đạt. 51.443 câu song ngữ. Hai cảnh báo cũ nh/g12-6.json. Số tệp tăng 0,03%. Gói lớp 10 tăng 4,00% và 3,08%.
- Chrome mô phỏng 360, 390, 1280 px sáng/tối VI/EN. Kiểm tra gợi ý bằng câu có thật với danh sách rút gọn. Điểm kiểm tra nền không vào nhật kí. Sai 2 và 4 trả đúng hai bài. Thử hai hồ sơ, đường dẫn quay lại sổ sai, mã thử không tự gộp và không còn trong URL. Chưa quét bằng máy ảnh thật.
- Sửa xung đột CSS bản in, nạp QR chân trang theo yêu cầu và bổ sung tài nguyên thiếu khi tắt mạng. Đóng gói lại tài nguyên thay đổi và service worker sau lượt dựng. Tải gói vi-g10, ngắt mạng, mở chương, bài và Hành trình thành công.
- Đã gộp các lượt kiểm thử toàn kho ở mốc tích hợp, kiểm thử riêng từng tính năng. Còn cần kiểm tra thiết bị thật, bản in giấy và soát biên tập. Đề nghị xem cột Cánh Diều và NGUON-KIEM-CHUNG.md.

### Đợt 4 · dot4
- 6 mục từ 4.0 đến 4.5, 29 lô nội dung. Nhánh gồm cả Đợt 3. Đã lên trang thật.
- Hình động lớp 10 có bản in tĩnh. Xem [30 vị trí đối chiếu](../../tools/test/drag.test.js). Chín dạng Vectơ trên trình duyệt, 10.000 hạt giống mỗi dạng mỗi ngôn ngữ. Phiên thử 20 đề liên tiếp mỗi ngôn ngữ không trùng và mở lại đúng đề.
- Khởi động cho 43 bài lớp 9, 5 lô, mỗi bài 3 câu. Bổ sung 13 lô, mỗi lô 40 cặp lời giải NB/TH lớp 10. Bước dẫn nhập theo dạng bài được gắn với từng câu theo nội dung đề, phương án và đáp án. Phần tính toán gốc được giữ lại. Công cụ đo dùng đúng hintSteps trong Luyện toán. Trước khi chốt, kiểm tra tăng 40 câu mỗi lô trên dữ liệu Đợt 3. Kết quả đo lại trên dữ liệu dựng mới ở bảng dưới.
- 11 lô tiểu học, 20 bài lớp 1 và 31 bài lớp 2. Bài tự kiểm tra ngắn hơn làm số câu công khai của toàn bộ ngân hàng chuyển từ 51.443 xuống 51.284. Còn 111 câu riêng cho phiếu bài tập. Thêm 55 mẫu Anh, kể cả biến thể lời giải. Câu sinh riêng cho Luyện toán không vào ngân hàng. 14 chương có trang ôn tập với 90 câu hỏi ở mỗi ngôn ngữ. Sáu chương đơn bài vẫn ôn ngay trong bài như trước.
- Dựng 708 MB, 12971 tệp (thay đổi -0,03%). Gói VI 2052950 byte (0,01%), EN 1944135 byte (0,01%). 2 cảnh báo kích thước nh/g12-6.json có từ trước.
- npm ci theo tệp khoá. npm giữ chặn script cài canvas và core-js. Kiểm tiếng Anh 14/14, 51.395 câu đối chiếu, 56.740 mẫu, 0 thiếu, 0 lỗi và 0 cần xem lại. 271/271 bài kiểm thử cùng check.js --all đạt. Có kiểm tra phép tính đơn giản, số đồ vật theo khai báo và khóa đáp án song ngữ. Hai gợi ý dự phòng từng bị nhận nhầm là tiết lộ đáp án do mở đầu bằng “Choose a”. Đã sửa câu chữ và chạy lại toàn bộ kiểm thử.
- Dùng kiểm tra riêng từng lô, gộp kiểm tra toàn kho và dựng toàn trang tại mốc tích hợp. Xem trên Chrome mô phỏng, không có thiết bị thật hay bản in giấy. Thử 102 trang tiểu học ở 360 px trên bản dựng chọn lọc cùng nguồn, 1.024 màn, 414 lần chấm theo khóa, thử xem cả bài và chế độ in. Có giọng Anh trên máy. Giọng Việt vắng nên đã kiểm tra nút ẩn đúng và thử đường gọi đọc bằng giọng mô phỏng. Cần nghe thử trên điện thoại có giọng Việt.
- Thử năm câu mỗi lô gợi ý ở mỗi ngôn ngữ bằng cách thu gọn danh sách trong trình duyệt. Đã đối chiếu phép tính và nội dung bằng chương trình cùng các mẫu thủ công, vẫn cần người dạy soát toàn bộ nếu muốn xác nhận từng lời giải. Chưa thử trực tiếp cùng trẻ.
- Sau khi xem ảnh chụp, sửa mỗi biểu tượng tất thành một đôi, dùng hình một quả táo thay cho chùm quả. Chạy lại toàn bộ kiểm thử, kiểm nội dung, đối chiếu Anh, dựng toàn trang và thử lại sáu trang vừa thay. Chrome đạt 12 tổ hợp ngôn ngữ, khổ và giao diện sáng/tối, 20 lượt hình tương tác có kéo, phím và SVG in. Đã lưu lớp 10 tiếng Việt và mở chương, bài, Hành trình khi không có mạng. Không dùng máy ảnh thật để quét QR.
- Hãy soát cột Cánh Diều trong [bảng đối chiếu](../../data/textbooks.json) và [nguồn kiểm chứng](NGUON-KIEM-CHUNG.md). Câu đố tuần cần người viết mới mỗi tuần.

| Luyện toán lớp 10 | Trước | Sau | Tăng |
|---|---|---|---|
| Tiếng Việt | 3.493/4.991 (69,99%) | 4.013/4.991 (80,40%) | 520 |
| Tiếng Anh | 3.445/4.948 (69,62%) | 3.965/4.948 (80,13%) | 520 |

### Phát hành và kiểm tra trang thật · 16/12/2026

- **ĐÃ LÊN TRANG** lúc 13:12:52, giờ Việt Nam. [Cloudflare Workers](https://github.com/lemonmathcom/lemonmath/actions/runs/49732173446) đã triển khai bản gộp [c7046fb](https://github.com/lemonmathcom/lemonmath/commit/c7046fbb75560808a83d0d8e477977b0f7b150f7) từ dot4 (854b384), gồm cả dot3 (4deb56e) và dot2 (57cd46b).
- Khi kiểm tra lại, main đã có các cập nhật tiếp theo. Bản [c457a3e](https://github.com/lemonmathcom/lemonmath/actions/runs/49832723595) lúc 22:32:24 vẫn chứa đầy đủ mã Đợt 4. Đã đối chiếu nội dung 15 tệp JS và CSS công khai với Git. Không đăng lại bản cũ.
- Chrome trên máy tính và ở khổ điện thoại mô phỏng, giao diện sáng/tối, tiếng Việt và tiếng Anh. Kiểm tra chương, sẵn sàng, sách, chuyện toán học, tìm lỗi, Hành trình, ghi chú tuần, QR thử cục bộ, chuyển hồ sơ và gợi ý. Thử 8 trang lớp 1–2 với 84 màn, chấm 32 câu. Khởi động lớp 9 hiện đủ 3 đáp án ở mỗi ngôn ngữ.
- Mười hình tương tác ở hai ngôn ngữ đều đáp ứng phím, kéo bằng chuột hoặc chạm mô phỏng và hiện SVG khi in. Luyện Vectơ 20 lần mỗi ngôn ngữ, đề khác nhau và mở lại đúng từ liên kết. Đối chiếu ngân hàng lớp 10 công khai, có đủ 520 câu bổ sung gợi ý mỗi ngôn ngữ, VI 4.013/4.991 và EN 3.965/4.948.
- Mở lại tiến độ trong phiên thử khi đổi Việt–Anh và tải lại trang. Lưu gói lớp 10 tiếng Việt, tắt mạng trong Chrome và mở lại trang chương, bài học, Hành trình thành công. Sau bản tối ưu di động, đã thử lại các luồng trên, với 2 hình đại diện trong 10 hình. Không dùng dữ liệu học sinh, chưa thử trên máy điện thoại thực, chưa quét QR bằng camera hay nghe giọng Việt thực.
- Không còn mục nào thuộc phạm vi Đợt 2–4 chờ đăng. Mục cập nhật này chỉ ghi sổ trên nhánh dot4.

## Nhật kí

### 3.0 · XONG · 2026-12-16 11:18
Tạo từ main 6eb573c đã chứa dot2.

### 3.1 · ĐANG LÀM · 2026-12-16 11:18



### 3.1 · XONG · 2026-12-16 11:20
10 ca lịch học đạt. Kiểm tra tích hợp ở 3.11.

### 3.2 · ĐANG LÀM · 2026-12-16 11:20


### 3.2 · XONG · 2026-12-16 11:21
15 ca lịch và tuần đạt, gồm giao tuần chủ nhật và đầu năm.

### 3.3 · ĐANG LÀM · 2026-12-16 11:21


### 3.3 · XONG · 2026-12-16 11:22
Dùng thư viện QR sẵn có. Cần thử quét trên điện thoại thật.

### 3.4 · ĐANG LÀM · 2026-12-16 11:22


### 3.4 · XONG · 2026-12-16 11:24
27 câu song ngữ, 3 mẫu mới, remaining 0. Bốn ca sổ lỗi đạt.

### 3.5 · ĐANG LÀM · 2026-12-16 11:24


### 3.5 · XONG · 2026-12-16 11:25
Dùng lại lemonmath-mark.svg. Một khung lời khuyên tại một thời điểm.

### 3.6 · ĐANG LÀM · 2026-12-16 11:25


### 3.6 · XONG · 2026-12-16 11:26
5 ca kiểm thử đạt. Chỉ chia sẻ khi người học chủ động chọn.

### 3.7 · ĐANG LÀM · 2026-12-16 11:26


### 3.7 · XONG · 2026-12-16 11:27
45 câu có nguồn từ bài nền, 18 tệp qua kiểm tra.

### 3.8 · ĐANG LÀM · 2026-12-16 11:27


### 3.8 · XONG · 2026-12-16 11:29
18 hộp ứng dụng, 9 nguồn đã mở.

### 3.9 · ĐANG LÀM · 2026-12-16 11:29


### 3.9 · XONG · 2026-12-16 11:36
81 ô đối chiếu qua sáu mục lục NXB. Bờm soát giúp cột Cánh Diều.

### 3.10 · ĐANG LÀM · 2026-12-16 11:36


### 3.10 · XONG · 2026-12-16 11:39
9 chuyện, 18 bản từ 252 đến 271 từ. Đủ hai nguồn mỗi chuyện.

### 3.11 · ĐANG LÀM · 2026-12-16 11:39


### 3.11 · XONG · 2026-12-16 11:52
236/236, kiểm tra nội dung và dựng đạt. 12 tổ hợp giao diện cùng thử ngoại tuyến đạt.

### 4.0 · ĐANG LÀM · 2026-12-16 11:53


### 4.0 · XONG · 2026-12-16 11:53
Từ dot3 4deb56e. Mốc gợi ý VI 3493/4991, EN 3445/4948.

### 4.1 · ĐANG LÀM · 2026-12-16 11:53


### 4.1 · XONG · 2026-12-16 11:56
Đủ 10 hình × 2 ngôn ngữ. 30 vị trí tính tay cùng số đo đối chiếu ghi ở tools/test/drag.test.js. Chrome 360 px kéo chạm mô phỏng, 1280 px kéo chuột, cả hai dùng phím và kiểm tra SVG khi in, 20/20 đạt.

### 4.2 · ĐANG LÀM · 2026-12-16 11:56


### 4.2 · XONG · 2026-12-16 11:56
9 dạng NB/TH, 180.000 lượt sinh được đối chiếu độc lập. Chrome 360 px mỗi ngôn ngữ 20 đề khác nhau, chấm đúng, mở lại theo seed và type. Mở rộng bằng cách tạo mô đun như vector-questions.js, trả q/o/k/e/seed/kind, khai báo ở data/tools.json, lọc chương khi chọn chế độ và bổ sung kiểm thử độc lập từng dạng. Không lưu câu sinh vào Góc giáo viên. Dời thanh công cụ phía trên hình động để không che điểm kéo.

### 4.3 · ĐANG LÀM · 2026-12-16 11:56


### 4.3 · LÔ · 2026-12-16 11:57
Khởi động lớp 9 lô 1 · 10 bài song ngữ, mỗi bài 3 câu.

### 4.3 · LÔ · 2026-12-16 11:57
Khởi động lớp 9 lô 2 · 10 bài song ngữ, mỗi bài 3 câu.

### 4.3 · LÔ · 2026-12-16 11:57
Khởi động lớp 9 lô 3 · 10 bài song ngữ, mỗi bài 3 câu.

### 4.3 · LÔ · 2026-12-16 11:58
Khởi động lớp 9 lô 4 · 10 bài song ngữ, mỗi bài 3 câu.

### 4.3 · LÔ · 2026-12-16 11:58
Khởi động lớp 9 lô 5 · 3 bài song ngữ, mỗi bài 3 câu.

### 4.3 · LÔ · 2026-12-16 11:58
Lời giải lô 1 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 40 câu.

### 4.3 · LÔ · 2026-12-16 11:58
Lời giải lô 2 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 80 câu.

### 4.3 · LÔ · 2026-12-16 11:59
Lời giải lô 3 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 120 câu.

### 4.3 · LÔ · 2026-12-16 11:59
Lời giải lô 4 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 160 câu.

### 4.3 · LÔ · 2026-12-16 11:59
Lời giải lô 5 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 200 câu.

### 4.3 · LÔ · 2026-12-16 11:59
Lời giải lô 6 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 240 câu.

### 4.3 · LÔ · 2026-12-16 11:59
Lời giải lô 7 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 280 câu.

### 4.3 · LÔ · 2026-12-16 12:00
Lời giải lô 8 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 320 câu.

### 4.3 · LÔ · 2026-12-16 12:00
Lời giải lô 9 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 360 câu.

### 4.3 · LÔ · 2026-12-16 12:00
Lời giải lô 10 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 400 câu.

### 4.3 · LÔ · 2026-12-16 12:00
Lời giải lô 11 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 440 câu.

### 4.3 · LÔ · 2026-12-16 12:01
Lời giải lô 12 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 480 câu.

### 4.3 · XONG · 2026-12-16 12:01
Lời giải lô 13 · thêm 40 câu có gợi ý mỗi ngôn ngữ, cộng dồn 520 câu. Lớp 9 đã đủ 43 bài khởi động. Lớp 10 trước đợt VI 3493/4991 và EN 3445/4948.

### 4.4 · ĐANG LÀM · 2026-12-16 12:01


### 4.4 · LÔ · 2026-12-16 12:09
Lớp 1 lô 1 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:10
Lớp 1 lô 2 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:10
Lớp 1 lô 3 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:10
Lớp 1 lô 4 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:11
Lớp 2 lô 1 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:11
Lớp 2 lô 2 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:11
Lớp 2 lô 3 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:12
Lớp 2 lô 4 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:13
Lớp 2 lô 5 · 5 bài song ngữ, qua check.js.

### 4.4 · LÔ · 2026-12-16 12:13
Lớp 2 lô 6 · 5 bài song ngữ, qua check.js.

### 4.4 · XONG · 2026-12-16 12:13
Lớp 2 lô 7 · 1 bài song ngữ, qua check.js.

### 4.5 · ĐANG LÀM · 2026-12-16 12:13

### 4.5 · XONG · 2026-12-16 12:38
Đủ 29 lô. 271/271 kiểm thử, kiểm nội dung và dựng đạt. 708 MB, 12.971 tệp. Gợi ý VI 80,40%, EN 80,13%. Chờ duyệt phát hành.
