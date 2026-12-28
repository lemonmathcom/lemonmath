---
title: Tích phân kép
description: Ý nghĩa của tích phân kép, định lí Fubini, tính trên miền chữ nhật và miền bất kì, đổi thứ tự lấy tích phân, diện tích, thể tích và giá trị trung bình.
minutes: 55
---

:::goals
- Hiểu tích phân kép là "tổng của vô số mảnh nhỏ" và ý nghĩa thể tích của nó.
- Đưa tích phân kép về tích phân lặp trên miền chữ nhật, miền dạng I và miền dạng II.
- Đổi thứ tự lấy tích phân, nhất là khi một thứ tự không tính được.
- Dùng tích phân kép để tính diện tích, thể tích, khối lượng và giá trị trung bình.
:::

Tích phân xác định $\int_a^bf(x)\,dx$ cộng dồn các giá trị của $f$ dọc một đoạn thẳng và cho diện tích dưới một đường cong. Tích phân kép làm điều tương tự trên một **miền phẳng**: nó cộng dồn giá trị của $f(x,y)$ trên cả một vùng, và cho thể tích của khối nằm dưới một mặt cong.

Bí quyết của cả chương chỉ gói trong một câu: tích phân kép được tính bằng **hai lần tích phân đơn**, lần lượt theo từng biến. Phần khó không nằm ở phép tính mà ở việc đọc đúng hình dạng miền để đặt cận. Vì vậy, thói quen tốt nhất bạn có thể tập ngay từ bài này là luôn vẽ miền trước khi viết cận.

:::note Bài này trong đề cương
Ứng với phần đầu chương 2 (tích phân bội) của học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.02.
:::

## Định nghĩa và ý nghĩa

Chia miền đóng, bị chặn $D$ thành các mảnh nhỏ $\Delta D_i$ có diện tích $\Delta S_i$, chọn trong mỗi mảnh một điểm $(x_i;y_i)$ và lập tổng $\sum f(x_i,y_i)\Delta S_i$.

:::definition Tích phân kép
Nếu tổng trên dần tới một giới hạn hữu hạn khi đường kính lớn nhất của các mảnh dần tới $0$, không phụ thuộc cách chia và cách chọn điểm, giới hạn ấy gọi là **tích phân kép** của $f$ trên $D$:
$$\iint_Df(x,y)\,dx\,dy=\lim\sum f(x_i,y_i)\,\Delta S_i.$$
Mọi hàm liên tục trên miền đóng, bị chặn đều khả tích.
:::

Khi $f\geq0$, tích phân kép là **thể tích** của khối trụ cong có đáy $D$, nắp là mặt $z=f(x,y)$. Khi $f=1$, nó là **diện tích** của $D$. Tích phân kép có các tính chất quen thuộc: tuyến tính, cộng tính theo miền (chia $D$ thành hai phần không chồng nhau thì tích phân bằng tổng hai tích phân), và bảo toàn bất đẳng thức.

## Tính trên miền chữ nhật: định lí Fubini

:::theorem Định lí Fubini
Nếu $f$ liên tục trên hình chữ nhật $D=[a;b]\times[c;d]$ thì
$$\iint_Df\,dx\,dy=\int_a^b\left(\int_c^df(x,y)\,dy\right)dx=\int_c^d\left(\int_a^bf(x,y)\,dx\right)dy.$$
Đặc biệt, nếu $f(x,y)=g(x)h(y)$ thì tích phân tách thành tích $\int_a^bg(x)\,dx\cdot\int_c^dh(y)\,dy$.
:::

Khi tính tích phân bên trong theo $y$, ta coi $x$ là hằng số, giống hệt khi tính đạo hàm riêng.

:::example Tích phân trên hình chữ nhật
Tính $\displaystyle\iint_D(x+2y)\,dx\,dy$ với $D=[0;1]\times[0;2]$.

**Lời giải.**
$$\int_0^1\left(\int_0^2(x+2y)\,dy\right)dx=\int_0^1\Big[xy+y^2\Big]_{y=0}^{y=2}dx=\int_0^1(2x+4)\,dx=1+4=5.$$
Nếu đổi thứ tự, $\int_0^2\left(\int_0^1(x+2y)\,dx\right)dy=\int_0^2\left(\frac12+2y\right)dy=1+4=5$, cùng kết quả như định lí Fubini đảm bảo.
:::

## Miền dạng I và miền dạng II

Phần lớn các miền trong đề thi thuộc một trong hai dạng:

- **Dạng I** (cắt bằng đường thẳng đứng): $D=\{a\leq x\leq b,\ \varphi_1(x)\leq y\leq\varphi_2(x)\}$, khi đó $\displaystyle\iint_Df=\int_a^bdx\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,dy$.
- **Dạng II** (cắt bằng đường thẳng ngang): $D=\{c\leq y\leq d,\ \psi_1(y)\leq x\leq\psi_2(y)\}$, khi đó $\displaystyle\iint_Df=\int_c^ddy\int_{\psi_1(y)}^{\psi_2(y)}f(x,y)\,dx$.

Cách đặt cận dạng I: chiếu $D$ xuống trục $Ox$ được đoạn $[a;b]$; với mỗi $x$, kẻ một đường thẳng đứng đi từ dưới lên, nó **vào** miền tại $y=\varphi_1(x)$ và **ra** tại $y=\varphi_2(x)$. Cận ngoài luôn là hằng số; cận trong có thể phụ thuộc biến ngoài.

:::example Miền giữa hai đường cong
Tính $\displaystyle\iint_Dxy\,dx\,dy$ với $D$ giới hạn bởi $y=x$ và $y=x^2$.

**Lời giải.** Hai đường cắt nhau tại $x=0$ và $x=1$; trên $[0;1]$ ta có $x^2\leq x$. Miền dạng I:
$$\int_0^1dx\int_{x^2}^{x}xy\,dy=\int_0^1x\cdot\frac{x^2-x^4}2\,dx=\frac12\left(\frac14-\frac16\right)=\frac1{24}.$$
:::

:::graph Miền $D$ giữa đường thẳng $y=x$ và parabol $y=x^2$; mỗi đường thẳng đứng vào miền tại $y=x^2$ và ra tại $y=x$
alt: Đường thẳng y = x và parabol y = x bình phương cắt nhau tại gốc và tại (1; 1); phần giữa chúng được tô màu
x: -0.2..1.3
y: -0.2..1.3
plot: x ; -0.1..1.2
plot: x^2 ; -0.1..1.1
fill: x ; x^2 ; 0..1
vline: 0.6 ; dashed
point: (1, 1) "(1; 1)"
:::

:::example Miền nên cắt theo chiều ngang
Tính $\displaystyle\iint_Dy\,dx\,dy$ với $D$ giới hạn bởi parabol $x=y^2$ và đường thẳng $y=x-2$.

**Lời giải.** Tung độ giao điểm thoả $y^2=y+2$, tức $y=-1$ hoặc $y=2$. Nếu cắt đứng, biên dưới đổi công thức tại $x=1$ và ta phải chia làm hai tích phân. Cắt ngang thì gọn hơn: với $-1\leq y\leq2$, $x$ chạy từ $y^2$ đến $y+2$. Do đó
$$\int_{-1}^2dy\int_{y^2}^{y+2}y\,dx=\int_{-1}^2\left(y^2+2y-y^3\right)dy=\left[\frac{y^3}3+y^2-\frac{y^4}4\right]_{-1}^{2}=\frac83-\frac5{12}=\frac94.$$
Chọn đúng dạng miền giúp tiết kiệm một nửa công sức.
:::

## Đổi thứ tự lấy tích phân

Có những tích phân lặp không tính được theo thứ tự đã cho, vì nguyên hàm bên trong không phải hàm sơ cấp. Khi đó, bạn hãy vẽ lại miền từ các cận, rồi mô tả nó theo dạng còn lại.

:::example Đổi thứ tự để tính được
Tính $\displaystyle\int_0^1dx\int_x^1e^{y^2}\,dy$.

**Lời giải.** Nguyên hàm của $e^{y^2}$ không biểu diễn được qua hàm sơ cấp, nên phải đổi thứ tự. Từ các cận, miền là $0\leq x\leq1$, $x\leq y\leq1$: đó là tam giác có đỉnh $(0;0)$, $(0;1)$, $(1;1)$. Mô tả theo dạng II: $0\leq y\leq1$, $0\leq x\leq y$. Vậy
$$\int_0^1dy\int_0^ye^{y^2}\,dx=\int_0^1ye^{y^2}\,dy=\left[\frac{e^{y^2}}2\right]_0^1=\frac{e-1}2.$$
Thừa số $y$ xuất hiện "đúng lúc" chính là phần thưởng của việc đổi thứ tự.
:::

:::example Thể tích của một tứ diện
Tính thể tích khối giới hạn bởi các mặt phẳng toạ độ và mặt phẳng $2x+3y+z=6$.

**Lời giải.** Nắp là $z=6-2x-3y$, đáy là tam giác $x\geq0$, $y\geq0$, $2x+3y\leq6$. Do đó
$$V=\int_0^3dx\int_0^{(6-2x)/3}(6-2x-3y)\,dy=6.$$
Kiểm tra bằng công thức hình học: tứ diện vuông có ba cạnh $3$, $2$, $6$ nên $V=\frac16\cdot3\cdot2\cdot6=6$, đúng.
:::

## Các dạng bài thường gặp trong đề thi

Câu tích phân kép gần như luôn có trong đề Giải tích 2. Người chấm thường cho điểm riêng phần vẽ miền và đặt cận, nên bạn đừng bỏ qua hình vẽ dù chỉ là phác thảo.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Miền chữ nhật | cận là hằng số | Fubini; tách tích nếu $f=g(x)h(y)$ |
| Miền giữa hai đường cong | "giới hạn bởi các đường..." | tìm giao điểm, chọn dạng I hoặc II |
| Đổi thứ tự | cho sẵn tích phân lặp, hoặc $e^{y^2}$, $\sin y^2$, $\frac{\sin y}y$ | vẽ miền từ cận, mô tả lại |
| Hàm có trị tuyệt đối, $\max$, $\min$ | $\lvert y-x^2\rvert$, $\max\{x,y\}$ | chia miền theo đường đổi dấu |
| Diện tích, thể tích | "tính diện tích miền", "thể tích vật thể" | $\iint_D1$, $\iint_D(f_{\text{trên}}-f_{\text{dưới}})$ |
| Miền tròn | $x^2+y^2$ trong hàm hoặc biên | chuyển sang toạ độ cực (bài sau) |

:::example Hàm có dấu giá trị tuyệt đối (đề thi)
Tính $\displaystyle\iint_D\lvert y-x^2\rvert\,dx\,dy$ với $D=[-1;1]\times[0;2]$.

**Lời giải.** Parabol $y=x^2$ chia $D$ thành phần dưới ($y\leq x^2$, hàm là $x^2-y$) và phần trên ($y\geq x^2$, hàm là $y-x^2$). Với mỗi $x\in[-1;1]$:
$$\int_0^{x^2}\left(x^2-y\right)dy+\int_{x^2}^2\left(y-x^2\right)dy=\frac{x^4}2+\frac{\left(2-x^2\right)^2}2.$$
Do đó
$$I=\int_{-1}^1\left(\frac{x^4}2+\frac{(2-x^2)^2}2\right)dx=\frac15+\frac{43}{15}=\frac{46}{15}.$$
:::

:::example Đổi thứ tự rồi tính (đề thi)
Tính $\displaystyle\int_0^1dx\int_x^1\sin\left(y^2\right)dy$.

**Lời giải.** Miền là tam giác $0\leq x\leq y\leq1$. Đổi thứ tự:
$$\int_0^1dy\int_0^y\sin\left(y^2\right)dx=\int_0^1y\sin\left(y^2\right)dy=\left[-\frac{\cos\left(y^2\right)}2\right]_0^1=\frac{1-\cos1}2\approx0{,}23.$$
:::

## Thuật ngữ

:::terms
- tích phân kép | double integral
- tích phân lặp | iterated integral
- miền lấy tích phân | region of integration
- định lí Fubini | Fubini's theorem
- đổi thứ tự lấy tích phân | reversing the order of integration
- miền dạng I, dạng II | type I, type II region
- khối trụ cong | solid under a surface
- giá trị trung bình | average value
- khối lượng, mật độ | mass, density
:::

## Tóm tắt

- $\iint_Df\,dx\,dy$ là thể tích dưới mặt $z=f$ khi $f\geq0$, là diện tích $D$ khi $f=1$.
- Fubini: trên hình chữ nhật, tích phân kép bằng tích phân lặp theo thứ tự nào cũng được.
- Dạng I: $\int_a^bdx\int_{\varphi_1(x)}^{\varphi_2(x)}f\,dy$; dạng II: $\int_c^ddy\int_{\psi_1(y)}^{\psi_2(y)}f\,dx$. Cận ngoài luôn là hằng số.
- Đổi thứ tự: vẽ miền từ các cận cũ, rồi mô tả lại theo dạng còn lại.
- Giá trị trung bình của $f$ trên $D$ là $\frac1{S(D)}\iint_Df$.

## Luyện tập

Với mỗi bài có miền không phải hình chữ nhật, bạn hãy phác hình trước, đánh dấu giao điểm của các đường biên, rồi mới viết cận.

:::exercise
Tính $\displaystyle\iint_Dxe^{xy}\,dx\,dy$ với $D=[0;1]\times[0;1]$.

::hint
**Kiến thức:** chọn thứ tự sao cho nguyên hàm bên trong dễ tính.

**Gợi ý các bước:**
1. Lấy tích phân theo $y$ trước: $\int_0^1xe^{xy}dy=e^x-1$.
2. Lấy tích phân theo $x$.

::solution
$$\int_0^1\left(\int_0^1xe^{xy}dy\right)dx=\int_0^1\left(e^x-1\right)dx=e-2.$$
Nếu lấy theo $x$ trước, bạn sẽ phải tích phân từng phần, dài hơn hẳn.

**Đáp số.** $e-2$.
:::

:::exercise
Tính $\displaystyle\iint_D(x+y)\,dx\,dy$ với $D$ là tam giác có đỉnh $O(0;0)$, $A(1;0)$, $B(1;1)$.

::hint
**Kiến thức:** miền dạng I: $0\leq x\leq1$, $0\leq y\leq x$.

**Gợi ý các bước:**
1. Viết tích phân lặp.
2. Tính từ trong ra ngoài.

::solution
$$\int_0^1dx\int_0^x(x+y)\,dy=\int_0^1\left(x^2+\frac{x^2}2\right)dx=\frac32\cdot\frac13=\frac12.$$

**Đáp số.** $\frac12$.
:::

:::exercise
Tính $\displaystyle\iint_D\left(x^2+y\right)dx\,dy$ với $D$ giới hạn bởi $y=x$ và $y=x^2$.

::hint
**Kiến thức:** cùng miền với ví dụ trong bài.

**Gợi ý các bước:**
1. $0\leq x\leq1$, $x^2\leq y\leq x$.
2. Tích phân bên trong: $x^2(x-x^2)+\frac{x^2-x^4}2$.

::solution
$$\int_0^1\left(x^3-x^4+\frac{x^2}2-\frac{x^4}2\right)dx=\frac14-\frac15+\frac16-\frac1{10}=\frac7{60}.$$

**Đáp số.** $\frac7{60}$.
:::

:::exercise
Đổi thứ tự lấy tích phân: a) $\displaystyle\int_0^1dx\int_x^1f(x,y)\,dy$; b) $\displaystyle\int_0^4dx\int_{\sqrt x}^2f(x,y)\,dy$.

::hint
**Kiến thức:** vẽ miền từ các cận rồi mô tả theo $y$ trước.

**Gợi ý các bước:**
1. a) Tam giác $0\leq x\leq y\leq1$.
2. b) Miền giữa $y=\sqrt x$, $y=2$ và trục $Oy$, tức $0\leq x\leq y^2$.

::solution
a) $\displaystyle\int_0^1dy\int_0^yf(x,y)\,dx$. b) $\displaystyle\int_0^2dy\int_0^{y^2}f(x,y)\,dx$.

**Đáp số.** Như trên.
:::

:::exercise
Tính diện tích miền giới hạn bởi hai parabol $y=x^2$ và $y=2-x^2$.

::hint
**Kiến thức:** $S=\iint_D1\,dx\,dy$.

**Gợi ý các bước:**
1. Giao điểm: $x^2=2-x^2$, tức $x=\pm1$.
2. $S=\int_{-1}^1\left(2-x^2-x^2\right)dx$.

::solution
$$S=\int_{-1}^1\left(2-2x^2\right)dx=4-\frac43=\frac83.$$

**Đáp số.** $\frac83$.
:::

:::exercise
Tính giá trị trung bình của hàm $f(x,y)=xy$ trên hình chữ nhật $D=[0;2]\times[0;1]$.

::hint
**Kiến thức:** giá trị trung bình là $\frac1{S(D)}\iint_Df$.

**Gợi ý các bước:**
1. Tách tích: $\int_0^2x\,dx\cdot\int_0^1y\,dy$.
2. Chia cho diện tích $2$.

::solution
$\iint_Dxy=2\cdot\frac12=1$, diện tích $D$ là $2$, nên giá trị trung bình là $\frac12$.

**Đáp số.** $\frac12$.
:::

:::exercise
Tính $\displaystyle\iint_Dy\,dx\,dy$ với $D$ là nửa trên của hình tròn đơn vị, bằng toạ độ Descartes.

::hint
**Kiến thức:** miền dạng II: $0\leq y\leq1$, $-\sqrt{1-y^2}\leq x\leq\sqrt{1-y^2}$.

**Gợi ý các bước:**
1. Tích phân theo $x$ cho $2y\sqrt{1-y^2}$.
2. Đặt $t=1-y^2$.

::solution
$$\int_0^12y\sqrt{1-y^2}\,dy=\left[-\frac23\left(1-y^2\right)^{3/2}\right]_0^1=\frac23.$$
Ở bài sau, toạ độ cực sẽ cho kết quả này nhanh hơn nhiều.

**Đáp số.** $\frac23$.
:::

:::exercise
Không tính, so sánh $I_1=\displaystyle\iint_D(x+y)^2\,dx\,dy$ và $I_2=\displaystyle\iint_D(x+y)^3\,dx\,dy$ với $D$ là tam giác đỉnh $(1;0)$, $(2;0)$, $(1;1)$.

::hint
**Kiến thức:** nếu $f\leq g$ trên $D$ thì $\iint_Df\leq\iint_Dg$.

**Gợi ý các bước:**
1. Trên $D$ ta có $x+y\geq1$.
2. Khi $t\geq1$ thì $t^2\leq t^3$.

::solution
Mọi điểm của $D$ nằm trên hoặc phía trên đường $x+y=1$, nên $x+y\geq1$, kéo theo $(x+y)^2\leq(x+y)^3$. Vậy $I_1\leq I_2$, và thật ra $I_1<I_2$ vì bất đẳng thức chặt trên phần trong của miền.

**Đáp số.** $I_1<I_2$.
:::

:::exercise Vận dụng
Một tấm kim loại hình chữ nhật chiếm miền $[0;2]\times[0;1]$ (đơn vị mét), có mật độ $\rho(x,y)=1+xy$ (kg/m²). Tính khối lượng tấm và hoành độ trọng tâm $\bar x=\frac1m\iint_Dx\rho\,dx\,dy$.

::hint
**Kiến thức:** khối lượng $m=\iint_D\rho\,dx\,dy$.

**Gợi ý các bước:**
1. $m=\iint_D1+\iint_Dxy$.
2. $\iint_Dx(1+xy)=\iint_Dx+\iint_Dx^2y$.

::solution
$m=2+1=3$ kg. Tiếp theo $\iint_Dx\rho=2+\frac83\cdot\frac12=\frac{10}3$, nên $\bar x=\frac{10}9\approx1{,}11$ m.

Trọng tâm lệch sang phải so với tâm hình học ($x=1$), vì phần bên phải nặng hơn.

**Đáp số.** $m=3$ kg; $\bar x=\frac{10}9$ m.
:::

:::exercise Thử thách
Chứng minh rằng $\displaystyle\int_0^1\int_0^1\frac{dx\,dy}{1-xy}=\sum_{n=1}^{\infty}\frac1{n^2}$, rồi dùng kết quả nổi tiếng $\sum\frac1{n^2}=\frac{\pi^2}6$ để viết giá trị của tích phân.

::hint
**Kiến thức:** khai triển $\frac1{1-t}=\sum_{n\geq0}t^n$ với $0\leq t<1$.

**Gợi ý các bước:**
1. $\frac1{1-xy}=\sum_{n\geq0}x^ny^n$.
2. Tích phân từng số hạng: $\iint x^ny^n=\frac1{(n+1)^2}$.

::solution
$$\int_0^1\int_0^1\sum_{n\geq0}x^ny^n\,dx\,dy=\sum_{n\geq0}\frac1{n+1}\cdot\frac1{n+1}=\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}6.$$
Việc đổi chỗ tổng và tích phân hợp lệ vì mọi số hạng đều không âm. Đây là một trong những con đường đẹp nhất dẫn tới bài toán Basel của Euler.

**Đáp số.** $\frac{\pi^2}6$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với $D$ là một miền phẳng, $\displaystyle\iint_D1\,dx\,dy$ bằng
A. chu vi của $D$.
B. diện tích của $D$.
C. $1$.
D. thể tích khối có đáy $D$.
::key B
Tổng các diện tích nhỏ là diện tích cả miền.

::mc TH
$\displaystyle\int_0^1\int_0^2xy\,dy\,dx$ bằng
A. $1$.
B. $2$.
C. $\frac12$.
D. $4$.
::key A
$\int_0^1x\,dx\cdot\int_0^2y\,dy=\frac12\cdot2=1$.

::mc TH
Đổi thứ tự $\displaystyle\int_0^1dx\int_{x^2}^{x}f\,dy$ được
A. $\displaystyle\int_0^1dy\int_{y^2}^{y}f\,dx$.
B. $\displaystyle\int_0^1dy\int_{\sqrt y}^{y}f\,dx$.
C. $\displaystyle\int_0^1dy\int_0^{y}f\,dx$.
D. $\displaystyle\int_0^1dy\int_y^{\sqrt y}f\,dx$.
::key D
Miền nằm giữa $y=x^2$ và $y=x$; với mỗi $y$, $x$ đi từ đường $x=y$ đến đường $x=\sqrt y$.

::mc VD
Với $D=[-1;1]\times[-1;1]$, $\displaystyle\iint_D\left(x^3+2\right)dx\,dy$ bằng
A. $0$.
B. $4$.
C. $10$.
D. $8$.
::key D
$x^3$ là hàm lẻ trên miền đối xứng nên tích phân của nó bằng $0$; còn lại $2\cdot4=8$.

::tf NB TH TH VD
Cho $D$ là miền giới hạn bởi $y=x$, $y=0$ và $x=2$. Xét tính đúng sai của các mệnh đề sau:
a) $D$ là tam giác có diện tích $2$.
b) $\displaystyle\iint_Df=\int_0^2dx\int_0^xf\,dy$.
c) $\displaystyle\iint_Df=\int_0^2dy\int_0^yf\,dx$.
d) $\displaystyle\iint_Dy\,dx\,dy=2$.
::key Đ Đ S S
a) Đúng: tam giác vuông cạnh $2$ và $2$. b) Đúng. c) Sai: với mỗi $y$, $x$ đi từ $y$ đến $2$. d) Sai: $\int_0^2\frac{x^2}2dx=\frac43$.

::sa TH
Tính $\displaystyle\iint_D2x\,dx\,dy$ với $D=[0;1]\times[0;3]$.
::key 3
$\int_0^12x\,dx\cdot3=1\cdot3=3$.

::sa VD
Tính $\displaystyle\int_0^1dx\int_x^1e^{y^2}dy$ (làm tròn đến hàng phần trăm).
::key 0,86
Đổi thứ tự được $\frac{e-1}2\approx0{,}859$.
:::
