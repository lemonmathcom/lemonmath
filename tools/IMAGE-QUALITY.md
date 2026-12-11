# Làm rõ hình trong ngân hàng câu hỏi

## Đã thực hiện
- Hai hình của bài đọc giờ (Câu 6, Câu 7) dùng SVG thay PNG.
- Mặt đồng hồ có đủ 12 số, kim phút dài/mảnh, kim giờ ngắn/đậm. Dãy giờ: 8–9–10–11–12 và 5–6–7, đã đối chiếu lời giải.
- Sinh hoạt được minh họa lại bằng sơ đồ: đang ngủ, tập thể dục, đi học. Giữ nhãn giờ có sẵn trong nguồn.
- Không đổi đề, phương án, đáp án hoặc lời giải. Giữ lại PNG để đối chiếu.
- Tái tạo: `node tools/redraw-primary-clocks.js`.

## Quy trình áp dụng cho hình tương tự
1. Chạy `node tools/audit-library-image-quality.js > image-quality-audit.json` để lập danh sách PNG được tham chiếu trong library-online.json.
2. Kiểm tra ảnh gốc cùng kích thước hiển thị thực tế. Kích thước nhỏ chỉ là dấu hiệu cần xem lại, không phải kết luận ảnh mờ. Công cụ này chưa bao phủ JPEG, WebP hay các kho dữ liệu khác.
3. Với đồng hồ, hình học, trục số, biểu đồ: dựng SVG từ dữ kiện được xác minh; đối chiếu nhãn, quan hệ hình học và đáp án trước khi thay.
4. Với tranh có nhiều chi tiết: tìm bản nguồn tốt hơn hoặc xuất lại từ PDF/vector gốc. Nếu bản gốc đã mờ, cần vẽ lại và kiểm tra nội dung, không chỉ phóng lớn hoặc tăng sắc nét.
5. Kiểm tra trên màn hình nhỏ và khi in; dùng viewBox, giữ tỷ lệ. Không ép tất cả ảnh thành cùng chiều rộng.

Lần rà soát này: 301 PNG được tham chiếu, 287 ảnh có chiều rộng dưới 660 px hoặc chiều cao dưới 160 px. Đây là hàng đợi kiểm tra thủ công, chưa phải 287 ảnh bị lỗi. Hai hình đã thay dùng SVG nên không còn nằm trong danh sách PNG.

## Xác minh
- 9 kiểm tra library-online và figure-rules đạt.
- Đã xem bản dựng SVG trong Chrome, đủ số và đúng hướng kim.
- Thay đổi nằm trên nhánh fix-sharp-clock-figures; chưa đưa lên website công khai.

## Rà soát mở rộng — 92 hình bổ sung

Đã xem các bảng ảnh của 301 PNG được tham chiếu trong `data/library-online.json` và dựng lại 92 hình có dữ kiện xác minh được. Cộng với hai hình đồng hồ đã làm trước đó, nhánh này thay tổng cộng 94 ảnh nguồn bằng SVG.

- 11 bảng số liệu; 24 bảng dấu/biến thiên; 16 đồ thị.
- 7 hình đếm đồ vật; 34 hình học, lưới, mô hình và miền diện tích.
- Nội dung câu hỏi, lựa chọn, đáp án và lời giải giữ nguyên; chỉ đổi đường dẫn ảnh.
- Giữ toàn bộ PNG gốc. Không tự thay ảnh ở các kho khác và không khẳng định 209 ảnh còn lại đều rõ: chúng chưa được vẽ lại trong lượt này.

Tái tạo: `node tools/redraw-reviewed-figures.js`.
Danh mục thay thế và dữ kiện: `tools/reviewed-figure-replacements.json`.
Kiểm tra: `node --test tools/test/reviewed-figures.test.js tools/test/library-online.test.js tools/test/figure-rules.test.js`.

Đã kiểm tra trực quan các SVG trong Chrome, XML hợp lệ, 15 kiểm tra đạt và dựng thử 40 phiếu có sử dụng các hình mới. Kiểm tra tự động bao gồm số lượng vật đếm, tọa độ đã ghi trên đồ thị, góc vuông, hệ thức đường cao, độ dài cặp đoạn thẳng và chiều mũi tên bảng biến thiên. Bản so sánh dữ liệu với HEAD xác nhận chỉ đổi tham chiếu ảnh.

Các đồ thị không cho công thức được dựng từ những mốc, hướng biến thiên và giao điểm thể hiện trong hình; không bổ sung công thức vào đề. Mô hình cuộn vải dùng các vòng đại diện kèm nhãn 100 vòng để không tạo nhiễu moiré khi thu nhỏ. Chưa xuất bản lên website công khai.

## Lượt rà tiếp theo — thêm 39 hình, kiểm tra nhãn trên 133 hình

- Dựng thêm 39 SVG cho đồ thị, miền tích phân, đường tròn, khối trụ/nón/cầu và các mô hình đất đai. Tổng hiện tại: 133 hình thay thế, gồm 131 hình trong danh mục và 2 hình đồng hồ ban đầu. Trong 301 PNG ở danh sách rà mở rộng, còn 170 hình chưa thay; không kết luận tất cả hình đó đều rõ.
- Dùng viền trắng mảnh cho chữ để nhãn dễ đọc khi nằm gần đường nét; chỉnh nhãn sát mép và nhãn O chồng với mốc −1.
- Phân biệt dấu một gạch và hai gạch ở các cặp đoạn bằng nhau khác nhau, tránh biểu diễn nhầm rằng bốn đoạn có cùng độ dài.
- Giữ nguyên đường thẳng sai trong bài yêu cầu học sinh phát hiện và sửa cách chọn đồ thị.
- Thêm công cụ `node tools/audit-reviewed-svg-layout.js [output.html]`. Mở HTML bằng Chrome hoặc dùng Chrome headless `--dump-dom --virtual-time-budget=3000` để lấy kết quả đo khung chữ.
- Kết quả kiểm tra Chrome: 133 hình, không có nhãn vượt viewBox hoặc chồng nhau theo ngưỡng kiểm tra (phần giao nhau lớn hơn 3 px theo cả hai chiều). Kiểm tra này bổ sung cho việc xem hình trực tiếp, không thay thế việc kiểm tra ý nghĩa hình học.
- 18 kiểm tra tự động đạt; các SVG đều đọc được dưới dạng XML. So sánh dữ liệu với HEAD xác nhận chỉ đổi đường dẫn ảnh, không đổi nội dung câu hỏi hoặc đáp án.
- Chưa xuất bản website.
