---
title: Phương trình vi phân, tờ công thức ôn thi
description: Các công thức cần thuộc của Phương trình vi phân trên một trang: phương trình cấp một, phương trình tuyến tính cấp hai, hệ phương trình và biến đổi Laplace.
minutes: 15
type: pack
---

Trang này gom các công thức và cách nhận dạng quan trọng nhất của học phần Phương trình vi phân, theo đúng thứ tự các bài trong khoá. Với môn này, thuộc công thức chưa đủ: điều quyết định là **nhận dạng đúng** phương trình trước khi bắt tay vào giải, vì mỗi dạng có một con đường riêng.

Khi ôn, bạn hãy để ý bảng dạng nghiệm riêng ở mục phương trình cấp hai. Phần lớn điểm bị mất trong đề thi nằm ở thừa số $x^s$ khi vế phải trùng nghiệm đặc trưng.

## Phương trình cấp một

| Dạng | Nhận dạng | Cách giải |
|---|---|---|
| Tách biến | $y'=f(x)g(y)$ | $\int\frac{dy}{g(y)}=\int f(x)\,dx+C$; kiểm tra nghiệm $g(y)=0$ |
| Đưa về tách biến | $y'=f(ax+by+c)$ | đặt $u=ax+by+c$ |
| Đẳng cấp | $y'=f\left(\frac yx\right)$ | đặt $y=ux$, $y'=u+xu'$ |
| Tuyến tính | $y'+p(x)y=q(x)$ | $\mu=e^{\int p\,dx}$, $(\mu y)'=\mu q$ |
| Bernoulli | $y'+py=qy^\alpha$ | đặt $z=y^{1-\alpha}$ |
| Vi phân toàn phần | $M\,dx+N\,dy=0$, $M_y=N_x$ | tìm $F$ với $F_x=M$, $F_y=N$; đáp số $F=C$ |

- Thừa số tích phân: $\frac{M_y-N_x}N=g(x)$ thì $\mu=e^{\int g\,dx}$; $\frac{N_x-M_y}M=h(y)$ thì $\mu=e^{\int h\,dy}$.
- Mô hình: làm nguội $T=T_m+(T_0-T_m)e^{-kt}$; logistic $P=\frac K{1+Ae^{-rt}}$, $A=\frac{K-P_0}{P_0}$.

## Phương trình tuyến tính cấp hai

- Nghiệm tổng quát = nghiệm tổng quát thuần nhất + một nghiệm riêng.
- $W(y_1,y_2)=y_1y_2'-y_1'y_2\neq0$ thì $y_1,y_2$ là hệ nghiệm cơ bản.
- Hạ cấp: $y_2=y_1\int\frac{e^{-\int p\,dx}}{y_1^2}dx$. Phương trình Euler $x^2y''+axy'+by=0$: thử $y=x^m$.

| Nghiệm của $r^2+ar+b=0$ | Nghiệm của $y''+ay'+by=0$ |
|---|---|
| $r_1\neq r_2$ thực | $C_1e^{r_1x}+C_2e^{r_2x}$ |
| kép $r$ | $(C_1+C_2x)e^{rx}$ |
| $\alpha\pm i\beta$ | $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ |

| Vế phải $f(x)$ | Dạng nghiệm riêng $y_p$ |
|---|---|
| $e^{\alpha x}P_n(x)$ | $x^se^{\alpha x}R_n(x)$, $s$ là bội của $\alpha$ trong phương trình đặc trưng |
| $e^{\alpha x}(P\cos\beta x+Q\sin\beta x)$ | $x^se^{\alpha x}(R\cos\beta x+S\sin\beta x)$, $s$ là bội của $\alpha+i\beta$ |

- Biến thiên hằng số: $C_1'=-\frac{y_2f}W$, $C_2'=\frac{y_1f}W$ (hệ số của $y''$ bằng $1$).
- Lò xo $mx''+cx'+kx=0$: $c^2<4mk$ cản yếu, $=$ tới hạn, $>$ cản mạnh. Cộng hưởng khi ngoại lực có tần số riêng $\sqrt{k/m}$.

## Hệ phương trình tuyến tính

- $\mathbf x'=A\mathbf x$: trị riêng thực phân biệt cho $\mathbf x=C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}$.
- Trị riêng phức: lấy phần thực và phần ảo của $\mathbf ve^{\lambda t}$. Trị riêng kép thiếu véc-tơ riêng: khử ẩn.
- Phương pháp khử: rút một ẩn từ một phương trình, thay vào phương trình kia.
- Mọi trị riêng có phần thực âm thì mọi nghiệm tiến về $\mathbf0$.

## Phép biến đổi Laplace

| $f(t)$ | $F(s)$ | $f(t)$ | $F(s)$ |
|---|---|---|---|
| $1$ | $\frac1s$ | $\sin bt$ | $\frac b{s^2+b^2}$ |
| $t^n$ | $\frac{n!}{s^{n+1}}$ | $\cos bt$ | $\frac s{s^2+b^2}$ |
| $e^{at}$ | $\frac1{s-a}$ | $t^ne^{at}$ | $\frac{n!}{(s-a)^{n+1}}$ |

- $\mathcal L\{y'\}=sY-y(0)$, $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.
- $\mathcal L\{e^{at}f\}=F(s-a)$; $\mathcal L\{u_a(t)f(t-a)\}=e^{-as}F(s)$; $\mathcal L\{tf\}=-F'(s)$.

## Tự kiểm tra nhanh

:::quiz
::mc NB
Thừa số tích phân của phương trình $y'+\frac2xy=x$ ($x>0$) là
A. $x^2$.
B. $e^{2x}$.
C. $\frac1{x^2}$.
D. $2x$.
::key A
$e^{\int\frac2x\,dx}=e^{2\ln x}=x^2$.

::mc TH
Dạng nghiệm riêng của $y''-4y'+4y=e^{2x}$ là
A. $Ae^{2x}$.
B. $Axe^{2x}$.
C. $(Ax+B)e^{2x}$.
D. $Ax^2e^{2x}$.
::key D
$2$ là nghiệm kép của $r^2-4r+4=0$, nên $s=2$.

::mc TH
Biến đổi Laplace ngược của $\dfrac{s}{s^2+9}$ là
A. $\sin3t$.
B. $\cos3t$.
C. $\frac13\sin3t$.
D. $e^{3t}$.
::key B
Tra bảng với $b=3$.

::sa TH
Nghiệm của $y'=2y$, $y(0)=3$ có giá trị $y(0{,}5)$ bằng bao nhiêu (làm tròn đến hàng phần trăm)?
::key 8,15
$y=3e^{2x}$, $y(0{,}5)=3e\approx8{,}15$.

::sa VD
Phương trình $x''+cx'+16x=0$ ứng với cản tới hạn khi $c$ bằng bao nhiêu?
::key 8
$c^2=4\cdot16=64$.
:::
