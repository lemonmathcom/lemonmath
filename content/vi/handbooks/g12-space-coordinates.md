---
title: "Phương pháp toạ độ trong không gian"
slug: phuong-phap-toa-do-trong-khong-gian-lop-12
grade: 12
chapter: coordinates-space
description: "Toán lớp 12 • Phương pháp toạ độ trong không gian. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Máy bay bay thẳng, mỗi giây dịch chuyển theo vectơ $(80;60;10)$ tính bằng mét. Khi máy bay đạt độ cao $1\,500$ m, hình chiếu của nó trên mặt đất cách điểm cất cánh bao xa?

Bài toán máy bay cho thấy toạ độ không gian giúp ta mô tả chuyển động thật gọn. Cẩm nang này đi qua phương trình mặt phẳng, đường thẳng, mặt cầu và cách tính góc trong không gian Oxyz.

## Kiến thức cần nhớ

:::definition Vectơ pháp tuyến, cặp vectơ chỉ phương
- Vectơ $\vec{n}\neq\vec{0}$ là một **vectơ pháp tuyến** của mặt phẳng $(P)$ nếu giá của $\vec{n}$ vuông góc với $(P)$.
- Hai vectơ $\vec{u}$, $\vec{v}$ **không cùng phương** là một **cặp vectơ chỉ phương** của $(P)$ nếu giá của chúng song song hoặc nằm trong $(P)$.
- Nếu $\vec{n}$ là vectơ pháp tuyến thì $k\vec{n}$ ($k\neq0$) cũng là vectơ pháp tuyến.
:::

:::theorem Phương trình mặt phẳng
Mặt phẳng đi qua $M_0(x_0; y_0; z_0)$ và có vectơ pháp tuyến $\vec{n}=(A; B; C)$ có phương trình
$$A(x-x_0)+B(y-y_0)+C(z-z_0)=0.$$
Ngược lại, mỗi phương trình $Ax+By+Cz+D=0$ với $A^2+B^2+C^2>0$ là phương trình của một mặt phẳng nhận $\vec{n}=(A; B; C)$ làm vectơ pháp tuyến. Phương trình này gọi là **phương trình tổng quát** của mặt phẳng.
:::

:::theorem Công thức khoảng cách
Khoảng cách từ $M_0(x_0; y_0; z_0)$ đến $(P): Ax+By+Cz+D=0$ là
$$d(M_0, (P))=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}.$$
:::

:::definition Vectơ chỉ phương, phương trình tham số
- Vectơ $\vec{u}\neq\vec{0}$ là một **vectơ chỉ phương** của đường thẳng $\Delta$ nếu giá của $\vec{u}$ song song hoặc trùng với $\Delta$. Mọi vectơ $k\vec{u}$ ($k\neq0$) cũng là vectơ chỉ phương.
- Đường thẳng $\Delta$ đi qua $M_0(x_0; y_0; z_0)$ và có vectơ chỉ phương $\vec{u}=(a; b; c)$ có **phương trình tham số**
$$\begin{cases}x=x_0+at\\ y=y_0+bt\\ z=z_0+ct\end{cases}\quad(t\in\mathbb{R}).$$
- Nếu $a$, $b$, $c$ đều khác $0$, khử $t$ ta được **phương trình chính tắc**
$$\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}.$$
:::

:::theorem Cách xét hai đường thẳng
Cho $d_1$ qua $M_1$, vectơ chỉ phương $\vec{u}_1$ và $d_2$ qua $M_2$, vectơ chỉ phương $\vec{u}_2$.
- Nếu $\vec{u}_1$, $\vec{u}_2$ cùng phương: $d_1$ trùng $d_2$ khi $M_1\in d_2$; $d_1\parallel d_2$ khi $M_1\notin d_2$.
- Nếu $\vec{u}_1$, $\vec{u}_2$ không cùng phương: giải hệ gồm ba phương trình toạ độ với hai tham số $t$, $s$. Hệ có nghiệm thì $d_1$ cắt $d_2$; hệ vô nghiệm thì $d_1$, $d_2$ chéo nhau.
:::

:::theorem Góc giữa đường thẳng và mặt phẳng
Cho đường thẳng $\Delta$ có vectơ chỉ phương $\vec{u}$ và mặt phẳng $(P)$ có vectơ pháp tuyến $\vec{n}$. Góc $\varphi$ giữa $\Delta$ và $(P)$ ($0^\circ\le\varphi\le90^\circ$) thoả mãn
$$\sin\varphi=\frac{|\vec{u}\cdot\vec{n}|}{|\vec{u}|\cdot|\vec{n}|}.$$
:::

:::theorem Hai công thức góc
- Hai đường thẳng $\Delta_1$, $\Delta_2$ có vectơ chỉ phương $\vec{u}_1$, $\vec{u}_2$ tạo với nhau góc $\varphi$ ($0^\circ\le\varphi\le90^\circ$) với
$$\cos\varphi=\frac{|\vec{u}_1\cdot\vec{u}_2|}{|\vec{u}_1|\cdot|\vec{u}_2|}.$$
- Hai mặt phẳng $(P_1)$, $(P_2)$ có vectơ pháp tuyến $\vec{n}_1$, $\vec{n}_2$ tạo với nhau góc $\varphi$ ($0^\circ\le\varphi\le90^\circ$) với
$$\cos\varphi=\frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1|\cdot|\vec{n}_2|}.$$
:::

:::theorem Phương trình mặt cầu
- Mặt cầu tâm $I(a; b; c)$ bán kính $R$ có phương trình
$$(x-a)^2+(y-b)^2+(z-c)^2=R^2.$$
- Phương trình $x^2+y^2+z^2-2ax-2by-2cz+d=0$ là phương trình của một mặt cầu khi và chỉ khi $a^2+b^2+c^2-d>0$. Khi đó mặt cầu có tâm $I(a; b; c)$ và bán kính $R=\sqrt{a^2+b^2+c^2-d}$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Phương trình mặt phẳng

Bạn dùng dạng này khi cần viết phương trình mặt phẳng từ một điểm và một vectơ pháp tuyến.

:::example
Một mặt phẳng cắt các trục $Ox$, $Oy$, $Oz$ lần lượt tại $(2; 0; 0)$, $(0; -3; 0)$, $(0; 0; 6)$. Viết phương trình tổng quát của nó.

**Kiến thức:** phương trình theo đoạn chắn $\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1$.

**Các bước gợi ý**
1. Thay $a=2$, $b=-3$, $c=6$.
2. Nhân hai vế với $6$ để bỏ mẫu.

**Lời giải**

Mặt phẳng cắt các trục $Ox$, $Oy$, $Oz$ lần lượt tại $(a; 0; 0)$, $(0; b; 0)$, $(0; 0; c)$ với $abc\neq0$ có phương trình đoạn chắn
$$\frac{x}{a}+\frac{y}{b}+\frac{z}{c}=1.$$

Ở đây $a=2$, $b=-3$, $c=6$ nên mặt phẳng có phương trình
$$\frac{x}{2}+\frac{y}{-3}+\frac{z}{6}=1.$$

Nhân hai vế với $6$, ta được
$$3x-2y+z=6\iff 3x-2y+z-6=0.$$

Kiểm tra: thay $(2; 0; 0)$, $(0; -3; 0)$, $(0; 0; 6)$ vào vế trái, ta lần lượt có $6-6=0$, $6-6=0$, $6-6=0$ (thoả mãn).

Vậy phương trình tổng quát của mặt phẳng là $3x-2y+z-6=0$.
:::

### Dạng 2. Phương trình đường thẳng trong không gian

Phương trình đường thẳng trong không gian cần một điểm và một vectơ chỉ phương, giống như lời chỉ đường.

:::example
Một máy bay cất cánh từ điểm $O(0; 0; 0)$ và bay thẳng, mỗi giây dịch chuyển theo vectơ $\vec{v}=(80; 60; 10)$ (đơn vị: mét). Khi máy bay đạt độ cao $1500$ m, hình chiếu của nó trên mặt đất cách $O$ bao nhiêu kilômét?

**Kiến thức:** vị trí sau $t$ giây là $(80t; 60t; 10t)$.

**Các bước gợi ý**
1. Giải $10t=1500$.
2. Hình chiếu trên mặt đất là $(80t; 60t; 0)$; tính khoảng cách tới $O$.

**Lời giải**

Tọa độ thứ ba giúp xác định thời gian bay. Hai tọa độ đầu cho biết máy bay đã đi xa bao nhiêu theo từng phương trên mặt đất.

Gọi $t$ (giây) là thời gian bay, $t>0$. Mỗi giây máy bay dịch chuyển theo vectơ $\vec{v}=(80; 60; 10)$ nên sau $t$ giây vị trí của máy bay là
$$(80t; 60t; 10t)\ (\text{mét}).$$

Máy bay đạt độ cao $1500$ m khi $10t=1500$, suy ra $t=150$ (giây) (thoả mãn $t>0$).

Khi đó máy bay ở vị trí $(80\cdot150; 60\cdot150; 1500)=(12000; 9000; 1500)$. Hình chiếu của nó trên mặt đất (mặt phẳng $z=0$) là $(12000; 9000; 0)$.

Khoảng cách từ hình chiếu đó đến $O$ là
$$\sqrt{12000^2+9000^2}=\sqrt{144000000+81000000}=\sqrt{225000000}=15000\ (\text{m}).$$

Đổi đơn vị: $15000$ m $=15$ km.

Vậy khi máy bay đạt độ cao $1500$ m, hình chiếu của nó trên mặt đất cách $O$ là $15$ kilômét.
:::

### Dạng 3. Công thức tính góc trong không gian

Góc trong không gian được tính qua các vectơ, nên bạn hãy chọn đúng vectơ pháp tuyến hay chỉ phương.

:::example
Tính góc giữa hai mặt phẳng $(P): 2x-y+z-1=0$ và $(Q): x+y+2z+3=0$.

**Kiến thức:** $\cos\varphi=\dfrac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1||\vec{n}_2|}$.

**Các bước gợi ý**
1. $\vec{n}_1=(2; -1; 1)$, $\vec{n}_2=(1; 1; 2)$.
2. Tính côsin.

**Lời giải**

Gọi $\varphi$ là góc giữa hai mặt phẳng $(P)$ và $(Q)$.

Mặt phẳng $(P)$ có vectơ pháp tuyến $\vec{n}_P=(2; -1; 1)$, mặt phẳng $(Q)$ có vectơ pháp tuyến $\vec{n}_Q=(1; 1; 2)$.

Ta có
$$\vec{n}_P\cdot\vec{n}_Q=2\cdot1+(-1)\cdot1+1\cdot2=3,\qquad|\vec{n}_P|=\sqrt{4+1+1}=\sqrt6,\qquad|\vec{n}_Q|=\sqrt{1+1+4}=\sqrt6.$$

Áp dụng công thức $\cos\varphi=\dfrac{|\vec{n}_P\cdot\vec{n}_Q|}{|\vec{n}_P|\cdot|\vec{n}_Q|}$, ta được
$$\cos\varphi=\frac{|3|}{\sqrt6\cdot\sqrt6}=\frac36=\frac12.$$

Vì $0^\circ\le\varphi\le90^\circ$ nên $\varphi=60^\circ$.

Vậy góc giữa hai mặt phẳng $(P)$ và $(Q)$ bằng $60^\circ$.
:::

### Dạng 4. Phương trình mặt cầu

Mặt cầu được xác định bởi tâm và bán kính, và hai đầu một đường kính cho bạn cả hai.

:::example
Viết phương trình mặt cầu đường kính $AB$ với $A(2; -1; 3)$, $B(0; 3; -1)$.

**Kiến thức:** tâm là trung điểm của $AB$, $R=\dfrac{AB}{2}$.

**Các bước gợi ý**
1. Tìm trung điểm $I$.
2. Tính $AB$ rồi $R$.

**Lời giải**

Vì $AB$ là đường kính nên tâm $I$ của mặt cầu là trung điểm của $AB$ và bán kính là $R=\dfrac{AB}{2}$.

Toạ độ trung điểm của $AB$ là
$$I\left(\frac{2+0}{2}; \frac{-1+3}{2}; \frac{3+(-1)}{2}\right)=I(1; 1; 1).$$

Ta có $\overrightarrow{AB}=(-2; 4; -4)$, nên
$$AB=\sqrt{(-2)^2+4^2+(-4)^2}=\sqrt{4+16+16}=6.$$
Suy ra $R=\dfrac62=3$.

Vậy mặt cầu có phương trình $(x-1)^2+(y-1)^2+(z-1)^2=9$.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Sai dấu khi thay điểm.**

**Dễ nhầm.** Mặt phẳng qua $M(1; -2; 3)$ với $\vec{n}=(2; -1; 4)$ viết thành $2(x-1)-(y-2)+4(z-3)=0$.

**Vì sao?** $y-y_0=y-(-2)=y+2$.

**Sửa lại.** $2(x-1)-(y+2)+4(z-3)=0$.
:::

:::warning
**Sai dấu toạ độ tâm.**

**Dễ nhầm.** $(x+1)^2+(y-2)^2+z^2=9$ có tâm $(1; -2; 0)$.

**Vì sao?** $x+1=x-(-1)$.

**Sửa lại.** Tâm $I(-1; 2; 0)$.
:::

:::warning
**Quên $D$ hoặc quên căn trong công thức khoảng cách.**

**Dễ nhầm.** $d(M, (ABC))=\dfrac{|6+6+6|}{3}=6$ hoặc $\dfrac{12}{9}$.

**Vì sao?** Tử số là cả vế trái $Ax_0+By_0+Cz_0+D$, mẫu số là $\sqrt{A^2+B^2+C^2}$.

**Sửa lại.** $\dfrac{12}{3}=4$.
:::

:::warning
**Nhầm $R$ với $R^2$.**

**Dễ nhầm.** Mặt cầu tâm $I(1; -2; 3)$, bán kính $4$ là $(x-1)^2+(y+2)^2+(z-3)^2=4$.

**Vì sao?** Vế phải là bình phương của bán kính, không phải chính bán kính.

**Sửa lại.** Vế phải là $R^2=16$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Thế tọa độ một điểm đã biết vào phương trình vừa lập. Sau đó kiểm tra riêng hướng của đường thẳng hoặc vectơ pháp tuyến của mặt phẳng.

### Nhận biết

:::exercise Nhận biết
Viết phương trình mặt phẳng đi qua $M(2; 1; -1)$ và có vectơ pháp tuyến $\vec{n}=(1; -3; 2)$.

::hint
**Kiến thức:** $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$.

**Các bước gợi ý**
1. Thay $x_0=2$, $y_0=1$, $z_0=-1$ và $A=1$, $B=-3$, $C=2$.
2. Khai triển và rút gọn.

::solution
Mặt phẳng đi qua điểm $M\left(x_0; y_0; z_0\right)$ và có vectơ pháp tuyến $\vec{n}=(a; b; c)$ có phương trình
$$a\left(x-x_0\right)+b\left(y-y_0\right)+c\left(z-z_0\right)=0.$$

Thay $M(2; 1; -1)$ và $\vec{n}=(1; -3; 2)$ vào, ta được
$$\begin{aligned}1\cdot(x-2)-3(y-1)+2(z+1)&=0\\ x-2-3y+3+2z+2&=0\\ x-3y+2z+3&=0.\end{aligned}$$

Kiểm tra: thay toạ độ $M$ vào vế trái, ta có $2-3\cdot1+2\cdot(-1)+3=2-3-2+3=0$ (thoả mãn).

Vậy phương trình mặt phẳng cần tìm là $x-3y+2z+3=0$.
:::

:::exercise Nhận biết
Viết phương trình mặt cầu tâm $I(-1; 2; 0)$, bán kính $3$. Điểm $A(1; 3; 2)$ nằm trong, trên hay ngoài mặt cầu?

::hint
**Kiến thức:** $(x-a)^2+(y-b)^2+(z-c)^2=R^2$; so sánh $IA$ với $R$.

**Các bước gợi ý**
1. Thay $a=-1$, $b=2$, $c=0$, $R=3$.
2. Tính $IA^2$.

::solution
Phương trình mặt cầu tâm $I(a; b; c)$, bán kính $R$ là
$$(x-a)^2+(y-b)^2+(z-c)^2=R^2.$$

Với tâm $I(-1; 2; 0)$ và $R=3$, ta có
$$(x+1)^2+(y-2)^2+z^2=9.$$

Để xét vị trí của điểm $A(1; 3; 2)$ đối với mặt cầu, ta so sánh $IA$ với $R$. Ta có $\overrightarrow{IA}=(2; 1; 2)$, nên
$$IA^2=2^2+1^2+2^2=9=R^2.$$

Suy ra $IA=R$ (vì $IA>0$ và $R>0$). Do đó $A$ nằm trên mặt cầu.

Vậy mặt cầu có phương trình $(x+1)^2+(y-2)^2+z^2=9$ và điểm $A$ nằm trên mặt cầu.
:::

### Thông hiểu

:::exercise Thông hiểu
Viết phương trình tham số của đường thẳng đi qua $A(2; -1; 3)$ và có vectơ chỉ phương $\vec{u}=(1; 4; -2)$. Tìm điểm ứng với $t=-1$ và kiểm tra xem $B(4; 7; -1)$ có thuộc đường thẳng không.

::hint
**Kiến thức:** $x=x_0+at$, $y=y_0+bt$, $z=z_0+ct$.

**Các bước gợi ý**
1. Viết phương trình tham số.
2. Thay $t=-1$.
3. Tìm $t$ từ hoành độ của $B$ rồi kiểm tra hai toạ độ còn lại.

::solution
Đường thẳng đi qua $A(2; -1; 3)$ và có vectơ chỉ phương $\vec{u}=(1; 4; -2)$ nên có phương trình tham số
$$\begin{cases}x=2+t\\ y=-1+4t\\ z=3-2t\end{cases}\quad(t\in\mathbb{R}).$$

Với $t=-1$ ta có $x=2-1=1$, $y=-1-4=-5$, $z=3+2=5$. Vậy điểm ứng với $t=-1$ là $(1; -5; 5)$.

Để kiểm tra $B(4; 7; -1)$, ta tìm $t$ từ toạ độ $x$: $2+t=4$, suy ra $t=2$. Thay $t=2$ vào hai phương trình còn lại:
$$y=-1+4\cdot2=7,\qquad z=3-2\cdot2=-1.$$

Các giá trị này trùng với toạ độ $y$, $z$ của $B$.

Vậy điểm ứng với $t=-1$ là $(1; -5; 5)$ và $B$ thuộc đường thẳng (ứng với $t=2$).
:::

:::exercise Thông hiểu
Tính góc giữa $d_1: x=1+t$, $y=2t$, $z=-t$ và $d_2: \dfrac{x-1}{2}=\dfrac{y}{-1}=\dfrac{z+3}{1}$ (làm tròn đến hàng phần mười của độ).

::hint
**Kiến thức:** $\cos\varphi=\dfrac{|\vec{u}_1\cdot\vec{u}_2|}{|\vec{u}_1||\vec{u}_2|}$.

**Các bước gợi ý**
1. Đọc $\vec{u}_1=(1; 2; -1)$, $\vec{u}_2=(2; -1; 1)$.
2. Tính tích vô hướng và hai độ dài.

::solution
Gọi $\varphi$ là góc giữa hai đường thẳng $d_1$ và $d_2$.

Đường thẳng $d_1$ có vectơ chỉ phương $\vec{u}_1=(1; 2; -1)$, đường thẳng $d_2$ có vectơ chỉ phương $\vec{u}_2=(2; -1; 1)$.

Ta có
$$\vec{u}_1\cdot\vec{u}_2=1\cdot2+2\cdot(-1)+(-1)\cdot1=-1,\qquad|\vec{u}_1|=\sqrt{1+4+1}=\sqrt6,\qquad|\vec{u}_2|=\sqrt{4+1+1}=\sqrt6.$$

Áp dụng công thức $\cos\varphi=\dfrac{|\vec{u}_1\cdot\vec{u}_2|}{|\vec{u}_1|\cdot|\vec{u}_2|}$ (góc giữa hai đường thẳng không vượt quá $90^\circ$ nên lấy giá trị tuyệt đối), ta được
$$\cos\varphi=\frac{|-1|}{\sqrt6\cdot\sqrt6}=\frac16.$$

Suy ra $\varphi\approx80{,}4^\circ$.

Vậy góc giữa $d_1$ và $d_2$ khoảng $80{,}4^\circ$.
:::

:::exercise Thông hiểu
Viết phương trình đường thẳng $d$ đi qua $M(1; -1; 2)$ và vuông góc với $(P): 2x-y+3z+5=0$. Tìm giao điểm của $d$ và $(P)$.

::hint
**Kiến thức:** $d\perp(P)$ thì $\vec{u}_d=\vec{n}_P$; giao điểm: thay phương trình tham số vào $(P)$.

**Các bước gợi ý**
1. Viết $d$ với $\vec{u}=(2; -1; 3)$.
2. Thay vào $(P)$, giải $t$.

::solution
Vì $d$ vuông góc với $(P): 2x-y+3z+5=0$ nên $d$ nhận vectơ pháp tuyến $\vec{n}_P=(2; -1; 3)$ của $(P)$ làm vectơ chỉ phương. Đường thẳng $d$ đi qua $M(1; -1; 2)$ nên có phương trình
$$d:\ \begin{cases}x=1+2t\\ y=-1-t\\ z=2+3t\end{cases}\quad(t\in\mathbb{R}).$$

Giao điểm của $d$ và $(P)$ ứng với giá trị $t$ thoả mãn phương trình của $(P)$. Thay toạ độ theo $t$ vào $(P)$, ta được
$$2(1+2t)-(-1-t)+3(2+3t)+5=14+14t=0\iff t=-1.$$

Thay $t=-1$ vào phương trình của $d$: $x=1-2=-1$, $y=-1+1=0$, $z=2-3=-1$.

Vậy giao điểm của $d$ và $(P)$ là $(-1; 0; -1)$.
:::

### Vận dụng

:::exercise Vận dụng
Tính góc giữa đường thẳng $\Delta: \dfrac{x-1}{2}=\dfrac{y+1}{-2}=\dfrac{z}{1}$ và mặt phẳng $(Oxy)$ (làm tròn đến hàng phần mười của độ).

::hint
**Kiến thức:** $(Oxy)$ có vectơ pháp tuyến $\vec{k}=(0; 0; 1)$.

**Các bước gợi ý**
1. $\vec{u}=(2; -2; 1)$, $|\vec{u}|=3$.
2. Tính $\sin\varphi$.

::solution
Gọi $\varphi$ là góc giữa đường thẳng $\Delta$ và mặt phẳng $(Oxy)$.

Đường thẳng $\Delta$ có vectơ chỉ phương $\vec{u}=(2; -2; 1)$. Mặt phẳng $(Oxy)$ có phương trình $z=0$ nên có vectơ pháp tuyến $\vec{k}=(0; 0; 1)$.

Ta có
$$\vec{u}\cdot\vec{k}=1,\qquad|\vec{u}|=\sqrt{4+4+1}=3,\qquad|\vec{k}|=1.$$

Áp dụng công thức $\sin\varphi=\dfrac{|\vec{u}\cdot\vec{k}|}{|\vec{u}|\cdot|\vec{k}|}$, ta được
$$\sin\varphi=\frac{|1|}{3\cdot1}=\frac13.$$

Suy ra $\varphi\approx19{,}5^\circ$.

Vậy góc giữa đường thẳng $\Delta$ và mặt phẳng $(Oxy)$ khoảng $19{,}5^\circ$.
:::

:::exercise Vận dụng
Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $1$, đặt $A(0; 0; 0)$, $B(1; 0; 0)$, $D(0; 1; 0)$, $A'(0; 0; 1)$. Mỗi khẳng định sau đúng hay sai?

a) Góc giữa hai đường thẳng $AC$ và $B'D'$ bằng $90^\circ$.

b) Góc giữa đường thẳng $A'C$ và mặt phẳng $(ABCD)$ bằng $45^\circ$.

c) Góc $\varphi$ giữa mặt phẳng $(A'BD)$ và mặt phẳng $(ABCD)$ thoả mãn $\cos\varphi=\dfrac{1}{\sqrt3}$.

d) Góc giữa hai đường thẳng $AC'$ và $BD$ bằng $60^\circ$.

::hint
**Kiến thức:** ba công thức góc; $(A'BD): x+y+z-1=0$ (phương trình theo đoạn chắn).

**Các bước gợi ý**
1. Viết toạ độ các vectơ $\overrightarrow{AC}$, $\overrightarrow{B'D'}$, $\overrightarrow{A'C}$, $\overrightarrow{AC'}$, $\overrightarrow{BD}$.
2. Áp dụng đúng công thức cho từng loại góc.

::solution
Từ $A(0; 0; 0)$, $B(1; 0; 0)$, $D(0; 1; 0)$, $A'(0; 0; 1)$ và cạnh hình lập phương bằng $1$, ta tìm được $C(1; 1; 0)$, $B'(1; 0; 1)$, $D'(0; 1; 1)$, $C'(1; 1; 1)$.

a) **Đúng.** Ta có $\overrightarrow{AC}=(1; 1; 0)$ và $\overrightarrow{B'D'}=(-1; 1; 0)$. Khi đó $\overrightarrow{AC}\cdot\overrightarrow{B'D'}=-1+1+0=0$ nên $AC\perp B'D'$, tức là góc giữa hai đường thẳng bằng $90^\circ$.

b) **Sai.** Ta có $\overrightarrow{A'C}=(1; 1; -1)$, $|\overrightarrow{A'C}|=\sqrt3$. Mặt phẳng $(ABCD)$ có vectơ pháp tuyến $\vec{k}=(0; 0; 1)$. Gọi $\varphi$ là góc giữa $A'C$ và $(ABCD)$, ta có
$$\sin\varphi=\frac{|-1|}{\sqrt3\cdot1}=\frac1{\sqrt3},$$
suy ra $\varphi\approx35{,}3^\circ\neq45^\circ$.

c) **Đúng.** Mặt phẳng $(A'BD)$ đi qua $A'(0; 0; 1)$, $B(1; 0; 0)$, $D(0; 1; 0)$ nên có phương trình $x+y+z-1=0$ và vectơ pháp tuyến $\vec{n}=(1; 1; 1)$. Mặt phẳng $(ABCD)$ có vectơ pháp tuyến $\vec{k}=(0; 0; 1)$. Do đó
$$\cos\varphi=\frac{|\vec{n}\cdot\vec{k}|}{|\vec{n}|\cdot|\vec{k}|}=\frac{1}{\sqrt3\cdot1}=\frac1{\sqrt3}.$$

d) **Sai.** Ta có $\overrightarrow{AC'}=(1; 1; 1)$ và $\overrightarrow{BD}=(-1; 1; 0)$. Khi đó $\overrightarrow{AC'}\cdot\overrightarrow{BD}=-1+1+0=0$ nên $AC'\perp BD$, tức là góc giữa hai đường thẳng bằng $90^\circ$, không phải $60^\circ$.

Vậy các mệnh đề a), c) đúng; các mệnh đề b), d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

:::exercise Vận dụng
Xét vị trí của hai đường thẳng $d_1: x=1+t$, $y=1-t$, $z=2t$ và $d_2: x=1+2s$, $y=-2+s$, $z=5-s$. Nếu chúng cắt nhau, tìm giao điểm.

::hint
**Kiến thức:** vectơ chỉ phương không cùng phương thì giải hệ theo $t$, $s$.

**Các bước gợi ý**
1. So sánh $(1; -1; 2)$ và $(2; 1; -1)$.
2. Giải hai phương trình đầu, rồi thử phương trình thứ ba.

::solution
Đường thẳng $d_1$ có vectơ chỉ phương $\vec{u}_1=(1; -1; 2)$, đường thẳng $d_2$ có vectơ chỉ phương $\vec{u}_2=(2; 1; -1)$. Vì $\dfrac12\ne\dfrac{-1}{1}$ nên hai vectơ không cùng phương, do đó $d_1$ và $d_2$ không song song, cũng không trùng nhau.

Để tìm giao điểm (nếu có), ta giải hệ ba phương trình theo ẩn $t$, $s$ bằng cách cho các toạ độ bằng nhau:
$$\begin{cases}1+t=1+2s\\ 1-t=-2+s\\ 2t=5-s.\end{cases}$$

Từ phương trình đầu ta có $t=2s$. Thay vào phương trình thứ hai: $1-2s=-2+s\iff3s=3\iff s=1$, suy ra $t=2$.

Thay $t=2$, $s=1$ vào phương trình thứ ba: $2\cdot2=4$ và $5-1=4$, đẳng thức đúng. Hệ có nghiệm duy nhất $(t; s)=(2; 1)$ nên hai đường thẳng cắt nhau.

Thay $t=2$ vào $d_1$: $x=1+2=3$, $y=1-2=-1$, $z=2\cdot2=4$. (Thay $s=1$ vào $d_2$ cũng được $(3; -1; 4)$.)

Vậy $d_1$ và $d_2$ cắt nhau tại điểm $(3; -1; 4)$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Cho hình chóp $S.ABCD$ có đáy là hình chữ nhật, $AB=3$, $AD=4$, $SA$ vuông góc với đáy và $SA=5$. Tính góc giữa $SC$ và mặt đáy, góc giữa $SC$ và mặt phẳng $(SAB)$ (làm tròn đến hàng phần mười của độ).

::hint
**Kiến thức:** đặt $A$ ở gốc; $(ABCD)$ là $(Oxy)$, $(SAB)$ là $(Ozx): y=0$.

**Các bước gợi ý**
1. $B(3; 0; 0)$, $D(0; 4; 0)$, $S(0; 0; 5)$, $C(3; 4; 0)$.
2. $\overrightarrow{SC}=(3; 4; -5)$; dùng $\sin\varphi$ với $(0; 0; 1)$ và $(0; 1; 0)$.

::solution
Vì $SA$ vuông góc với đáy và đáy là hình chữ nhật nên ta chọn hệ toạ độ $A(0; 0; 0)$, $B(3; 0; 0)$, $D(0; 4; 0)$, $S(0; 0; 5)$. Khi đó $C(3; 4; 0)$ và $\overrightarrow{SC}=(3; 4; -5)$.

Ta có $|\overrightarrow{SC}|=\sqrt{9+16+25}=\sqrt{50}=5\sqrt2$.

Góc giữa $SC$ và mặt đáy. Mặt đáy $(ABCD)$ có phương trình $z=0$ nên có vectơ pháp tuyến $\vec{k}=(0; 0; 1)$. Gọi $\varphi_1$ là góc cần tìm, ta có
$$\sin\varphi_1=\frac{|\overrightarrow{SC}\cdot\vec{k}|}{|\overrightarrow{SC}|\cdot|\vec{k}|}=\frac{5}{5\sqrt2}=\frac{\sqrt2}{2},$$
suy ra $\varphi_1=45^\circ$.

Góc giữa $SC$ và mặt phẳng $(SAB)$. Mặt phẳng $(SAB)$ chứa $A$, $B$, $S$ đều có tung độ bằng $0$ nên có phương trình $y=0$ và vectơ pháp tuyến $\vec{j}=(0; 1; 0)$. Gọi $\varphi_2$ là góc cần tìm, ta có
$$\sin\varphi_2=\frac{|\overrightarrow{SC}\cdot\vec{j}|}{|\overrightarrow{SC}|\cdot|\vec{j}|}=\frac{4}{5\sqrt2}\approx0{,}566,$$
suy ra $\varphi_2\approx34{,}4^\circ$.

Vậy góc giữa $SC$ và mặt đáy bằng $45^\circ$, góc giữa $SC$ và mặt phẳng $(SAB)$ khoảng $34{,}4^\circ$.
:::

:::exercise Vận dụng cao
Tìm mặt phẳng qua $A(1,0,0),B(0,2,0),C(0,0,3)$ và $d(O,(ABC))$.
::hint
Tính $\vec{AB}\times\vec{AC}$ rồi dùng công thức khoảng cách.
::solution
$\vec{AB}\times\vec{AC}=(6,3,2)$, nên $(ABC):6x+3y+2z-6=0$. $d=6/\sqrt{49}=6/7$. Kiểm tra A, B, C đều thỏa phương trình.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Phương trình mặt phẳng](lesson:plane-equation)
- [Phương trình đường thẳng trong không gian](lesson:line-equation-space)
- [Công thức tính góc trong không gian](lesson:angle-formulas-space)
- [Phương trình mặt cầu](lesson:sphere-equation)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:coordinates-space). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
