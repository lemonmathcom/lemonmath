---
title: Vẽ đồ thị hàm số online miễn phí, có thanh trượt và bảng giá trị
description: Vẽ đồ thị nhiều hàm số cùng lúc, thanh trượt tham số a, b, c, bảng giá trị, nghiệm và giao điểm, dò toạ độ, lưu ảnh PNG hay SVG. Miễn phí, không cần đăng ký.
---

## Thử một ví dụ

Thử tìm trên đồ thị hai nghiệm của phương trình $x^2-2x-3=0$. Khi đường cong hiện ra, hãy đọc hoành độ của hai giao điểm với trục ngang rồi thay từng số vào vế trái để kiểm tra.

## Cách dùng

1. Gõ công thức vào ô $f(x) =$, ví dụ `x^2 - 2x - 3`. Đồ thị hiện ngay khi bạn gõ xong.
2. Bấm **+ Thêm hàm số** để vẽ thêm đồ thị (tối đa 8), mỗi đồ thị một màu và độ dày riêng. Bấm 👁 để ẩn tạm một đồ thị.
3. Kéo để di chuyển, lăn chuột hoặc chụm hai ngón tay để phóng to, thu nhỏ. Bấm **Khung chuẩn** để quay về khung từ $-10$ đến $10$.
4. Kéo điểm tròn trên đồ thị để đọc toạ độ. Ô **Điểm dò trên** chọn đồ thị mà điểm này chạy theo.
5. Mở **Nghiệm và giao điểm** rồi bấm **Tìm** để có nghiệm của từng hàm số và các điểm hai đồ thị cắt nhau, trong phần mặt phẳng đang hiện trên màn hình. Mở **Bảng giá trị** để lập bảng $x$, $f(x)$ và chép sang Excel.

## Cách gõ công thức

| Muốn viết | Gõ |
| --- | --- |
| $2x+1$ | `2x + 1` |
| $x^2$, $x^3$ | `x^2`, `x^3` |
| $\sqrt{x}$, $\sqrt[3]{x}$ | `sqrt(x)`, `root(3; x)` |
| $\lvert x-2\rvert$ | `\|x - 2\|` |
| $\dfrac{1}{x-2}$ | `1/(x - 2)` |
| $\sin x$, $\cos 2x$ | `sin(x)`, `cos(2x)` |
| $2^x$, $\log_2 x$, $\ln x$ | `2^x`, `log(2; x)`, `ln(x)` |
| đường thẳng đứng $x=3$ | `x = 3` |

Số thập phân gõ bằng dấu phẩy như trong vở: `0,5x + 1`. Góc trong các hàm lượng giác tính bằng radian.

## Thanh trượt tham số

Chữ cái nào khác $x$ trong công thức sẽ tự thành một thanh trượt. Gõ `a*x^2 + b*x + c` là có ba thanh trượt $a$, $b$, $c$: kéo $a$ để thấy parabol đổi hướng và độ mở, kéo $c$ để thấy đồ thị dời lên xuống. Đây là cách nhanh nhất để hiểu vai trò của từng hệ số trong bài [hàm số bậc hai](lesson:quadratic-function).

## Gợi ý dùng trong giờ Toán

- **Dự đoán rồi kiểm tra:** cho học sinh đoán đồ thị $y=\lvert x-2\rvert-1$ trông thế nào, vẽ ra giấy, rồi mới gõ vào để so.
- **Giải phương trình bằng đồ thị:** vẽ $y=x^2$ và $y=x+2$, bấm **Tìm** để thấy hai giao điểm có hoành độ $-1$ và $2$, đúng là nghiệm của $x^2=x+2$.
- **Tiệm cận:** vẽ $y=\dfrac{1}{x-2}$ rồi phóng to quanh $x=2$: đồ thị không bao giờ chạm đường thẳng đứng đó.

## Câu hỏi thường gặp

**Vì sao đồ thị $y=\dfrac{1}{x}$ không bị nối qua $x=0$?** Bộ vẽ tự phát hiện chỗ hàm số không xác định hoặc nhảy qua vô cực và nhấc bút ở đó, nên các nhánh không bị nối sai.

**Có cần mạng không?** Chỉ cần mạng lúc mở trang. Mọi phép tính chạy ngay trên máy của bạn, công thức đã gõ được lưu trên trình duyệt này để lần sau mở lại vẫn còn.
