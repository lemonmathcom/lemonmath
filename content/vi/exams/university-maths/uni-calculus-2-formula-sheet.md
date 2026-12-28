---
title: Giải tích 2, tờ công thức ôn thi
description: Các công thức cần thuộc của Giải tích 2 trên một trang: tiếp diện, độ cong, tích phân bội, các hệ toạ độ, tích phân đường, tích phân mặt và lí thuyết trường.
minutes: 15
type: pack
---

Trang này gom các công thức quan trọng nhất của học phần Giải tích 2, theo đúng thứ tự các bài trong khoá. Học phần này có nhiều công thức trông giống nhau, nên điều quan trọng không chỉ là thuộc mà còn là phân biệt: khi nào nhân $r$, khi nào nhân $\rho^2\sin\theta$, khi nào cận đi từ điểm đầu đến điểm cuối, khi nào mặt phải lấy phía ngoài.

Khi ôn, hãy để ý mục cuối cùng: bảng "bốn công thức lớn" nối tích phân trên biên với tích phân bên trong. Gần như mọi câu khó ở cuối đề đều quay về một trong bốn công thức ấy.

## Ứng dụng hình học

- Đường cong $\vec r(t)$: tiếp tuyến có vectơ chỉ phương $\vec r\,'(t_0)$; pháp diện nhận $\vec r\,'(t_0)$ làm pháp tuyến.
- Mặt $F(x,y,z)=0$: tiếp diện $F'_x(M_0)(x-x_0)+F'_y(M_0)(y-y_0)+F'_z(M_0)(z-z_0)=0$.
- Mặt $z=f(x,y)$: tiếp diện $z-z_0=f'_x(x-x_0)+f'_y(y-y_0)$.
- Giao tuyến hai mặt: vectơ chỉ phương $\nabla F\times\nabla G$.
- Độ cong: $k=\dfrac{\lvert y''\rvert}{(1+y'^2)^{3/2}}$; $k=\dfrac{\lvert x'y''-x''y'\rvert}{(x'^2+y'^2)^{3/2}}$; $k=\dfrac{\lvert\vec r\,'\times\vec r\,''\rvert}{\lvert\vec r\,'\rvert^3}$; $R=\frac1k$.
- Hình bao của họ $F(x,y,c)=0$: khử $c$ từ $F=0$, $F'_c=0$.

## Tích phân kép

- Dạng I: $\displaystyle\iint_Df=\int_a^bdx\int_{\varphi_1(x)}^{\varphi_2(x)}f\,dy$; dạng II: $\displaystyle\int_c^ddy\int_{\psi_1(y)}^{\psi_2(y)}f\,dx$.
- Đổi thứ tự: vẽ miền từ các cận, mô tả lại theo biến kia.
- Đổi biến: $dx\,dy=\lvert J\rvert\,du\,dv$, $J=\dfrac{\partial(x,y)}{\partial(u,v)}=1\Big/\dfrac{\partial(u,v)}{\partial(x,y)}$.
- Toạ độ cực: $x=r\cos\varphi$, $y=r\sin\varphi$, $dx\,dy=r\,dr\,d\varphi$.
- $x^2+y^2\leq2ax$: $r\leq2a\cos\varphi$, $\varphi\in\left[-\frac\pi2;\frac\pi2\right]$; $x^2+y^2\leq2ay$: $r\leq2a\sin\varphi$, $\varphi\in[0;\pi]$.
- Elip: $x=ar\cos\varphi$, $y=br\sin\varphi$, $J=abr$.
- $\int_{-\infty}^{+\infty}e^{-x^2}dx=\sqrt\pi$.

## Tích phân bội ba

- $\displaystyle\iiint_Vf=\iint_D\left(\int_{z_1(x,y)}^{z_2(x,y)}f\,dz\right)dx\,dy$, $D$ là hình chiếu lên $Oxy$.
- Toạ độ trụ: $x=r\cos\varphi$, $y=r\sin\varphi$, $z=z$, $J=r$.
- Toạ độ cầu: $x=\rho\sin\theta\cos\varphi$, $y=\rho\sin\theta\sin\varphi$, $z=\rho\cos\theta$, $J=\rho^2\sin\theta$.
- Mặt nón $z=\sqrt{x^2+y^2}$ là $\theta=\frac\pi4$. Thể tích khối cầu $\frac43\pi R^3$.
- Khối lượng $m=\iiint\mu$; trọng tâm $\bar z=\frac1m\iiint z\mu$.

## Tích phân phụ thuộc tham số

- $f$, $f'_y$ liên tục: $\dfrac{d}{dy}\displaystyle\int_a^bf(x,y)\,dx=\int_a^bf'_y(x,y)\,dx$.
- Leibniz: $\dfrac{d}{dy}\displaystyle\int_{a(y)}^{b(y)}f\,dx=\int_{a(y)}^{b(y)}f'_y\,dx+f(b,y)b'-f(a,y)a'$.
- $\Gamma(p)=\int_0^{+\infty}x^{p-1}e^{-x}dx$, $\Gamma(n+1)=n!$, $\Gamma\left(\frac12\right)=\sqrt\pi$.
- $B(p,q)=\int_0^1x^{p-1}(1-x)^{q-1}dx=\dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$; $\displaystyle\int_0^{\pi/2}\sin^{2p-1}x\cos^{2q-1}x\,dx=\frac12B(p,q)$.

## Tích phân đường

| | Loại một $\int_Cf\,ds$ | Loại hai $\int_CP\,dx+Q\,dy$ |
|---|---|---|
| Ý nghĩa | khối lượng dây, độ dài | công của lực |
| Cách tính | $ds=\sqrt{x'^2+y'^2}\,dt$ | $\int_{t_A}^{t_B}(Px'+Qy')\,dt$ |
| Cận | cận dưới nhỏ hơn cận trên | từ điểm đầu đến điểm cuối |
| Đổi chiều | không đổi | đổi dấu |

- $ds$: $\sqrt{1+y'^2}\,dx$ cho $y=y(x)$; $\sqrt{r^2+r'^2}\,d\varphi$ cho $r=r(\varphi)$.
- Không phụ thuộc đường đi (miền đơn liên) khi và chỉ khi $P'_y=Q'_x$; khi đó $\int_A^B=u(B)-u(A)$ với $du=P\,dx+Q\,dy$.

## Tích phân mặt

- Loại một: $dS=\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy$; diện tích mặt $\iint_SdS$.
- Loại hai: $\iint_SR\,dx\,dy=\pm\iint_DR\big(x,y,z(x,y)\big)dx\,dy$, dấu $+$ cho phía trên; đổi phía thì đổi dấu.

## Lí thuyết trường

- $\dfrac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\vec l_0$; tăng nhanh nhất theo $\operatorname{grad}u$, tốc độ $\lvert\operatorname{grad}u\rvert$.
- $\operatorname{div}\vec F=P'_x+Q'_y+R'_z$; $\operatorname{rot}\vec F=\left(R'_y-Q'_z;\ P'_z-R'_x;\ Q'_x-P'_y\right)$.
- Trường thế: $\operatorname{rot}\vec F=\vec0$; trường ống: $\operatorname{div}\vec F=0$; điều hoà: cả hai, $\Delta u=0$.
- $\operatorname{rot}(\operatorname{grad}u)=\vec0$, $\operatorname{div}(\operatorname{rot}\vec F)=0$.

## Bốn công thức lớn

| Công thức | Nội dung | Điều kiện cần kiểm tra |
|---|---|---|
| Newton–Leibniz cho trường thế | $\int_A^B\nabla u\cdot d\vec r=u(B)-u(A)$ | $\operatorname{rot}\vec F=\vec0$, miền đơn liên |
| Green | $\oint_CP\,dx+Q\,dy=\iint_D(Q'_x-P'_y)$ | $C$ kín, hướng dương, không có điểm kì dị trong $D$ |
| Gauss–Ostrogradsky | $\iint_S\vec F\cdot\vec n\,dS=\iiint_V\operatorname{div}\vec F$ | $S$ kín, phía ngoài |
| Stokes | $\oint_C\vec F\cdot d\vec r=\iint_S\operatorname{rot}\vec F\cdot\vec n\,dS$ | hướng $C$ và phía $S$ theo quy tắc bàn tay phải |

## Tự kiểm tra nhanh

:::quiz
::mc NB
Trong toạ độ cầu, $dx\,dy\,dz$ được thay bằng
A. $\rho\,d\rho\,d\theta\,d\varphi$.
B. $\rho^2\cos\theta\,d\rho\,d\theta\,d\varphi$.
C. $\rho^2\sin\theta\,d\rho\,d\theta\,d\varphi$.
D. $r\,dr\,d\varphi\,dz$.
::key C
Định thức Jacobi của toạ độ cầu là $\rho^2\sin\theta$.

::mc TH
$\displaystyle\iint_{x^2+y^2\leq2x}\left(x^2+y^2\right)dx\,dy$ bằng
A. $\frac{3\pi}2$.
B. $2\pi$.
C. $\pi$.
D. $\frac{\pi}2$.
::key A
$\int_{-\pi/2}^{\pi/2}d\varphi\int_0^{2\cos\varphi}r^3dr=\int4\cos^4\varphi\,d\varphi=\frac{3\pi}2$.

::mc TH
Với $C$ là elip $\frac{x^2}4+\frac{y^2}9=1$ theo hướng dương, $\displaystyle\oint_C-y\,dx+x\,dy$ bằng
A. $6\pi$.
B. $36\pi$.
C. $13\pi$.
D. $12\pi$.
::key D
Theo Green bằng $2$ lần diện tích $6\pi$.

::sa TH
Tính $\Gamma(5)$.
::key 24
$4!=24$.

::sa VD
Tính thông lượng ra ngoài của $\vec F=(x,y,z)$ qua biên hình lập phương $[0;2]^3$.
::key 24
$\operatorname{div}\vec F=3$, thể tích $8$, thông lượng $24$.
:::
