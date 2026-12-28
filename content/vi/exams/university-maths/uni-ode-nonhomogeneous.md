---
title: Phương trình tuyến tính cấp hai không thuần nhất
description: Nghiệm tổng quát bằng nghiệm thuần nhất cộng nghiệm riêng, phương pháp hệ số bất định, nguyên lí chồng chất, biến thiên hằng số và hiện tượng cộng hưởng.
minutes: 60
---

:::goals
- Hiểu nghiệm tổng quát của phương trình không thuần nhất là nghiệm thuần nhất cộng một nghiệm riêng.
- Đoán đúng dạng nghiệm riêng bằng phương pháp hệ số bất định, kể cả khi có cộng hưởng.
- Dùng nguyên lí chồng chất khi vế phải là tổng nhiều hàm.
- Tìm nghiệm riêng bằng phương pháp biến thiên hằng số khi vế phải bất kì.
:::

Ở bài trước, lò xo dao động tự do: không ai tác động vào nó sau khi thả ra. Nhưng cây cầu chịu gió thổi theo nhịp, ô tô chạy qua đoạn đường gợn sóng, mạch điện được nối với nguồn xoay chiều: đó là những hệ chịu **ngoại lực**, và phương trình của chúng có vế phải khác $0$. Câu chuyện nổi tiếng nhất ở đây là **cộng hưởng**: khi ngoại lực có đúng tần số riêng của hệ, biên độ tăng mãi theo thời gian.

Tin vui là bạn không phải học lại từ đầu. Mọi thứ của bài trước vẫn dùng nguyên vẹn; bạn chỉ cần tìm thêm **một** nghiệm riêng, và có hai cách: đoán thông minh khi vế phải đẹp, hoặc tính bằng tích phân khi vế phải bất kì.

:::note Bài này trong đề cương
Ứng với phần phương trình tuyến tính cấp hai không thuần nhất trong Giải tích 3 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.03, phần dao động cưỡng bức.
:::

## Cấu trúc nghiệm

:::theorem Nghiệm tổng quát của phương trình không thuần nhất
Nếu $y_p$ là một nghiệm riêng của $y''+p(x)y'+q(x)y=f(x)$ và $C_1y_1+C_2y_2$ là nghiệm tổng quát của phương trình thuần nhất tương ứng, thì nghiệm tổng quát của phương trình không thuần nhất là
$$y=C_1y_1+C_2y_2+y_p.$$
:::

Lí do rất đơn giản: hiệu của hai nghiệm bất kì của phương trình không thuần nhất là nghiệm của phương trình thuần nhất. Vậy công việc chia làm hai bước: giải phương trình thuần nhất (bài trước), rồi tìm một nghiệm riêng $y_p$.

:::theorem Nguyên lí chồng chất nghiệm riêng
Nếu $y_{p1}$ là nghiệm riêng ứng với vế phải $f_1$ và $y_{p2}$ ứng với $f_2$, thì $y_{p1}+y_{p2}$ là nghiệm riêng ứng với $f_1+f_2$.
:::

## Phương pháp hệ số bất định

Với phương trình hệ số hằng $y''+ay'+by=f(x)$ mà vế phải là đa thức, hàm mũ, sin, côsin hoặc tích của chúng, ta đoán $y_p$ cùng "họ" với $f$ rồi tìm các hệ số.

:::theorem Dạng nghiệm riêng
Xét vế phải $f(x)=e^{\alpha x}\left[P_n(x)\cos\beta x+Q_m(x)\sin\beta x\right]$, với $P_n,Q_m$ là đa thức bậc $n,m$, và đặt $k=\max(n,m)$. Gọi $s$ là số lần $\alpha+i\beta$ là nghiệm của phương trình đặc trưng ($s=0,1$ hoặc $2$). Khi đó tìm nghiệm riêng dạng
$$y_p=x^se^{\alpha x}\left[R_k(x)\cos\beta x+S_k(x)\sin\beta x\right],$$
với $R_k,S_k$ là đa thức bậc $k$ có hệ số cần tìm.
:::

Các trường hợp hay gặp nhất, với $\beta=0$:

| Vế phải $f(x)$ | Dạng $y_p$ khi $\alpha$ không là nghiệm đặc trưng | Khi $\alpha$ là nghiệm đơn | Khi $\alpha$ là nghiệm kép |
|---|---|---|---|
| đa thức bậc $n$ ($\alpha=0$) | đa thức bậc $n$ | $x\cdot$ đa thức bậc $n$ | $x^2\cdot$ đa thức bậc $n$ |
| $e^{\alpha x}P_n(x)$ | $e^{\alpha x}R_n(x)$ | $xe^{\alpha x}R_n(x)$ | $x^2e^{\alpha x}R_n(x)$ |

Thừa số $x^s$ là chỗ sinh viên hay quên nhất. Nếu bạn đoán $y_p=Ae^x$ cho $y''-3y'+2y=e^x$, thay vào sẽ được $0=e^x$: dấu hiệu rằng $e^x$ đã là nghiệm thuần nhất và cần nhân thêm $x$.

:::example Vế phải đa thức và hàm mũ
Giải phương trình a) $y''-3y'+2y=4x$; b) $y''-3y'+2y=e^x$.

**Lời giải.** Phương trình đặc trưng $r^2-3r+2=0$ có nghiệm $1$ và $2$, nên nghiệm thuần nhất là $C_1e^x+C_2e^{2x}$.

a) $\alpha=0$ không là nghiệm đặc trưng: $y_p=Ax+B$. Thay vào: $-3A+2(Ax+B)=4x$, nên $2A=4$, $2B-3A=0$, tức $A=2$, $B=3$. Vậy $y=C_1e^x+C_2e^{2x}+2x+3$.

b) $\alpha=1$ là nghiệm đơn: $y_p=Axe^x$. Ta có $y_p'=A(1+x)e^x$, $y_p''=A(2+x)e^x$. Thay vào:
$$A\left[(2+x)-3(1+x)+2x\right]e^x=-Ae^x=e^x,$$
nên $A=-1$. Vậy $y=C_1e^x+C_2e^{2x}-xe^x$.
:::

:::example Vế phải lượng giác
Giải phương trình a) $y''+y=\cos2x$; b) $y''+4y=\sin2x$.

**Lời giải.** a) Nghiệm thuần nhất $C_1\cos x+C_2\sin x$. $2i$ không là nghiệm đặc trưng nên $y_p=A\cos2x+B\sin2x$; thay vào được $-3A\cos2x-3B\sin2x=\cos2x$, nên $A=-\frac13$, $B=0$:
$$y=C_1\cos x+C_2\sin x-\frac13\cos2x.$$
b) Nghiệm thuần nhất $C_1\cos2x+C_2\sin2x$. Lần này $2i$ **là** nghiệm đặc trưng, nên $y_p=x(A\cos2x+B\sin2x)$. Tính toán cho $A=-\frac14$, $B=0$:
$$y=C_1\cos2x+C_2\sin2x-\frac x4\cos2x.$$
:::

## Cộng hưởng

Ví dụ b) có một ý nghĩa vật lí quan trọng. Phương trình $x''+4x=\sin2t$ mô tả lò xo không cản có tần số riêng $\omega_0=2$, chịu ngoại lực cùng tần số $2$. Với $x(0)=x'(0)=0$, nghiệm là
$$x=\frac18\sin2t-\frac t4\cos2t.$$
Số hạng $\frac t4\cos2t$ có biên độ tăng tuyến tính theo thời gian: đó là **cộng hưởng**. Đây là lí do binh lính được yêu cầu đi đều bước khi qua cầu thì phải phá nhịp, và kĩ sư luôn tính tần số riêng của công trình để tránh xa các tần số rung có thể gặp.

:::graph Cộng hưởng: nghiệm $x=\frac18\sin2t-\frac t4\cos2t$ dao động với biên độ lớn dần, nằm giữa hai đường thẳng $\pm\frac t4$
alt: Đường lượn sóng quanh trục hoành, biên độ tăng đều theo thời gian, bị kẹp giữa hai đường thẳng nét đứt đi qua gốc toạ độ với hệ số góc 1/4 và -1/4
x: -0.5..13
y: -3.5..3.5
plot: sin(2*x)/8-x*cos(2*x)/4 ; 0..12.5
plot: x/4 ; 0..12.5 ; dashed
plot: -x/4 ; 0..12.5 ; dashed
:::

## Phương pháp biến thiên hằng số

Khi vế phải không thuộc các dạng trên (chẳng hạn $\tan x$, $\frac1{\cos x}$, $\ln x$) hoặc hệ số không phải hằng số, ta dùng **biến thiên hằng số** (phương pháp Lagrange). Biết hệ nghiệm cơ bản $y_1,y_2$ của phương trình thuần nhất, ta tìm $y_p=C_1(x)y_1+C_2(x)y_2$ với
$$\begin{cases}C_1'y_1+C_2'y_2=0\\C_1'y_1'+C_2'y_2'=f(x)\end{cases}$$
Giải hệ bằng quy tắc Cramer, với $W=W(y_1,y_2)$:
$$C_1'=-\frac{y_2f}{W},\qquad C_2'=\frac{y_1f}{W}.$$
Nhớ rằng $f$ ở đây là vế phải khi hệ số của $y''$ bằng $1$.

:::example Biến thiên hằng số
Giải phương trình $y''+y=\dfrac1{\cos x}$ trên $\left(-\frac\pi2;\frac\pi2\right)$.

**Lời giải.** $y_1=\cos x$, $y_2=\sin x$, $W=1$. Ta có
$$C_1'=-\frac{\sin x}{\cos x},\quad C_2'=1\ \Rightarrow\ C_1=\ln(\cos x),\quad C_2=x.$$
Vậy $y_p=\cos x\ln(\cos x)+x\sin x$, và
$$y=C_1\cos x+C_2\sin x+\cos x\ln(\cos x)+x\sin x.$$
:::

## Các dạng bài thường gặp trong đề thi

Câu phương trình cấp hai không thuần nhất thường đáng $1{,}5$ đến $2$ điểm. Phần lớn điểm bị mất không phải ở tính toán, mà ở việc đoán sai dạng $y_p$ khi có cộng hưởng.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Vế phải đa thức, mũ, sin, côsin | $f=e^{\alpha x}\left[P\cos\beta x+Q\sin\beta x\right]$ | hệ số bất định; kiểm tra $\alpha+i\beta$ có là nghiệm đặc trưng không |
| Có cộng hưởng | $\alpha+i\beta$ trùng nghiệm đặc trưng | nhân thêm $x^s$ |
| Vế phải là tổng | $f=f_1+f_2$ khác họ | tìm $y_{p1}$, $y_{p2}$ riêng rồi cộng |
| Vế phải bất kì | $\tan x$, $\frac1{\sin x}$, $\frac{e^x}x$, … | biến thiên hằng số |
| Bài toán Cauchy | cho $y(x_0)$, $y'(x_0)$ | tìm nghiệm tổng quát đầy đủ rồi mới thay điều kiện |

:::example Nghiệm kép trùng vế phải (đề thi)
Giải phương trình $y''-2y'+y=e^x$.

**Lời giải.** $r^2-2r+1=0$ có nghiệm kép $r=1$, và $\alpha=1$ trùng nghiệm kép, nên $y_p=Ax^2e^x$. Thay vào (hoặc dùng $(y_p e^{-x})''=e^{-x}\left(y_p''-2y_p'+y_p\right)$) được $2A=1$, $A=\frac12$:
$$y=\left(C_1+C_2x+\frac{x^2}2\right)e^x.$$
:::

:::example Đa thức nhân hàm mũ (đề thi)
Giải phương trình $y''-y=xe^{2x}$.

**Lời giải.** Nghiệm thuần nhất $C_1e^x+C_2e^{-x}$; $\alpha=2$ không là nghiệm đặc trưng nên $y_p=(Ax+B)e^{2x}$. Ta có $y_p''=(4Ax+4A+4B)e^{2x}$, nên
$$y_p''-y_p=(3Ax+4A+3B)e^{2x}=xe^{2x}.$$
Suy ra $A=\frac13$, $B=-\frac49$. Vậy $y=C_1e^x+C_2e^{-x}+\left(\frac x3-\frac49\right)e^{2x}$.
:::

## Thuật ngữ

:::terms
- phương trình không thuần nhất | non-homogeneous equation
- nghiệm riêng | particular solution
- phương pháp hệ số bất định | method of undetermined coefficients
- phương pháp biến thiên hằng số | variation of parameters
- cộng hưởng | resonance
- dao động cưỡng bức | forced oscillation
- tần số riêng | natural frequency
- ngoại lực | external force, forcing term
:::

## Tóm tắt

- Nghiệm tổng quát = nghiệm tổng quát thuần nhất + một nghiệm riêng.
- Hệ số bất định: $y_p$ cùng họ với vế phải, nhân thêm $x^s$ với $s$ là bội của $\alpha+i\beta$ trong phương trình đặc trưng.
- Vế phải là tổng thì cộng các nghiệm riêng.
- Biến thiên hằng số: $C_1'=-\frac{y_2f}W$, $C_2'=\frac{y_1f}W$.
- Cộng hưởng: ngoại lực trùng tần số riêng làm biên độ tăng mãi.

## Luyện tập

Trước khi đoán $y_p$, bạn hãy viết nghiệm thuần nhất ra trước. Chỉ khi nhìn thấy nghiệm thuần nhất, bạn mới biết có cần nhân thêm $x$ hay không.

:::exercise
Giải phương trình $y''+y'-2y=2x$.

::hint
**Kiến thức:** vế phải đa thức, $0$ không là nghiệm đặc trưng.

**Gợi ý các bước:**
1. Nghiệm thuần nhất: $r=1$, $r=-2$.
2. $y_p=Ax+B$.

::solution
Thay $y_p=Ax+B$: $A-2Ax-2B=2x$, nên $A=-1$, $B=-\frac12$.

**Đáp số.** $y=C_1e^x+C_2e^{-2x}-x-\frac12$.
:::

:::exercise
Giải phương trình $y''-4y=e^{3x}$.

::hint
**Kiến thức:** $3$ không là nghiệm đặc trưng ($r=\pm2$).

**Gợi ý các bước:**
1. $y_p=Ae^{3x}$.
2. $9A-4A=1$.

::solution
$A=\frac15$.

**Đáp số.** $y=C_1e^{2x}+C_2e^{-2x}+\frac15e^{3x}$.
:::

:::exercise
Giải phương trình $y''-y'=2$.

::hint
**Kiến thức:** vế phải là hằng số ($\alpha=0$), nhưng $r=0$ là nghiệm đặc trưng.

**Gợi ý các bước:**
1. Nghiệm thuần nhất $C_1+C_2e^x$.
2. $y_p=Ax$.

::solution
Thay $y_p=Ax$: $0-A=2$, $A=-2$.

**Đáp số.** $y=C_1+C_2e^x-2x$.
:::

:::exercise
Giải phương trình $y''+9y=\cos3x$.

::hint
**Kiến thức:** cộng hưởng, $3i$ là nghiệm đặc trưng.

**Gợi ý các bước:**
1. $y_p=x(A\cos3x+B\sin3x)$.
2. Thay vào, so sánh hệ số.

::solution
$y_p''+9y_p=-6A\sin3x+6B\cos3x=\cos3x$, nên $A=0$, $B=\frac16$.

**Đáp số.** $y=C_1\cos3x+C_2\sin3x+\frac x6\sin3x$.
:::

:::exercise
Giải phương trình $y''+2y'+y=e^{-x}$.

::hint
**Kiến thức:** $-1$ là nghiệm kép.

**Gợi ý các bước:**
1. $y_p=Ax^2e^{-x}$.
2. $\left(y_pe^{x}\right)''=e^{x}\left(y_p''+2y_p'+y_p\right)$.

::solution
$\left(Ax^2\right)''=2A=1$, nên $A=\frac12$.

**Đáp số.** $y=\left(C_1+C_2x+\frac{x^2}2\right)e^{-x}$.
:::

:::exercise
Giải phương trình $y''+y=x+\sin x$.

::hint
**Kiến thức:** nguyên lí chồng chất.

**Gợi ý các bước:**
1. Với vế phải $x$: $y_{p1}=x$.
2. Với vế phải $\sin x$ (cộng hưởng): $y_{p2}=x(A\cos x+B\sin x)$.

::solution
$y_{p2}''+y_{p2}=-2A\sin x+2B\cos x=\sin x$, nên $A=-\frac12$, $B=0$.

**Đáp số.** $y=C_1\cos x+C_2\sin x+x-\frac x2\cos x$.
:::

:::exercise
Giải bài toán $y''-y=2e^x$, $y(0)=0$, $y'(0)=1$.

::hint
**Kiến thức:** $1$ là nghiệm đơn, $y_p=Axe^x$.

**Gợi ý các bước:**
1. Tìm $A$.
2. Viết nghiệm tổng quát rồi mới thay điều kiện đầu.

::solution
$y_p''-y_p=A(2+x)e^x-Axe^x=2Ae^x$, nên $A=1$. Nghiệm tổng quát $C_1e^x+C_2e^{-x}+xe^x$. Điều kiện đầu: $C_1+C_2=0$, $C_1-C_2+1=1$, nên $C_1=C_2=0$.

**Đáp số.** $y=xe^x$.
:::

:::exercise
Giải phương trình $y''+y=\tan x$ trên $\left(-\frac\pi2;\frac\pi2\right)$.

::hint
**Kiến thức:** biến thiên hằng số, $W=1$.

**Gợi ý các bước:**
1. $C_1'=-\sin x\tan x$, $C_2'=\cos x\tan x=\sin x$.
2. $\int\frac{\sin^2x}{\cos x}dx=\int\left(\frac1{\cos x}-\cos x\right)dx$.

::solution
$C_2=-\cos x$; $C_1=-\ln\left\lvert\frac1{\cos x}+\tan x\right\rvert+\sin x$. Do đó
$$y_p=\cos x\left(\sin x-\ln\left\lvert\tfrac1{\cos x}+\tan x\right\rvert\right)-\sin x\cos x=-\cos x\ln\left\lvert\tfrac1{\cos x}+\tan x\right\rvert.$$

**Đáp số.** $y=C_1\cos x+C_2\sin x-\cos x\ln\left\lvert\frac1{\cos x}+\tan x\right\rvert$.
:::

:::exercise Vận dụng
Một lò xo không cản có tần số riêng $2$, chịu ngoại lực $3\cos t$: $x''+4x=3\cos t$, $x(0)=0$, $x'(0)=0$. Tìm $x(t)$ và tính $x(\pi)$. Vì sao ở đây không có cộng hưởng?

::hint
**Kiến thức:** $i$ không là nghiệm đặc trưng ($r=\pm2i$).

**Gợi ý các bước:**
1. $x_p=A\cos t$, $3A=3$.
2. Thay điều kiện đầu vào $C_1\cos2t+C_2\sin2t+\cos t$.

::solution
$A=1$. $x=C_1\cos2t+C_2\sin2t+\cos t$; $x(0)=C_1+1=0$, $x'(0)=2C_2=0$. Vậy $x=\cos t-\cos2t$, và $x(\pi)=-1-1=-2$.

Không có cộng hưởng vì tần số ngoại lực ($1$) khác tần số riêng ($2$): nghiệm luôn bị chặn, $\lvert x\rvert\leq2$.

**Đáp số.** $x=\cos t-\cos2t$, $x(\pi)=-2$.
:::

:::exercise Thử thách
Giải phương trình Euler không thuần nhất $x^2y''-2xy'+2y=x^3$ với $x>0$.

::hint
**Kiến thức:** phương trình thuần nhất là phương trình Euler; nghiệm riêng có thể thử dạng $Ax^3$.

**Gợi ý các bước:**
1. $m(m-1)-2m+2=0$ cho $m=1$, $m=2$.
2. Thay $y_p=Ax^3$.

::solution
Nghiệm thuần nhất $C_1x+C_2x^2$. Thay $y_p=Ax^3$: $6Ax^3-6Ax^3+2Ax^3=x^3$, nên $A=\frac12$.

Bạn cũng có thể kiểm tra bằng biến thiên hằng số. Chia phương trình cho $x^2$ để hệ số của $y''$ bằng $1$, vế phải thành $f=x$. Với $y_1=x$, $y_2=x^2$, $W=x^2$: $C_1'=-\frac{x^2\cdot x}{x^2}=-x$, $C_2'=\frac{x\cdot x}{x^2}=1$, nên $C_1=-\frac{x^2}2$, $C_2=x$ và $y_p=-\frac{x^3}2+x^3=\frac{x^3}2$. Hai cách khớp nhau. Bước chia cho $x^2$ là chỗ dễ quên nhất: quên nó, bạn sẽ dùng nhầm $f=x^3$.

**Đáp số.** $y=C_1x+C_2x^2+\frac{x^3}2$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Dạng nghiệm riêng của $y''-y=x^2$ là
A. $Ax^2+Bx+C$.
B. $Ax^2$.
C. $x\left(Ax^2+Bx+C\right)$.
D. $Ae^x$.
::key A
$0$ không là nghiệm đặc trưng ($r=\pm1$), nên $y_p$ là đa thức bậc $2$ đầy đủ.

::mc TH
Dạng nghiệm riêng của $y''-y=e^x$ là
A. $Ae^x$.
B. $Ax^2e^x$.
C. $Axe^x$.
D. $(Ax+B)e^x$.
::key C
$1$ là nghiệm đơn của $r^2-1=0$.

::mc TH
Dạng nghiệm riêng của $y''+4y=\cos2x$ là
A. $A\cos2x$.
B. $A\cos2x+B\sin2x$.
C. $Ax\cos2x$.
D. $x(A\cos2x+B\sin2x)$.
::key D
$2i$ là nghiệm đặc trưng, cần nhân $x$ và đủ cả sin, côsin.

::mc VD
Dạng nghiệm riêng của $y''+y'=x$ là
A. $x(Ax+B)$.
B. $Ax+B$.
C. $Ax$.
D. $x^2(Ax+B)$.
::key A
$r=0$ là nghiệm đơn của $r^2+r=0$.

::tf NB TH TH VD
Cho phương trình $y''-4y=8$. Xét tính đúng sai của các mệnh đề sau:
a) $y_p=-2$ là một nghiệm riêng.
b) Nghiệm tổng quát là $C_1e^{2x}+C_2e^{-2x}-2$.
c) Hàm hằng $y=-2$ thoả phương trình.
d) Nghiệm thoả $y(0)=0$, $y'(0)=0$ là $y=2e^{2x}-2$.
::key Đ Đ Đ S
a), b), c) Đúng. d) Sai: nghiệm đúng là $y=e^{2x}+e^{-2x}-2$; hàm $2e^{2x}-2$ có $y'(0)=4$.

::sa TH
Phương trình $y''+y=3$ có một nghiệm riêng là hàm hằng $y=c$. Tìm $c$.
::key 3
$0+c=3$.

::sa VD
Cho $y''-y=2e^x$, $y(0)=0$, $y'(0)=1$. Tính $y(1)$, làm tròn đến hàng phần trăm.
::key 2,72
$y=xe^x$, $y(1)=e\approx2{,}72$.
:::
