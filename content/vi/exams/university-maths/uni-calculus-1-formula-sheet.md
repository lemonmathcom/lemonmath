---
title: Giải tích 1, tờ công thức ôn thi
description: Mọi công thức cần thuộc của Giải tích 1 trên một trang, kèm điều kiện áp dụng và các lỗi hay gặp, để in ra dán góc học tập trước kì thi cuối kì.
minutes: 15
type: pack
---

Trang này gom mọi công thức của Giải tích 1, từ giới hạn đến cực trị hàm nhiều biến, theo đúng thứ tự các bài trong khoá. Mỗi công thức đi kèm điều kiện áp dụng, vì phần lớn điểm bị trừ trong bài thi đến từ việc dùng đúng công thức nhưng sai chỗ. Bạn có thể in ra, và mỗi tối đọc lại một mục trước khi làm bài tập.

Một lời khuyên nhỏ: đừng chỉ học thuộc. Với mỗi dòng, hãy tự hỏi "công thức này đến từ đâu?". Nếu trả lời được, bạn sẽ không còn sợ quên trong phòng thi.

## Giới hạn và vô cùng bé tương đương

- Giới hạn cơ bản: $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$, $\displaystyle\lim_{x\to\infty}\left(1+\frac1x\right)^x=e$, $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{x}=1$, $\displaystyle\lim_{x\to0}\frac{e^x-1}{x}=1$.
- Khi $x\to0$: $\sin x\sim x$, $\tan x\sim x$, $\arcsin x\sim x$, $\arctan x\sim x$, $1-\cos x\sim\dfrac{x^2}2$, $\ln(1+x)\sim x$, $e^x-1\sim x$, $a^x-1\sim x\ln a$, $(1+x)^\alpha-1\sim\alpha x$.
- Chỉ thay tương đương trong **tích và thương**, không thay trong tổng hay hiệu.
- Khi $x\to+\infty$: $\ln x$ tăng chậm hơn mọi $x^\alpha$ ($\alpha>0$), và $x^\alpha$ tăng chậm hơn mọi $a^x$ ($a>1$).
- Dạng $1^\infty$: $\lim u^v=e^{\lim v(u-1)}$ khi $u\to1$, $v\to\infty$.
- $f$ liên tục tại $x_0$ khi $\lim_{x\to x_0}f(x)=f(x_0)$. Hàm liên tục trên đoạn $[a;b]$ thì bị chặn, đạt giá trị lớn nhất, nhỏ nhất và mọi giá trị trung gian.

## Đạo hàm và vi phân

| Hàm số | Đạo hàm | Hàm số | Đạo hàm |
|---|---|---|---|
| $x^\alpha$ | $\alpha x^{\alpha-1}$ | $\arcsin x$ | $\dfrac1{\sqrt{1-x^2}}$ |
| $a^x$ | $a^x\ln a$ | $\arccos x$ | $-\dfrac1{\sqrt{1-x^2}}$ |
| $\log_ax$ | $\dfrac1{x\ln a}$ | $\arctan x$ | $\dfrac1{1+x^2}$ |
| $\tan x$ | $\dfrac1{\cos^2x}$ | $\operatorname{arccot}x$ | $-\dfrac1{1+x^2}$ |
| $\cot x$ | $-\dfrac1{\sin^2x}$ | $\sinh x$, $\cosh x$ | $\cosh x$, $\sinh x$ |

- Hàm ngược: $(f^{-1})'(y_0)=\dfrac1{f'(x_0)}$ với $y_0=f(x_0)$, $f'(x_0)\neq0$.
- Hàm cho bởi tham số $x=x(t)$, $y=y(t)$: $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$.
- Hàm dạng $u^v$: lấy logarit, $(u^v)'=u^v\left(v'\ln u+\dfrac{vu'}u\right)$.
- Công thức Leibniz: $(uv)^{(n)}=\displaystyle\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$.
- Vi phân $dy=f'(x)\,dx$; xấp xỉ $f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$.

## Định lí giá trị trung bình và L'Hôpital

- **Rolle:** $f$ liên tục trên $[a;b]$, khả vi trên $(a;b)$, $f(a)=f(b)$ thì có $c\in(a;b)$ với $f'(c)=0$.
- **Lagrange:** cùng điều kiện liên tục, khả vi thì có $c$ với $f(b)-f(a)=f'(c)(b-a)$.
- **Cauchy:** thêm $g'(x)\neq0$ thì có $c$ với $\dfrac{f(b)-f(a)}{g(b)-g(a)}=\dfrac{f'(c)}{g'(c)}$.
- **L'Hôpital:** chỉ dùng cho dạng $\frac00$ hoặc $\frac\infty\infty$, và cần giới hạn $\lim\frac{f'}{g'}$ tồn tại. Các dạng $0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$, $\infty^0$ phải biến đổi về hai dạng trên trước.

## Khai triển Maclaurin (khi $x\to0$)

- $e^x=1+x+\dfrac{x^2}{2!}+\dots+\dfrac{x^n}{n!}+o(x^n)$.
- $\sin x=x-\dfrac{x^3}{3!}+\dfrac{x^5}{5!}-\dots+o(x^{2n})$, $\cos x=1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}-\dots+o(x^{2n+1})$.
- $\ln(1+x)=x-\dfrac{x^2}2+\dfrac{x^3}3-\dots+(-1)^{n-1}\dfrac{x^n}n+o(x^n)$.
- $(1+x)^\alpha=1+\alpha x+\dfrac{\alpha(\alpha-1)}{2!}x^2+\dots+o(x^n)$; riêng $\dfrac1{1-x}=1+x+x^2+\dots+x^n+o(x^n)$.
- $\arctan x=x-\dfrac{x^3}3+\dfrac{x^5}5-\dots$
- Taylor tại $x_0$: $f(x)=\displaystyle\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+R_n$, phần dư Lagrange $R_n=\dfrac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$.

## Khảo sát hàm số

- $f'$ đổi dấu từ $+$ sang $-$ tại $x_0$: cực đại; từ $-$ sang $+$: cực tiểu. Hoặc $f'(x_0)=0$, $f''(x_0)<0$: cực đại; $f''(x_0)>0$: cực tiểu.
- $f''>0$: hàm lồi, đồ thị cong lên và nằm trên tiếp tuyến; $f''<0$: hàm lõm, đồ thị cong xuống; $f''$ đổi dấu: điểm uốn. Một số sách dùng hai chữ này theo nghĩa ngược lại, nên hãy nói rõ dấu của $f''$.
- Tiệm cận đứng $x=x_0$ khi $f\to\pm\infty$; tiệm cận ngang $y=b$ khi $f\to b$ ở vô cực; tiệm cận xiên $y=ax+b$ với $a=\lim\dfrac{f(x)}x$, $b=\lim\big(f(x)-ax\big)$.

## Nguyên hàm

- $\displaystyle\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa+C$, $\displaystyle\int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C$.
- $\displaystyle\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C$, $\displaystyle\int\frac{dx}{\sqrt{x^2+k}}=\ln\left|x+\sqrt{x^2+k}\right|+C$.
- $\displaystyle\int\frac{dx}{\cos^2x}=\tan x+C$, $\displaystyle\int\frac{dx}{\sin^2x}=-\cot x+C$.
- Từng phần: $\int u\,dv=uv-\int v\,du$. Chọn $u$ là hàm dễ đạo hàm "đơn giản đi": logarit, lượng giác ngược, đa thức.
- Phân thức hữu tỉ: chia đa thức nếu bậc tử $\geq$ bậc mẫu, rồi tách thành phân thức đơn giản $\dfrac A{(x-a)^k}$, $\dfrac{Mx+N}{(x^2+px+q)^k}$.
- Đổi biến cho căn: $\sqrt{a^2-x^2}$ đặt $x=a\sin t$; $\sqrt{a^2+x^2}$ đặt $x=a\tan t$. Hàm hữu tỉ của $\sin x$, $\cos x$: đặt $t=\tan\dfrac x2$.

## Tích phân xác định và ứng dụng

- Newton–Leibniz: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$. Cận biến thiên: $\left(\displaystyle\int_a^{u(x)}f(t)\,dt\right)'=f(u(x))\,u'(x)$.
- Diện tích: $S=\displaystyle\int_a^b|f(x)-g(x)|\,dx$; trong toạ độ cực $S=\dfrac12\displaystyle\int_\alpha^\beta r^2(\varphi)\,d\varphi$.
- Độ dài cung: $\ell=\displaystyle\int_a^b\sqrt{1+f'(x)^2}\,dx$, với tham số $\ell=\displaystyle\int\sqrt{x'(t)^2+y'(t)^2}\,dt$.
- Thể tích quay quanh $Ox$: $V=\pi\displaystyle\int_a^bf^2(x)\,dx$; quay quanh $Oy$ (phương pháp vỏ trụ): $V=2\pi\displaystyle\int_a^bx|f(x)|\,dx$ với $0\leq a<b$.
- Diện tích mặt tròn xoay quanh $Ox$: $S=2\pi\displaystyle\int_a^b|f(x)|\sqrt{1+f'(x)^2}\,dx$.

## Tích phân suy rộng

- $\displaystyle\int_1^{+\infty}\frac{dx}{x^p}$ hội tụ khi và chỉ khi $p>1$; $\displaystyle\int_0^1\frac{dx}{x^p}$ hội tụ khi và chỉ khi $p<1$.
- So sánh: $0\leq f\leq g$ thì $\int g$ hội tụ kéo theo $\int f$ hội tụ.
- Tương đương: $f,g>0$ và $\lim\frac fg=k\in(0;+\infty)$ thì hai tích phân cùng hội tụ hoặc cùng phân kì.
- $\int|f|$ hội tụ thì $\int f$ hội tụ (hội tụ tuyệt đối).

## Hàm nhiều biến

- Vi phân toàn phần: $dz=z'_x\,dx+z'_y\,dy$; xấp xỉ $\Delta z\approx dz$.
- Hàm hợp $z=f(x(t),y(t))$: $\dfrac{dz}{dt}=f'_x\,x'(t)+f'_y\,y'(t)$.
- Hàm ẩn $F(x,y)=0$: $y'=-\dfrac{F'_x}{F'_y}$.
- Gradient $\nabla f=(f'_x,f'_y)$; đạo hàm theo hướng vectơ đơn vị $u$: $D_uf=\nabla f\cdot u$, lớn nhất theo hướng $\nabla f$.
- Cực trị tự do: giải $f'_x=f'_y=0$; với $A=f''_{xx}$, $B=f''_{xy}$, $C=f''_{yy}$, $\Delta=AC-B^2$: $\Delta>0$, $A>0$ cực tiểu; $\Delta>0$, $A<0$ cực đại; $\Delta<0$ không có cực trị; $\Delta=0$ xét riêng.
- Cực trị có điều kiện $g(x,y)=0$: giải $\nabla f=\lambda\nabla g$ cùng với $g=0$.

## Tự kiểm tra nhanh

:::quiz
::mc NB
Khi $x\to0$, vô cùng bé nào tương đương với $1-\cos2x$?
A. $2x$.
B. $2x^2$.
C. $x^2$.
D. $4x^2$.
::key B
$1-\cos u\sim\frac{u^2}2$ với $u=2x$ cho $\frac{4x^2}2=2x^2$.

::mc TH
Tích phân suy rộng nào sau đây hội tụ?
A. $\displaystyle\int_1^{+\infty}\frac{dx}{\sqrt x}$.
B. $\displaystyle\int_0^1\frac{dx}{x^2}$.
C. $\displaystyle\int_1^{+\infty}\frac{dx}{x\sqrt x}$.
D. $\displaystyle\int_1^{+\infty}\frac{dx}x$.
::key C
$\frac1{x\sqrt x}=x^{-3/2}$ với $p=\frac32>1$.

::mc TH
Hệ số của $x^3$ trong khai triển Maclaurin của $e^x\sin x$ là
A. $\frac13$.
B. $\frac16$.
C. $\frac12$.
D. $0$.
::key A
$(1+x+\frac{x^2}2)(x-\frac{x^3}6)$ có hệ số $x^3$ là $\frac12-\frac16=\frac13$.

::sa TH
Tính $\displaystyle\lim_{x\to0}\frac{\ln(1+3x)}{\sin x}$.
::key 3
$\ln(1+3x)\sim3x$ và $\sin x\sim x$.

::sa VD
Hàm $f(x;y)=x^2+y^2-2x+4y$ đạt cực tiểu tại $(1;-2)$. Tìm giá trị cực tiểu.
::key -5
$f(1;-2)=1+4-2-8=-5$.
:::
