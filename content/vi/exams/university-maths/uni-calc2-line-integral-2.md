---
title: Tích phân đường loại hai và công thức Green
description: Tích phân đường theo toạ độ và công của lực, cách tính và sự phụ thuộc chiều, công thức Green, điều kiện tích phân không phụ thuộc đường đi và hàm thế.
minutes: 60
---

:::goals
- Hiểu tích phân đường loại hai là công của một trường lực dọc theo đường cong có hướng.
- Tính tích phân đường loại hai bằng tham số hoá, chú ý cận đi từ điểm đầu đến điểm cuối.
- Dùng công thức Green để đổi tích phân trên đường cong kín thành tích phân kép, và ngược lại.
- Nhận ra khi nào tích phân không phụ thuộc đường đi và tìm hàm thế.
:::

Kéo một vali trên sân bay có gió thổi ngang: công bạn tốn phụ thuộc vào việc bạn đi thuận gió, ngược gió hay cắt ngang. Nếu đi ngược lại cùng con đường ấy, công đổi dấu. **Tích phân đường loại hai** đo đúng đại lượng đó: công của một trường lực $\vec F=(P,Q)$ khi một vật đi dọc đường cong $C$ theo một hướng xác định.

Bài này là trung tâm của phần tích phân đường trong Giải tích 2. Bên cạnh kĩ thuật tính, bạn sẽ gặp hai ý tưởng đẹp và rất hay ra thi: công thức Green nối tích phân trên biên với tích phân kép bên trong, và trường thế, nơi công chỉ phụ thuộc điểm đầu và điểm cuối, giống như công của trọng lực chỉ phụ thuộc độ chênh cao.

:::note Bài này trong đề cương
Ứng với phần tích phân đường loại hai của chương 4 (tích phân đường) học phần Giải tích 2 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.02.
:::

## Định nghĩa và cách tính

Cho cung $C$ có hướng từ $A$ đến $B$ và hai hàm $P$, $Q$. Tích phân đường loại hai
$$\int_CP\,dx+Q\,dy$$
là công của lực $\vec F=(P,Q)$ khi đi dọc $C$ từ $A$ đến $B$.

:::theorem Cách tính
Nếu $C$ cho bởi $x=x(t)$, $y=y(t)$, với $t=t_A$ ứng với điểm đầu $A$ và $t=t_B$ ứng với điểm cuối $B$, thì
$$\int_CP\,dx+Q\,dy=\int_{t_A}^{t_B}\Big[P\big(x(t),y(t)\big)x'(t)+Q\big(x(t),y(t)\big)y'(t)\Big]dt.$$
Cận đi **từ điểm đầu đến điểm cuối**, nên cận dưới có thể lớn hơn cận trên. Đổi chiều đường đi thì tích phân **đổi dấu**.
:::

Đây là điểm khác cốt lõi so với tích phân đường loại một: ở đó $ds>0$ và chiều không quan trọng; ở đây $dx$, $dy$ mang dấu theo hướng đi.

:::example Cùng hai điểm, hai đường đi khác nhau
Tính $\displaystyle\int_C\left(x^2-y\right)dx+\left(x+y^2\right)dy$ từ $O(0;0)$ đến $A(1;1)$: a) theo đoạn thẳng $y=x$; b) theo parabol $y=x^2$.

**Lời giải.** a) $y=x$, $dy=dx$, $x$ đi từ $0$ đến $1$:
$$\int_0^1\Big[\left(x^2-x\right)+\left(x+x^2\right)\Big]dx=\int_0^12x^2\,dx=\frac23.$$
b) $y=x^2$, $dy=2x\,dx$:
$$\int_0^1\Big[\left(x^2-x^2\right)+\left(x+x^4\right)2x\Big]dx=\int_0^1\left(2x^2+2x^5\right)dx=\frac23+\frac13=1.$$
Hai đường đi cho hai kết quả khác nhau: trường lực này không phải trường thế. Lát nữa ta sẽ thấy dấu hiệu nhận ra điều đó ngay từ đầu.
:::

:::example Một vòng tròn
Tính $\displaystyle\oint_C-y\,dx+x\,dy$ với $C$ là đường tròn $x^2+y^2=1$ đi ngược chiều kim đồng hồ.

**Lời giải.** $x=\cos t$, $y=\sin t$, $t$ đi từ $0$ đến $2\pi$:
$$\int_0^{2\pi}\left(\sin^2t+\cos^2t\right)dt=2\pi.$$
Kết quả bằng hai lần diện tích hình tròn. Đó không phải trùng hợp, như công thức Green sẽ cho thấy.
:::

## Công thức Green

Đường cong kín $C$ bao miền $D$ được gọi là có **hướng dương** nếu khi đi theo hướng ấy, miền $D$ luôn nằm bên tay trái. Với đường tròn, đó là chiều ngược kim đồng hồ.

:::theorem Công thức Green
Cho miền $D$ bị chặn, biên $C$ gồm hữu hạn đường cong trơn, lấy theo hướng dương. Nếu $P$, $Q$ và các đạo hàm riêng cấp một liên tục trên $D$ và biên của nó, thì
$$\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy.$$
Đặc biệt, diện tích miền $D$ là $S=\dfrac12\displaystyle\oint_Cx\,dy-y\,dx$.
:::

Hai điều kiện thường bị bỏ quên: đường cong phải **kín** (nếu chưa kín, ta thêm một đoạn để khép kín rồi trừ đi), và $P$, $Q$ phải **liên tục trên toàn miền** (nếu có điểm kì dị bên trong, ví dụ gốc toạ độ, không được áp dụng trực tiếp).

:::example Green thay cho bốn tích phân
Tính $\displaystyle\oint_C\left(2xy-x^2\right)dx+\left(x+y^2\right)dy$, với $C$ là biên của miền giới hạn bởi $y=x^2$ và $x=y^2$, lấy theo hướng dương.

**Lời giải.** $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=1-2x$. Miền $D$ là $0\leq x\leq1$, $x^2\leq y\leq\sqrt x$. Do đó
$$I=\int_0^1(1-2x)\left(\sqrt x-x^2\right)dx=\left(\frac23-\frac13\right)-2\left(\frac25-\frac14\right)=\frac13-\frac3{10}=\frac1{30}.$$
Tính trực tiếp, bạn phải tham số hoá hai cung parabol và cộng hai tích phân dài hơn nhiều.
:::

:::graph Miền giữa hai parabol $y=x^2$ và $x=y^2$; theo hướng dương, miền luôn nằm bên trái người đi
alt: Hai parabol y = x bình phương và y = căn x cắt nhau tại gốc và tại (1; 1), phần giữa được tô màu
x: -0.2..1.3
y: -0.2..1.3
plot: x^2 ; 0..1.1
plot: sqrt(x) ; 0..1.2
fill: sqrt(x) ; x^2 ; 0..1
point: (1, 1) "(1; 1)"
:::

## Tích phân không phụ thuộc đường đi

:::theorem Bốn điều tương đương
Giả sử $P$, $Q$ có các đạo hàm riêng liên tục trên miền **đơn liên** $D$ (miền "không có lỗ"). Bốn điều sau tương đương:
1. $\dfrac{\partial P}{\partial y}=\dfrac{\partial Q}{\partial x}$ trên $D$.
2. $\oint_CP\,dx+Q\,dy=0$ với mọi đường cong kín $C$ trong $D$.
3. $\int_A^BP\,dx+Q\,dy$ chỉ phụ thuộc $A$ và $B$, không phụ thuộc đường đi.
4. Có hàm $u$ (hàm thế) với $du=P\,dx+Q\,dy$; khi đó $\int_{A}^{B}P\,dx+Q\,dy=u(B)-u(A)$.
:::

Điều kiện 1 là dấu hiệu dễ kiểm tra nhất. Ở ví dụ hai đường đi phía trên, $P_y=-1\neq1=Q_x$, nên ta đã biết trước hai kết quả sẽ khác nhau.

Để tìm hàm thế $u$, ta lấy nguyên hàm $P$ theo $x$ (coi $y$ là hằng số), được $u=\int P\,dx+g(y)$, rồi xác định $g(y)$ từ điều kiện $u'_y=Q$.

:::example Tìm hàm thế rồi tính
Tính $\displaystyle\int_{(0;0)}^{(1;2)}\left(3x^2y+2y\right)dx+\left(x^3+2x+1\right)dy$.

**Lời giải.** $P_y=3x^2+2=Q_x$ trên cả mặt phẳng, nên tích phân không phụ thuộc đường đi. Tìm $u$: $u=\int\left(3x^2y+2y\right)dx=x^3y+2xy+g(y)$. Từ $u'_y=x^3+2x+g'(y)=x^3+2x+1$ được $g'(y)=1$, $g(y)=y$. Vậy $u=x^3y+2xy+y$ và
$$I=u(1;2)-u(0;0)=2+4+2=8.$$
:::

:::example Điểm kì dị làm hỏng công thức Green
Tính $\displaystyle\oint_C\frac{-y\,dx+x\,dy}{x^2+y^2}$ với $C$ là đường tròn $x^2+y^2=R^2$ đi theo hướng dương.

**Lời giải.** Kiểm tra: $Q_x=P_y=\frac{y^2-x^2}{(x^2+y^2)^2}$, nên nếu áp dụng Green một cách máy móc, ta được $0$. Nhưng $P$, $Q$ không xác định tại gốc toạ độ, nằm trong hình tròn, nên Green không áp dụng được. Tính trực tiếp với $x=R\cos t$, $y=R\sin t$:
$$\oint_C=\int_0^{2\pi}\frac{R^2\sin^2t+R^2\cos^2t}{R^2}\,dt=2\pi.$$
Tích phân này đếm số vòng đường cong quấn quanh gốc toạ độ, nhân với $2\pi$. Đây là một bẫy kinh điển trong đề thi.
:::

## Tích phân đường loại hai trong không gian

Trong không gian, $\int_CP\,dx+Q\,dy+R\,dz$ được tính hoàn toàn tương tự với tham số hoá $x(t)$, $y(t)$, $z(t)$. Ví dụ, công của lực $\vec F=(-y,x,z)$ dọc một vòng xoắn $x=\cos t$, $y=\sin t$, $z=t$, $0\leq t\leq2\pi$ là
$$\int_0^{2\pi}\left(\sin^2t+\cos^2t+t\right)dt=2\pi+2\pi^2.$$

## Các dạng bài thường gặp trong đề thi

Gần như mọi đề Giải tích 2 đều có một câu Green hoặc một câu tích phân không phụ thuộc đường đi. Trước khi tính, bạn hãy luôn kiểm tra $P_y$ và $Q_x$: chỉ một dòng ấy đã định hướng cả lời giải.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tính trực tiếp | đường cong hở, $P_y\neq Q_x$ | tham số hoá, cận từ điểm đầu đến điểm cuối |
| Green | đường cong kín, $P$, $Q$ trơn bên trong | $\iint_D(Q_x-P_y)$; kiểm tra hướng dương |
| Khép kín đường cong | đường hở nhưng $Q_x-P_y$ đơn giản | thêm đoạn thẳng, dùng Green, trừ phần thêm |
| Không phụ thuộc đường đi | $P_y=Q_x$, cho hai điểm đầu cuối | tìm hàm thế $u$, lấy $u(B)-u(A)$ |
| Tìm tham số để là vi phân toàn phần | "tìm $a$, $b$ để biểu thức là vi phân toàn phần" | giải $P_y=Q_x$ |
| Điểm kì dị | $\frac{1}{x^2+y^2}$ và đường cong bao gốc | không dùng Green trực tiếp; tính trên đường tròn nhỏ |
| Diện tích | "dùng tích phân đường tính diện tích" | $S=\frac12\oint x\,dy-y\,dx$ |

:::example Green trên hình tròn (đề thi)
Tính $\displaystyle\oint_C(x+y)\,dx-(x-y)\,dy$, với $C$ là đường tròn $x^2+y^2=a^2$ đi ngược chiều kim đồng hồ.

**Lời giải.** $Q_x-P_y=-1-1=-2$. Theo công thức Green,
$$I=\iint_D(-2)\,dx\,dy=-2\pi a^2.$$
Bạn có thể tự kiểm tra bằng tham số hoá: hàm dưới dấu tích phân rút gọn thành $-a^2$, tích phân trên $[0;2\pi]$ cho đúng $-2\pi a^2$.
:::

:::example Tìm tham số để có vi phân toàn phần (đề thi)
Tìm $a$, $b$ để $\left(ax^2y+y\right)dx+\left(x^3+bx\right)dy$ là vi phân toàn phần của một hàm $u$. Tìm $u$ và tính tích phân của biểu thức từ $(0;0)$ đến $(1;2)$.

**Lời giải.** $P_y=ax^2+1$, $Q_x=3x^2+b$. Cần $ax^2+1=3x^2+b$ với mọi $x$, nên $a=3$, $b=1$. Khi đó $u=\int\left(3x^2y+y\right)dx=x^3y+xy+g(y)$, và $u'_y=x^3+x+g'(y)=x^3+x$ cho $g$ là hằng số. Vậy $u=x^3y+xy+C$ và tích phân bằng $u(1;2)-u(0;0)=4$.
:::

## Thuật ngữ

:::terms
- tích phân đường loại hai | line integral of a vector field
- đường cong có hướng | oriented curve
- hướng dương | positive orientation
- công của lực | work done by a force
- công thức Green | Green's theorem
- miền đơn liên | simply connected region
- vi phân toàn phần | exact differential
- hàm thế, trường thế | potential function, conservative field
- điểm kì dị | singular point
:::

## Tóm tắt

- $\int_CP\,dx+Q\,dy=\int_{t_A}^{t_B}\left(Px'+Qy'\right)dt$, cận từ điểm đầu đến điểm cuối; đổi chiều thì đổi dấu.
- Green: $\oint_{C^+}P\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dx\,dy$; diện tích $S=\frac12\oint x\,dy-y\,dx$.
- Trên miền đơn liên: $P_y=Q_x$ khi và chỉ khi tích phân không phụ thuộc đường đi, khi và chỉ khi có hàm thế $u$.
- $\int_A^BP\,dx+Q\,dy=u(B)-u(A)$.
- Có điểm kì dị bên trong đường cong: không dùng Green trực tiếp.

## Luyện tập

Với mỗi bài, dòng đầu tiên bạn nên viết là $P_y$ và $Q_x$. Nếu chúng bằng nhau, hãy nghĩ ngay đến hàm thế; nếu đường cong kín, hãy nghĩ ngay đến Green.

:::exercise
Tính $\displaystyle\int_Cy\,dx+x\,dy$ với $C$ là cung $y=x^2$ đi từ $(0;0)$ đến $(1;1)$, bằng cách tham số hoá.

::hint
**Kiến thức:** $y=x^2$, $dy=2x\,dx$, $x$ từ $0$ đến $1$.

**Gợi ý các bước:**
1. Thay vào: $x^2+x\cdot2x=3x^2$.
2. Tính $\int_0^13x^2\,dx$.

::solution
$I=1$. Để ý $y\,dx+x\,dy=d(xy)$, nên tích phân bằng $xy$ tại điểm cuối trừ điểm đầu: $1-0=1$, khớp với kết quả.

**Đáp số.** $1$.
:::

:::exercise
Chứng minh $\displaystyle\int_Cy^2\,dx+2xy\,dy$ không phụ thuộc đường đi và tính nó từ $(0;0)$ đến $(2;1)$.

::hint
**Kiến thức:** kiểm tra $P_y=Q_x$, tìm hàm thế.

**Gợi ý các bước:**
1. $P_y=2y=Q_x$.
2. $u=xy^2$.

::solution
$P_y=Q_x=2y$ trên cả mặt phẳng. Hàm thế $u=xy^2$, nên tích phân bằng $u(2;1)-u(0;0)=2$.

**Đáp số.** $2$.
:::

:::exercise
Tính $\displaystyle\int_Cx\,dy-y\,dx$ với $C$ là nửa trên đường tròn đơn vị, đi từ $(1;0)$ đến $(-1;0)$. Nếu đi theo chiều ngược lại thì kết quả là bao nhiêu?

::hint
**Kiến thức:** $x=\cos t$, $y=\sin t$, $t$ từ $0$ đến $\pi$.

**Gợi ý các bước:**
1. $x\,dy-y\,dx=\left(\cos^2t+\sin^2t\right)dt$.
2. Đổi chiều thì đổi dấu.

::solution
$I=\int_0^\pi dt=\pi$. Đi theo chiều ngược lại, từ $(-1;0)$ đến $(1;0)$ trên cùng nửa đường tròn, kết quả là $-\pi$.

**Đáp số.** $\pi$; chiều ngược lại là $-\pi$.
:::

:::exercise
Dùng công thức Green tính $\displaystyle\oint_C-y^2\,dx+x^2\,dy$, với $C$ là biên tam giác $O(0;0)$, $A(1;0)$, $B(0;1)$ lấy theo hướng dương.

::hint
**Kiến thức:** $Q_x-P_y=2x+2y$.

**Gợi ý các bước:**
1. $\iint_D(2x+2y)$ với $D$: $0\leq x\leq1$, $0\leq y\leq1-x$.
2. Dùng đối xứng: $\iint_Dx=\iint_Dy=\frac16$.

::solution
$I=2\cdot\frac16+2\cdot\frac16=\frac23$.

**Đáp số.** $\frac23$.
:::

:::exercise
Dùng công thức Green tính diện tích elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}\leq1$.

::hint
**Kiến thức:** $S=\frac12\oint x\,dy-y\,dx$; $x=a\cos t$, $y=b\sin t$.

**Gợi ý các bước:**
1. $x\,dy-y\,dx=ab\left(\cos^2t+\sin^2t\right)dt$.
2. Tích phân trên $[0;2\pi]$, nhân $\frac12$.

::solution
$S=\frac12\int_0^{2\pi}ab\,dt=\pi ab$.

**Đáp số.** $\pi ab$.
:::

:::exercise
Tìm hàm $u$ có $du=\left(ye^{xy}+2x\right)dx+\left(xe^{xy}-2y\right)dy$, rồi tính tích phân của biểu thức này từ $(0;0)$ đến $(1;1)$.

::hint
**Kiến thức:** $u=\int P\,dx+g(y)$.

**Gợi ý các bước:**
1. $\int\left(ye^{xy}+2x\right)dx=e^{xy}+x^2$.
2. So $u'_y$ với $Q$ để tìm $g(y)$.

::solution
$u=e^{xy}+x^2+g(y)$, $u'_y=xe^{xy}+g'(y)=xe^{xy}-2y$, nên $g(y)=-y^2$. Vậy $u=e^{xy}+x^2-y^2$ và tích phân bằng $u(1;1)-u(0;0)=e-1$.

**Đáp số.** $u=e^{xy}+x^2-y^2+C$; tích phân bằng $e-1$.
:::

:::exercise
Tính $\displaystyle\int_Cy\,dx+z\,dy+x\,dz$ với $C$ là đoạn thẳng từ $O(0;0;0)$ đến $A(1;1;1)$.

::hint
**Kiến thức:** $x=y=z=t$, $t$ từ $0$ đến $1$.

**Gợi ý các bước:**
1. $dx=dy=dz=dt$.
2. $\int_0^13t\,dt$.

::solution
$I=\frac32$.

**Đáp số.** $\frac32$.
:::

:::exercise
Tính $\displaystyle\int_C\left(x^2-y\right)dx+\left(x+y^2\right)dy$ từ $O(0;0)$ đến $A(1;1)$ theo đường gấp khúc $O\to(1;0)\to A$.

::hint
**Kiến thức:** tách thành hai đoạn thẳng.

**Gợi ý các bước:**
1. Trên đoạn ngang: $y=0$, $dy=0$, tích phân $\int_0^1x^2\,dx$.
2. Trên đoạn đứng: $x=1$, $dx=0$, tích phân $\int_0^1\left(1+y^2\right)dy$.

::solution
$I=\frac13+\frac43=\frac53$. So với ví dụ trong bài ($\frac23$ theo đường thẳng, $1$ theo parabol), mỗi đường đi cho một kết quả khác, đúng như dự đoán vì $P_y\neq Q_x$.

**Đáp số.** $\frac53$.
:::

:::exercise Vận dụng
Một dòng nước xoáy tác dụng lên một vật lực $\vec F=(-y;x)$ (newton, với $x$, $y$ tính bằng mét). Tính công của lực khi vật đi một vòng ngược chiều kim đồng hồ trên đường tròn bán kính $2$ m quanh tâm xoáy. Nếu vật đi trên một đường kín bất kì bao quanh tâm, có diện tích bên trong là $S$, thì công bằng bao nhiêu?

::hint
**Kiến thức:** công $W=\oint-y\,dx+x\,dy$; theo Green bằng $2S$.

**Gợi ý các bước:**
1. $Q_x-P_y=2$.
2. Diện tích hình tròn bán kính $2$ là $4\pi$.

::solution
$W=2\cdot4\pi=8\pi\approx25{,}13$ J. Với đường kín bất kì có diện tích $S$, theo hướng dương, công bằng $2S$.

Trường lực này không phải trường thế: đi một vòng kín vẫn sinh công, chính vì thế dòng xoáy có thể làm quay một bánh xe nước.

**Đáp số.** $8\pi$ J; tổng quát $2S$.
:::

:::exercise Thử thách
Tính $\displaystyle\oint_C\frac{-y\,dx+x\,dy}{x^2+y^2}$ với $C$ là elip $\dfrac{x^2}4+y^2=1$ đi theo hướng dương.

::hint
**Kiến thức:** gốc toạ độ là điểm kì dị nằm trong elip. Áp dụng Green cho miền nằm giữa elip và một đường tròn nhỏ $x^2+y^2=\varepsilon^2$.

**Gợi ý các bước:**
1. Trên miền giữa hai đường, $Q_x-P_y=0$.
2. Biên của miền gồm elip (hướng dương) và đường tròn nhỏ (chiều kim đồng hồ).

::solution
Theo Green, tích phân trên elip trừ tích phân trên đường tròn nhỏ (cả hai ngược chiều kim đồng hồ) bằng $\iint0=0$. Vậy tích phân trên elip bằng tích phân trên đường tròn nhỏ, tức $2\pi$ như ví dụ trong bài.

Kết quả không phụ thuộc hình dạng đường cong, miễn là nó quấn một vòng quanh gốc theo hướng dương.

**Đáp số.** $2\pi$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Khi đổi chiều đường đi, tích phân $\int_CP\,dx+Q\,dy$
A. không đổi.
B. bằng $0$.
C. đổi dấu.
D. tăng gấp đôi.
::key C
$dx$, $dy$ đổi dấu theo hướng đi.

::mc TH
Công thức Green có dạng
A. $\displaystyle\oint_CP\,dx+Q\,dy=\iint_D\left(Q_x-P_y\right)dx\,dy$.
B. $\displaystyle\oint_CP\,dx+Q\,dy=\iint_D\left(P_x+Q_y\right)dx\,dy$.
C. $\displaystyle\oint_CP\,dx+Q\,dy=\iint_D\left(P_y-Q_x\right)dx\,dy$.
D. $\displaystyle\oint_CP\,dx+Q\,dy=\iint_D\left(P_x-Q_y\right)dx\,dy$.
::key A
Với $C$ lấy theo hướng dương.

::mc TH
Điều kiện để $\int P\,dx+Q\,dy$ không phụ thuộc đường đi trên miền đơn liên là
A. $P_x=Q_y$.
B. $P=Q$.
C. $P_x+Q_y=0$.
D. $P_y=Q_x$.
::key D
Đây là điều kiện dễ kiểm tra nhất trong bốn điều tương đương.

::mc VD
$\displaystyle\oint_Cx\,dy$ với $C$ là đường tròn bán kính $2$ đi theo hướng dương bằng
A. $2\pi$.
B. $4\pi$.
C. $8\pi$.
D. $0$.
::key B
Theo Green, $Q_x-P_y=1$, tích phân bằng diện tích $4\pi$.

::tf NB TH TH VD
Cho $P=2xy$, $Q=x^2$. Xét tính đúng sai của các mệnh đề sau:
a) $P_y=Q_x$.
b) Hàm $u=x^2y^2$ thoả mãn $du=P\,dx+Q\,dy$.
c) $\displaystyle\int_{(0;0)}^{(2;3)}P\,dx+Q\,dy=12$.
d) $\displaystyle\oint_CP\,dx+Q\,dy=0$ với mọi đường cong kín $C$.
::key Đ S Đ Đ
a) Đúng: cùng bằng $2x$. b) Sai: hàm thế là $u=x^2y$. c) Đúng: $u(2;3)=12$. d) Đúng: trường thế trên cả mặt phẳng.

::sa TH
Tính $\displaystyle\oint_Cx\,dy-y\,dx$ với $C$ là đường tròn $x^2+y^2=1$ theo hướng dương (làm tròn đến hàng phần trăm).
::key 6,28
Bằng hai lần diện tích, $2\pi\approx6{,}28$.

::sa VD
Tính $\displaystyle\int_{(0;0)}^{(1;2)}\left(3x^2y+2y\right)dx+\left(x^3+2x+1\right)dy$.
::key 8
Hàm thế $u=x^3y+2xy+y$, $u(1;2)=8$.
:::
