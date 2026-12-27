---
title: Hàm nhiều biến: giới hạn, đạo hàm riêng và vi phân
description: Giới hạn theo nhiều đường, đạo hàm riêng và vi phân toàn phần, đạo hàm hàm hợp và hàm ẩn, đạo hàm theo hướng và gradient cho hàm hai, ba biến.
minutes: 55
---

:::goals
- Hiểu vì sao giới hạn của hàm hai biến khó hơn hàm một biến, và chứng tỏ được một giới hạn không tồn tại.
- Tính đạo hàm riêng các cấp, vi phân toàn phần, và dùng vi phân để ước lượng sai số.
- Đạo hàm hàm hợp nhiều biến và hàm ẩn cho bởi một phương trình.
- Tính đạo hàm theo hướng, hiểu gradient chỉ hướng tăng nhanh nhất.
:::

Nhiệt độ trong một căn phòng phụ thuộc vào vị trí, nên nó là hàm của ba biến toạ độ. Giá một căn hộ phụ thuộc diện tích, số phòng, khoảng cách tới trung tâm và nhiều yếu tố khác. Thế giới thật hiếm khi chỉ có một biến, và học phần Giải tích I ở nhiều trường kết thúc bằng một chương về hàm nhiều biến chính vì vậy.

Tin vui là hầu hết các ý tưởng của hàm một biến vẫn dùng được: đạo hàm riêng là đạo hàm thông thường khi coi các biến khác là hằng số, vi phân vẫn là phần tuyến tính của số gia. Điều mới, và cũng là điều thú vị, là chuyện **hướng**. Trên một sườn đồi, độ dốc phụ thuộc bạn đi về phía nào, và có một hướng dốc nhất mà nước mưa luôn chảy theo. Gradient là cái tên toán học của hướng ấy.

:::note Bài này trong đề cương
Ứng với các mục giới hạn, đạo hàm riêng, vi phân, hàm hợp và hàm ẩn trong chương hàm nhiều biến của học phần Giải tích I; ở MIT thuộc 18.02.
:::

## Giới hạn và tính liên tục

Với hàm hai biến, $\displaystyle\lim_{(x,y)\to(x_0,y_0)}f(x,y)=L$ nghĩa là $f(x,y)$ gần $L$ tuỳ ý khi điểm $(x,y)$ đủ gần $(x_0,y_0)$, **theo bất kì cách tiến nào**. Trên đường thẳng chỉ có hai phía, còn trong mặt phẳng có vô số đường đi tới một điểm. Từ đó có một cách chứng minh giới hạn không tồn tại: chỉ ra hai đường cho hai giới hạn khác nhau.

:::example Một giới hạn tồn tại, một giới hạn không
Xét $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$ và $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.

**Lời giải.** Với giới hạn đầu, đi theo đường $y=kx$ (với $x\neq0$):
$$\frac{x\cdot kx}{x^2+k^2x^2}=\frac{k}{1+k^2}.$$
Kết quả phụ thuộc $k$: theo $y=0$ được $0$, theo $y=x$ được $\dfrac12$. Do đó giới hạn không tồn tại.

Với giới hạn thứ hai, vì $x^2\leq x^2+y^2$ nên
$$\left|\frac{x^2y}{x^2+y^2}\right|\leq|y|\to0.$$
Theo nguyên lí kẹp, giới hạn bằng $0$.

Vậy giới hạn đầu không tồn tại, giới hạn thứ hai bằng $0$. Thử vài đường chỉ chứng minh được giới hạn **không** tồn tại; muốn khẳng định nó tồn tại, phải đánh giá cho mọi cách tiến, như ở đây.
:::

## Đạo hàm riêng và vi phân toàn phần

:::definition Đạo hàm riêng và vi phân toàn phần
Đạo hàm riêng của $f(x,y)$ theo $x$ tại $(x_0,y_0)$ là
$$f'_x(x_0,y_0)=\lim_{h\to0}\frac{f(x_0+h,y_0)-f(x_0,y_0)}{h},$$
tức là đạo hàm theo $x$ khi giữ $y=y_0$ cố định. Tương tự cho $f'_y$. Nếu các đạo hàm riêng liên tục quanh điểm đang xét thì $f$ **khả vi** tại đó, và **vi phân toàn phần** của $f$ là
$$df=f'_x\,dx+f'_y\,dy.$$
:::

Các đạo hàm riêng cấp hai là $f''_{xx}$, $f''_{xy}$, $f''_{yx}$, $f''_{yy}$. **Định lí Schwarz** nói rằng nếu $f''_{xy}$ và $f''_{yx}$ liên tục thì chúng bằng nhau, nên thứ tự lấy đạo hàm không quan trọng với các hàm ta thường gặp. Cũng như hàm một biến, vi phân cho công thức xấp xỉ
$$f(x_0+\Delta x,y_0+\Delta y)\approx f(x_0,y_0)+f'_x\,\Delta x+f'_y\,\Delta y.$$

:::example Đạo hàm riêng và một phép tính nhẩm
Cho $f(x,y)=x^y$ với $x>0$. Tính các đạo hàm riêng cấp một, rồi dùng vi phân ước lượng $1{,}02^{2{,}01}$.

**Lời giải.** Coi $y$ là hằng số, $x^y$ là hàm luỹ thừa của $x$; coi $x$ là hằng số, $x^y$ là hàm mũ của $y$. Do đó
$$f'_x=yx^{y-1},\qquad f'_y=x^y\ln x.$$

Chọn điểm gốc $(1; 2)$ với $\Delta x=0{,}02$, $\Delta y=0{,}01$. Tại đó $f(1,2)=1$, $f'_x(1,2)=2$ và $f'_y(1,2)=1\cdot\ln1=0$. Do đó
$$1{,}02^{2{,}01}\approx1+2\cdot0{,}02+0\cdot0{,}01=1{,}04.$$

Vậy $1{,}02^{2{,}01}\approx1{,}04$, trong khi giá trị đúng là $1{,}0406\ldots$ Số mũ thay đổi gần như không ảnh hưởng gì, vì cơ số rất gần $1$.
:::

## Đạo hàm hàm hợp và hàm ẩn

:::theorem Hàm hợp và hàm ẩn
- **Hàm hợp.** Nếu $z=f(x,y)$ khả vi, $x=x(t)$ và $y=y(t)$ khả vi thì
$$\frac{dz}{dt}=f'_x\cdot x'(t)+f'_y\cdot y'(t).$$
Nếu $x$, $y$ phụ thuộc hai biến $u$, $v$ thì $z'_u=f'_x\,x'_u+f'_y\,y'_u$, tương tự cho $z'_v$.
- **Hàm ẩn.** Nếu phương trình $F(x,y)=0$ xác định $y$ là hàm khả vi của $x$ và $F'_y\neq0$ thì $y'=-\dfrac{F'_x}{F'_y}$. Với $F(x,y,z)=0$ xác định $z=z(x,y)$ và $F'_z\neq0$: $z'_x=-\dfrac{F'_x}{F'_z}$, $z'_y=-\dfrac{F'_y}{F'_z}$.
:::

Công thức hàm ẩn đến từ quy tắc hàm hợp: đạo hàm hai vế của $F\left(x,y(x)\right)=0$ theo $x$ cho $F'_x+F'_y\,y'=0$. Nó cho phép tìm tiếp tuyến của những đường cong không giải được $y$ theo $x$.

:::example Tiếp tuyến của lá Descartes
Đường cong $x^3+y^3=3xy$ (gọi là lá Descartes) đi qua điểm $\left(\frac32;\frac32\right)$. Tính hệ số góc tiếp tuyến tại điểm ấy.

**Lời giải.** Đặt $F(x,y)=x^3+y^3-3xy$. Ta có $F'_x=3x^2-3y$ và $F'_y=3y^2-3x$, nên
$$y'=-\frac{3x^2-3y}{3y^2-3x}=-\frac{x^2-y}{y^2-x}.$$
Tại $\left(\frac32;\frac32\right)$: $x^2-y=\dfrac94-\dfrac32=\dfrac34$ và $y^2-x=\dfrac34$, nên $y'=-1$.

Vậy tiếp tuyến có hệ số góc $-1$. Điều này hợp lí vì đường cong đối xứng qua đường $y=x$, và điểm $\left(\frac32;\frac32\right)$ nằm trên trục đối xứng ấy.
:::

## Đạo hàm theo hướng và gradient

:::definition Gradient và đạo hàm theo hướng
**Gradient** của $f(x,y)$ là vectơ $\nabla f=\left(f'_x;f'_y\right)$. Đạo hàm của $f$ theo hướng vectơ đơn vị $\vec u=(u_1;u_2)$ là
$$D_{\vec u}f=\lim_{t\to0}\frac{f(x_0+tu_1,y_0+tu_2)-f(x_0,y_0)}{t}=\nabla f\cdot\vec u=f'_xu_1+f'_yu_2.$$
:::

Vì $\nabla f\cdot\vec u=|\nabla f|\cos\theta$ với $\theta$ là góc giữa hai vectơ, đạo hàm theo hướng lớn nhất khi $\vec u$ cùng hướng với $\nabla f$, và khi ấy bằng $|\nabla f|$. Nói cách khác, gradient chỉ hướng $f$ tăng nhanh nhất, độ dài của nó là tốc độ tăng ấy, còn $-\nabla f$ là hướng giảm nhanh nhất. Theo hướng vuông góc với gradient, $f$ không đổi: đó là hướng của đường đồng mức.

:::example Nước chảy trên sườn đồi
Độ cao của một quả đồi (m) tại điểm $(x;y)$ (m) được mô hình hoá bởi $h(x,y)=500-0{,}002x^2-0{,}004y^2$. Một người đứng tại điểm ứng với $(100; 50)$. Hỏi theo hướng nào thì leo dốc nhất, với độ dốc bao nhiêu, và nước mưa tại đó chảy theo hướng nào?

**Lời giải.** Ta có $h'_x=-0{,}004x$ và $h'_y=-0{,}008y$. Tại $(100; 50)$:
$$\nabla h=(-0{,}4;-0{,}4).$$

Hướng leo dốc nhất là hướng của $\nabla h$, tức là hướng vectơ $(-1;-1)$, về phía đỉnh đồi ở gốc toạ độ. Độ dốc theo hướng ấy là
$$|\nabla h|=\sqrt{0{,}4^2+0{,}4^2}=0{,}4\sqrt2\approx0{,}57,$$
nghĩa là cứ đi ngang $1$ m thì lên cao khoảng $0{,}57$ m.

Nước chảy theo hướng xuống dốc nhất, là $-\nabla h$, tức là hướng $(1;1)$, ra xa đỉnh. Vậy người ấy nên leo theo hướng $(-1;-1)$ với độ dốc khoảng $0{,}57$, còn nước chảy theo hướng ngược lại.
:::

:::warning Những chỗ hay nhầm
- **Kết luận giới hạn tồn tại vì nó bằng nhau theo vài đường thẳng.** Có những hàm cho cùng giới hạn theo mọi đường thẳng mà vẫn không có giới hạn, như $\dfrac{xy^2}{x^2+y^4}$ theo đường $x=y^2$.
- **Nghĩ rằng có đạo hàm riêng thì khả vi.** Với hàm hai biến, tồn tại đạo hàm riêng chưa đủ; hàm thậm chí có thể không liên tục.
- **Quên chuẩn hoá vectơ chỉ hướng** khi tính đạo hàm theo hướng: $\vec u$ phải có độ dài $1$.
- **Quên dấu trừ** trong công thức hàm ẩn $y'=-\dfrac{F'_x}{F'_y}$.
:::

## Các dạng bài thường gặp trong đề thi

Phép tính vi phân hàm nhiều biến có nhiều dạng câu hỏi, nhưng phần lớn quy về việc hiểu rằng đạo hàm riêng là "đạo hàm theo một biến, giữ các biến kia cố định". Bảng sau giúp bạn nhận dạng nhanh.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Giới hạn kép không tồn tại | "chứng minh không tồn tại" | tìm hai đường dẫn về điểm cho hai giới hạn khác nhau, như $y=kx$, $x=y^2$ |
| Giới hạn kép tồn tại | "tính", thường bằng $0$ | chặn trị tuyệt đối bằng một biểu thức dần về $0$, hoặc đổi sang toạ độ cực |
| Đạo hàm riêng tại điểm đặc biệt | hàm cho từng khúc tại $(0;0)$ | dùng định nghĩa: $f'_x(0;0)=\lim\frac{f(h;0)-f(0;0)}h$ |
| Tính gần đúng | "dùng vi phân toàn phần" | $f(x_0+\Delta x;y_0+\Delta y)\approx f+f'_x\Delta x+f'_y\Delta y$ |
| Hàm hợp, hàm ẩn | $z=f(u,v)$ với $u,v$ phụ thuộc $x,y$; hoặc $F(x,y,z)=0$ | vẽ "cây phụ thuộc", hoặc $z'_x=-\dfrac{F'_x}{F'_z}$ |
| Đạo hàm theo hướng | "theo hướng vectơ $\vec l$", "tăng nhanh nhất" | chuẩn hoá $\vec l$, tính $\nabla f\cdot u$; hướng tăng nhanh nhất là $\nabla f$ |

:::example Giới hạn kép tồn tại, dùng đánh giá (đề thi)
Tính $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.

**Lời giải.** Thử dọc mọi đường thẳng $y=kx$ đều được $0$, nhưng điều đó chưa đủ để kết luận. Ta đánh giá trực tiếp: vì $x^2\le x^2+y^2$,
$$\left|\frac{x^2y}{x^2+y^2}\right|=\frac{x^2}{x^2+y^2}\,|y|\le|y|\xrightarrow[(x,y)\to(0,0)]{}0.$$
Theo nguyên lí kẹp, giới hạn bằng $0$.

Vậy giới hạn tồn tại và bằng $0$. Mẹo: khi bậc của tử lớn hơn bậc của mẫu (ở đây $3>2$), giới hạn thường bằng $0$, và cách chứng minh là tách ra một thừa số bị chặn như $\frac{x^2}{x^2+y^2}\le1$.
:::

:::example Hướng tăng nhanh nhất của nhiệt độ (đề thi)
Nhiệt độ trên một tấm kim loại là $T(x,y)=x^2+3xy$ (độ C, toạ độ tính bằng cm). Tại điểm $M(1;2)$, tính tốc độ thay đổi của nhiệt độ theo hướng vectơ $\vec l=(3;4)$, và cho biết theo hướng nào nhiệt độ tăng nhanh nhất.

**Lời giải.** Ta có $T'_x=2x+3y$, $T'_y=3x$, nên $\nabla T(M)=(8;3)$. Vectơ đơn vị cùng hướng $\vec l$ là $u=\left(\frac35;\frac45\right)$. Do đó
$$D_uT(M)=8\cdot\frac35+3\cdot\frac45=\frac{36}5=7{,}2\ (\text{độ mỗi cm}).$$
Nhiệt độ tăng nhanh nhất theo hướng $\nabla T(M)=(8;3)$, với tốc độ $|\nabla T(M)|=\sqrt{73}\approx8{,}54$ độ mỗi cm.

Vậy theo hướng $\vec l$, nhiệt độ tăng $7{,}2$ độ mỗi cm, và hướng tăng nhanh nhất là $(8;3)$. Hình dưới cho thấy gradient luôn vuông góc với đường đẳng nhiệt đi qua điểm đó.
:::

:::graph Các đường đẳng nhiệt $x^2+3xy=c$ và vectơ gradient tại $M(1;2)$ vuông góc với đường đi qua $M$
alt: Ba đường cong đẳng nhiệt ứng với c bằng 3, 7 và 11 trong góc phần tư thứ nhất; từ điểm M(1; 2) trên đường c bằng 7 có một đoạn thẳng chỉ theo hướng gradient (8; 3), vuông góc với đường đẳng nhiệt tại M
x: 0..3.5
y: 0..3.5
plot: (3-x^2)/(3*x) ; 0.3..1.7 ; dashed
plot: (7-x^2)/(3*x) ; 0.6..2.6
plot: (11-x^2)/(3*x) ; 1..3.3 ; dashed
segment: (1, 2) (2.6, 2.6)
point: (1, 2) "M"
label: (2.75, 2.75) "∇T"
:::

## Thuật ngữ

:::terms
- hàm nhiều biến | function of several variables
- đạo hàm riêng | partial derivative
- vi phân toàn phần | total differential
- khả vi | differentiable
- hàm ẩn | implicit function
- gradient | gradient
- đạo hàm theo hướng | directional derivative
- đường đồng mức | level curve
:::

## Tóm tắt

- Giới hạn hai biến phải đúng theo mọi cách tiến; hai đường cho hai giá trị thì không có giới hạn.
- $f'_x$: đạo hàm theo $x$, coi $y$ là hằng số; $df=f'_xdx+f'_ydy$; Schwarz: $f''_{xy}=f''_{yx}$.
- Hàm hợp: $\frac{dz}{dt}=f'_xx'+f'_yy'$. Hàm ẩn: $y'=-\frac{F'_x}{F'_y}$, $z'_x=-\frac{F'_x}{F'_z}$.
- $D_{\vec u}f=\nabla f\cdot\vec u$; gradient chỉ hướng tăng nhanh nhất, với tốc độ $|\nabla f|$.

## Luyện tập

Khi lấy đạo hàm riêng theo một biến, bạn có thể gạch nhẹ biến còn lại để nhắc mình rằng nó đang là hằng số.

:::exercise
Tính các đạo hàm riêng cấp một của $z=\arctan\dfrac yx$.

::hint
**Kiến thức:** $(\arctan u)'=\dfrac{u'}{1+u^2}$, coi biến còn lại là hằng số.

**Gợi ý các bước:**
1. Với $z'_x$: $u=\dfrac yx$, $u'_x=-\dfrac{y}{x^2}$.
2. Với $z'_y$: $u'_y=\dfrac1x$.

::solution
Với $u=\dfrac yx$, ta có $1+u^2=\dfrac{x^2+y^2}{x^2}$. Do đó
$$z'_x=\frac{-\frac{y}{x^2}}{\frac{x^2+y^2}{x^2}}=-\frac{y}{x^2+y^2},\qquad z'_y=\frac{\frac1x}{\frac{x^2+y^2}{x^2}}=\frac{x}{x^2+y^2}.$$

**Đáp số.** $z'_x=-\dfrac{y}{x^2+y^2}$, $z'_y=\dfrac{x}{x^2+y^2}$.
:::

:::exercise
Chứng minh hàm $z=\ln(x^2+y^2)$ thoả mãn phương trình $z''_{xx}+z''_{yy}=0$.

::hint
**Kiến thức:** đạo hàm riêng cấp hai.

**Gợi ý các bước:**
1. $z'_x=\dfrac{2x}{x^2+y^2}$, tính $z''_{xx}$ bằng quy tắc thương.
2. Làm tương tự cho $y$ rồi cộng.

::solution
Ta có $z'_x=\dfrac{2x}{x^2+y^2}$, nên
$$z''_{xx}=\frac{2(x^2+y^2)-2x\cdot2x}{(x^2+y^2)^2}=\frac{2(y^2-x^2)}{(x^2+y^2)^2}.$$
Do vai trò của $x$ và $y$ như nhau, $z''_{yy}=\dfrac{2(x^2-y^2)}{(x^2+y^2)^2}$. Cộng lại được $0$.

Vậy $z''_{xx}+z''_{yy}=0$. Phương trình này gọi là phương trình Laplace; nó mô tả nhiệt độ ổn định trên một tấm phẳng.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Chứng tỏ giới hạn $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^4}$ không tồn tại.

::hint
**Kiến thức:** tìm hai đường cho hai giới hạn khác nhau.

**Gợi ý các bước:**
1. Theo trục $y=0$.
2. Theo đường cong $x=y^2$.

::solution
Theo đường $y=0$ (với $x\neq0$), biểu thức bằng $0$, nên giới hạn theo đường này là $0$.

Theo đường $x=y^2$ (với $y\neq0$), biểu thức bằng $\dfrac{y^2\cdot y^2}{y^4+y^4}=\dfrac12$.

Hai đường cho hai giá trị khác nhau, nên giới hạn không tồn tại. Đáng chú ý là theo mọi đường thẳng $y=kx$, giới hạn đều bằng $0$; chỉ đường parabol mới lộ ra điều này.

**Đáp số.** Không tồn tại.
:::

:::exercise
Dùng vi phân toàn phần, tính gần đúng $\sqrt{3{,}02^2+3{,}97^2}$.

::hint
**Kiến thức:** $f(x,y)=\sqrt{x^2+y^2}$ tại $(3; 4)$.

**Gợi ý các bước:**
1. $f(3,4)=5$, $f'_x=\dfrac{x}{\sqrt{x^2+y^2}}$, $f'_y=\dfrac{y}{\sqrt{x^2+y^2}}$.
2. $\Delta x=0{,}02$, $\Delta y=-0{,}03$.

::solution
Với $f(x,y)=\sqrt{x^2+y^2}$, tại $(3; 4)$ ta có $f=5$, $f'_x=\dfrac35$, $f'_y=\dfrac45$. Với $\Delta x=0{,}02$ và $\Delta y=-0{,}03$:
$$\sqrt{3{,}02^2+3{,}97^2}\approx5+0{,}6\cdot0{,}02+0{,}8\cdot(-0{,}03)=5+0{,}012-0{,}024=4{,}988.$$

**Đáp số.** Khoảng $4{,}988$.
:::

:::exercise
Cho $z=e^{xy}$ với $x=t^2$, $y=\ln t$ ($t>0$). Tính $\dfrac{dz}{dt}$ bằng công thức hàm hợp.

::hint
**Kiến thức:** $\dfrac{dz}{dt}=z'_x\,x'(t)+z'_y\,y'(t)$.

**Gợi ý các bước:**
1. $z'_x=ye^{xy}$, $z'_y=xe^{xy}$.
2. $x'(t)=2t$, $y'(t)=\dfrac1t$.

::solution
Ta có $z'_x=ye^{xy}$, $z'_y=xe^{xy}$, $x'(t)=2t$, $y'(t)=\dfrac1t$. Do đó
$$\frac{dz}{dt}=e^{xy}\left(y\cdot2t+x\cdot\frac1t\right)=e^{t^2\ln t}\left(2t\ln t+t\right)=t^{t^2}\cdot t\,(2\ln t+1).$$

**Đáp số.** $\dfrac{dz}{dt}=t^{t^2+1}(2\ln t+1)$.
:::

:::exercise
Hàm $z=z(x,y)$ được xác định bởi phương trình $e^z=xyz$. Tính $z'_x$.

::hint
**Kiến thức:** $z'_x=-\dfrac{F'_x}{F'_z}$ với $F=e^z-xyz$.

**Gợi ý các bước:**
1. $F'_x=-yz$, $F'_z=e^z-xy$.
2. Thay $e^z=xyz$ để rút gọn.

::solution
Đặt $F(x,y,z)=e^z-xyz$. Ta có $F'_x=-yz$ và $F'_z=e^z-xy$. Do đó
$$z'_x=-\frac{-yz}{e^z-xy}=\frac{yz}{e^z-xy}.$$
Thay $e^z=xyz$: $z'_x=\dfrac{yz}{xyz-xy}=\dfrac{z}{x(z-1)}$.

**Đáp số.** $z'_x=\dfrac{z}{x(z-1)}$.
:::

:::exercise
Chứng tỏ giới hạn $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ không tồn tại.

::hint
**Kiến thức:** nếu hai đường dẫn về cùng một điểm cho hai giới hạn khác nhau thì giới hạn kép không tồn tại.

**Các bước:**
1. Tiến về $(0;0)$ dọc đường thẳng $y=kx$.
2. Nhận xét kết quả phụ thuộc $k$.

::solution
Dọc đường $y=kx$ ($x\neq0$):
$$\frac{x^2-k^2x^2}{x^2+k^2x^2}=\frac{1-k^2}{1+k^2}.$$
Với $k=0$ được $1$, với $k=1$ được $0$. Hai đường cho hai giới hạn khác nhau, nên giới hạn kép không tồn tại.

**Đáp số.** Không tồn tại.
:::

:::exercise
Cho $z=f(u,v)$ khả vi, với $u=x+y$, $v=x-y$. Chứng minh $z'_x\cdot z'_y=(f'_u)^2-(f'_v)^2$.

::hint
**Kiến thức:** công thức đạo hàm hàm hợp $z'_x=f'_u\,u'_x+f'_v\,v'_x$.

**Các bước:**
1. Tính $z'_x$ và $z'_y$ theo $f'_u$, $f'_v$.
2. Nhân hai kết quả với nhau.

::solution
Ta có $u'_x=1$, $v'_x=1$, $u'_y=1$, $v'_y=-1$. Theo công thức hàm hợp:
$$z'_x=f'_u+f'_v,\qquad z'_y=f'_u-f'_v.$$
Nhân lại: $z'_x\cdot z'_y=(f'_u+f'_v)(f'_u-f'_v)=(f'_u)^2-(f'_v)^2$.

**Đáp số.** Đã chứng minh.
:::

:::exercise Vận dụng
Một bình hình trụ được đo có bán kính đáy $r=5$ cm và chiều cao $h=12$ cm, mỗi phép đo có thể sai $0{,}1$ cm. Dùng vi phân ước lượng sai số lớn nhất của thể tích tính được, làm tròn đến hàng phần mười của cm$^3$, và sai số tương đối theo phần trăm.

::hint
**Kiến thức:** $dV=V'_r\,dr+V'_h\,dh$ với $V=\pi r^2h$; lấy giá trị tuyệt đối từng số hạng.

**Gợi ý các bước:**
1. $V'_r=2\pi rh$, $V'_h=\pi r^2$.
2. Sai số tương đối: $\dfrac{dV}{V}=2\dfrac{dr}{r}+\dfrac{dh}{h}$.

::solution
Ta có $V'_r=2\pi rh=120\pi$ và $V'_h=\pi r^2=25\pi$. Sai số lớn nhất xảy ra khi hai sai số cùng dấu:
$$|dV|\leq120\pi\cdot0{,}1+25\pi\cdot0{,}1=14{,}5\pi\approx45{,}6\ \text{cm}^3.$$

Sai số tương đối là $\dfrac{|dV|}{V}\leq2\cdot\dfrac{0{,}1}{5}+\dfrac{0{,}1}{12}\approx0{,}048$, tức khoảng $4{,}8\%$.

Vậy thể tích có thể sai khoảng $45{,}6$ cm$^3$, chừng $4{,}8\%$. Sai số bán kính đóng góp gấp gần năm lần sai số chiều cao, vì bán kính nhỏ hơn và lại xuất hiện với số mũ $2$.

**Đáp số.** Khoảng $45{,}6$ cm$^3$, tức khoảng $4{,}8\%$.
:::

:::exercise Thử thách
Cho $f(x,y)=\sqrt{|xy|}$. Chứng minh $f$ có các đạo hàm riêng tại $(0; 0)$ nhưng không khả vi tại đó.

::hint
**Kiến thức:** $f$ khả vi tại $(0;0)$ nghĩa là $f(h,k)-f(0,0)-f'_xh-f'_yk=o\left(\sqrt{h^2+k^2}\right)$.

**Gợi ý các bước:**
1. Tính $f'_x(0,0)$ và $f'_y(0,0)$ bằng định nghĩa.
2. Xét $h=k$ và chứng tỏ phần dư không phải vô cùng bé bậc cao hơn.

::solution
Ta có $f(h,0)=0$ với mọi $h$, nên $f'_x(0,0)=\displaystyle\lim_{h\to0}\frac{0-0}{h}=0$. Tương tự $f'_y(0,0)=0$.

Nếu $f$ khả vi tại $(0;0)$ thì
$$\frac{f(h,k)-0-0\cdot h-0\cdot k}{\sqrt{h^2+k^2}}=\frac{\sqrt{|hk|}}{\sqrt{h^2+k^2}}\to0\quad\text{khi }(h,k)\to(0,0).$$
Nhưng theo đường $h=k\neq0$, biểu thức bằng $\dfrac{|h|}{\sqrt2|h|}=\dfrac{1}{\sqrt2}$, không tiến tới $0$.

Vậy $f$ có các đạo hàm riêng tại $(0;0)$ mà không khả vi tại đó. Về hình học, mặt $z=\sqrt{|xy|}$ có "nếp gấp" dọc hai đường chéo, nên không có mặt phẳng tiếp xúc tại gốc.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Cho $z=x^2y$. Đạo hàm riêng $z'_x$ là
A. $x^2$.
B. $2xy$.
C. $2x$.
D. $2xy+x^2$.
::key B
Coi $y$ là hằng số, đạo hàm của $x^2y$ theo $x$ là $2xy$.

::mc TH
Gradient của $f(x,y)=x^2+3y$ tại điểm $(1; 2)$ là
A. $(1;3)$.
B. $(2;6)$.
C. $(5;0)$.
D. $(2;3)$.
::key D
$\nabla f=(2x;3)$, tại $(1;2)$ bằng $(2;3)$.

::mc TH
Cho $z=\sin(xy)$. Đạo hàm riêng $z''_{xy}$ là
A. $\cos(xy)-xy\sin(xy)$.
B. $-xy\sin(xy)$.
C. $\cos(xy)$.
D. $-\sin(xy)$.
::key A
$z'_x=y\cos(xy)$, rồi đạo hàm theo $y$: $\cos(xy)-xy\sin(xy)$.

::mc VD
Đạo hàm của $f(x,y)=x^2+y^2$ tại $(1;1)$ theo hướng vectơ đơn vị $\vec u=\left(\frac35;\frac45\right)$ là
A. $2$.
B. $4$.
C. $2{,}8$.
D. $2\sqrt2$.
::key C
$\nabla f(1,1)=(2;2)$, nên $D_{\vec u}f=2\cdot\frac35+2\cdot\frac45=\frac{14}{5}=2{,}8$. Phương án D là giá trị lớn nhất $|\nabla f|$.

::tf NB TH TH VD
Cho $f(x,y)=\dfrac{xy}{x^2+y^2}$ với $(x,y)\neq(0,0)$ và $f(0,0)=0$. Xét tính đúng sai của các mệnh đề sau:
a) $f$ liên tục tại $(0;0)$.
b) Giới hạn của $f$ theo đường $y=0$ bằng $0$.
c) Giới hạn của $f$ theo đường $y=x$ bằng $\dfrac12$.
d) $f'_x(0,0)$ tồn tại và bằng $0$.
::key S Đ Đ Đ
a) Sai: hai đường cho hai giới hạn khác nhau. b), c) Đúng. d) Đúng: $f(h,0)=0$ với mọi $h$. Hàm có đạo hàm riêng mà vẫn không liên tục.

::sa TH
Cho $z=x^3y^2$. Tính $z'_y$ tại điểm $(1; 2)$.
::key 4
$z'_y=2x^3y$, tại $(1;2)$ bằng $4$.

::sa VD
Nhiệt độ trên một tấm kim loại là $T(x,y)=100-x^2-2y^2$ ($^\circ$C, toạ độ tính bằng cm). Một chú kiến đứng tại điểm $(2;1)$ muốn bò về phía mát đi nhanh nhất. Nhiệt độ giảm với tốc độ bao nhiêu $^\circ$C mỗi cm theo hướng ấy (làm tròn đến hàng phần trăm)?
::key 5,66
$\nabla T=(-2x;-4y)=(-4;-4)$ tại $(2;1)$. Hướng mát nhanh nhất là $-\nabla T$, tốc độ giảm $|\nabla T|=4\sqrt2\approx5{,}66$.
:::
