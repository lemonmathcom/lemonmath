---
title: Ứng dụng hình học của phép tính vi phân
description: Tiếp tuyến và pháp diện của đường cong, tiếp diện và pháp tuyến của mặt cong, giao tuyến của hai mặt, độ cong và bán kính cong, hình bao của họ đường cong.
minutes: 55
---

:::goals
- Viết phương trình tiếp tuyến và pháp diện của một đường cong cho bởi tham số hoặc là giao của hai mặt.
- Viết phương trình tiếp diện và pháp tuyến của một mặt cong cho bởi $F(x,y,z)=0$ hoặc $z=f(x,y)$.
- Tính độ cong và bán kính cong của đường cong phẳng và đường cong trong không gian.
- Tìm hình bao của một họ đường cong phẳng.
:::

Ở Giải tích 1, đạo hàm cho bạn hệ số góc của tiếp tuyến với một đồ thị phẳng. Sang Giải tích 2, ý tưởng ấy được mở rộng lên không gian ba chiều: đạo hàm của một hàm vectơ cho hướng của đường cong, còn vectơ gradient cho hướng vuông góc với một mặt cong. Hai vectơ này là chìa khoá của toàn bộ bài học.

Những câu hỏi tưởng chỉ có trong sách lại xuất hiện rất cụ thể ngoài đời: đường cua của một con đường cần bán kính cong bao nhiêu để xe chạy an toàn, ánh sáng phản xạ trên gương cong đi theo hướng nào, hay một tấm thép uốn cong cần cắt theo đường bao nào. Đây cũng là chương mở đầu quen thuộc của học phần Giải tích 2, với những câu hỏi gần như chắc chắn có trong đề thi.

:::note Bài này trong đề cương
Ứng với chương 1 (ứng dụng của phép tính vi phân trong hình học) của học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.02.
:::

## Tiếp tuyến và pháp diện của đường cong

Một đường cong trong không gian thường được cho bởi **hàm vectơ** $\vec r(t)=\big(x(t),y(t),z(t)\big)$. Khi $t$ chạy, điểm đầu mút của $\vec r(t)$ vạch nên đường cong. Đạo hàm $\vec r\,'(t)=\big(x'(t),y'(t),z'(t)\big)$ là **vectơ tiếp tuyến**: nếu coi $t$ là thời gian, đó chính là vận tốc của điểm chuyển động.

:::definition Tiếp tuyến và pháp diện
Cho đường cong $\vec r(t)$ và điểm $M_0=\vec r(t_0)$ với $\vec r\,'(t_0)\neq\vec0$. **Tiếp tuyến** tại $M_0$ là đường thẳng
$$\frac{x-x_0}{x'(t_0)}=\frac{y-y_0}{y'(t_0)}=\frac{z-z_0}{z'(t_0)}.$$
**Pháp diện** tại $M_0$ là mặt phẳng đi qua $M_0$ và vuông góc với tiếp tuyến:
$$x'(t_0)(x-x_0)+y'(t_0)(y-y_0)+z'(t_0)(z-z_0)=0.$$
:::

Khi một thành phần của vectơ chỉ phương bằng $0$, ta vẫn viết số $0$ ở mẫu theo quy ước, hiểu là tử số tương ứng cũng bằng $0$.

:::example Tiếp tuyến của đường xoắn ốc
Viết phương trình tiếp tuyến và pháp diện của đường xoắn ốc $\vec r(t)=(\cos t,\sin t,t)$ tại điểm ứng với $t=\frac\pi2$.

**Lời giải.** Tại $t=\frac\pi2$, điểm là $M_0\left(0;1;\frac\pi2\right)$. Ta có $\vec r\,'(t)=(-\sin t,\cos t,1)$, nên $\vec r\,'\left(\frac\pi2\right)=(-1;0;1)$.

Tiếp tuyến: $\dfrac{x}{-1}=\dfrac{y-1}{0}=\dfrac{z-\frac\pi2}{1}$.

Pháp diện: $-x+\left(z-\frac\pi2\right)=0$, tức $x-z+\frac\pi2=0$.

Vậy tiếp tuyến nằm trong mặt phẳng $y=1$, nghiêng lên với độ dốc $1$, đúng như hình ảnh một cầu thang xoắn.
:::

## Tiếp diện và pháp tuyến của mặt cong

Với mặt cong cho bởi phương trình ẩn $F(x,y,z)=0$, vectơ gradient $\nabla F=\left(F'_x,F'_y,F'_z\right)$ luôn vuông góc với mặt. Lí do: với mọi đường cong $\vec r(t)$ nằm trên mặt, $F\big(\vec r(t)\big)=0$; đạo hàm theo $t$ cho $\nabla F\cdot\vec r\,'(t)=0$, tức gradient vuông góc với mọi tiếp tuyến.

:::definition Tiếp diện và pháp tuyến
Cho mặt $F(x,y,z)=0$ và điểm $M_0$ trên mặt với $\nabla F(M_0)\neq\vec0$. **Tiếp diện** tại $M_0$ là
$$F'_x(M_0)(x-x_0)+F'_y(M_0)(y-y_0)+F'_z(M_0)(z-z_0)=0,$$
và **pháp tuyến** tại $M_0$ là
$$\frac{x-x_0}{F'_x(M_0)}=\frac{y-y_0}{F'_y(M_0)}=\frac{z-z_0}{F'_z(M_0)}.$$
Nếu mặt cho bởi $z=f(x,y)$, tiếp diện tại $M_0$ là $z-z_0=f'_x(x_0,y_0)(x-x_0)+f'_y(x_0,y_0)(y-y_0)$.
:::

Công thức thứ hai chỉ là trường hợp riêng của công thức thứ nhất với $F=f(x,y)-z$. Nó cũng giải thích vì sao vi phân toàn phần $dz=f'_xdx+f'_ydy$ cho "xấp xỉ tuyến tính": gần $M_0$, mặt cong gần như trùng với tiếp diện.

:::example Tiếp diện của một mặt elipxoit
Viết phương trình tiếp diện và pháp tuyến của mặt $x^2+2y^2+3z^2=6$ tại $M_0(1;1;1)$.

**Lời giải.** Kiểm tra: $1+2+3=6$, nên $M_0$ nằm trên mặt. Với $F=x^2+2y^2+3z^2-6$ ta có $\nabla F=(2x,4y,6z)$, nên $\nabla F(M_0)=(2;4;6)$, cùng phương với $(1;2;3)$.

Tiếp diện: $(x-1)+2(y-1)+3(z-1)=0$, tức $x+2y+3z=6$.

Pháp tuyến: $\dfrac{x-1}{1}=\dfrac{y-1}{2}=\dfrac{z-1}{3}$.
:::

:::example Tiếp diện của một parabolit
Viết phương trình tiếp diện của mặt $z=x^2+y^2$ tại điểm $M_0(1;2;5)$.

**Lời giải.** $f'_x=2x=2$, $f'_y=2y=4$ tại $(1;2)$. Tiếp diện:
$$z-5=2(x-1)+4(y-2)\iff2x+4y-z=5.$$
Kiểm tra lại bằng cách thay $M_0$: $2+8-5=5$, đúng.
:::

## Giao tuyến của hai mặt

Đường cong trong đề thi nhiều khi không cho dưới dạng tham số mà là giao của hai mặt $F=0$ và $G=0$. Tiếp tuyến của giao tuyến nằm trong cả hai tiếp diện, nên vuông góc với cả $\nabla F$ và $\nabla G$. Vì vậy vectơ chỉ phương của nó là **tích có hướng**
$$\vec u=\nabla F(M_0)\times\nabla G(M_0).$$

:::example Tiếp tuyến của một đường tròn trong không gian
Viết phương trình tiếp tuyến của đường cong $\begin{cases}x^2+y^2+z^2=6\\x+y+z=0\end{cases}$ tại $M_0(1;-2;1)$.

**Lời giải.** Kiểm tra: $1+4+1=6$ và $1-2+1=0$. Ta có $\nabla F(M_0)=(2;-4;2)$, cùng phương với $(1;-2;1)$, và $\nabla G=(1;1;1)$. Do đó
$$\vec u=(1;-2;1)\times(1;1;1)=(-3;0;3),$$
cùng phương với $(1;0;-1)$. Tiếp tuyến: $\dfrac{x-1}{1}=\dfrac{y+2}{0}=\dfrac{z-1}{-1}$.

Giao của một mặt cầu với một mặt phẳng qua tâm là một đường tròn lớn; tiếp tuyến của nó vuông góc với bán kính $\overrightarrow{OM_0}=(1;-2;1)$. Kiểm tra: $(1;0;-1)\cdot(1;-2;1)=0$, đúng.
:::

## Độ cong và bán kính cong

**Độ cong** $k$ đo mức độ "bẻ lái" của đường cong: đường thẳng có $k=0$, đường tròn bán kính $R$ có $k=\frac1R$. Với một đường cong bất kì, **bán kính cong** $R=\frac1k$ là bán kính của đường tròn ôm sát đường cong nhất tại điểm đó.

| Đường cong | Công thức độ cong |
|---|---|
| $y=f(x)$ | $k=\dfrac{\lvert y''\rvert}{\left(1+y'^2\right)^{3/2}}$ |
| $x=x(t)$, $y=y(t)$ | $k=\dfrac{\lvert x'y''-x''y'\rvert}{\left(x'^2+y'^2\right)^{3/2}}$ |
| $\vec r(t)$ trong không gian | $k=\dfrac{\left\lvert\vec r\,'\times\vec r\,''\right\rvert}{\left\lvert\vec r\,'\right\rvert^3}$ |

:::example Độ cong của parabol và elip
a) Tính độ cong của parabol $y=x^2$ tại $x=0$ và tại $x=1$. b) Tính độ cong của elip $x=2\cos t$, $y=\sin t$ tại các đỉnh $(2;0)$ và $(0;1)$.

**Lời giải.** a) $y'=2x$, $y''=2$. Tại $x=0$: $k=\frac{2}{1}=2$, bán kính cong $R=\frac12$. Tại $x=1$: $k=\frac{2}{5^{3/2}}=\frac{2}{5\sqrt5}\approx0{,}18$. Càng ra xa đỉnh, parabol càng "thẳng" lại.

b) $x'=-2\sin t$, $y'=\cos t$, $x''=-2\cos t$, $y''=-\sin t$. Tại $t=0$ (điểm $(2;0)$): $k=\frac{\lvert0\cdot0-(-2)\cdot1\rvert}{1^{3}}=2$. Tại $t=\frac\pi2$ (điểm $(0;1)$): $k=\frac{\lvert(-2)(-1)-0\rvert}{2^3}=\frac14$.

Đỉnh trên trục lớn cong gấp $8$ lần đỉnh trên trục nhỏ, đúng như hình dạng "dẹt" của elip.
:::

:::graph Đường tròn mật tiếp của parabol $y=x^2$ tại đỉnh có bán kính $\frac12$, tâm $\left(0;\frac12\right)$
alt: Parabol y = x bình phương và đường tròn nét đứt tâm (0; 0,5), bán kính 0,5, ôm sát parabol tại gốc toạ độ
x: -1.5..1.5
y: -0.3..1.6
plot: x^2 ; -1.2..1.2
plot: 0.5+sqrt(0.25-x^2) ; -0.5..0.5 ; dashed
plot: 0.5-sqrt(0.25-x^2) ; -0.5..0.5 ; dashed
point: (0, 0.5) "tâm cong"
:::

## Hình bao của họ đường cong

Cho một họ đường cong $F(x,y,c)=0$ phụ thuộc tham số $c$. **Hình bao** của họ là đường cong tiếp xúc với mọi đường trong họ. Để tìm nó, ta khử $c$ từ hệ
$$\begin{cases}F(x,y,c)=0\\F'_c(x,y,c)=0.\end{cases}$$
Đường tìm được có thể chứa thêm các điểm kì dị của họ (nơi $F'_x=F'_y=0$), nên cần loại những điểm này ra nếu có.

:::example Hình bao của một họ đường thẳng
Tìm hình bao của họ đường thẳng $x\cos c+y\sin c-1=0$.

**Lời giải.** $F'_c=-x\sin c+y\cos c=0$. Giải hệ hai phương trình theo $x,y$: $x=\cos c$, $y=\sin c$. Khử $c$ được $x^2+y^2=1$.

Mỗi đường thẳng trong họ cách gốc toạ độ đúng $1$ đơn vị, nên họ là tập các tiếp tuyến của đường tròn đơn vị, và hình bao chính là đường tròn ấy.
:::

## Các dạng bài thường gặp trong đề thi

Chương này thường chiếm một câu khoảng $1$ điểm ở đầu đề Giải tích 2. Lời giải ngắn, nhưng rất dễ mất điểm vì nhầm dấu hoặc quên kiểm tra điểm có nằm trên mặt hay không.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tiếp tuyến, pháp diện | đường cong cho bởi tham số | vectơ chỉ phương $\vec r\,'(t_0)$ |
| Tiếp diện, pháp tuyến | mặt $F(x,y,z)=0$ hoặc $z=f(x,y)$ | vectơ pháp tuyến $\nabla F(M_0)$ |
| Giao tuyến hai mặt | đường cong cho bởi hệ hai phương trình | $\vec u=\nabla F\times\nabla G$ |
| Tiếp diện song song mặt phẳng cho trước | "song song với", "vuông góc với" | cho $\nabla F$ cùng phương với vectơ pháp tuyến đã biết |
| Độ cong | "độ cong", "bán kính cong" | chọn đúng công thức theo cách cho đường cong |
| Hình bao | "họ đường cong phụ thuộc tham số" | khử $c$ từ $F=0$, $F'_c=0$ |

:::example Tiếp diện của mặt cho bởi hàm arctan (đề thi)
Viết phương trình tiếp diện của mặt $z=\arctan\dfrac yx$ tại $M_0\left(1;1;\frac\pi4\right)$.

**Lời giải.** $f'_x=\dfrac{-y}{x^2+y^2}$, $f'_y=\dfrac{x}{x^2+y^2}$. Tại $(1;1)$: $f'_x=-\frac12$, $f'_y=\frac12$. Tiếp diện:
$$z-\frac\pi4=-\frac12(x-1)+\frac12(y-1)\iff x-y+2z-\frac\pi2=0.$$
Sai lầm hay gặp là quên dấu trừ của $f'_x$, khi đó tiếp diện sai hẳn.
:::

:::example Tiếp diện song song với một mặt phẳng (đề thi)
Viết phương trình các tiếp diện của mặt $x^2+2y^2+z^2=1$ song song với mặt phẳng $x-y+2z=0$.

**Lời giải.** $\nabla F=(2x,4y,2z)$ phải cùng phương với $(1;-1;2)$: $2x=\lambda$, $4y=-\lambda$, $2z=2\lambda$, tức $x=\frac\lambda2$, $y=-\frac\lambda4$, $z=\lambda$. Thay vào phương trình mặt:
$$\frac{\lambda^2}4+\frac{\lambda^2}8+\lambda^2=1\iff\lambda^2=\frac8{11}.$$
Tiếp diện có dạng $x-y+2z=d$ với $d=\frac\lambda2+\frac\lambda4+2\lambda=\frac{11\lambda}4=\pm\frac{\sqrt{22}}2$.

Vậy có hai tiếp diện: $x-y+2z=\dfrac{\sqrt{22}}2$ và $x-y+2z=-\dfrac{\sqrt{22}}2$, đối xứng nhau qua gốc toạ độ, đúng như tính đối xứng của elipxoit.
:::

## Thuật ngữ

:::terms
- hàm vectơ | vector-valued function
- vectơ tiếp tuyến | tangent vector
- tiếp tuyến | tangent line
- pháp diện | normal plane
- tiếp diện | tangent plane
- pháp tuyến | normal line
- vectơ gradient | gradient vector
- giao tuyến | curve of intersection
- độ cong | curvature
- bán kính cong | radius of curvature
- đường tròn mật tiếp | osculating circle
- hình bao | envelope
:::

## Tóm tắt

- Đường cong tham số: vectơ chỉ phương tiếp tuyến là $\vec r\,'(t_0)$, cũng là vectơ pháp tuyến của pháp diện.
- Mặt $F=0$: vectơ pháp tuyến là $\nabla F(M_0)$; với $z=f(x,y)$, tiếp diện là $z-z_0=f'_x(x-x_0)+f'_y(y-y_0)$.
- Giao tuyến của hai mặt: vectơ chỉ phương tiếp tuyến là $\nabla F\times\nabla G$.
- Độ cong $y=f(x)$: $k=\frac{\lvert y''\rvert}{(1+y'^2)^{3/2}}$; trong không gian: $k=\frac{\lvert\vec r\,'\times\vec r\,''\rvert}{\lvert\vec r\,'\rvert^3}$; bán kính cong $R=\frac1k$.
- Hình bao: khử $c$ từ $F(x,y,c)=0$ và $F'_c=0$.

## Luyện tập

Trước mỗi bài, bạn hãy kiểm tra điểm đã cho có thật sự nằm trên đường hay mặt không. Bước này chỉ mất vài giây nhưng giúp phát hiện sớm những lỗi chép đề.

:::exercise
Viết phương trình tiếp tuyến và pháp diện của đường cong $\vec r(t)=\left(t,t^2,t^3\right)$ tại điểm ứng với $t=1$.

::hint
**Kiến thức:** vectơ chỉ phương $\vec r\,'(t_0)$.

**Gợi ý các bước:**
1. Tìm điểm $M_0=\vec r(1)$ và $\vec r\,'(1)$.
2. Viết tiếp tuyến, rồi pháp diện.

::solution
$M_0(1;1;1)$, $\vec r\,'(t)=\left(1,2t,3t^2\right)$, $\vec r\,'(1)=(1;2;3)$.

Tiếp tuyến: $\frac{x-1}1=\frac{y-1}2=\frac{z-1}3$. Pháp diện: $(x-1)+2(y-1)+3(z-1)=0$, tức $x+2y+3z=6$.

**Đáp số.** Tiếp tuyến $\frac{x-1}1=\frac{y-1}2=\frac{z-1}3$; pháp diện $x+2y+3z=6$.
:::

:::exercise
Viết phương trình tiếp diện và pháp tuyến của mặt hypebolit $x^2+y^2-z^2=1$ tại $M_0(1;1;1)$.

::hint
**Kiến thức:** vectơ pháp tuyến là $\nabla F(M_0)$.

**Gợi ý các bước:**
1. $\nabla F=(2x,2y,-2z)$.
2. Rút gọn vectơ pháp tuyến rồi viết phương trình.

::solution
$\nabla F(M_0)=(2;2;-2)$, cùng phương với $(1;1;-1)$. Tiếp diện: $(x-1)+(y-1)-(z-1)=0$, tức $x+y-z=1$. Pháp tuyến: $\frac{x-1}1=\frac{y-1}1=\frac{z-1}{-1}$.

**Đáp số.** $x+y-z=1$; $\frac{x-1}1=\frac{y-1}1=\frac{z-1}{-1}$.
:::

:::exercise
Viết phương trình tiếp diện của mặt $z=xy$ tại $M_0(2;3;6)$.

::hint
**Kiến thức:** $z-z_0=f'_x(x-x_0)+f'_y(y-y_0)$.

**Gợi ý các bước:**
1. $f'_x=y$, $f'_y=x$.
2. Thay toạ độ rồi rút gọn.

::solution
$f'_x(2;3)=3$, $f'_y(2;3)=2$. Tiếp diện: $z-6=3(x-2)+2(y-3)$, tức $3x+2y-z=6$.

**Đáp số.** $3x+2y-z=6$.
:::

:::exercise
Tính độ cong và bán kính cong của đường $y=\ln x$ tại $x=1$.

::hint
**Kiến thức:** $k=\frac{\lvert y''\rvert}{(1+y'^2)^{3/2}}$.

**Gợi ý các bước:**
1. $y'=\frac1x$, $y''=-\frac1{x^2}$.
2. Thay $x=1$.

::solution
Tại $x=1$: $y'=1$, $y''=-1$. Vậy $k=\frac{1}{2^{3/2}}=\frac{\sqrt2}4$ và $R=\frac1k=2\sqrt2$.

**Đáp số.** $k=\frac{\sqrt2}4$, $R=2\sqrt2$.
:::

:::exercise
Tính độ cong của đường xoắn ốc $\vec r(t)=(\cos t,\sin t,t)$ tại một điểm bất kì.

::hint
**Kiến thức:** $k=\frac{\lvert\vec r\,'\times\vec r\,''\rvert}{\lvert\vec r\,'\rvert^3}$.

**Gợi ý các bước:**
1. $\vec r\,'=(-\sin t,\cos t,1)$, $\vec r\,''=(-\cos t,-\sin t,0)$.
2. Tính tích có hướng và độ dài.

::solution
$\vec r\,'\times\vec r\,''=(\sin t,-\cos t,1)$, có độ dài $\sqrt2$. Còn $\lvert\vec r\,'\rvert=\sqrt2$. Do đó $k=\frac{\sqrt2}{\left(\sqrt2\right)^3}=\frac12$.

Độ cong không đổi, đúng với cảm giác khi đi trên một cầu thang xoắn đều: bạn rẽ đều đặn suốt quãng đường.

**Đáp số.** $k=\frac12$ tại mọi điểm.
:::

:::exercise
Viết phương trình tiếp tuyến của giao tuyến hai mặt $x^2+y^2=2$ và $z=x+y$ tại $M_0(1;1;2)$.

::hint
**Kiến thức:** $\vec u=\nabla F\times\nabla G$.

**Gợi ý các bước:**
1. $\nabla F=(2x,2y,0)$, $\nabla G=(1;1;-1)$ với $G=x+y-z$.
2. Tính tích có hướng tại $M_0$.

::solution
$\nabla F(M_0)=(2;2;0)$, cùng phương với $(1;1;0)$. Tích có hướng $(1;1;0)\times(1;1;-1)=(-1;1;0)$. Tiếp tuyến: $\frac{x-1}{-1}=\frac{y-1}{1}=\frac{z-2}{0}$.

Tại $M_0$, đường cong đi ngang: độ cao $z=x+y$ đạt lớn nhất trên đường tròn $x^2+y^2=2$ đúng tại điểm này.

**Đáp số.** $\frac{x-1}{-1}=\frac{y-1}{1}=\frac{z-2}{0}$.
:::

:::exercise
Tìm hình bao của họ đường tròn $(x-c)^2+y^2=\dfrac{c^2}2$.

::hint
**Kiến thức:** khử $c$ từ $F=0$ và $F'_c=0$.

**Gợi ý các bước:**
1. $F'_c=-2(x-c)-c=0$ cho $c=2x$.
2. Thay lại vào phương trình họ.

::solution
Từ $F'_c=0$ được $c=2x$. Thay vào: $x^2+y^2=2x^2$, tức $y^2=x^2$, hay $y=\pm x$.

Mỗi đường tròn có tâm $(c;0)$ và bán kính $\frac{\lvert c\rvert}{\sqrt2}$, đúng bằng khoảng cách từ tâm đến hai đường $y=\pm x$, nên chúng tiếp xúc với cả hai đường ấy.

**Đáp số.** Hai đường thẳng $y=x$ và $y=-x$.
:::

:::exercise
Tìm điểm trên mặt $z=x^2+y^2$ mà tại đó tiếp diện song song với mặt phẳng $x+y-z=0$, rồi viết phương trình tiếp diện ấy.

::hint
**Kiến thức:** vectơ pháp tuyến của tiếp diện là $(2x,2y,-1)$.

**Gợi ý các bước:**
1. Cho $(2x,2y,-1)$ cùng phương với $(1;1;-1)$.
2. Tìm điểm, rồi viết tiếp diện.

::solution
$(2x,2y,-1)=\lambda(1;1;-1)$ cho $\lambda=1$, $x=y=\frac12$, $z=\frac12$. Tiếp diện: $z-\frac12=\left(x-\frac12\right)+\left(y-\frac12\right)$, tức $x+y-z=\frac12$.

**Đáp số.** Điểm $\left(\frac12;\frac12;\frac12\right)$; tiếp diện $x+y-z=\frac12$.
:::

:::exercise Vận dụng
Một đoạn đường cua có dạng parabol $y=\dfrac{x^2}{400}$ (đơn vị mét), với đỉnh là điểm cong nhất. Tính bán kính cong tại đỉnh. Biết tốc độ tối đa để xe không trượt là $v=\sqrt{\mu gR}$ với hệ số ma sát $\mu=0{,}2$ và $g=9{,}8$ m/s², hỏi tốc độ tối đa tại đỉnh khoảng bao nhiêu km/h?

::hint
**Kiến thức:** tại đỉnh $y'=0$ nên $k=\lvert y''\rvert$.

**Gợi ý các bước:**
1. $y''=\frac1{200}$.
2. Tính $R$, rồi $v$ và đổi sang km/h.

::solution
Tại đỉnh $k=\frac1{200}$, nên $R=200$ m. Khi đó $v=\sqrt{0{,}2\cdot9{,}8\cdot200}=\sqrt{392}\approx19{,}8$ m/s, khoảng $71$ km/h.

Đây là lí do các đường cua gắt có biển hạn chế tốc độ: bán kính cong càng nhỏ, tốc độ an toàn càng thấp.

**Đáp số.** $R=200$ m; khoảng $71$ km/h.
:::

:::exercise Thử thách
Chứng minh rằng mọi tiếp diện của mặt $xyz=a^3$ ($a>0$) cắt ba trục toạ độ tạo thành một tứ diện có thể tích không đổi, và tính thể tích ấy.

::hint
**Kiến thức:** viết tiếp diện tại $M_0(x_0;y_0;z_0)$, rồi đưa về phương trình theo đoạn chắn.

**Gợi ý các bước:**
1. $\nabla F(M_0)=\left(y_0z_0,x_0z_0,x_0y_0\right)$.
2. Chia phương trình tiếp diện cho $x_0y_0z_0=a^3$.

::solution
Tiếp diện: $y_0z_0(x-x_0)+x_0z_0(y-y_0)+x_0y_0(z-z_0)=0$. Chia cho $x_0y_0z_0$:
$$\frac{x}{x_0}+\frac{y}{y_0}+\frac{z}{z_0}=3\iff\frac{x}{3x_0}+\frac{y}{3y_0}+\frac{z}{3z_0}=1.$$
Các đoạn chắn là $3x_0$, $3y_0$, $3z_0$, nên thể tích tứ diện là $\frac16\cdot27\lvert x_0y_0z_0\rvert=\frac{27a^3}6=\frac{9a^3}2$, không phụ thuộc điểm tiếp xúc.

**Đáp số.** $V=\frac{9a^3}2$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Vectơ pháp tuyến của mặt $F(x,y,z)=0$ tại điểm $M_0$ là
A. $\nabla F(M_0)$.
B. $\vec r\,'(t_0)$.
C. $\left(F'_x,F'_y,0\right)$.
D. $\nabla F(M_0)\times\nabla F(M_0)$.
::key A
Gradient vuông góc với mọi đường cong nằm trên mặt.

::mc TH
Vectơ chỉ phương của tiếp tuyến với đường $\vec r(t)=\left(e^t,e^{-t},t\right)$ tại $t=0$ là
A. $(1;1;1)$.
B. $(1;1;0)$.
C. $(0;-1;1)$.
D. $(1;-1;1)$.
::key D
$\vec r\,'(t)=\left(e^t,-e^{-t},1\right)$, tại $t=0$ là $(1;-1;1)$.

::mc TH
Tiếp diện của mặt $z=x^2+y^2$ tại gốc toạ độ là
A. $x+y=0$.
B. $x+y-z=0$.
C. $z=0$.
D. $z=1$.
::key C
$f'_x=f'_y=0$ tại $(0;0)$, nên tiếp diện nằm ngang.

::mc VD
Độ cong của đường tròn bán kính $4$ là
A. $4$.
B. $\frac14$.
C. $16$.
D. $\frac1{16}$.
::key B
Đường tròn bán kính $R$ có độ cong $\frac1R$ tại mọi điểm.

::tf NB TH TH VD
Cho mặt cầu $S:x^2+y^2+z^2=9$ và điểm $M(1;2;2)$. Xét tính đúng sai của các mệnh đề sau:
a) Điểm $M$ nằm trên $S$.
b) Vectơ $(1;2;2)$ là vectơ pháp tuyến của $S$ tại $M$.
c) Tiếp diện của $S$ tại $M$ là $x+2y+2z=0$.
d) Khoảng cách từ gốc toạ độ đến tiếp diện tại $M$ bằng $3$.
::key Đ Đ S Đ
a) Đúng: $1+4+4=9$. b) Đúng: $\nabla F=(2;4;4)$. c) Sai: tiếp diện là $x+2y+2z=9$. d) Đúng: $\frac{9}{\sqrt{1+4+4}}=3$, bằng bán kính.

::sa TH
Tính độ cong của parabol $y=x^2$ tại $x=0$.
::key 2
$k=\frac{2}{(1+0)^{3/2}}=2$.

::sa VD
Tính bán kính cong của đường $y=e^x$ tại $x=0$ (làm tròn đến hàng phần trăm).
::key 2,83
$y'=y''=1$, $k=\frac1{2^{3/2}}$, nên $R=2\sqrt2\approx2{,}83$.
:::
