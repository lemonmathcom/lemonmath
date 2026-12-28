---
title: Tích phân bội ba
description: Tích phân bội ba và cách đưa về tích phân lặp, toạ độ trụ, toạ độ cầu, ứng dụng tính thể tích, khối lượng và trọng tâm của vật thể.
minutes: 55
---

:::goals
- Đưa tích phân bội ba về tích phân lặp bằng cách chiếu vật thể xuống một mặt phẳng toạ độ.
- Dùng toạ độ trụ cho vật thể có trục đối xứng, toạ độ cầu cho vật thể dạng cầu, nón.
- Nhớ định thức Jacobi: $r$ với toạ độ trụ, $\rho^2\sin\theta$ với toạ độ cầu.
- Tính thể tích, khối lượng và trọng tâm của vật thể trong không gian.
:::

Tích phân kép cộng dồn trên một miền phẳng; tích phân bội ba cộng dồn trên một **vật thể** trong không gian. Nếu $f$ là mật độ khối lượng, tích phân bội ba cho khối lượng; nếu $f=1$, nó cho thể tích. Đây là công cụ mà kĩ sư dùng để tính trọng tâm của một chi tiết máy, hay nhà vật lí dùng để tính lực hấp dẫn của một hành tinh.

Về kĩ thuật, bài này gần như là bài tích phân kép "cộng thêm một tầng". Bạn chiếu vật thể xuống mặt phẳng $Oxy$, lấy tích phân theo $z$ từ mặt dưới lên mặt trên, rồi giải quyết phần còn lại như một tích phân kép quen thuộc. Khi vật thể tròn trịa, toạ độ trụ và toạ độ cầu sẽ làm mọi thứ nhẹ nhàng hơn rất nhiều.

:::note Bài này trong đề cương
Ứng với phần tích phân bội ba của chương 2 (tích phân bội) học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.02.
:::

## Định nghĩa và cách tính

Tương tự tích phân kép, ta chia vật thể $V$ thành các khối nhỏ thể tích $\Delta V_i$, lập tổng $\sum f(M_i)\Delta V_i$ và cho đường kính các khối dần tới $0$. Giới hạn, nếu có, là
$$\iiint_Vf(x,y,z)\,dx\,dy\,dz.$$

:::theorem Đưa về tích phân lặp
Giả sử $V=\{(x,y)\in D,\ z_1(x,y)\leq z\leq z_2(x,y)\}$, trong đó $D$ là hình chiếu của $V$ lên mặt phẳng $Oxy$. Khi đó
$$\iiint_Vf\,dx\,dy\,dz=\iint_D\left(\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\,dz\right)dx\,dy.$$
:::

Cách đặt cận theo $z$: với mỗi điểm $(x;y)$ của $D$, kẻ một đường thẳng song song với $Oz$ đi từ dưới lên; nó **vào** vật thể tại mặt $z=z_1(x,y)$ và **ra** tại mặt $z=z_2(x,y)$.

:::example Vật thể dưới một mặt phẳng nghiêng
Tính $\displaystyle\iiint_Vz\,dx\,dy\,dz$ với $V:0\leq x\leq1$, $0\leq y\leq1$, $0\leq z\leq x+y$.

**Lời giải.** Tích phân theo $z$ trước: $\int_0^{x+y}z\,dz=\frac{(x+y)^2}2$. Do đó
$$I=\frac12\int_0^1\int_0^1\left(x^2+2xy+y^2\right)dx\,dy=\frac12\left(\frac13+\frac12+\frac13\right)=\frac7{12}.$$
:::

:::example Tứ diện vuông
Tính $\displaystyle\iiint_Vx\,dx\,dy\,dz$ với $V$ là tứ diện $x\geq0$, $y\geq0$, $z\geq0$, $x+y+z\leq1$.

**Lời giải.** Hình chiếu lên $Oxy$ là tam giác $x,y\geq0$, $x+y\leq1$; theo $z$, đi từ $0$ đến $1-x-y$. Do đó
$$I=\int_0^1dx\int_0^{1-x}dy\int_0^{1-x-y}x\,dz=\int_0^1x\cdot\frac{(1-x)^2}2\,dx=\frac1{24}.$$
Chia cho thể tích tứ diện $\frac16$ được $\bar x=\frac14$: trọng tâm tứ diện nằm ở $\left(\frac14;\frac14;\frac14\right)$, đúng với kết quả hình học quen thuộc.
:::

## Toạ độ trụ

Toạ độ trụ là toạ độ cực trên mặt phẳng $Oxy$, giữ nguyên $z$:
$$x=r\cos\varphi,\quad y=r\sin\varphi,\quad z=z,\qquad J=r.$$
Chúng hợp với vật thể có trục đối xứng là $Oz$: hình trụ, nón, parabolit tròn xoay.

:::example Tích phân trên hình trụ
Tính $\displaystyle\iiint_V\left(x^2+y^2\right)dx\,dy\,dz$ với $V:x^2+y^2\leq1$, $0\leq z\leq2$.

**Lời giải.** Trong toạ độ trụ, $V$ là $0\leq r\leq1$, $0\leq\varphi\leq2\pi$, $0\leq z\leq2$. Do đó
$$I=\int_0^{2\pi}d\varphi\int_0^1r^2\cdot r\,dr\int_0^2dz=2\pi\cdot\frac14\cdot2=\pi.$$
:::

:::example Thể tích và trọng tâm dưới một nắp phẳng
Cho $V$ là vật thể giới hạn bởi parabolit $z=x^2+y^2$ và mặt phẳng $z=4$. Tính thể tích và độ cao trọng tâm $\bar z$ của $V$.

**Lời giải.** Hình chiếu là hình tròn $r\leq2$; theo $z$, đi từ $r^2$ đến $4$.
$$V_{\text{thể tích}}=\int_0^{2\pi}d\varphi\int_0^2\left(4-r^2\right)r\,dr=8\pi,\qquad\iiint_Vz=\int_0^{2\pi}d\varphi\int_0^2\frac{16-r^4}2\,r\,dr=\frac{64\pi}3.$$
Vậy $\bar z=\frac{64\pi/3}{8\pi}=\frac83$. Trọng tâm cao hơn điểm giữa $z=2$, vì phần trên của vật thể rộng hơn phần dưới.
:::

## Toạ độ cầu

Toạ độ cầu mô tả một điểm bằng khoảng cách $\rho$ đến gốc, góc $\theta$ so với trục $Oz$ và góc $\varphi$ quanh trục $Oz$:
$$x=\rho\sin\theta\cos\varphi,\quad y=\rho\sin\theta\sin\varphi,\quad z=\rho\cos\theta,\qquad J=\rho^2\sin\theta,$$
với $\rho\geq0$, $0\leq\theta\leq\pi$, $0\leq\varphi\leq2\pi$. Chúng hợp với khối cầu, vỏ cầu và khối nón đỉnh ở gốc.

:::example Hai tích phân trong toạ độ cầu
a) Tính $\displaystyle\iiint_{x^2+y^2+z^2\leq1}\left(x^2+y^2+z^2\right)dx\,dy\,dz$. b) Tính thể tích "cây kem" $V$ nằm trên mặt nón $z=\sqrt{x^2+y^2}$ và trong khối cầu $x^2+y^2+z^2\leq1$.

**Lời giải.** a) $\displaystyle\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_0^1\rho^2\cdot\rho^2\,d\rho=2\pi\cdot2\cdot\frac15=\frac{4\pi}5$.

b) Mặt nón $z=\sqrt{x^2+y^2}$ ứng với $\theta=\frac\pi4$, nên $V$ là $0\leq\rho\leq1$, $0\leq\theta\leq\frac\pi4$. Do đó
$$V=\int_0^{2\pi}d\varphi\int_0^{\pi/4}\sin\theta\,d\theta\int_0^1\rho^2\,d\rho=2\pi\left(1-\frac{\sqrt2}2\right)\frac13=\frac{\pi\left(2-\sqrt2\right)}3.$$
:::

## Các dạng bài thường gặp trong đề thi

Đề Giải tích 2 thường có một câu tích phân bội ba, phần lớn là bài toạ độ trụ hoặc toạ độ cầu. Bước quyết định là nhận ra hình dạng vật thể từ các phương trình mặt biên.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Hình hộp, tứ diện | các mặt phẳng | chiếu xuống $Oxy$, cận $z$ từ mặt dưới lên mặt trên |
| Hình trụ, parabolit, nón | $x^2+y^2$ trong mặt biên, có trục $Oz$ | toạ độ trụ, $J=r$ |
| Khối cầu, vỏ cầu | $x^2+y^2+z^2\leq R^2$, $a^2\leq x^2+y^2+z^2\leq b^2$ | toạ độ cầu, $J=\rho^2\sin\theta$ |
| Cầu cắt bởi nón | $z\geq\sqrt{x^2+y^2}$ cùng với khối cầu | toạ độ cầu, $\theta\leq\frac\pi4$ |
| Giao của hai mặt cong | parabolit và cầu, hai parabolit | tìm giao tuyến để có hình chiếu, rồi dùng toạ độ trụ |
| Thể tích, khối lượng, trọng tâm | "tính thể tích", "mật độ" | $\iiint1$, $\iiint\mu$, $\frac1m\iiint z\mu$ |

:::example Vỏ cầu (đề thi)
Tính $\displaystyle\iiint_V\sqrt{x^2+y^2+z^2}\,dx\,dy\,dz$ với $V:1\leq x^2+y^2+z^2\leq4$.

**Lời giải.** Trong toạ độ cầu, $V$ là $1\leq\rho\leq2$ với mọi $\theta$, $\varphi$. Do đó
$$I=\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_1^2\rho\cdot\rho^2\,d\rho=4\pi\cdot\frac{16-1}4=15\pi.$$
:::

:::example Vật thể giữa parabolit và mặt cầu (đề thi)
Tính $\displaystyle\iiint_Vz\,dx\,dy\,dz$ với $V$ giới hạn bởi $z=x^2+y^2$ và $z=\sqrt{2-x^2-y^2}$.

**Lời giải.** Giao tuyến: $r^2=\sqrt{2-r^2}$, tức $r^4+r^2-2=0$, nên $r^2=1$. Hình chiếu là hình tròn $r\leq1$; theo $z$, đi từ $r^2$ lên $\sqrt{2-r^2}$. Trong toạ độ trụ:
$$I=\int_0^{2\pi}d\varphi\int_0^1\frac{\left(2-r^2\right)-r^4}2\,r\,dr=\pi\int_0^1\left(2r-r^3-r^5\right)dr=\pi\left(1-\frac14-\frac16\right)=\frac{7\pi}{12}.$$
Ở đây toạ độ trụ thuận hơn toạ độ cầu, vì mặt dưới là parabolit.
:::

## Thuật ngữ

:::terms
- tích phân bội ba | triple integral
- vật thể | solid
- hình chiếu | projection
- toạ độ trụ | cylindrical coordinates
- toạ độ cầu | spherical coordinates
- khối cầu, vỏ cầu | ball, spherical shell
- mặt nón | cone
- trọng tâm | centre of mass, centroid
- mật độ khối lượng | mass density
:::

## Tóm tắt

- $\iiint_Vf=\iint_D\left(\int_{z_1}^{z_2}f\,dz\right)dx\,dy$, với $D$ là hình chiếu của $V$ lên $Oxy$.
- Toạ độ trụ: $x=r\cos\varphi$, $y=r\sin\varphi$, $z=z$, $J=r$.
- Toạ độ cầu: $x=\rho\sin\theta\cos\varphi$, $y=\rho\sin\theta\sin\varphi$, $z=\rho\cos\theta$, $J=\rho^2\sin\theta$.
- Mặt nón $z=\sqrt{x^2+y^2}$ là $\theta=\frac\pi4$ trong toạ độ cầu.
- Thể tích $\iiint_V1$; khối lượng $\iiint_V\mu$; trọng tâm $\bar z=\frac1m\iiint_Vz\mu$.

## Luyện tập

Với mỗi bài, bạn hãy xác định mặt dưới, mặt trên và hình chiếu của vật thể trước khi chọn hệ toạ độ. Nếu hình chiếu là hình tròn, toạ độ trụ thường là lựa chọn tốt.

:::exercise
Tính $\displaystyle\iiint_V(x+y+z)\,dx\,dy\,dz$ với $V=[0;1]\times[0;1]\times[0;1]$.

::hint
**Kiến thức:** tính chất tuyến tính và tính đối xứng.

**Gợi ý các bước:**
1. $\iiint_Vx=\frac12$.
2. Ba số hạng bằng nhau.

::solution
$\iiint_Vx\,dV=\int_0^1x\,dx\cdot1\cdot1=\frac12$; tương tự với $y$, $z$. Tổng bằng $\frac32$.

**Đáp số.** $\frac32$.
:::

:::exercise
Tính $\displaystyle\iiint_Vxyz\,dx\,dy\,dz$ với $V=[0;1]\times[0;2]\times[0;3]$.

::hint
**Kiến thức:** hàm tách biến trên hình hộp cho tích ba tích phân đơn.

**Gợi ý các bước:**
1. $\int_0^1x\,dx=\frac12$, $\int_0^2y\,dy=2$, $\int_0^3z\,dz=\frac92$.
2. Nhân lại.

::solution
$\frac12\cdot2\cdot\frac92=\frac92$.

**Đáp số.** $\frac92$.
:::

:::exercise
Tính thể tích tứ diện giới hạn bởi các mặt phẳng toạ độ và mặt phẳng $x+2y+z=2$ bằng tích phân bội ba.

::hint
**Kiến thức:** $V=\iiint1$; theo $z$ đi từ $0$ đến $2-x-2y$.

**Gợi ý các bước:**
1. Hình chiếu: $x\geq0$, $y\geq0$, $x+2y\leq2$.
2. $\int_0^2dx\int_0^{(2-x)/2}(2-x-2y)\,dy$.

::solution
$V=\frac23$. Kiểm tra bằng công thức $\frac16\cdot2\cdot1\cdot2=\frac23$.

**Đáp số.** $\frac23$.
:::

:::exercise
Tính $\displaystyle\iiint_Vz\,dx\,dy\,dz$ với $V:x^2+y^2\leq4$, $0\leq z\leq3$.

::hint
**Kiến thức:** toạ độ trụ.

**Gợi ý các bước:**
1. $\int_0^{2\pi}d\varphi\int_0^2r\,dr\int_0^3z\,dz$.
2. Nhân ba thừa số.

::solution
$2\pi\cdot2\cdot\frac92=18\pi$.

**Đáp số.** $18\pi$.
:::

:::exercise
Tính $\displaystyle\iiint_V\frac{dx\,dy\,dz}{x^2+y^2+z^2}$ với $V:1\leq x^2+y^2+z^2\leq4$.

::hint
**Kiến thức:** toạ độ cầu, $J=\rho^2\sin\theta$.

**Gợi ý các bước:**
1. Hàm nhân $J$ thành $\sin\theta$.
2. $\int_1^2d\rho=1$.

::solution
$$\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_1^2d\rho=4\pi.$$

**Đáp số.** $4\pi$.
:::

:::exercise
Một khối cầu bán kính $R$ có mật độ bằng khoảng cách đến tâm, $\mu=\sqrt{x^2+y^2+z^2}$. Tính khối lượng của khối cầu.

::hint
**Kiến thức:** $m=\iiint_V\mu$, toạ độ cầu.

**Gợi ý các bước:**
1. $\mu J=\rho^3\sin\theta$.
2. $4\pi\int_0^R\rho^3\,d\rho$.

::solution
$m=4\pi\cdot\frac{R^4}4=\pi R^4$.

**Đáp số.** $\pi R^4$.
:::

:::exercise
Tính thể tích vật thể giới hạn bởi hai parabolit $z=x^2+y^2$ và $z=2-x^2-y^2$.

::hint
**Kiến thức:** giao tuyến cho hình chiếu; toạ độ trụ.

**Gợi ý các bước:**
1. $r^2=2-r^2$ cho $r=1$.
2. $V=\int_0^{2\pi}d\varphi\int_0^1\left(2-2r^2\right)r\,dr$.

::solution
$V=2\pi\left(1-\frac12\right)=\pi$.

**Đáp số.** $\pi$.
:::

:::exercise
Tìm độ cao trọng tâm $\bar z$ của nửa khối cầu đồng chất $x^2+y^2+z^2\leq R^2$, $z\geq0$.

::hint
**Kiến thức:** $\bar z=\frac1V\iiint z\,dV$, toạ độ cầu với $0\leq\theta\leq\frac\pi2$.

**Gợi ý các bước:**
1. $\iiint z=\int_0^{2\pi}d\varphi\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta\int_0^R\rho^3\,d\rho$.
2. Thể tích nửa khối cầu là $\frac{2\pi R^3}3$.

::solution
$\iiint z=2\pi\cdot\frac12\cdot\frac{R^4}4=\frac{\pi R^4}4$. Do đó $\bar z=\frac{\pi R^4/4}{2\pi R^3/3}=\frac{3R}8$.

**Đáp số.** $\bar z=\frac{3R}8$.
:::

:::exercise Vận dụng
Một bể chứa nước có dạng parabolit tròn xoay $z=x^2+y^2$ (đơn vị mét). Người ta đổ nước đến độ cao $2$ m. Tính thể tích nước trong bể, đổi ra lít.

::hint
**Kiến thức:** vật thể giữa $z=r^2$ và $z=2$; toạ độ trụ.

**Gợi ý các bước:**
1. Hình chiếu: $r\leq\sqrt2$.
2. $V=\int_0^{2\pi}d\varphi\int_0^{\sqrt2}\left(2-r^2\right)r\,dr$.

::solution
$\int_0^{\sqrt2}\left(2r-r^3\right)dr=2-1=1$, nên $V=2\pi\approx6{,}28$ m³, tức khoảng $6283$ lít.

Nếu đổ nước cao gấp đôi, thể tích tăng gấp bốn: với bể dạng parabolit, thể tích tỉ lệ với bình phương độ cao.

**Đáp số.** $2\pi$ m³, khoảng $6283$ lít.
:::

:::exercise Thử thách
Tính thể tích phần chung của hai khối trụ $x^2+y^2\leq R^2$ và $x^2+z^2\leq R^2$.

::hint
**Kiến thức:** cắt vật thể bằng mặt phẳng vuông góc với $Ox$.

**Gợi ý các bước:**
1. Với mỗi $x$, thiết diện là hình vuông $\lvert y\rvert\leq\sqrt{R^2-x^2}$, $\lvert z\rvert\leq\sqrt{R^2-x^2}$.
2. $V=\int_{-R}^R4\left(R^2-x^2\right)dx$.

::solution
$$V=\int_{-R}^{R}dx\iint_{\text{thiết diện}}dy\,dz=\int_{-R}^R4\left(R^2-x^2\right)dx=\frac{16R^3}3.$$
Archimedes đã biết kết quả đẹp này từ hơn hai nghìn năm trước; lạ ở chỗ nó không chứa $\pi$, dù vật thể được tạo từ hai hình trụ tròn.

**Đáp số.** $\frac{16R^3}3$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Định thức Jacobi của toạ độ cầu $x=\rho\sin\theta\cos\varphi$, $y=\rho\sin\theta\sin\varphi$, $z=\rho\cos\theta$ có giá trị tuyệt đối là
A. $\rho$.
B. $\rho^2\sin\theta$.
C. $\rho\sin\theta$.
D. $\rho^2\cos\theta$.
::key B
Đây là thừa số cần nhớ của toạ độ cầu.

::mc TH
Trong toạ độ trụ, vật thể $x^2+y^2\leq4$, $0\leq z\leq1$ là
A. $0\leq r\leq2$, $0\leq\varphi\leq2\pi$, $0\leq z\leq1$.
B. $0\leq r\leq4$, $0\leq\varphi\leq2\pi$, $0\leq z\leq1$.
C. $0\leq r\leq2$, $0\leq\varphi\leq\pi$, $0\leq z\leq1$.
D. $0\leq\rho\leq2$, $0\leq\theta\leq\pi$, $0\leq z\leq1$.
::key A
$x^2+y^2=r^2\leq4$ cho $r\leq2$.

::mc TH
Thể tích khối cầu bán kính $3$ là
A. $9\pi$.
B. $27\pi$.
C. $36\pi$.
D. $12\pi$.
::key C
$\frac43\pi\cdot27=36\pi$.

::mc VD
$\displaystyle\iiint_{[0;1]\times[0;2]\times[0;3]}dx\,dy\,dz$ bằng
A. $1$.
B. $3$.
C. $5$.
D. $6$.
::key D
Thể tích hình hộp $1\cdot2\cdot3$.

::tf NB TH TH VD
Cho $V$ là nửa khối cầu $x^2+y^2+z^2\leq4$, $z\geq0$. Xét tính đúng sai của các mệnh đề sau:
a) Thể tích của $V$ là $\frac{16\pi}3$.
b) Trong toạ độ cầu, $V$ là $0\leq\rho\leq2$, $0\leq\theta\leq\frac\pi2$, $0\leq\varphi\leq2\pi$.
c) $\displaystyle\iiint_Vz\,dx\,dy\,dz=0$.
d) $\displaystyle\iiint_Vz\,dx\,dy\,dz=4\pi$.
::key Đ Đ S Đ
a) Đúng: nửa của $\frac{32\pi}3$. b) Đúng. c) Sai: $z\geq0$ trên $V$ nên tích phân dương. d) Đúng: $2\pi\cdot\frac12\cdot\frac{16}4=4\pi$.

::sa TH
Tính $\displaystyle\iiint_{[0;2]^3}dx\,dy\,dz$.
::key 8
Thể tích hình lập phương cạnh $2$.

::sa VD
Tính độ cao trọng tâm của nửa khối cầu đồng chất bán kính $4$, đáy nằm trên mặt phẳng $z=0$.
::key 1,5
$\bar z=\frac{3R}8=\frac{12}8=1{,}5$.
:::
