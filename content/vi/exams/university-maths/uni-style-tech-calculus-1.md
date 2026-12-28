---
title: "Đề ôn kiểu trắc nghiệm trên máy: Giải tích 1 (khối kĩ thuật)"
description: Đề 15 câu, 30 phút theo kiểu thi trắc nghiệm trên máy của khối kĩ thuật: khai triển Maclaurin, vô cùng bé, liên tục, đạo hàm cấp cao, tích phân, cực trị.
minutes: 30
type: test
---

Ở nhiều trường kĩ thuật, bài thi Giải tích 1 giờ đây có một phần làm trên máy tính: thời gian ngắn, nhiều câu, mỗi câu chỉ hỏi một ý nhưng hỏi đúng chỗ hay nhầm. Đề này giúp bạn quen với nhịp làm bài ấy trước khi bước vào phòng thi thật.

Đề có 15 câu, làm trong 30 phút, tức là trung bình 2 phút một câu. Đề do Lemonmath soạn, dựa theo cấu trúc đề minh hoạ Giải tích 1 mà Viện Toán ứng dụng và Tin học, Đại học Bách khoa Hà Nội đăng công khai (15 câu trong 30 phút, gồm câu chọn một đáp án, câu chọn nhiều đáp án và câu điền đáp số). Đây không phải đề thi thật của trường nào.

## Cách làm đề này

| | Câu 1–15 |
|---|---|
| Thời gian | 30 phút |
| Loại câu | 12 câu chọn một phương án, 3 câu điền đáp số |
| Tài liệu | không dùng tài liệu |

1. Bấm giờ 30 phút, gấp vở lại và làm liền một lượt. Hết giờ thì bấm nộp để xem điểm.
2. Câu nào nghĩ quá 3 phút mà chưa ra, bạn bỏ qua rồi quay lại sau. Ở đề trên máy, mỗi câu có điểm như nhau, nên một câu khó không đáng để mất ba câu dễ.
3. Câu điền đáp số: viết số thập phân với dấu phẩy, ví dụ $2{,}005$, hoặc phân số dạng $4/3$.
4. Đề thật của trường bạn có thể có câu "chọn tất cả các đáp án đúng". Ở đây, các câu ấy được viết lại thành câu hỏi "khẳng định nào đúng" để máy chấm được, nhưng cách nghĩ vẫn giống hệt: bạn phải kiểm tra từng phương án.

## Đề bài

:::quiz test
::mc TH
Khai triển Maclaurin của $f(x) = \cos 2x$ đến số hạng chứa $x^4$ là
A. $1 - 2x^2 + \dfrac{2}{3}x^4 + o(x^4)$
B. $1 - x^2 + \dfrac{1}{24}x^4 + o(x^4)$
C. $1 - 2x^2 + \dfrac{4}{3}x^4 + o(x^4)$
D. $1 - 4x^2 + \dfrac{2}{3}x^4 + o(x^4)$
::key A
Thay $u = 2x$ vào $\cos u = 1 - \dfrac{u^2}{2} + \dfrac{u^4}{24} + o(u^4)$: được $1 - 2x^2 + \dfrac{16x^4}{24} = 1 - 2x^2 + \dfrac{2}{3}x^4$.

::mc NB
Giới hạn $\displaystyle\lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$ bằng
A. $0$
B. $\dfrac{1}{2}$
C. $1$
D. $+\infty$
::key B
Vì $e^x = 1 + x + \dfrac{x^2}{2} + o(x^2)$ nên tử số bằng $\dfrac{x^2}{2} + o(x^2)$, giới hạn bằng $\dfrac{1}{2}$.

::mc TH
Khi $x \to 0$, vô cùng bé $\alpha(x) = \ln(1 + 3x^2) - \sin^2 x$ tương đương với
A. $3x^2$
B. $4x^2$
C. $2x^2$
D. $x^2$
::key C
$\ln(1 + 3x^2) = 3x^2 + o(x^2)$ và $\sin^2 x = x^2 + o(x^2)$, nên $\alpha(x) = 2x^2 + o(x^2) \sim 2x^2$. Hai phần chính không triệt tiêu nhau nên được phép trừ.

::mc TH
Cho $f(x) = \dfrac{x^2 - 1}{x^2 - x}$. Khẳng định nào đúng?
A. $f$ liên tục trên $\mathbb{R}$
B. $x = 0$ và $x = 1$ đều là điểm gián đoạn khử được
C. $x = 0$ là điểm gián đoạn khử được, $x = 1$ là điểm gián đoạn loại hai
D. $x = 1$ là điểm gián đoạn khử được, $x = 0$ là điểm gián đoạn loại hai
::key D
Với $x \ne 0, x \ne 1$ thì $f(x) = \dfrac{x + 1}{x}$. Tại $x = 1$ giới hạn bằng $2$, hữu hạn, nên gián đoạn khử được. Tại $x = 0$ giới hạn hai phía là vô cùng, nên gián đoạn loại hai.

::mc TH
Vi phân của $y = (x^2 + 1)^x$ tại $x = 1$ là
A. $2\ln 2\,dx$
B. $2\,dx$
C. $(1 + \ln 2)\,dx$
D. $2(1 + \ln 2)\,dx$
::key D
Lấy logarit: $\ln y = x\ln(x^2 + 1)$, nên $\dfrac{y'}{y} = \ln(x^2 + 1) + \dfrac{2x^2}{x^2 + 1}$. Tại $x = 1$: $y = 2$, $y' = 2(\ln 2 + 1)$.

::mc VD
Biết $\displaystyle\lim_{x \to 0} \frac{\ln(1 + ax) - x - bx^2}{x^2} = 0$. Khi đó
A. $a = 1,\ b = -\dfrac{1}{2}$
B. $a = 1,\ b = \dfrac{1}{2}$
C. $a = -1,\ b = -\dfrac{1}{2}$
D. $a = 2,\ b = -2$
::key A
$\ln(1 + ax) = ax - \dfrac{a^2x^2}{2} + o(x^2)$, nên tử số bằng $(a - 1)x - \left(\dfrac{a^2}{2} + b\right)x^2 + o(x^2)$. Giới hạn bằng $0$ khi $a = 1$ và $b = -\dfrac{1}{2}$.

::sa VD
Cho $y = \dfrac{1}{x^2 - 1}$. Tính $y^{(4)}(0)$.
::key -24
Tách $y = \dfrac{1}{2}\left(\dfrac{1}{x - 1} - \dfrac{1}{x + 1}\right)$ và dùng $\left(\dfrac{1}{x - a}\right)^{(n)} = \dfrac{(-1)^n n!}{(x - a)^{n + 1}}$. Tại $x = 0$, $n = 4$: $y^{(4)}(0) = \dfrac{1}{2}\left(\dfrac{24}{(-1)^5} - \dfrac{24}{1}\right) = -24$.

::sa TH
Dùng vi phân, tính gần đúng $\sqrt{4{,}02}$ (viết kết quả với ba chữ số thập phân).
::key 2,005
Với $f(x) = \sqrt{x}$, $x_0 = 4$, $\Delta x = 0{,}02$: $f(x_0 + \Delta x) \approx f(x_0) + f'(x_0)\Delta x = 2 + \dfrac{0{,}02}{4} = 2{,}005$.

::mc TH
Tích phân suy rộng nào sau đây hội tụ?
A. $\displaystyle\int_1^{+\infty} \frac{dx}{\sqrt{x}}$
B. $\displaystyle\int_1^{+\infty} \frac{x + 1}{x^3 + 2}\,dx$
C. $\displaystyle\int_0^{1} \frac{dx}{x}$
D. $\displaystyle\int_1^{+\infty} \frac{x\,dx}{x^2 + 1}$
::key B
Khi $x \to +\infty$, $\dfrac{x + 1}{x^3 + 2} \sim \dfrac{1}{x^2}$, mà $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$ hội tụ. Ba tích phân còn lại so với $\dfrac{1}{x^p}$ có $p \le 1$ nên phân kì.

::mc TH
Giá trị của $\displaystyle\int_0^{\pi/2} x\cos x\,dx$ là
A. $\dfrac{\pi}{2}$
B. $\dfrac{\pi}{2} + 1$
C. $\dfrac{\pi}{2} - 1$
D. $1$
::key C
Tích phân từng phần: $\displaystyle\int x\cos x\,dx = x\sin x + \cos x + C$. Thay cận: $\left(\dfrac{\pi}{2} + 0\right) - (0 + 1) = \dfrac{\pi}{2} - 1$.

::sa TH
Tính diện tích hình phẳng giới hạn bởi các đường $y = x^2$ và $y = 2x$.
::key 4/3
Hai đường cắt nhau tại $x = 0$ và $x = 2$; trên $[0; 2]$ thì $2x \ge x^2$. Diện tích $\displaystyle\int_0^2 (2x - x^2)\,dx = 4 - \frac{8}{3} = \frac{4}{3}$.

::mc NB
Cho $z = x^2y + y^3$. Đạo hàm riêng $z''_{xy}$ bằng
A. $2y$
B. $6y$
C. $2x + 3y^2$
D. $2x$
::key D
$z'_x = 2xy$, rồi lấy đạo hàm theo $y$: $z''_{xy} = 2x$.

::mc TH
Hàm $z = x^2 + y^2 - 2x + 4y + 1$
A. đạt cực tiểu tại $(1; -2)$, giá trị cực tiểu bằng $-4$
B. đạt cực đại tại $(1; -2)$, giá trị cực đại bằng $-4$
C. đạt cực tiểu tại $(-1; 2)$, giá trị cực tiểu bằng $-4$
D. không có cực trị
::key A
Viết lại $z = (x - 1)^2 + (y + 2)^2 - 4 \ge -4$, dấu bằng khi $x = 1, y = -2$. Cũng có thể giải $z'_x = z'_y = 0$ rồi xét $AC - B^2 = 4 > 0$, $A = 2 > 0$.

::mc TH
Hàm ẩn $y = y(x)$ xác định bởi $x^2 + xy + y^2 = 3$. Tại điểm $(1; 1)$, $y'$ bằng
A. $1$
B. $-1$
C. $-\dfrac{1}{2}$
D. $-3$
::key B
Lấy đạo hàm hai vế theo $x$: $2x + y + xy' + 2yy' = 0$. Thay $x = y = 1$: $3 + 3y' = 0$, nên $y' = -1$.

::mc TH
Đồ thị hàm $y = \dfrac{x^2 + 1}{x - 1}$ có tiệm cận xiên là
A. $y = x$
B. $y = x - 1$
C. $y = x + 1$
D. $y = 2x + 1$
::key C
Chia đa thức: $\dfrac{x^2 + 1}{x - 1} = x + 1 + \dfrac{2}{x - 1}$, phần dư dần về $0$ khi $x \to \pm\infty$.
:::

## Sau khi chấm

Đề này rải đều các nội dung mà đề trên máy hay hỏi. Câu nào sai, bạn ôn lại đúng bài ấy rồi làm lại câu đó sau một ngày.

- Câu 1, 3, 6: Ôn lại: [Công thức Taylor và khai triển Maclaurin](lesson:uni-taylor)
- Câu 2: Ôn lại: [Định lí giá trị trung bình và quy tắc L'Hôpital](lesson:uni-mean-value-lhopital)
- Câu 4: Ôn lại: [Giới hạn hàm số, vô cùng bé và tính liên tục](lesson:uni-function-limits-continuity)
- Câu 5, 7, 8, 14: Ôn lại: [Đạo hàm và vi phân](lesson:uni-derivatives-differentials)
- Câu 15: Ôn lại: [Khảo sát hàm số và tiệm cận](lesson:uni-curve-sketching)
- Câu 9, 10, 11: Ôn lại: [Các kĩ thuật tính tích phân bất định](lesson:uni-integration-techniques), [Tích phân xác định và ứng dụng](lesson:uni-definite-integral-applications), [Tích phân suy rộng](lesson:uni-improper-integrals)
- Câu 12, 13: Ôn lại: [Hàm nhiều biến: giới hạn, đạo hàm riêng và vi phân](lesson:uni-multivariable-differential), [Cực trị của hàm nhiều biến](lesson:uni-multivariable-extrema)

Nếu bạn đạt từ 12 câu trở lên trong 30 phút, bạn đã sẵn sàng cho phần trắc nghiệm. Nếu chưa đủ thời gian, hãy làm lại đề sau ba ngày và để ý xem câu nào ngốn nhiều phút nhất: thường đó là chỗ bạn còn phải nghĩ lại công thức thay vì nhớ sẵn. Khi ấy, [Tờ công thức Giải tích 1](lesson:uni-calculus-1-formula-sheet) là thứ nên mở ra đọc lại.
