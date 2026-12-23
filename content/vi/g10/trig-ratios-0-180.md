---
title: Giá trị lượng giác của một góc từ 0° đến 180°
description: Định nghĩa sin, côsin, tang, côtang của góc từ 0° đến 180° trên nửa đường tròn đơn vị; góc bù nhau, bảng giá trị đặc biệt, hệ thức cơ bản, máy tính.
minutes: 25
---

:::goals
- Định nghĩa được $\sin\alpha$, $\cos\alpha$, $\tan\alpha$, $\cot\alpha$ với $0^\circ\leq\alpha\leq180^\circ$ nhờ một điểm trên nửa đường tròn đơn vị.
- Dùng được quan hệ giữa hai góc bù nhau và bảng giá trị lượng giác của các góc đặc biệt.
- Dùng $\sin^2\alpha+\cos^2\alpha=1$ và các hệ thức liên quan để tính các giá trị còn lại khi biết một giá trị, chọn đúng dấu.
- Tính giá trị lượng giác và tìm góc bằng máy tính cầm tay.
:::

:::guess
Bạn đã biết $\sin 30^\circ=\dfrac12$. Còn $\sin 150^\circ$ thì sao: âm, bằng $0$, hay dương?
::reveal
Dương, và bằng đúng $\dfrac12$, như $\sin 30^\circ$. Trên nửa đường tròn đơn vị, góc $150^\circ$ và góc $30^\circ$ cho hai điểm đối xứng nhau qua trục tung, cùng một độ cao. Còn côsin của chúng thì trái dấu. Bài này giúp bạn "nhìn" thấy các giá trị lượng giác trên nửa đường tròn đó.
:::

Hãy hình dung một thanh chắn dài $1$ m quay quanh trục $O$ sát mặt đường. Khi thanh nghiêng $30^\circ$ so với mặt đường, đầu thanh cao $0{,}5$ m và nằm bên phải $O$ khoảng $0{,}87$ m. Nếu thanh quay tiếp đến $150^\circ$, đầu thanh sẽ cao bao nhiêu? Nó nằm bên nào của $O$ và cách trục bao xa theo phương ngang?

Với góc $30^\circ$, bạn có thể hạ một đường vuông góc từ đầu thanh xuống mặt đường để được một tam giác vuông. Nhưng góc $150^\circ$ lại là góc tù. Làm thế nào để dùng sin và côsin mà bạn đã học ở lớp 9 cho góc nhọn? Hãy quan sát đường đi của đầu thanh khi góc quay tăng từ $0^\circ$ đến $180^\circ$.

## Nửa đường tròn đơn vị

Đầu thanh vạch ra một nửa đường tròn. Ta vẽ nửa đường tròn ấy phía trên trục hoành, với tâm $O(0; 0)$ và bán kính $1$. Trên **nửa đường tròn đơn vị** này, mỗi điểm $(x; y)$ đều thoả mãn $x^2+y^2=1$ và $y\geq0$.

Chọn một góc $\alpha$ từ $0^\circ$ đến $180^\circ$. Hãy đặt thanh chắn dọc theo tia $Ox$ rồi quay thanh ngược chiều kim đồng hồ một góc $\alpha$. Tia xuất phát từ trục quay và đi qua đầu thanh cắt nửa đường tròn tại đúng một điểm $M(x_0; y_0)$.

:::graph Điểm $M$ ứng với góc $\alpha$
drag: trig
alt: Nửa đường tròn đơn vị tâm O. Điểm M trên nửa đường tròn được nối với O, góc alpha giữa trục hoành và OM được đánh dấu, và chân H của đường vuông góc hạ từ M xuống trục hoành.
x: -1.5..1.5
y: -0.3..1.3
plot: sqrt(1 - x^2)
segment: (-1, 0) (1, 0)
segment: (0, 0) (0.5, 0.866)
segment: (0.5, 0.866) (0.5, 0)
point: (0, 0) "O" below
point: (0.5, 0.866) "M" above-right
point: (0.5, 0) "H" below
label: (0.17, 0.08) "α"
:::

### Khám phá với góc nhọn

Ta đi từ cái đã biết. Khi $\alpha$ nhọn, tam giác $OHM$ vuông tại $H$ với cạnh huyền $OM=1$. Cạnh huyền bằng $1$ nên các tỉ số trở nên rất gọn:

$$\cos\alpha=\frac{OH}{OM}=OH=x_0,\qquad \sin\alpha=\frac{HM}{OM}=HM=y_0.$$

Chẳng hạn với $\alpha=30^\circ$: $M\left(\dfrac{\sqrt3}{2}; \dfrac12\right)\approx(0{,}87; 0{,}5)$, đúng là vị trí đầu thanh chắn ở đầu bài. Vậy với góc nhọn, **hoành độ của $M$ là côsin, tung độ là sin**. Phát hiện nhỏ này là chìa khoá: hoành độ và tung độ thì góc nào cũng có, kể cả góc tù. Nên ta lấy chính điều này làm định nghĩa cho **mọi** góc $\alpha$ thuộc $[0^\circ; 180^\circ]$. Với góc nhọn, định nghĩa mới cho kết quả y hệt như cũ, nên bạn không phải bỏ đi điều gì đã học.

:::definition Giá trị lượng giác của góc từ 0° đến 180°
Cho $M(x_0; y_0)$ là điểm của nửa đường tròn đơn vị sao cho $\widehat{xOM}=\alpha$. Khi đó

$$\sin\alpha=y_0,\qquad \cos\alpha=x_0,$$

$$\tan\alpha=\frac{y_0}{x_0}\ (x_0\neq0),\qquad \cot\alpha=\frac{x_0}{y_0}\ (y_0\neq0).$$
:::

### Khi nào tan và cot không xác định?

Tang và côtang là phép chia, mà phép chia thì sợ nhất mẫu bằng $0$. Ta xem khi nào chuyện đó xảy ra.

- $x_0=0$ đúng khi $M=(0; 1)$, tức là $\alpha=90^\circ$. Vậy $\tan90^\circ$ không xác định.
- $y_0=0$ đúng khi $M=(1; 0)$ hoặc $M=(-1; 0)$, tức là $\alpha=0^\circ$ hoặc $\alpha=180^\circ$. Vậy $\cot0^\circ$ và $\cot180^\circ$ không xác định.

### Dấu của các giá trị lượng giác

Dấu của các giá trị đọc thẳng được trên hình, không cần học thuộc. Vì $M$ luôn nằm trên nửa đường tròn phía trên nên $\sin\alpha\geq0$ với mọi $\alpha$. Dấu của $\cos\alpha=x_0$ phụ thuộc vào việc $M$ nằm bên phải hay bên trái trục tung:

| góc | $\sin\alpha$ | $\cos\alpha$ | $\tan\alpha$ | $\cot\alpha$ |
|---|---|---|---|---|
| nhọn ($0^\circ<\alpha<90^\circ$) | $+$ | $+$ | $+$ | $+$ |
| tù ($90^\circ<\alpha<180^\circ$) | $+$ | $-$ | $-$ | $-$ |

## Hai góc bù nhau

Bây giờ quay lại thanh chắn. Để ý rằng $150^\circ$ và $30^\circ$ cộng lại đúng bằng $180^\circ$: hai góc bù nhau. Thanh nghiêng $30^\circ$ về bên phải và thanh nghiêng $30^\circ$ về bên trái (tức là $150^\circ$) giống như hai hình soi gương. Tổng quát, hai điểm $M$ (góc $\alpha$) và $M'$ (góc $180^\circ-\alpha$) đối xứng với nhau qua trục tung.

:::graph Hai góc bù nhau cho hai điểm đối xứng qua trục tung
alt: Nửa đường tròn đơn vị với hai điểm M ứng với góc 60 độ và M' ứng với góc 120 độ, cùng độ cao và đối xứng nhau qua trục tung.
x: -1.5..1.5
y: -0.3..1.3
plot: sqrt(1 - x^2)
segment: (-1, 0) (1, 0)
segment: (0, 0) (0.5, 0.866)
segment: (0, 0) (-0.5, 0.866)
point: (0, 0) "O" below
point: (0.5, 0.866) "M" above-right
point: (-0.5, 0.866) "M'" above-left
label: (0.3, 0.12) "α"
label: (-0.45, 0.12) "180°−α"
:::

Soi gương qua trục tung thì độ cao giữ nguyên, chỉ có trái phải đổi chỗ: hai điểm có cùng tung độ và hoành độ đối nhau. Viết thành công thức, ta có quy tắc cho mọi $\alpha$.

:::theorem Hai góc bù nhau
Với $0^\circ\leq\alpha\leq180^\circ$:

$$\sin(180^\circ-\alpha)=\sin\alpha,\qquad \cos(180^\circ-\alpha)=-\cos\alpha,$$

$$\tan(180^\circ-\alpha)=-\tan\alpha,\qquad \cot(180^\circ-\alpha)=-\cot\alpha$$

(khi các giá trị đó xác định).
:::

Vậy ở góc $150^\circ$, đầu thanh chắn vẫn cao $0{,}5$ m nhưng nằm **bên trái** $O$ khoảng $0{,}87$ m, vì $\cos150^\circ=-\cos30^\circ\approx-0{,}87$. Với góc nhọn, bạn còn biết quy tắc hai góc phụ nhau: $\sin(90^\circ-\alpha)=\cos\alpha$ và $\cos(90^\circ-\alpha)=\sin\alpha$.

Quy tắc góc bù mạnh đến mức có khi không cần biết giá trị cụ thể nào mà vẫn tính được. Ví dụ sau cho thấy điều đó.

:::example Rút gọn nhờ góc bù nhau
Tính $A=\sin100^\circ-\sin80^\circ+\cos100^\circ+\cos80^\circ$.

**Lời giải.** Vì $100^\circ=180^\circ-80^\circ$ nên ta đưa mọi số hạng về góc $80^\circ$:

$$\sin100^\circ=\sin80^\circ,\qquad \cos100^\circ=-\cos80^\circ.$$

$$A=\sin80^\circ-\sin80^\circ-\cos80^\circ+\cos80^\circ=0.$$

Vậy $A=0$.
:::

## Bảng giá trị lượng giác của các góc đặc biệt

Đặt $M$ ở các góc $30^\circ$, $45^\circ$, $60^\circ$ (và các điểm đối xứng ở $150^\circ$, $135^\circ$, $120^\circ$) ta được bảng dưới đây. Đừng lo nếu thấy bảng nhiều số: bạn chỉ cần nhớ nửa đầu, mà nửa đầu chính là những giá trị đã học ở lớp 9. Nửa sau tự suy ra từ quy tắc góc bù nhau.

:::graph Các điểm của nửa đường tròn ở những góc đặc biệt
alt: Nửa đường tròn đơn vị với các điểm được đánh dấu ở các góc 30, 45, 60, 90, 120, 135 và 150 độ.
x: -1.4..1.4
y: -0.3..1.3
plot: sqrt(1 - x^2)
segment: (-1, 0) (1, 0)
point: (0.866, 0.5) "30°" right
point: (0.707, 0.707) "45°" above-right
point: (0.5, 0.866) "60°" above
point: (-0.5, 0.866) "120°" above
point: (-0.707, 0.707) "135°" above-left
point: (-0.866, 0.5) "150°" left
point: (0, 1) "90°" above
:::

| $\alpha$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ |
|---|---|---|---|---|---|---|---|---|---|
| $\sin\alpha$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ |
| $\cos\alpha$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ | $-\frac12$ | $-\frac{\sqrt2}{2}$ | $-\frac{\sqrt3}{2}$ | $-1$ |
| $\tan\alpha$ | $0$ | $\frac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | không xác định | $-\sqrt3$ | $-1$ | $-\frac{\sqrt3}{3}$ | $0$ |
| $\cot\alpha$ | không xác định | $\sqrt3$ | $1$ | $\frac{\sqrt3}{3}$ | $0$ | $-\frac{\sqrt3}{3}$ | $-1$ | $-\sqrt3$ | không xác định |

Ta thử dùng bảng và quy tắc góc bù để tìm cả bốn giá trị của một góc tù. Bạn sẽ thấy chỉ cần nhớ góc $45^\circ$ là đủ.

:::example Các giá trị tại 135°
Tìm $\sin135^\circ$, $\cos135^\circ$, $\tan135^\circ$, $\cot135^\circ$.

**Lời giải.** Vì $135^\circ=180^\circ-45^\circ$ nên ta dùng quy tắc góc bù với $\alpha=45^\circ$; sin giữ nguyên, ba giá trị còn lại đổi dấu:

$$\sin135^\circ=\sin45^\circ=\frac{\sqrt2}{2},\qquad \cos135^\circ=-\cos45^\circ=-\frac{\sqrt2}{2},$$

$$\tan135^\circ=-\tan45^\circ=-1,\qquad \cot135^\circ=-\cot45^\circ=-1.$$

Vậy $\sin135^\circ=\dfrac{\sqrt2}{2}$, $\cos135^\circ=-\dfrac{\sqrt2}{2}$, $\tan135^\circ=\cot135^\circ=-1$.
:::

## Các hệ thức cơ bản

**Vì sao $\sin^2\alpha+\cos^2\alpha=1$?** Lí do nằm ngay trong hình. Điểm $M(x_0; y_0)$ nằm trên đường tròn tâm $O$ bán kính $1$, nên $x_0^2+y_0^2=OM^2=1$, tức là $\cos^2\alpha+\sin^2\alpha=1$. Chia hai vế cho $\cos^2\alpha$ hoặc $\sin^2\alpha$ ta được thêm hai hệ thức nữa.

:::theorem Các hệ thức cơ bản
$$\sin^2\alpha+\cos^2\alpha=1$$

$$1+\tan^2\alpha=\frac{1}{\cos^2\alpha}\quad(\alpha\neq90^\circ),\qquad 1+\cot^2\alpha=\frac{1}{\sin^2\alpha}\quad(\alpha\neq0^\circ,180^\circ)$$

$$\tan\alpha=\frac{\sin\alpha}{\cos\alpha},\qquad \cot\alpha=\frac{\cos\alpha}{\sin\alpha},\qquad \tan\alpha\cdot\cot\alpha=1$$

(hệ thức cuối khi $\alpha\neq0^\circ,90^\circ,180^\circ$).
:::

Các hệ thức này giúp ta biết một giá trị là suy ra các giá trị còn lại. Cách làm: dùng hệ thức tìm bình phương của giá trị cần tính, rồi **chọn dấu** theo góc nhọn hay góc tù. Chỗ chọn dấu là chỗ nhiều bạn hay vấp nhất, vì khai căn xong ta dễ quên rằng có hai khả năng: từ $\cos^2\alpha=\dfrac{16}{25}$ có hai khả năng $\cos\alpha=\dfrac45$ hoặc $\cos\alpha=-\dfrac45$.

:::example Biết sin, góc tù
Cho $\sin\alpha=\dfrac35$ và $90^\circ<\alpha<180^\circ$. Tính $\cos\alpha$, $\tan\alpha$, $\cot\alpha$.

**Lời giải.** Ta dùng $\sin^2\alpha+\cos^2\alpha=1$ để tìm $\cos^2\alpha$:

$$\cos^2\alpha=1-\frac{9}{25}=\frac{16}{25}.$$

Góc $\alpha$ tù nên $\cos\alpha<0$, ta lấy giá trị âm:

$$\cos\alpha=-\frac45,\qquad \tan\alpha=\frac{3/5}{-4/5}=-\frac34,\qquad \cot\alpha=\frac{1}{\tan\alpha}=-\frac43.$$

Vậy $\cos\alpha=-\dfrac45$, $\tan\alpha=-\dfrac34$, $\cot\alpha=-\dfrac43$.
:::

Có khi đề không nói góc nhọn hay tù. Đừng vội, nếu đề cho tang thì chính dấu của tang đã tiết lộ điều đó.

:::example Biết tang
Cho $\tan\alpha=-2$. Tính $\cos\alpha$, $\sin\alpha$, $\cot\alpha$.

**Lời giải.** Vì $\tan\alpha<0$ nên $\alpha$ là góc tù, do đó $\cos\alpha<0$. Dùng $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$:

$$\frac{1}{\cos^2\alpha}=1+4=5\Rightarrow \cos^2\alpha=\frac15\Rightarrow \cos\alpha=-\frac{1}{\sqrt5}=-\frac{\sqrt5}{5}.$$

Sin bằng tang nhân côsin:

$$\sin\alpha=\tan\alpha\cdot\cos\alpha=(-2)\left(-\frac{\sqrt5}{5}\right)=\frac{2\sqrt5}{5},\qquad \cot\alpha=-\frac12.$$

Vậy $\cos\alpha=-\dfrac{\sqrt5}{5}$, $\sin\alpha=\dfrac{2\sqrt5}{5}$, $\cot\alpha=-\dfrac12$.

**Kiểm tra.** $\sin^2\alpha+\cos^2\alpha=\dfrac45+\dfrac15=1$, và $\sin\alpha>0$ đúng như mọi góc trong $[0^\circ; 180^\circ]$.
:::

:::warning Những lỗi thường gặp
Khi phân vân, bạn cứ vẽ nhanh nửa đường tròn và chấm điểm $M$: hình sẽ cho biết dấu đúng.
- **Sai:** $\cos120^\circ=\dfrac12$. **Vì sao sai:** $120^\circ$ là góc tù, điểm $M$ nằm bên trái trục tung nên hoành độ âm. **Đúng:** $\cos120^\circ=-\cos60^\circ=-\dfrac12$.
- **Sai:** từ $\cos^2\alpha=\dfrac{16}{25}$ viết ngay $\cos\alpha=\dfrac45$. **Vì sao sai:** $\sqrt{\cos^2\alpha}=|\cos\alpha|$, còn hai khả năng về dấu. **Đúng:** xét góc nhọn hay tù rồi mới chọn dấu.
- **Sai:** viết $\tan90^\circ=\infty$ hoặc $\cot0^\circ=0$. **Vì sao sai:** mẫu số $x_0$ (hoặc $y_0$) bằng $0$, phép chia không thực hiện được. **Đúng:** các giá trị này không xác định.
:::

## Dùng máy tính cầm tay

Với những góc không đặc biệt như $37^\circ$, ta nhờ máy tính. Phím bấm khác nhau đôi chút giữa các loại máy, nhưng ý tưởng thì giống nhau.

- Trước hết đặt máy ở chế độ **độ** (màn hình hiện D hoặc DEG). Ở chế độ radian, kết quả sẽ sai.
- Với $\sin$, $\cos$, $\tan$: bấm phím hàm, nhập góc rồi bấm dấu bằng.
- Máy không có phím $\cot$: dùng $\cot\alpha=\dfrac{1}{\tan\alpha}$.
- Để tìm góc khi biết giá trị, bấm SHIFT (hoặc 2nd) rồi phím hàm ($\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$).

Máy tính rất tiện, nhưng nó không nghĩ thay ta. Ví dụ cuối cho thấy một cái bẫy: biết sin thì có thể có **hai** góc, còn máy chỉ báo một.

:::example Làm việc với máy tính
a) Tìm $\sin37^\circ$ (làm tròn đến $4$ chữ số thập phân).

b) Tìm $\alpha\in[0^\circ; 180^\circ]$ sao cho $\cos\alpha=-0{,}3$.

c) Tìm mọi $\alpha\in[0^\circ; 180^\circ]$ sao cho $\sin\alpha=0{,}8$.

**Lời giải.** a) Bấm $\sin 37$:
$$\sin37^\circ\approx0{,}6018.$$

b) Bấm $\cos^{-1}(-0{,}3)$, được $\alpha\approx107{,}46^\circ$. Mỗi giá trị côsin ứng với đúng một điểm $M$ trên nửa đường tròn, nên đây là góc duy nhất.

c) Bấm $\sin^{-1}(0{,}8)$, được góc nhọn $53{,}13^\circ$. Góc bù có cùng sin, nên còn một góc nữa:
$$180^\circ-53{,}13^\circ=126{,}87^\circ.$$

Vậy $\alpha\approx53{,}13^\circ$ hoặc $\alpha\approx126{,}87^\circ$.
:::

Công thức $\sin(180^\circ-\alpha)=\sin\alpha$ hiện ra ngay trên một chiếc cổng bóng bay.

:::example Hai quả bóng bay treo cao bằng nhau
Cổng bóng bay trong ngày hội trường là nửa đường tròn tâm $O$ bán kính $3$ m, hai chân cổng chạm đất. Lấy tia $Ox$ nằm ngang hướng sang phải. Quả bóng đỏ được gắn tại điểm $M$ có $\widehat{xOM}=40^\circ$, quả bóng vàng tại điểm $N$ có $\widehat{xON}=140^\circ$.

a) Hai quả bóng cách mặt đất bao nhiêu mét (làm tròn đến hàng phần trăm)?

b) Hai quả bóng cách nhau bao nhiêu mét (làm tròn đến hàng phần mười)?

**Lời giải.** a) Trên nửa đường tròn bán kính $3$, điểm ứng với góc $\alpha$ có tung độ bằng $3\sin\alpha$.

Độ cao của bóng đỏ là $3\sin40^\circ\approx1{,}93$ (m).

Vì $140^\circ=180^\circ-40^\circ$ nên $\sin140^\circ=\sin40^\circ$. Độ cao của bóng vàng cũng là $3\sin140^\circ\approx1{,}93$ (m).

Vậy hai quả bóng cùng cách mặt đất khoảng $1{,}93$ m.

b) Hoành độ của $M$ là $3\cos40^\circ$. Hoành độ của $N$ là $3\cos140^\circ=-3\cos40^\circ$.

Hai điểm có cùng tung độ nên $MN=3\cos40^\circ-(-3\cos40^\circ)=6\cos40^\circ\approx4{,}6$ (m).

Vậy hai quả bóng cách nhau khoảng $4{,}6$ m.
:::

## Thuật ngữ

:::terms
- nửa đường tròn đơn vị | unit semicircle
- sin (sin của một góc) | sine
- côsin | cosine
- tang | tangent
- côtang | cotangent
- hai góc bù nhau | supplementary angles
- góc tù | obtuse angle
- góc nhọn | acute angle
- đẳng thức (hằng đẳng thức) | identity
- không xác định | undefined
:::

## Tóm tắt

- $M(x_0; y_0)$ trên nửa đường tròn đơn vị, $\widehat{xOM}=\alpha$: $\sin\alpha=y_0$, $\cos\alpha=x_0$, $\tan\alpha=\dfrac{y_0}{x_0}$, $\cot\alpha=\dfrac{x_0}{y_0}$.
- $\tan90^\circ$, $\cot0^\circ$, $\cot180^\circ$ không xác định. Luôn có $\sin\alpha\geq0$; góc tù có $\cos$, $\tan$, $\cot$ âm.
- Góc bù: $\sin(180^\circ-\alpha)=\sin\alpha$; $\cos$, $\tan$, $\cot$ đổi dấu.
- $\sin^2\alpha+\cos^2\alpha=1$, $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$, $1+\cot^2\alpha=\dfrac1{\sin^2\alpha}$. Khai căn xong phải chọn dấu.
- Máy tính: chế độ độ; $\sin^{-1}$ chỉ cho góc nhọn, nhớ thêm góc bù.

Khi thanh chắn quay đến $150^\circ$, đầu thanh vẫn cao $0{,}5$ m. Theo phương ngang, đầu thanh nằm bên trái $O$ khoảng $0{,}87$ m vì $\cos150^\circ<0$. Hãy nhìn lại điểm $M$ trên nửa đường tròn đơn vị. Hoành độ cho bạn biết côsin của góc quay, còn tung độ cho biết sin.

## Luyện tập

**Gợi ý cho bài đầu.** Bạn thử tìm góc nhọn bù với góc đã cho. Hai điểm tương ứng trên nửa đường tròn có cùng toạ độ nào?

:::exercise
Dùng quy tắc góc bù nhau để tìm $\sin150^\circ$, $\cos150^\circ$, $\tan150^\circ$, $\cot150^\circ$.

::hint
**Kiến thức:** $\sin(180^\circ-\alpha)=\sin\alpha$; côsin, tang, côtang đổi dấu.

**Gợi ý các bước:**
1. Viết $150^\circ=180^\circ-30^\circ$.
2. Lấy các giá trị của $30^\circ$ trong bảng và đổi dấu đúng chỗ.

::solution
Hai góc $\alpha$ và $180^\circ-\alpha$ là hai góc bù nhau. Theo quy tắc góc bù nhau, ta có
$$\sin(180^\circ-\alpha)=\sin\alpha,\quad\cos(180^\circ-\alpha)=-\cos\alpha,$$
$$\tan(180^\circ-\alpha)=-\tan\alpha,\quad\cot(180^\circ-\alpha)=-\cot\alpha.$$

Ta có $150^\circ=180^\circ-30^\circ$ nên áp dụng quy tắc trên với $\alpha=30^\circ$. Các giá trị lượng giác của góc $30^\circ$ là $\sin30^\circ=\dfrac12$, $\cos30^\circ=\dfrac{\sqrt3}{2}$, $\tan30^\circ=\dfrac{\sqrt3}{3}$, $\cot30^\circ=\sqrt3$.

Do đó
$$\begin{aligned}\sin150^\circ&=\sin30^\circ=\frac12,\\\cos150^\circ&=-\cos30^\circ=-\frac{\sqrt3}{2},\\\tan150^\circ&=-\tan30^\circ=-\frac{\sqrt3}{3},\\\cot150^\circ&=-\cot30^\circ=-\sqrt3.\end{aligned}$$

Vậy $\sin150^\circ=\dfrac12$, $\cos150^\circ=-\dfrac{\sqrt3}{2}$, $\tan150^\circ=-\dfrac{\sqrt3}{3}$, $\cot150^\circ=-\sqrt3$.

**Đáp số.** $\dfrac12$; $-\dfrac{\sqrt3}{2}$; $-\dfrac{\sqrt3}{3}$; $-\sqrt3$.
:::

:::exercise
Giá trị nào trong các giá trị sau không xác định: $\tan90^\circ$, $\cot0^\circ$, $\tan180^\circ$, $\cot180^\circ$, $\cot90^\circ$? Tính các giá trị xác định.

::hint
**Kiến thức:** $\tan\alpha=\dfrac{y_0}{x_0}$ cần $x_0\neq0$; $\cot\alpha=\dfrac{x_0}{y_0}$ cần $y_0\neq0$.

**Gợi ý các bước:**
1. Viết toạ độ $M$ ở $0^\circ$, $90^\circ$, $180^\circ$.
2. Xem mẫu số có bằng $0$ không.

::solution
Trên nửa đường tròn đơn vị tâm $O$, với góc $\alpha\in[0^\circ; 180^\circ]$ ta lấy điểm $M(x_0; y_0)$ sao cho $\widehat{xOM}=\alpha$. Khi đó
$$\sin\alpha=y_0,\quad\cos\alpha=x_0,\quad\tan\alpha=\frac{y_0}{x_0}\ (x_0\ne0),\quad\cot\alpha=\frac{x_0}{y_0}\ (y_0\ne0).$$

Ứng với các góc $0^\circ$, $90^\circ$, $180^\circ$, điểm $M$ lần lượt là $M(1; 0)$, $M(0; 1)$, $M(-1; 0)$.

- $\tan90^\circ$: điểm $M(0; 1)$ có $x_0=0$, mẫu số bằng $0$ nên $\tan90^\circ$ không xác định.
- $\cot0^\circ$: điểm $M(1; 0)$ có $y_0=0$, mẫu số bằng $0$ nên $\cot0^\circ$ không xác định.
- $\cot180^\circ$: điểm $M(-1; 0)$ có $y_0=0$, mẫu số bằng $0$ nên $\cot180^\circ$ không xác định.

Hai giá trị còn lại có mẫu số khác $0$ nên xác định:
$$\tan180^\circ=\frac{0}{-1}=0,\qquad\cot90^\circ=\frac01=0.$$

Vậy $\tan90^\circ$, $\cot0^\circ$, $\cot180^\circ$ không xác định; $\tan180^\circ=0$ và $\cot90^\circ=0$.

**Đáp số.** Không xác định: $\tan90^\circ$, $\cot0^\circ$, $\cot180^\circ$; $\tan180^\circ=0$, $\cot90^\circ=0$.
:::

:::exercise
Cho $\cos\alpha=-\dfrac35$ với $0^\circ\leq\alpha\leq180^\circ$. Tính $\sin\alpha$, $\tan\alpha$, $\cot\alpha$.

::hint
**Kiến thức:** $\sin^2\alpha+\cos^2\alpha=1$ và $\sin\alpha\geq0$ với mọi $\alpha\in[0^\circ; 180^\circ]$.

**Gợi ý các bước:**
1. Tính $\sin^2\alpha$.
2. Chọn dấu của $\sin\alpha$.
3. Tính $\tan$ và $\cot$.

::solution
Vì $0^\circ\le\alpha\le180^\circ$ nên $\sin\alpha\ge0$. Áp dụng hệ thức $\sin^2\alpha+\cos^2\alpha=1$ với $\cos\alpha=-\dfrac35$, ta có
$$\sin^2\alpha=1-\cos^2\alpha=1-\left(-\frac35\right)^2=1-\frac{9}{25}=\frac{16}{25}.$$

Vì $\sin\alpha\ge0$ nên $\sin\alpha=\dfrac45$.

Do $\cos\alpha=-\dfrac35\ne0$ nên $\tan\alpha$ xác định, và
$$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{4/5}{-3/5}=-\frac43.$$

Do $\sin\alpha=\dfrac45\ne0$ nên $\cot\alpha$ xác định, và
$$\cot\alpha=\frac{\cos\alpha}{\sin\alpha}=\frac{-3/5}{4/5}=-\frac34.$$

Vậy $\sin\alpha=\dfrac45$, $\tan\alpha=-\dfrac43$, $\cot\alpha=-\dfrac34$.

**Đáp số.** $\sin\alpha=\dfrac45$, $\tan\alpha=-\dfrac43$, $\cot\alpha=-\dfrac34$.
:::

:::exercise
Tính $B=\cos20^\circ+\cos160^\circ+\sin35^\circ-\sin145^\circ$.

::hint
**Kiến thức:** quy tắc hai góc bù nhau.

**Gợi ý các bước:**
1. Nhận ra $160^\circ=180^\circ-20^\circ$ và $145^\circ=180^\circ-35^\circ$.
2. Đưa mọi số hạng về góc $20^\circ$ và $35^\circ$.

::solution
Ta có $20^\circ+160^\circ=180^\circ$ và $35^\circ+145^\circ=180^\circ$, nên $20^\circ$ và $160^\circ$ là hai góc bù nhau, $35^\circ$ và $145^\circ$ cũng là hai góc bù nhau.

Theo quy tắc góc bù nhau, ta có
$$\cos160^\circ=\cos(180^\circ-20^\circ)=-\cos20^\circ,\qquad\sin145^\circ=\sin(180^\circ-35^\circ)=\sin35^\circ.$$

Thay vào biểu thức $B$, ta được
$$B=\cos20^\circ-\cos20^\circ+\sin35^\circ-\sin35^\circ=0.$$

Vậy $B=0$.

**Đáp số.** $B=0$.
:::

:::exercise
Cho góc $\alpha$ với $90^\circ<\alpha<180^\circ$ và $\sin\alpha=\dfrac{12}{13}$. Mỗi khẳng định sau đúng hay sai?

a) $\cos\alpha=\dfrac{5}{13}$.

b) $\tan\alpha=-\dfrac{12}{5}$.

c) $\cos(180^\circ-\alpha)=-\dfrac{5}{13}$.

d) $\sin\alpha\cos\alpha=-\dfrac{60}{169}$.

::hint
**Kiến thức:** $\sin^2\alpha+\cos^2\alpha=1$; góc tù có côsin âm; $\cos(180^\circ-\alpha)=-\cos\alpha$.

**Gợi ý các bước:**
1. Tính $\cos^2\alpha$ rồi chọn dấu.
2. Tính $\tan\alpha$ và $\sin\alpha\cos\alpha$.
3. Dùng quy tắc góc bù cho c).

::solution
Vì $90^\circ<\alpha<180^\circ$ nên $\alpha$ là góc tù và $\cos\alpha<0$. Từ $\sin^2\alpha+\cos^2\alpha=1$ ta có
$$\cos^2\alpha=1-\sin^2\alpha=1-\frac{144}{169}=\frac{25}{169}.$$

Vì $\cos\alpha<0$ nên $\cos\alpha=-\dfrac{5}{13}$.

a) **Sai.** Ta có $\cos\alpha=-\dfrac{5}{13}$, không phải $\dfrac{5}{13}$.

b) **Đúng.** Ta có
$$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{12/13}{-5/13}=-\frac{12}{5}.$$

c) **Sai.** Theo quy tắc góc bù nhau, $\cos(180^\circ-\alpha)=-\cos\alpha=-\left(-\dfrac{5}{13}\right)=\dfrac{5}{13}$, khác $-\dfrac{5}{13}$.

d) **Đúng.** Ta có
$$\sin\alpha\cos\alpha=\frac{12}{13}\cdot\left(-\frac{5}{13}\right)=-\frac{60}{169}.$$

Vậy các mệnh đề b), d) đúng; các mệnh đề a), c) sai.

**Đáp số.** a) Sai; b) Đúng; c) Sai; d) Đúng.
:::

:::exercise
Cánh tay của một cần cẩu dài $20$ m, gắn vào thân cần cẩu tại điểm $O$ cao $3$ m so với mặt đất. Cánh tay tạo với tia nằm ngang $Ox$ một góc $115^\circ$. Đầu cánh tay cao bao nhiêu mét so với mặt đất (làm tròn đến hàng phần mười)?

::hint
**Kiến thức:** nếu $OM=R$ và $\widehat{xOM}=\alpha$ thì $M$ cao hơn $O$ một đoạn $R\sin\alpha$.

**Gợi ý các bước:**
1. Phóng to nửa đường tròn đơn vị lên $20$ lần: tung độ của đầu cánh tay so với $O$ là $20\sin115^\circ$.
2. Cộng thêm độ cao $3$ m của $O$.
3. Dùng máy tính ở chế độ độ.

::solution
Chọn hệ trục toạ độ $Oxy$ với $Ox$ nằm ngang, $Oy$ thẳng đứng hướng lên trên. Gọi $T$ là đầu cánh tay, khi đó $OT=20$ m và tia $OT$ tạo với tia $Ox$ góc $115^\circ$.

Độ cao của $T$ so với điểm $O$ chính là tung độ của $T$, bằng $OT\cdot\sin115^\circ=20\sin115^\circ$ (m).

Gọi $h$ (m) là độ cao của đầu cánh tay so với mặt đất. Vì $O$ cao $3$ m so với mặt đất nên
$$h=3+20\sin115^\circ.$$

Dùng máy tính, $\sin115^\circ\approx0{,}9063$, suy ra
$$h\approx3+20\cdot0{,}9063=3+18{,}126=21{,}126\approx21{,}1\ \text{(m)}.$$

Vậy đầu cánh tay cao khoảng $21{,}1$ m so với mặt đất.

**Đáp số.** $21{,}1$.
:::

:::exercise
Trong tam giác $ABC$, chứng minh $\sin(B+C)=\sin A$ và $\cos(B+C)=-\cos A$. Áp dụng: tính $\sin(B+C)$ và $\cos(B+C)$ khi $A=120^\circ$.

::hint
**Kiến thức:** tổng ba góc của tam giác bằng $180^\circ$; quy tắc góc bù.

**Gợi ý các bước:**
1. Viết $B+C=180^\circ-A$.
2. Áp dụng quy tắc góc bù.
3. Thay $A=120^\circ$ và dùng bảng.

::solution
Trong tam giác $ABC$ ta có $\widehat{A}+\widehat{B}+\widehat{C}=180^\circ$, suy ra $B+C=180^\circ-A$. Như vậy hai góc $B+C$ và $A$ bù nhau.

Theo quy tắc góc bù nhau, ta có
$$\sin(B+C)=\sin(180^\circ-A)=\sin A,\qquad\cos(B+C)=\cos(180^\circ-A)=-\cos A.$$

Đó là điều phải chứng minh.

Áp dụng với $A=120^\circ$, ta có $\sin120^\circ=\dfrac{\sqrt3}{2}$ và $\cos120^\circ=-\dfrac12$. Do đó
$$\sin(B+C)=\sin120^\circ=\frac{\sqrt3}{2},\qquad\cos(B+C)=-\cos120^\circ=-\left(-\frac12\right)=\frac12.$$

Kiểm tra: khi $A=120^\circ$ thì $B+C=60^\circ$, mà $\sin60^\circ=\dfrac{\sqrt3}{2}$ và $\cos60^\circ=\dfrac12$, khớp với kết quả trên.

Vậy $\sin(B+C)=\sin A$, $\cos(B+C)=-\cos A$; và khi $A=120^\circ$ thì $\sin(B+C)=\dfrac{\sqrt3}{2}$, $\cos(B+C)=\dfrac12$.

**Đáp số.** $\sin(B+C)=\dfrac{\sqrt3}{2}$, $\cos(B+C)=\dfrac12$ (đúng với $B+C=60^\circ$).
:::

:::exercise
Dùng máy tính, tìm mọi góc $\alpha\in[0^\circ; 180^\circ]$ (làm tròn đến hàng phần trăm của độ) sao cho: a) $\sin\alpha=0{,}6$; b) $\cos\alpha=-0{,}6$.

::hint
**Kiến thức:** $\sin^{-1}$ chỉ cho góc nhọn, góc bù có cùng sin; mỗi giá trị côsin chỉ ứng với một góc.

**Gợi ý các bước:**
1. Bấm $\sin^{-1}(0{,}6)$ rồi lấy thêm góc bù.
2. Bấm $\cos^{-1}(-0{,}6)$.

::solution
a) Máy tính cho $\sin^{-1}(0{,}6)\approx36{,}87^\circ$, đó là một góc nhọn thoả mãn $\sin\alpha=0{,}6$.

Vì $\sin(180^\circ-\alpha)=\sin\alpha$ nên góc bù với nó là $180^\circ-36{,}87^\circ=143{,}13^\circ$ cũng thuộc $[0^\circ; 180^\circ]$ và có sin bằng $0{,}6$.

Trên đoạn $[0^\circ; 180^\circ]$, mỗi giá trị $\sin\alpha=0{,}6$ chỉ ứng với hai góc này. Vậy $\alpha\approx36{,}87^\circ$ hoặc $\alpha\approx143{,}13^\circ$.

b) Trên đoạn $[0^\circ; 180^\circ]$, hàm số $\cos\alpha$ giảm dần từ $1$ xuống $-1$, nên mỗi giá trị của $\cos\alpha$ chỉ ứng với đúng một góc.

Máy tính cho $\cos^{-1}(-0{,}6)\approx126{,}87^\circ$. Vậy $\alpha\approx126{,}87^\circ$ là góc duy nhất thoả mãn $\cos\alpha=-0{,}6$.

**Đáp số.** a) $\alpha\approx36{,}87^\circ$ hoặc $\alpha\approx143{,}13^\circ$; b) $\alpha\approx126{,}87^\circ$.
:::

:::exercise Thử thách
Cho góc $\alpha\in[0^\circ; 180^\circ]$ thoả mãn $\sin\alpha+\cos\alpha=\dfrac12$. Tính $\sin\alpha$ và $\cos\alpha$.

::hint
**Kiến thức:** $(\sin\alpha\pm\cos\alpha)^2=1\pm2\sin\alpha\cos\alpha$.

**Gợi ý các bước:**
1. Bình phương để tìm $\sin\alpha\cos\alpha$.
2. Xét dấu để biết $\sin\alpha-\cos\alpha$ dương.
3. Tìm $\sin\alpha-\cos\alpha$, rồi giải hệ tổng và hiệu.

::solution
Bình phương hai vế của $\sin\alpha+\cos\alpha=\dfrac12$, ta được
$$\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha=\frac14.$$

Vì $\sin^2\alpha+\cos^2\alpha=1$ nên
$$1+2\sin\alpha\cos\alpha=\frac14\ \Rightarrow\ \sin\alpha\cos\alpha=-\frac38.$$

Vì $0^\circ\le\alpha\le180^\circ$ nên $\sin\alpha\ge0$. Tích $\sin\alpha\cos\alpha=-\dfrac38$ âm nên $\sin\alpha\ne0$ và $\cos\alpha\ne0$; do đó $\sin\alpha>0>\cos\alpha$, suy ra $\sin\alpha-\cos\alpha>0$.

Ta có
$$(\sin\alpha-\cos\alpha)^2=1-2\sin\alpha\cos\alpha=1+\frac34=\frac74.$$

Vì $\sin\alpha-\cos\alpha>0$ nên $\sin\alpha-\cos\alpha=\dfrac{\sqrt7}{2}$.

Ta có hệ
$$\begin{cases}\sin\alpha+\cos\alpha=\dfrac12\\\sin\alpha-\cos\alpha=\dfrac{\sqrt7}{2}.\end{cases}$$

Cộng hai phương trình: $2\sin\alpha=\dfrac{1+\sqrt7}{2}$, suy ra $\sin\alpha=\dfrac{1+\sqrt7}{4}\approx0{,}911$.

Trừ hai phương trình: $2\cos\alpha=\dfrac{1-\sqrt7}{2}$, suy ra $\cos\alpha=\dfrac{1-\sqrt7}{4}\approx-0{,}411$.

Kiểm tra: $\sin\alpha\cos\alpha=\dfrac{(1+\sqrt7)(1-\sqrt7)}{16}=\dfrac{1-7}{16}=-\dfrac38$, khớp với kết quả ở trên.

Vậy $\sin\alpha=\dfrac{1+\sqrt7}{4}$ và $\cos\alpha=\dfrac{1-\sqrt7}{4}$.

**Đáp số.** $\sin\alpha=\dfrac{1+\sqrt7}{4}\approx0{,}911$, $\cos\alpha=\dfrac{1-\sqrt7}{4}\approx-0{,}411$.
:::

:::exercise
(Ôn lại [Mệnh đề](lesson:statements).) Xét hai mệnh đề

$P$: "$\forall\alpha\in[0^\circ; 180^\circ],\ \sin\alpha\geq0$";

$Q$: "$\exists\alpha\in[0^\circ; 180^\circ]$ sao cho $\tan\alpha=0$ và $\cot\alpha=0$".

Mỗi mệnh đề đúng hay sai? Phát biểu mệnh đề phủ định của $P$.

::hint
**Kiến thức:** $\sin\alpha$ là tung độ của một điểm trên nửa đường tròn phía trên; phủ định của "$\forall\alpha, R(\alpha)$" là "$\exists\alpha, \overline{R(\alpha)}$".

**Gợi ý các bước:**
1. Với $P$: nhớ lại $M$ nằm ở đâu.
2. Với $Q$: tìm các góc có $\tan\alpha=0$, rồi xem $\cot$ của chúng.

::solution
$P$ đúng vì $M$ nằm trên nửa đường tròn phía trên trục hoành nên $y_0\geq0$.

$\tan\alpha=0$ chỉ khi $y_0=0$, tức $\alpha=0^\circ$ hoặc $180^\circ$; khi đó $\cot\alpha$ không xác định. Vậy không có góc nào thoả mãn cả hai, $Q$ sai.

**Đáp số.** $P$ đúng, $Q$ sai. $\overline{P}$: "$\exists\alpha\in[0^\circ; 180^\circ],\ \sin\alpha<0$".
:::

## Kiểm tra mini

:::warmup
? $\cos 90^\circ$ bằng bao nhiêu?
= $\cos 90^\circ=0$.
? $\cos 120^\circ$ âm hay dương?
= Âm: $\cos 120^\circ=-\dfrac12$, vì góc tù có côsin âm.
? Điền vào chỗ trống: $\sin(180^\circ-\alpha)=\;?$
= $\sin(180^\circ-\alpha)=\sin\alpha$.
:::

:::quiz
::mc TH
Giá trị của $\cos150^\circ$ là
A. $\dfrac{\sqrt3}{2}$.
B. $-\dfrac{\sqrt3}{2}$.
C. $\dfrac12$.
D. $-\dfrac12$.
::key B
$\cos150^\circ=\cos(180^\circ-30^\circ)=-\cos30^\circ=-\dfrac{\sqrt3}{2}$. Phương án A quên đổi dấu; góc tù luôn có côsin âm.

::mc NB
Giá trị nào sau đây **không xác định**?
A. $\tan0^\circ$.
B. $\cot90^\circ$.
C. $\tan90^\circ$.
D. $\cos180^\circ$.
::key C
Tại $90^\circ$, điểm $M(0; 1)$ có hoành độ $x_0=0$ nên $\tan90^\circ=\dfrac{y_0}{x_0}$ không xác định. Các giá trị còn lại là $0$, $0$, $-1$.

::mc TH
Cho $\sin\alpha=\dfrac45$ với $90^\circ<\alpha<180^\circ$. Giá trị của $\cos\alpha$ là
A. $\dfrac35$.
B. $-\dfrac35$.
C. $\dfrac15$.
D. $-\dfrac15$.
::key B
$\cos^2\alpha=1-\dfrac{16}{25}=\dfrac{9}{25}$, góc tù nên lấy giá trị âm: $\cos\alpha=-\dfrac35$. Phương án C lấy $1-\sin\alpha$ thay vì $1-\sin^2\alpha$.

::mc VD
Giá trị của biểu thức $\sin120^\circ\cos30^\circ+\cos120^\circ\sin30^\circ$ là
A. $\dfrac12$.
B. $1$.
C. $0$.
D. $-\dfrac12$.
::key A
$\dfrac{\sqrt3}{2}\cdot\dfrac{\sqrt3}{2}+\left(-\dfrac12\right)\cdot\dfrac12=\dfrac34-\dfrac14=\dfrac12$. Lấy nhầm $\cos120^\circ=\dfrac12$ thì ra $1$ (phương án B).

::tf TH NB TH NB
Cho góc $\alpha$ với $90^\circ<\alpha<180^\circ$ và $\cos\alpha=-\dfrac{\sqrt5}{3}$.
a) $\sin\alpha=\dfrac23$.
b) $\sin(180^\circ-\alpha)=-\dfrac23$.
c) $\tan\alpha=-\dfrac{2\sqrt5}{5}$.
d) $\cos(180^\circ-\alpha)=\dfrac{\sqrt5}{3}$.
::key Đ S Đ Đ
a) Đúng: $\sin^2\alpha=1-\dfrac59=\dfrac49$ và $\sin\alpha\ge 0$. b) Sai: $\sin(180^\circ-\alpha)=\sin\alpha=\dfrac23$. c) Đúng: $\tan\alpha=\dfrac{2/3}{-\sqrt5/3}=-\dfrac{2}{\sqrt5}=-\dfrac{2\sqrt5}{5}$. d) Đúng: $\cos(180^\circ-\alpha)=-\cos\alpha$.

::sa VD
Tính $P=\sin^2 25^\circ+\sin^2 65^\circ+\cos100^\circ+\cos80^\circ$.
::key 1
$\sin65^\circ=\cos25^\circ$ (hai góc phụ nhau) nên $\sin^2 25^\circ+\sin^2 65^\circ=1$. Còn $\cos100^\circ=-\cos80^\circ$ (hai góc bù nhau) nên hai số hạng cuối có tổng $0$. Vậy $P=1$.

::sa VD
Trên mặt phẳng toạ độ, điểm $M$ nằm trên nửa đường tròn tâm $O$ bán kính $4$ (phía trên trục hoành) với $\widehat{xOM}=140^\circ$. Tìm hoành độ của $M$ (làm tròn đến hàng phần mười).
::key -3,1
Phóng to nửa đường tròn đơn vị lên $4$ lần: hoành độ của $M$ là $4\cos140^\circ\approx4\cdot(-0{,}766)\approx-3{,}06$, làm tròn được $-3{,}1$. Hoành độ âm vì góc tù đưa $M$ sang bên trái trục tung.

::sa TH
Cánh tay robot rót nước dài $0{,}8$ m, quay quanh khớp vai $O$ trong một mặt phẳng thẳng đứng. Khi cánh tay hợp với tia nằm ngang $Ox$ một góc $150^\circ$ (phía trên), bàn tay robot cao hơn khớp vai bao nhiêu mét?
::key 0,4
Độ cao so với khớp vai là $0{,}8\cdot\sin150^\circ=0{,}8\cdot\sin30^\circ=0{,}8\cdot0{,}5=0{,}4$ (m).
:::

:::quiz Tìm lỗi sai
::mc TH
Xét $\alpha=120^\circ$.
Bước 1. $\cos\alpha=1/2$.
Bước 2. $\sin\alpha=\sqrt3/2$.
Bước 3. $180^\circ-\alpha=60^\circ$.
Bước 4. $\tan\alpha=-\sqrt3$.
Lời giải trên sai từ bước nào?
A. Bước 1.
B. Bước 2.
C. Bước 3.
D. Bước 4.
::key A
Kiểm tra lại bằng nhận xét $\cos(180^\circ-x)=-\cos x$.

Bước 1 sai. Viết đúng là $\cos\alpha=-1/2$.
:::
