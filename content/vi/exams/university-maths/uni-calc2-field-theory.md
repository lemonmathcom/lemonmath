---
title: Lí thuyết trường
description: Trường vô hướng, đạo hàm theo hướng và gradient; trường vectơ, độ phân kì, vectơ xoáy, hoàn lưu; trường thế, trường ống, trường điều hoà và toán tử Hamilton.
minutes: 50
---

:::goals
- Tính đạo hàm theo hướng và gradient của một trường vô hướng, hiểu ý nghĩa "hướng tăng nhanh nhất".
- Tính độ phân kì $\operatorname{div}\vec F$ và vectơ xoáy $\operatorname{rot}\vec F$ của một trường vectơ.
- Nhận ra trường thế, trường ống, trường điều hoà, và tìm hàm thế để tính công.
- Dùng toán tử Hamilton $\nabla$ để viết gọn và chứng minh các đẳng thức cơ bản.
:::

Nhiệt độ trong một căn phòng, áp suất trong khí quyển, độ cao của một ngọn đồi: mỗi điểm ứng với một con số, đó là một **trường vô hướng**. Vận tốc của dòng nước, lực hấp dẫn, điện trường: mỗi điểm ứng với một vectơ, đó là một **trường vectơ**. Lí thuyết trường là ngôn ngữ chung mà Vật lí, Cơ học chất lỏng và Kĩ thuật điện dùng để mô tả thế giới.

Bài này gói lại mọi công cụ của Giải tích 2 vào ba toán tử: gradient, độ phân kì và vectơ xoáy. Bạn đã gặp cả ba một cách ngầm ẩn trong các bài trước: gradient trong tiếp diện, độ phân kì trong công thức Gauss–Ostrogradsky, vectơ xoáy trong công thức Stokes. Ở đây chúng được gọi đúng tên và đặt cạnh nhau, để bạn thấy toàn bộ chương trình là một bức tranh thống nhất.

:::note Bài này trong đề cương
Ứng với chương 6 (lí thuyết trường) của học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.02.
:::

## Trường vô hướng: đạo hàm theo hướng và gradient

Cho trường vô hướng $u(x,y,z)$ và một hướng có vectơ đơn vị $\vec l_0=(\cos\alpha,\cos\beta,\cos\gamma)$. **Đạo hàm theo hướng** $\vec l$ đo tốc độ thay đổi của $u$ khi đi theo hướng ấy:
$$\frac{\partial u}{\partial\vec l}=u'_x\cos\alpha+u'_y\cos\beta+u'_z\cos\gamma=\operatorname{grad}u\cdot\vec l_0,$$
với $\operatorname{grad}u=\left(u'_x,u'_y,u'_z\right)$.

:::theorem Ý nghĩa của gradient
Tại mỗi điểm, $\operatorname{grad}u$ chỉ **hướng mà $u$ tăng nhanh nhất**, và tốc độ tăng lớn nhất ấy bằng $\lvert\operatorname{grad}u\rvert$. Hướng ngược lại là hướng giảm nhanh nhất. Gradient luôn vuông góc với mặt mức $u=C$ đi qua điểm đó.
:::

Lí do rất ngắn: $\operatorname{grad}u\cdot\vec l_0=\lvert\operatorname{grad}u\rvert\cos\theta$, lớn nhất khi $\theta=0$. Đó cũng là lí do nước trên sườn đồi chảy theo hướng ngược gradient của độ cao: hướng dốc nhất.

:::example Gradient và đạo hàm theo hướng
Cho $u=x^2y+yz^2+zx$ và $M(1;1;1)$. Tính $\operatorname{grad}u(M)$, đạo hàm của $u$ tại $M$ theo hướng $\vec l=(1;2;2)$, và tốc độ tăng lớn nhất của $u$ tại $M$.

**Lời giải.** $\operatorname{grad}u=\left(2xy+z;\ x^2+z^2;\ x+2yz\right)$, nên $\operatorname{grad}u(M)=(3;2;3)$. Vectơ đơn vị của $\vec l$ là $\frac13(1;2;2)$. Do đó
$$\frac{\partial u}{\partial\vec l}(M)=\frac{3+4+6}3=\frac{13}3.$$
Tốc độ tăng lớn nhất là $\lvert\operatorname{grad}u(M)\rvert=\sqrt{9+4+9}=\sqrt{22}\approx4{,}69$, lớn hơn $\frac{13}3$ như phải thế.
:::

## Trường vectơ: độ phân kì và vectơ xoáy

Cho trường $\vec F=(P,Q,R)$. Hai đại lượng quan trọng nhất của nó là:

:::definition Độ phân kì và vectơ xoáy
$$\operatorname{div}\vec F=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z},\qquad\operatorname{rot}\vec F=\begin{vmatrix}\vec i&\vec j&\vec k\\\frac{\partial}{\partial x}&\frac{\partial}{\partial y}&\frac{\partial}{\partial z}\\P&Q&R\end{vmatrix}.$$
:::

**Ý nghĩa.** $\operatorname{div}\vec F$ đo "nguồn" tại một điểm: dương là nơi chất lỏng phun ra, âm là nơi bị hút vào. $\operatorname{rot}\vec F$ đo xu hướng "xoáy": đặt một chiếc chong chóng nhỏ vào dòng chảy, nó quay quanh trục theo hướng của $\operatorname{rot}\vec F$, với tốc độ tỉ lệ với độ lớn của vectơ này.

Liên hệ với hai công thức lớn: thông lượng qua mặt kín bằng $\iiint\operatorname{div}\vec F$ (Gauss–Ostrogradsky); **hoàn lưu** $\oint_C\vec F\cdot d\vec r$ quanh đường kín bằng thông lượng của $\operatorname{rot}\vec F$ (Stokes).

:::example Tính div và rot
Tính $\operatorname{div}\vec F$ và $\operatorname{rot}\vec F$ với $\vec F=(xy;\ yz;\ zx)$.

**Lời giải.** $\operatorname{div}\vec F=y+z+x$. Với $P=xy$, $Q=yz$, $R=zx$:
$$\operatorname{rot}\vec F=\left(R'_y-Q'_z;\ P'_z-R'_x;\ Q'_x-P'_y\right)=(0-y;\ 0-z;\ 0-x)=(-y;-z;-x).$$
:::

## Trường thế, trường ống và trường điều hoà

:::definition Ba loại trường đặc biệt
- $\vec F$ là **trường thế** nếu $\vec F=\operatorname{grad}u$ với một hàm $u$ nào đó (hàm thế). Trên miền đơn liên, điều này tương đương với $\operatorname{rot}\vec F=\vec0$.
- $\vec F$ là **trường ống** nếu $\operatorname{div}\vec F=0$ tại mọi điểm.
- $\vec F$ là **trường điều hoà** nếu vừa là trường thế vừa là trường ống. Khi đó hàm thế thoả **phương trình Laplace** $\Delta u=u''_{xx}+u''_{yy}+u''_{zz}=0$.
:::

Với trường thế, công dọc mọi đường đi từ $A$ đến $B$ bằng $u(B)-u(A)$, không phụ thuộc đường đi, đúng như trong bài tích phân đường loại hai.

:::example Trường thế và công
Chứng minh $\vec F=\left(2xy+z^3;\ x^2+2y;\ 3xz^2-2\right)$ là trường thế, tìm hàm thế và tính công của $\vec F$ từ $O(0;0;0)$ đến $A(1;1;1)$.

**Lời giải.** $\operatorname{rot}\vec F=\left(0-0;\ 3z^2-3z^2;\ 2x-2x\right)=\vec0$ trên toàn không gian, nên $\vec F$ là trường thế.

Tìm $u$: $u=\int\left(2xy+z^3\right)dx=x^2y+xz^3+g(y,z)$. Từ $u'_y=x^2+g'_y=x^2+2y$ được $g=y^2+h(z)$. Từ $u'_z=3xz^2+h'(z)=3xz^2-2$ được $h=-2z$. Vậy $u=x^2y+xz^3+y^2-2z$ và
$$W=u(1;1;1)-u(0;0;0)=1+1+1-2=1.$$
:::

:::example Một trường ống không phải trường thế
Cho $\vec F=(y-z;\ z-x;\ x-y)$. Kiểm tra $\vec F$ có phải trường ống, trường thế hay không.

**Lời giải.** $\operatorname{div}\vec F=0+0+0=0$, nên $\vec F$ là trường ống. $\operatorname{rot}\vec F=(-1-1;\ -1-1;\ -1-1)=(-2;-2;-2)\neq\vec0$, nên $\vec F$ không phải trường thế. Đây là một dòng chảy quay đều quanh trục có hướng $(1;1;1)$, giống nước trong một chiếc cốc đang được khuấy.
:::

## Toán tử Hamilton

Toán tử Hamilton ("nabla") là vectơ hình thức $\nabla=\left(\frac{\partial}{\partial x};\frac{\partial}{\partial y};\frac{\partial}{\partial z}\right)$. Với nó, ba phép toán được viết gọn:
$$\operatorname{grad}u=\nabla u,\qquad\operatorname{div}\vec F=\nabla\cdot\vec F,\qquad\operatorname{rot}\vec F=\nabla\times\vec F,\qquad\Delta u=\nabla\cdot\nabla u.$$
Hai đẳng thức quan trọng, đúng với mọi hàm đủ trơn: $\operatorname{rot}(\operatorname{grad}u)=\vec0$ và $\operatorname{div}(\operatorname{rot}\vec F)=0$. Chúng giống như tính chất "tích có hướng của một vectơ với chính nó bằng $\vec0$" và "tích hỗn tạp có hai vectơ trùng nhau bằng $0$".

## Các dạng bài thường gặp trong đề thi

Lí thuyết trường thường xuất hiện ở một câu ngắn khoảng $1$ điểm, hoặc lồng vào câu Stokes, Gauss. Các phép tính không khó; điều quan trọng là nhớ đúng công thức và chuẩn hoá vectơ chỉ hướng.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Đạo hàm theo hướng | "theo hướng vectơ $\vec l$", "theo hướng $\overrightarrow{MN}$" | $\operatorname{grad}u\cdot\vec l_0$, nhớ chia cho $\lvert\vec l\rvert$ |
| Hướng tăng nhanh nhất | "biến thiên nhanh nhất", "giá trị lớn nhất của đạo hàm theo hướng" | hướng $\operatorname{grad}u$, giá trị $\lvert\operatorname{grad}u\rvert$ |
| div, rot | "tính độ phân kì, vectơ xoáy" | công thức định nghĩa |
| Trường thế | "chứng minh trường thế", "tính công" | kiểm tra $\operatorname{rot}\vec F=\vec0$, tìm $u$, lấy $u(B)-u(A)$ |
| Trường ống, điều hoà | "trường ống", "điều hoà" | $\operatorname{div}\vec F=0$; thêm $\operatorname{rot}\vec F=\vec0$ |
| Góc giữa hai gradient | "góc giữa hai mặt mức" | $\cos\theta=\frac{\nabla u\cdot\nabla v}{\lvert\nabla u\rvert\lvert\nabla v\rvert}$ |

:::example Đạo hàm theo hướng một đoạn thẳng (đề thi)
Cho $u=x^3+y^3+z^3-3xyz$, $M(1;2;-1)$, $N(2;4;1)$. Tính đạo hàm của $u$ tại $M$ theo hướng $\overrightarrow{MN}$ và giá trị lớn nhất của đạo hàm theo hướng tại $M$.

**Lời giải.** $\operatorname{grad}u=\left(3x^2-3yz;\ 3y^2-3xz;\ 3z^2-3xy\right)$, tại $M$ bằng $(9;15;-3)$. $\overrightarrow{MN}=(1;2;2)$, $\lvert\overrightarrow{MN}\rvert=3$. Do đó
$$\frac{\partial u}{\partial\overrightarrow{MN}}(M)=\frac{9+30-6}3=11.$$
Giá trị lớn nhất là $\lvert\operatorname{grad}u(M)\rvert=\sqrt{81+225+9}=\sqrt{315}=3\sqrt{35}\approx17{,}7$.
:::

:::example Tìm hàm thế và tính công (đề thi)
Chứng minh $\vec F=\left(y^2+2xz;\ 2xy+z;\ x^2+y\right)$ là trường thế. Tính công của $\vec F$ dọc một đường bất kì từ $O(0;0;0)$ đến $A(1;2;3)$.

**Lời giải.** $\operatorname{rot}\vec F=\left(1-1;\ 2x-2x;\ 2y-2y\right)=\vec0$, nên $\vec F$ là trường thế. Hàm thế: $u=xy^2+x^2z+yz$ (kiểm tra: $u'_x=y^2+2xz$, $u'_y=2xy+z$, $u'_z=x^2+y$). Công:
$$W=u(1;2;3)-u(0;0;0)=4+3+6=13.$$
:::

## Thuật ngữ

:::terms
- trường vô hướng | scalar field
- trường vectơ | vector field
- mặt mức | level surface
- đạo hàm theo hướng | directional derivative
- gradient | gradient
- độ phân kì | divergence
- vectơ xoáy | curl
- hoàn lưu | circulation
- trường thế | conservative field, potential field
- trường ống | solenoidal field
- trường điều hoà | harmonic field
- toán tử Hamilton, toán tử Laplace | nabla operator, Laplacian
:::

## Tóm tắt

- $\frac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\vec l_0$; $\operatorname{grad}u$ chỉ hướng tăng nhanh nhất, tốc độ $\lvert\operatorname{grad}u\rvert$.
- $\operatorname{div}\vec F=P'_x+Q'_y+R'_z$; $\operatorname{rot}\vec F=\left(R'_y-Q'_z;\ P'_z-R'_x;\ Q'_x-P'_y\right)$.
- Trường thế: $\operatorname{rot}\vec F=\vec0$, công bằng $u(B)-u(A)$. Trường ống: $\operatorname{div}\vec F=0$. Điều hoà: cả hai, $\Delta u=0$.
- $\operatorname{rot}(\operatorname{grad}u)=\vec0$, $\operatorname{div}(\operatorname{rot}\vec F)=0$.

## Luyện tập

Trong các bài đạo hàm theo hướng, lỗi phổ biến nhất là quên chuẩn hoá vectơ chỉ hướng. Bạn hãy viết riêng $\vec l_0=\frac{\vec l}{\lvert\vec l\rvert}$ trước khi nhân vô hướng.

:::exercise
Tính $\operatorname{grad}u$ và $\lvert\operatorname{grad}u\rvert$ tại $M(1;-1;2)$ với $u=x^2+y^2+z^2$.

::hint
**Kiến thức:** $\operatorname{grad}u=(2x;2y;2z)$.

**Gợi ý các bước:**
1. Thay toạ độ $M$.
2. Tính độ dài.

::solution
$\operatorname{grad}u(M)=(2;-2;4)$, $\lvert\operatorname{grad}u(M)\rvert=\sqrt{24}=2\sqrt6$.

Gradient hướng thẳng ra xa gốc toạ độ, vuông góc với mặt cầu mức đi qua $M$.

**Đáp số.** $(2;-2;4)$; $2\sqrt6$.
:::

:::exercise
Tính đạo hàm của $u=xyz$ tại $M(1;2;3)$ theo hướng $\vec l=(2;1;2)$.

::hint
**Kiến thức:** $\frac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\vec l_0$.

**Gợi ý các bước:**
1. $\operatorname{grad}u(M)=(yz;xz;xy)=(6;3;2)$.
2. $\vec l_0=\frac13(2;1;2)$.

::solution
$\frac{\partial u}{\partial\vec l}=\frac{12+3+4}3=\frac{19}3\approx6{,}33$.

**Đáp số.** $\frac{19}3$.
:::

:::exercise
Tìm hướng mà hàm $u=\ln\left(x^2+y^2\right)$ tăng nhanh nhất tại $M(1;1)$ và tốc độ tăng lớn nhất.

::hint
**Kiến thức:** hướng $\operatorname{grad}u$, tốc độ $\lvert\operatorname{grad}u\rvert$.

**Gợi ý các bước:**
1. $\operatorname{grad}u=\left(\frac{2x}{x^2+y^2};\frac{2y}{x^2+y^2}\right)$.
2. Thay $M$.

::solution
$\operatorname{grad}u(M)=(1;1)$: hướng tăng nhanh nhất là hướng $(1;1)$, ra xa gốc toạ độ; tốc độ tăng lớn nhất là $\sqrt2$.

**Đáp số.** Hướng $(1;1)$; tốc độ $\sqrt2$.
:::

:::exercise
Cho $\vec F=\left(x^2;y^2;z^2\right)$. Tính $\operatorname{div}\vec F$, $\operatorname{rot}\vec F$ và tìm hàm thế nếu có.

::hint
**Kiến thức:** mỗi thành phần chỉ phụ thuộc một biến của chính nó.

**Gợi ý các bước:**
1. $\operatorname{div}\vec F=2x+2y+2z$.
2. Mọi đạo hàm chéo bằng $0$.

::solution
$\operatorname{div}\vec F=2(x+y+z)$, $\operatorname{rot}\vec F=\vec0$. Hàm thế: $u=\frac{x^3+y^3+z^3}3$.

**Đáp số.** $\operatorname{div}\vec F=2(x+y+z)$; $\operatorname{rot}\vec F=\vec0$; $u=\frac{x^3+y^3+z^3}3+C$.
:::

:::exercise
Chứng minh $\vec F=(yz;xz;xy)$ là trường thế và tính công của $\vec F$ từ $A(1;1;1)$ đến $B(2;3;4)$.

::hint
**Kiến thức:** đoán hàm thế từ dạng các thành phần.

**Gợi ý các bước:**
1. $\operatorname{rot}\vec F=(x-x;y-y;z-z)=\vec0$.
2. $u=xyz$.

::solution
$\operatorname{rot}\vec F=\vec0$ nên $\vec F$ là trường thế với $u=xyz$. Công: $W=24-1=23$.

**Đáp số.** $23$.
:::

:::exercise
Chứng minh rằng $\operatorname{rot}(\operatorname{grad}u)=\vec0$ với mọi hàm $u$ có đạo hàm riêng cấp hai liên tục.

::hint
**Kiến thức:** định lí Schwarz: $u''_{xy}=u''_{yx}$.

**Gợi ý các bước:**
1. $\operatorname{grad}u=\left(u'_x;u'_y;u'_z\right)$.
2. Tính thành phần thứ nhất của $\operatorname{rot}$: $u''_{zy}-u''_{yz}$.

::solution
Thành phần thứ nhất là $\frac{\partial}{\partial y}u'_z-\frac{\partial}{\partial z}u'_y=u''_{zy}-u''_{yz}=0$ theo định lí Schwarz. Hai thành phần còn lại tương tự. Vậy mọi trường gradient đều không xoáy.

**Đáp số.** Như trên.
:::

:::exercise
Chứng minh rằng $\operatorname{div}(\operatorname{rot}\vec F)=0$ với mọi trường $\vec F$ có đạo hàm riêng cấp hai liên tục.

::hint
**Kiến thức:** viết ra $\operatorname{rot}\vec F$ rồi lấy $\operatorname{div}$.

**Gợi ý các bước:**
1. $\operatorname{div}(\operatorname{rot}\vec F)=\left(R'_y-Q'_z\right)'_x+\left(P'_z-R'_x\right)'_y+\left(Q'_x-P'_y\right)'_z$.
2. Ghép các cặp đạo hàm hỗn hợp.

::solution
Khai triển được $R''_{yx}-Q''_{zx}+P''_{zy}-R''_{xy}+Q''_{xz}-P''_{yz}$. Theo định lí Schwarz, các số hạng triệt tiêu từng cặp, nên tổng bằng $0$. Vậy trường xoáy của mọi trường đều là trường ống.

**Đáp số.** Như trên.
:::

:::exercise
Cho $\vec F=(x;y;-2z)$. Chứng minh $\vec F$ là trường điều hoà và tìm hàm thế $u$, rồi kiểm tra $\Delta u=0$.

::hint
**Kiến thức:** điều hoà nghĩa là $\operatorname{div}\vec F=0$ và $\operatorname{rot}\vec F=\vec0$.

**Gợi ý các bước:**
1. $\operatorname{div}\vec F=1+1-2$.
2. $u=\frac{x^2+y^2}2-z^2$.

::solution
$\operatorname{div}\vec F=0$ và $\operatorname{rot}\vec F=\vec0$ (mỗi thành phần chỉ phụ thuộc biến của chính nó). Hàm thế $u=\frac{x^2+y^2}2-z^2$ có $\Delta u=1+1-2=0$.

**Đáp số.** $u=\frac{x^2+y^2}2-z^2+C$.
:::

:::exercise Vận dụng
Nhiệt độ trong một căn phòng là $T(x,y,z)=200-x^2-2y^2-3z^2$ (°C, toạ độ tính bằng mét). Một con kiến đang ở điểm $(1;1;1)$ và muốn mát lên nhanh nhất. Nó nên đi theo hướng nào, và nhiệt độ giảm nhanh nhất với tốc độ bao nhiêu độ mỗi mét?

::hint
**Kiến thức:** hướng giảm nhanh nhất là $-\operatorname{grad}T$.

**Gợi ý các bước:**
1. $\operatorname{grad}T=(-2x;-4y;-6z)$, tại $(1;1;1)$ bằng $(-2;-4;-6)$.
2. Tốc độ giảm lớn nhất là $\lvert\operatorname{grad}T\rvert$.

::solution
Hướng cần đi là $-\operatorname{grad}T=(2;4;6)$, tức hướng $\frac1{\sqrt{14}}(1;2;3)$. Tốc độ giảm lớn nhất là $\sqrt{4+16+36}=2\sqrt{14}\approx7{,}48$ °C/m.

Con kiến nên đi lệch nhiều về phía $z$, vì nhiệt độ thay đổi theo $z$ nhanh nhất.

**Đáp số.** Hướng $(1;2;3)$; khoảng $7{,}48$ °C/m.
:::

:::exercise Thử thách
Cho $u=f(r)$ với $r=\sqrt{x^2+y^2+z^2}$. Chứng minh $\Delta u=f''(r)+\frac2rf'(r)$, rồi tìm mọi hàm $u=f(r)$ điều hoà trên miền $r>0$.

::hint
**Kiến thức:** $\frac{\partial r}{\partial x}=\frac xr$.

**Gợi ý các bước:**
1. $u'_x=f'(r)\frac xr$, $u''_{xx}=f''(r)\frac{x^2}{r^2}+f'(r)\left(\frac1r-\frac{x^2}{r^3}\right)$.
2. Cộng ba đạo hàm cấp hai, rồi giải $f''+\frac2rf'=0$.

::solution
Cộng ba biểu thức: $\Delta u=f''(r)\frac{r^2}{r^2}+f'(r)\left(\frac3r-\frac{r^2}{r^3}\right)=f''+\frac2rf'$.

Phương trình $f''+\frac2rf'=0$ viết được thành $\left(r^2f'\right)'=0$, nên $r^2f'=C_2$, tức $f'=\frac{C_2}{r^2}$, và $f=C_1-\frac{C_2}r$. Vậy các hàm điều hoà dạng cầu là $u=C_1+\frac{C}r$. Hàm $\frac1r$ chính là thế năng hấp dẫn và thế điện của một điểm.

**Đáp số.** $u=C_1+\frac Cr$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Vectơ $\operatorname{grad}u$ tại một điểm chỉ hướng mà $u$
A. tăng nhanh nhất.
B. giảm nhanh nhất.
C. không đổi.
D. bằng $0$.
::key A
$\frac{\partial u}{\partial\vec l}=\lvert\operatorname{grad}u\rvert\cos\theta$ lớn nhất khi $\theta=0$.

::mc TH
$\operatorname{div}\vec F$ với $\vec F=(x;y;z)$ bằng
A. $0$.
B. $1$.
C. $3$.
D. $x+y+z$.
::key C
$1+1+1=3$.

::mc TH
Trên miền đơn liên, $\vec F$ là trường thế khi và chỉ khi
A. $\operatorname{div}\vec F=0$.
B. $\vec F=\vec0$.
C. $\Delta\vec F=0$.
D. $\operatorname{rot}\vec F=\vec0$.
::key D
Điều kiện này tương đương với việc có hàm thế.

::mc VD
Với mọi hàm $u$ đủ trơn, $\operatorname{rot}(\operatorname{grad}u)$ bằng
A. $\operatorname{grad}u$.
B. $\vec0$.
C. $\Delta u$.
D. $\operatorname{div}u$.
::key B
Theo định lí Schwarz về đạo hàm hỗn hợp.

::tf NB TH TH VD
Cho $\vec F=(yz;xz;xy)$. Xét tính đúng sai của các mệnh đề sau:
a) $\operatorname{div}\vec F=0$.
b) $\operatorname{rot}\vec F=(1;1;1)$.
c) $\vec F=\operatorname{grad}(xyz)$.
d) Công của $\vec F$ dọc mọi đường cong kín bằng $0$.
::key Đ S Đ Đ
a) Đúng: mỗi thành phần không chứa biến của chính nó. b) Sai: $\operatorname{rot}\vec F=\vec0$. c) Đúng. d) Đúng: trường thế trên toàn không gian.

::sa TH
Tính $\lvert\operatorname{grad}u\rvert$ tại $(1;2;2)$ với $u=x^2+y^2+z^2$.
::key 6
$\operatorname{grad}u=(2;4;4)$, độ dài $6$.

::sa VD
Tính đạo hàm của $u=xyz$ tại $(1;2;3)$ theo hướng $(2;1;2)$ (làm tròn đến hàng phần trăm).
::key 6,33
$\frac{19}3\approx6{,}33$.
:::
