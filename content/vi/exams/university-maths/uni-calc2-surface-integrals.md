---
title: Tích phân mặt, công thức Gauss–Ostrogradsky và Stokes
description: Tích phân mặt loại một và diện tích mặt cong, tích phân mặt loại hai và thông lượng, phía của mặt, công thức Gauss–Ostrogradsky và công thức Stokes.
minutes: 60
---

:::goals
- Tính tích phân mặt loại một và diện tích của một mặt cong bằng cách chiếu xuống mặt phẳng toạ độ.
- Hiểu tích phân mặt loại hai là thông lượng của một trường vectơ qua một mặt có hướng.
- Dùng công thức Gauss–Ostrogradsky để tính thông lượng qua mặt kín bằng tích phân bội ba.
- Dùng công thức Stokes để đổi tích phân đường trong không gian thành tích phân mặt.
:::

Bài trước đi dọc theo đường cong; bài này trải ra trên cả một **mặt cong**. Tích phân mặt loại một cộng dồn một đại lượng theo diện tích, ví dụ khối lượng của một tấm vỏ mỏng. Tích phân mặt loại hai đo **thông lượng**: lượng nước chảy qua một tấm lưới, lượng ánh sáng xuyên qua một ô cửa, hay lượng điện trường đi qua một mặt kín.

Phần thưởng của chương là hai công thức đẹp nhất của Giải tích 2. Công thức Gauss–Ostrogradsky nói rằng lượng chảy ra khỏi một mặt kín bằng tổng "nguồn" bên trong. Công thức Stokes là phiên bản không gian của công thức Green. Cả hai đều là những định luật nền tảng trong Vật lí và Kĩ thuật, và đều là câu hỏi quen thuộc ở cuối đề thi.

:::note Bài này trong đề cương
Ứng với chương 5 (tích phân mặt) của học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.02.
:::

## Tích phân mặt loại một

Cho mặt $S$ có phương trình $z=z(x,y)$, với hình chiếu $D$ lên mặt phẳng $Oxy$. Một mảnh nhỏ $dx\,dy$ của $D$ ứng với một mảnh nghiêng của $S$ có diện tích
$$dS=\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy.$$

:::theorem Cách tính tích phân mặt loại một
$$\iint_Sf(x,y,z)\,dS=\iint_Df\big(x,y,z(x,y)\big)\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy.$$
Khi $f=1$, tích phân là diện tích mặt $S$. Giống tích phân đường loại một, tích phân mặt loại một không phụ thuộc phía của mặt.
:::

:::example Một mảnh mặt phẳng và một mảnh parabolit
a) Tính $\displaystyle\iint_S(x+y+z)\,dS$, với $S$ là phần mặt phẳng $x+y+z=1$ trong góc phần tám thứ nhất. b) Tính diện tích phần parabolit $z=x^2+y^2$ nằm dưới mặt phẳng $z=1$.

**Lời giải.** a) $z=1-x-y$, $dS=\sqrt{1+1+1}\,dx\,dy=\sqrt3\,dx\,dy$, và trên $S$ ta có $x+y+z=1$. Hình chiếu là tam giác diện tích $\frac12$, nên $I=\sqrt3\cdot\frac12=\frac{\sqrt3}2$.

b) $dS=\sqrt{1+4x^2+4y^2}\,dx\,dy$, hình chiếu là hình tròn $r\leq1$. Trong toạ độ cực:
$$S=\int_0^{2\pi}d\varphi\int_0^1\sqrt{1+4r^2}\,r\,dr=2\pi\cdot\frac{5\sqrt5-1}{12}=\frac{\pi\left(5\sqrt5-1\right)}6\approx5{,}33.$$
:::

:::example Bán cầu
Tính $\displaystyle\iint_Sz\,dS$ với $S$ là nửa mặt cầu $x^2+y^2+z^2=R^2$, $z\geq0$.

**Lời giải.** $z=\sqrt{R^2-x^2-y^2}$, và $\sqrt{1+z'^2_x+z'^2_y}=\frac{R}{z}$. Do đó
$$I=\iint_Dz\cdot\frac Rz\,dx\,dy=R\cdot\pi R^2=\pi R^3.$$
Thừa số $z$ triệt tiêu một cách gọn gàng: một mẹo hay gặp với mặt cầu.
:::

## Tích phân mặt loại hai và thông lượng

Một mặt $S$ có **hai phía**; chọn một phía nghĩa là chọn vectơ pháp tuyến đơn vị $\vec n=(\cos\alpha,\cos\beta,\cos\gamma)$ chỉ về phía ấy. Thông lượng của trường $\vec F=(P,Q,R)$ qua $S$ theo phía đã chọn là
$$\iint_S\vec F\cdot\vec n\,dS=\iint_SP\,dy\,dz+Q\,dz\,dx+R\,dx\,dy.$$
Đổi phía của mặt thì tích phân **đổi dấu**.

:::theorem Cách tính từng thành phần
Nếu $S$ là mặt $z=z(x,y)$ với hình chiếu $D$ lên $Oxy$, thì
$$\iint_SR\,dx\,dy=\pm\iint_DR\big(x,y,z(x,y)\big)\,dx\,dy,$$
lấy dấu $+$ nếu phía đã chọn là phía **trên** (pháp tuyến hợp với $Oz$ góc nhọn), dấu $-$ nếu là phía **dưới**. Hai thành phần còn lại tính tương tự bằng cách chiếu xuống $Oyz$ và $Ozx$.
:::

:::example Thông lượng qua bán cầu
Tính $\displaystyle\iint_Sz\,dx\,dy$, với $S$ là phía trên của nửa mặt cầu $z=\sqrt{R^2-x^2-y^2}$.

**Lời giải.** Phía trên nên lấy dấu $+$. Chiếu xuống hình tròn $r\leq R$:
$$I=\iint_D\sqrt{R^2-x^2-y^2}\,dx\,dy=\int_0^{2\pi}d\varphi\int_0^R\sqrt{R^2-r^2}\,r\,dr=\frac{2\pi R^3}3.$$
Kết quả đúng bằng thể tích nửa khối cầu, vì $\iint_Dz\,dx\,dy$ chính là thể tích dưới mặt.
:::

## Công thức Gauss–Ostrogradsky

:::theorem Công thức Gauss–Ostrogradsky
Cho vật thể $V$ có biên là mặt kín $S$, lấy **phía ngoài**. Nếu $P$, $Q$, $R$ và các đạo hàm riêng cấp một liên tục trên $V$ thì
$$\iint_SP\,dy\,dz+Q\,dz\,dx+R\,dx\,dy=\iiint_V\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\right)dx\,dy\,dz.$$
:::

Đại lượng $\operatorname{div}\vec F=P'_x+Q'_y+R'_z$ là **độ phân kì**, đo cường độ "nguồn" tại mỗi điểm. Công thức nói rằng tổng lượng chảy ra qua biên bằng tổng các nguồn bên trong.

:::example Hai thông lượng qua mặt cầu
Tính thông lượng ra ngoài mặt cầu $x^2+y^2+z^2=R^2$ của: a) $\vec F=(x,y,z)$; b) $\vec F=\left(x^3,y^3,z^3\right)$.

**Lời giải.** a) $\operatorname{div}\vec F=3$, nên thông lượng bằng $3\cdot\frac43\pi R^3=4\pi R^3$.

b) $\operatorname{div}\vec F=3\left(x^2+y^2+z^2\right)$. Trong toạ độ cầu:
$$\iiint_V3\rho^2\,dV=3\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_0^R\rho^4\,d\rho=3\cdot4\pi\cdot\frac{R^5}5=\frac{12\pi R^5}5.$$
:::

## Công thức Stokes

:::theorem Công thức Stokes
Cho mặt $S$ có biên là đường cong kín $C$, hướng của $C$ và phía của $S$ phù hợp theo quy tắc bàn tay phải (đi dọc $C$ theo hướng ấy, đầu hướng theo pháp tuyến, thì $S$ nằm bên trái). Khi đó
$$\oint_CP\,dx+Q\,dy+R\,dz=\iint_S\operatorname{rot}\vec F\cdot\vec n\,dS,$$
với $\operatorname{rot}\vec F=\left(R'_y-Q'_z;\ P'_z-R'_x;\ Q'_x-P'_y\right)$.
:::

Khi $S$ nằm trong mặt phẳng $Oxy$, công thức Stokes trở thành công thức Green. Lợi ích thường gặp nhất: ta được **chọn bất kì mặt nào** có biên là $C$, nên hãy chọn mặt đơn giản nhất, thường là một mảnh phẳng.

:::example Đường tròn lớn nằm nghiêng
Tính $\displaystyle\oint_Cy\,dx+z\,dy+x\,dz$, với $C$ là giao của mặt cầu $x^2+y^2+z^2=R^2$ với mặt phẳng $x+y+z=0$, đi ngược chiều kim đồng hồ khi nhìn từ phía dương của trục $Oz$.

**Lời giải.** $\operatorname{rot}\vec F=(0-1;\ 0-1;\ 0-1)=(-1;-1;-1)$. Chọn $S$ là hình tròn lớn trong mặt phẳng $x+y+z=0$, bán kính $R$, với pháp tuyến $\vec n=\frac1{\sqrt3}(1;1;1)$ phù hợp hướng của $C$. Khi đó $\operatorname{rot}\vec F\cdot\vec n=-\sqrt3$, và
$$I=-\sqrt3\cdot\pi R^2=-\sqrt3\pi R^2.$$
Tham số hoá trực tiếp đường tròn nghiêng này sẽ rất vất vả.
:::

## Các dạng bài thường gặp trong đề thi

Câu cuối của đề Giải tích 2 rất hay là một câu Gauss–Ostrogradsky, đôi khi là Stokes. Trước khi dùng công thức, bạn hãy kiểm tra mặt đã kín chưa và phía đã đúng chưa.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Diện tích, tích phân mặt loại một | $\iint f\,dS$, "diện tích mặt" | $dS=\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy$, chiếu xuống $Oxy$ |
| Thông lượng qua một mặt hở | $\iint R\,dx\,dy$, "phía trên", "phía dưới" | chiếu, lấy dấu theo phía |
| Mặt kín, phía ngoài | mặt cầu, biên hình trụ, biên hình hộp | Gauss–Ostrogradsky, tính $\operatorname{div}$ |
| Mặt "gần kín" | parabolit, nửa mặt cầu, nón | thêm nắp để khép kín, dùng Gauss, trừ phần nắp |
| Đường cong trong không gian | giao của hai mặt, $\oint P\,dx+Q\,dy+R\,dz$ | Stokes với mặt phẳng chứa đường cong |

:::example Biên hình trụ (đề thi)
Tính $\displaystyle\iint_Sx\,dy\,dz+y\,dz\,dx+z\,dx\,dy$, với $S$ là phía ngoài của biên vật thể $x^2+y^2\leq1$, $0\leq z\leq2$.

**Lời giải.** $S$ là mặt kín gồm mặt xung quanh và hai đáy. $\operatorname{div}\vec F=3$, nên theo Gauss–Ostrogradsky, $I=3\cdot V=3\cdot2\pi=6\pi$.

Tính trực tiếp phải xử lí ba mặt riêng biệt, mỗi mặt với ba thành phần.
:::

:::example Thêm nắp để dùng Gauss (đề thi)
Tính thông lượng của $\vec F=(x,y,z)$ qua mặt parabolit $S:z=x^2+y^2$, $0\leq z\leq1$, theo phía ngoài (pháp tuyến hướng xuống dưới).

**Lời giải.** $S$ chưa kín. Thêm nắp $S_1$: hình tròn $z=1$, $r\leq1$, phía trên. Mặt $S\cup S_1$ kín, phía ngoài, bao vật thể $V$ có thể tích $\int_0^{2\pi}d\varphi\int_0^1\left(1-r^2\right)r\,dr=\frac\pi2$. Theo Gauss:
$$\Phi_S+\Phi_{S_1}=3\cdot\frac\pi2=\frac{3\pi}2.$$
Trên nắp $S_1$: $\iint_{S_1}z\,dx\,dy=1\cdot\pi=\pi$, hai thành phần còn lại bằng $0$ vì nắp nằm ngang. Vậy $\Phi_S=\frac{3\pi}2-\pi=\frac\pi2$.
:::

## Thuật ngữ

:::terms
- tích phân mặt loại một | surface integral of a scalar function
- tích phân mặt loại hai | surface integral of a vector field, flux integral
- phần tử diện tích | surface area element
- phía của mặt | side of a surface, orientation
- thông lượng | flux
- độ phân kì | divergence
- vectơ xoáy | curl
- công thức Gauss–Ostrogradsky | divergence theorem
- công thức Stokes | Stokes' theorem
:::

## Tóm tắt

- Loại một: $\iint_Sf\,dS=\iint_Df\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy$; không phụ thuộc phía.
- Loại hai: $\iint_SR\,dx\,dy=\pm\iint_DR\,dx\,dy$, dấu $+$ cho phía trên; đổi phía thì đổi dấu.
- Gauss–Ostrogradsky: thông lượng ra ngoài mặt kín bằng $\iiint_V\operatorname{div}\vec F\,dV$.
- Stokes: $\oint_C\vec F\cdot d\vec r=\iint_S\operatorname{rot}\vec F\cdot\vec n\,dS$, hướng theo quy tắc bàn tay phải.
- Mặt chưa kín: thêm nắp, dùng Gauss, rồi trừ thông lượng qua nắp.

## Luyện tập

Với mỗi bài tích phân loại hai, bạn hãy ghi rõ phía của mặt (trên, dưới, trong, ngoài) ngay ở dòng đầu. Phần lớn lỗi ở chương này là lỗi dấu do chọn nhầm phía.

:::exercise
Tính diện tích phần mặt phẳng $z=2x+2y$ nằm trong hình trụ $x^2+y^2\leq1$.

::hint
**Kiến thức:** $dS=\sqrt{1+z'^2_x+z'^2_y}\,dx\,dy$.

**Gợi ý các bước:**
1. $\sqrt{1+4+4}=3$.
2. Nhân với diện tích hình chiếu.

::solution
$S=3\cdot\pi=3\pi$.

**Đáp số.** $3\pi$.
:::

:::exercise
Tính $\displaystyle\iint_S\left(x^2+y^2\right)dS$ với $S$ là mặt cầu $x^2+y^2+z^2=R^2$.

::hint
**Kiến thức:** dùng đối xứng: $\iint x^2=\iint y^2=\iint z^2$.

**Gợi ý các bước:**
1. $\iint_S\left(x^2+y^2+z^2\right)dS=R^2\cdot4\pi R^2$.
2. Lấy $\frac23$ của kết quả.

::solution
$I=\frac23\cdot4\pi R^4=\frac{8\pi R^4}3$.

**Đáp số.** $\frac{8\pi R^4}3$.
:::

:::exercise
Tính $\displaystyle\iint_Sz\,dS$ với $S$ là phần mặt nón $z=\sqrt{x^2+y^2}$, $0\leq z\leq1$.

::hint
**Kiến thức:** với mặt nón này, $dS=\sqrt2\,dx\,dy$.

**Gợi ý các bước:**
1. $z=r$, hình chiếu $r\leq1$.
2. $\sqrt2\int_0^{2\pi}d\varphi\int_0^1r\cdot r\,dr$.

::solution
$I=\sqrt2\cdot2\pi\cdot\frac13=\frac{2\sqrt2\pi}3$.

**Đáp số.** $\frac{2\sqrt2\pi}3$.
:::

:::exercise
Tính $\displaystyle\iint_Sz\,dx\,dy$, với $S$ là phía trên của phần mặt phẳng $x+y+z=1$ trong góc phần tám thứ nhất.

::hint
**Kiến thức:** phía trên lấy dấu $+$, $z=1-x-y$.

**Gợi ý các bước:**
1. Hình chiếu: tam giác $x,y\geq0$, $x+y\leq1$.
2. $\iint_D(1-x-y)\,dx\,dy$.

::solution
$I=\frac16$, đúng bằng thể tích tứ diện dưới mặt phẳng.

**Đáp số.** $\frac16$.
:::

:::exercise
Dùng công thức Gauss–Ostrogradsky tính thông lượng ra ngoài của $\vec F=\left(x^2,y^2,z^2\right)$ qua biên hình lập phương $[0;1]^3$.

::hint
**Kiến thức:** $\operatorname{div}\vec F=2x+2y+2z$.

**Gợi ý các bước:**
1. $\iiint2x=1$ trên hình lập phương đơn vị.
2. Cộng ba số hạng.

::solution
$\Phi=1+1+1=3$.

**Đáp số.** $3$.
:::

:::exercise
Tính $\displaystyle\iint_Sx\,dy\,dz+y\,dz\,dx+z\,dx\,dy$, với $S$ là phía ngoài mặt cầu $x^2+y^2+z^2=4$.

::hint
**Kiến thức:** $\operatorname{div}\vec F=3$.

**Gợi ý các bước:**
1. Thể tích khối cầu bán kính $2$ là $\frac{32\pi}3$.
2. Nhân với $3$.

::solution
$I=3\cdot\frac{32\pi}3=32\pi$.

**Đáp số.** $32\pi$.
:::

:::exercise
Dùng công thức Stokes tính $\displaystyle\oint_C-y\,dx+x\,dy+z\,dz$, với $C$ là đường tròn $x^2+y^2=1$, $z=2$, đi ngược chiều kim đồng hồ khi nhìn từ trên xuống.

::hint
**Kiến thức:** $\operatorname{rot}\vec F=(0;0;2)$.

**Gợi ý các bước:**
1. Chọn $S$ là hình tròn $z=2$, $r\leq1$, pháp tuyến $(0;0;1)$.
2. $\iint_S2\,dS$.

::solution
$I=2\cdot\pi=2\pi$. Kiểm tra trực tiếp: $z\,dz=0$ trên $C$, phần còn lại giống ví dụ đường tròn ở bài trước, cũng ra $2\pi$.

**Đáp số.** $2\pi$.
:::

:::exercise
Tính $\displaystyle\oint_C(y-z)\,dx+(z-x)\,dy+(x-y)\,dz$, với $C$ là đường tròn $x^2+y^2=1$, $z=0$, đi ngược chiều kim đồng hồ khi nhìn từ trên xuống, bằng công thức Stokes, rồi kiểm tra bằng tham số hoá.

::hint
**Kiến thức:** $\operatorname{rot}\vec F=(-2;-2;-2)$.

**Gợi ý các bước:**
1. Mặt $S$: hình tròn đơn vị trên $Oxy$, $\vec n=(0;0;1)$.
2. Tham số hoá: $x=\cos t$, $y=\sin t$, $z=0$.

::solution
Stokes: $\iint_S(-2)\,dS=-2\pi$. Tham số hoá: hàm dưới dấu tích phân là $\sin t(-\sin t)+(-\cos t)\cos t=-1$, tích phân trên $[0;2\pi]$ cho $-2\pi$.

**Đáp số.** $-2\pi$.
:::

:::exercise Vận dụng
Nước chảy trong một ống tròn bán kính $1$ dm theo hướng trục $Oz$, với vận tốc tại khoảng cách $r$ đến trục là $v=2\left(1-r^2\right)$ (dm/s): nhanh nhất ở tâm, đứng yên sát thành ống. Tính lưu lượng nước qua một mặt cắt ngang của ống, theo lít mỗi giây.

::hint
**Kiến thức:** lưu lượng là thông lượng của trường vận tốc qua mặt cắt: $\iint v\,dS$.

**Gợi ý các bước:**
1. Mặt cắt là hình tròn $r\leq1$, pháp tuyến $(0;0;1)$.
2. $\int_0^{2\pi}d\varphi\int_0^12\left(1-r^2\right)r\,dr$.

::solution
$\Phi=2\pi\cdot2\cdot\frac14=\pi\approx3{,}14$ dm³/s, tức khoảng $3{,}14$ lít mỗi giây.

Vận tốc trung bình là $\frac{\pi}{\pi}=1$ dm/s, đúng bằng một nửa vận tốc lớn nhất ở tâm. Đây là kết quả quen thuộc của dòng chảy tầng trong ống.

**Đáp số.** $\pi$ lít/s.
:::

:::exercise Thử thách
Cho trường $\vec E=\dfrac{\vec r}{\lvert\vec r\rvert^3}$ với $\vec r=(x,y,z)$, giống điện trường của một điện tích điểm tại gốc. Tính thông lượng ra ngoài của $\vec E$ qua mặt cầu $x^2+y^2+z^2=R^2$. Giải thích vì sao thông lượng qua **mọi** mặt kín bao quanh gốc đều bằng giá trị ấy.

::hint
**Kiến thức:** trên mặt cầu, $\vec E\cdot\vec n=\frac1{R^2}$; ngoài gốc toạ độ, $\operatorname{div}\vec E=0$.

**Gợi ý các bước:**
1. Thông lượng qua mặt cầu bằng $\frac1{R^2}\cdot4\pi R^2$.
2. Áp dụng Gauss cho miền nằm giữa mặt kín bất kì và một mặt cầu nhỏ.

::solution
Trên mặt cầu, $\vec n=\frac{\vec r}R$ nên $\vec E\cdot\vec n=\frac{R^2}{R^3\cdot R}=\frac1{R^2}$, thông lượng là $4\pi$, không phụ thuộc $R$.

Với mặt kín $S$ bất kì bao gốc, xét miền nằm giữa $S$ và một mặt cầu nhỏ. Trên miền đó $\operatorname{div}\vec E=0$, nên theo Gauss, thông lượng qua $S$ bằng thông lượng qua mặt cầu nhỏ, tức $4\pi$. Đây chính là nội dung toán học của định luật Gauss trong tĩnh điện học.

**Đáp số.** $4\pi$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với mặt $z=f(x,y)$, phần tử diện tích $dS$ bằng
A. $dx\,dy$.
B. $\left(1+f'_x+f'_y\right)dx\,dy$.
C. $\sqrt{f'^2_x+f'^2_y}\,dx\,dy$.
D. $\sqrt{1+f'^2_x+f'^2_y}\,dx\,dy$.
::key D
Mảnh nghiêng có diện tích lớn hơn hình chiếu của nó theo thừa số này.

::mc TH
Công thức Gauss–Ostrogradsky đổi thông lượng qua mặt kín (phía ngoài) thành
A. tích phân đường của $\vec F$ trên biên.
B. tích phân bội ba của $\operatorname{div}\vec F$.
C. tích phân mặt của $\operatorname{rot}\vec F$.
D. tích phân kép của $Q'_x-P'_y$.
::key B
Tổng lượng chảy ra bằng tổng các nguồn bên trong.

::mc TH
Diện tích mặt cầu bán kính $2$ là
A. $16\pi$.
B. $8\pi$.
C. $4\pi$.
D. $\frac{32\pi}3$.
::key A
$4\pi R^2=16\pi$.

::mc VD
Thông lượng ra ngoài của $\vec F=(x,y,z)$ qua mặt cầu đơn vị bằng
A. $\frac43\pi$.
B. $3\pi$.
C. $4\pi$.
D. $0$.
::key C
$\operatorname{div}\vec F=3$, nhân với thể tích $\frac43\pi$.

::tf NB TH TH VD
Cho $\vec F=(x,y,z)$ và $V$ là hình lập phương $[0;1]^3$. Xét tính đúng sai của các mệnh đề sau:
a) $\operatorname{div}\vec F=3$.
b) Thông lượng ra ngoài của $\vec F$ qua biên của $V$ bằng $1$.
c) Thông lượng của $\vec F$ qua mặt $z=1$ của hình lập phương, phía trên, bằng $1$.
d) Thông lượng của $\vec F$ qua mặt $z=0$, phía ngoài, bằng $0$.
::key Đ S Đ Đ
a) Đúng. b) Sai: bằng $3\cdot1=3$. c) Đúng: $\iint z\,dx\,dy=1$ trên mặt $z=1$. d) Đúng: $z=0$ trên mặt này.

::sa TH
Tính diện tích phần mặt phẳng $x+y+z=1$ nằm trong góc phần tám thứ nhất (làm tròn đến hàng phần trăm).
::key 0,87
$\sqrt3\cdot\frac12\approx0{,}87$.

::sa VD
Gọi $\Phi$ là thông lượng ra ngoài của $\vec F=(x,y,z)$ qua biên vật thể $x^2+y^2\leq1$, $0\leq z\leq2$. Tính $\frac\Phi\pi$.
::key 6
$\Phi=3\cdot2\pi=6\pi$.
:::
