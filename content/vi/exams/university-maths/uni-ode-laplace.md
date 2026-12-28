---
title: Phép biến đổi Laplace và ứng dụng giải phương trình vi phân
description: Định nghĩa và bảng biến đổi Laplace, các tính chất dịch chuyển và đạo hàm, biến đổi ngược bằng phân thức đơn giản, hàm bậc thang và giải bài toán Cauchy.
minutes: 60
---

:::goals
- Tính biến đổi Laplace của các hàm cơ bản từ định nghĩa và từ bảng.
- Dùng các tính chất tuyến tính, dịch chuyển và đạo hàm.
- Tìm biến đổi Laplace ngược bằng cách tách phân thức đơn giản.
- Giải bài toán Cauchy cho phương trình tuyến tính hệ số hằng, kể cả khi vế phải là hàm bậc thang.
:::

Đến đây bạn đã giải phương trình cấp hai theo cách quen thuộc: tìm nghiệm thuần nhất, đoán nghiệm riêng, rồi mới thay điều kiện đầu để tìm $C_1,C_2$. Phép biến đổi Laplace đi một con đường khác hẳn: nó biến phương trình vi phân thành một **phương trình đại số**, trong đó điều kiện đầu được đưa vào ngay từ bước đầu tiên. Giải phương trình đại số ấy, rồi biến đổi ngược lại, ta có ngay nghiệm của bài toán Cauchy.

Kĩ sư điện và kĩ sư điều khiển dùng biến đổi Laplace hằng ngày, vì nó xử lí rất gọn những tín hiệu bật, tắt đột ngột, điều mà phương pháp hệ số bất định làm rất vất vả. Học xong bài này, bạn sẽ hiểu vì sao trong sách kĩ thuật, người ta nói về "hàm truyền" và "miền $s$".

:::note Bài này trong đề cương
Ứng với phần phép biến đổi Laplace trong Giải tích 3 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.03, phần biến đổi Laplace.
:::

## Định nghĩa và bảng cơ bản

:::definition Phép biến đổi Laplace
Với hàm $f(t)$ xác định khi $t\geq0$, **biến đổi Laplace** của $f$ là hàm
$$F(s)=\mathcal L\{f\}(s)=\int_0^{+\infty}e^{-st}f(t)\,dt,$$
xác định tại những $s$ mà tích phân suy rộng hội tụ.
:::

:::example Tính từ định nghĩa
Tính $\mathcal L\left\{e^{at}\right\}$.

**Lời giải.** Với $s>a$:
$$\int_0^{+\infty}e^{-st}e^{at}\,dt=\int_0^{+\infty}e^{-(s-a)t}\,dt=\left[\frac{-e^{-(s-a)t}}{s-a}\right]_0^{+\infty}=\frac1{s-a}.$$
Với $s\leq a$, tích phân phân kì.
:::

:::theorem Bảng biến đổi Laplace thường dùng
| $f(t)$ | $F(s)$ | | $f(t)$ | $F(s)$ |
|---|---|---|---|---|
| $1$ | $\dfrac1s$ | | $\sin bt$ | $\dfrac{b}{s^2+b^2}$ |
| $t^n$ | $\dfrac{n!}{s^{n+1}}$ | | $\cos bt$ | $\dfrac{s}{s^2+b^2}$ |
| $e^{at}$ | $\dfrac1{s-a}$ | | $t^ne^{at}$ | $\dfrac{n!}{(s-a)^{n+1}}$ |
:::

## Các tính chất

:::theorem Tính chất của phép biến đổi Laplace
1. **Tuyến tính:** $\mathcal L\{\alpha f+\beta g\}=\alpha F+\beta G$.
2. **Dịch chuyển theo $s$:** $\mathcal L\left\{e^{at}f(t)\right\}=F(s-a)$.
3. **Đạo hàm:** $\mathcal L\{y'\}=sY-y(0)$ và $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.
4. **Nhân với $t$:** $\mathcal L\{tf(t)\}=-F'(s)$.
5. **Dịch chuyển theo $t$:** với hàm bậc thang $u_a(t)$ (bằng $0$ khi $t<a$, bằng $1$ khi $t\geq a$), $\mathcal L\left\{u_a(t)f(t-a)\right\}=e^{-as}F(s)$.
:::

Tính chất 3 là trái tim của cả bài: phép lấy đạo hàm biến thành phép nhân với $s$, và điều kiện đầu xuất hiện ngay trong công thức. Nó có được nhờ tích phân từng phần: $\int_0^\infty e^{-st}y'\,dt=\left[e^{-st}y\right]_0^\infty+s\int_0^\infty e^{-st}y\,dt=-y(0)+sY$.

## Biến đổi ngược bằng phân thức đơn giản

Để tìm $f$ từ $F$, ta tách $F$ thành tổng các phân thức có trong bảng. Khi mẫu có thừa số bậc hai vô nghiệm, ta đưa về dạng $(s-a)^2+b^2$ để dùng tính chất dịch chuyển.

:::example Hai phép biến đổi ngược
Tìm $f$ biết a) $F(s)=\dfrac{s+3}{(s-1)(s+2)}$; b) $F(s)=\dfrac{2s+1}{s^2+2s+5}$.

**Lời giải.** a) Viết $\frac{s+3}{(s-1)(s+2)}=\frac A{s-1}+\frac B{s+2}$. Cho $s=1$: $A=\frac43$; cho $s=-2$: $B=-\frac13$. Vậy
$$f(t)=\frac43e^t-\frac13e^{-2t}.$$
b) $s^2+2s+5=(s+1)^2+4$ và $2s+1=2(s+1)-1$, nên
$$F(s)=2\cdot\frac{s+1}{(s+1)^2+4}-\frac12\cdot\frac{2}{(s+1)^2+4},\qquad f(t)=e^{-t}\left(2\cos2t-\frac12\sin2t\right).$$
:::

## Giải bài toán Cauchy

Quy trình có ba bước: biến đổi Laplace hai vế (dùng tính chất đạo hàm và điều kiện đầu), giải phương trình đại số tìm $Y(s)$, rồi biến đổi ngược.

:::example Phương trình cấp một
Giải bài toán $y'+2y=4$, $y(0)=1$.

**Lời giải.** $sY-1+2Y=\frac4s$, nên
$$Y=\frac{s+4}{s(s+2)}=\frac2s-\frac1{s+2},\qquad y=2-e^{-2t}.$$
:::

:::example Phương trình cấp hai
Giải bài toán $y''-3y'+2y=e^{3t}$, $y(0)=0$, $y'(0)=0$.

**Lời giải.** Vì các điều kiện đầu bằng $0$: $\left(s^2-3s+2\right)Y=\frac1{s-3}$, nên
$$Y=\frac1{(s-1)(s-2)(s-3)}=\frac{1/2}{s-1}-\frac1{s-2}+\frac{1/2}{s-3}.$$
Vậy $y=\frac12e^t-e^{2t}+\frac12e^{3t}$. Bạn để ý: ta không phải tìm nghiệm thuần nhất, không phải đoán nghiệm riêng, và không phải giải hệ tìm $C_1,C_2$.
:::

## Vế phải là hàm bậc thang

:::example Bật nguồn ở thời điểm $t=1$
Giải bài toán $y'+y=u_1(t)$, $y(0)=0$: hệ đứng yên đến lúc $t=1$ thì được "bật" một ngoại lực không đổi.

**Lời giải.** $\mathcal L\{u_1\}=\frac{e^{-s}}s$. Ta có $(s+1)Y=\frac{e^{-s}}s$, nên
$$Y=e^{-s}\left(\frac1s-\frac1{s+1}\right),\qquad y=u_1(t)\left(1-e^{-(t-1)}\right).$$
Tức là $y=0$ khi $t<1$, và $y=1-e^{-(t-1)}$ khi $t\geq1$.
:::

:::graph Nghiệm $y=u_1(t)\left(1-e^{-(t-1)}\right)$: bằng $0$ đến lúc $t=1$, sau đó tăng dần về $1$
alt: Đồ thị nằm trên trục hoành từ 0 đến 1, sau đó đi lên dạng mũ và tiến dần tới đường nằm ngang nét đứt y = 1
x: -0.5..7
y: -0.2..1.3
segment: (0, 0) (1, 0)
plot: 1-exp(-(x-1)) ; 1..6.5
hline: 1 ; dashed
vline: 1 ; dashed
:::

## Các dạng bài thường gặp trong đề thi

Trong đề thi, biến đổi Laplace thường xuất hiện dưới hai dạng: tìm biến đổi thuận, ngược của một hàm cụ thể, và giải một bài toán Cauchy. Phần lớn công sức nằm ở bước tách phân thức đơn giản.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Biến đổi thuận | cho $f(t)$, tìm $F(s)$ | bảng + tuyến tính + dịch chuyển |
| Biến đổi ngược, mẫu có nghiệm thực | mẫu tách được thành thừa số bậc nhất | phân thức đơn giản, thay nghiệm để tìm hệ số |
| Biến đổi ngược, mẫu bậc hai vô nghiệm | $s^2+ps+q$ với $p^2<4q$ | đưa về $(s-a)^2+b^2$, tách tử thành $(s-a)$ và hằng số |
| Bài toán Cauchy | phương trình hệ số hằng có điều kiện đầu | biến đổi hai vế, giải $Y$, biến đổi ngược |
| Hàm bậc thang | ngoại lực bật, tắt tại $t=a$ | $\mathcal L\{u_af(t-a)\}=e^{-as}F$ |

:::example Bài toán Cauchy có hằng số ở vế phải (đề thi)
Giải bài toán $y''+4y=8$, $y(0)=0$, $y'(0)=0$.

**Lời giải.** $\left(s^2+4\right)Y=\frac8s$, nên
$$Y=\frac8{s\left(s^2+4\right)}=\frac2s-\frac{2s}{s^2+4},\qquad y=2-2\cos2t.$$
:::

:::example Dùng tính chất nhân với $t$ (đề thi)
Tính $\mathcal L\{t\sin t\}$, rồi giải bài toán $y''+y=2\cos t$, $y(0)=y'(0)=0$.

**Lời giải.** $\mathcal L\{t\sin t\}=-\frac d{ds}\left(\frac1{s^2+1}\right)=\frac{2s}{\left(s^2+1\right)^2}$. Với bài toán Cauchy: $\left(s^2+1\right)Y=\frac{2s}{s^2+1}$, nên $Y=\frac{2s}{\left(s^2+1\right)^2}$ và
$$y=t\sin t.$$
Đây chính là cộng hưởng: ngoại lực có đúng tần số riêng $1$, biên độ tăng tuyến tính.
:::

## Thuật ngữ

:::terms
- phép biến đổi Laplace | Laplace transform
- biến đổi Laplace ngược | inverse Laplace transform
- phân thức đơn giản | partial fractions
- tính chất dịch chuyển | shift property
- hàm bậc thang Heaviside | Heaviside step function
- miền $s$ | $s$-domain
- hàm truyền | transfer function
:::

## Tóm tắt

- $\mathcal L\{f\}=\int_0^\infty e^{-st}f(t)\,dt$; nhớ bảng: $\frac1s$, $\frac{n!}{s^{n+1}}$, $\frac1{s-a}$, $\frac b{s^2+b^2}$, $\frac s{s^2+b^2}$.
- $\mathcal L\{y'\}=sY-y(0)$, $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.
- $e^{at}f(t)\leftrightarrow F(s-a)$; $u_a(t)f(t-a)\leftrightarrow e^{-as}F(s)$.
- Giải bài toán Cauchy: biến đổi, giải $Y$, tách phân thức, biến đổi ngược.

## Luyện tập

Bước dễ sai nhất là tách phân thức đơn giản. Sau khi tách, bạn hãy quy đồng lại thử ở nháp, hoặc thay một giá trị $s$ bất kì vào hai vế để kiểm tra.

:::exercise
Tính $\mathcal L\left\{3t^2-2e^{-t}\right\}$.

::hint
**Kiến thức:** bảng và tính tuyến tính.

**Gợi ý các bước:**
1. $\mathcal L\left\{t^2\right\}=\frac2{s^3}$.
2. $\mathcal L\left\{e^{-t}\right\}=\frac1{s+1}$.

::solution
$3\cdot\frac2{s^3}-2\cdot\frac1{s+1}=\frac6{s^3}-\frac2{s+1}$.

**Đáp số.** $\frac6{s^3}-\frac2{s+1}$.
:::

:::exercise
Tính $\mathcal L\left\{e^{2t}\cos3t\right\}$.

::hint
**Kiến thức:** dịch chuyển theo $s$.

**Gợi ý các bước:**
1. $\mathcal L\{\cos3t\}=\frac s{s^2+9}$.
2. Thay $s$ bởi $s-2$.

::solution
$\frac{s-2}{(s-2)^2+9}$.

**Đáp số.** $\frac{s-2}{(s-2)^2+9}$.
:::

:::exercise
Tìm biến đổi ngược của $F(s)=\dfrac{3s+2}{s^2+4}$.

::hint
**Kiến thức:** tách tử: $\frac{3s}{s^2+4}+\frac{2}{s^2+4}$.

**Gợi ý các bước:**
1. $\frac s{s^2+4}\leftrightarrow\cos2t$.
2. $\frac2{s^2+4}\leftrightarrow\sin2t$.

::solution
$f=3\cos2t+\sin2t$.

**Đáp số.** $f(t)=3\cos2t+\sin2t$.
:::

:::exercise
Tìm biến đổi ngược của $F(s)=\dfrac1{s(s+3)}$.

::hint
**Kiến thức:** phân thức đơn giản.

**Gợi ý các bước:**
1. $\frac1{s(s+3)}=\frac13\left(\frac1s-\frac1{s+3}\right)$.
2. Tra bảng.

::solution
$f=\frac13\left(1-e^{-3t}\right)$.

**Đáp số.** $f(t)=\frac{1-e^{-3t}}3$.
:::

:::exercise
Giải bài toán $y'-y=e^t$, $y(0)=0$ bằng biến đổi Laplace.

::hint
**Kiến thức:** $\frac1{(s-1)^2}\leftrightarrow te^t$.

**Gợi ý các bước:**
1. $sY-Y=\frac1{s-1}$.
2. $Y=\frac1{(s-1)^2}$.

::solution
$y=te^t$. Thừa số $t$ xuất hiện tự nhiên, không cần nhớ quy tắc "nhân thêm $x$" của phương pháp hệ số bất định.

**Đáp số.** $y=te^t$.
:::

:::exercise
Giải bài toán $y''+y=0$, $y(0)=1$, $y'(0)=2$.

::hint
**Kiến thức:** $\mathcal L\{y''\}=s^2Y-s-2$.

**Gợi ý các bước:**
1. $\left(s^2+1\right)Y=s+2$.
2. Tách $\frac s{s^2+1}+\frac2{s^2+1}$.

::solution
$y=\cos t+2\sin t$.

**Đáp số.** $y=\cos t+2\sin t$.
:::

:::exercise
Giải bài toán $y''+2y'+y=0$, $y(0)=0$, $y'(0)=1$.

::hint
**Kiến thức:** $\frac1{(s+1)^2}\leftrightarrow te^{-t}$.

**Gợi ý các bước:**
1. $s^2Y-1+2sY+Y=0$.
2. $Y=\frac1{(s+1)^2}$.

::solution
$y=te^{-t}$.

**Đáp số.** $y=te^{-t}$.
:::

:::exercise
Giải bài toán $y''+3y'+2y=2$, $y(0)=0$, $y'(0)=0$.

::hint
**Kiến thức:** $Y=\frac2{s(s+1)(s+2)}$.

**Gợi ý các bước:**
1. Tách $\frac As+\frac B{s+1}+\frac C{s+2}$.
2. $A=1$, $B=-2$, $C=1$.

::solution
$y=1-2e^{-t}+e^{-2t}$. Khi $t\to\infty$, $y\to1$: đó là trạng thái cân bằng $y=\frac22=1$.

**Đáp số.** $y=1-2e^{-t}+e^{-2t}$.
:::

:::exercise Vận dụng
Mạch điện gồm cuộn cảm $L=1$ H và điện trở $R=2$ Ω mắc nối tiếp, nối với nguồn $E=10$ V tại $t=0$. Cường độ dòng điện thoả $I'+2I=10$, $I(0)=0$. Tìm $I(t)$ và $I(1)$.

::hint
**Kiến thức:** $Y=\frac{10}{s(s+2)}$.

**Gợi ý các bước:**
1. $\frac{10}{s(s+2)}=\frac5s-\frac5{s+2}$.
2. Biến đổi ngược.

::solution
$I=5\left(1-e^{-2t}\right)$, $I(1)=5\left(1-e^{-2}\right)\approx4{,}32$ A. Dòng điện không vọt lên ngay mà tăng dần về $\frac ER=5$ A, vì cuộn cảm chống lại sự thay đổi của dòng.

**Đáp số.** $I=5\left(1-e^{-2t}\right)$, $I(1)\approx4{,}32$ A.
:::

:::exercise Thử thách
Giải bài toán $y''+y=u_\pi(t)$, $y(0)=0$, $y'(0)=0$: một ngoại lực không đổi được bật tại $t=\pi$. Tính $y(2\pi)$.

::hint
**Kiến thức:** $\frac1{s\left(s^2+1\right)}=\frac1s-\frac s{s^2+1}\leftrightarrow1-\cos t$.

**Gợi ý các bước:**
1. $Y=e^{-\pi s}\cdot\frac1{s\left(s^2+1\right)}$.
2. Dịch chuyển theo $t$: $y=u_\pi(t)\left[1-\cos(t-\pi)\right]$.

::solution
$y=u_\pi(t)\left[1-\cos(t-\pi)\right]=u_\pi(t)(1+\cos t)$. Với $t<\pi$, $y=0$; với $t\geq\pi$, $y=1+\cos t$. Do đó $y(2\pi)=1+1=2$.

Kiểm tra tính liên tục tại $t=\pi$: $1+\cos\pi=0$, khớp với $y=0$ ngay trước đó. Đạo hàm $-\sin t$ cũng bằng $0$ tại $\pi$.

**Đáp số.** $y=u_\pi(t)(1+\cos t)$, $y(2\pi)=2$.
:::

## Kiểm tra mini

:::quiz
::mc NB
$\mathcal L\{1\}$ bằng
A. $1$.
B. $\frac1s$.
C. $s$.
D. $\frac1{s^2}$.
::key B
$\int_0^\infty e^{-st}\,dt=\frac1s$ với $s>0$.

::mc TH
$\mathcal L\left\{e^{-3t}\right\}$ bằng
A. $\frac1{s+3}$.
B. $\frac1{s-3}$.
C. $\frac3s$.
D. $\frac{-3}{s}$.
::key A
$\frac1{s-a}$ với $a=-3$.

::mc TH
$\mathcal L\{y''\}$ bằng
A. $s^2Y$.
B. $s^2Y-y(0)-y'(0)$.
C. $sY-y'(0)$.
D. $s^2Y-sy(0)-y'(0)$.
::key D
Áp dụng hai lần công thức $\mathcal L\{y'\}=sY-y(0)$.

::mc VD
Biến đổi ngược của $\dfrac1{(s-2)^2+1}$ là
A. $e^{-2t}\sin t$.
B. $e^{2t}\cos t$.
C. $e^{2t}\sin t$.
D. $\sin(t-2)$.
::key C
Dịch chuyển theo $s$ với $a=2$.

::tf NB TH TH VD
Cho $Y(s)=\dfrac1{s(s+1)}$ là biến đổi Laplace của $y(t)$. Xét tính đúng sai của các mệnh đề sau:
a) $Y=\frac1s-\frac1{s+1}$.
b) $y=1-e^{-t}$.
c) $y(0)=0$.
d) $y\to0$ khi $t\to+\infty$.
::key Đ Đ Đ S
a), b), c) Đúng. d) Sai: $y\to1$.

::sa TH
Tính giá trị của $\mathcal L\left\{t^2\right\}$ tại $s=2$.
::key 0,25
$\frac2{s^3}=\frac28=0{,}25$.

::sa VD
Dòng điện trong mạch thoả $I'+2I=10$, $I(0)=0$. Tính $I(1)$ (ampe), làm tròn đến hàng phần trăm.
::key 4,32
$I=5\left(1-e^{-2t}\right)$, $I(1)\approx4{,}32$.
:::
