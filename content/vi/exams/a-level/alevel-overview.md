---
title: "A-level Mathematics: Hướng dẫn tự học"
description: "Tìm hiểu Toán thuần túy, Thống kê và Cơ học, nhận diện lỗ hổng kiến thức và xây dựng lộ trình tự học A-level Mathematics trong sáu tuần."
minutes: 20
type: guide
---

:::goals
- Phân biệt nội dung và mục đích của ba mảng kiến thức chính trong A-level Mathematics.
- Nhận diện điểm mạnh và lỗi sai qua ba ví dụ chẩn đoán.
- Xây dựng lộ trình tự học sáu tuần phù hợp với chương trình thi.
:::

## 1. A-level Mathematics là gì?

A-level Mathematics rèn tư duy toán học, khả năng giải quyết bài toán mới và giải thích phương pháp.

Nếu học tại Việt Nam, bạn có thể đã gặp nhiều kiến thức tương tự. Tuy nhiên, biết công thức chưa đủ. Bạn cần hiểu đề tiếng Anh, trình bày lập luận và diễn giải kết quả.

Đây là tài liệu tự học miễn phí, độc lập, không phải chương trình ôn thi chính thức hay được tổ chức thi bảo trợ.

Các hội đồng thi có cách tổ chức nội dung khác nhau. Tổ hợp Toán thuần túy, Thống kê và Cơ học có thể thay đổi. Hãy kiểm tra syllabus chính thức theo đúng mã chương trình và năm thi.

## 2. Ba mảng kiến thức chính

**Pure Mathematics — Toán thuần túy:** Đại số, hàm số, hình học tọa độ, lượng giác, dãy số, đạo hàm và tích phân. Bạn cần hiểu mối liên hệ giữa công thức, đồ thị và kết quả tính toán.

**Statistics — Thống kê:** Dữ liệu, xác suất, phân phối xác suất và suy luận thống kê tùy chương trình. Hãy chú ý ý nghĩa của kết quả và các giả thiết.

**Mechanics — Cơ học:** Mô hình hóa chuyển động, vận tốc, gia tốc và lực. Bạn nên xác định vật khảo sát, chiều dương và điều kiện áp dụng công thức.

Không mặc định mọi chương trình đều yêu cầu cả ba mảng với cùng mức độ.

## 3. Kiểm tra kiến thức ban đầu

Hãy tự giải từng ví dụ trước khi đọc lời giải. Xác định lỗi thuộc kiến thức, tính toán, tiếng Anh hay diễn giải.

:::example Pure Mathematics — Tìm điểm dừng

Cho đường cong $y=x^2-6x+11$. Tìm điểm dừng và xác định đó là điểm cực tiểu hay cực đại.

**Lời giải**

Ta có $\frac{dy}{dx}=2x-6$.

Tại điểm dừng, $\frac{dy}{dx}=0$.

Suy ra $2x-6=0$, nên $x=3$.

Thay vào hàm số:

$y=3^2-6(3)+11=2$.

Vì $\frac{d^2y}{dx^2}=2>0$ nên đây là điểm cực tiểu.

**Đáp số:** Điểm cực tiểu $(3,2)$.

**Kiểm tra:** Viết lại $y=(x-3)^2+2$. Bình phương không âm, nên giá trị nhỏ nhất bằng $2$ tại $x=3$.

**Chữa lỗi:** Nếu tính được $y=0$, có thể bạn đã thay vào đạo hàm thay vì hàm số ban đầu. Đạo hàm bằng 0 chỉ cho biết tiếp tuyến nằm ngang tại điểm đó.
:::

:::example Statistics — Các phép thử độc lập

Một máy tạo ra sản phẩm đạt yêu cầu với xác suất $0{,}8$ trong mỗi lần thử. Giả sử ba lần thử độc lập. Tính xác suất có đúng hai sản phẩm đạt yêu cầu.

**Lời giải**

Gọi $A$ là sản phẩm đạt và $B$ là sản phẩm không đạt.

Các trường hợp là $AAB$, $ABA$ và $BAA$.

Mỗi trường hợp có xác suất:

$0{,}8^2\times0{,}2=0{,}128$.

Ba trường hợp xung khắc nên cộng các xác suất:

$3\times0{,}128=0{,}384$.

**Đáp số:** $0{,}384$.

**Kiểm tra:** Xác suất có không, một, hai và ba sản phẩm đạt lần lượt là $0{,}008$, $0{,}096$, $0{,}384$ và $0{,}512$. Tổng bằng $1$.

**Chữa lỗi:** Nếu được $0{,}128$, bạn mới tính một cách sắp xếp. Hãy liệt kê các trường hợp trước khi nhân và cộng xác suất.
:::

:::example Mechanics — Chuyển động với gia tốc không đổi

Một chất điểm chuyển động thẳng với vận tốc ban đầu $4\,\mathrm{m/s}$ và gia tốc không đổi $2\,\mathrm{m/s^2}$ theo chiều dương. Tính độ dịch chuyển sau $3$ giây.

**Lời giải**

Áp dụng $s=ut+\frac12at^2$, với $u$ là vận tốc ban đầu.

Thay số:

$s=4(3)+\frac12(2)(3^2)=21$.

**Đáp số:** $21\,\mathrm{m}$ theo chiều dương.

**Kiểm tra:** Vận tốc cuối là $v=4+2(3)=10\,\mathrm{m/s}$. Vì gia tốc không đổi, vận tốc trung bình bằng $(4+10)/2=7\,\mathrm{m/s}$. Nhân với ba giây được $21\,\mathrm{m}$.

**Chữa lỗi:** Nếu được $30\,\mathrm{m}$, bạn đã dùng vận tốc cuối cho toàn bộ quá trình. Hãy phân biệt vận tốc đầu, cuối và trung bình.
:::

## 4. Lộ trình tự học sáu tuần

Mỗi tuần học năm buổi, mỗi buổi khoảng 45–60 phút.

| Tuần | Trọng tâm | Mục tiêu |
| --- | --- | --- |
| 1 | Đại số, hàm số, tiếng Anh toán học | Giải thích từng bước biến đổi. |
| 2 | Đồ thị, lượng giác, dãy số | Liên hệ công thức với đồ thị. |
| 3 | Đạo hàm, tích phân cơ bản | Tự giải và kiểm tra kết quả. |
| 4 | Thống kê, nếu được yêu cầu | Nêu giả thiết, hiểu xác suất. |
| 5 | Cơ học, nếu được yêu cầu | Vẽ sơ đồ, kiểm tra đơn vị. |
| 6 | Ôn tổng hợp, luyện có giới hạn thời gian | Phát hiện và sửa lỗi lặp lại. |

Nếu chương trình không yêu cầu Thống kê hoặc Cơ học, hãy dành tuần tương ứng cho nội dung cần học hoặc phần Toán thuần túy còn yếu.

Đây là chu kỳ khởi đầu, không bảo đảm bao phủ toàn bộ syllabus.

## 5. Tổ chức mỗi buổi học

Với một buổi 50 phút:

- 10 phút nhớ lại kiến thức mà không mở tài liệu.
- 15 phút học và tự giải thích một khái niệm.
- 20 phút giải bài độc lập.
- 5 phút kiểm tra và ghi lỗi.

Lập sổ thuật ngữ song ngữ: gradient (hệ số góc), stationary point (điểm dừng), variance (phương sai), displacement (độ dịch chuyển).

Chú ý yêu cầu *show that* (chứng minh kết quả đã cho), *deduce* (suy ra), *justify* (giải thích có căn cứ) và *hence* (từ đó).

## 6. Khi nào nên học tiếp?

Bạn có thể chuyển chủ đề khi tự giải được bài mới, giải thích phương pháp và kiểm tra đáp số.

Với mỗi lỗi, hãy ghi đề bài, bước sai, cách sửa và lời giải lại. Thử làm lại sau hai ngày và một tuần.

Đối chiếu tiến độ với syllabus đúng mã, đúng năm thi. Kiểm tra quy định sử dụng máy tính trước khi luyện đề.

Mục tiêu là hiểu toán đủ sâu để vẫn giải được bài khi dữ kiện, cách hỏi hoặc tình huống thay đổi.

## Học tiếp trên Lemonmath

Bắt đầu với các chuyên đề của khoá này: [hàm bậc hai và hàm số](lesson:alevel-pure-quadratics-functions) trong Pure Mathematics, [phân bố nhị thức và phân bố chuẩn](lesson:alevel-stats-binomial-normal) trong Statistics, và [chuyển động có gia tốc không đổi và các định luật Newton](lesson:alevel-mech-kinematics-forces) trong Mechanics.

Ôn [tính đơn điệu và cực trị](lesson:monotonicity-extrema) hoặc [ứng dụng đạo hàm trong thực tế](lesson:derivative-real-problems).

Nếu bạn thi Cambridge 9709 năm 2026 hoặc 2027, hãy xem [các tổ hợp bài thi ở trang 12 của chương trình chính thức](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=12).
