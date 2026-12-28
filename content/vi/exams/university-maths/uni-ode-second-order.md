---
title: Phương trình tuyến tính cấp hai thuần nhất
description: Cấu trúc nghiệm, định thức Wronski, phương trình hệ số hằng và phương trình đặc trưng, hạ cấp, phương trình Euler và dao động tự do có cản.
minutes: 60
---

:::goals
- Hiểu cấu trúc nghiệm của phương trình tuyến tính cấp hai thuần nhất và vai trò của định thức Wronski.
- Giải phương trình hệ số hằng bằng phương trình đặc trưng trong cả ba trường hợp nghiệm.
- Tìm nghiệm thứ hai bằng phương pháp hạ cấp khi đã biết một nghiệm.
- Giải phương trình Euler và mô tả dao động tự do của lò xo có cản.
:::

Định luật thứ hai của Newton $F=ma$ nói về gia tốc, tức đạo hàm cấp hai của vị trí. Vì thế rất nhiều chuyển động trong vật lí và kĩ thuật được mô tả bằng phương trình vi phân cấp hai: một quả nặng treo trên lò xo, một con lắc, dòng điện trong mạch có cuộn cảm và tụ điện. Điều kì diệu là chỉ một phương trình $my''+cy'+ky=0$ đã chứa đủ ba kiểu hành vi: dao động mãi, dao động tắt dần, và trở về cân bằng mà không dao động.

Bài này cho bạn một công cụ gọn đến bất ngờ: với phương trình hệ số hằng, việc giải phương trình vi phân quy về giải một phương trình bậc hai đại số. Số phức bạn học ở bài Cầu nối sẽ làm việc thật sự ở đây, khi nghiệm phức của phương trình đặc trưng biến thành các hàm sin và côsin.

:::note Bài này trong đề cương
Ứng với phần phương trình vi phân tuyến tính cấp hai trong Giải tích 3 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.03, phần dao động.
:::

## Cấu trúc nghiệm

:::definition Phương trình tuyến tính cấp hai
Phương trình **tuyến tính cấp hai** có dạng $y''+p(x)y'+q(x)y=f(x)$. Khi $f\equiv0$ ta gọi là **thuần nhất**:
$$y''+p(x)y'+q(x)y=0.\qquad(1)$$
:::

Nếu $y_1,y_2$ là nghiệm của (1) thì mọi tổ hợp $C_1y_1+C_2y_2$ cũng là nghiệm: đó là **nguyên lí chồng chất**. Câu hỏi là khi nào tổ hợp ấy cho **mọi** nghiệm.

:::definition Định thức Wronski
Định thức Wronski của hai hàm $y_1,y_2$ là
$$W(y_1,y_2)=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}=y_1y_2'-y_1'y_2.$$
:::

:::theorem Nghiệm tổng quát của phương trình thuần nhất
Giả sử $p,q$ liên tục trên khoảng $I$ và $y_1,y_2$ là hai nghiệm của (1) với $W(y_1,y_2)\neq0$ tại một điểm của $I$ (khi đó $W\neq0$ trên cả $I$). Thì $y_1,y_2$ **độc lập tuyến tính** và nghiệm tổng quát của (1) là
$$y=C_1y_1+C_2y_2.$$
Một cặp nghiệm như vậy gọi là **hệ nghiệm cơ bản**.
:::

Tập nghiệm của (1) là một không gian véc-tơ hai chiều, và hệ nghiệm cơ bản chính là một cơ sở của nó. Đại số tuyến tính bạn đã học nay có ngay một ứng dụng.

## Phương trình hệ số hằng

Xét $y''+ay'+by=0$ với $a,b$ là hằng số. Thử nghiệm dạng $y=e^{rx}$: thay vào được $\left(r^2+ar+b\right)e^{rx}=0$. Vậy $e^{rx}$ là nghiệm khi và chỉ khi $r$ là nghiệm của **phương trình đặc trưng**
$$r^2+ar+b=0.$$

:::theorem Ba trường hợp của phương trình đặc trưng
| Nghiệm của $r^2+ar+b=0$ | Nghiệm tổng quát |
|---|---|
| Hai nghiệm thực phân biệt $r_1\neq r_2$ | $y=C_1e^{r_1x}+C_2e^{r_2x}$ |
| Nghiệm kép $r_1=r_2=r$ | $y=(C_1+C_2x)e^{rx}$ |
| Cặp nghiệm phức $\alpha\pm i\beta$, $\beta>0$ | $y=e^{\alpha x}\left(C_1\cos\beta x+C_2\sin\beta x\right)$ |
:::

Trường hợp phức đến từ công thức Euler $e^{(\alpha+i\beta)x}=e^{\alpha x}(\cos\beta x+i\sin\beta x)$: phần thực và phần ảo của nghiệm phức đều là nghiệm thực.

:::example Ba trường hợp
a) $y''-5y'+6y=0$. b) $y''+4y'+4y=0$, $y(0)=1$, $y'(0)=0$. c) $y''+2y'+5y=0$.

**Lời giải.** a) $r^2-5r+6=0$, $r=2$ hoặc $r=3$: $y=C_1e^{2x}+C_2e^{3x}$.

b) $r^2+4r+4=0$, nghiệm kép $r=-2$: $y=(C_1+C_2x)e^{-2x}$. Từ $y(0)=1$ được $C_1=1$; $y'=(C_2-2C_1-2C_2x)e^{-2x}$, nên $y'(0)=C_2-2=0$, $C_2=2$. Vậy $y=(1+2x)e^{-2x}$.

c) $r^2+2r+5=0$, $r=-1\pm2i$: $y=e^{-x}\left(C_1\cos2x+C_2\sin2x\right)$.
:::

## Dao động tự do có cản

Một vật khối lượng $m$ gắn vào lò xo độ cứng $k$, chịu lực cản tỉ lệ với vận tốc (hệ số $c\geq0$). Độ lệch $x(t)$ khỏi vị trí cân bằng thoả
$$mx''+cx'+kx=0.$$
Dấu của biệt thức $c^2-4mk$ quyết định kiểu chuyển động:

- $c^2<4mk$, **cản yếu**: nghiệm phức, vật dao động với biên độ giảm dần.
- $c^2=4mk$, **cản tới hạn**: nghiệm kép, vật về cân bằng nhanh nhất mà không dao động.
- $c^2>4mk$, **cản mạnh**: hai nghiệm thực âm, vật trở về chậm và không dao động.
- $c=0$, **không cản**: $x=A\cos(\omega t)+B\sin(\omega t)$, $\omega=\sqrt{k/m}$, dao động mãi.

:::example Dao động tắt dần
Giải bài toán $x''+2x'+10x=0$, $x(0)=1$, $x'(0)=0$ và mô tả chuyển động.

**Lời giải.** $r^2+2r+10=0$, $r=-1\pm3i$. Nghiệm $x=e^{-t}\left(C_1\cos3t+C_2\sin3t\right)$. Từ $x(0)=1$: $C_1=1$; $x'(0)=-C_1+3C_2=0$, nên $C_2=\frac13$:
$$x=e^{-t}\left(\cos3t+\frac13\sin3t\right).$$
Vật dao động quanh vị trí cân bằng với chu kì $\frac{2\pi}3\approx2{,}09$, biên độ bị kẹp giữa hai đường $\pm\frac{\sqrt{10}}3e^{-t}$ và giảm dần về $0$.
:::

:::graph Dao động tắt dần $x=e^{-t}\left(\cos3t+\frac13\sin3t\right)$, nằm giữa hai đường bao $\pm\frac{\sqrt{10}}3e^{-t}$
alt: Đường lượn sóng xuất phát từ x = 1, dao động qua lại quanh trục hoành với biên độ nhỏ dần, nằm giữa hai đường cong nét đứt dạng mũ giảm đối xứng nhau
x: -0.3..5
y: -1.2..1.2
plot: exp(-x)*(cos(3*x)+sin(3*x)/3) ; 0..5
plot: 1.054*exp(-x) ; 0..5 ; dashed
plot: -1.054*exp(-x) ; 0..5 ; dashed
:::

## Hạ cấp khi đã biết một nghiệm

Với phương trình hệ số biến thiên, ta thường không đoán được nghiệm. Nhưng nếu đã biết một nghiệm $y_1\neq0$ của (1), nghiệm thứ hai độc lập tuyến tính với nó có thể tìm dưới dạng $y_2=u(x)y_1$, và ta được công thức
$$y_2=y_1\int\frac{e^{-\int p(x)\,dx}}{y_1^2}\,dx.$$

:::example Hạ cấp
Biết $y_1=x^2$ là một nghiệm của $x^2y''-3xy'+4y=0$ ($x>0$). Tìm nghiệm tổng quát.

**Lời giải.** Dạng chuẩn: $y''-\frac3xy'+\frac4{x^2}y=0$, nên $p=-\frac3x$ và $e^{-\int p\,dx}=x^3$. Do đó
$$y_2=x^2\int\frac{x^3}{x^4}\,dx=x^2\ln x.$$
Nghiệm tổng quát: $y=x^2\left(C_1+C_2\ln x\right)$.
:::

## Phương trình Euler

Phương trình $x^2y''+axy'+by=0$ ($x>0$) gọi là **phương trình Euler**. Phép đổi biến $x=e^t$ biến nó thành phương trình hệ số hằng. Trong thực hành, bạn thử thẳng $y=x^m$, được **phương trình chỉ số**
$$m(m-1)+am+b=0.$$
Hai nghiệm thực phân biệt cho $x^{m_1},x^{m_2}$; nghiệm kép $m$ cho $x^m,\ x^m\ln x$ (đúng như ví dụ hạ cấp ở trên, ứng với $m=2$).

## Các dạng bài thường gặp trong đề thi

Phương trình cấp hai hệ số hằng hầu như luôn có mặt trong đề, thường đi kèm phần không thuần nhất ở bài sau. Phần thuần nhất là điểm gỡ chắc chắn nếu bạn viết đúng phương trình đặc trưng.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Hệ số hằng | $y''+ay'+by=0$ | giải $r^2+ar+b=0$, chọn dòng trong bảng ba trường hợp |
| Bài toán Cauchy | cho $y(x_0)$, $y'(x_0)$ | viết nghiệm tổng quát, tính $y'$, giải hệ hai ẩn $C_1,C_2$ |
| Cấp cao hơn | $y'''+\dots$ hoặc $y^{(4)}+\dots$ | phương trình đặc trưng bậc cao; nghiệm bội $k$ cho $x^je^{rx}$, $j<k$ |
| Biết một nghiệm | đề cho sẵn $y_1$ | hạ cấp: $y_2=y_1\int\frac{e^{-\int p}}{y_1^2}dx$ |
| Phương trình Euler | $x^2y''+axy'+by=0$ | thử $y=x^m$, hoặc đặt $x=e^t$ |

:::example Bài toán Cauchy (đề thi)
Giải bài toán $y''-2y'-3y=0$, $y(0)=0$, $y'(0)=4$.

**Lời giải.** $r^2-2r-3=0$, $r=3$ hoặc $r=-1$: $y=C_1e^{3x}+C_2e^{-x}$. Điều kiện đầu cho $C_1+C_2=0$ và $3C_1-C_2=4$, nên $C_1=1$, $C_2=-1$:
$$y=e^{3x}-e^{-x}.$$
:::

:::example Phương trình Euler (đề thi)
Giải phương trình $x^2y''+xy'-y=0$ với $x>0$.

**Lời giải.** Thử $y=x^m$: $m(m-1)+m-1=0$, tức $m^2=1$, $m=\pm1$. Nghiệm tổng quát:
$$y=C_1x+\frac{C_2}x.$$
Nếu đặt $x=e^t$, phương trình trở thành $\ddot y-y=0$, có nghiệm $C_1e^t+C_2e^{-t}$, đúng như trên.
:::

## Thuật ngữ

:::terms
- phương trình tuyến tính cấp hai | second-order linear equation
- nguyên lí chồng chất | superposition principle
- định thức Wronski | Wronskian
- hệ nghiệm cơ bản | fundamental set of solutions
- phương trình đặc trưng | characteristic equation
- nghiệm kép | repeated root
- dao động tắt dần | damped oscillation
- cản tới hạn | critical damping
- phương pháp hạ cấp | reduction of order
- phương trình Euler | Euler (Cauchy–Euler) equation
:::

## Tóm tắt

- Nghiệm tổng quát của phương trình thuần nhất: $C_1y_1+C_2y_2$, với $W(y_1,y_2)\neq0$.
- Hệ số hằng: giải $r^2+ar+b=0$; hai nghiệm thực, nghiệm kép, hay cặp phức cho ba dạng nghiệm.
- Lò xo $mx''+cx'+kx=0$: dấu của $c^2-4mk$ cho biết cản yếu, tới hạn hay mạnh.
- Hạ cấp: $y_2=y_1\int\frac{e^{-\int p\,dx}}{y_1^2}dx$.
- Phương trình Euler: thử $y=x^m$.

## Luyện tập

Ở mỗi bài, bạn hãy viết phương trình đặc trưng ra một dòng riêng và giải nó trước. Sai ở dòng này thì mọi dòng sau đều sai.

:::exercise
Giải phương trình $y''-y'-2y=0$.

::hint
**Kiến thức:** phương trình đặc trưng có hai nghiệm thực.

**Gợi ý các bước:**
1. $r^2-r-2=0$.
2. $r=2$, $r=-1$.

::solution
$y=C_1e^{2x}+C_2e^{-x}$.

**Đáp số.** $y=C_1e^{2x}+C_2e^{-x}$.
:::

:::exercise
Giải bài toán $y''+9y=0$, $y(0)=1$, $y'(0)=3$.

::hint
**Kiến thức:** $r=\pm3i$.

**Gợi ý các bước:**
1. $y=C_1\cos3x+C_2\sin3x$.
2. $y(0)=C_1$, $y'(0)=3C_2$.

::solution
$C_1=1$, $C_2=1$. Vậy $y=\cos3x+\sin3x=\sqrt2\sin\left(3x+\frac\pi4\right)$.

**Đáp số.** $y=\cos3x+\sin3x$.
:::

:::exercise
Giải phương trình $y''-6y'+9y=0$.

::hint
**Kiến thức:** nghiệm kép.

**Gợi ý các bước:**
1. $(r-3)^2=0$.
2. Nghiệm kép $r=3$.

::solution
$y=(C_1+C_2x)e^{3x}$.

**Đáp số.** $y=(C_1+C_2x)e^{3x}$.
:::

:::exercise
Giải phương trình $y''-4y'+13y=0$.

::hint
**Kiến thức:** cặp nghiệm phức.

**Gợi ý các bước:**
1. $r^2-4r+13=0$, $\Delta'=4-13=-9$.
2. $r=2\pm3i$.

::solution
$y=e^{2x}\left(C_1\cos3x+C_2\sin3x\right)$.

**Đáp số.** $y=e^{2x}\left(C_1\cos3x+C_2\sin3x\right)$.
:::

:::exercise
Giải bài toán $y''+y'=0$, $y(0)=2$, $y'(0)=-1$.

::hint
**Kiến thức:** $r^2+r=0$ có nghiệm $r=0$.

**Gợi ý các bước:**
1. $y=C_1+C_2e^{-x}$.
2. Thay hai điều kiện đầu.

::solution
$y'=-C_2e^{-x}$, nên $-C_2=-1$, $C_2=1$; $C_1+C_2=2$, $C_1=1$. Vậy $y=1+e^{-x}$.

**Đáp số.** $y=1+e^{-x}$.
:::

:::exercise
Tính định thức Wronski của $e^x$ và $xe^x$. Hai hàm này có tạo thành hệ nghiệm cơ bản của $y''-2y'+y=0$ không?

::hint
**Kiến thức:** $W=y_1y_2'-y_1'y_2$.

**Gợi ý các bước:**
1. $\left(xe^x\right)'=(1+x)e^x$.
2. Kiểm tra cả hai đều là nghiệm (nghiệm kép $r=1$).

::solution
$W=e^x(1+x)e^x-e^x\cdot xe^x=e^{2x}\neq0$. Cả hai là nghiệm vì phương trình đặc trưng có nghiệm kép $r=1$. Vậy chúng là hệ nghiệm cơ bản.

**Đáp số.** $W=e^{2x}$; có.
:::

:::exercise
Giải phương trình $y'''-3y''+3y'-y=0$.

::hint
**Kiến thức:** nghiệm bội ba.

**Gợi ý các bước:**
1. $r^3-3r^2+3r-1=(r-1)^3$.
2. Nghiệm bội $3$ cho $e^x$, $xe^x$, $x^2e^x$.

::solution
$y=\left(C_1+C_2x+C_3x^2\right)e^x$.

**Đáp số.** $y=\left(C_1+C_2x+C_3x^2\right)e^x$.
:::

:::exercise
Giải phương trình Euler $x^2y''-2y=0$ với $x>0$.

::hint
**Kiến thức:** thử $y=x^m$.

**Gợi ý các bước:**
1. $m(m-1)-2=0$.
2. $m=2$, $m=-1$.

::solution
$y=C_1x^2+\frac{C_2}x$.

**Đáp số.** $y=C_1x^2+\frac{C_2}x$.
:::

:::exercise Vận dụng
Một vật khối lượng $1$ kg gắn vào lò xo có $k=4$ N/m, hệ số cản $c=4$ N·s/m. Ban đầu vật bị kéo lệch $1$ m rồi thả nhẹ. Viết phương trình chuyển động, cho biết kiểu cản và tính độ lệch sau $1$ giây.

::hint
**Kiến thức:** $x''+4x'+4x=0$, $c^2-4mk=0$.

**Gợi ý các bước:**
1. Nghiệm kép $r=-2$.
2. $x(0)=1$, $x'(0)=0$.

::solution
$c^2-4mk=16-16=0$: cản tới hạn. $x=(C_1+C_2t)e^{-2t}$; $C_1=1$, $C_2-2C_1=0$ nên $C_2=2$. Vậy $x=(1+2t)e^{-2t}$, và $x(1)=3e^{-2}\approx0{,}41$ m.

Vật trở về vị trí cân bằng mà không vượt qua nó lần nào: đây chính là cách người ta thiết kế giảm xóc ô tô và cơ cấu đóng cửa tự động.

**Đáp số.** $x=(1+2t)e^{-2t}$, cản tới hạn, $x(1)\approx0{,}41$ m.
:::

:::exercise Thử thách
Kiểm tra $y_1=e^x$ là một nghiệm của $xy''-(x+1)y'+y=0$ ($x>0$), rồi dùng phương pháp hạ cấp tìm nghiệm tổng quát.

::hint
**Kiến thức:** đưa về dạng chuẩn để lấy $p(x)$.

**Gợi ý các bước:**
1. $p=-\frac{x+1}x=-1-\frac1x$, $e^{-\int p}=xe^x$.
2. $y_2=e^x\int xe^{-x}\,dx$.

::solution
Thay $y_1=e^x$: $xe^x-(x+1)e^x+e^x=0$. Ta có $\frac{e^{-\int p}}{y_1^2}=\frac{xe^x}{e^{2x}}=xe^{-x}$, và $\int xe^{-x}\,dx=-(x+1)e^{-x}$. Vậy $y_2=-(x+1)$; bỏ dấu trừ, lấy $y_2=x+1$. Kiểm tra: $x\cdot0-(x+1)\cdot1+(x+1)=0$.

Một nghiệm là hàm mũ, nghiệm kia là đa thức bậc nhất: với hệ số biến thiên, các nghiệm có thể khác hẳn nhau về dáng.

**Đáp số.** $y=C_1e^x+C_2(x+1)$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Phương trình đặc trưng của $y''+3y'-4y=0$ là
A. $r^2-3r-4=0$.
B. $r^2+3r-4=0$.
C. $r^2+3r+4=0$.
D. $r+3=4$.
::key B
Thay $y''\to r^2$, $y'\to r$, $y\to1$.

::mc TH
Nghiệm tổng quát của $y''+4y=0$ là
A. $C_1\cos2x+C_2\sin2x$.
B. $C_1e^{2x}+C_2e^{-2x}$.
C. $(C_1+C_2x)e^{2x}$.
D. $C_1\cos4x+C_2\sin4x$.
::key A
$r=\pm2i$.

::mc TH
Nếu phương trình đặc trưng có nghiệm kép $r=-1$ thì nghiệm tổng quát là
A. $C_1e^{-x}+C_2e^{x}$.
B. $C_1e^{-x}+C_2e^{-x}$.
C. $e^{-x}\left(C_1\cos x+C_2\sin x\right)$.
D. $(C_1+C_2x)e^{-x}$.
::key D
Nghiệm kép cho thêm thừa số $x$.

::mc VD
Phương trình $x''+cx'+9x=0$ ($c>0$) ứng với cản tới hạn khi
A. $c=3$.
B. $c=9$.
C. $c=6$.
D. $c=18$.
::key C
$c^2=4\cdot1\cdot9=36$.

::tf NB TH TH VD
Cho phương trình $y''-3y'+2y=0$. Xét tính đúng sai của các mệnh đề sau:
a) Phương trình đặc trưng có nghiệm $r=1$ và $r=2$.
b) $y=e^x$ là một nghiệm.
c) $y=e^x+e^{2x}$ là một nghiệm.
d) $W\left(e^x,e^{2x}\right)=0$.
::key Đ Đ Đ S
a) Đúng. b) Đúng. c) Đúng theo nguyên lí chồng chất. d) Sai: $W=e^{3x}\neq0$.

::sa TH
Cho $y''+y=0$, $y(0)=2$, $y'(0)=0$. Tính $y(\pi)$.
::key -2
$y=2\cos x$, $y(\pi)=-2$.

::sa VD
Một vật dao động theo $x''+2x'+10x=0$. Tính chu kì dao động (giây), làm tròn đến hàng phần trăm.
::key 2,09
$r=-1\pm3i$, chu kì $\frac{2\pi}3\approx2{,}09$.
:::
