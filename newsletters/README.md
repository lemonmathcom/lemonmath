# Thư tài liệu mới

Thư mục này chứa các thư báo tài liệu mới gửi cho phụ huynh và thầy cô đã đăng ký ở lemonmath.com (ô "Nhận email khi có tài liệu mới" trên trang Phụ huynh và trang /vi/nhan-tai-lieu/). Chỉ người đã bấm liên kết xác nhận mới nhận thư.

## Gửi một thư, 3 bước

1. **Viết thư.** Tạo một tệp mới trong thư mục này, ví dụ `2026-12-20-on-tap-lop-7.md` (chữ thường, số, gạch nối). Chép cách viết của tệp mẫu `_mau.md`. Có thể nhờ Claude viết giúp.
2. **Gửi thử cho mình.** Trên GitHub, mở **Actions** → **Gửi thư tài liệu mới** → **Run workflow**. Điền tên tệp, chọn chế độ `thu`, điền email của bạn vào ô thứ ba, rồi bấm **Run workflow**. Mở hộp thư xem thư trông thế nào (bản tiếng Việt và tiếng Anh nếu có).
3. **Gửi thật.** Chạy lại như bước 2 nhưng chọn `gui-that`. Kết quả (đã gửi bao nhiêu thư) hiện ở trang của lần chạy.

Chế độ `dem` chỉ đếm số người đã đăng ký, không gửi gì.

## Cách viết tệp thư

```
---
subject: Tiêu đề thư tiếng Việt
subject_en: Tiêu đề tiếng Anh (bỏ trống nếu không có bản tiếng Anh)
grade: 7
---
Nội dung tiếng Việt, viết như email bình thường.
Đường dẫn viết thẳng: https://lemonmath.com/vi/lop-7/

=== English ===
Nội dung tiếng Anh (không bắt buộc).
```

- `grade:` để trống thì gửi cho mọi người; điền một số từ 1 đến 12 thì chỉ gửi cho người chọn lớp đó và người chọn "Mọi lớp".
- Không có bản tiếng Anh thì người đăng ký bằng trang tiếng Anh nhận bản tiếng Việt.
- Thư là chữ thường (không in đậm, không ảnh). Đường dẫn https://... tự bấm được.
- Máy chủ tự thêm cuối mỗi thư một dòng giải thích vì sao nhận thư và liên kết **thôi nhận** riêng của từng người. Người nhận bấm "Trả lời" thì thư về support@lemonmath.com.

## Những điều cần biết

- **Mỗi tệp chỉ gửi một lần.** Chạy `gui-that` lần nữa với cùng tệp thì không ai nhận hai lần. Thư mới thì tạo tệp mới.
- **Giới hạn gói Resend miễn phí:** 100 thư mỗi ngày, 3.000 thư mỗi tháng, dùng chung với thư mã khôi phục của thầy cô. Mỗi lần máy chủ gửi tối đa 50 thư và luôn chừa 25 thư mỗi ngày cho thầy cô. Danh sách dài hơn thì phần còn lại tự gửi tiếp mỗi sáng lúc 8 giờ (giờ Việt Nam) đến khi xong. Khi danh sách lên tới vài trăm người, nên nâng gói Resend; việc này do chủ dự án quyết.
- Chỉ người có quyền chạy Actions của kho lemonmathcom/lemonmath mới gửi được. Mỗi lần chạy, workflow tạo một khoá dùng một lần cho máy chủ rồi đổi khoá ngay khi xong.
- Theo Chính sách bảo mật, thư chỉ dùng để báo tài liệu mới: không quảng cáo.
