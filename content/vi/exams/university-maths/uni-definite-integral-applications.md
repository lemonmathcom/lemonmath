---
title: Tích phân xác định và ứng dụng
description: Tích phân như giới hạn của tổng Riemann, đạo hàm tích phân có cận biến thiên, rồi diện tích, độ dài cung, thể tích và diện tích mặt tròn xoay.
minutes: 55
---

:::goals
- Hiểu tích phân xác định là giới hạn của tổng Riemann, và nhận ra một giới hạn tổng có dạng tích phân.
- Đạo hàm được một tích phân có cận là hàm số, dùng nó trong các bài giới hạn.
- Tính diện tích hình phẳng, kể cả trong toạ độ cực, và độ dài cung đường cong.
- Tính thể tích và diện tích mặt của vật tròn xoay, chọn giữa cách cắt lát và cách vỏ trụ.
:::

Lớp 12 giới thiệu tích phân qua nguyên hàm: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$. Đó là một cách tính, nhưng chưa phải là định nghĩa. Ý tưởng gốc của tích phân là chia nhỏ rồi cộng lại: muốn tính diện tích dưới một đường cong, ta cắt nó thành rất nhiều dải hẹp, coi mỗi dải gần như một hình chữ nhật, rồi cộng diện tích các hình chữ nhật ấy.

Ý tưởng "chia nhỏ, xấp xỉ, cộng lại, chuyển qua giới hạn" mạnh hơn bạn nghĩ. Thay "dải hình chữ nhật" bằng "đoạn thẳng nhỏ" ta được độ dài một đường cong; thay bằng "lát đĩa mỏng" ta được thể tích một chiếc bình. Bài này đi từ định nghĩa đến các ứng dụng ấy, và bạn sẽ thấy mọi công thức đều suy ra từ một lối nghĩ duy nhất.

:::note Bài này trong đề cương
Ứng với mục tích phân xác định và ứng dụng hình học trong chương tích phân của học phần Giải tích I; ở MIT thuộc 18.01.
:::

## Tổng Riemann và định nghĩa tích phân

:::definition Tích phân xác định
Chia đoạn $[a; b]$ bởi các điểm $a=x_0<x_1<\dots<x_n=b$, đặt $\Delta x_i=x_i-x_{i-1}$ và chọn điểm $\xi_i\in[x_{i-1}; x_i]$. Tổng
$$S_n=\sum_{i=1}^nf(\xi_i)\,\Delta x_i$$
gọi là **tổng Riemann**. Nếu $S_n$ có giới hạn hữu hạn $I$ khi độ dài lớn nhất của các đoạn con tiến tới $0$, không phụ thuộc cách chia và cách chọn $\xi_i$, thì $f$ **khả tích** trên $[a; b]$ và $\displaystyle\int_a^bf(x)\,dx=I$.
:::

Mọi hàm liên tục trên $[a; b]$ đều khả tích, và hàm bị chặn chỉ có hữu hạn điểm gián đoạn cũng vậy. Khi chia đều $[0; 1]$ thành $n$ phần và chọn $\xi_i=\dfrac in$, ta có công thức rất hay dùng:
$$\lim_{n\to\infty}\frac1n\sum_{i=1}^nf\left(\frac in\right)=\int_0^1f(x)\,dx.$$
Công thức này biến một giới hạn tổng khó thành một tích phân dễ.

## Định lí cơ bản và tích phân cận biến thiên

:::theorem Định lí cơ bản của giải tích
Cho $f$ liên tục trên $[a; b]$.
- Hàm $\Phi(x)=\displaystyle\int_a^xf(t)\,dt$ khả vi và $\Phi'(x)=f(x)$.
- Nếu $F$ là một nguyên hàm của $f$ thì $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$ (công thức Newton–Leibniz).
:::

Phần đầu nói rằng đạo hàm và tích phân là hai phép toán ngược nhau. Kết hợp với đạo hàm hàm hợp, khi cận là các hàm số ta có
$$\frac{d}{dx}\int_{v(x)}^{u(x)}f(t)\,dt=f\left(u(x)\right)u'(x)-f\left(v(x)\right)v'(x).$$

:::example Giới hạn chứa tích phân
Tính $\displaystyle\lim_{x\to0}\frac{\int_0^x\sin(t^2)\,dt}{x^3}$.

**Lời giải.** Khi $x\to0$, tử $\displaystyle\int_0^x\sin(t^2)\,dt\to0$ và mẫu $x^3\to0$; đây là dạng $\frac00$. Theo định lí cơ bản, đạo hàm của tử là $\sin(x^2)$. Áp dụng quy tắc L'Hôpital:
$$\lim_{x\to0}\frac{\int_0^x\sin(t^2)\,dt}{x^3}=\lim_{x\to0}\frac{\sin(x^2)}{3x^2}=\frac13,$$
vì $\sin(x^2)\sim x^2$ khi $x\to0$.

Vậy giới hạn bằng $\dfrac13$. Hàm $\sin(t^2)$ không có nguyên hàm sơ cấp, nhưng ta vẫn tính được giới hạn mà không cần tìm nó.
:::

## Diện tích, độ dài cung và toạ độ cực

Diện tích hình phẳng giới hạn bởi $y=f(x)$, $y=g(x)$, $x=a$, $x=b$ là $S=\displaystyle\int_a^b|f(x)-g(x)|\,dx$. Với các ứng dụng còn lại, ta xét một mẩu nhỏ ứng với $dx$ và cộng lại.

| Đại lượng | Mẩu nhỏ | Công thức |
|---|---|---|
| Độ dài cung $y=f(x)$ | $ds=\sqrt{dx^2+dy^2}$ | $L=\displaystyle\int_a^b\sqrt{1+f'(x)^2}\,dx$ |
| Diện tích trong toạ độ cực $r=r(\varphi)$ | hình quạt $\dfrac12r^2\,d\varphi$ | $S=\dfrac12\displaystyle\int_\alpha^\beta r(\varphi)^2\,d\varphi$ |
| Thể tích quay quanh $Ox$ | đĩa $\pi f(x)^2\,dx$ | $V=\pi\displaystyle\int_a^bf(x)^2\,dx$ |
| Thể tích quay quanh $Oy$ ($0\leq a<b$) | vỏ trụ $2\pi xf(x)\,dx$ | $V=2\pi\displaystyle\int_a^bx\,f(x)\,dx$ |
| Diện tích mặt quay quanh $Ox$ | dải $2\pi f(x)\,ds$ | $S=2\pi\displaystyle\int_a^bf(x)\sqrt{1+f'(x)^2}\,dx$ |

Trong toạ độ cực, một điểm được xác định bằng khoảng cách $r$ tới gốc và góc $\varphi$ so với tia $Ox$, với $x=r\cos\varphi$, $y=r\sin\varphi$. Nhiều đường cong đẹp, như hình trái tim hay hoa hồng nhiều cánh, có phương trình cực rất gọn.

:::example Độ dài cung và hình trái tim
Tính độ dài cung $y=x^{\frac32}$ với $0\leq x\leq4$, và diện tích hình giới hạn bởi đường trái tim $r=1+\cos\varphi$.

**Lời giải.** Với $y=x^{\frac32}$, ta có $y'=\dfrac32x^{\frac12}$, nên $1+y'^2=1+\dfrac94x$. Đặt $u=1+\dfrac94x$, $du=\dfrac94dx$:
$$L=\int_0^4\sqrt{1+\frac94x}\,dx=\frac49\cdot\frac23\left[u^{\frac32}\right]_1^{10}=\frac{8}{27}\left(10\sqrt{10}-1\right)\approx9{,}07.$$

Với đường trái tim, $\varphi$ chạy hết một vòng từ $0$ đến $2\pi$:
$$S=\frac12\int_0^{2\pi}(1+\cos\varphi)^2\,d\varphi=\frac12\int_0^{2\pi}\left(1+2\cos\varphi+\frac{1+\cos2\varphi}{2}\right)d\varphi=\frac12\cdot\frac32\cdot2\pi=\frac{3\pi}{2}.$$

Vậy cung dài khoảng $9{,}07$ và hình trái tim có diện tích $\dfrac{3\pi}{2}$. Để ý tích phân của $\cos\varphi$ và $\cos2\varphi$ trên một vòng đều bằng $0$.
:::

## Thể tích và diện tích mặt tròn xoay

:::example Thể tích và diện tích mặt cầu
Chứng minh mặt cầu bán kính $R$ có thể tích $\dfrac43\pi R^3$ và diện tích $4\pi R^2$.

**Lời giải.** Mặt cầu sinh ra khi quay nửa đường tròn $y=\sqrt{R^2-x^2}$, $-R\leq x\leq R$, quanh trục $Ox$. Thể tích là
$$V=\pi\int_{-R}^R\left(R^2-x^2\right)dx=\pi\left[R^2x-\frac{x^3}{3}\right]_{-R}^{R}=\pi\left(2R^3-\frac{2R^3}{3}\right)=\frac43\pi R^3.$$

Với diện tích, $y'=\dfrac{-x}{\sqrt{R^2-x^2}}$, nên $y\sqrt{1+y'^2}=\sqrt{R^2-x^2}\cdot\dfrac{R}{\sqrt{R^2-x^2}}=R$. Do đó
$$S=2\pi\int_{-R}^RR\,dx=4\pi R^2.$$

Vậy ta có hai công thức quen thuộc từ phổ thông. Điều thú vị là trên mặt cầu, mọi dải có cùng bề rộng theo trục $Ox$ đều có cùng diện tích, vì biểu thức dưới dấu tích phân là hằng số $R$.
:::

:::example Bồn nước hình cầu
Một bồn nước có dạng hình cầu với bán kính trong $1$ m. Khi mực nước cao $0{,}5$ m tính từ đáy bồn, trong bồn có bao nhiêu lít nước? Làm tròn đến hàng đơn vị.

**Lời giải.** Đặt trục $Ox$ thẳng đứng qua tâm, đáy bồn ở $x=-R$. Phần nước là chỏm cầu cao $h$, sinh ra khi quay $y=\sqrt{R^2-x^2}$ với $-R\leq x\leq-R+h$ quanh $Ox$:
$$V=\pi\int_{-R}^{-R+h}\left(R^2-x^2\right)dx=\pi h^2\left(R-\frac h3\right).$$
(Bạn có thể kiểm tra đẳng thức cuối bằng cách khai triển hai vế.) Với $R=1$ và $h=0{,}5$:
$$V=\pi\cdot0{,}25\cdot\left(1-\frac16\right)=\frac{5\pi}{24}\approx0{,}6545\ \text{m}^3.$$

Vậy bồn có khoảng $654$ lít nước. Mực nước bằng một phần tư đường kính mà nước chưa tới một phần sáu bồn, vì thể tích toàn bồn là $\dfrac43\pi\approx4{,}19$ m$^3$, tức khoảng $4189$ lít.
:::

:::warning Những chỗ hay nhầm
- **Quên giá trị tuyệt đối khi tính diện tích.** Nếu hai đường cắt nhau trong khoảng, phải chia khoảng tại giao điểm.
- **Dùng $\pi\int(f-g)^2$ cho miền giữa hai đường.** Đúng ra là $\pi\int\left(f^2-g^2\right)dx$ khi $f\geq g\geq0$: thể tích hình vành khăn, không phải bình phương của hiệu.
- **Quên $\dfrac12$ trong công thức diện tích toạ độ cực**, hoặc chọn sai khoảng của $\varphi$ khiến đường cong bị tính hai lần.
- **Đạo hàm tích phân cận biến thiên mà quên nhân $u'(x)$.**
:::

## Các dạng bài thường gặp trong đề thi

Tích phân xác định là phần chiếm nhiều điểm nhất trong đề Giải tích 1, vì nó vừa có câu tính toán, vừa có câu ứng dụng hình học. Bảng dưới gom các dạng thường gặp và mẹo nhận ra chúng.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Giới hạn của một tổng | $\frac1n\sum f\left(\frac kn\right)$ | nhận ra tổng Riemann của $\int_0^1f(x)\,dx$ |
| Đạo hàm của tích phân | cận là hàm của $x$, hoặc $x$ nằm trong hàm dưới dấu tích phân | Newton–Leibniz cho cận biến thiên; đưa $x$ ra ngoài tích phân trước |
| Hàm chẵn, lẻ trên đoạn đối xứng | $\int_{-a}^a$ | hàm lẻ cho $0$, hàm chẵn cho $2\int_0^a$ |
| Diện tích | "giới hạn bởi các đường" | tìm giao điểm, xác định hàm nào trên, tích phân hiệu |
| Thể tích tròn xoay | quay quanh $Ox$ hoặc $Oy$ | quanh $Ox$: $\pi\int f^2$; quanh $Oy$: vỏ trụ $2\pi\int x|f|$ |
| Đánh giá tích phân | "chứng minh $a\le\int\le b$" | chặn hàm dưới dấu tích phân trên đoạn rồi tích phân hai vế |

:::example Thể tích quay quanh trục tung bằng vỏ trụ (đề thi)
Tính thể tích vật thể sinh ra khi quay miền giới hạn bởi $y=2x-x^2$ và $y=0$ quanh trục $Oy$.

**Lời giải.** Parabol cắt trục hoành tại $x=0$ và $x=2$. Nếu tính theo $y$, ta phải giải $x$ theo $y$ và được hai nhánh, khá rắc rối. Phương pháp vỏ trụ tránh được điều đó: mỗi dải hẹp tại hoành độ $x$, rộng $dx$, khi quay tạo thành một vỏ trụ bán kính $x$, cao $2x-x^2$, có thể tích xấp xỉ $2\pi x(2x-x^2)\,dx$. Do đó
$$V=2\pi\int_0^2x(2x-x^2)\,dx=2\pi\left[\frac{2x^3}3-\frac{x^4}4\right]_0^2=2\pi\left(\frac{16}3-4\right)=\frac{8\pi}3.$$

Vậy thể tích bằng $\dfrac{8\pi}3$. Hình dưới tô miền được quay; trục quay là trục tung.
:::

:::graph Miền dưới parabol $y=2x-x^2$, quay quanh trục tung
alt: Miền tô màu nằm giữa parabol y bằng 2x trừ x bình phương và trục hoành, từ x bằng 0 đến x bằng 2, đỉnh parabol tại điểm (1; 1)
x: -2.5..2.5
y: -0.5..1.5
plot: 2*x-x^2 ; 0..2
fill: 2*x-x^2 ; 0 ; 0..2
point: (1, 1)
:::

:::example Hàm lẻ và một nửa hình tròn (đề thi)
Tính $\displaystyle\int_{-1}^1\left(x^3\cos x+\sqrt{1-x^2}\right)dx$.

**Lời giải.** Tách thành hai tích phân. Hàm $x^3\cos x$ là hàm lẻ (đổi $x$ thành $-x$ thì đổi dấu), nên tích phân của nó trên đoạn đối xứng $[-1;1]$ bằng $0$. Không cần tìm nguyên hàm, vốn phải từng phần ba lần.

Đồ thị $y=\sqrt{1-x^2}$ là nửa trên của đường tròn đơn vị, nên $\displaystyle\int_{-1}^1\sqrt{1-x^2}\,dx$ bằng diện tích nửa hình tròn bán kính $1$, tức $\dfrac\pi2$.

Vậy tích phân bằng $0+\dfrac\pi2=\dfrac\pi2$. Hai mẹo "nhìn tính chất trước khi tính" này thường giúp tiết kiệm nhiều phút trong phòng thi.
:::

## Thuật ngữ

:::terms
- tổng Riemann | Riemann sum
- khả tích | integrable
- định lí cơ bản của giải tích | fundamental theorem of calculus
- tích phân cận biến thiên | integral with a variable limit
- độ dài cung | arc length
- toạ độ cực | polar coordinates
- vật thể tròn xoay | solid of revolution
- phương pháp vỏ trụ | shell method
:::

## Tóm tắt

- $\int_a^bf=\lim\sum f(\xi_i)\Delta x_i$; với chia đều $[0;1]$: $\lim\frac1n\sum f\left(\frac in\right)=\int_0^1f$.
- $\frac{d}{dx}\int_a^{u(x)}f(t)\,dt=f(u(x))\,u'(x)$.
- Độ dài cung $\int\sqrt{1+f'^2}$; diện tích cực $\frac12\int r^2d\varphi$.
- Quay quanh $Ox$: $V=\pi\int f^2$, $S=2\pi\int f\sqrt{1+f'^2}$; quanh $Oy$: $V=2\pi\int xf$.

## Luyện tập

Với bài hình học, bạn hãy vẽ phác miền và một "mẩu nhỏ" điển hình trước khi viết tích phân. Hình vẽ ấy cho biết cận và biểu thức dưới dấu tích phân.

:::exercise
Dùng định nghĩa với cách chia đều và $\xi_i=\dfrac in$, tính $\displaystyle\int_0^1x^2\,dx$. Cho biết $1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}{6}$.

::hint
**Kiến thức:** tổng Riemann với $\Delta x=\dfrac1n$.

**Gợi ý các bước:**
1. Viết $S_n=\dfrac1n\displaystyle\sum_{i=1}^n\dfrac{i^2}{n^2}$.
2. Dùng công thức tổng bình phương rồi cho $n\to\infty$.

::solution
Với chia đều, $\Delta x=\dfrac1n$ và $f(\xi_i)=\dfrac{i^2}{n^2}$. Ta có
$$S_n=\sum_{i=1}^n\frac{i^2}{n^2}\cdot\frac1n=\frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}=\frac{(n+1)(2n+1)}{6n^2}.$$
Khi $n\to\infty$, $S_n\to\dfrac{2}{6}=\dfrac13$.

Vậy $\displaystyle\int_0^1x^2\,dx=\dfrac13$, khớp với $\left[\dfrac{x^3}{3}\right]_0^1$.

**Đáp số.** $\dfrac13$.
:::

:::exercise
Tính $\displaystyle\lim_{n\to\infty}\left(\frac{1}{n+1}+\frac{1}{n+2}+\dots+\frac{1}{2n}\right)$.

::hint
**Kiến thức:** $\displaystyle\lim\frac1n\sum f\left(\frac in\right)=\int_0^1f$.

**Gợi ý các bước:**
1. Viết $\dfrac{1}{n+i}=\dfrac1n\cdot\dfrac{1}{1+\frac in}$.
2. Nhận ra $f(x)=\dfrac{1}{1+x}$.

::solution
Ta có $\dfrac{1}{n+i}=\dfrac1n\cdot\dfrac{1}{1+\frac in}$, nên tổng bằng $\dfrac1n\displaystyle\sum_{i=1}^n\dfrac{1}{1+\frac in}$, là tổng Riemann của $f(x)=\dfrac{1}{1+x}$ trên $[0; 1]$. Do đó
$$\lim_{n\to\infty}\sum_{i=1}^n\frac{1}{n+i}=\int_0^1\frac{dx}{1+x}=\ln2.$$

**Đáp số.** $\ln2$.
:::

:::exercise
Tính đạo hàm của $F(x)=\displaystyle\int_x^{x^2}e^{t^2}\,dt$.

::hint
**Kiến thức:** đạo hàm tích phân có hai cận biến thiên.

**Gợi ý các bước:**
1. Cận trên $u=x^2$, cận dưới $v=x$.
2. $F'(x)=f(u)u'-f(v)v'$.

::solution
Với $f(t)=e^{t^2}$, $u(x)=x^2$ và $v(x)=x$, ta có
$$F'(x)=e^{(x^2)^2}\cdot2x-e^{x^2}\cdot1=2xe^{x^4}-e^{x^2}.$$

**Đáp số.** $F'(x)=2xe^{x^4}-e^{x^2}$.
:::

:::exercise
Tính diện tích hình phẳng giới hạn bởi hai parabol $y=x^2$ và $y=2-x^2$.

::hint
**Kiến thức:** $S=\int_a^b|f-g|\,dx$, với $a$, $b$ là hoành độ giao điểm.

**Gợi ý các bước:**
1. Giải $x^2=2-x^2$.
2. Trên khoảng giữa, $2-x^2\geq x^2$.

::solution
Hai đường cắt nhau khi $x^2=2-x^2$, tức là $x=\pm1$. Trên $[-1; 1]$, ta có $2-x^2\geq x^2$. Do đó
$$S=\int_{-1}^1\left(2-2x^2\right)dx=\left[2x-\frac{2x^3}{3}\right]_{-1}^1=2\left(2-\frac23\right)=\frac83.$$

**Đáp số.** $\dfrac83$.
:::

:::exercise
Cho miền $D$ giới hạn bởi $y=\sin x$, $y=0$, $0\leq x\leq\pi$. Tính thể tích vật thể sinh ra khi quay $D$ quanh trục $Ox$, và khi quay quanh trục $Oy$.

::hint
**Kiến thức:** cách đĩa cho trục $Ox$, cách vỏ trụ cho trục $Oy$.

**Gợi ý các bước:**
1. $V_x=\pi\displaystyle\int_0^\pi\sin^2x\,dx$.
2. $V_y=2\pi\displaystyle\int_0^\pi x\sin x\,dx$, tính bằng từng phần.

::solution
Quay quanh $Ox$:
$$V_x=\pi\int_0^\pi\sin^2x\,dx=\pi\int_0^\pi\frac{1-\cos2x}{2}\,dx=\pi\cdot\frac\pi2=\frac{\pi^2}{2}.$$

Quay quanh $Oy$, dùng vỏ trụ. Từng phần với $u=x$, $dv=\sin x\,dx$:
$$\int_0^\pi x\sin x\,dx=\left[-x\cos x\right]_0^\pi+\int_0^\pi\cos x\,dx=\pi+0=\pi.$$
Do đó $V_y=2\pi\cdot\pi=2\pi^2$.

**Đáp số.** $V_x=\dfrac{\pi^2}{2}$; $V_y=2\pi^2$.
:::

:::exercise
Tính độ dài cung $y=\ln(\cos x)$ với $0\leq x\leq\dfrac\pi4$.

::hint
**Kiến thức:** $1+\tan^2x=\dfrac{1}{\cos^2x}$; $\displaystyle\int\frac{dx}{\cos x}=\ln\left|\frac{1}{\cos x}+\tan x\right|+C$.

**Gợi ý các bước:**
1. $y'=-\tan x$.
2. $\sqrt{1+y'^2}=\dfrac{1}{\cos x}$ trên đoạn đang xét.

::solution
Ta có $y'=\dfrac{-\sin x}{\cos x}=-\tan x$, nên $\sqrt{1+y'^2}=\sqrt{1+\tan^2x}=\dfrac{1}{\cos x}$ (vì $\cos x>0$ trên đoạn này). Do đó
$$L=\int_0^{\frac\pi4}\frac{dx}{\cos x}=\left[\ln\left(\frac{1}{\cos x}+\tan x\right)\right]_0^{\frac\pi4}=\ln\left(\sqrt2+1\right)\approx0{,}881.$$

**Đáp số.** $\ln\left(\sqrt2+1\right)\approx0{,}881$.
:::

:::exercise
Tính $\displaystyle\lim_{n\to\infty}\frac1n\left(\sin\frac\pi n+\sin\frac{2\pi}n+\dots+\sin\frac{n\pi}n\right)$.

::hint
**Kiến thức:** $\displaystyle\lim_{n\to\infty}\frac1n\sum_{k=1}^nf\left(\frac kn\right)=\int_0^1f(x)\,dx$.

**Các bước:**
1. Nhận ra $f(x)=\sin\pi x$.
2. Tính tích phân trên $[0;1]$.

::solution
Tổng đã cho là tổng Riemann của $f(x)=\sin\pi x$ trên $[0;1]$ với cách chia đều thành $n$ đoạn và điểm mút phải. Do đó giới hạn bằng
$$\int_0^1\sin\pi x\,dx=\left[-\frac{\cos\pi x}{\pi}\right]_0^1=\frac{1-(-1)}{\pi}=\frac2\pi.$$
Đây cũng chính là giá trị trung bình của hàm $\sin$ trên một nửa chu kì.

**Đáp số.** $\dfrac2\pi$.
:::

:::exercise
Cho $F(x)=\displaystyle\int_0^x(x-t)e^t\,dt$. Tính $F'(x)$.

::hint
**Kiến thức:** biến $x$ nằm trong hàm dưới dấu tích phân, nên phải đưa nó ra ngoài trước khi dùng công thức đạo hàm cận biến thiên.

**Các bước:**
1. Viết $F(x)=x\displaystyle\int_0^xe^t\,dt-\int_0^xte^t\,dt$.
2. Đạo hàm từng phần, dùng quy tắc đạo hàm của tích.

::solution
Ta có $F(x)=x\displaystyle\int_0^xe^t\,dt-\int_0^xte^t\,dt$. Đạo hàm:
$$F'(x)=\int_0^xe^t\,dt+x\cdot e^x-xe^x=e^x-1.$$
Lỗi hay gặp là thay thẳng $t=x$ vào $(x-t)e^t$ và được $F'(x)=0$; cách làm đó sai vì công thức $\left(\int_0^xf(t)\,dt\right)'=f(x)$ chỉ đúng khi $f$ không chứa $x$.

**Đáp số.** $F'(x)=e^x-1$.
:::

:::exercise Vận dụng
Vào một ngày hè, nhiệt độ ngoài trời từ $6$ giờ đến $18$ giờ được mô hình hoá bởi $T(t)=20+6\sin\dfrac{\pi(t-6)}{12}$ ($^\circ$C), với $t$ là giờ trong ngày. Tính nhiệt độ trung bình trong khoảng thời gian ấy, làm tròn đến hàng phần mười.

::hint
**Kiến thức:** giá trị trung bình $\dfrac{1}{b-a}\displaystyle\int_a^bT(t)\,dt$.

**Gợi ý các bước:**
1. Đặt $s=t-6$, $s\in[0; 12]$.
2. Tính $\displaystyle\int_0^{12}\sin\frac{\pi s}{12}\,ds=\frac{24}{\pi}$.

::solution
Nhiệt độ trung bình là $\overline{T}=\dfrac{1}{12}\displaystyle\int_6^{18}T(t)\,dt$. Đặt $s=t-6$:
$$\overline{T}=\frac{1}{12}\int_0^{12}\left(20+6\sin\frac{\pi s}{12}\right)ds=20+\frac{6}{12}\left[-\frac{12}{\pi}\cos\frac{\pi s}{12}\right]_0^{12}=20+\frac12\cdot\frac{24}{\pi}=20+\frac{12}{\pi}.$$
Do đó $\overline{T}\approx23{,}8^\circ$C.

Vậy nhiệt độ trung bình khoảng $23{,}8^\circ$C, cao hơn trung bình cộng của nhiệt độ thấp nhất $20^\circ$C và cao nhất $26^\circ$C, vì đường cong nằm lâu ở vùng gần đỉnh.

**Đáp số.** Khoảng $23{,}8^\circ$C.
:::

:::exercise Thử thách
Chứng minh $\dfrac\pi6\leq\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2-x^3}}\leq\dfrac{\pi}{4\sqrt2}$.

::hint
**Kiến thức:** nếu $f\leq g$ trên $[a; b]$ thì $\int_a^bf\leq\int_a^bg$.

**Gợi ý các bước:**
1. Trên $[0; 1]$, $0\leq x^3\leq x^2$, nên $4-2x^2\leq4-x^2-x^3\leq4-x^2$.
2. Tính $\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2}}$ và $\displaystyle\int_0^1\frac{dx}{\sqrt{4-2x^2}}$.

::solution
Với $0\leq x\leq1$, ta có $0\leq x^3\leq x^2$, nên $4-2x^2\leq4-x^2-x^3\leq4-x^2$, và cả ba đều dương. Lấy nghịch đảo của căn, bất đẳng thức đổi chiều:
$$\frac{1}{\sqrt{4-x^2}}\leq\frac{1}{\sqrt{4-x^2-x^3}}\leq\frac{1}{\sqrt{4-2x^2}}.$$

Tích phân hai đầu: $\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2}}=\left[\arcsin\frac x2\right]_0^1=\frac\pi6$, và
$$\int_0^1\frac{dx}{\sqrt{4-2x^2}}=\frac{1}{\sqrt2}\int_0^1\frac{dx}{\sqrt{2-x^2}}=\frac{1}{\sqrt2}\arcsin\frac{1}{\sqrt2}=\frac{\pi}{4\sqrt2}.$$

Vậy $\dfrac\pi6\leq\displaystyle\int_0^1\frac{dx}{\sqrt{4-x^2-x^3}}\leq\dfrac{\pi}{4\sqrt2}$, tức là tích phân nằm giữa $0{,}524$ và $0{,}556$ dù ta không tính được nó bằng nguyên hàm.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Nếu $F$ là một nguyên hàm của hàm liên tục $f$ trên $[a; b]$ thì $\displaystyle\int_a^bf(x)\,dx$ bằng
A. $F(a)-F(b)$.
B. $F'(b)-F'(a)$.
C. $F(b)+F(a)$.
D. $F(b)-F(a)$.
::key D
Công thức Newton–Leibniz.

::mc TH
Đạo hàm của $\Phi(x)=\displaystyle\int_0^x\cos(t^2)\,dt$ là
A. $\cos(x^2)$.
B. $2x\cos(x^2)$.
C. $-\sin(x^2)$.
D. $\sin(x^2)$.
::key A
Định lí cơ bản: $\Phi'(x)=f(x)=\cos(x^2)$. Phương án B nhân thừa $2x$ dù cận trên chỉ là $x$.

::mc TH
Diện tích hình phẳng giới hạn bởi $y=x^2$ và $y=x$ bằng
A. $\dfrac12$.
B. $\dfrac13$.
C. $\dfrac16$.
D. $1$.
::key C
$\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.

::mc VD
Thể tích vật thể khi quay miền dưới đồ thị $y=\sqrt x$, $0\leq x\leq4$, quanh trục $Ox$ là
A. $16\pi$.
B. $8\pi$.
C. $4\pi$.
D. $\dfrac{16\pi}{3}$.
::key B
$\pi\int_0^4x\,dx=\pi\cdot8=8\pi$.

::tf NB TH TH VD
Xét đoạn thẳng $y=x$ với $0\leq x\leq2$. Xét tính đúng sai của các mệnh đề sau:
a) $\displaystyle\int_0^2x\,dx=4$.
b) Giá trị trung bình của $y=x$ trên $[0; 2]$ bằng $1$.
c) Độ dài đoạn thẳng ấy bằng $\displaystyle\int_0^2\sqrt2\,dx=2\sqrt2$.
d) Quay miền dưới đoạn thẳng quanh $Ox$ được hình nón có thể tích $\dfrac{8\pi}{3}$.
::key S Đ Đ Đ
a) Sai: bằng $2$. b) Đúng: $\frac12\cdot2=1$. c) Đúng. d) Đúng: $\pi\int_0^2x^2dx=\frac{8\pi}{3}$, khớp với $\frac13\pi r^2h$.

::sa TH
Tính $\displaystyle\int_0^{\frac\pi2}\sin x\cos x\,dx$.
::key 0,5
Đặt $u=\sin x$: $\int_0^1u\,du=\frac12$.

::sa VD
Một chiếc bát hình nửa cầu có bán kính trong $10$ cm, đựng nước sâu $4$ cm. Dùng công thức chỏm cầu $V=\pi h^2\left(R-\dfrac h3\right)$, tính thể tích nước theo cm$^3$, làm tròn đến hàng đơn vị.
::key 436
$V=\pi\cdot16\cdot\left(10-\frac43\right)=\frac{416\pi}{3}\approx435{,}6$, làm tròn được $436$ cm$^3$.
:::
