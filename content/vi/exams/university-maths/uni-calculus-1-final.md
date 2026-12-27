---
title: Đề ôn thi cuối kì Giải tích 1
description: Đề luyện tự luận 120 phút gồm 11 câu, phủ đủ giới hạn, đạo hàm, khai triển Taylor, tích phân và hàm nhiều biến, có gợi ý và lời giải chi tiết từng câu.
minutes: 120
type: exam
---

Đề này mô phỏng một bài thi cuối kì Giải tích 1 ở các trường kĩ thuật: toàn tự luận, $11$ câu, làm trong $120$ phút, không dùng tài liệu. Các câu đi theo thứ tự của học phần, từ giới hạn đến cực trị hàm nhiều biến. Bạn hãy bấm giờ, làm trọn đề trên giấy như thi thật, rồi mới mở gợi ý và lời giải để tự chấm.

Khi chấm, đừng chỉ nhìn đáp số. Ở đại học, mỗi bước lập luận đều có điểm, và một lời giải đúng số nhưng thiếu điều kiện áp dụng định lí thường bị trừ khá nặng. Câu nào sai, bạn bấm vào đường dẫn "Ôn lại" ở cuối lời giải để quay về đúng bài cần xem.

## Phần 1. Giới hạn, đạo hàm và khai triển

:::exercise
Tính giới hạn $\displaystyle\lim_{x\to0}\frac{e^{x^2}-\cos x}{x^2}$.

::hint
**Kiến thức:** vô cùng bé tương đương $e^u-1\sim u$, $1-\cos x\sim\dfrac{x^2}2$.

**Gợi ý các bước:**
1. Viết tử thành $(e^{x^2}-1)+(1-\cos x)$.
2. Tách thành tổng hai giới hạn, mỗi giới hạn dùng một tương đương.

::solution
Ta có
$$\frac{e^{x^2}-\cos x}{x^2}=\frac{e^{x^2}-1}{x^2}+\frac{1-\cos x}{x^2}.$$
Khi $x\to0$, $e^{x^2}-1\sim x^2$ và $1-\cos x\sim\dfrac{x^2}2$, nên hai phân thức lần lượt dần tới $1$ và $\dfrac12$.

Lưu ý: ta tách thành tổng hai giới hạn **đều tồn tại** rồi mới thay tương đương trong từng thương, chứ không thay trực tiếp trong hiệu ở tử.

**Đáp số.** $\dfrac32$. Ôn lại: [Giới hạn hàm số, vô cùng bé và tính liên tục](lesson:uni-function-limits-continuity).
:::

:::exercise
Tính giới hạn $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}$.

::hint
**Kiến thức:** dạng $1^\infty$: $\lim u^v=e^{\lim v(u-1)}$.

**Gợi ý các bước:**
1. Nhận ra dạng $1^\infty$.
2. Tính $\displaystyle\lim_{x\to0}\frac{\cos x-1}{x^2}$.

::solution
Khi $x\to0$, $\cos x\to1$ và $\dfrac1{x^2}\to+\infty$, đây là dạng $1^\infty$. Ta có
$$\lim_{x\to0}\frac{\cos x-1}{x^2}=\lim_{x\to0}\frac{-x^2/2}{x^2}=-\frac12.$$
Do đó $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}=e^{-1/2}=\frac1{\sqrt e}$.

**Đáp số.** $\dfrac1{\sqrt e}$. Ôn lại: [Định lí giá trị trung bình và quy tắc L'Hôpital](lesson:uni-mean-value-lhopital).
:::

:::exercise
Cho đường cong tham số $x=t-\sin t$, $y=1-\cos t$ (đường cycloid). Tính $\dfrac{dy}{dx}$ và viết phương trình tiếp tuyến tại điểm ứng với $t=\dfrac\pi2$.

::hint
**Kiến thức:** $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$; tiếp tuyến $y-y_0=k(x-x_0)$.

**Gợi ý các bước:**
1. Tính $x'(t)$, $y'(t)$.
2. Thay $t=\frac\pi2$ để được toạ độ tiếp điểm và hệ số góc.

::solution
Ta có $x'(t)=1-\cos t$, $y'(t)=\sin t$, nên
$$\frac{dy}{dx}=\frac{\sin t}{1-\cos t}\qquad(t\neq2k\pi).$$
Tại $t=\frac\pi2$: $x_0=\frac\pi2-1$, $y_0=1$, hệ số góc $k=\dfrac{1}{1-0}=1$.

Tiếp tuyến: $y-1=x-\frac\pi2+1$, tức $y=x+2-\dfrac\pi2$.

**Đáp số.** $\dfrac{dy}{dx}=\dfrac{\sin t}{1-\cos t}$; tiếp tuyến $y=x+2-\dfrac\pi2$. Ôn lại: [Đạo hàm và vi phân](lesson:uni-derivatives-differentials).
:::

:::exercise
Khai triển Maclaurin hàm $f(x)=e^x\cos x$ đến số hạng $x^3$, rồi dùng kết quả để tính $\displaystyle\lim_{x\to0}\frac{e^x\cos x-1-x}{x^3}$.

::hint
**Kiến thức:** $e^x=1+x+\frac{x^2}2+\frac{x^3}6+o(x^3)$, $\cos x=1-\frac{x^2}2+o(x^3)$.

**Gợi ý các bước:**
1. Nhân hai khai triển, chỉ giữ các số hạng bậc không quá $3$.
2. Thay vào tử số của giới hạn.

::solution
Nhân hai khai triển và bỏ các số hạng bậc lớn hơn $3$:
$$e^x\cos x=\left(1+x+\frac{x^2}2+\frac{x^3}6\right)\left(1-\frac{x^2}2\right)+o(x^3)=1+x+\left(\frac12-\frac12\right)x^2+\left(\frac16-\frac12\right)x^3+o(x^3).$$
Vậy $e^x\cos x=1+x-\dfrac{x^3}3+o(x^3)$.

Do đó
$$\lim_{x\to0}\frac{e^x\cos x-1-x}{x^3}=\lim_{x\to0}\frac{-\frac{x^3}3+o(x^3)}{x^3}=-\frac13.$$

**Đáp số.** $e^x\cos x=1+x-\dfrac{x^3}3+o(x^3)$; giới hạn bằng $-\dfrac13$. Ôn lại: [Công thức Taylor và khai triển Maclaurin](lesson:uni-taylor).
:::

:::exercise
Tìm các tiệm cận của đồ thị hàm số $y=xe^{1/x}$.

::hint
**Kiến thức:** tiệm cận xiên $y=ax+b$ với $a=\lim\frac yx$, $b=\lim(y-ax)$; có thể dùng khai triển $e^u=1+u+o(u)$.

**Gợi ý các bước:**
1. Xét giới hạn một phía tại $x=0$.
2. Tìm $a$, $b$ khi $x\to\pm\infty$.

::solution
Tập xác định $x\neq0$. Khi $x\to0^+$, $\frac1x\to+\infty$ nên $e^{1/x}\to+\infty$; đặt $u=\frac1x$, ta có $xe^{1/x}=\dfrac{e^u}u\to+\infty$. Vậy $x=0$ là tiệm cận đứng (phía phải). Khi $x\to0^-$, $e^{1/x}\to0$ nên $y\to0$, không có tiệm cận ở phía trái.

Khi $x\to\pm\infty$: $a=\lim\dfrac yx=\lim e^{1/x}=1$. Với $u=\frac1x\to0$, $e^u=1+u+o(u)$ nên
$$y-x=x\left(e^{1/x}-1\right)=\frac{e^u-1}u\to1.$$
Vậy $b=1$ và đường thẳng $y=x+1$ là tiệm cận xiên ở cả hai phía.

**Đáp số.** Tiệm cận đứng $x=0$ (khi $x\to0^+$); tiệm cận xiên $y=x+1$. Ôn lại: [Khảo sát hàm số và tiệm cận](lesson:uni-curve-sketching).
:::

:::exercise
Chứng minh rằng với mọi số thực $a$, $b$: $|\arctan a-\arctan b|\leq|a-b|$.

::hint
**Kiến thức:** định lí Lagrange $f(a)-f(b)=f'(c)(a-b)$.

**Gợi ý các bước:**
1. Xét riêng trường hợp $a=b$.
2. Áp dụng định lí Lagrange cho $f(x)=\arctan x$ trên đoạn nối $a$ và $b$, rồi đánh giá $f'(c)$.

::solution
Nếu $a=b$, bất đẳng thức hiển nhiên. Giả sử $a\neq b$. Hàm $f(x)=\arctan x$ liên tục và khả vi trên $\mathbb{R}$, nên theo định lí Lagrange có $c$ nằm giữa $a$ và $b$ với
$$\arctan a-\arctan b=\frac1{1+c^2}(a-b).$$
Vì $0<\dfrac1{1+c^2}\leq1$, lấy trị tuyệt đối hai vế được $|\arctan a-\arctan b|\leq|a-b|$.

Bài làm cần nêu rõ hàm số thoả mãn điều kiện của định lí (liên tục trên đoạn, khả vi trong khoảng); thiếu câu này thường bị trừ điểm.

**Đáp số.** Đã chứng minh. Ôn lại: [Định lí giá trị trung bình và quy tắc L'Hôpital](lesson:uni-mean-value-lhopital).
:::

## Phần 2. Tích phân

:::exercise
Tính tích phân bất định $\displaystyle\int\frac{x+3}{(x-1)(x^2+1)}\,dx$.

::hint
**Kiến thức:** tách phân thức hữu tỉ $\dfrac A{x-1}+\dfrac{Bx+C}{x^2+1}$.

**Gợi ý các bước:**
1. Tìm $A$ bằng cách thay $x=1$, rồi so sánh hệ số để tìm $B$, $C$.
2. Tích phân từng phân thức; tách $\frac{Bx+C}{x^2+1}$ thành phần ra $\ln$ và phần ra $\arctan$.

::solution
Viết $\dfrac{x+3}{(x-1)(x^2+1)}=\dfrac A{x-1}+\dfrac{Bx+C}{x^2+1}$, tức $x+3=A(x^2+1)+(Bx+C)(x-1)$.

Thay $x=1$: $4=2A$, nên $A=2$. So sánh hệ số $x^2$: $0=A+B$, nên $B=-2$. So sánh hệ số tự do: $3=A-C$, nên $C=-1$. Kiểm tra hệ số $x$: $C-B=1$, đúng.

Do đó
$$\int\frac{x+3}{(x-1)(x^2+1)}\,dx=\int\frac{2}{x-1}\,dx-\int\frac{2x}{x^2+1}\,dx-\int\frac{dx}{x^2+1}.$$

**Đáp số.** $2\ln|x-1|-\ln(x^2+1)-\arctan x+C$. Ôn lại: [Các kĩ thuật tính tích phân bất định](lesson:uni-integration-techniques).
:::

:::exercise
Cho miền $D$ giới hạn bởi parabol $y=x^2$ và đường thẳng $y=2x$.
a) Tính diện tích miền $D$.
b) Tính thể tích khối tròn xoay tạo thành khi quay $D$ quanh trục $Ox$.

::hint
**Kiến thức:** $S=\int_a^b|f-g|\,dx$; quay miền giữa hai đồ thị quanh $Ox$: $V=\pi\int_a^b\left(f^2-g^2\right)dx$ với $f\geq g\geq0$.

**Gợi ý các bước:**
1. Tìm hoành độ giao điểm.
2. Xác định đồ thị nào nằm trên, rồi lập tích phân.

::solution
Hoành độ giao điểm: $x^2=2x\iff x=0$ hoặc $x=2$. Trên $[0;2]$ ta có $2x\geq x^2\geq0$.

a) $S=\displaystyle\int_0^2(2x-x^2)\,dx=\left[x^2-\frac{x^3}3\right]_0^2=4-\frac83=\frac43$.

b) $V=\pi\displaystyle\int_0^2\left[(2x)^2-\left(x^2\right)^2\right]dx=\pi\left[\frac{4x^3}3-\frac{x^5}5\right]_0^2=\pi\left(\frac{32}3-\frac{32}5\right)=\frac{64\pi}{15}$.

Lỗi hay gặp là tính $\pi\int_0^2(2x-x^2)^2dx$: bình phương của hiệu không bằng hiệu các bình phương, và khối tròn xoay ở đây là một khối có lỗ rỗng bên trong.

**Đáp số.** a) $\dfrac43$; b) $\dfrac{64\pi}{15}$. Ôn lại: [Tích phân xác định và ứng dụng](lesson:uni-definite-integral-applications).
:::

:::exercise
a) Tính $\displaystyle\int_1^{+\infty}\frac{dx}{x(x+1)}$.
b) Xét sự hội tụ của $\displaystyle\int_1^{+\infty}\frac{x+\sin x}{x^3+1}\,dx$.

::hint
**Kiến thức:** định nghĩa tích phân suy rộng qua giới hạn; tiêu chuẩn so sánh với $\int_1^{+\infty}\frac{dx}{x^p}$.

**Gợi ý các bước:**
1. Câu a: tách $\frac1{x(x+1)}=\frac1x-\frac1{x+1}$, tính tích phân trên $[1;b]$ rồi cho $b\to+\infty$.
2. Câu b: chặn trên hàm dưới dấu tích phân bằng $\frac{C}{x^2}$.

::solution
a) Với $b>1$:
$$\int_1^b\left(\frac1x-\frac1{x+1}\right)dx=\left[\ln\frac x{x+1}\right]_1^b=\ln\frac b{b+1}+\ln2\xrightarrow[b\to+\infty]{}\ln2.$$

b) Với $x\geq1$ ta có $x+\sin x>0$ và $x+\sin x\leq x+1\leq2x$, nên
$$0<\frac{x+\sin x}{x^3+1}\leq\frac{2x}{x^3}=\frac2{x^2}.$$
Vì $\int_1^{+\infty}\frac{2}{x^2}\,dx$ hội tụ ($p=2>1$), theo tiêu chuẩn so sánh, tích phân đã cho hội tụ.

**Đáp số.** a) $\ln2$; b) hội tụ. Ôn lại: [Tích phân suy rộng](lesson:uni-improper-integrals).
:::

## Phần 3. Hàm nhiều biến

:::exercise
Tìm cực trị của hàm số $f(x;y)=x^3-3x+y^2-2y$.

::hint
**Kiến thức:** điểm dừng thoả mãn $f'_x=f'_y=0$; xét $\Delta=AC-B^2$ với $A=f''_{xx}$, $B=f''_{xy}$, $C=f''_{yy}$.

**Gợi ý các bước:**
1. Giải hệ tìm các điểm dừng.
2. Tính $A$, $B$, $C$, $\Delta$ tại từng điểm.

::solution
Ta có $f'_x=3x^2-3$, $f'_y=2y-2$. Hệ $f'_x=f'_y=0$ cho $x=\pm1$, $y=1$, tức hai điểm dừng $M_1(1;1)$ và $M_2(-1;1)$.

Đạo hàm cấp hai: $A=6x$, $B=0$, $C=2$.

Tại $M_1$: $A=6$, $\Delta=12>0$, $A>0$, nên $f$ đạt cực tiểu, $f(1;1)=1-3+1-2=-3$.

Tại $M_2$: $A=-6$, $\Delta=-12<0$, nên $M_2$ không phải điểm cực trị (điểm yên ngựa).

**Đáp số.** Cực tiểu $f=-3$ tại $(1;1)$; không có cực đại. Ôn lại: [Cực trị của hàm nhiều biến](lesson:uni-multivariable-extrema).
:::

:::exercise Vận dụng
Một xưởng sản xuất có sản lượng $Q=\sqrt{xy}$ (trăm sản phẩm), trong đó $x$ là số giờ máy và $y$ là số giờ công nhân. Mỗi giờ máy tốn $2$ triệu đồng, mỗi giờ công tốn $8$ triệu đồng, và ngân sách là $160$ triệu đồng. Dùng phương pháp nhân tử Lagrange, tìm $x$, $y$ để sản lượng lớn nhất.

::hint
**Kiến thức:** cực trị có điều kiện $g(x;y)=0$: giải $\nabla Q=\lambda\nabla g$ cùng với $g=0$.

**Gợi ý các bước:**
1. Viết ràng buộc $2x+8y=160$.
2. Lập hệ Lagrange, chia hai phương trình đầu để khử $\lambda$.

::solution
Ràng buộc $g(x;y)=2x+8y-160=0$ với $x,y>0$. Hệ Lagrange:
$$\frac12\sqrt{\frac yx}=2\lambda,\qquad\frac12\sqrt{\frac xy}=8\lambda.$$
Chia phương trình đầu cho phương trình sau được $\dfrac yx=\dfrac14$, tức $x=4y$. Thay vào ràng buộc: $8y+8y=160$, nên $y=10$, $x=40$, và $Q=\sqrt{400}=20$.

Đây là giá trị lớn nhất, vì trên đoạn ràng buộc, $Q$ bằng $0$ ở hai đầu mút ($x=0$ hoặc $y=0$) và chỉ có một điểm dừng. Để ý rằng tại điểm tối ưu, xưởng chi $2\cdot40=80$ triệu cho máy và $8\cdot10=80$ triệu cho công nhân: ngân sách chia đều, đúng tính chất quen thuộc của hàm sản xuất dạng này.

**Đáp số.** $40$ giờ máy, $10$ giờ công; sản lượng lớn nhất $2000$ sản phẩm. Ôn lại: [Cực trị của hàm nhiều biến](lesson:uni-multivariable-extrema).
:::

## Sau khi chấm

Bạn hãy ghi lại các câu sai theo ba nhóm: không nhớ công thức, nhớ công thức nhưng dùng sai điều kiện, và tính toán nhầm. Nhóm thứ nhất cần đọc lại [tờ công thức Giải tích 1](lesson:uni-calculus-1-formula-sheet); nhóm thứ hai cần đọc lại phần định lí của bài tương ứng; nhóm thứ ba cần luyện thêm bài tập và kiểm tra lại từng bước. Sau vài ngày, hãy làm lại những câu đã sai mà không nhìn lời giải.
