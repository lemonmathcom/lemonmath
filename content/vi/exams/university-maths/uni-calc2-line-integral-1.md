---
title: Tích phân đường loại một
description: Tích phân đường theo độ dài cung, cách tính với đường cong cho bởi tham số, đồ thị và toạ độ cực, ứng dụng tính độ dài, khối lượng và trọng tâm của dây.
minutes: 45
---

:::goals
- Hiểu tích phân đường loại một là phép "cộng dồn theo độ dài" dọc một đường cong.
- Viết đúng vi phân cung $ds$ cho đường cong cho bởi tham số, đồ thị $y=f(x)$, toạ độ cực và đường trong không gian.
- Tính độ dài đường cong, khối lượng và trọng tâm của một sợi dây.
- Biết tích phân đường loại một không phụ thuộc chiều đi trên đường cong.
:::

Tưởng tượng một sợi dây kim loại uốn theo một đường cong, mỗi điểm có mật độ khác nhau. Muốn biết sợi dây nặng bao nhiêu, bạn chia nó thành các đoạn nhỏ, nhân mật độ với độ dài từng đoạn, rồi cộng lại. Đó chính là **tích phân đường loại một**: tích phân của một hàm theo độ dài cung.

Bài này ngắn và nhẹ nhàng hơn các bài trước, vì mọi thứ đều quy về một tích phân xác định quen thuộc. Chìa khoá duy nhất là viết đúng $ds$, phần tử độ dài, theo cách mà đường cong được cho. Nắm chắc bài này, bạn sẽ có nền móng vững cho tích phân đường loại hai và tích phân mặt ở các bài sau.

:::note Bài này trong đề cương
Ứng với phần tích phân đường loại một của chương 4 (tích phân đường) học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.02.
:::

## Định nghĩa và cách tính

Chia cung $C$ thành các cung nhỏ có độ dài $\Delta s_i$, chọn trên mỗi cung một điểm $M_i$ và lập tổng $\sum f(M_i)\Delta s_i$. Giới hạn của tổng khi các cung nhỏ dần tới $0$ là
$$\int_Cf(x,y)\,ds.$$
Khi $f=1$, tích phân là độ dài của $C$; khi $f$ là mật độ, tích phân là khối lượng của dây.

:::theorem Cách tính theo cách cho đường cong
| Đường cong | Phần tử độ dài $ds$ |
|---|---|
| $x=x(t)$, $y=y(t)$, $a\leq t\leq b$ | $\sqrt{x'^2+y'^2}\,dt$ |
| $y=y(x)$, $a\leq x\leq b$ | $\sqrt{1+y'^2}\,dx$ |
| $r=r(\varphi)$, $\alpha\leq\varphi\leq\beta$ | $\sqrt{r^2+r'^2}\,d\varphi$ |
| $x(t)$, $y(t)$, $z(t)$ trong không gian | $\sqrt{x'^2+y'^2+z'^2}\,dt$ |

Sau khi thay $x$, $y$ (và $z$) theo tham số và thay $ds$, ta được một tích phân xác định với **cận dưới nhỏ hơn cận trên**.
:::

Điểm khác biệt quan trọng so với tích phân đường loại hai ở bài sau: $ds$ luôn dương, nên tích phân đường loại một **không phụ thuộc chiều** đi trên đường cong.

:::example Ba cách cho đường cong
a) Tính $\displaystyle\int_C(x+y)\,ds$ với $C$ là đoạn thẳng từ $O(0;0)$ đến $A(1;1)$. b) Tính $\displaystyle\int_Cx\,ds$ với $C$ là cung parabol $y=x^2$, $0\leq x\leq1$. c) Tính $\displaystyle\int_C\left(x^2+y^2\right)ds$ với $C$ là đường tròn $x^2+y^2=4$.

**Lời giải.** a) Trên $C$: $y=x$, $ds=\sqrt2\,dx$. Vậy $\int_0^12x\sqrt2\,dx=\sqrt2$.

b) $ds=\sqrt{1+4x^2}\,dx$, nên
$$\int_0^1x\sqrt{1+4x^2}\,dx=\left[\frac{\left(1+4x^2\right)^{3/2}}{12}\right]_0^1=\frac{5\sqrt5-1}{12}\approx0{,}85.$$
c) Trên $C$ ta luôn có $x^2+y^2=4$, nên tích phân bằng $4$ nhân độ dài đường tròn: $4\cdot4\pi=16\pi$. Thay phương trình đường cong vào hàm trước khi tính là một mẹo tiết kiệm rất nhiều công sức.
:::

:::example Đường xoắn ốc trong không gian
Tính $\displaystyle\int_C\left(x^2+y^2+z^2\right)ds$ với $C$ là một vòng xoắn $x=\cos t$, $y=\sin t$, $z=t$, $0\leq t\leq2\pi$.

**Lời giải.** $ds=\sqrt{\sin^2t+\cos^2t+1}\,dt=\sqrt2\,dt$ và $x^2+y^2+z^2=1+t^2$. Do đó
$$I=\sqrt2\int_0^{2\pi}\left(1+t^2\right)dt=\sqrt2\left(2\pi+\frac{8\pi^3}3\right).$$
:::

## Đường cong gồm nhiều đoạn

Tích phân đường có tính cộng tính: nếu $C$ gồm các cung $C_1$, $C_2$, …, thì tích phân trên $C$ bằng tổng các tích phân trên từng cung. Mỗi cung được tham số hoá riêng.

:::example Biên của một tam giác
Tính $\displaystyle\oint_C(x+y)\,ds$ với $C$ là biên tam giác $O(0;0)$, $A(1;0)$, $B(0;1)$.

**Lời giải.** Trên $OA$: $y=0$, $ds=dx$, tích phân là $\int_0^1x\,dx=\frac12$. Trên $OB$: tương tự, được $\frac12$. Trên $AB$: $x+y=1$ và độ dài $AB=\sqrt2$, nên tích phân là $1\cdot\sqrt2$. Tổng bằng $1+\sqrt2$.
:::

## Khối lượng và trọng tâm của dây

Với sợi dây có mật độ $\rho(x,y)$ dọc đường cong $C$:
$$m=\int_C\rho\,ds,\qquad\bar x=\frac1m\int_Cx\rho\,ds,\qquad\bar y=\frac1m\int_Cy\rho\,ds.$$

:::example Dây hình nửa đường tròn
Một sợi dây có dạng nửa đường tròn $x^2+y^2=1$, $y\geq0$. a) Nếu mật độ là $\rho=y$, tính khối lượng. b) Nếu dây đồng chất, tìm trọng tâm.

**Lời giải.** Tham số hoá $x=\cos t$, $y=\sin t$, $0\leq t\leq\pi$, $ds=dt$.

a) $m=\int_0^\pi\sin t\,dt=2$.

b) Theo đối xứng $\bar x=0$. Độ dài dây là $\pi$, nên $\bar y=\frac1\pi\int_0^\pi\sin t\,dt=\frac2\pi\approx0{,}64$.

Trọng tâm không nằm trên dây, mà ở phía trong, cao khoảng $64\%$ bán kính.
:::

:::graph Trọng tâm của dây đồng chất hình nửa đường tròn bán kính $1$ nằm tại $\left(0;\frac2\pi\right)$, không nằm trên dây
alt: Nửa đường tròn đơn vị phía trên trục hoành và một điểm đánh dấu trọng tâm tại (0; 0,64)
x: -1.4..1.4
y: -0.3..1.3
plot: sqrt(1-x^2) ; -1..1
point: (0, 0.637) "trọng tâm"
:::

## Các dạng bài thường gặp trong đề thi

Câu tích phân đường loại một thường ngắn, khoảng $1$ điểm. Phần dễ sai nhất là chọn tham số hoá và viết $ds$, nhất là với đường tròn lệch tâm và đường trong toạ độ cực.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Đoạn thẳng | "đoạn thẳng nối $A$, $B$" | $x=x_A+t(x_B-x_A)$, $ds=\lvert AB\rvert\,dt$ |
| Đường tròn | $x^2+y^2=R^2$ | $x=R\cos t$, $y=R\sin t$, $ds=R\,dt$; thay $x^2+y^2=R^2$ vào hàm |
| Đồ thị | $y=f(x)$ | $ds=\sqrt{1+y'^2}\,dx$ |
| Toạ độ cực, đường tròn lệch tâm | $r=r(\varphi)$, $x^2+y^2=2ax$ | $ds=\sqrt{r^2+r'^2}\,d\varphi$ |
| Biên đa giác | "biên tam giác", "biên hình vuông" | tách từng cạnh |
| Khối lượng, trọng tâm, độ dài | "sợi dây", "mật độ" | $m=\int\rho\,ds$, $\bar y=\frac1m\int y\rho\,ds$ |

:::example Nửa đường tròn bên phải (đề thi)
Tính $\displaystyle\int_C(x+y)\,ds$ với $C$ là nửa đường tròn $x^2+y^2=a^2$, $x\geq0$.

**Lời giải.** $x=a\cos t$, $y=a\sin t$, $-\frac\pi2\leq t\leq\frac\pi2$, $ds=a\,dt$. Do đó
$$I=\int_{-\pi/2}^{\pi/2}a(\cos t+\sin t)\,a\,dt=a^2(2+0)=2a^2.$$
Phần $\int y\,ds$ bằng $0$ vì nửa đường tròn đối xứng qua trục $Ox$.
:::

:::example Đường tròn đi qua gốc toạ độ (đề thi)
Tính $\displaystyle\oint_C\sqrt{x^2+y^2}\,ds$ với $C$ là đường tròn $x^2+y^2=2x$.

**Lời giải.** Trong toạ độ cực, $C$ là $r=2\cos\varphi$, $-\frac\pi2\leq\varphi\leq\frac\pi2$. Ta có $r'=-2\sin\varphi$, nên $ds=\sqrt{4\cos^2\varphi+4\sin^2\varphi}\,d\varphi=2\,d\varphi$, và $\sqrt{x^2+y^2}=r=2\cos\varphi$. Do đó
$$I=\int_{-\pi/2}^{\pi/2}2\cos\varphi\cdot2\,d\varphi=8.$$
Nếu tham số hoá theo tâm $x=1+\cos t$, $y=\sin t$, bạn sẽ phải tính $\int_0^{2\pi}\sqrt{2+2\cos t}\,dt$, cũng ra $8$ nhưng dài hơn.
:::

## Thuật ngữ

:::terms
- tích phân đường loại một | line integral with respect to arc length
- vi phân cung, phần tử độ dài | arc length element
- tham số hoá | parametrisation
- độ dài cung | arc length
- đường cong kín | closed curve
- mật độ dài | linear density
- trọng tâm | centre of mass, centroid
:::

## Tóm tắt

- $\int_Cf\,ds$: thay $x$, $y$ theo tham số, thay $ds$, rồi tính tích phân xác định với cận dưới nhỏ hơn cận trên.
- $ds=\sqrt{x'^2+y'^2}\,dt$; $\sqrt{1+y'^2}\,dx$; $\sqrt{r^2+r'^2}\,d\varphi$; trong không gian thêm $z'^2$.
- Không phụ thuộc chiều đi; có tính cộng tính theo các cung.
- Độ dài $\int_Cds$; khối lượng $\int_C\rho\,ds$; trọng tâm $\bar y=\frac1m\int_Cy\rho\,ds$.
- Trên đường cong, hãy thay phương trình đường cong vào hàm để rút gọn trước khi tính.

## Luyện tập

Trước mỗi bài, bạn hãy viết rõ tham số hoá, khoảng của tham số và $ds$ trên một dòng riêng. Ba thứ này đúng thì phần còn lại chỉ là tích phân xác định.

:::exercise
Tính $\displaystyle\int_C(x-y)\,ds$ với $C$ là đoạn thẳng từ $O(0;0)$ đến $A(4;3)$.

::hint
**Kiến thức:** $x=4t$, $y=3t$, $0\leq t\leq1$, $ds=5\,dt$.

**Gợi ý các bước:**
1. $x-y=t$.
2. $\int_0^1t\cdot5\,dt$.

::solution
$I=5\cdot\frac12=\frac52$.

**Đáp số.** $\frac52$.
:::

:::exercise
Tính $\displaystyle\int_Cxy\,ds$ với $C$ là phần đường tròn $x^2+y^2=4$ trong góc phần tư thứ nhất.

::hint
**Kiến thức:** $x=2\cos t$, $y=2\sin t$, $0\leq t\leq\frac\pi2$, $ds=2\,dt$.

**Gợi ý các bước:**
1. $xy=4\sin t\cos t$.
2. $\int_0^{\pi/2}8\sin t\cos t\,dt$.

::solution
$I=8\cdot\frac12=4$.

**Đáp số.** $4$.
:::

:::exercise
Tính $\displaystyle\int_Cy\,ds$ với $C$ là cung $y=2\sqrt x$, $0\leq x\leq3$.

::hint
**Kiến thức:** $ds=\sqrt{1+y'^2}\,dx$ với $y'=\frac1{\sqrt x}$.

**Gợi ý các bước:**
1. $y\,ds=2\sqrt x\sqrt{\frac{x+1}x}\,dx=2\sqrt{x+1}\,dx$.
2. Tính $\int_0^32\sqrt{x+1}\,dx$.

::solution
$$\int_0^32\sqrt{x+1}\,dx=\frac43\left[(x+1)^{3/2}\right]_0^3=\frac43(8-1)=\frac{28}3.$$

**Đáp số.** $\frac{28}3$.
:::

:::exercise
Tính độ dài cung $y=\frac23x^{3/2}$, $0\leq x\leq3$.

::hint
**Kiến thức:** độ dài $=\int ds=\int\sqrt{1+y'^2}\,dx$.

**Gợi ý các bước:**
1. $y'=\sqrt x$, $\sqrt{1+y'^2}=\sqrt{1+x}$.
2. Tính tích phân.

::solution
$$L=\int_0^3\sqrt{1+x}\,dx=\frac23(8-1)=\frac{14}3.$$

**Đáp số.** $\frac{14}3$.
:::

:::exercise
Tính $\displaystyle\int_Cz\,ds$ với $C$ là đường xoắn ốc $x=\cos t$, $y=\sin t$, $z=t$, $0\leq t\leq2\pi$.

::hint
**Kiến thức:** $ds=\sqrt2\,dt$.

**Gợi ý các bước:**
1. $\int_0^{2\pi}t\sqrt2\,dt$.
2. Tính.

::solution
$I=\sqrt2\cdot\frac{4\pi^2}2=2\sqrt2\pi^2$.

**Đáp số.** $2\sqrt2\pi^2$.
:::

:::exercise
Tính độ dài đường astroit $x=\cos^3t$, $y=\sin^3t$, $0\leq t\leq2\pi$.

::hint
**Kiến thức:** dùng đối xứng: độ dài bằng $4$ lần phần trong góc phần tư thứ nhất.

**Gợi ý các bước:**
1. $x'=-3\cos^2t\sin t$, $y'=3\sin^2t\cos t$, nên $ds=3\sin t\cos t\,dt$ khi $0\leq t\leq\frac\pi2$.
2. $L=4\int_0^{\pi/2}3\sin t\cos t\,dt$.

::solution
$L=4\cdot3\cdot\frac12=6$.

**Đáp số.** $6$.
:::

:::exercise
Một sợi dây có dạng đường tròn $x^2+y^2=R^2$, mật độ $\rho=\lvert x\rvert$. Tính khối lượng của dây.

::hint
**Kiến thức:** $m=\int_C\rho\,ds$; dùng đối xứng.

**Gợi ý các bước:**
1. $m=4\int_0^{\pi/2}R\cos t\cdot R\,dt$.
2. Tính.

::solution
$m=4R^2\int_0^{\pi/2}\cos t\,dt=4R^2$.

**Đáp số.** $4R^2$.
:::

:::exercise
Tìm trọng tâm của sợi dây đồng chất có dạng nửa đường tròn $x^2+y^2=R^2$, $y\geq0$.

::hint
**Kiến thức:** $\bar y=\frac1L\int_Cy\,ds$ với $L=\pi R$.

**Gợi ý các bước:**
1. $\int_Cy\,ds=\int_0^\pi R\sin t\cdot R\,dt=2R^2$.
2. Chia cho $\pi R$.

::solution
$\bar x=0$, $\bar y=\frac{2R^2}{\pi R}=\frac{2R}\pi$.

**Đáp số.** $\left(0;\frac{2R}\pi\right)$.
:::

:::exercise Vận dụng
Một hàng rào được dựng dọc theo cung tròn $x^2+y^2=100$, $x\geq0$, $y\geq0$ (đơn vị mét), với chiều cao tại điểm $(x;y)$ là $h=1+\frac x{10}$ (m). Tính diện tích một mặt của hàng rào, để biết cần mua bao nhiêu sơn.

::hint
**Kiến thức:** diện tích một "tấm rèm" dựng trên đường cong $C$ với chiều cao $h$ là $\int_Ch\,ds$.

**Gợi ý các bước:**
1. $x=10\cos t$, $y=10\sin t$, $0\leq t\leq\frac\pi2$, $ds=10\,dt$.
2. $\int_0^{\pi/2}(1+\cos t)\cdot10\,dt$.

::solution
$S=10\left(\frac\pi2+1\right)=5\pi+10\approx25{,}71$ m².

Nếu mỗi lít sơn phủ được $8$ m², bạn cần khoảng $3{,}2$ lít cho một mặt.

**Đáp số.** $5\pi+10\approx25{,}71$ m².
:::

:::exercise Thử thách
Tìm độ cao trọng tâm của một nhịp đường cycloid đồng chất $x=t-\sin t$, $y=1-\cos t$, $0\leq t\leq2\pi$.

::hint
**Kiến thức:** $ds=\sqrt{(1-\cos t)^2+\sin^2t}\,dt=2\sin\frac t2\,dt$.

**Gợi ý các bước:**
1. Độ dài $L=\int_0^{2\pi}2\sin\frac t2\,dt=8$.
2. $\int y\,ds=\int_0^{2\pi}2\sin^2\frac t2\cdot2\sin\frac t2\,dt=4\int_0^{2\pi}\sin^3\frac t2\,dt$.

::solution
Đặt $u=\frac t2$: $4\int_0^{2\pi}\sin^3\frac t2\,dt=8\int_0^\pi\sin^3u\,du=8\cdot\frac43=\frac{32}3$. Vậy $\bar y=\frac{32/3}{8}=\frac43$.

Đường cycloid là quỹ đạo của một điểm trên vành bánh xe lăn; trọng tâm của nó nằm ở $\frac23$ độ cao tối đa $2$.

**Đáp số.** $\bar y=\frac43$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với đường cong $x=x(t)$, $y=y(t)$, phần tử độ dài $ds$ bằng
A. $\left(x'+y'\right)dt$.
B. $\sqrt{x'^2+y'^2}\,dt$.
C. $\sqrt{1+y'^2}\,dt$.
D. $x'y'\,dt$.
::key B
Định lí Pythagore cho một đoạn cung rất nhỏ.

::mc TH
Khi đổi chiều đi trên đường cong $C$, tích phân $\int_Cf\,ds$
A. không đổi.
B. đổi dấu.
C. bằng $0$.
D. tăng gấp đôi.
::key A
$ds$ luôn dương nên không phụ thuộc chiều.

::mc TH
$\displaystyle\int_C\left(x^2+y^2\right)ds$ với $C$ là đường tròn $x^2+y^2=1$ bằng
A. $\pi$.
B. $1$.
C. $2\pi$.
D. $4\pi$.
::key C
Hàm bằng $1$ trên $C$, tích phân bằng độ dài $2\pi$.

::mc VD
$\displaystyle\int_Cds$ với $C$ là đường tròn bán kính $3$ bằng
A. $3\pi$.
B. $9\pi$.
C. $3$.
D. $6\pi$.
::key D
Đó là chu vi đường tròn.

::tf NB TH TH VD
Cho $C$ là đoạn thẳng từ $O(0;0)$ đến $A(3;4)$. Xét tính đúng sai của các mệnh đề sau:
a) Độ dài của $C$ bằng $5$.
b) Với $x=3t$, $y=4t$, $0\leq t\leq1$, ta có $ds=5\,dt$.
c) $\displaystyle\int_Cx\,ds=\frac32$.
d) $\displaystyle\int_Cy\,ds=10$.
::key Đ Đ S Đ
a) Đúng. b) Đúng: $\sqrt{9+16}=5$. c) Sai: $\int_0^13t\cdot5\,dt=\frac{15}2$. d) Đúng: $\int_0^14t\cdot5\,dt=10$.

::sa TH
Tính độ dài đoạn thẳng nối $(1;2)$ và $(4;6)$.
::key 5
$\sqrt{3^2+4^2}=5$.

::sa VD
Tính $\displaystyle\int_Cxy\,ds$ với $C$ là phần đường tròn $x^2+y^2=4$ trong góc phần tư thứ nhất.
::key 4
$\int_0^{\pi/2}4\sin t\cos t\cdot2\,dt=4$.
:::
