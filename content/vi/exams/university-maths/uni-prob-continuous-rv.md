---
title: Biến ngẫu nhiên liên tục
description: Hàm mật độ xác suất, hàm phân phối, xác suất trên một khoảng bằng tích phân, kì vọng, phương sai, trung vị và phân vị của biến ngẫu nhiên liên tục.
minutes: 55
---

:::goals
- Hiểu hàm mật độ xác suất và vì sao xác suất tại một điểm của biến liên tục bằng $0$.
- Chuyển qua lại giữa hàm mật độ và hàm phân phối bằng tích phân và đạo hàm.
- Tính kì vọng, phương sai, trung vị và phân vị bằng tích phân.
- Nhận ra và tránh các bẫy thường gặp: tìm hằng số, tích phân phân kì, sai cận.
:::

Chiều cao của một sinh viên, thời gian chờ xe buýt hay tuổi thọ của một bóng đèn có thể nhận **mọi** giá trị trong một khoảng, không chỉ vài giá trị rời rạc. Với những đại lượng như vậy, bảng phân phối không còn dùng được: có vô số giá trị, và xác suất để nhận đúng một giá trị cụ thể, chẳng hạn chiều cao đúng $170{,}000\ldots$ cm, bằng $0$.

Thay cho bảng phân phối là **hàm mật độ**, và thay cho phép cộng là **tích phân**. Đây là lúc Giải tích 1 phát huy tác dụng: mọi công thức của bài trước vẫn giữ nguyên dạng, chỉ cần đổi dấu $\sum$ thành dấu $\int$. Nếu bạn đã thạo tích phân, bài này sẽ rất nhẹ nhàng.

:::note Bài này trong đề cương
Ứng với phần biến ngẫu nhiên liên tục ở chương 2 của học phần Xác suất thống kê; ở MIT thuộc 18.05.
:::

## Hàm mật độ và hàm phân phối

Biến ngẫu nhiên $X$ gọi là **liên tục** nếu có một hàm $f(x)\geq0$, gọi là **hàm mật độ xác suất**, sao cho với mọi $a<b$:
$$P(a<X<b)=\int_a^bf(x)\,dx.$$
Hàm mật độ luôn thoả
$$f(x)\geq0,\qquad\int_{-\infty}^{+\infty}f(x)\,dx=1.$$
Về hình học, xác suất là **diện tích** dưới đồ thị của $f$. Từ đó suy ra $P(X=a)=\int_a^af=0$ với mọi $a$, nên với biến liên tục, các dấu $<$ và $\leq$ trong xác suất có thể thay cho nhau thoải mái.

Chú ý: $f(x)$ không phải là một xác suất, và có thể lớn hơn $1$. Nó là "mật độ": $f(x)\,\Delta x$ xấp xỉ xác suất $X$ rơi vào một khoảng nhỏ độ dài $\Delta x$ quanh $x$.

**Hàm phân phối** $F(x)=P(X<x)$ liên hệ với $f$ qua
$$F(x)=\int_{-\infty}^xf(t)\,dt,\qquad f(x)=F'(x).$$
$F$ là hàm liên tục, không giảm, đi từ $0$ (khi $x\to-\infty$) lên $1$ (khi $x\to+\infty$).

:::example Tìm hằng số và xác suất trên một khoảng
Biến ngẫu nhiên $X$ có hàm mật độ $f(x)=kx^2$ với $0\leq x\leq3$, và $f(x)=0$ ngoài đoạn đó. Tìm $k$, rồi tính $P(1<X<2)$ và hàm phân phối $F(x)$.

**Lời giải.** Điều kiện tổng diện tích bằng $1$:
$$\int_0^3kx^2\,dx=k\cdot\frac{27}3=9k=1\implies k=\frac19.$$
Xác suất trên khoảng:
$$P(1<X<2)=\int_1^2\frac{x^2}9\,dx=\frac{8-1}{27}=\frac7{27}\approx0{,}259.$$
Hàm phân phối: với $0\leq x\leq3$, $F(x)=\int_0^x\frac{t^2}9\,dt=\frac{x^3}{27}$. Vậy
$$F(x)=\begin{cases}0,&x<0\\\dfrac{x^3}{27},&0\leq x\leq3\\1,&x>3\end{cases}$$
Kiểm tra: $F(2)-F(1)=\frac{8-1}{27}$, khớp với tích phân trên.
:::

:::graph Hàm mật độ $f(x)=\dfrac{x^2}9$ trên $[0;3]$; diện tích tô màu là $P(1<X<2)=\dfrac7{27}$
alt: Đường cong parabol từ gốc toạ độ tăng đến điểm (3; 1), bằng 0 ngoài đoạn từ 0 đến 3; phần diện tích dưới đường cong giữa x = 1 và x = 2 được tô màu
x: -0.5..3.8
y: -0.1..1.15
plot: x^2/9 ; 0..3
segment: (-0.5, 0) (0, 0)
segment: (3, 1) (3, 0)
segment: (3, 0) (3.8, 0)
fill: x^2/9 ; 0 ; 1..2
:::

## Kì vọng, phương sai, trung vị

Mọi định nghĩa của biến rời rạc chuyển sang biến liên tục bằng cách đổi tổng thành tích phân:
$$E(X)=\int_{-\infty}^{+\infty}x f(x)\,dx,\qquad E\big(g(X)\big)=\int_{-\infty}^{+\infty}g(x)f(x)\,dx,$$
$$V(X)=E\left(X^2\right)-\big(E(X)\big)^2.$$
Các tính chất $E(aX+b)=aE(X)+b$ và $V(aX+b)=a^2V(X)$ vẫn đúng. Có một điểm mới: tích phân có thể **phân kì**, khi đó kì vọng hoặc phương sai không tồn tại.

**Trung vị** $m$ là số chia đôi xác suất: $F(m)=\frac12$, tức $\int_{-\infty}^mf=\frac12$. Tổng quát hơn, **phân vị mức $\alpha$** là số $x_\alpha$ với $F(x_\alpha)=\alpha$. Trung vị chính là phân vị mức $0{,}5$. **Mốt** là điểm mà $f$ đạt cực đại.

:::example Kì vọng và phương sai bằng tích phân
$X$ có hàm mật độ $f(x)=2x$ trên $[0;1]$ (bằng $0$ ở ngoài). Tính $E(X)$, $V(X)$ và trung vị.

**Lời giải.**
$$E(X)=\int_0^1x\cdot2x\,dx=\frac23,\qquad E\left(X^2\right)=\int_0^1x^2\cdot2x\,dx=\frac12.$$
Do đó $V(X)=\frac12-\frac49=\frac1{18}$ và $\sigma(X)=\frac1{\sqrt{18}}\approx0{,}236$.

Trung vị: $F(x)=x^2$ trên $[0;1]$, nên $m^2=\frac12$, $m=\frac1{\sqrt2}\approx0{,}707$.

Vậy $E(X)=\frac23$, $V(X)=\frac1{18}$, trung vị khoảng $0{,}707$. Để ý trung vị lớn hơn kì vọng một chút, vì mật độ dồn về phía bên phải: phần lớn xác suất nằm gần $1$.
:::

:::example Tuổi thọ của bóng đèn
Tuổi thọ (giờ) của một loại bóng đèn có hàm mật độ $f(x)=0{,}001e^{-0{,}001x}$ với $x\geq0$. Tính xác suất một bóng dùng được hơn $1000$ giờ, và trung vị tuổi thọ.

**Lời giải.** Hàm phân phối: $F(x)=\int_0^x0{,}001e^{-0{,}001t}\,dt=1-e^{-0{,}001x}$. Do đó
$$P(X>1000)=1-F(1000)=e^{-1}\approx0{,}368.$$
Trung vị: $1-e^{-0{,}001m}=\frac12\iff m=1000\ln2\approx693$ giờ.

Vậy chỉ khoảng $37\%$ bóng dùng quá $1000$ giờ, và một nửa số bóng hỏng trước khoảng $693$ giờ. Ở bài các phân phối thường gặp, bạn sẽ thấy kì vọng của phân phối này bằng $1000$ giờ: kì vọng lớn hơn trung vị, vì có một số ít bóng "sống" rất lâu kéo trung bình lên.
:::

## Các dạng bài thường gặp trong đề thi

Câu biến ngẫu nhiên liên tục trong đề thi gần như là một bài tích phân. Phần lớn lỗi sai đến từ cận tích phân: hàm mật độ thường cho từng khúc, nên bạn phải cắt khoảng cần tính theo đúng các khúc ấy.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tìm hằng số trong $f$ | "$f(x)=k\cdot\ldots$", "tìm $k$" | giải $\int f=1$, kiểm tra $f\geq0$ |
| Tìm hằng số trong $F$ | $F$ cho từng khúc có ẩn | dùng tính liên tục của $F$ tại các điểm nối, và $F(+\infty)=1$ |
| Xác suất trên khoảng | $P(a<X<b)$ | $F(b)-F(a)$, hoặc tích phân $f$ trên phần giao của $(a;b)$ với miền $f>0$ |
| Từ $f$ sang $F$ và ngược lại | "tìm hàm phân phối", "tìm hàm mật độ" | tích phân từ $-\infty$; hoặc lấy đạo hàm |
| Kì vọng, phương sai | "tính $E(X)$, $V(X)$" | tích phân; nhớ kiểm tra hội tụ |
| Trung vị, phân vị | "tìm $m$ để $P(X<m)=\frac12$" | giải $F(m)=\alpha$ |

:::example Tìm hằng số trong hàm phân phối (đề thi)
Biến ngẫu nhiên liên tục $X$ có hàm phân phối
$$F(x)=\begin{cases}0,&x\leq0\\ax^2,&0<x\leq2\\1,&x>2\end{cases}$$
Tìm $a$, hàm mật độ $f(x)$, $P(1<X<3)$ và $E(X)$.

**Lời giải.** $X$ liên tục nên $F$ liên tục tại $x=2$: $a\cdot4=1$, tức $a=\frac14$.

Hàm mật độ: $f(x)=F'(x)=\frac x2$ trên $(0;2)$, bằng $0$ ở ngoài.

$P(1<X<3)=F(3)-F(1)=1-\frac14=\frac34$. Chú ý cận $3$ nằm ngoài $[0;2]$, nhưng dùng $F$ thì không cần lo chuyện cắt cận.

$E(X)=\int_0^2x\cdot\frac x2\,dx=\frac{8}{6}=\frac43$.

Vậy $a=\frac14$, $f(x)=\frac x2$ trên $(0;2)$, $P(1<X<3)=\frac34$, $E(X)=\frac43$.
:::

:::example Khi kì vọng không tồn tại (đề thi)
$X$ có hàm mật độ $f(x)=\dfrac{k}{1+x^2}$ với mọi $x\in\mathbb R$. Tìm $k$, tính $P(X>1)$, và chứng tỏ $X$ không có kì vọng.

**Lời giải.** $\int_{-\infty}^{+\infty}\frac{dx}{1+x^2}=\pi$, nên $k=\frac1\pi$.

$P(X>1)=\frac1\pi\int_1^{+\infty}\frac{dx}{1+x^2}=\frac1\pi\left(\frac\pi2-\frac\pi4\right)=\frac14$.

Kì vọng: $\int_0^{+\infty}\frac{x}{\pi(1+x^2)}\,dx=\lim_{b\to+\infty}\frac{\ln(1+b^2)}{2\pi}=+\infty$. Tương tự phần trên $(-\infty;0)$ bằng $-\infty$. Tích phân $\int x f(x)\,dx$ không hội tụ tuyệt đối, nên kì vọng không tồn tại.

Đây là phân phối Cauchy. Đồ thị của nó trông rất giống hình chuông của phân phối chuẩn, nhưng "đuôi" dày đến mức trung bình cộng của các quan sát không bao giờ ổn định. Bài học: trước khi tính kì vọng, hãy chắc chắn tích phân hội tụ.
:::

## Thuật ngữ

:::terms
- biến ngẫu nhiên liên tục | continuous random variable
- hàm mật độ xác suất | probability density function
- hàm phân phối | cumulative distribution function
- trung vị | median
- phân vị | quantile
- kì vọng không tồn tại | the mean does not exist
- phân phối Cauchy | Cauchy distribution
:::

## Tóm tắt

- $P(a<X<b)=\int_a^bf$; $f\geq0$, $\int f=1$; $P(X=a)=0$.
- $F(x)=\int_{-\infty}^xf$, $f=F'$; $P(a<X<b)=F(b)-F(a)$.
- $E(X)=\int xf$; $V(X)=E\left(X^2\right)-(EX)^2$; tích phân phải hội tụ.
- Trung vị: $F(m)=\frac12$; phân vị mức $\alpha$: $F(x_\alpha)=\alpha$.

## Luyện tập

Trước mỗi tích phân, bạn hãy vẽ phác đồ thị của $f$ và đánh dấu miền nó dương. Hình vẽ nhỏ ấy giúp bạn chọn đúng cận và tránh được phần lớn lỗi sai.

:::exercise
$X$ có hàm mật độ $f(x)=k\left(1-x^2\right)$ trên $[-1;1]$, bằng $0$ ở ngoài. Tìm $k$ và $P\left(X>\frac12\right)$.

::hint
**Kiến thức:** $\int f=1$; xác suất là tích phân của $f$.

**Gợi ý các bước:**
1. $\int_{-1}^1\left(1-x^2\right)dx=\frac43$.
2. Tính $\int_{1/2}^1k\left(1-x^2\right)dx$.

::solution
$\frac43k=1$ nên $k=\frac34$. Do đó
$$P\left(X>\frac12\right)=\frac34\int_{1/2}^1\left(1-x^2\right)dx=\frac34\left[x-\frac{x^3}3\right]_{1/2}^1=\frac34\left(\frac23-\frac{11}{24}\right)=\frac34\cdot\frac5{24}=\frac5{32}.$$

**Đáp số.** $k=\dfrac34$; $\dfrac5{32}$.
:::

:::exercise
$X$ có hàm mật độ $f(x)=3x^2$ trên $[0;1]$. Tính $E(X)$ và $V(X)$.

::hint
**Kiến thức:** $E(X)=\int xf$, $E\left(X^2\right)=\int x^2f$.

**Gợi ý các bước:**
1. Tính hai tích phân trên $[0;1]$.
2. $V=E\left(X^2\right)-(EX)^2$.

::solution
$E(X)=\int_0^13x^3\,dx=\frac34$; $E\left(X^2\right)=\int_0^13x^4\,dx=\frac35$; $V(X)=\frac35-\frac9{16}=\frac3{80}$.

**Đáp số.** $\dfrac34$; $\dfrac3{80}$.
:::

:::exercise
$X$ có hàm mật độ $f(x)=2e^{-2x}$ với $x>0$. Tìm hàm phân phối và tính $P(X>1)$.

::hint
**Kiến thức:** $F(x)=\int_0^xf$ với $x>0$.

**Gợi ý các bước:**
1. Tính $\int_0^x2e^{-2t}\,dt$.
2. $P(X>1)=1-F(1)$.

::solution
$F(x)=1-e^{-2x}$ với $x>0$, $F(x)=0$ với $x\leq0$. Do đó $P(X>1)=e^{-2}\approx0{,}135$.

**Đáp số.** $F(x)=1-e^{-2x}$ ($x>0$); $e^{-2}$.
:::

:::exercise
$X$ có hàm phân phối $F(x)=1-\dfrac1{x^2}$ với $x\geq1$, $F(x)=0$ với $x<1$. Tìm hàm mật độ, tính $E(X)$ và cho biết $V(X)$ có tồn tại không.

::hint
**Kiến thức:** $f=F'$; kiểm tra sự hội tụ của tích phân suy rộng.

**Gợi ý các bước:**
1. $f(x)=\frac2{x^3}$ với $x\geq1$.
2. Tính $\int_1^{+\infty}x\cdot\frac2{x^3}dx$ và $\int_1^{+\infty}x^2\cdot\frac2{x^3}dx$.

::solution
$f(x)=\frac2{x^3}$ với $x\geq1$. $E(X)=\int_1^{+\infty}\frac2{x^2}\,dx=2$. Nhưng $E\left(X^2\right)=\int_1^{+\infty}\frac2x\,dx=+\infty$, nên phương sai không tồn tại (vô hạn).

**Đáp số.** $E(X)=2$; $V(X)$ không tồn tại.
:::

:::exercise
$X$ có hàm mật độ $f(x)=ax+b$ trên $[0;1]$ và $E(X)=0{,}6$. Tìm $a$, $b$.

::hint
**Kiến thức:** hai điều kiện $\int f=1$ và $\int xf=0{,}6$ cho hệ hai phương trình.

**Gợi ý các bước:**
1. $\frac a2+b=1$.
2. $\frac a3+\frac b2=0{,}6$.

::solution
Từ phương trình đầu, $b=1-\frac a2$. Thay vào: $\frac a3+\frac12-\frac a4=0{,}6$, tức $\frac a{12}=0{,}1$, nên $a=1{,}2$ và $b=0{,}4$. Kiểm tra $f(x)=1{,}2x+0{,}4\geq0$ trên $[0;1]$, đúng.

**Đáp số.** $a=1{,}2$; $b=0{,}4$.
:::

:::exercise
$X$ có hàm mật độ $f(x)=2x$ trên $[0;1]$. Tìm phân vị mức $0{,}9$ của $X$, tức số $x_{0{,}9}$ sao cho $P\left(X<x_{0{,}9}\right)=0{,}9$.

::hint
**Kiến thức:** $F(x)=x^2$ trên $[0;1]$.

**Gợi ý các bước:**
1. Giải $x^2=0{,}9$.
2. Chọn nghiệm trong $[0;1]$.

::solution
$x_{0{,}9}=\sqrt{0{,}9}\approx0{,}949$.

**Đáp số.** Khoảng $0{,}949$.
:::

:::exercise
Thời gian (phút) phục vụ một khách tại quầy có hàm mật độ $f(x)=0{,}5e^{-0{,}5x}$ với $x>0$. Biết một khách đã được phục vụ $1$ phút mà chưa xong, tính xác suất khách ấy còn phải chờ thêm hơn $2$ phút nữa.

::hint
**Kiến thức:** xác suất có điều kiện; $P(X>x)=e^{-0{,}5x}$.

**Gợi ý các bước:**
1. Cần tính $P(X>3\mid X>1)=\frac{P(X>3)}{P(X>1)}$.
2. So kết quả với $P(X>2)$.

::solution
$$P(X>3\mid X>1)=\frac{e^{-1{,}5}}{e^{-0{,}5}}=e^{-1}\approx0{,}368=P(X>2).$$
Phân phối này "không có trí nhớ": thời gian đã chờ không ảnh hưởng đến thời gian còn phải chờ. Ta sẽ gặp lại tính chất này ở phân phối mũ.

**Đáp số.** $e^{-1}\approx0{,}368$.
:::

:::exercise
Biến ngẫu nhiên $X$ có hàm mật độ đều $f(x)=1$ trên $[0;1]$. Tính độ lệch chuẩn $\sigma$, rồi tính $P\big(|X-E(X)|<\sigma\big)$.

::hint
**Kiến thức:** $E(X)=\frac12$, $E\left(X^2\right)=\frac13$.

**Gợi ý các bước:**
1. $V=\frac13-\frac14=\frac1{12}$.
2. Khoảng $\left(\frac12-\sigma;\frac12+\sigma\right)$ nằm trong $[0;1]$, có độ dài $2\sigma$.

::solution
$\sigma=\frac1{\sqrt{12}}\approx0{,}289$. Do đó $P\big(|X-0{,}5|<\sigma\big)=2\sigma\approx0{,}577$.

**Đáp số.** $\sigma\approx0{,}289$; xác suất khoảng $0{,}577$.
:::

:::exercise Vận dụng
Thời gian (phút) một khách hàng phải chờ để gặp nhân viên tổng đài có hàm mật độ $f(x)=\frac14e^{-x/4}$ với $x>0$. Công ty cam kết khách chờ không quá $10$ phút. Tính tỉ lệ khách bị chờ quá cam kết. Công ty muốn đổi cam kết thành "$95\%$ khách được phục vụ trong $t$ phút". Tìm $t$.

::hint
**Kiến thức:** $P(X>x)=e^{-x/4}$; phân vị mức $0{,}95$.

**Gợi ý các bước:**
1. $P(X>10)=e^{-2{,}5}$.
2. Giải $e^{-t/4}=0{,}05$.

::solution
$P(X>10)=e^{-2{,}5}\approx0{,}082$, tức khoảng $8{,}2\%$ khách bị chờ quá $10$ phút.

$e^{-t/4}=0{,}05\iff t=4\ln20\approx11{,}98$. Vậy cam kết hợp lí là "$95\%$ khách được phục vụ trong $12$ phút".

**Đáp số.** Khoảng $8{,}2\%$; $t\approx12$ phút.
:::

:::exercise Thử thách
Cho $X\geq0$ là biến ngẫu nhiên liên tục có hàm mật độ $f$ và kì vọng hữu hạn. Chứng minh $E(X)=\int_0^{+\infty}P(X>x)\,dx$. Áp dụng để tính $E(X)$ khi $P(X>x)=e^{-\lambda x}$, $\lambda>0$.

::hint
**Kiến thức:** đổi thứ tự lấy tích phân trên miền $0<x<t$.

**Gợi ý các bước:**
1. Viết $P(X>x)=\int_x^{+\infty}f(t)\,dt$.
2. Đổi thứ tự: $\int_0^{+\infty}\int_x^{+\infty}f(t)\,dt\,dx=\int_0^{+\infty}f(t)\int_0^tdx\,dt$.

::solution
$$\int_0^{+\infty}P(X>x)\,dx=\int_0^{+\infty}\int_x^{+\infty}f(t)\,dt\,dx=\int_0^{+\infty}f(t)\left(\int_0^tdx\right)dt=\int_0^{+\infty}tf(t)\,dt=E(X).$$
Áp dụng: $E(X)=\int_0^{+\infty}e^{-\lambda x}\,dx=\frac1\lambda$. Với bóng đèn ở ví dụ tuổi thọ, $\lambda=0{,}001$ nên tuổi thọ trung bình là $1000$ giờ.

**Đáp số.** Đã chứng minh; $E(X)=\dfrac1\lambda$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với biến ngẫu nhiên liên tục $X$, $P(X=2)$ bằng
A. $f(2)$.
B. $F(2)$.
C. $0$.
D. $\frac12$.
::key C
Xác suất tại một điểm là tích phân trên một đoạn độ dài $0$, nên bằng $0$.

::mc TH
$f(x)=kx$ trên $[0;2]$ là hàm mật độ khi $k$ bằng
A. $\dfrac12$.
B. $2$.
C. $\dfrac14$.
D. $1$.
::key A
$\int_0^2kx\,dx=2k=1$.

::mc TH
$X$ có hàm phân phối $F(x)=x^3$ trên $[0;1]$. Hàm mật độ trên $(0;1)$ là
A. $x^3$.
B. $3x^2$.
C. $\dfrac{x^4}4$.
D. $x^2$.
::key B
$f=F'=3x^2$.

::mc VD
$X$ có hàm mật độ $f(x)=\frac12$ trên $[0;2]$. $V(X)$ bằng
A. $\dfrac13$.
B. $\dfrac12$.
C. $1$.
D. $\dfrac43$.
::key A
$E(X)=1$, $E\left(X^2\right)=\int_0^2\frac{x^2}2dx=\frac43$, $V=\frac43-1=\frac13$.

::tf NB TH TH VD
$X$ có hàm mật độ $f(x)=\frac{3}{8}x^2$ trên $[0;2]$, bằng $0$ ở ngoài. Xét tính đúng sai của các mệnh đề sau:
a) $\int_0^2f(x)\,dx=1$.
b) $P(X<1)=\frac18$.
c) $E(X)=1$.
d) Trung vị của $X$ lớn hơn $1{,}5$.
::key Đ Đ S Đ
a) Đúng: $\frac38\cdot\frac83=1$. b) Đúng: $\frac38\cdot\frac13=\frac18$. c) Sai: $E(X)=\frac38\int_0^2x^3dx=\frac38\cdot4=1{,}5$. d) Đúng: $F(x)=\frac{x^3}8=\frac12$ cho $m=\sqrt[3]4\approx1{,}587$.

::sa TH
$X$ có hàm mật độ $f(x)=e^{-x}$ với $x>0$. Tính $P(X<2)$ (làm tròn đến hàng phần trăm).
::key 0,86
$1-e^{-2}\approx0{,}86$.

::sa VD
$X$ có hàm mật độ $f(x)=\frac{3}{2}\sqrt x$ trên $[0;1]$. Tính $E(X)$.
::key 0,6
$E(X)=\frac32\int_0^1x^{3/2}dx=\frac32\cdot\frac25=0{,}6$.
:::
