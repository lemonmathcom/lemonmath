---
title: Tích phân phụ thuộc tham số
description: Tính liên tục, đạo hàm và tích phân của tích phân phụ thuộc tham số, quy tắc Leibniz với cận biến thiên, hàm Gamma và hàm Beta.
minutes: 50
---

:::goals
- Biết khi nào được chuyển giới hạn, lấy đạo hàm hay lấy tích phân "qua dấu tích phân".
- Dùng quy tắc Leibniz để đạo hàm tích phân có cận phụ thuộc tham số.
- Tính những tích phân khó bằng cách đưa thêm tham số rồi đạo hàm theo nó.
- Biết hàm Gamma, hàm Beta và dùng chúng để tính nhanh một lớp tích phân quen thuộc.
:::

Có những tích phân mà mọi phương pháp ở Giải tích 1 đều bó tay, chẳng hạn $\int_0^1\frac{x^3-x}{\ln x}dx$. Mẹo của nhà vật lí Richard Feynman, người rất thích dùng nó khi còn là sinh viên, là: thay một con số bằng tham số $a$, xem tích phân như một hàm $I(a)$, rồi đạo hàm theo $a$. Tích phân mới thường dễ hơn hẳn, và ta chỉ việc lấy nguyên hàm ngược trở lại.

Bài này cho bạn cơ sở chặt chẽ của mẹo ấy: khi nào được đổi chỗ đạo hàm với tích phân, và cần cẩn thận gì khi cận cũng thay đổi. Phần cuối giới thiệu hàm Gamma và hàm Beta, hai "tích phân có tên" mà bạn sẽ gặp lại trong Xác suất thống kê, Vật lí và Kĩ thuật.

:::note Bài này trong đề cương
Ứng với chương 3 (tích phân phụ thuộc tham số) của học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT, kĩ thuật này xuất hiện trong 18.01 và 18.02 dưới tên quy tắc Leibniz.
:::

## Tích phân xác định phụ thuộc tham số

Xét $I(y)=\displaystyle\int_a^bf(x,y)\,dx$, với $y$ là tham số.

:::theorem Ba tính chất cơ bản
Giả sử $f$ liên tục trên hình chữ nhật $[a;b]\times[c;d]$. Khi đó:
1. $I(y)$ liên tục trên $[c;d]$; nói riêng $\lim\limits_{y\to y_0}\int_a^bf(x,y)\,dx=\int_a^bf(x,y_0)\,dx$.
2. $\displaystyle\int_c^dI(y)\,dy=\int_a^b\left(\int_c^df(x,y)\,dy\right)dx$ (đổi thứ tự lấy tích phân).
3. Nếu thêm $f'_y$ liên tục thì $I'(y)=\displaystyle\int_a^bf'_y(x,y)\,dx$ (đạo hàm qua dấu tích phân).
:::

:::example Chuyển giới hạn qua dấu tích phân
Tính $\displaystyle\lim_{y\to0}\int_0^1\sqrt{x^2+y^2}\,dx$.

**Lời giải.** Hàm $\sqrt{x^2+y^2}$ liên tục trên $[0;1]\times[-1;1]$, nên được chuyển giới hạn vào trong:
$$\lim_{y\to0}\int_0^1\sqrt{x^2+y^2}\,dx=\int_0^1x\,dx=\frac12.$$
:::

:::example Mẹo đạo hàm theo tham số
Tính $I(a)=\displaystyle\int_0^1\frac{x^a-1}{\ln x}\,dx$ với $a>-1$.

**Lời giải.** Đạo hàm theo $a$: $\frac{\partial}{\partial a}\frac{x^a-1}{\ln x}=x^a$, nên
$$I'(a)=\int_0^1x^a\,dx=\frac1{a+1}.$$
Do đó $I(a)=\ln(a+1)+C$. Vì $I(0)=0$ nên $C=0$, và $I(a)=\ln(a+1)$.

Một tích phân không có nguyên hàm sơ cấp đã được giải bằng một phép đạo hàm và một phép lấy nguyên hàm đơn giản.
:::

## Cận phụ thuộc tham số: quy tắc Leibniz

:::theorem Quy tắc Leibniz
Nếu $f$, $f'_y$ liên tục và $a(y)$, $b(y)$ khả vi thì $F(y)=\displaystyle\int_{a(y)}^{b(y)}f(x,y)\,dx$ khả vi và
$$F'(y)=\int_{a(y)}^{b(y)}f'_y(x,y)\,dx+f\big(b(y),y\big)\,b'(y)-f\big(a(y),y\big)\,a'(y).$$
:::

Công thức gồm hai phần: phần thay đổi do hàm dưới dấu tích phân (số hạng đầu), và phần thay đổi do cận dịch chuyển (hai số hạng sau, giống hệt định lí cơ bản của giải tích).

:::example Đạo hàm tích phân có cận biến thiên
Tính $F'(y)$ với $F(y)=\displaystyle\int_y^{y^2}\frac{\sin(xy)}x\,dx$, $y>0$.

**Lời giải.** $f'_y=\cos(xy)$, nên số hạng đầu là $\int_y^{y^2}\cos(xy)\,dx=\frac{\sin\left(y^3\right)-\sin\left(y^2\right)}y$. Hai số hạng ở cận:
$$\frac{\sin\left(y^3\right)}{y^2}\cdot2y-\frac{\sin\left(y^2\right)}{y}\cdot1=\frac{2\sin\left(y^3\right)-\sin\left(y^2\right)}y.$$
Cộng lại:
$$F'(y)=\frac{3\sin\left(y^3\right)-2\sin\left(y^2\right)}y.$$
:::

## Tích phân suy rộng phụ thuộc tham số

Với tích phân trên khoảng vô hạn $I(y)=\int_a^{+\infty}f(x,y)\,dx$, ba tính chất trên vẫn đúng nếu tích phân **hội tụ đều**. Một tiêu chuẩn đủ hay dùng là tiêu chuẩn Weierstrass: nếu $\lvert f(x,y)\rvert\leq g(x)$ với mọi $y$ và $\int_a^{+\infty}g(x)\,dx$ hội tụ, thì $I(y)$ hội tụ đều.

:::example Biến đổi Fourier của hàm Gauss
Tính $I(a)=\displaystyle\int_0^{+\infty}e^{-x^2}\cos(ax)\,dx$, biết $\int_0^{+\infty}e^{-x^2}dx=\frac{\sqrt\pi}2$.

**Lời giải.** Vì $\lvert xe^{-x^2}\sin(ax)\rvert\leq xe^{-x^2}$ và tích phân của hàm này hội tụ, ta được đạo hàm qua dấu tích phân:
$$I'(a)=-\int_0^{+\infty}xe^{-x^2}\sin(ax)\,dx.$$
Tích phân từng phần với $u=\sin(ax)$, $dv=xe^{-x^2}dx$ cho $I'(a)=-\frac a2I(a)$. Giải phương trình vi phân này: $I(a)=I(0)e^{-a^2/4}=\frac{\sqrt\pi}2e^{-a^2/4}$.

Kết quả nói rằng biến đổi Fourier của một hàm Gauss lại là một hàm Gauss, một sự thật nền tảng trong xử lí tín hiệu.
:::

## Hàm Gamma và hàm Beta

:::definition Hàm Gamma và hàm Beta
Với $p,q>0$:
$$\Gamma(p)=\int_0^{+\infty}x^{p-1}e^{-x}\,dx,\qquad B(p,q)=\int_0^1x^{p-1}(1-x)^{q-1}\,dx.$$
:::

Các tính chất cần nhớ:

- $\Gamma(p+1)=p\,\Gamma(p)$, $\Gamma(1)=1$, nên $\Gamma(n+1)=n!$.
- $\Gamma\left(\frac12\right)=\sqrt\pi$, kéo theo $\Gamma\left(\frac32\right)=\frac{\sqrt\pi}2$, $\Gamma\left(\frac52\right)=\frac{3\sqrt\pi}4$.
- $B(p,q)=\dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$.
- $\displaystyle\int_0^{\pi/2}\sin^{2p-1}x\cos^{2q-1}x\,dx=\frac12B(p,q)$.
- $\displaystyle\int_0^{+\infty}\frac{t^{p-1}}{1+t}\,dt=B(p,1-p)=\frac{\pi}{\sin p\pi}$ với $0<p<1$.

:::example Tính nhanh bằng Gamma và Beta
Tính a) $\displaystyle\int_0^{+\infty}x^4e^{-x}dx$; b) $\displaystyle\int_0^{+\infty}x^2e^{-x^2}dx$; c) $\displaystyle\int_0^1x^2(1-x)^3dx$; d) $\displaystyle\int_0^{\pi/2}\sin^4x\cos^2x\,dx$.

**Lời giải.** a) $\Gamma(5)=4!=24$.

b) Đặt $t=x^2$: $x=t^{1/2}$, $dx=\frac12t^{-1/2}dt$, tích phân thành $\frac12\int_0^{+\infty}t^{1/2}e^{-t}dt=\frac12\Gamma\left(\frac32\right)=\frac{\sqrt\pi}4$.

c) $B(3;4)=\frac{2!\cdot3!}{6!}=\frac{12}{720}=\frac1{60}$.

d) $2p-1=4$, $2q-1=2$ cho $p=\frac52$, $q=\frac32$:
$$\frac12B\left(\frac52;\frac32\right)=\frac12\cdot\frac{\frac{3\sqrt\pi}4\cdot\frac{\sqrt\pi}2}{3!}=\frac\pi{32}.$$
:::

## Các dạng bài thường gặp trong đề thi

Câu tích phân phụ thuộc tham số thường chiếm $1$ đến $1{,}5$ điểm. Người ra đề hay chọn một tích phân "không tính được trực tiếp", nên dấu hiệu nhận ra là $\ln x$ ở mẫu, $\frac{\sin x}x$, hay $e^{-x^2}$ đi kèm một hàm khác.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Giới hạn | $\lim_{y\to y_0}\int_a^bf(x,y)\,dx$ | kiểm tra $f$ liên tục, chuyển giới hạn vào trong |
| Đạo hàm, cận cố định | "chứng minh khả vi", "tính $I'(y)$" | $I'=\int f'_y$ |
| Đạo hàm, cận biến thiên | cận chứa $y$ | quy tắc Leibniz, đủ ba số hạng |
| Tính tích phân nhờ tham số | $\frac{x^a-x^b}{\ln x}$, $\frac{\arctan(ax)}{x(1+x^2)}$ | đạo hàm theo tham số, rồi lấy nguyên hàm, tìm hằng số |
| Hàm Gamma | $\int_0^{+\infty}x^me^{-x^n}dx$ | đặt $t=x^n$ |
| Hàm Beta | $\int_0^1x^m(1-x)^ndx$, $\int_0^{\pi/2}\sin^m\cos^n$, $\int_0^{+\infty}\frac{dx}{1+x^n}$ | đưa về $B(p,q)$ rồi về Gamma |

:::example Tích phân có $\ln x$ ở mẫu (đề thi)
Tính $\displaystyle\int_0^1\frac{x^3-x}{\ln x}\,dx$.

**Lời giải.** Viết $\frac{x^3-x}{\ln x}=\frac{x^3-1}{\ln x}-\frac{x-1}{\ln x}$ và dùng kết quả $I(a)=\ln(a+1)$ ở trên:
$$\int_0^1\frac{x^3-x}{\ln x}\,dx=I(3)-I(1)=\ln4-\ln2=\ln2.$$
Trong bài thi, bạn cần trình bày lại bước tính $I'(a)$ và tìm hằng số, không chỉ trích dẫn kết quả.
:::

:::example Tích phân đưa về hàm Beta (đề thi)
Tính $\displaystyle\int_0^{+\infty}\frac{dx}{1+x^4}$.

**Lời giải.** Đặt $t=x^4$: $x=t^{1/4}$, $dx=\frac14t^{-3/4}dt$. Khi đó
$$\int_0^{+\infty}\frac{dx}{1+x^4}=\frac14\int_0^{+\infty}\frac{t^{-3/4}}{1+t}\,dt=\frac14B\left(\frac14;\frac34\right)=\frac14\cdot\frac{\pi}{\sin\frac\pi4}=\frac{\pi}{2\sqrt2}.$$
:::

## Thuật ngữ

:::terms
- tích phân phụ thuộc tham số | integral depending on a parameter
- đạo hàm qua dấu tích phân | differentiation under the integral sign
- quy tắc Leibniz | Leibniz integral rule
- hội tụ đều | uniform convergence
- tiêu chuẩn Weierstrass | Weierstrass M-test
- hàm Gamma | gamma function
- hàm Beta | beta function
- biến đổi Fourier | Fourier transform
:::

## Tóm tắt

- $f$ liên tục: được chuyển giới hạn và đổi thứ tự tích phân; thêm $f'_y$ liên tục: $I'(y)=\int_a^bf'_y\,dx$.
- Leibniz: $F'(y)=\int_{a(y)}^{b(y)}f'_y\,dx+f(b,y)b'-f(a,y)a'$.
- Mẹo tham số: đạo hàm theo tham số, tính tích phân mới, lấy nguyên hàm, tìm hằng số từ một giá trị dễ.
- $\Gamma(n+1)=n!$, $\Gamma\left(\frac12\right)=\sqrt\pi$, $B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$.
- $\int_0^{\pi/2}\sin^{2p-1}x\cos^{2q-1}x\,dx=\frac12B(p,q)$.

## Luyện tập

Khi đạo hàm qua dấu tích phân, bạn hãy nêu rõ vì sao được làm vậy (hàm liên tục, hoặc tích phân hội tụ đều). Bước lí luận này thường được chấm điểm riêng.

:::exercise
Tính $\displaystyle\lim_{y\to0}\int_0^2x^2\cos(xy)\,dx$.

::hint
**Kiến thức:** hàm liên tục thì chuyển được giới hạn vào trong.

**Gợi ý các bước:**
1. Cho $y=0$ dưới dấu tích phân.
2. Tính $\int_0^2x^2\,dx$.

::solution
$x^2\cos(xy)$ liên tục, nên giới hạn bằng $\int_0^2x^2\,dx=\frac83$.

**Đáp số.** $\frac83$.
:::

:::exercise
Cho $F(y)=\displaystyle\int_0^1e^{xy}\,dx$. Tính $F'(0)$ bằng hai cách: đạo hàm qua dấu tích phân, và tính $F(y)$ trực tiếp.

::hint
**Kiến thức:** $F'(y)=\int_0^1xe^{xy}dx$.

**Gợi ý các bước:**
1. Cách 1: thay $y=0$ được $\int_0^1x\,dx$.
2. Cách 2: $F(y)=\frac{e^y-1}y$, tính giới hạn của đạo hàm.

::solution
Cách 1: $F'(0)=\int_0^1x\,dx=\frac12$. Cách 2: $F(y)=\frac{e^y-1}y=1+\frac y2+\frac{y^2}6+\dots$, nên $F'(0)=\frac12$. Hai cách khớp nhau, và cách 1 nhanh hơn nhiều.

**Đáp số.** $\frac12$.
:::

:::exercise
Tính $F'(y)$ với $F(y)=\displaystyle\int_y^{2y}e^{-x^2}\,dx$.

::hint
**Kiến thức:** quy tắc Leibniz; ở đây $f$ không chứa $y$.

**Gợi ý các bước:**
1. Số hạng đầu bằng $0$.
2. Cận trên $2y$ có đạo hàm $2$, cận dưới $y$ có đạo hàm $1$.

::solution
$F'(y)=e^{-4y^2}\cdot2-e^{-y^2}\cdot1=2e^{-4y^2}-e^{-y^2}$.

**Đáp số.** $2e^{-4y^2}-e^{-y^2}$.
:::

:::exercise
Tính $\displaystyle\int_0^1\frac{x^4-1}{\ln x}\,dx$.

::hint
**Kiến thức:** $I(a)=\int_0^1\frac{x^a-1}{\ln x}dx=\ln(a+1)$.

**Gợi ý các bước:**
1. Trình bày lại $I'(a)=\frac1{a+1}$ và $I(0)=0$.
2. Thay $a=4$.

::solution
$I(4)=\ln5$.

**Đáp số.** $\ln5$.
:::

:::exercise
Tính a) $\displaystyle\int_0^{+\infty}x^5e^{-x}dx$; b) $\displaystyle\int_0^{+\infty}x^3e^{-2x}dx$.

::hint
**Kiến thức:** $\Gamma(n+1)=n!$; với $e^{-2x}$, đặt $t=2x$.

**Gợi ý các bước:**
1. a) $\Gamma(6)$.
2. b) $\int_0^{+\infty}\left(\frac t2\right)^3e^{-t}\frac{dt}2=\frac{\Gamma(4)}{2^4}$.

::solution
a) $5!=120$. b) $\frac6{16}=\frac38$.

**Đáp số.** a) $120$; b) $\frac38$.
:::

:::exercise
Tính $\Gamma\left(\frac52\right)$ và cho giá trị gần đúng đến hàng phần trăm.

::hint
**Kiến thức:** $\Gamma(p+1)=p\,\Gamma(p)$, $\Gamma\left(\frac12\right)=\sqrt\pi$.

**Gợi ý các bước:**
1. $\Gamma\left(\frac52\right)=\frac32\Gamma\left(\frac32\right)$.
2. $\Gamma\left(\frac32\right)=\frac12\sqrt\pi$.

::solution
$\Gamma\left(\frac52\right)=\frac32\cdot\frac12\sqrt\pi=\frac{3\sqrt\pi}4\approx1{,}33$.

**Đáp số.** $\frac{3\sqrt\pi}4\approx1{,}33$.
:::

:::exercise
Tính $\displaystyle\int_0^1x^3(1-x)^4\,dx$ bằng hàm Beta.

::hint
**Kiến thức:** $B(p,q)=\frac{(p-1)!(q-1)!}{(p+q-1)!}$ khi $p,q$ nguyên dương.

**Gợi ý các bước:**
1. $p=4$, $q=5$.
2. $\frac{3!\cdot4!}{8!}$.

::solution
$\frac{6\cdot24}{40320}=\frac1{280}$.

Khai triển $(1-x)^4$ rồi tích phân từng số hạng cũng ra kết quả này, nhưng mất nhiều thời gian hơn.

**Đáp số.** $\frac1{280}$.
:::

:::exercise
Tính $\displaystyle\int_0^{\pi/2}\sin^6x\,dx$ bằng hàm Beta.

::hint
**Kiến thức:** $2p-1=6$, $2q-1=0$.

**Gợi ý các bước:**
1. $p=\frac72$, $q=\frac12$.
2. $\Gamma\left(\frac72\right)=\frac{15\sqrt\pi}8$, $\Gamma(4)=6$.

::solution
$$\frac12B\left(\frac72;\frac12\right)=\frac12\cdot\frac{\frac{15\sqrt\pi}8\cdot\sqrt\pi}{6}=\frac{5\pi}{32}.$$

**Đáp số.** $\frac{5\pi}{32}$.
:::

:::exercise Vận dụng
Thời gian phục vụ một khách hàng tại một quầy (phút) là biến ngẫu nhiên có hàm mật độ $f(x)=xe^{-x}$ với $x>0$. Dùng hàm Gamma để tính kì vọng và độ lệch chuẩn của thời gian phục vụ.

::hint
**Kiến thức:** $E(X)=\int_0^{+\infty}xf(x)\,dx$, $E\left(X^2\right)=\int_0^{+\infty}x^2f(x)\,dx$.

**Gợi ý các bước:**
1. $E(X)=\Gamma(3)$, $E\left(X^2\right)=\Gamma(4)$.
2. $V(X)=E\left(X^2\right)-E(X)^2$.

::solution
$E(X)=\Gamma(3)=2$ phút, $E\left(X^2\right)=\Gamma(4)=6$, nên $V(X)=6-4=2$ và độ lệch chuẩn là $\sqrt2\approx1{,}41$ phút.

Phân phối này gọi là phân phối Gamma; nó mô tả tổng thời gian của hai bước phục vụ nối tiếp, mỗi bước có phân phối mũ.

**Đáp số.** Kì vọng $2$ phút; độ lệch chuẩn $\sqrt2$ phút.
:::

:::exercise Thử thách
Với $a\geq0$, tính $I(a)=\displaystyle\int_0^{+\infty}e^{-x}\frac{\sin(ax)}x\,dx$.

::hint
**Kiến thức:** đạo hàm qua dấu tích phân, được phép vì $\lvert e^{-x}\cos(ax)\rvert\leq e^{-x}$.

**Gợi ý các bước:**
1. $I'(a)=\int_0^{+\infty}e^{-x}\cos(ax)\,dx=\frac1{1+a^2}$.
2. $I(0)=0$.

::solution
$I'(a)=\frac1{1+a^2}$, nên $I(a)=\arctan a+C$; từ $I(0)=0$ được $C=0$. Vậy $I(a)=\arctan a$.

Khi $a=1$, ta được $\int_0^{+\infty}e^{-x}\frac{\sin x}x\,dx=\frac\pi4$, một kết quả khó có thể đoán ra bằng cách khác.

**Đáp số.** $I(a)=\arctan a$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với $n$ nguyên dương, $\Gamma(n+1)$ bằng
A. $(n+1)!$.
B. $n$.
C. $n!$.
D. $(n-1)!$.
::key C
Từ $\Gamma(p+1)=p\Gamma(p)$ và $\Gamma(1)=1$.

::mc TH
$\Gamma\left(\frac12\right)$ bằng
A. $\sqrt\pi$.
B. $\frac{\sqrt\pi}2$.
C. $\pi$.
D. $1$.
::key A
Đặt $x=t^2$ đưa về tích phân Gauss.

::mc TH
Với $F(y)=\displaystyle\int_0^ye^{x^2}dx$, đạo hàm $F'(y)$ bằng
A. $2ye^{y^2}$.
B. $e^{y^2}-1$.
C. $\int_0^y2xe^{x^2}dx$.
D. $e^{y^2}$.
::key D
Hàm dưới dấu tích phân không chứa $y$, chỉ còn số hạng ở cận trên.

::mc VD
$\displaystyle\int_0^1x(1-x)^2\,dx$ bằng
A. $\frac1{6}$.
B. $\frac1{12}$.
C. $\frac1{24}$.
D. $\frac1{4}$.
::key B
$B(2;3)=\frac{1!\cdot2!}{4!}=\frac1{12}$.

::tf NB TH TH VD
Cho $I(a)=\displaystyle\int_0^1x^a\,dx$ với $a>-1$. Xét tính đúng sai của các mệnh đề sau:
a) $I(a)=\frac1{a+1}$.
b) $I'(a)=\displaystyle\int_0^1x^a\ln x\,dx$.
c) $\displaystyle\int_0^1x\ln x\,dx=\frac14$.
d) $\displaystyle\int_0^1x^2\ln x\,dx=-\frac19$.
::key Đ Đ S Đ
a) Đúng. b) Đúng: $\frac{\partial}{\partial a}x^a=x^a\ln x$. c) Sai: $I'(1)=-\frac1{(1+1)^2}=-\frac14$. d) Đúng: $I'(2)=-\frac19$.

::sa TH
Tính $\Gamma(4)$.
::key 6
$\Gamma(4)=3!=6$.

::sa VD
Tính $\displaystyle\int_0^{+\infty}x^3e^{-x/2}dx$.
::key 96
Đặt $t=\frac x2$: $2^4\Gamma(4)=16\cdot6=96$.
:::
