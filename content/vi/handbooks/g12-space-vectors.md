---
title: "Vectơ và hệ trục toạ độ trong không gian"
slug: vecto-va-he-truc-toa-do-trong-khong-gian-lop-12
grade: 12
chapter: vectors-space
description: "Toán lớp 12 • Vectơ và hệ trục toạ độ trong không gian. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Một người kéo xe trượt bằng lực $\vec{F}=(10;5;-2)$ N. Xe dịch chuyển theo vectơ $\vec{d}=(3;4;0)$ m. Làm thế nào để tính góc giữa hướng kéo và hướng xe đi?

Tích vô hướng của hai vectơ sẽ cho bạn góc ấy chỉ sau vài phép tính. Cẩm nang này đi từ vectơ trong không gian đến hệ trục toạ độ Oxyz và các phép toán vectơ theo toạ độ.

## Kiến thức cần nhớ

:::definition Vectơ trong không gian
- **Vectơ** trong không gian là một đoạn thẳng có hướng. Vectơ $\overrightarrow{AB}$ có điểm đầu $A$, điểm cuối $B$, và **độ dài** $|\overrightarrow{AB}|=AB$.
- Hai vectơ **cùng phương** nếu giá của chúng song song hoặc trùng nhau; khi đó chúng cùng hướng hoặc ngược hướng.
- Hai vectơ **bằng nhau** nếu cùng hướng và cùng độ dài. Hai vectơ **đối nhau** nếu ngược hướng và cùng độ dài.
- **Vectơ-không** $\vec{0}$ có điểm đầu trùng điểm cuối, chẳng hạn $\overrightarrow{AA}$.
:::

:::theorem Các quy tắc cộng vectơ
- **Quy tắc ba điểm:** với mọi điểm $A$, $B$, $C$: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$ và $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$.
- **Quy tắc hình bình hành:** nếu $ABCD$ là hình bình hành thì $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.
- **Quy tắc hình hộp:** nếu $ABCD.A'B'C'D'$ là hình hộp thì
$$\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}.$$
:::

:::definition Tích vô hướng
Tích vô hướng của hai vectơ $\vec{a}$, $\vec{b}$ khác $\vec{0}$ là **số**
$$\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cdot\cos(\vec{a}, \vec{b}).$$
Nếu một trong hai vectơ là $\vec{0}$ thì $\vec{a}\cdot\vec{b}=0$.
:::

:::definition Hệ trục toạ độ $Oxyz$
Hệ trục toạ độ $Oxyz$ gồm ba trục $Ox$, $Oy$, $Oz$ đôi một vuông góc tại gốc $O$, với các vectơ đơn vị $\vec{i}$, $\vec{j}$, $\vec{k}$:
- $Ox$ là **trục hoành**, $Oy$ là **trục tung**, $Oz$ là **trục cao**;
- các mặt phẳng $(Oxy)$, $(Oyz)$, $(Ozx)$ là **các mặt phẳng toạ độ**;
- $|\vec{i}|=|\vec{j}|=|\vec{k}|=1$ và $\vec{i}\cdot\vec{j}=\vec{j}\cdot\vec{k}=\vec{k}\cdot\vec{i}=0$.
:::

:::definition Toạ độ của điểm, của vectơ
- Điểm $M$ có toạ độ $(x; y; z)$, viết $M(x; y; z)$, nếu $\overrightarrow{OM}=x\vec{i}+y\vec{j}+z\vec{k}$. Ba số đó là hoành độ, tung độ và cao độ của $M$.
- Vectơ $\vec{a}$ có toạ độ $(x; y; z)$, viết $\vec{a}=(x; y; z)$, nếu $\vec{a}=x\vec{i}+y\vec{j}+z\vec{k}$.
:::

:::theorem Khoảng cách, trung điểm, trọng tâm
Cho $A(x_A; y_A; z_A)$, $B(x_B; y_B; z_B)$, $C(x_C; y_C; z_C)$.
- Khoảng cách: $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$.
- Trung điểm $M$ của $AB$: $M\left(\dfrac{x_A+x_B}{2};\ \dfrac{y_A+y_B}{2};\ \dfrac{z_A+z_B}{2}\right)$.
- Trọng tâm $G$ của tam giác $ABC$: $G\left(\dfrac{x_A+x_B+x_C}{3};\ \dfrac{y_A+y_B+y_C}{3};\ \dfrac{z_A+z_B+z_C}{3}\right)$.
:::

:::theorem Các phép toán theo toạ độ
Cho $\vec{a}=(x_1; y_1; z_1)$, $\vec{b}=(x_2; y_2; z_2)$ và số $k$. Khi đó
- $\vec{a}+\vec{b}=(x_1+x_2;\ y_1+y_2;\ z_1+z_2)$, $\vec{a}-\vec{b}=(x_1-x_2;\ y_1-y_2;\ z_1-z_2)$;
- $k\vec{a}=(kx_1;\ ky_1;\ kz_1)$;
- với $\vec{a}\neq\vec{0}$: $\vec{b}$ cùng phương với $\vec{a}$ khi và chỉ khi có số $k$ sao cho $\vec{b}=k\vec{a}$, tức $x_2=kx_1$, $y_2=ky_1$, $z_2=kz_1$.
:::

:::theorem Tích vô hướng, độ dài, góc
Cho $\vec{a}=(x_1; y_1; z_1)$ và $\vec{b}=(x_2; y_2; z_2)$. Khi đó
$$\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2+z_1z_2,\qquad |\vec{a}|=\sqrt{x_1^2+y_1^2+z_1^2}.$$
Với $\vec{a}$, $\vec{b}$ khác $\vec{0}$:
$$\cos(\vec{a}, \vec{b})=\frac{x_1x_2+y_1y_2+z_1z_2}{\sqrt{x_1^2+y_1^2+z_1^2}\cdot\sqrt{x_2^2+y_2^2+z_2^2}},\qquad \vec{a}\perp\vec{b}\iff x_1x_2+y_1y_2+z_1z_2=0.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Vectơ và các phép toán trong không gian

Bạn dùng dạng này khi các phép toán vectơ quen thuộc trong mặt phẳng được mở rộng sang không gian.

:::example
Cho tứ diện đều $ABCD$ cạnh $2$ (mọi cạnh bằng $2$, mọi mặt là tam giác đều). Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$ và chứng minh rằng $AB\perp CD$.

**Kiến thức:** góc của tam giác đều bằng $60^\circ$; $\overrightarrow{CD}=\overrightarrow{AD}-\overrightarrow{AC}$.

**Các bước gợi ý**
1. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$ và $\overrightarrow{AB}\cdot\overrightarrow{AD}$.
2. Tính $\overrightarrow{AB}\cdot\overrightarrow{CD}$ bằng cách thay $\overrightarrow{CD}$.

**Lời giải**

Ta có $\overrightarrow{AB}\cdot\overrightarrow{AC}=2\cdot2\cdot\cos60^\circ=2$ và tương tự $\overrightarrow{AB}\cdot\overrightarrow{AD}=2$. Do đó
$$\overrightarrow{AB}\cdot\overrightarrow{CD}=\overrightarrow{AB}\cdot\left(\overrightarrow{AD}-\overrightarrow{AC}\right)=2-2=0,$$
Vậy $AB\perp CD$.

**Đáp số.** $\overrightarrow{AB}\cdot\overrightarrow{AC}=2$; $\overrightarrow{AB}\cdot\overrightarrow{CD}=0$ nên $AB\perp CD$.
:::

### Dạng 2. Hệ trục toạ độ trong không gian

Hệ trục Oxyz gán cho mỗi điểm ba toạ độ, và việc vẽ phác ba trục giúp bạn hình dung rõ hơn.

:::example
Cho $A(1; -2; 3)$ và $M(2; 0; 1)$. Tìm điểm $N$ sao cho $M$ là trung điểm của $AN$.

**Kiến thức:** $M$ là trung điểm $AN$ $\iff$ $x_M=\dfrac{x_A+x_N}{2}$ (và tương tự), tức $x_N=2x_M-x_A$.

**Các bước gợi ý**
1. Nhân đôi toạ độ của $M$.
2. Trừ đi toạ độ của $A$.

**Lời giải**

Vì $M$ là trung điểm của $AN$ nên $x_N=2x_M-x_A$, và tương tự với $y_N$, $z_N$. Do đó
$$N(2\cdot2-1;\ 2\cdot0+2;\ 2\cdot1-3)=N(3; 2; -1).$$
**Kiểm tra.** Trung điểm của $A(1; -2; 3)$ và $N(3; 2; -1)$ là $(2; 0; 1)=M$.

Vậy $N(3; 2; -1)$.
:::

### Dạng 3. Biểu thức toạ độ của các phép toán vectơ

Khi đã có toạ độ, mọi phép cộng, trừ, nhân với số và tích vô hướng đều tính theo từng thành phần.

:::example
Tìm $x$, $y$ để hai vectơ $\vec{a}=(1; x; 3)$ và $\vec{b}=(-2; 4; y)$ cùng phương.

**Kiến thức:** $\vec{b}$ cùng phương $\vec{a}$ $\iff$ $\vec{b}=k\vec{a}$.

**Các bước gợi ý**
1. Tìm $k$ từ hoành độ: $-2=k\cdot1$.
2. Dùng $k$ cho hai toạ độ còn lại.

**Lời giải**

Vì $\vec{a}=(1; x; 3)\ne\vec{0}$ nên $\vec{a}$ và $\vec{b}$ cùng phương khi và chỉ khi tồn tại số thực $k$ sao cho $\vec{b}=k\vec{a}$, tức là
$$(-2; 4; y)=(k; kx; 3k).$$

Cân bằng các toạ độ tương ứng, ta có $-2=k$, $4=kx$ và $y=3k$.

Từ $k=-2$, thay vào $4=kx$, ta được $4=-2x$, suy ra $x=-2$.

Thay $k=-2$ vào $y=3k$, ta được $y=3\cdot(-2)=-6$.

Kiểm tra: với $x=-2$, $y=-6$ thì $\vec{a}=(1; -2; 3)$, $\vec{b}=(-2; 4; -6)=-2\vec{a}$.

Vậy $x=-2$ và $y=-6$.
:::

### Dạng 4. Nhận ra vectơ bằng nhau trong hình hộp

Trong hình hộp, các cạnh song song và bằng nhau cho bạn ngay những vectơ bằng nhau.

:::example
Cho hình hộp $ABCD.A'B'C'D'$. Kể tên các vectơ khác $\overrightarrow{AA'}$, bằng $\overrightarrow{AA'}$ và có điểm đầu, điểm cuối là đỉnh của hình hộp. Làm tương tự với các vectơ đối của $\overrightarrow{AB}$.

**Lời giải**

Bốn cạnh bên $AA'$, $BB'$, $CC'$, $DD'$ song song và bằng nhau. Chọn chiều đi từ đáy dưới lên đáy trên để cùng hướng với $\overrightarrow{AA'}$, ta có

$$\overrightarrow{AA'}=\overrightarrow{BB'}=\overrightarrow{CC'}=\overrightarrow{DD'}.$$

Các cạnh song song với $AB$ là $DC$, $A'B'$, $D'C'$. Vì vectơ đối của $\overrightarrow{AB}$ phải ngược hướng và cùng độ dài với $\overrightarrow{AB}$ nên các vectơ đối là

$$\overrightarrow{BA},\quad \overrightarrow{CD},\quad \overrightarrow{B'A'},\quad \overrightarrow{C'D'}.$$

Vậy có $3$ vectơ khác bằng $\overrightarrow{AA'}$ và $4$ vectơ đối của $\overrightarrow{AB}$.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Hình chiếu sai toạ độ.**

**Dễ nhầm.** Hình chiếu của $M(2; -3; 5)$ lên $(Oxy)$ là $(0; 0; 5)$.

**Vì sao?** Đó là hình chiếu lên trục $Oz$.

**Sửa lại.** Lên $(Oxy)$ thì giữ $x$, $y$ và cho $z=0$: $(2; -3; 0)$.
:::

:::warning
**Coi tích vô hướng là vectơ.**

**Dễ nhầm.** $(1; 2; 2)\cdot(2; -1; 2)=(2; -2; 4)$.

**Vì sao?** Tích vô hướng là một số.

**Sửa lại.** $2-2+4=4$.
:::

:::warning
**Khoảng cách đến trục nhầm với khoảng cách đến mặt phẳng.** Sai: khoảng cách từ $M(2; -3; 5)$ đến trục $Oz$ bằng $5$. Đúng: $5$ là khoảng cách đến $(Oxy)$; đến trục $Oz$ là $\sqrt{2^2+3^2}=\sqrt{13}$.
:::

:::warning
**Quên căn khi tính độ dài.** Sai: $|(1; 2; 2)|=1+4+4=9$. Đúng: $|(1; 2; 2)|=\sqrt9=3$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Tính xong tọa độ một vectơ, hãy cộng từng thành phần vào tọa độ điểm đầu. Bạn có tìm lại đúng điểm cuối không?

### Nhận biết

:::exercise Nhận biết
a) Tìm toạ độ điểm $M$ biết $\overrightarrow{OM}=2\vec{i}-3\vec{j}+\vec{k}$.

b) Tìm toạ độ của vectơ $\vec{a}=-\vec{i}+4\vec{k}$.

::hint
**Kiến thức:** $\overrightarrow{OM}=x\vec{i}+y\vec{j}+z\vec{k}\iff M(x; y; z)$; thành phần vắng mặt có hệ số $0$.

**Các bước gợi ý**
1. Đọc lần lượt hệ số của $\vec{i}$, $\vec{j}$, $\vec{k}$.
2. b) Hệ số của $\vec{j}$ bằng $0$.

::solution
Trong hệ trục $Oxyz$, nếu $\overrightarrow{OM}=x\vec{i}+y\vec{j}+z\vec{k}$ thì điểm $M$ có toạ độ $(x; y; z)$; nếu $\vec{a}=x\vec{i}+y\vec{j}+z\vec{k}$ thì vectơ $\vec{a}$ có toạ độ $(x; y; z)$.

a) Ta có $\overrightarrow{OM}=2\vec{i}-3\vec{j}+\vec{k}=2\vec{i}+(-3)\vec{j}+1\cdot\vec{k}$.

Suy ra $M(2; -3; 1)$.

b) Ta có $\vec{a}=-\vec{i}+4\vec{k}=-1\cdot\vec{i}+0\cdot\vec{j}+4\vec{k}$ (hệ số của $\vec{j}$ bằng $0$ vì $\vec{j}$ không xuất hiện).

Suy ra $\vec{a}=(-1; 0; 4)$.

Vậy $M(2; -3; 1)$ và $\vec{a}=(-1; 0; 4)$.
:::

:::exercise Nhận biết
Cho hình hộp $ABCD.A'B'C'D'$. Rút gọn

a) $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD'}$; b) $\overrightarrow{AB}+\overrightarrow{A'D'}+\overrightarrow{CC'}$.

::hint
**Kiến thức:** quy tắc ba điểm; quy tắc hình hộp; các cạnh song song cùng chiều cho vectơ bằng nhau.

**Các bước gợi ý**
1. a) Các vectơ đã nối đuôi nhau.
2. b) Đổi $\overrightarrow{A'D'}=\overrightarrow{AD}$ và $\overrightarrow{CC'}=\overrightarrow{AA'}$.

::solution
a) Theo quy tắc ba điểm, ta có $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD'}=\overrightarrow{AC}+\overrightarrow{CD'}=\overrightarrow{AD'}$.

b) Vì $\overrightarrow{A'D'}=\overrightarrow{AD}$ và $\overrightarrow{CC'}=\overrightarrow{AA'}$ nên tổng bằng $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}$ (quy tắc hình hộp).

Vậy a) bằng $\overrightarrow{AD'}$, b) bằng $\overrightarrow{AC'}$.

**Đáp số.** a) $\overrightarrow{AD'}$; b) $\overrightarrow{AC'}$.
:::

### Thông hiểu

:::exercise Thông hiểu
Cho $\vec{u}=(2; -1; 3)$ và $\vec{v}=(-1; 4; 0)$. Tìm $\vec{u}+\vec{v}$, $3\vec{u}-2\vec{v}$ và $\vec{u}\cdot\vec{v}$.

::hint
**Kiến thức:** cộng, trừ, nhân với một số từng toạ độ; $\vec{u}\cdot\vec{v}=x_1x_2+y_1y_2+z_1z_2$.

**Các bước gợi ý**
1. Tính $3\vec{u}$ và $2\vec{v}$ trước.
2. Nhân các toạ độ cùng vị trí rồi cộng.

::solution
Với $\vec{a}=(a_1; a_2; a_3)$ và $\vec{b}=(b_1; b_2; b_3)$, ta có $\vec{a}+\vec{b}=(a_1+b_1; a_2+b_2; a_3+b_3)$, $k\vec{a}=(ka_1; ka_2; ka_3)$ và $\vec{a}\cdot\vec{b}=a_1b_1+a_2b_2+a_3b_3$.

Tổng hai vectơ: với $\vec{u}=(2; -1; 3)$ và $\vec{v}=(-1; 4; 0)$, ta có
$$\vec{u}+\vec{v}=(2+(-1); -1+4; 3+0)=(1; 3; 3).$$

Hiệu $3\vec{u}-2\vec{v}$: ta có $3\vec{u}=(6; -3; 9)$ và $2\vec{v}=(-2; 8; 0)$, nên
$$3\vec{u}-2\vec{v}=(6-(-2); -3-8; 9-0)=(8; -11; 9).$$

Tích vô hướng:
$$\vec{u}\cdot\vec{v}=2\cdot(-1)+(-1)\cdot4+3\cdot0=-2-4+0=-6.$$

Vậy $\vec{u}+\vec{v}=(1; 3; 3)$, $3\vec{u}-2\vec{v}=(8; -11; 9)$ và $\vec{u}\cdot\vec{v}=-6$.
:::

:::exercise Thông hiểu
Tính góc giữa hai vectơ $\vec{a}=(1; 1; 0)$ và $\vec{b}=(0; 1; 1)$.

::hint
**Kiến thức:** $\cos(\vec{a}, \vec{b})=\dfrac{\vec{a}\cdot\vec{b}}{|\vec{a}||\vec{b}|}$.

**Các bước gợi ý**
1. Tính $\vec{a}\cdot\vec{b}$, $|\vec{a}|$, $|\vec{b}|$.
2. Tìm góc có cosin bằng kết quả.

::solution
Góc giữa hai vectơ khác $\vec{0}$ được tính bởi công thức
$$\cos(\vec{a}, \vec{b})=\frac{\vec{a}\cdot\vec{b}}{|\vec{a}|\cdot|\vec{b}|}.$$

Với $\vec{a}=(1; 1; 0)$ và $\vec{b}=(0; 1; 1)$, ta có
$$\vec{a}\cdot\vec{b}=1\cdot0+1\cdot1+0\cdot1=1,\qquad |\vec{a}|=\sqrt{1+1+0}=\sqrt2,\qquad |\vec{b}|=\sqrt{0+1+1}=\sqrt2.$$

Thay vào công thức, ta được
$$\cos(\vec{a}, \vec{b})=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12.$$

Vì góc giữa hai vectơ thuộc đoạn $[0^\circ; 180^\circ]$ và $\cos60^\circ=\dfrac12$ nên $(\vec{a}, \vec{b})=60^\circ$.

Vậy góc giữa hai vectơ $\vec{a}$ và $\vec{b}$ bằng $60^\circ$.
:::

:::exercise Thông hiểu
Trong ba vectơ $\vec{u}=(1; 2; -1)$, $\vec{v}=(3; -1; 1)$, $\vec{w}=(1; 1; 3)$, những cặp nào vuông góc với nhau?

::hint
**Kiến thức:** $\vec{a}\perp\vec{b}\iff\vec{a}\cdot\vec{b}=0$.

**Các bước gợi ý**
1. Tính ba tích vô hướng $\vec{u}\cdot\vec{v}$, $\vec{u}\cdot\vec{w}$, $\vec{v}\cdot\vec{w}$.
2. Chọn những tích bằng $0$.

::solution
Hai vectơ khác $\vec{0}$ vuông góc với nhau khi và chỉ khi tích vô hướng của chúng bằng $0$. Ta tính tích vô hướng của từng cặp trong ba vectơ $\vec{u}=(1; 2; -1)$, $\vec{v}=(3; -1; 1)$, $\vec{w}=(1; 1; 3)$.

Cặp $\vec{u}$, $\vec{v}$: $\vec{u}\cdot\vec{v}=1\cdot3+2\cdot(-1)+(-1)\cdot1=3-2-1=0$.

Cặp $\vec{u}$, $\vec{w}$: $\vec{u}\cdot\vec{w}=1\cdot1+2\cdot1+(-1)\cdot3=1+2-3=0$.

Cặp $\vec{v}$, $\vec{w}$: $\vec{v}\cdot\vec{w}=3\cdot1+(-1)\cdot1+1\cdot3=3-1+3=5\ne0$.

Vậy $\vec{u}\perp\vec{v}$ và $\vec{u}\perp\vec{w}$; hai vectơ $\vec{v}$ và $\vec{w}$ không vuông góc.

**Đáp số.** $\vec{u}\perp\vec{v}$ và $\vec{u}\perp\vec{w}$; $\vec{v}$ và $\vec{w}$ không vuông góc.
:::

### Vận dụng

:::exercise Vận dụng
Một trạm điều khiển đặt tại gốc $O$ của hệ toạ độ $Oxyz$ (đơn vị: mét; $Ox$ hướng đông, $Oy$ hướng bắc, $Oz$ hướng lên). Một flycam đang bay tại điểm $P(120; -50; 60)$. Hỏi flycam cách trạm bao nhiêu mét (làm tròn kết quả đến hàng đơn vị)?

::hint
**Kiến thức:** $OP=\sqrt{x^2+y^2+z^2}$.

**Các bước gợi ý**
1. Bình phương ba toạ độ và cộng lại.
2. Khai căn rồi làm tròn.

::solution
$$OP=\sqrt{120^2+(-50)^2+60^2}=\sqrt{14400+2500+3600}=\sqrt{20500}\approx143{,}18.$$
Vậy flycam cách trạm khoảng $143$ m.
:::

:::exercise Vận dụng
Trong không gian $Oxyz$, cho điểm $M(3; -4; 12)$. Xét tính đúng sai của các mệnh đề sau:

a) Hình chiếu của $M$ lên mặt phẳng $(Oxy)$ là $(3; -4; 0)$.

b) Khoảng cách từ $M$ đến mặt phẳng $(Oyz)$ bằng $4$.

c) $OM=13$.

d) Khoảng cách từ $M$ đến trục $Ox$ bằng $4$.

::hint
**Kiến thức:** khoảng cách đến $(Oyz)$ là $|x|$; khoảng cách đến trục $Ox$ là $\sqrt{y^2+z^2}$.

**Các bước gợi ý**
1. Viết hình chiếu lên $(Oxy)$.
2. Tính $OM$ từ ba toạ độ.
3. Xác định đúng toạ độ nào dùng cho mỗi khoảng cách.

::solution
Điểm $M(3; -4; 12)$ có hoành độ $3$, tung độ $-4$ và cao độ $12$.

a) **Đúng.** Hình chiếu vuông góc của $M$ lên mặt phẳng $(Oxy)$ giữ nguyên hoành độ và tung độ, còn cao độ bằng $0$. Do đó hình chiếu là $(3; -4; 0)$.

b) **Sai.** Khoảng cách từ một điểm đến mặt phẳng $(Oyz)$ bằng giá trị tuyệt đối của hoành độ, tức là $|x|=|3|=3$. Giá trị này khác $4$.

c) **Đúng.** Ta có
$$OM=\sqrt{3^2+(-4)^2+12^2}=\sqrt{9+16+144}=\sqrt{169}=13.$$

d) **Sai.** Hình chiếu vuông góc của $M$ lên trục $Ox$ là $H(3; 0; 0)$, nên khoảng cách từ $M$ đến $Ox$ là
$$MH=\sqrt{(3-3)^2+(-4-0)^2+(12-0)^2}=\sqrt{16+144}=\sqrt{160}=4\sqrt{10}.$$
Giá trị này khác $4$.

Vậy các mệnh đề a), c) đúng; các mệnh đề b), d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

:::exercise Vận dụng
Một người kéo một chiếc xe trượt bằng lực $\vec{F}=(10; 5; -2)$ (đơn vị: N). Xe dịch chuyển theo vectơ $\vec{d}=(3; 4; 0)$ (đơn vị: m). Tính góc giữa lực kéo và hướng dịch chuyển (đơn vị: độ, làm tròn đến hàng đơn vị).

::hint
**Kiến thức:** $\cos(\vec{F}, \vec{d})=\dfrac{\vec{F}\cdot\vec{d}}{|\vec{F}||\vec{d}|}$; trong vật lí, $\vec{F}\cdot\vec{d}$ là công của lực (đơn vị: J).

**Các bước gợi ý**
1. Tính $\vec{F}\cdot\vec{d}$.
2. Tính $|\vec{F}|$, $|\vec{d}|$ rồi cosin của góc.

::solution

Hãy hình dung hai vectơ có cùng điểm đầu. Ta đã biết các tọa độ, nên có thể tìm cosin của góc giữa chúng bằng tích vô hướng.

Góc $\varphi$ giữa lực kéo $\vec{F}$ và hướng dịch chuyển $\vec{d}$ chính là góc giữa hai vectơ $\vec{F}$ và $\vec{d}$, được tính bởi $\cos\varphi=\dfrac{\vec{F}\cdot\vec{d}}{|\vec{F}|\cdot|\vec{d}|}$.

Với $\vec{F}=(10; 5; -2)$ và $\vec{d}=(3; 4; 0)$, ta có
$$\vec{F}\cdot\vec{d}=10\cdot3+5\cdot4+(-2)\cdot0=30+20+0=50,$$
$$|\vec{F}|=\sqrt{10^2+5^2+(-2)^2}=\sqrt{100+25+4}=\sqrt{129},\qquad |\vec{d}|=\sqrt{3^2+4^2+0^2}=5.$$

Thay vào công thức, ta được
$$\cos\varphi=\frac{50}{5\sqrt{129}}=\frac{10}{\sqrt{129}}\approx0{,}880.$$

Suy ra $\varphi\approx28{,}3^\circ$, làm tròn đến hàng đơn vị là $28^\circ$. (Công của lực là $\vec{F}\cdot\vec{d}=50$ J.)

Vậy góc giữa lực kéo và hướng dịch chuyển xấp xỉ $28^\circ$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
a) Chứng minh rằng với bốn điểm $A$, $B$, $C$, $D$ bất kì:
$$\overrightarrow{AB}\cdot\overrightarrow{CD}+\overrightarrow{AC}\cdot\overrightarrow{DB}+\overrightarrow{AD}\cdot\overrightarrow{BC}=0.$$
b) Cho tứ diện $ABCD$ có $AB\perp CD$ và $AC\perp BD$. Chứng minh rằng $AD\perp BC$.

::hint
**Kiến thức:** chèn điểm $A$: $\overrightarrow{CD}=\overrightarrow{AD}-\overrightarrow{AC}$; tính phân phối của tích vô hướng.

**Các bước gợi ý**
1. Đặt $\vec{b}=\overrightarrow{AB}$, $\vec{c}=\overrightarrow{AC}$, $\vec{d}=\overrightarrow{AD}$ và viết mọi vectơ qua chúng.
2. Khai triển, các số hạng triệt tiêu từng cặp.
3. b) Hai tích đầu bằng $0$.

::solution
a) Đặt $\vec{b}=\overrightarrow{AB}$, $\vec{c}=\overrightarrow{AC}$, $\vec{d}=\overrightarrow{AD}$. Ta có $\overrightarrow{CD}=\vec{d}-\vec{c}$, $\overrightarrow{DB}=\vec{b}-\vec{d}$, $\overrightarrow{BC}=\vec{c}-\vec{b}$:
$$\vec{b}\cdot(\vec{d}-\vec{c})+\vec{c}\cdot(\vec{b}-\vec{d})+\vec{d}\cdot(\vec{c}-\vec{b})=\vec{b}\cdot\vec{d}-\vec{b}\cdot\vec{c}+\vec{c}\cdot\vec{b}-\vec{c}\cdot\vec{d}+\vec{d}\cdot\vec{c}-\vec{d}\cdot\vec{b}=0.$$
b) Theo giả thiết, hai tích vô hướng đầu bằng $0$. Từ a) suy ra $\overrightarrow{AD}\cdot\overrightarrow{BC}=0$.

Vậy $AD\perp BC$.

**Đáp số.** a) Đẳng thức đúng với mọi bốn điểm; b) $AD\perp BC$.
:::

:::exercise Vận dụng cao
Cho $A(1,-1,2),B(3,0,1),C(0,2,3),D(-1,1,0)$. Tìm $P,OP$ nếu $\vec{OP}=\vec{AB}+2\vec{AC}-\vec{AD}$.
::hint
Tính từng hiệu tọa độ; giữ dấu trừ cuối.
::solution
Các vectơ lần lượt là $(2,1,-1),(-1,3,1),(-2,2,-2)$. Suy ra $\vec{OP}=(2,5,3)$, $P(2,5,3)$, $OP=\sqrt{38}$. Kiểm tra: $OP^2=4+25+9=38$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Vectơ và các phép toán trong không gian](lesson:vectors-in-space)
- [Hệ trục toạ độ trong không gian](lesson:coordinate-system-space)
- [Biểu thức toạ độ của các phép toán vectơ](lesson:vector-coordinate-operations)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:vectors-space). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
