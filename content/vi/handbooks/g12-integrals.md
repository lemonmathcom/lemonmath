---
title: "Nguyên hàm và tích phân"
slug: nguyen-ham-va-tich-phan-lop-12
grade: 12
chapter: integrals
description: "Toán lớp 12 • Nguyên hàm và tích phân. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Một ô cửa sổ vòm parabol rộng $2$ m, cao $1{,}5$ m. Nếu kính có giá $800$ nghìn đồng mỗi mét vuông, bạn sẽ dự trù bao nhiêu tiền kính?

Để tính đúng diện tích phần kính hình vòm, ta cần đến tích phân. Cẩm nang này đi từ nguyên hàm đến tích phân và những ứng dụng hình học quen thuộc như diện tích, thể tích.

## Kiến thức cần nhớ

:::definition Nguyên hàm
Cho hàm số $f(x)$ xác định trên khoảng $K$ (hoặc đoạn, nửa khoảng). Hàm số $F(x)$ là một **nguyên hàm** của $f(x)$ trên $K$ nếu
$$F'(x)=f(x)\quad\text{với mọi } x\in K.$$
:::

:::theorem Họ nguyên hàm
Nếu $F(x)$ là một nguyên hàm của $f(x)$ trên $K$ thì mọi nguyên hàm của $f(x)$ trên $K$ đều có dạng $F(x)+C$, với $C$ là hằng số. Ta viết
$$\int f(x)\,dx=F(x)+C.$$
:::

:::theorem Tính chất của nguyên hàm
Nếu $f$, $g$ có nguyên hàm trên $K$ và $k$ là hằng số khác $0$ thì
$$\int k f(x)\,dx=k\int f(x)\,dx,\qquad \int\big(f(x)\pm g(x)\big)\,dx=\int f(x)\,dx\pm\int g(x)\,dx.$$
:::

:::definition Tích phân
Cho hàm số $f(x)$ liên tục trên đoạn $[a; b]$ và $F(x)$ là một nguyên hàm của $f(x)$ trên đoạn đó. Hiệu $F(b)-F(a)$ gọi là **tích phân** từ $a$ đến $b$ của $f(x)$, kí hiệu
$$\int_a^b f(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a).$$
Số $a$ là **cận dưới**, $b$ là **cận trên**. Ta quy ước $\displaystyle\int_a^a f(x)\,dx=0$ và $\displaystyle\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$.
:::

:::theorem Ý nghĩa hình học
Nếu $f$ liên tục và không âm trên $[a; b]$ thì $\displaystyle\int_a^b f(x)\,dx$ là diện tích hình phẳng giới hạn bởi đồ thị $y=f(x)$, trục hoành và hai đường thẳng $x=a$, $x=b$.
:::

:::theorem Tính chất
Cho $f$, $g$ liên tục trên một khoảng chứa $a$, $b$, $c$ và $k$ là hằng số. Khi đó
- $\displaystyle\int_a^b kf(x)\,dx=k\int_a^b f(x)\,dx$;
- $\displaystyle\int_a^b\big(f(x)\pm g(x)\big)\,dx=\int_a^b f(x)\,dx\pm\int_a^b g(x)\,dx$;
- $\displaystyle\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx$.
:::

:::theorem Diện tích hình phẳng
- Hình phẳng giới hạn bởi đồ thị $y=f(x)$ liên tục, trục hoành và hai đường thẳng $x=a$, $x=b$ $(a<b)$ có diện tích
$$S=\int_a^b\lvert f(x)\rvert\,dx.$$
- Hình phẳng giới hạn bởi hai đồ thị $y=f(x)$, $y=g(x)$ liên tục và hai đường thẳng $x=a$, $x=b$ có diện tích
$$S=\int_a^b\lvert f(x)-g(x)\rvert\,dx.$$
:::

:::theorem Thể tích vật thể
Một vật thể nằm giữa hai mặt phẳng vuông góc với $Ox$ tại $x=a$ và $x=b$. Nếu thiết diện tại $x$ $(a\le x\le b)$ có diện tích $S(x)$ liên tục thì thể tích vật thể là
$$V=\int_a^b S(x)\,dx.$$
:::

:::theorem Thể tích khối tròn xoay
$$V=\pi\int_a^b f^2(x)\,dx.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Nguyên hàm

Bạn dùng dạng này khi cần tìm một hàm số biết đạo hàm của nó, và đừng quên hằng số C.

:::example
Cho hàm số $f(x)=3x^2+2\cos x$. Xét tính đúng sai của các mệnh đề sau:

a) $F(x)=x^3+2\sin x$ là một nguyên hàm của $f(x)$.

b) $F(x)=x^3-2\sin x+5$ là một nguyên hàm của $f(x)$.

c) Nguyên hàm $G(x)$ của $f(x)$ thoả mãn $G(0)=1$ là $G(x)=x^3+2\sin x+1$.

d) Với $G(x)$ ở ý c), ta có $G\left(\dfrac{\pi}{2}\right)=\dfrac{\pi^3}{8}+2$.

**Kiến thức:** $F$ là nguyên hàm của $f$ khi $F'=f$; điều kiện $G(0)=1$ xác định hằng số $C$.

**Các bước gợi ý**
1. Lấy đạo hàm các hàm ở a), b).
2. Tìm $C$ ở c), rồi thay $x=\dfrac{\pi}{2}$ cho d).

**Lời giải**

Hàm số $f(x)=3x^2+2\cos x$ xác định trên $\mathbb{R}$. Hàm số $F(x)$ là một nguyên hàm của $f(x)$ khi và chỉ khi $F'(x)=f(x)$.

a) **Đúng.** Ta có $(x^3+2\sin x)'=3x^2+2\cos x=f(x)$, nên $F(x)=x^3+2\sin x$ là một nguyên hàm của $f(x)$.

b) **Sai.** Ta có $(x^3-2\sin x+5)'=3x^2-2\cos x\neq3x^2+2\cos x=f(x)$, nên $F(x)=x^3-2\sin x+5$ không là nguyên hàm của $f(x)$.

c) **Đúng.** Họ nguyên hàm của $f(x)$ là $G(x)=x^3+2\sin x+C$. Từ $G(0)=0+2\cdot0+C=C=1$ ta được $G(x)=x^3+2\sin x+1$.

d) **Sai.** Với $G(x)=x^3+2\sin x+1$, ta có
$$G\left(\frac{\pi}{2}\right)=\frac{\pi^3}{8}+2\sin\frac{\pi}{2}+1=\frac{\pi^3}{8}+2\cdot1+1=\frac{\pi^3}{8}+3\neq\frac{\pi^3}{8}+2.$$

Vậy các mệnh đề a), c) đúng; các mệnh đề b), d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

### Dạng 2. Tích phân

Tích phân là hiệu hai giá trị của nguyên hàm tại hai cận, nên bạn hãy tính cẩn thận từng giá trị.

:::example
Biết $\displaystyle\int_1^3 f(x)\,dx=5$ và $\displaystyle\int_1^3 g(x)\,dx=-2$. Tính $\displaystyle\int_1^3\big(3f(x)-2g(x)+x\big)\,dx$.

**Kiến thức:** tách tổng, đưa hằng số ra ngoài dấu tích phân.

**Các bước gợi ý**
1. Viết thành $3\cdot5-2\cdot(-2)+\displaystyle\int_1^3x\,dx$.
2. Tính $\displaystyle\int_1^3x\,dx$.

**Lời giải**

Trước hết, tính tích phân của $x$:
$$\int_1^3x\,dx=\left[\frac{x^2}{2}\right]_1^3=\frac92-\frac12=4.$$

Theo tính chất tuyến tính của tích phân,
$$\int_1^3\big(3f(x)-2g(x)+x\big)\,dx=3\int_1^3f(x)\,dx-2\int_1^3g(x)\,dx+\int_1^3x\,dx.$$

Thay $\displaystyle\int_1^3f(x)\,dx=5$, $\displaystyle\int_1^3g(x)\,dx=-2$ và $\displaystyle\int_1^3x\,dx=4$, ta được
$$3\cdot5-2\cdot(-2)+4=15+4+4=23.$$

Vậy tích phân cần tính bằng $23$.
:::

### Dạng 3. Ứng dụng hình học của tích phân

Tích phân giúp tính diện tích hình phẳng và thể tích khối tròn xoay, miễn là bạn xác định đúng cận.

:::example
Gọi $H$ là hình phẳng giới hạn bởi đồ thị $y=x^2-4$ và trục hoành. Xét tính đúng sai của các mệnh đề sau:

a) $H$ nằm giữa hai đường thẳng $x=-2$ và $x=2$.

b) Diện tích của $H$ là $\displaystyle\int_{-2}^2(x^2-4)\,dx$.

c) Diện tích của $H$ bằng $\dfrac{32}{3}$.

d) Quay $H$ quanh trục $Ox$ được khối tròn xoay có thể tích $\dfrac{512\pi}{15}$.

**Kiến thức:** $x^2-4\le0$ trên $[-2; 2]$; $V=\pi\displaystyle\int f^2dx$.

**Các bước gợi ý**
1. Tìm giao điểm với trục hoành.
2. Tính diện tích với hàm $4-x^2$, rồi tính $\pi\displaystyle\int_{-2}^2(x^2-4)^2dx$.

**Lời giải**

Hình phẳng $H$ giới hạn bởi đồ thị $y=x^2-4$ và trục hoành. Phương trình hoành độ giao điểm là $x^2-4=0\iff x=\pm2$.

a) **Đúng.** Đồ thị cắt trục hoành tại $x=-2$ và $x=2$, nên $H$ nằm giữa hai đường thẳng $x=-2$ và $x=2$.

b) **Sai.** Ta có $x^2-4\le0$ trên $[-2; 2]$ nên $\displaystyle\int_{-2}^2(x^2-4)\,dx$ là một số âm. Cụ thể,
$$\int_{-2}^2(x^2-4)\,dx=\left[\frac{x^3}{3}-4x\right]_{-2}^2=-\frac{32}{3}<0,$$
không thể là diện tích của $H$.

c) **Đúng.** Vì $x^2-4\le0$ trên $[-2; 2]$ nên diện tích của $H$ là
$$S=\int_{-2}^2|x^2-4|\,dx=\int_{-2}^2(4-x^2)\,dx=\left[4x-\frac{x^3}{3}\right]_{-2}^2=\frac{16}{3}-\left(-\frac{16}{3}\right)=\frac{32}{3}.$$

d) **Đúng.** Thể tích khối tròn xoay khi quay $H$ quanh trục $Ox$ là $V=\pi\displaystyle\int_{-2}^2(x^2-4)^2\,dx$. Khai triển $(x^2-4)^2=x^4-8x^2+16$. Nguyên hàm ta chọn là hàm lẻ nên giá trị tại $-2$ là số đối của giá trị tại $2$. Vì thế, khi thay cận, ta lấy hai lần giá trị tại $2$.
$$V=\pi\left[\frac{x^5}{5}-\frac{8x^3}{3}+16x\right]_{-2}^2=2\pi\left(\frac{32}{5}-\frac{64}{3}+32\right)=\frac{512\pi}{15}.$$

Vậy các mệnh đề a), c), d) đúng; mệnh đề b) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Đúng.
:::

### Dạng 4. Nguyên hàm của một đa thức

Với đa thức, bạn lấy nguyên hàm từng hạng tử một rồi cộng lại.

:::example
Tìm $\displaystyle\int(3x^2-4x+5)\,dx$.

**Lời giải**

Áp dụng công thức nguyên hàm của $x^{\alpha}$ cho từng số hạng, ta có

$$\int(3x^2-4x+5)\,dx=3\cdot\frac{x^3}{3}-4\cdot\frac{x^2}{2}+5x+C=x^3-2x^2+5x+C.$$

**Kiểm tra.** $(x^3-2x^2+5x)'=3x^2-4x+5$, đúng hàm ban đầu.

Vậy $\displaystyle\int(3x^2-4x+5)\,dx=x^3-2x^2+5x+C$.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Dùng công thức luỹ thừa cho $\dfrac1x$.**

**Dễ nhầm.** $\displaystyle\int x^{-1}dx=\frac{x^0}{0}+C$.

**Vì sao?** Công thức $\dfrac{x^{\alpha+1}}{\alpha+1}$ chỉ dùng khi $\alpha\neq-1$.

**Sửa lại.** $\displaystyle\int\frac1x\,dx=\ln\lvert x\rvert+C$.
:::

:::warning
**Trừ ngược.**

**Dễ nhầm.** $\displaystyle\int_1^2(3x^2-2x+1)\,dx=F(1)-F(2)=-5$.

**Vì sao?** Định nghĩa là $F(\text{cận trên})-F(\text{cận dưới})$.

**Sửa lại.** $F(2)-F(1)=5$.
:::

:::warning
**Quên dấu giá trị tuyệt đối.**

**Dễ nhầm.** Diện tích giới hạn bởi $y=x^2-2x$, $Ox$, $x=0$, $x=3$ là $\displaystyle\int_0^3(x^2-2x)\,dx=0$.

**Vì sao?** Phần dưới trục hoành cho tích phân âm.

**Sửa lại.** Tách tại $x=2$, được $\dfrac83$.
:::

:::warning
**Sai dấu với $\sin x$.**

**Dễ nhầm.** $\displaystyle\int\sin x\,dx=\cos x+C$.

**Vì sao?** $(\cos x)'=-\sin x$.

**Sửa lại.** $\displaystyle\int\sin x\,dx=-\cos x+C$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Tìm nguyên hàm xong, hãy lấy đạo hàm để thử lại. Khi tính diện tích, nhớ kiểm tra nơi hàm số đổi dấu trong đoạn đang xét.

### Nhận biết

:::exercise Nhận biết
Tính $\displaystyle\int_0^2(x^3-2x+3)\,dx$.

::hint
**Kiến thức:** $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$.

**Các bước gợi ý**
1. Tìm một nguyên hàm $F(x)=\dfrac{x^4}{4}-x^2+3x$.
2. Tính $F(2)-F(0)$.

::solution
Một nguyên hàm của $f(x)=x^3-2x+3$ là $F(x)=\dfrac{x^4}{4}-x^2+3x$. Áp dụng công thức Newton–Leibniz $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$, ta có
$$\begin{aligned}\int_0^2(x^3-2x+3)\,dx&=\left[\frac{x^4}{4}-x^2+3x\right]_0^2\\&=\left(\frac{2^4}{4}-2^2+3\cdot2\right)-0\\&=(4-4+6)-0=6.\end{aligned}$$

Vậy tích phân bằng $6$.
:::

:::exercise Nhận biết
Tìm $\displaystyle\int(4x^3-6x+7)\,dx$.

::hint
**Kiến thức:** $\displaystyle\int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C$ và tính chất tách tổng.

**Các bước gợi ý**
1. Tìm nguyên hàm của từng số hạng.
2. Cộng một hằng số $C$ và kiểm tra bằng đạo hàm.

::solution
Áp dụng các công thức $\displaystyle\int x^{\alpha}\,dx=\dfrac{x^{\alpha+1}}{\alpha+1}+C$ $(\alpha\neq-1)$ và $\displaystyle\int k\,dx=kx+C$, cùng tính chất nguyên hàm của một tổng và của tích một hằng số với một hàm số.

Ta có
$$\int(4x^3-6x+7)\,dx=4\cdot\frac{x^4}{4}-6\cdot\frac{x^2}{2}+7x+C=x^4-3x^2+7x+C.$$

Vậy họ nguyên hàm cần tìm là $x^4-3x^2+7x+C$.
:::

### Thông hiểu

:::exercise Thông hiểu
Tính diện tích hình phẳng giới hạn bởi đồ thị $y=x^3$, trục hoành và hai đường thẳng $x=-1$, $x=2$.

::hint
**Kiến thức:** $x^3<0$ khi $x<0$, nên phải tách tại $x=0$.

**Các bước gợi ý**
1. Tính $\displaystyle\int_{-1}^0x^3dx$ và $\displaystyle\int_0^2x^3dx$.
2. Lấy trị tuyệt đối từng phần rồi cộng.

::solution
Hình phẳng giới hạn bởi đồ thị $y=x^3$, trục hoành và hai đường thẳng $x=-1$, $x=2$.

Ta có $x^3=0\iff x=0$, và $x^3<0$ khi $x<0$, $x^3>0$ khi $x>0$. Vì $x^3$ đổi dấu tại $x=0\in[-1; 2]$ nên ta tách đoạn $[-1; 2]$ thành $[-1; 0]$ và $[0; 2]$:
$$S=\int_{-1}^2|x^3|\,dx=\int_{-1}^0|x^3|\,dx+\int_0^2|x^3|\,dx.$$

Tính từng tích phân:
$$\int_{-1}^0x^3\,dx=\left[\frac{x^4}{4}\right]_{-1}^0=0-\frac14=-\frac14,\qquad\int_0^2x^3\,dx=\left[\frac{x^4}{4}\right]_0^2=4-0=4.$$

Suy ra
$$S=\left|-\frac14\right|+|4|=\frac14+4=\frac{17}{4}.$$

Vậy diện tích hình phẳng bằng $\dfrac{17}{4}$.
:::

:::exercise Thông hiểu
Tìm $\displaystyle\int\left(5e^x-2\sin x+\frac{1}{\sin^2x}\right)dx$.

::hint
**Kiến thức:** các dòng $e^x$, $\sin x$ và $\dfrac{1}{\sin^2x}$ của bảng nguyên hàm.

**Các bước gợi ý**
1. Viết nguyên hàm của từng số hạng, chú ý hai dấu trừ.
2. Gộp lại và cộng $C$.

::solution
Hàm số dưới dấu tích phân xác định trên mỗi khoảng mà $\sin x\neq0$, tức là $x\neq k\pi$ $(k\in\mathbb{Z})$.

Áp dụng các công thức $\displaystyle\int e^x\,dx=e^x+C$, $\displaystyle\int\sin x\,dx=-\cos x+C$ và $\displaystyle\int\frac{1}{\sin^2x}\,dx=-\cot x+C$, ta có
$$\int\left(5e^x-2\sin x+\frac{1}{\sin^2x}\right)dx=5e^x-2(-\cos x)+(-\cot x)+C=5e^x+2\cos x-\cot x+C.$$

Vậy họ nguyên hàm cần tìm là $5e^x+2\cos x-\cot x+C$.
:::

:::exercise Thông hiểu
Tìm $\displaystyle\int(2x-1)^2\,dx$.

::hint
**Kiến thức:** không tìm nguyên hàm của bình phương bằng cách "bình phương nguyên hàm"; hãy khai triển trước.

**Các bước gợi ý**
1. Khai triển $(2x-1)^2=4x^2-4x+1$.
2. Tìm nguyên hàm của đa thức.

::solution
Khai triển hằng đẳng thức, ta có $(2x-1)^2=4x^2-4x+1$.

Do đó
$$\int(2x-1)^2\,dx=\int(4x^2-4x+1)\,dx=4\cdot\frac{x^3}{3}-4\cdot\frac{x^2}{2}+x+C=\frac{4x^3}{3}-2x^2+x+C.$$

Vậy họ nguyên hàm cần tìm là $\dfrac43x^3-2x^2+x+C$.
:::

### Vận dụng

:::exercise Vận dụng
Cho tích phân $I=\displaystyle\int_0^3\lvert x-2\rvert\,dx$. Xét tính đúng sai của các mệnh đề sau:

a) Trên đoạn $[0; 2]$, $\lvert x-2\rvert=2-x$.

b) $I=\left\lvert\displaystyle\int_0^3(x-2)\,dx\right\rvert=\dfrac32$.

c) $I=\dfrac52$.

d) $\displaystyle\int_3^0\lvert x-2\rvert\,dx=\dfrac52$.

::hint
**Kiến thức:** tách đoạn tại chỗ $x-2$ đổi dấu; đổi cận thì đổi dấu.

**Các bước gợi ý**
1. Xét dấu $x-2$ trên $[0; 2]$ và $[2; 3]$.
2. Tính hai tích phân con rồi cộng.

::solution
Ta có $x-2=0\iff x=2$, nên dấu của $x-2$ đổi tại $x=2$.

a) **Đúng.** Với $x\in[0; 2]$ thì $x\le2$, suy ra $x-2\le0$. Do đó $\lvert x-2\rvert=-(x-2)=2-x$.

b) **Sai.** Ta có $\displaystyle\int_0^3(x-2)\,dx=\left[\frac{x^2}{2}-2x\right]_0^3=\frac92-6=-\frac32$, nên $\left\lvert\displaystyle\int_0^3(x-2)\,dx\right\rvert=\dfrac32$. Tuy nhiên, theo ý c) ta có $I=\dfrac52\neq\dfrac32$. Vậy không thể đưa dấu giá trị tuyệt đối ra ngoài dấu tích phân.

c) **Đúng.** Tách đoạn $[0; 3]$ tại $x=2$: trên $[0; 2]$ ta có $\lvert x-2\rvert=2-x$, trên $[2; 3]$ ta có $\lvert x-2\rvert=x-2$. Do đó
$$I=\int_0^2(2-x)\,dx+\int_2^3(x-2)\,dx=\left[2x-\frac{x^2}{2}\right]_0^2+\left[\frac{x^2}{2}-2x\right]_2^3=2+\frac12=\frac52.$$

d) **Sai.** Đổi chỗ hai cận thì tích phân đổi dấu, nên
$$\int_3^0\lvert x-2\rvert\,dx=-\int_0^3\lvert x-2\rvert\,dx=-\frac52.$$
Giá trị này khác $\dfrac52$.

Vậy các mệnh đề a), c) đúng; các mệnh đề b), d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

:::exercise Vận dụng
Một bể chứa sẵn $200$ lít nước. Người ta mở vòi bơm thêm nước, sau $t$ phút thì tốc độ thay đổi của lượng nước trong bể là $V'(t)=6t+20$ (lít/phút). Hỏi sau $10$ phút trong bể có bao nhiêu lít nước?

::hint
**Kiến thức:** lượng nước $V(t)$ là một nguyên hàm của $V'(t)$; lúc đầu $V(0)=200$.

**Các bước gợi ý**
1. Tìm $V(t)=3t^2+20t+C$.
2. Dùng $V(0)=200$ tìm $C$, rồi tính $V(10)$.

::solution
Gọi $V(t)$ (lít) là lượng nước trong bể sau $t$ phút. Ta có $V(t)=\displaystyle\int(6t+20)\,dt=3t^2+20t+C$. Vì $V(0)=C=200$ nên $V(t)=3t^2+20t+200$.

Vậy sau $10$ phút trong bể có $V(10)=300+200+200=700$ lít nước.
:::

:::exercise Vận dụng
Một ô cửa sổ có dạng hình phẳng giới hạn bởi parabol $y=1{,}5-1{,}5x^2$ và trục hoành (đơn vị mét): rộng $2$ m, cao $1{,}5$ m. Kính lắp cửa giá $800$ nghìn đồng một mét vuông. Tính số tiền mua kính để lắp ô cửa đó.

::hint
**Kiến thức:** diện tích cửa là tích phân của hàm không âm trên đoạn giữa hai giao điểm với trục hoành.

**Các bước gợi ý**
1. Giao điểm với trục hoành: $x=\pm1$.
2. Tính $S=\displaystyle\int_{-1}^1(1{,}5-1{,}5x^2)\,dx$ rồi nhân với giá kính.

::solution

Nếu tính theo hình chữ nhật bao ngoài, ta sẽ tính cả hai góc nằm ngoài vòm. Tích phân cho phép tính đúng phần dưới đường cong.

Gọi $S$ (m²) là diện tích ô cửa sổ và $T$ (nghìn đồng) là số tiền mua kính.

Parabol $y=1{,}5-1{,}5x^2$ cắt trục hoành khi $1{,}5-1{,}5x^2=0\iff x^2=1\iff x=\pm1$. Do đó ô cửa rộng $2$ m, đúng như đề bài, và $y\ge0$ trên $[-1; 1]$.

Diện tích ô cửa là
$$S=\int_{-1}^1(1{,}5-1{,}5x^2)\,dx=\left[1{,}5x-0{,}5x^3\right]_{-1}^1=(1{,}5-0{,}5)-(-1{,}5+0{,}5)=1-(-1)=2\ (\text{m}^2).$$

Kính giá $800$ nghìn đồng một mét vuông nên
$$T=2\cdot800=1600\ (\text{nghìn đồng}).$$

Vậy số tiền mua kính để lắp ô cửa là $1600$ nghìn đồng (tức $1{,}6$ triệu đồng).

**Đáp số.** $1\,600$ nghìn đồng ($1{,}6$ triệu đồng).
:::

### Vận dụng cao

:::exercise Vận dụng cao
Tìm $\displaystyle\int\sin^2\frac{x}{2}\,dx$.

::hint
**Kiến thức:** công thức hạ bậc (lớp 11): $\cos x=1-2\sin^2\dfrac x2$, tức $\sin^2\dfrac x2=\dfrac{1-\cos x}{2}$.

**Các bước gợi ý**
1. Thay $\sin^2\dfrac x2$ bằng $\dfrac12-\dfrac12\cos x$.
2. Tìm nguyên hàm từng số hạng.

::solution
Áp dụng công thức hạ bậc $\sin^2\alpha=\dfrac{1-\cos2\alpha}{2}$ với $\alpha=\dfrac x2$, ta có
$$\sin^2\frac x2=\frac{1-\cos x}{2}=\frac12-\frac12\cos x.$$

Do đó
$$\int\sin^2\frac x2\,dx=\int\left(\frac12-\frac12\cos x\right)dx=\frac x2-\frac12\sin x+C.$$

Kiểm tra: $\left(\dfrac x2-\dfrac12\sin x\right)'=\dfrac12-\dfrac12\cos x=\dfrac{1-\cos x}{2}=\sin^2\dfrac x2$ (đúng).

Vậy $\displaystyle\int\sin^2\frac x2\,dx=\dfrac x2-\dfrac{\sin x}{2}+C$.
:::

:::exercise Vận dụng cao
Vòi có $q(t)=3t^2-12t+15$ lít/phút, $t$ phút, $0\le t\le4$. Tính tổng nước và lưu lượng trung bình.
::hint
Viết $q=3(t-2)^2+3>0$, rồi tích phân.
::solution
$V=\int_0^4q(t)dt=[t^3-6t^2+15t]_0^4=28$ lít. Lưu lượng TB $=28/4=7$ lít/phút. Kiểm tra bằng đạo hàm nguyên hàm và phép chia cho 4.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Nguyên hàm](lesson:antiderivatives)
- [Tích phân](lesson:definite-integrals)
- [Ứng dụng hình học của tích phân](lesson:integral-applications)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:integrals) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
