---
title: Ánh xạ tuyến tính
description: Ánh xạ tuyến tính và các ví dụ hình học, ma trận của ánh xạ theo cơ sở, hợp thành ứng với nhân ma trận, hạt nhân, ảnh và định lí về số chiều.
minutes: 55
---

:::goals
- Nhận ra một ánh xạ có tuyến tính hay không, và hiểu các phép quay, chiếu, đối xứng, đạo hàm như những ánh xạ tuyến tính.
- Lập ma trận của một ánh xạ tuyến tính theo các cơ sở cho trước.
- Hiểu vì sao hợp thành hai ánh xạ ứng với tích hai ma trận.
- Tìm hạt nhân, ảnh và dùng định lí $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$.
:::

Khi bạn xoay một bức ảnh trên điện thoại, phóng to nó, hay lật nó như soi gương, điện thoại đang áp dụng một **ánh xạ tuyến tính** lên toạ độ của hàng triệu điểm ảnh. Mỗi phép biến đổi ấy được mô tả trọn vẹn bằng một ma trận nhỏ, và thực hiện hai phép liên tiếp là nhân hai ma trận. Đây chính là lí do phép nhân ma trận được định nghĩa theo kiểu "hàng nhân cột" mà bài đầu tiên đã hứa sẽ giải thích.

Ánh xạ tuyến tính là đối tượng trung tâm của Đại số tuyến tính; ma trận chỉ là cách ta "viết" chúng ra khi đã chọn cơ sở. Bài này cho bạn thấy mối liên hệ ấy, và hai không gian con gắn với mỗi ánh xạ: những gì bị "ép về $0$" (hạt nhân) và những gì nhận được (ảnh). Số chiều của chúng liên hệ với nhau bằng một đẳng thức đơn giản mà sâu sắc.

:::note Bài này trong đề cương
Ứng với chương 4 (ánh xạ tuyến tính) của học phần Đại số; ở MIT thuộc 18.06.
:::

## Ánh xạ tuyến tính

:::definition Ánh xạ tuyến tính
Cho $V$, $W$ là hai không gian vectơ. Ánh xạ $f:V\to W$ gọi là **tuyến tính** nếu với mọi $u,v\in V$ và mọi số $k$:
$$f(u+v)=f(u)+f(v),\qquad f(ku)=kf(u).$$
:::

Hệ quả: $f(0)=0$, và $f$ biến tổ hợp tuyến tính thành tổ hợp tuyến tính với cùng hệ số. Các ví dụ quen thuộc: phép quay quanh gốc, phép chiếu lên một đường thẳng qua gốc, phép đối xứng qua đường thẳng qua gốc, phép vị tự tâm $O$, và phép lấy đạo hàm $p\mapsto p'$ trên không gian đa thức. Phép tịnh tiến theo một vectơ khác $0$ thì **không** tuyến tính, vì nó không giữ gốc.

:::example Tuyến tính hay không
Ánh xạ nào sau đây từ $\mathbb{R}^2$ vào $\mathbb{R}^2$ là tuyến tính: $f(x;y)=(2x-y;x+3y)$, $g(x;y)=(x+1;y)$, $h(x;y)=(xy;x)$?

**Lời giải.** Với $f$: mỗi thành phần là tổ hợp tuyến tính của $x$, $y$ không có hằng số, nên với $u=(x_1;y_1)$, $v=(x_2;y_2)$:
$$f(u+v)=\left(2(x_1+x_2)-(y_1+y_2);(x_1+x_2)+3(y_1+y_2)\right)=f(u)+f(v),$$
và tương tự $f(ku)=kf(u)$. Vậy $f$ tuyến tính.

Với $g$: $g(0;0)=(1;0)\neq(0;0)$, nên $g$ không tuyến tính.

Với $h$: $h(2;2)=(4;2)$ nhưng $2h(1;1)=2(1;1)=(2;2)$, nên $h(2u)\neq2h(u)$, và $h$ không tuyến tính.

Vậy chỉ $f$ tuyến tính. Quy tắc nhanh cho ánh xạ giữa các $\mathbb{R}^n$: tuyến tính khi và chỉ khi mỗi thành phần là một tổ hợp tuyến tính của các biến, không có hằng số, không có tích hay luỹ thừa.
:::

## Ma trận của ánh xạ tuyến tính

:::theorem Ma trận theo cơ sở
Cho $f:V\to W$ tuyến tính, $\{e_1,\dots,e_n\}$ là cơ sở của $V$ và $\{e'_1,\dots,e'_m\}$ là cơ sở của $W$. Gọi $A$ là ma trận cỡ $m\times n$ có cột thứ $j$ là toạ độ của $f(e_j)$ theo cơ sở của $W$. Khi đó, với mọi $x\in V$:
$$[f(x)]=A\,[x].$$
Với $V=\mathbb{R}^n$, $W=\mathbb{R}^m$ và các cơ sở chính tắc, $f(x)=Ax$.
:::

Một ánh xạ tuyến tính được xác định hoàn toàn bởi ảnh của các vectơ cơ sở. Đó là lí do một bảng $mn$ số đủ để mô tả nó. Nếu $f$ có ma trận $A$ và $g$ có ma trận $B$, thì $g\circ f$ (làm $f$ trước, $g$ sau) có ma trận $BA$; thứ tự ngược với thứ tự đọc, giống như khi viết $g(f(x))$.

:::example Ma trận của phép lấy đạo hàm
Tìm ma trận của $D:P_3\to P_2$, $D(p)=p'$, theo các cơ sở $\{1,x,x^2,x^3\}$ và $\{1,x,x^2\}$. Dùng nó để tính đạo hàm của $p=5-x+4x^2+2x^3$.

**Lời giải.** Ảnh của các vectơ cơ sở: $D(1)=0$, $D(x)=1$, $D(x^2)=2x$, $D(x^3)=3x^2$. Viết toạ độ theo $\{1,x,x^2\}$ thành các cột:
$$A=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}.$$
Toạ độ của $p$ là $(5;-1;4;2)$, nên
$$A\begin{pmatrix}5\\-1\\4\\2\end{pmatrix}=\begin{pmatrix}-1\\8\\6\end{pmatrix},$$
tức là $p'=-1+8x+6x^2$.

Vậy phép lấy đạo hàm, một khái niệm của giải tích, trở thành phép nhân ma trận khi ta chọn cơ sở. Đây là ý tưởng nền tảng của nhiều phương pháp tính số.
:::

:::example Phép quay và công thức cộng góc
Phép quay quanh gốc một góc $\theta$ (ngược chiều kim đồng hồ) có ma trận $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$. Dùng tích $R_\alpha R_\beta$ để suy ra công thức cộng của $\cos$ và $\sin$.

**Lời giải.** Phép quay biến $e_1=(1;0)$ thành $(\cos\theta;\sin\theta)$ và $e_2=(0;1)$ thành $(-\sin\theta;\cos\theta)$, nên các cột của $R_\theta$ đúng như trên.

Quay góc $\beta$ rồi quay tiếp góc $\alpha$ là quay góc $\alpha+\beta$, nên $R_\alpha R_\beta=R_{\alpha+\beta}$. Tính vế trái:
$$R_\alpha R_\beta=\begin{pmatrix}\cos\alpha\cos\beta-\sin\alpha\sin\beta&-(\cos\alpha\sin\beta+\sin\alpha\cos\beta)\\\sin\alpha\cos\beta+\cos\alpha\sin\beta&\cos\alpha\cos\beta-\sin\alpha\sin\beta\end{pmatrix}.$$
So sánh với cột đầu của $R_{\alpha+\beta}$:
$$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta,\qquad\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta.$$

Vậy hai công thức cộng của lớp 11 chỉ là một phép nhân ma trận. Phần mềm đồ hoạ và trò chơi điện tử xoay hình theo đúng cách này, kết hợp nhiều phép biến đổi thành một ma trận duy nhất trước khi áp dụng cho hàng triệu điểm.
:::

## Hạt nhân, ảnh và định lí số chiều

:::definition Hạt nhân và ảnh
Với $f:V\to W$ tuyến tính:
- **hạt nhân** $\operatorname{Ker}f=\{x\in V: f(x)=0\}$, là một không gian con của $V$;
- **ảnh** $\operatorname{Im}f=\{f(x): x\in V\}$, là một không gian con của $W$.
:::

:::theorem Định lí số chiều
Nếu $V$ có số chiều hữu hạn thì
$$\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V.$$
Với $f(x)=Ax$: $\operatorname{Ker}f$ là không gian nghiệm của $AX=0$, còn $\operatorname{Im}f$ là không gian sinh bởi các cột của $A$, có số chiều $r(A)$.
:::

Định lí này nói rằng số chiều của $V$ được "chia" thành hai phần: phần bị ép về $0$ và phần còn lại sau khi biến đổi. Hệ quả hay dùng: $f$ là đơn ánh khi và chỉ khi $\operatorname{Ker}f=\{0\}$.

:::example Hạt nhân và ảnh
Cho $f:\mathbb{R}^3\to\mathbb{R}^2$, $f(x;y;z)=(x+y-z;\ 2x+3y-z)$. Tìm cơ sở và số chiều của $\operatorname{Ker}f$ và $\operatorname{Im}f$.

**Lời giải.** Ma trận của $f$ là $A=\begin{pmatrix}1&1&-1\\2&3&-1\end{pmatrix}$. Giải $AX=0$: lấy hàng hai trừ hai lần hàng một được $y+z=0$, nên $y=-z$; hàng một cho $x=-y+z=2z$. Đặt $z=t$:
$$\operatorname{Ker}f=\{t(2;-1;1): t\in\mathbb{R}\},\qquad\dim\operatorname{Ker}f=1.$$

Theo định lí số chiều, $\dim\operatorname{Im}f=3-1=2=\dim\mathbb{R}^2$, nên $\operatorname{Im}f=\mathbb{R}^2$, với cơ sở chẳng hạn là hai cột đầu $(1;2)$, $(1;3)$.

Vậy $\operatorname{Ker}f$ là đường thẳng sinh bởi $(2;-1;1)$, còn $\operatorname{Im}f$ là cả mặt phẳng $\mathbb{R}^2$. Ánh xạ "ép" một chiều của không gian ba chiều xuống thành điểm, và phủ kín không gian hai chiều.
:::

:::warning Những chỗ hay nhầm
- **Viết các ảnh $f(e_j)$ thành hàng thay vì cột** khi lập ma trận.
- **Nhầm thứ tự khi hợp thành.** Ma trận của $g\circ f$ là $BA$, không phải $AB$.
- **Coi phép tịnh tiến là tuyến tính.** Ánh xạ tuyến tính luôn giữ gốc toạ độ.
- **Lấy các hàng của $A$ làm cơ sở cho $\operatorname{Im}f$.** Ảnh được sinh bởi các **cột** của $A$.
:::

## Các dạng bài thường gặp trong đề thi

Ánh xạ tuyến tính nối mọi thứ bạn đã học: ma trận, hệ phương trình, cơ sở và số chiều. Câu hỏi trong đề thi thường là tìm ma trận, tìm hạt nhân và ảnh, hoặc dùng định lí số chiều $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Kiểm tra tính tuyến tính | "$f$ có tuyến tính không?" | thử $f(0)=0$ trước; có hằng số cộng thêm, tích hay luỹ thừa của biến thì thường không tuyến tính |
| Ma trận theo cơ sở chính tắc | $f$ cho bằng công thức | cột thứ $j$ là $f(e_j)$ |
| Ma trận theo cơ sở khác | "theo cơ sở $B$" | cột thứ $j$ là toạ độ của $f(u_j)$ theo $B$; hoặc $A_B=P^{-1}AP$ |
| Hạt nhân và ảnh | "tìm $\operatorname{Ker}f$, $\operatorname{Im}f$" | $\operatorname{Ker}f$ là nghiệm của $Ax=0$; $\operatorname{Im}f$ sinh bởi các cột của $A$ |
| Có tham số | "tìm $m$ để $f$ là đẳng cấu", "$\operatorname{Ker}f\neq\{0\}$" | xét $\det A$ với $f:V\to V$ |
| Tìm $f$ từ ảnh của vài vectơ | biết $f(u_1)$, $f(u_2)$ với $u_1$, $u_2$ là cơ sở | biểu diễn $x$ qua $u_1$, $u_2$ rồi dùng tính tuyến tính |

:::example Ma trận theo một cơ sở không chính tắc (đề thi)
Cho $f:\mathbb R^2\to\mathbb R^2$, $f(x;y)=(x+y;\,x-y)$, và cơ sở $B=\{u_1=(1;1),\,u_2=(1;2)\}$. Tìm ma trận của $f$ theo cơ sở $B$.

**Lời giải.** Ta có $f(u_1)=(2;0)$ và $f(u_2)=(3;-1)$. Tìm toạ độ theo $B$:

$(2;0)=au_1+bu_2$ cho $a+b=2$, $a+2b=0$, nên $b=-2$, $a=4$.

$(3;-1)=cu_1+du_2$ cho $c+d=3$, $c+2d=-1$, nên $d=-4$, $c=7$.

Đặt các toạ độ thành cột:
$$A_B=\begin{pmatrix}4&7\\-2&-4\end{pmatrix}.$$
Kiểm tra bằng công thức $A_B=P^{-1}AP$, với $A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ và $P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, cũng ra đúng ma trận này. Hai ma trận $A$ và $A_B$ khác hẳn nhau nhưng có cùng vết ($0$) và cùng định thức ($-2$), vì chúng biểu diễn cùng một ánh xạ.
:::

:::example Tham số làm hạt nhân khác không (đề thi)
Cho $f:\mathbb R^3\to\mathbb R^3$, $f(x;y;z)=(x+2y+z;\ 2x+y+3z;\ 3x+3y+mz)$. Tìm $m$ để $\operatorname{Ker}f\neq\{0\}$, và với $m$ đó, tìm cơ sở của $\operatorname{Ker}f$ và số chiều của $\operatorname{Im}f$.

**Lời giải.** Ma trận của $f$ có định thức
$$\det A=\begin{vmatrix}1&2&1\\2&1&3\\3&3&m\end{vmatrix}=-3(m-4).$$
$\operatorname{Ker}f\neq\{0\}$ khi và chỉ khi $\det A=0$, tức $m=4$.

Với $m=4$, hàng ba bằng tổng hai hàng đầu. Giải $x+2y+z=0$, $2x+y+3z=0$: lấy phương trình hai trừ hai lần phương trình một được $-3y+z=0$, tức $z=3y$, rồi $x=-2y-z=-5y$. Vậy $\operatorname{Ker}f=\operatorname{span}\{(-5;1;3)\}$.

Theo định lí số chiều, $\dim\operatorname{Im}f=3-1=2$. Vậy $m=4$, $\operatorname{Ker}f$ có cơ sở $\{(-5;1;3)\}$, và ảnh là một mặt phẳng; cụ thể vì hàng ba bằng tổng hai hàng đầu, mọi vectơ ảnh $(u;v;w)$ đều thoả $w=u+v$.
:::

:::graph Ánh xạ $f(x;y)=(2x+y;\,y)$ biến hình vuông đơn vị thành hình bình hành có diện tích $|\det A|=2$
alt: Hình vuông đơn vị với các đỉnh (0; 0), (1; 0), (1; 1), (0; 1) được vẽ nét đứt, và ảnh của nó là hình bình hành với các đỉnh (0; 0), (2; 0), (3; 1), (1; 1), có diện tích gấp đôi
x: -0.5..3.5
y: -0.5..1.8
segment: (0, 0) (1, 0)
segment: (1, 0) (1, 1)
segment: (1, 1) (0, 1)
segment: (0, 1) (0, 0)
segment: (0, 0) (2, 0)
segment: (2, 0) (3, 1)
segment: (3, 1) (1, 1)
segment: (1, 1) (0, 0)
point: (2, 0) "f(e₁)"
point: (1, 1) "f(e₂)"
:::

## Thuật ngữ

:::terms
- ánh xạ tuyến tính | linear map
- ma trận của ánh xạ | matrix of a linear map
- hợp thành | composition
- phép quay | rotation
- phép chiếu | projection
- hạt nhân | kernel
- ảnh | image
- định lí số chiều | rank–nullity theorem
:::

## Tóm tắt

- $f$ tuyến tính: $f(u+v)=f(u)+f(v)$, $f(ku)=kf(u)$; luôn có $f(0)=0$.
- Cột thứ $j$ của ma trận là toạ độ của $f(e_j)$; $[f(x)]=A[x]$.
- $g\circ f$ có ma trận $BA$; $R_\alpha R_\beta=R_{\alpha+\beta}$.
- $\operatorname{Ker}f$: nghiệm của $AX=0$; $\operatorname{Im}f$: sinh bởi các cột của $A$.
- $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$.

## Luyện tập

Khi lập ma trận của ánh xạ, bạn hãy viết ra ảnh của từng vectơ cơ sở trước, rồi xếp chúng thành cột. Cách làm chậm mà chắc này tránh được lỗi đổi hàng thành cột.

:::exercise
Tìm ma trận của $f:\mathbb{R}^3\to\mathbb{R}^2$, $f(x;y;z)=(x-2y+z;\ 3x+z)$, theo các cơ sở chính tắc.

::hint
**Kiến thức:** cột thứ $j$ là $f(e_j)$.

**Gợi ý các bước:**
1. Tính $f(1;0;0)$, $f(0;1;0)$, $f(0;0;1)$.
2. Xếp thành ba cột.

::solution
Ta có $f(1;0;0)=(1;3)$, $f(0;1;0)=(-2;0)$, $f(0;0;1)=(1;1)$. Xếp thành cột:
$$A=\begin{pmatrix}1&-2&1\\3&0&1\end{pmatrix}.$$
Để ý mỗi hàng của $A$ chính là các hệ số của một thành phần của $f$.

**Đáp số.** $A=\begin{pmatrix}1&-2&1\\3&0&1\end{pmatrix}$.
:::

:::exercise
Ánh xạ tuyến tính $f:\mathbb{R}^2\to\mathbb{R}^2$ thoả mãn $f(1;1)=(3;1)$ và $f(1;-1)=(1;5)$. Tìm $f(x;y)$ và ma trận của $f$ theo cơ sở chính tắc.

::hint
**Kiến thức:** biểu diễn $e_1$, $e_2$ qua $(1;1)$ và $(1;-1)$ rồi dùng tính tuyến tính.

**Gợi ý các bước:**
1. $(1;0)=\frac12\left[(1;1)+(1;-1)\right]$, $(0;1)=\frac12\left[(1;1)-(1;-1)\right]$.
2. Tính $f(1;0)$ và $f(0;1)$.

::solution
Ta có $(1;0)=\frac12\left[(1;1)+(1;-1)\right]$ nên $f(1;0)=\frac12\left[(3;1)+(1;5)\right]=(2;3)$. Tương tự $(0;1)=\frac12\left[(1;1)-(1;-1)\right]$ nên $f(0;1)=\frac12\left[(3;1)-(1;5)\right]=(1;-2)$.

Do đó ma trận là $\begin{pmatrix}2&1\\3&-2\end{pmatrix}$ và $f(x;y)=(2x+y;\ 3x-2y)$. Kiểm tra: $f(1;1)=(3;1)$.

**Đáp số.** $f(x;y)=(2x+y;\ 3x-2y)$, ma trận $\begin{pmatrix}2&1\\3&-2\end{pmatrix}$.
:::

:::exercise
Tìm cơ sở và số chiều của hạt nhân và ảnh của $f(x;y;z)=(x+y;\ y+z;\ x-z)$.

::hint
**Kiến thức:** $\operatorname{Ker}f$ là nghiệm của $AX=0$; $\dim\operatorname{Im}f=r(A)$.

**Gợi ý các bước:**
1. Ma trận $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&-1\end{pmatrix}$; tính $\det A$.
2. Giải $AX=0$ và chọn các cột độc lập.

::solution
Ta có $\det A=1(-1-0)-1(0-1)+0=0$, nên $r(A)<3$; hai cột đầu không tỉ lệ nên $r(A)=2$.

Giải $AX=0$: $x+y=0$, $y+z=0$, $x-z=0$ cho $x=-y$, $z=-y$. Đặt $y=-t$: $\operatorname{Ker}f=\{t(1;-1;1)\}$, số chiều $1$.

$\operatorname{Im}f$ có số chiều $3-1=2$, với cơ sở là hai cột đầu $(1;0;1)$ và $(1;1;0)$.

**Đáp số.** $\operatorname{Ker}f$: cơ sở $\{(1;-1;1)\}$, số chiều $1$; $\operatorname{Im}f$: cơ sở $\{(1;0;1),(1;1;0)\}$, số chiều $2$.
:::

:::exercise
Gọi $P$ là phép chiếu vuông góc lên trục $Ox$ và $R$ là phép quay $90^\circ$ quanh gốc. Tìm ma trận của phép biến đổi "chiếu lên $Ox$ rồi quay $90^\circ$" và của phép "quay $90^\circ$ rồi chiếu lên $Ox$".

::hint
**Kiến thức:** $P=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$; làm $f$ trước, $g$ sau thì ma trận là $BA$.

**Gợi ý các bước:**
1. Chiếu rồi quay: $RP$.
2. Quay rồi chiếu: $PR$.

::solution
Chiếu rồi quay có ma trận
$$RP=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\1&0\end{pmatrix}.$$
Quay rồi chiếu có ma trận
$$PR=\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}0&-1\\0&0\end{pmatrix}.$$
Hai kết quả khác nhau: điểm $(1;0)$ đi tới $(0;1)$ theo cách thứ nhất nhưng tới $(0;0)$ theo cách thứ hai.

**Đáp số.** $RP=\begin{pmatrix}0&0\\1&0\end{pmatrix}$, $PR=\begin{pmatrix}0&-1\\0&0\end{pmatrix}$.
:::

:::exercise
Chứng minh rằng với mọi ánh xạ tuyến tính $f:V\to W$, $\operatorname{Ker}f$ là một không gian con của $V$.

::hint
**Kiến thức:** tiêu chuẩn không gian con.

**Gợi ý các bước:**
1. $0\in\operatorname{Ker}f$.
2. Lấy $u,v\in\operatorname{Ker}f$ và xét $f(u+v)$, $f(ku)$.

::solution
Ta có $f(0)=0$ nên $0\in\operatorname{Ker}f$. Nếu $u,v\in\operatorname{Ker}f$ thì $f(u+v)=f(u)+f(v)=0+0=0$ và $f(ku)=kf(u)=0$. Vậy $u+v$ và $ku$ thuộc $\operatorname{Ker}f$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Cho $f:P_2\to P_2$, $f(p)=p+p'$. Tìm ma trận của $f$ theo cơ sở $\{1,x,x^2\}$ và cho biết $f$ có khả nghịch không.

::hint
**Kiến thức:** tính ảnh của từng vectơ cơ sở.

**Gợi ý các bước:**
1. $f(1)=1$, $f(x)=x+1$, $f(x^2)=x^2+2x$.
2. Xét định thức của ma trận.

::solution
Ta có $f(1)=1$, $f(x)=1+x$, $f(x^2)=2x+x^2$. Toạ độ theo $\{1,x,x^2\}$ lần lượt là $(1;0;0)$, $(1;1;0)$, $(0;2;1)$, nên
$$A=\begin{pmatrix}1&1&0\\0&1&2\\0&0&1\end{pmatrix}.$$
Ma trận tam giác với đường chéo toàn số $1$, nên $\det A=1\neq0$ và $f$ khả nghịch.

**Đáp số.** $A=\begin{pmatrix}1&1&0\\0&1&2\\0&0&1\end{pmatrix}$; $f$ khả nghịch.
:::

:::exercise
Ánh xạ tuyến tính $f:\mathbb R^3\to\mathbb R^2$ thoả mãn $f(1;0;0)=(1;2)$, $f(0;1;0)=(0;1)$, $f(0;0;1)=(3;-1)$. Tính $f(2;-1;3)$ và viết ma trận của $f$.

::hint
**Kiến thức:** $f(x;y;z)=x\,f(e_1)+y\,f(e_2)+z\,f(e_3)$; cột thứ $j$ của ma trận là $f(e_j)$.

**Các bước:**
1. Viết $(2;-1;3)=2e_1-e_2+3e_3$.
2. Dùng tính tuyến tính.

::solution
$$f(2;-1;3)=2(1;2)-(0;1)+3(3;-1)=(2+0+9;\ 4-1-3)=(11;0).$$
Ma trận của $f$ có ba cột là ba ảnh đã cho.

**Đáp số.** $f(2;-1;3)=(11;0)$, ma trận $\begin{pmatrix}1&0&3\\2&1&-1\end{pmatrix}$.
:::

:::exercise
Cho $f:\mathbb R^4\to\mathbb R^3$ tuyến tính và toàn ánh. Tìm $\dim\operatorname{Ker}f$. Có tồn tại ánh xạ tuyến tính đơn ánh từ $\mathbb R^3$ vào $\mathbb R^2$ không?

::hint
**Kiến thức:** định lí số chiều $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$; đơn ánh khi và chỉ khi $\operatorname{Ker}f=\{0\}$.

**Các bước:**
1. Toàn ánh nghĩa là $\operatorname{Im}f$ là cả không gian đích.
2. Với ánh xạ $\mathbb R^3\to\mathbb R^2$, ảnh có số chiều tối đa bằng $2$.

::solution
Toàn ánh cho $\dim\operatorname{Im}f=3$, nên $\dim\operatorname{Ker}f=4-3=1$.

Với $g:\mathbb R^3\to\mathbb R^2$, $\dim\operatorname{Im}g\leq2$, nên $\dim\operatorname{Ker}g\geq3-2=1$. Hạt nhân luôn khác $\{0\}$, vì vậy $g$ không thể đơn ánh. Nói nôm na, không thể "nén" không gian ba chiều vào mặt phẳng mà không có hai điểm khác nhau bị đưa về cùng một chỗ.

**Đáp số.** $\dim\operatorname{Ker}f=1$; không tồn tại.
:::

:::exercise Vận dụng
Một ứng dụng chỉnh ảnh kéo giãn ảnh gấp $2$ lần theo chiều ngang rồi quay ảnh $90^\circ$ ngược chiều kim đồng hồ. Tìm ma trận của phép biến đổi tổng hợp, ảnh của điểm $(1;1)$, và cho biết diện tích các hình trong ảnh thay đổi bao nhiêu lần.

::hint
**Kiến thức:** kéo giãn $S=\begin{pmatrix}2&0\\0&1\end{pmatrix}$, quay $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$; diện tích nhân với $|\det|$.

**Gợi ý các bước:**
1. Ma trận tổng hợp là $RS$.
2. Tính $RS\begin{pmatrix}1\\1\end{pmatrix}$ và $\det(RS)$.

::solution
Ma trận tổng hợp là
$$RS=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}2&0\\0&1\end{pmatrix}=\begin{pmatrix}0&-1\\2&0\end{pmatrix}.$$
Điểm $(1;1)$ đi tới $RS\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}-1\\2\end{pmatrix}$. Ta có $\det(RS)=0\cdot0-(-1)\cdot2=2$, nên mọi diện tích được nhân với $2$.

Vậy ma trận là $\begin{pmatrix}0&-1\\2&0\end{pmatrix}$, điểm $(1;1)$ đi tới $(-1;2)$, và diện tích tăng gấp đôi. Phép quay không đổi diện tích ($\det R=1$), nên cả phần gấp đôi đến từ phép kéo giãn.

**Đáp số.** $\begin{pmatrix}0&-1\\2&0\end{pmatrix}$; $(-1;2)$; diện tích gấp $2$ lần.
:::

:::exercise Thử thách
Cho $f:V\to V$ tuyến tính, $\dim V=n$. Chứng minh rằng nếu $\operatorname{Ker}f=\{0\}$ thì $f$ là song ánh.

::hint
**Kiến thức:** định lí số chiều; không gian con có cùng số chiều với $V$ thì bằng $V$.

**Gợi ý các bước:**
1. Chứng minh $f$ đơn ánh từ $\operatorname{Ker}f=\{0\}$.
2. Dùng định lí số chiều để có $\operatorname{Im}f=V$.

::solution
Đơn ánh: nếu $f(u)=f(v)$ thì $f(u-v)=0$, nên $u-v\in\operatorname{Ker}f=\{0\}$, tức là $u=v$.

Toàn ánh: theo định lí số chiều, $\dim\operatorname{Im}f=n-\dim\operatorname{Ker}f=n-0=n$. $\operatorname{Im}f$ là không gian con của $V$ có cùng số chiều $n$, nên $\operatorname{Im}f=V$.

Vậy $f$ là song ánh. Với ánh xạ từ một không gian hữu hạn chiều vào chính nó, đơn ánh và toàn ánh là một; điều này sai với không gian vô hạn chiều.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Ánh xạ nào sau đây từ $\mathbb{R}^2$ vào $\mathbb{R}^2$ là tuyến tính?
A. $f(x;y)=(x+1;y)$.
B. $f(x;y)=(x^2;y)$.
C. $f(x;y)=(x-y;2x)$.
D. $f(x;y)=(xy;0)$.
::key C
Mỗi thành phần là tổ hợp tuyến tính không có hằng số. Phương án A không giữ gốc; B và D không đóng với phép nhân với số.

::mc TH
Ma trận của phép quay $90^\circ$ ngược chiều kim đồng hồ quanh gốc là
A. $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.
B. $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$.
C. $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.
D. $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.
::key A
$e_1\mapsto(0;1)$ và $e_2\mapsto(-1;0)$. Phương án B là quay theo chiều kim đồng hồ; D là đối xứng qua $y=x$.

::mc TH
Ánh xạ tuyến tính $f:\mathbb{R}^5\to\mathbb{R}^3$ có $\dim\operatorname{Im}f=3$. Khi đó $\dim\operatorname{Ker}f$ bằng
A. $3$.
B. $2$.
C. $5$.
D. $8$.
::key B
$5-3=2$.

::mc VD
Với $f:P_2\to P_2$, $f(p)=p'$, số chiều của $\operatorname{Ker}f$ là
A. $0$.
B. $2$.
C. $3$.
D. $1$.
::key D
$p'=0$ khi và chỉ khi $p$ là hằng số, nên $\operatorname{Ker}f$ là các đa thức hằng, có số chiều $1$.

::tf NB TH TH VD
Cho $f(x;y)=(x+2y;\ 2x+4y)$. Xét tính đúng sai của các mệnh đề sau:
a) Ma trận của $f$ là $\begin{pmatrix}1&2\\2&4\end{pmatrix}$.
b) $\dim\operatorname{Ker}f=1$.
c) $f$ là đơn ánh.
d) $\operatorname{Im}f$ là đường thẳng sinh bởi $(1;2)$.
::key Đ Đ S Đ
a) Đúng. b) Đúng: hạng bằng $1$. c) Sai: $\operatorname{Ker}f\neq\{0\}$, chẳng hạn $f(2;-1)=(0;0)$. d) Đúng: cả hai cột tỉ lệ với $(1;2)$.

::sa TH
Cho $f(x;y)=(3x-y;\ x+2y)$. Tính thành phần thứ hai của $f(2;1)$.
::key 4
$f(2;1)=(5;4)$.

::sa VD
Một hình chữ nhật diện tích $6$ cm$^2$ được biến đổi bởi ma trận $\begin{pmatrix}2&1\\1&3\end{pmatrix}$. Diện tích hình nhận được là bao nhiêu cm$^2$?
::key 30
Diện tích nhân với $|\det|=|6-1|=5$, nên được $30$ cm$^2$.
:::
