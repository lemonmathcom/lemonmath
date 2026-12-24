---
title: Gifted maths (in Vietnamese): Vieta's formulas
description: "A Vietnamese-language topic set for gifted students in grades 9, with worked examples and three levels of exercises."
minutes: 120
type: pack
textlang: vi
---

This topic set is for students in grades 9 who are preparing for competitions. It has a summary of the theory, problem types with worked examples, and exercises at three levels with solutions.

:::note Written in Vietnamese
This topic set prepares students for provincial competitions and specialised-school entrance exams in Vietnam, so the questions and solutions are in Vietnamese. For similar topics in English, see [Maths Olympiad prep](exam:olympiad).
:::

<div lang="vi">

## Kiến thức cần nhớ

**1. Phương trình bậc hai.** Xét $ax^2+bx+c=0$ với $a\ne0$, $\Delta=b^2-4ac$ (khi $b=2b'$ dùng $\Delta'=b'^2-ac$).

- $\Delta>0$: hai nghiệm phân biệt $x_{1,2}=\dfrac{-b\pm\sqrt\Delta}{2a}$; $\Delta=0$: nghiệm kép; $\Delta<0$: vô nghiệm.
- "Phương trình có hai nghiệm" nghĩa là $\Delta\ge0$ (cho phép nghiệm kép, coi $x_1=x_2$); "hai nghiệm phân biệt" nghĩa là $\Delta>0$.
- Nếu hệ số $a$ chứa tham số, phải xét riêng trường hợp $a=0$ (khi đó phương trình là bậc nhất hoặc suy biến).
- Nhẩm nghiệm: nếu $a+b+c=0$ thì $x_1=1$, $x_2=\dfrac ca$; nếu $a-b+c=0$ thì $x_1=-1$, $x_2=-\dfrac ca$.

**2. Định lí Vi-ét.** Nếu $ax^2+bx+c=0$ ($a\ne0$) có hai nghiệm $x_1,x_2$ thì
$$S=x_1+x_2=-\frac ba,\qquad P=x_1x_2=\frac ca.$$
*Chứng minh.* Với $\Delta\ge0$: $x_1+x_2=\dfrac{-b+\sqrt\Delta-b-\sqrt\Delta}{2a}=-\dfrac ba$ và $x_1x_2=\dfrac{b^2-\Delta}{4a^2}=\dfrac{4ac}{4a^2}=\dfrac ca$.

*Định lí đảo.* Nếu $u+v=S$ và $uv=P$ thì $u,v$ là hai nghiệm của $t^2-St+P=0$ (vì $(t-u)(t-v)=t^2-St+P$). Hai số như vậy tồn tại khi và chỉ khi $S^2-4P\ge0$.

**3. Biểu thức đối xứng của nghiệm** (không đổi khi đổi chỗ $x_1,x_2$) luôn biểu diễn được qua $S,P$:
$$x_1^2+x_2^2=S^2-2P,\quad x_1^3+x_2^3=S^3-3SP,\quad (x_1-x_2)^2=S^2-4P,\quad \frac1{x_1}+\frac1{x_2}=\frac SP\ (P\ne0).$$
Với biểu thức **không đối xứng**, dùng kĩ thuật **hạ bậc**: vì $x_1$ là nghiệm nên $ax_1^2=-bx_1-c$; hoặc kết hợp điều kiện bài cho với $x_1+x_2=S$ để tính riêng $x_1,x_2$ theo tham số rồi thay vào $x_1x_2=P$.

**4. Dấu các nghiệm.** Với $a\ne0$:

- Hai nghiệm trái dấu $\iff P<0$ (tương đương $ac<0$; khi đó tự động $\Delta>0$).
- Hai nghiệm cùng dấu $\iff \Delta\ge0,\ P>0$.
- Hai nghiệm cùng dương $\iff \Delta\ge0,\ P>0,\ S>0$; cùng âm $\iff \Delta\ge0,\ P>0,\ S<0$. (Thay $\Delta\ge0$ bởi $\Delta>0$ nếu đề yêu cầu hai nghiệm phân biệt.)
- So sánh nghiệm với số $\alpha$: đặt $t=x-\alpha$, chẳng hạn $x_1,x_2>\alpha\iff (x_1-\alpha)+(x_2-\alpha)>0$ và $(x_1-\alpha)(x_2-\alpha)>0$ (cùng với điều kiện có nghiệm).

**5. Hệ thức giữa hai nghiệm không phụ thuộc tham số.** Từ $S=S(m)$, $P=P(m)$, rút $m$ từ một đẳng thức rồi thế vào đẳng thức kia.

**6. Nghiệm nguyên.** Từ Vi-ét, khử tham số để được một phương trình nghiệm nguyên giữa $x_1,x_2$, thường đưa về dạng tích $(x_1-k)(x_2-k)=n$; hoặc dùng điều kiện cần: $\Delta$ là số chính phương. Cuối cùng phải thử lại từng giá trị tham số.

**7. Parabol và đường thẳng.** Cho $(P): y=ax^2$ ($a\ne0$) và $(d): y=kx+n$. Hoành độ giao điểm là nghiệm của
$$ax^2-kx-n=0.\qquad(*)$$
$(d)$ cắt $(P)$ tại hai điểm phân biệt $\iff (*)$ có $\Delta>0$; $(d)$ tiếp xúc $(P)$ $\iff \Delta=0$; không giao $\iff\Delta<0$. Hai giao điểm nằm về hai phía trục tung $\iff (*)$ có hai nghiệm trái dấu. Tung độ giao điểm: $y_i=ax_i^2=kx_i+n$.

## Các dạng toán và ví dụ

### Dạng 1: Tính biểu thức của nghiệm, lập phương trình bậc hai

Phương pháp: kiểm tra phương trình có nghiệm, viết $S,P$; biến đổi biểu thức về $S,P$ (biểu thức đối xứng) hoặc hạ bậc (biểu thức không đối xứng). Để lập phương trình có hai nghiệm $y_1,y_2$, tính $y_1+y_2$ và $y_1y_2$ rồi dùng định lí đảo.

:::example
Gọi $x_1,x_2$ là hai nghiệm của phương trình $x^2-5x+2=0$. Không giải phương trình, hãy tính
$$A=x_1^2+x_2^2,\quad B=x_1^3+x_2^3,\quad C=|x_1-x_2|,\quad D=x_1^2+5x_2.$$

**Lời giải.** $\Delta=25-8=17>0$ nên phương trình có hai nghiệm phân biệt. Theo Vi-ét: $S=x_1+x_2=5$, $P=x_1x_2=2$.

- $A=S^2-2P=25-4=21$.
- $B=S^3-3SP=125-30=95$.
- $C=\sqrt{(x_1-x_2)^2}=\sqrt{S^2-4P}=\sqrt{17}$.
- $D$ không đối xứng. Vì $x_1$ là nghiệm nên $x_1^2=5x_1-2$, do đó $D=5x_1-2+5x_2=5S-2=23$.

Vậy $A=21$, $B=95$, $C=\sqrt{17}$, $D=23$.
:::

:::example
Gọi $x_1,x_2$ là hai nghiệm của phương trình $x^2-4x+2=0$. Lập một phương trình bậc hai có hai nghiệm là $y_1=x_1^2-x_2$ và $y_2=x_2^2-x_1$.

**Lời giải.** $\Delta'=4-2=2>0$, phương trình có hai nghiệm phân biệt với $S=4$, $P=2$. Ta có
$$y_1+y_2=(x_1^2+x_2^2)-(x_1+x_2)=(S^2-2P)-S=12-4=8,$$
$$y_1y_2=x_1^2x_2^2-(x_1^3+x_2^3)+x_1x_2=P^2-(S^3-3SP)+P=4-40+2=-34.$$
Theo định lí Vi-ét đảo, $y_1,y_2$ là hai nghiệm của phương trình
$$y^2-8y-34=0.$$
(Phương trình này có $\Delta'=16+34>0$, phù hợp với việc $y_1,y_2$ là hai số thực.)
:::

### Dạng 2: Tìm tham số để nghiệm thỏa mãn một hệ thức

Phương pháp: (1) tìm điều kiện để phương trình có nghiệm ($a\ne0$, $\Delta\ge0$ hoặc $\Delta>0$); (2) dùng Vi-ét biến đổi hệ thức thành phương trình ẩn $m$; (3) giải và **đối chiếu điều kiện ở bước (1)**; (4) kết luận.

:::example
Tìm $m$ để phương trình $x^2-2(m+1)x+m^2+3=0$ có hai nghiệm $x_1,x_2$ thỏa mãn $x_1^2+x_2^2=22$.

**Lời giải.** Phương trình có hai nghiệm $\iff\Delta'=(m+1)^2-(m^2+3)=2m-2\ge0\iff m\ge1$.

Khi đó $S=2(m+1)$, $P=m^2+3$ và
$$x_1^2+x_2^2=S^2-2P=4(m+1)^2-2(m^2+3)=2m^2+8m-2.$$
Điều kiện bài toán: $2m^2+8m-2=22\iff m^2+4m-12=0\iff (m-2)(m+6)=0\iff m=2$ hoặc $m=-6$.

Đối chiếu $m\ge1$: loại $m=-6$ (khi đó $\Delta'=-14<0$, phương trình vô nghiệm), nhận $m=2$.

Thử lại: $m=2$ cho $x^2-6x+7=0$, $x_{1,2}=3\pm\sqrt2$, $x_1^2+x_2^2=2(9+2)=22$. Đúng.

Vậy $m=2$.
:::

:::example
Cho phương trình $x^2-2(m-1)x+m^2-3m=0$. Tìm $m$ để phương trình có hai nghiệm $x_1,x_2$ thỏa mãn $3x_1-x_2=2$.

**Lời giải.** Phương trình có hai nghiệm $\iff\Delta'=(m-1)^2-(m^2-3m)=m+1\ge0\iff m\ge-1$.

Theo Vi-ét: $x_1+x_2=2m-2$ và $x_1x_2=m^2-3m$. Kết hợp với $3x_1-x_2=2$:
$$\begin{cases} x_1+x_2=2m-2\\ 3x_1-x_2=2\end{cases}\iff \begin{cases} x_1=\dfrac m2\\[1mm] x_2=\dfrac{3m-4}{2}.\end{cases}$$
Thay vào hệ thức tích:
$$\frac{m(3m-4)}{4}=m^2-3m\iff 3m^2-4m=4m^2-12m\iff m^2-8m=0\iff m=0\ \text{hoặc}\ m=8.$$
Cả hai giá trị thỏa $m\ge-1$. Thử lại:
- $m=0$: $x^2+2x=0$ có nghiệm $0$ và $-2$; với $x_1=0$, $x_2=-2$: $3\cdot0-(-2)=2$. Đúng.
- $m=8$: $x^2-14x+40=0$ có nghiệm $4$ và $10$; với $x_1=4$, $x_2=10$: $12-10=2$. Đúng.

Vậy $m\in\{0;\ 8\}$.
:::

### Dạng 3: Dấu các nghiệm

Phương pháp: dùng bảng điều kiện về $\Delta$, $P$, $S$ ở mục Kiến thức; giải từng bất phương trình rồi lấy giao.

:::example
Cho phương trình $x^2-2(m+1)x+m^2-4=0$. Tìm $m$ để phương trình
a) có hai nghiệm trái dấu;
b) có hai nghiệm phân biệt cùng dương;
c) có hai nghiệm phân biệt cùng âm.

**Lời giải.** Ta có $\Delta'=(m+1)^2-(m^2-4)=2m+5$, $S=2(m+1)$, $P=m^2-4$.

a) Hai nghiệm trái dấu $\iff P<0\iff m^2<4\iff -2<m<2$.

b) Hai nghiệm phân biệt cùng dương
$$\iff\begin{cases}\Delta'>0\\ P>0\\ S>0\end{cases}\iff\begin{cases} m>-\frac52\\ m>2\ \text{hoặc}\ m<-2\\ m>-1\end{cases}\iff m>2.$$

c) Hai nghiệm phân biệt cùng âm
$$\iff\begin{cases}\Delta'>0\\ P>0\\ S<0\end{cases}\iff\begin{cases} m>-\frac52\\ m>2\ \text{hoặc}\ m<-2\\ m<-1\end{cases}\iff -\frac52<m<-2.$$

Kiểm tra một giá trị: $m=3$ cho $x^2-8x+5=0$, $S=8>0$, $P=5>0$, $\Delta'=11>0$: hai nghiệm dương phân biệt. $m=-\frac94$ cho $\Delta'=\frac12>0$, $P=\frac{17}{16}>0$, $S=-\frac52<0$: hai nghiệm âm phân biệt.

Đáp số: a) $-2<m<2$; b) $m>2$; c) $-\dfrac52<m<-2$.
:::

### Dạng 4: Nghiệm nguyên của phương trình bậc hai có tham số

Phương pháp: từ Vi-ét khử tham số, đưa về phương trình nghiệm nguyên dạng tích; liệt kê các trường hợp, tìm tham số, thử lại.

:::example
Tìm tất cả các giá trị của $m$ để phương trình $x^2-(m+1)x+2m+3=0$ có nghiệm và mọi nghiệm của nó đều là số nguyên.

**Lời giải.** Giả sử phương trình có hai nghiệm nguyên $x_1,x_2$ (có thể trùng nhau). Theo Vi-ét:
$$x_1+x_2=m+1,\qquad x_1x_2=2m+3.$$
Khử $m$: $x_1x_2-2(x_1+x_2)=2m+3-2m-2=1$, suy ra
$$x_1x_2-2x_1-2x_2+4=5\iff (x_1-2)(x_2-2)=5.$$
Vì $x_1-2$, $x_2-2$ là các số nguyên có tích bằng $5$ nên (không kể thứ tự) $\{x_1-2;\,x_2-2\}=\{1;5\}$ hoặc $\{-1;-5\}$, tức là $\{x_1;x_2\}=\{3;7\}$ hoặc $\{1;-3\}$.

- $\{3;7\}$: $m=x_1+x_2-1=9$.
- $\{1;-3\}$: $m=x_1+x_2-1=-3$.

Thử lại: $m=9$: $x^2-10x+21=0$ có nghiệm $3$ và $7$. $m=-3$: $x^2+2x-3=0$ có nghiệm $1$ và $-3$. Đúng.

Vậy $m\in\{-3;\ 9\}$.
:::

### Dạng 5: Parabol và đường thẳng

Phương pháp: lập phương trình hoành độ giao điểm $(*)$; chuyển yêu cầu hình học (số giao điểm, vị trí so với trục tung, tọa độ, độ dài, diện tích) thành điều kiện về nghiệm của $(*)$ rồi dùng Vi-ét.

:::example
Cho parabol $(P): y=x^2$ và đường thẳng $(d): y=mx+2$.
a) Chứng minh rằng với mọi $m$, $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt $A,B$ nằm về hai phía của trục tung.
b) Gọi $x_1,x_2$ là hoành độ của $A,B$. Tìm $m$ để $|x_1|+|x_2|=3$.
c) Tìm $m$ để tổng tung độ của $A$ và $B$ bằng $13$.

**Lời giải.** Phương trình hoành độ giao điểm: $x^2=mx+2\iff x^2-mx-2=0$. $(1)$

a) Phương trình $(1)$ có $ac=-2<0$ nên luôn có hai nghiệm trái dấu, tức là $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt nằm về hai phía trục tung. Theo Vi-ét: $x_1+x_2=m$, $x_1x_2=-2$.

b) Vì $x_1,x_2$ trái dấu nên $|x_1|\cdot|x_2|=-x_1x_2$, do đó
$$(|x_1|+|x_2|)^2=x_1^2+x_2^2-2x_1x_2=(x_1+x_2)^2-4x_1x_2=m^2+8.$$
Điều kiện $|x_1|+|x_2|=3\iff m^2+8=9\iff m=\pm1$.
Thử lại: $m=1$: $x^2-x-2=0$ có nghiệm $2,-1$, $|2|+|-1|=3$; $m=-1$: $x^2+x-2=0$ có nghiệm $1,-2$. Đúng.

c) Tung độ: $y_1=x_1^2$, $y_2=x_2^2$. Ta có $y_1+y_2=x_1^2+x_2^2=m^2+4$. Điều kiện $m^2+4=13\iff m=\pm3$. Thử lại $m=3$: $x^2-3x-2=0$, $x_1^2+x_2^2=9+4=13$. Đúng; $m=-3$ tương tự.

Đáp số: b) $m=\pm1$; c) $m=\pm3$.
:::

:::example
Cho parabol $(P): y=x^2$ và đường thẳng $(d): y=2(m+1)x-2m$. Tìm $m$ để $(d)$ cắt $(P)$ tại hai điểm phân biệt có hoành độ $x_1,x_2$ là độ dài hai cạnh góc vuông của một tam giác vuông có cạnh huyền bằng $2\sqrt3$.

**Lời giải.** Phương trình hoành độ giao điểm: $x^2-2(m+1)x+2m=0$. Ta có $\Delta'=(m+1)^2-2m=m^2+1>0$ với mọi $m$, nên $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt; theo Vi-ét $S=2(m+1)$, $P=2m$.

$x_1,x_2$ là độ dài hai cạnh nên $x_1>0$, $x_2>0$
$$\iff\begin{cases} S>0\\ P>0\end{cases}\iff\begin{cases} m>-1\\ m>0\end{cases}\iff m>0.$$
Hai số dương bất kì luôn là độ dài hai cạnh góc vuông của một tam giác vuông; theo định lí Py-ta-go, cạnh huyền bằng $2\sqrt3$ khi và chỉ khi
$$x_1^2+x_2^2=12\iff S^2-2P=12\iff 4(m+1)^2-4m=12\iff m^2+m-2=0\iff m=1\ \text{hoặc}\ m=-2.$$
Đối chiếu $m>0$: chỉ nhận $m=1$.

Thử lại: $m=1$: $x^2-4x+2=0$ có nghiệm $2\pm\sqrt2$ đều dương và $(2+\sqrt2)^2+(2-\sqrt2)^2=12=(2\sqrt3)^2$. Đúng.

Vậy $m=1$.
:::

## Sai lầm thường gặp

:::warning
- Dùng Vi-ét rồi giải ra $m$ nhưng không đối chiếu điều kiện có nghiệm: ở Ví dụ 3, $m=-6$ làm phương trình vô nghiệm nên phải loại.
- Khi hệ số $a$ chứa tham số, quên xét $a=0$ (phương trình có thể có đúng một nghiệm), hoặc quên điều kiện $a\ne0$ khi áp dụng Vi-ét.
- Nhầm "hai nghiệm" ($\Delta\ge0$) với "hai nghiệm phân biệt" ($\Delta>0$); với bài hai nghiệm cùng dương chỉ xét $S>0$, $P>0$ mà quên $\Delta$.
- Với hệ thức không đối xứng hoặc có trị tuyệt đối, căn thức ($|x_1|+|x_2|$, $x_1=x_2^2$, ...) biến đổi mà không xét dấu nghiệm, không thử lại cách gán nhãn $x_1,x_2$.
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
Gọi $x_1,x_2$ là hai nghiệm của $x^2-6x+4=0$. Không giải phương trình, tính $x_1^2+x_2^2$, $\dfrac1{x_1}+\dfrac1{x_2}$ và $(x_1-x_2)^2$.

::solution
$\Delta'=9-4=5>0$; $S=6$, $P=4$.
$x_1^2+x_2^2=S^2-2P=36-8=28$; $\dfrac1{x_1}+\dfrac1{x_2}=\dfrac SP=\dfrac64=\dfrac32$; $(x_1-x_2)^2=S^2-4P=36-16=20$.
:::

:::exercise
Tìm hai số $u,v$ trong mỗi trường hợp sau:
a) $u+v=11$, $uv=28$; b) $u+v=3$, $uv=-40$; c) $u+v=2$, $uv=5$.

::solution
$u,v$ là nghiệm của $t^2-St+P=0$ (tồn tại khi $S^2\ge4P$).
a) $t^2-11t+28=0\iff t\in\{4;7\}$: $(u;v)=(4;7)$ hoặc $(7;4)$.
b) $t^2-3t-40=0\iff t\in\{8;-5\}$: $(u;v)=(8;-5)$ hoặc $(-5;8)$.
c) $S^2-4P=4-20<0$: không tồn tại hai số thực $u,v$ như vậy.
:::

:::exercise
Cho phương trình $x^2-2(m-1)x+m-3=0$.
a) Chứng minh phương trình luôn có hai nghiệm phân biệt với mọi $m$.
b) Tìm một hệ thức liên hệ giữa hai nghiệm $x_1,x_2$ không phụ thuộc vào $m$.

::solution
a) $\Delta'=(m-1)^2-(m-3)=m^2-3m+4=\left(m-\dfrac32\right)^2+\dfrac74>0$ với mọi $m$.
b) Theo Vi-ét: $x_1+x_2=2m-2$, $x_1x_2=m-3$. Từ đẳng thức thứ hai, $m=x_1x_2+3$; thay vào đẳng thức thứ nhất: $x_1+x_2=2x_1x_2+4$. Vậy hệ thức cần tìm là
$$x_1+x_2-2x_1x_2=4.$$
(Kiểm tra với $m=3$: $x^2-4x=0$ có nghiệm $0,4$: $0+4-0=4$. Đúng.)
:::

:::exercise
Tìm $m$ để phương trình $x^2+4x+m-1=0$ có hai nghiệm $x_1,x_2$ thỏa mãn $x_1^2+x_2^2=10$.

::solution
Có hai nghiệm $\iff\Delta'=4-(m-1)=5-m\ge0\iff m\le5$. Khi đó $S=-4$, $P=m-1$ và
$$x_1^2+x_2^2=16-2(m-1)=18-2m=10\iff m=4\ (\text{thỏa } m\le5).$$
Thử lại: $x^2+4x+3=0$ có nghiệm $-1,-3$, $1+9=10$. Đáp số $m=4$.
:::

:::exercise
Cho phương trình $x^2-2x+m+3=0$. Tìm $m$ để phương trình
a) có hai nghiệm trái dấu;
b) có hai nghiệm phân biệt cùng dương.

::solution
a) Trái dấu $\iff P=m+3<0\iff m<-3$.
b) Hai nghiệm phân biệt cùng dương $\iff\Delta'=1-(m+3)=-m-2>0$, $P=m+3>0$, $S=2>0$ $\iff -3<m<-2$.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
Tìm $m$ để phương trình $x^2-(m+3)x+2m+2=0$ có hai nghiệm phân biệt $x_1,x_2$ thỏa mãn $x_1^2+x_2^2=8$.

::solution
$\Delta=(m+3)^2-4(2m+2)=m^2-2m+1=(m-1)^2$. Hai nghiệm phân biệt $\iff m\ne1$.
$x_1^2+x_2^2=(m+3)^2-2(2m+2)=m^2+2m+5$. Điều kiện: $m^2+2m+5=8\iff m^2+2m-3=0\iff m=1$ hoặc $m=-3$.
Loại $m=1$ (nghiệm kép). Với $m=-3$: $x^2-4=0$ có nghiệm $\pm2$, $4+4=8$. Đáp số $m=-3$.
:::

:::exercise
Tìm $m$ để phương trình $x^2-6x+m=0$ có hai nghiệm, trong đó một nghiệm bằng bình phương của nghiệm kia.

::solution
Có nghiệm $\iff\Delta'=9-m\ge0\iff m\le9$. Gọi hai nghiệm là $x_1,x_2$ với $x_1=x_2^2$. Theo Vi-ét $x_1+x_2=6$, nên $x_2^2+x_2-6=0\iff x_2=2$ hoặc $x_2=-3$.
- $x_2=2$, $x_1=4$: $m=x_1x_2=8$.
- $x_2=-3$, $x_1=9$: $m=x_1x_2=-27$.

Cả hai thỏa $m\le9$. Thử lại: $m=8$: $x^2-6x+8=0$ có nghiệm $2,4$ và $4=2^2$; $m=-27$: $x^2-6x-27=0$ có nghiệm $9,-3$ và $9=(-3)^2$. Đáp số $m\in\{-27;\ 8\}$.
:::

:::exercise
Cho phương trình $x^2-2mx+2m-3=0$. Chứng minh phương trình luôn có hai nghiệm phân biệt $x_1,x_2$ và tìm giá trị nhỏ nhất của $A=x_1^2+x_2^2$.

::solution
$\Delta'=m^2-2m+3=(m-1)^2+2>0$ với mọi $m$. Theo Vi-ét $S=2m$, $P=2m-3$, nên
$$A=S^2-2P=4m^2-4m+6=(2m-1)^2+5\ge5.$$
Dấu bằng khi $m=\dfrac12$ (khi đó phương trình $x^2-x-2=0$ có nghiệm $2,-1$, $A=4+1=5$). Giá trị nhỏ nhất của $A$ là $5$, đạt khi $m=\dfrac12$.
:::

:::exercise
Cho parabol $(P): y=x^2$ và đường thẳng $(d): y=2x+m$. Tìm $m$ để
a) $(d)$ cắt $(P)$ tại hai điểm phân biệt nằm về hai phía của trục tung;
b) $(d)$ cắt $(P)$ tại hai điểm phân biệt cùng nằm bên phải trục tung;
c) $(d)$ tiếp xúc với $(P)$; khi đó tìm tọa độ tiếp điểm.

::solution
Phương trình hoành độ giao điểm: $x^2-2x-m=0$, có $\Delta'=1+m$, $S=2$, $P=-m$.
a) Hai nghiệm trái dấu $\iff -m<0\iff m>0$.
b) Hai nghiệm dương phân biệt $\iff \Delta'>0,\ P>0,\ S>0\iff m>-1,\ m<0\iff -1<m<0$.
c) Tiếp xúc $\iff\Delta'=0\iff m=-1$. Khi đó nghiệm kép $x=1$, tiếp điểm $(1;1)$.
:::

:::exercise
Gọi $x_1,x_2$ là hai nghiệm của $x^2+3x-5=0$. Lập phương trình bậc hai có hai nghiệm là $y_1=2x_1-x_2$ và $y_2=2x_2-x_1$.

::solution
$\Delta=9+20=29>0$; $S=-3$, $P=-5$.
$y_1+y_2=x_1+x_2=-3$;
$y_1y_2=4x_1x_2-2x_1^2-2x_2^2+x_1x_2=5P-2(S^2-2P)=9P-2S^2=-45-18=-63$.
Phương trình cần lập: $y^2+3y-63=0$.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
Tìm các số nguyên $m$ để phương trình $x^2-(m+1)x+3m-2=0$ có nghiệm nguyên.

::solution
Giả sử phương trình có nghiệm nguyên $x_1$. Nghiệm còn lại $x_2=m+1-x_1$ cũng là số nguyên. Theo Vi-ét: $x_1+x_2=m+1$, $x_1x_2=3m-2$. Khử $m$ (thay $m=x_1+x_2-1$):
$$x_1x_2=3(x_1+x_2)-5\iff x_1x_2-3x_1-3x_2+9=4\iff (x_1-3)(x_2-3)=4.$$
Các cặp số nguyên có tích bằng $4$ (không kể thứ tự): $(1;4)$, $(2;2)$, $(-1;-4)$, $(-2;-2)$. Tương ứng:
- $\{x_1;x_2\}=\{4;7\}$: $m=10$;
- $x_1=x_2=5$: $m=9$;
- $\{x_1;x_2\}=\{2;-1\}$: $m=0$;
- $x_1=x_2=1$: $m=1$.

Thử lại: $m=10$: $x^2-11x+28=0$ có nghiệm $4,7$; $m=9$: $x^2-10x+25=0$ có nghiệm kép $5$; $m=0$: $x^2-x-2=0$ có nghiệm $-1,2$; $m=1$: $x^2-2x+1=0$ có nghiệm kép $1$. Đúng.
Đáp số: $m\in\{0;\ 1;\ 9;\ 10\}$.
:::

:::exercise
Cho phương trình $(m-1)x^2-2mx+m+2=0$ ($m$ là tham số).
a) Tìm $m$ để phương trình có đúng một nghiệm.
b) Tìm $m$ để phương trình có hai nghiệm phân biệt $x_1,x_2$ thỏa mãn $\dfrac1{x_1}+\dfrac1{x_2}=-2$.

::solution
a) Nếu $m=1$: phương trình thành $-2x+3=0\iff x=\dfrac32$, có đúng một nghiệm.
Nếu $m\ne1$: $\Delta'=m^2-(m-1)(m+2)=2-m$. Phương trình có đúng một nghiệm (nghiệm kép) $\iff\Delta'=0\iff m=2$; khi đó $x^2-4x+4=0$ có nghiệm $x=2$.
Vậy $m\in\{1;\ 2\}$.

b) Cần $m\ne1$ và $\Delta'=2-m>0$, tức $m<2$, $m\ne1$. Để biểu thức xác định cần $x_1x_2\ne0\iff P=\dfrac{m+2}{m-1}\ne0\iff m\ne-2$. Theo Vi-ét $S=\dfrac{2m}{m-1}$, nên
$$\frac1{x_1}+\frac1{x_2}=\frac SP=\frac{2m}{m+2}=-2\iff 2m=-2m-4\iff m=-1.$$
$m=-1$ thỏa mãn các điều kiện. Thử lại: $-2x^2+2x+1=0$ có $S=1$, $P=-\frac12$, $\frac SP=-2$. Đáp số $m=-1$.
:::

:::exercise
Tìm $m$ để phương trình $x^2-2mx+m+2=0$ có hai nghiệm phân biệt đều lớn hơn $1$.

::solution
Hai nghiệm phân biệt $\iff\Delta'=m^2-m-2=(m+1)(m-2)>0\iff m<-1$ hoặc $m>2$.
Hai số thực $x_1-1$ và $x_2-1$ cùng dương khi và chỉ khi tổng và tích của chúng dương:
$$(x_1-1)+(x_2-1)=2m-2>0\iff m>1;$$
$$(x_1-1)(x_2-1)=x_1x_2-(x_1+x_2)+1=(m+2)-2m+1=3-m>0\iff m<3.$$
Kết hợp: $2<m<3$. (Kiểm tra $m=\frac52$: $x^2-5x+\frac92=0$ có nghiệm $\frac{5\pm\sqrt7}{2}\approx1{,}18$ và $3{,}82$, đều lớn hơn $1$.)
Đáp số: $2<m<3$.
:::

:::exercise
Trong mặt phẳng tọa độ $Oxy$, cho parabol $(P): y=\dfrac12x^2$ và đường thẳng $(d)$ đi qua điểm $I(0;2)$ có hệ số góc $m$.
a) Chứng minh rằng với mọi $m$, $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt $A,B$.
b) Chứng minh tam giác $OAB$ vuông tại $O$.
c) Tìm $m$ để diện tích tam giác $OAB$ bằng $4\sqrt2$.

::solution
$(d): y=mx+2$. Phương trình hoành độ giao điểm: $\dfrac12x^2=mx+2\iff x^2-2mx-4=0$. $(1)$

a) $(1)$ có $ac=-4<0$ nên luôn có hai nghiệm trái dấu $x_1,x_2$: $(d)$ luôn cắt $(P)$ tại hai điểm phân biệt $A\left(x_1;\frac{x_1^2}{2}\right)$, $B\left(x_2;\frac{x_2^2}{2}\right)$. Theo Vi-ét: $x_1+x_2=2m$, $x_1x_2=-4$.

b) Tính các bình phương độ dài:
$$OA^2+OB^2-AB^2=\left(x_1^2+\frac{x_1^4}{4}\right)+\left(x_2^2+\frac{x_2^4}{4}\right)-\left[(x_1-x_2)^2+\frac{(x_1^2-x_2^2)^2}{4}\right]=2x_1x_2+\frac{x_1^2x_2^2}{2}.$$
Với $x_1x_2=-4$: $2\cdot(-4)+\dfrac{16}{2}=0$. Vậy $OA^2+OB^2=AB^2$; theo định lí Py-ta-go đảo, tam giác $OAB$ vuông tại $O$.

c) Vì $x_1,x_2$ trái dấu nên $A,B$ nằm về hai phía trục tung, đoạn $AB$ cắt trục tung tại $I(0;2)$. Khoảng cách từ $A$, $B$ đến trục tung lần lượt là $|x_1|$, $|x_2|$, nên
$$S_{OAB}=S_{OAI}+S_{OBI}=\frac12\cdot OI\cdot|x_1|+\frac12\cdot OI\cdot|x_2|=|x_1|+|x_2|=|x_1-x_2|$$
(do $OI=2$ và $x_1,x_2$ trái dấu). Mà $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2=4m^2+16$, nên $S_{OAB}=2\sqrt{m^2+4}$.
$S_{OAB}=4\sqrt2\iff\sqrt{m^2+4}=2\sqrt2\iff m^2=4\iff m=\pm2$.
Thử lại $m=2$: $x^2-4x-4=0$ có nghiệm $2\pm2\sqrt2$, $|x_1-x_2|=4\sqrt2$. Đúng; $m=-2$ tương tự.
Đáp số: $m=\pm2$.
:::

:::exercise
Gọi $x_1,x_2$ là hai nghiệm của phương trình $x^2-3x+1=0$. Với mỗi số nguyên dương $n$, đặt $S_n=x_1^n+x_2^n$.
a) Chứng minh $S_{n+2}=3S_{n+1}-S_n$ với mọi $n\ge1$.
b) Chứng minh $S_n$ là số nguyên và không chia hết cho $5$ với mọi số nguyên dương $n$.
c) Tính $x_1^5+x_2^5$.

::solution
$\Delta=9-4=5>0$; $x_1+x_2=3$, $x_1x_2=1$.

a) Vì $x_1$ là nghiệm nên $x_1^2=3x_1-1$; nhân hai vế với $x_1^n$: $x_1^{n+2}=3x_1^{n+1}-x_1^n$. Tương tự $x_2^{n+2}=3x_2^{n+1}-x_2^n$. Cộng vế theo vế được $S_{n+2}=3S_{n+1}-S_n$.

b) $S_1=3$, $S_2=(x_1+x_2)^2-2x_1x_2=7$ là số nguyên; theo hệ thức ở câu a) và quy nạp, mọi $S_n$ đều là số nguyên.
Ta chứng minh bằng quy nạp: $S_n\equiv3\pmod5$ nếu $n$ lẻ và $S_n\equiv2\pmod5$ nếu $n$ chẵn. Điều này đúng với $n=1,2$. Giả sử đúng với $n$ và $n+1$.
- Nếu $n$ lẻ: $S_{n+2}=3S_{n+1}-S_n\equiv3\cdot2-3=3\pmod5$, và $n+2$ lẻ.
- Nếu $n$ chẵn: $S_{n+2}\equiv3\cdot3-2=7\equiv2\pmod5$, và $n+2$ chẵn.

Vậy khẳng định đúng với mọi $n\ge1$; vì số dư khi chia $S_n$ cho $5$ luôn là $2$ hoặc $3$ nên $S_n$ không chia hết cho $5$.

c) $S_3=3\cdot7-3=18$, $S_4=3\cdot18-7=47$, $S_5=3\cdot47-18=123$. Vậy $x_1^5+x_2^5=123$ (và $123\equiv3\pmod5$, phù hợp với câu b).
:::

</div>
