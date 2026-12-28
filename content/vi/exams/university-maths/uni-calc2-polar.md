---
title: Đổi biến trong tích phân kép và toạ độ cực
description: Công thức đổi biến và định thức Jacobi, toạ độ cực và toạ độ cực mở rộng, ứng dụng tính diện tích, thể tích, khối lượng và tích phân Gauss.
minutes: 55
---

:::goals
- Viết công thức đổi biến trong tích phân kép và tính định thức Jacobi.
- Chuyển tích phân kép trên hình tròn, hình vành khăn, hình quạt sang toạ độ cực và đặt đúng cận.
- Dùng toạ độ cực mở rộng cho miền elip và phép đổi biến tuyến tính cho miền hình bình hành.
- Áp dụng vào diện tích, thể tích, khối lượng và tích phân Gauss.
:::

Hãy thử tính $\iint(x^2+y^2)\,dx\,dy$ trên hình tròn $x^2+y^2\leq4$ bằng toạ độ Descartes: cận trong là $\pm\sqrt{4-x^2}$, và phép tính nhanh chóng trở nên rối rắm. Thế nhưng nếu đo mỗi điểm bằng khoảng cách $r$ đến tâm và góc $\varphi$, hình tròn trở thành một "hình chữ nhật" $0\leq r\leq2$, $0\leq\varphi\leq2\pi$, và tích phân chỉ còn vài dòng.

Đó là tinh thần của phép đổi biến: chọn hệ toạ độ hợp với hình dạng của miền. Cái giá phải trả là một thừa số điều chỉnh, gọi là định thức Jacobi, đo xem phép đổi biến làm diện tích co giãn bao nhiêu. Riêng với toạ độ cực, thừa số ấy là $r$, và quên nó là lỗi phổ biến nhất của cả chương.

:::note Bài này trong đề cương
Ứng với mục đổi biến số trong tích phân kép của chương 2 (tích phân bội) học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.02.
:::

## Công thức đổi biến

:::theorem Đổi biến trong tích phân kép
Giả sử phép đặt $x=x(u,v)$, $y=y(u,v)$ biến miền $D'$ của mặt phẳng $(u,v)$ một đối một lên miền $D$, các hàm có đạo hàm riêng liên tục và
$$J=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}x'_u&x'_v\\y'_u&y'_v\end{vmatrix}\neq0.$$
Khi đó
$$\iint_Df(x,y)\,dx\,dy=\iint_{D'}f\big(x(u,v),y(u,v)\big)\,\lvert J\rvert\,du\,dv.$$
:::

Ý nghĩa của $\lvert J\rvert$: một hình chữ nhật nhỏ $du\times dv$ được biến thành một hình bình hành nhỏ có diện tích xấp xỉ $\lvert J\rvert\,du\,dv$. Khi phép đặt cho theo chiều ngược, $u=u(x,y)$, $v=v(x,y)$, ta dùng tính chất $\frac{\partial(x,y)}{\partial(u,v)}=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$ để khỏi phải giải ngược.

## Toạ độ cực

Đặt $x=r\cos\varphi$, $y=r\sin\varphi$ với $r\geq0$. Khi đó $J=\begin{vmatrix}\cos\varphi&-r\sin\varphi\\\sin\varphi&r\cos\varphi\end{vmatrix}=r$, nên
$$\iint_Df(x,y)\,dx\,dy=\iint_{D'}f(r\cos\varphi,r\sin\varphi)\,r\,dr\,d\varphi.$$
Cách đặt cận: với mỗi góc $\varphi$, kẻ một tia từ gốc toạ độ; tia **vào** miền tại $r=r_1(\varphi)$ và **ra** tại $r=r_2(\varphi)$. Các miền hay gặp:

| Miền | Trong toạ độ cực |
|---|---|
| Hình tròn $x^2+y^2\leq R^2$ | $0\leq r\leq R$, $0\leq\varphi\leq2\pi$ |
| Vành khăn $a^2\leq x^2+y^2\leq b^2$ | $a\leq r\leq b$, $0\leq\varphi\leq2\pi$ |
| Hình tròn $x^2+y^2\leq2ax$ ($a>0$) | $0\leq r\leq2a\cos\varphi$, $-\frac\pi2\leq\varphi\leq\frac\pi2$ |
| Hình tròn $x^2+y^2\leq2ay$ ($a>0$) | $0\leq r\leq2a\sin\varphi$, $0\leq\varphi\leq\pi$ |

:::example Hai tích phân trên miền tròn
a) Tính $\displaystyle\iint_{x^2+y^2\leq4}\left(x^2+y^2\right)dx\,dy$. b) Tính $\displaystyle\iint_D\ln\left(x^2+y^2\right)dx\,dy$ với $D:1\leq x^2+y^2\leq4$.

**Lời giải.** a) $\displaystyle\int_0^{2\pi}d\varphi\int_0^2r^2\cdot r\,dr=2\pi\cdot\frac{2^4}4=8\pi$.

b) $\displaystyle\int_0^{2\pi}d\varphi\int_1^2\ln\left(r^2\right)r\,dr=2\pi\int_1^22r\ln r\,dr$. Tích phân từng phần: $\int2r\ln r\,dr=r^2\ln r-\frac{r^2}2$. Do đó
$$I=2\pi\left(4\ln2-2+\frac12\right)=\pi\left(8\ln2-3\right)\approx8{,}0.$$
Kết quả dương vì phần lớn vành khăn có $x^2+y^2>1$, nơi $\ln$ dương.
:::

:::example Hình tròn không có tâm ở gốc
Tính $\displaystyle\iint_D\sqrt{x^2+y^2}\,dx\,dy$ với $D:x^2+y^2\leq2x$.

**Lời giải.** $D$ là hình tròn tâm $(1;0)$, bán kính $1$, đi qua gốc toạ độ. Trong toạ độ cực, $r^2\leq2r\cos\varphi$, tức $0\leq r\leq2\cos\varphi$ với $-\frac\pi2\leq\varphi\leq\frac\pi2$. Do đó
$$I=\int_{-\pi/2}^{\pi/2}d\varphi\int_0^{2\cos\varphi}r\cdot r\,dr=\frac83\int_{-\pi/2}^{\pi/2}\cos^3\varphi\,d\varphi=\frac83\cdot\frac43=\frac{32}9.$$
Ở đây ta dùng $\int_{-\pi/2}^{\pi/2}\cos^3\varphi\,d\varphi=\frac43$, tính bằng cách đặt $t=\sin\varphi$.
:::

:::graph Hình tròn $x^2+y^2\leq2x$: mỗi tia từ gốc theo góc $\varphi$ ra khỏi miền tại $r=2\cos\varphi$
alt: Hình tròn tâm (1; 0) bán kính 1 được tô màu, đi qua gốc toạ độ; một tia nét đứt từ gốc cắt đường tròn tại điểm ứng với góc 30 độ
x: -0.5..2.5
y: -1.3..1.3
fill: sqrt(1-(x-1)^2) ; -sqrt(1-(x-1)^2) ; 0..2
segment: (0, 0) (1.5, 0.866)
point: (1.5, 0.866) "r = 2cos φ"
point: (1, 0) "tâm"
:::

## Toạ độ cực mở rộng và đổi biến tuyến tính

Với miền elip $\frac{x^2}{a^2}+\frac{y^2}{b^2}\leq1$, ta đặt $x=ar\cos\varphi$, $y=br\sin\varphi$; khi đó $J=abr$ và miền trở thành $0\leq r\leq1$, $0\leq\varphi\leq2\pi$. Ví dụ, diện tích elip là $\int_0^{2\pi}d\varphi\int_0^1ab\,r\,dr=\pi ab$.

Với miền giới hạn bởi hai cặp đường thẳng song song, phép đổi biến tuyến tính biến nó thành hình chữ nhật.

:::example Đổi biến tuyến tính trên hình vuông nghiêng
Tính $\displaystyle\iint_D(x+y)^2e^{x-y}\,dx\,dy$ với $D:\lvert x\rvert+\lvert y\rvert\leq1$.

**Lời giải.** Đặt $u=x+y$, $v=x-y$. Miền $D$ là hình vuông có các cạnh nằm trên $x+y=\pm1$, $x-y=\pm1$, nên $D'$ là $-1\leq u\leq1$, $-1\leq v\leq1$. Ta có $\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2$, nên $\lvert J\rvert=\frac12$. Vậy
$$I=\frac12\int_{-1}^1u^2\,du\int_{-1}^1e^v\,dv=\frac12\cdot\frac23\cdot\left(e-e^{-1}\right)=\frac{e-e^{-1}}3.$$
:::

## Thể tích và tích phân Gauss

:::example Thể tích dưới một parabolit
Tính thể tích khối giới hạn bởi mặt $z=4-x^2-y^2$ và mặt phẳng $z=0$.

**Lời giải.** Hình chiếu của khối lên $Oxy$ là hình tròn $x^2+y^2\leq4$. Do đó
$$V=\int_0^{2\pi}d\varphi\int_0^2\left(4-r^2\right)r\,dr=2\pi\left(8-4\right)=8\pi.$$
:::

Toạ độ cực còn giúp tính một tích phân nổi tiếng không có nguyên hàm sơ cấp. Gọi $I=\int_{-\infty}^{+\infty}e^{-x^2}dx$. Khi đó
$$I^2=\iint_{\mathbb R^2}e^{-(x^2+y^2)}dx\,dy=\int_0^{2\pi}d\varphi\int_0^{+\infty}e^{-r^2}r\,dr=2\pi\cdot\frac12=\pi,$$
nên $I=\sqrt\pi$. Đây chính là lí do hằng số $\frac1{\sqrt{2\pi}}$ xuất hiện trong hàm mật độ của phân phối chuẩn.

## Các dạng bài thường gặp trong đề thi

Câu toạ độ cực xuất hiện trong hầu hết đề Giải tích 2, thường dưới dạng hình tròn lệch tâm hoặc một phần của vành khăn. Phần lớn điểm bị mất ở bước đặt cận và ở việc quên thừa số $r$.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Hình tròn, vành khăn tâm $O$ | $x^2+y^2\leq R^2$, $a^2\leq x^2+y^2\leq b^2$ | cận hằng số, nhân $r$ |
| Hình tròn đi qua gốc | $x^2+y^2\leq2ax$, $x^2+y^2\leq2ay$ | $r\leq2a\cos\varphi$ hoặc $r\leq2a\sin\varphi$ |
| Một phần mặt phẳng | thêm $y\geq0$, $y\leq x$, $x\geq0$ | giới hạn khoảng của $\varphi$ |
| Miền elip | $\frac{x^2}{a^2}+\frac{y^2}{b^2}\leq1$ | toạ độ cực mở rộng, $J=abr$ |
| Hình bình hành, miền giữa hai họ đường | $x+y$, $x-y$, $xy$, $\frac yx$ nằm giữa hai hằng số | đặt $u,v$ là các biểu thức ấy, tính $J$ qua $\frac{\partial(u,v)}{\partial(x,y)}$ |

:::example Hình tròn tiếp xúc trục hoành (đề thi)
Tính $\displaystyle\iint_Dy\,dx\,dy$ với $D:x^2+y^2\leq2y$.

**Lời giải.** $D$ là hình tròn tâm $(0;1)$, bán kính $1$. Trong toạ độ cực: $0\leq r\leq2\sin\varphi$, $0\leq\varphi\leq\pi$. Do đó
$$I=\int_0^\pi\sin\varphi\,d\varphi\int_0^{2\sin\varphi}r^2\,dr=\frac83\int_0^\pi\sin^4\varphi\,d\varphi=\frac83\cdot\frac{3\pi}8=\pi.$$
Kiểm tra nhanh: $\iint_Dy$ bằng diện tích $\pi$ nhân với tung độ trọng tâm $1$, đúng bằng $\pi$.
:::

:::example Miền giữa hai họ đường cong (đề thi)
Tính diện tích miền $D$ trong góc phần tư thứ nhất giới hạn bởi các đường $xy=1$, $xy=4$, $y=x$, $y=3x$.

**Lời giải.** Đặt $u=xy$, $v=\frac yx$; miền trở thành $1\leq u\leq4$, $1\leq v\leq3$. Ta có
$$\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}y&x\\-\frac y{x^2}&\frac1x\end{vmatrix}=\frac{2y}x=2v,$$
nên $\lvert J\rvert=\frac1{2v}$. Do đó
$$S=\int_1^4du\int_1^3\frac{dv}{2v}=3\cdot\frac{\ln3}2=\frac32\ln3.$$
Tính trực tiếp bằng toạ độ Descartes sẽ phải chia miền làm ba phần.
:::

## Thuật ngữ

:::terms
- đổi biến | change of variables
- định thức Jacobi | Jacobian determinant
- toạ độ cực | polar coordinates
- toạ độ cực mở rộng | generalised polar coordinates
- hình vành khăn | annulus
- hình quạt | sector
- tích phân Gauss | Gaussian integral
- trọng tâm | centre of mass
- thể tích | volume
:::

## Tóm tắt

- Đổi biến: $\iint_Df\,dx\,dy=\iint_{D'}f\,\lvert J\rvert\,du\,dv$ với $J=\frac{\partial(x,y)}{\partial(u,v)}$; khi đặt ngược thì $J=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$.
- Toạ độ cực: $x=r\cos\varphi$, $y=r\sin\varphi$, $dx\,dy=r\,dr\,d\varphi$. Không được quên thừa số $r$.
- Hình tròn $x^2+y^2\leq2ax$: $r\leq2a\cos\varphi$, $\varphi\in\left[-\frac\pi2;\frac\pi2\right]$; hình tròn $x^2+y^2\leq2ay$: $r\leq2a\sin\varphi$, $\varphi\in[0;\pi]$.
- Elip: $x=ar\cos\varphi$, $y=br\sin\varphi$, $J=abr$.
- $\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$.

## Luyện tập

Với mỗi bài, bạn hãy vẽ miền, viết miền trong hệ toạ độ mới, rồi mới tính. Đừng quên nhân với $\lvert J\rvert$ trước khi lấy tích phân.

:::exercise
Tính $\displaystyle\iint_{x^2+y^2\leq1}e^{x^2+y^2}dx\,dy$.

::hint
**Kiến thức:** toạ độ cực, $x^2+y^2=r^2$.

**Gợi ý các bước:**
1. $\int_0^{2\pi}d\varphi\int_0^1e^{r^2}r\,dr$.
2. Đặt $t=r^2$.

::solution
$$2\pi\left[\frac{e^{r^2}}2\right]_0^1=\pi(e-1).$$

**Đáp số.** $\pi(e-1)$.
:::

:::exercise
Tính $\displaystyle\iint_Dy\,dx\,dy$ với $D$ là nửa trên của hình tròn $x^2+y^2\leq4$.

::hint
**Kiến thức:** $0\leq r\leq2$, $0\leq\varphi\leq\pi$.

**Gợi ý các bước:**
1. $y=r\sin\varphi$, nhân thêm $r$.
2. Tách thành tích hai tích phân.

::solution
$$\int_0^\pi\sin\varphi\,d\varphi\int_0^2r^2\,dr=2\cdot\frac83=\frac{16}3.$$

**Đáp số.** $\frac{16}3$.
:::

:::exercise
Tính $\displaystyle\iint_D\frac{dx\,dy}{x^2+y^2}$ với $D:1\leq x^2+y^2\leq4$.

::hint
**Kiến thức:** vành khăn: $1\leq r\leq2$.

**Gợi ý các bước:**
1. Hàm dưới dấu tích phân nhân $r$ thành $\frac1r$.
2. Tính.

::solution
$$\int_0^{2\pi}d\varphi\int_1^2\frac{dr}r=2\pi\ln2.$$

**Đáp số.** $2\pi\ln2$.
:::

:::exercise
Tính diện tích miền giới hạn bởi đường hình tim $r=1+\cos\varphi$.

::hint
**Kiến thức:** $S=\int d\varphi\int_0^{r(\varphi)}r\,dr=\frac12\int r(\varphi)^2d\varphi$.

**Gợi ý các bước:**
1. $\frac12\int_0^{2\pi}(1+\cos\varphi)^2d\varphi$.
2. $\int_0^{2\pi}\cos^2\varphi\,d\varphi=\pi$.

::solution
$$S=\frac12\left(2\pi+0+\pi\right)=\frac{3\pi}2.$$

**Đáp số.** $\frac{3\pi}2$.
:::

:::exercise
Tính thể tích phần chung của khối cầu $x^2+y^2+z^2\leq4$ và khối trụ $x^2+y^2\leq1$.

::hint
**Kiến thức:** thể tích bằng tích phân của hiệu "nắp trên trừ nắp dưới" trên hình chiếu.

**Gợi ý các bước:**
1. Nắp trên $z=\sqrt{4-r^2}$, nắp dưới $z=-\sqrt{4-r^2}$.
2. $V=2\int_0^{2\pi}d\varphi\int_0^1\sqrt{4-r^2}\,r\,dr$.

::solution
$$V=4\pi\left[-\frac13\left(4-r^2\right)^{3/2}\right]_0^1=\frac{4\pi}3\left(8-3\sqrt3\right)\approx11{,}74.$$

**Đáp số.** $\frac{4\pi}3\left(8-3\sqrt3\right)$.
:::

:::exercise
Tính $\displaystyle\iint_D(x+y)\,dx\,dy$ với $D$ là hình bình hành giới hạn bởi các đường $x+y=0$, $x+y=2$, $x-2y=0$, $x-2y=3$.

::hint
**Kiến thức:** đặt $u=x+y$, $v=x-2y$.

**Gợi ý các bước:**
1. $\frac{\partial(u,v)}{\partial(x,y)}=-3$, nên $\lvert J\rvert=\frac13$.
2. $D'$: $0\leq u\leq2$, $0\leq v\leq3$.

::solution
$$I=\frac13\int_0^2u\,du\int_0^3dv=\frac13\cdot2\cdot3=2.$$

**Đáp số.** $2$.
:::

:::exercise
Tính diện tích elip $\dfrac{x^2}9+\dfrac{y^2}4\leq1$ bằng toạ độ cực mở rộng.

::hint
**Kiến thức:** $x=3r\cos\varphi$, $y=2r\sin\varphi$, $J=6r$.

**Gợi ý các bước:**
1. Miền mới: $0\leq r\leq1$, $0\leq\varphi\leq2\pi$.
2. $S=\int_0^{2\pi}d\varphi\int_0^16r\,dr$.

::solution
$S=2\pi\cdot3=6\pi$, khớp với công thức $\pi ab$.

**Đáp số.** $6\pi$.
:::

:::exercise
Một đĩa tròn bán kính $R$ có mật độ tỉ lệ với khoảng cách đến tâm, $\rho=\sqrt{x^2+y^2}$. Tính khối lượng của đĩa.

::hint
**Kiến thức:** $m=\iint_D\rho\,dx\,dy$.

**Gợi ý các bước:**
1. $\rho=r$, nhân thêm $r$.
2. $\int_0^{2\pi}d\varphi\int_0^Rr^2\,dr$.

::solution
$m=2\pi\cdot\frac{R^3}3=\frac{2\pi R^3}3$.

**Đáp số.** $\frac{2\pi R^3}3$.
:::

:::exercise Vận dụng
Nhiệt độ trên một tấm tròn bán kính $1$ m là $T(x,y)=100-50\left(x^2+y^2\right)$ (°C): nóng nhất ở tâm, nguội dần ra mép. Tính nhiệt độ trung bình của tấm.

::hint
**Kiến thức:** giá trị trung bình là $\frac1{S}\iint_DT$, với $S=\pi$.

**Gợi ý các bước:**
1. $\iint_DT=\int_0^{2\pi}d\varphi\int_0^1\left(100-50r^2\right)r\,dr$.
2. Chia cho $\pi$.

::solution
$\iint_DT=2\pi(50-12{,}5)=75\pi$, nên nhiệt độ trung bình là $75$ °C.

Kết quả đúng bằng trung bình cộng của nhiệt độ ở tâm ($100$ °C) và ở mép ($50$ °C). Đó không phải trùng hợp: trên hình tròn, đại lượng $x^2+y^2$ phân bố đều trên đoạn $[0;1]$ theo diện tích, và $T$ là hàm bậc nhất của đại lượng ấy.

**Đáp số.** $75$ °C.
:::

:::exercise Thử thách
Dùng kết quả $\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$ để chứng minh $\displaystyle\int_{-\infty}^{+\infty}\frac1{\sqrt{2\pi}}e^{-x^2/2}dx=1$, tức hàm mật độ của phân phối chuẩn tắc thật sự có tổng xác suất bằng $1$.

::hint
**Kiến thức:** đổi biến $x=\sqrt2\,t$.

**Gợi ý các bước:**
1. $dx=\sqrt2\,dt$, $e^{-x^2/2}=e^{-t^2}$.
2. Rút gọn hằng số.

::solution
$$\int_{-\infty}^{+\infty}e^{-x^2/2}dx=\sqrt2\int_{-\infty}^{+\infty}e^{-t^2}dt=\sqrt2\cdot\sqrt\pi=\sqrt{2\pi}.$$
Chia cho $\sqrt{2\pi}$ được $1$. Như vậy hằng số trong công thức phân phối chuẩn mà bạn gặp ở môn Xác suất thống kê có nguồn gốc từ một tích phân kép trong toạ độ cực.

**Đáp số.** Tích phân bằng $1$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Khi chuyển sang toạ độ cực, $dx\,dy$ được thay bằng
A. $dr\,d\varphi$.
B. $r^2\,dr\,d\varphi$.
C. $r\,dr\,d\varphi$.
D. $\frac1r\,dr\,d\varphi$.
::key C
Định thức Jacobi của toạ độ cực bằng $r$.

::mc TH
Hình tròn $x^2+y^2\leq2x$ trong toạ độ cực là
A. $0\leq r\leq2\cos\varphi$, $-\frac\pi2\leq\varphi\leq\frac\pi2$.
B. $0\leq r\leq2$, $0\leq\varphi\leq2\pi$.
C. $0\leq r\leq2\sin\varphi$, $0\leq\varphi\leq\pi$.
D. $0\leq r\leq\cos\varphi$, $0\leq\varphi\leq\pi$.
::key A
$r^2\leq2r\cos\varphi$ cho $r\leq2\cos\varphi$, cần $\cos\varphi\geq0$.

::mc TH
Với phép đặt $x=u+v$, $y=u-v$, giá trị $\lvert J\rvert$ bằng
A. $1$.
B. $2$.
C. $\frac12$.
D. $0$.
::key B
$\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2$.

::mc VD
$\displaystyle\iint_{x^2+y^2\leq9}dx\,dy$ bằng
A. $3\pi$.
B. $6\pi$.
C. $18\pi$.
D. $9\pi$.
::key D
Diện tích hình tròn bán kính $3$.

::tf NB TH TH VD
Cho $D$ là nửa vành khăn $1\leq x^2+y^2\leq4$, $y\geq0$. Xét tính đúng sai của các mệnh đề sau:
a) Diện tích của $D$ là $\frac{3\pi}2$.
b) Trong toạ độ cực, $D$ là $1\leq r\leq4$, $0\leq\varphi\leq\pi$.
c) $\displaystyle\iint_Dx\,dx\,dy=0$.
d) $\displaystyle\iint_Dy\,dx\,dy=7$.
::key Đ S Đ S
a) Đúng: $\frac12\pi(4-1)$. b) Sai: $1\leq r\leq2$. c) Đúng: miền đối xứng qua $Oy$, hàm lẻ theo $x$. d) Sai: $\int_0^\pi\sin\varphi\,d\varphi\int_1^2r^2dr=2\cdot\frac73=\frac{14}3$.

::sa TH
Tính $\displaystyle\iint_{x^2+y^2\leq1}3\,dx\,dy$ (làm tròn đến hàng phần trăm).
::key 9,42
$3\pi\approx9{,}42$.

::sa VD
Tính $\displaystyle\frac1\pi\iint_{x^2+y^2\leq4}\left(x^2+y^2\right)dx\,dy$.
::key 8
Tích phân bằng $8\pi$.
:::
