---
title: Toạ độ trong mặt phẳng
slug: toa-do-mat-phang-lop-10
grade: 10
chapter: coordinate-geometry
description: Tóm tắt lí thuyết đường thẳng, đường tròn và ba đường conic lớp 10, bảy dạng toán có lời giải mẫu và bài luyện tập có lời giải.
minutes: 150
---

:::goals
- Viết phương trình tham số và phương trình tổng quát của đường thẳng từ các dữ kiện thường gặp.
- Xét vị trí tương đối, tính góc giữa hai đường thẳng và khoảng cách từ một điểm đến một đường thẳng.
- Nhận dạng phương trình đường tròn, tìm tâm, bán kính, viết phương trình đường tròn và tiếp tuyến.
- Đọc tiêu điểm, đỉnh, độ dài các trục từ phương trình chính tắc của elip, hypebol, parabol và viết phương trình chính tắc từ dữ kiện.
- Dùng toạ độ để giải bài toán thực tế về đường đi, vùng phủ sóng, cổng vòm và gương parabol.
:::

Một con tàu đi thẳng ngang qua ngọn hải đăng. Tàu có lọt vào vùng radar không, và ở trong đó bao lâu? Câu hỏi ấy nghe như chuyện của người đi biển, nhưng khi đặt một hệ trục toạ độ lên mặt biển, nó chỉ còn là một phương trình đường thẳng, một phương trình đường tròn và vài phép tính. Đó là sức mạnh của chương này: biến hình vẽ thành con số, để không cần vẽ thật chính xác mà vẫn trả lời chắc chắn.

Cẩm nang gom cả chương vào một chỗ. Bạn đọc phần Kiến thức cần nhớ trước, chú ý những dòng giải thích vì sao công thức đúng. Sau đó đi qua từng dạng toán: đọc phương pháp, theo dõi ví dụ thật chậm, nhất là cách trình bày. Cuối cùng là phần luyện tập: hãy tự làm ra giấy, chỉ mở gợi ý khi thật sự bí, và chỉ mở lời giải khi đã có đáp số của riêng mình.

## Kiến thức cần nhớ

### 1. Phương trình đường thẳng

:::definition Vectơ chỉ phương và vectơ pháp tuyến
- **Vectơ chỉ phương** của đường thẳng $\Delta$ là vectơ $\vec{u}\neq\vec{0}$ có giá song song hoặc trùng với $\Delta$.
- **Vectơ pháp tuyến** của $\Delta$ là vectơ $\vec{n}\neq\vec{0}$ có giá vuông góc với $\Delta$.
- Nếu $\vec{u}=(a; b)$ thì $\vec{n}=(-b; a)$ (hoặc $(b; -a)$) là một vectơ pháp tuyến. Nhân một vectơ chỉ phương (pháp tuyến) với một số khác $0$, ta vẫn được vectơ chỉ phương (pháp tuyến).
:::

Đường thẳng $\Delta$ đi qua điểm $M_0(x_0; y_0)$:

| Dạng | Cần biết | Phương trình |
|---|---|---|
| tham số | $\vec{u}=(a; b)$ | $\begin{cases}x=x_0+at\\ y=y_0+bt\end{cases}$ $(t\in\mathbb{R})$ |
| tổng quát | $\vec{n}=(A; B)$ | $A(x-x_0)+B(y-y_0)=0$, tức $Ax+By+C=0$ |
| hệ số góc | hệ số góc $k$ | $y=k(x-x_0)+y_0$ |

Vì sao dạng tổng quát đúng? Điểm $M(x; y)$ thuộc $\Delta$ khi và chỉ khi $\overrightarrow{M_0M}=(x-x_0; y-y_0)$ vuông góc với $\vec{n}$, tức là $\vec{n}\cdot\overrightarrow{M_0M}=0$. Ngược lại, đường thẳng $Ax+By+C=0$ luôn nhận $\vec{n}=(A; B)$ làm vectơ pháp tuyến và $\vec{u}=(-B; A)$ làm vectơ chỉ phương; nếu $B\neq0$ thì hệ số góc là $k=-\dfrac{A}{B}$.

Đường thẳng qua hai điểm $A$, $B$ nhận $\overrightarrow{AB}$ làm vectơ chỉ phương. Hai đường thẳng song song có chung vectơ chỉ phương và vectơ pháp tuyến; nếu $d\perp\Delta$ thì vectơ chỉ phương của $d$ là vectơ pháp tuyến của $\Delta$.

### 2. Vị trí tương đối, góc và khoảng cách

:::theorem Vị trí tương đối của hai đường thẳng
Cho $d_1: a_1x+b_1y+c_1=0$ và $d_2: a_2x+b_2y+c_2=0$ với $\vec{n}_1=(a_1; b_1)$, $\vec{n}_2=(a_2; b_2)$.
- $d_1$ cắt $d_2$ $\Leftrightarrow$ $\vec{n}_1$, $\vec{n}_2$ không cùng phương ($a_1b_2-a_2b_1\neq0$). Toạ độ giao điểm là nghiệm của hệ gồm hai phương trình.
- $d_1\parallel d_2$ $\Leftrightarrow$ $\vec{n}_1$, $\vec{n}_2$ cùng phương và hệ vô nghiệm.
- $d_1\equiv d_2$ $\Leftrightarrow$ hai phương trình tỉ lệ (hệ có vô số nghiệm).
:::

:::theorem Góc và khoảng cách
- Góc $\varphi$ giữa hai đường thẳng ($0^\circ\le\varphi\le90^\circ$):
$$\cos\varphi=\frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1|\cdot|\vec{n}_2|}=\frac{|a_1a_2+b_1b_2|}{\sqrt{a_1^2+b_1^2}\cdot\sqrt{a_2^2+b_2^2}}.$$
Có thể dùng hai vectơ chỉ phương thay cho hai vectơ pháp tuyến. $d_1\perp d_2\Leftrightarrow a_1a_2+b_1b_2=0$.
- Khoảng cách từ $M_0(x_0; y_0)$ đến $\Delta: ax+by+c=0$:
$$d(M_0, \Delta)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.$$
:::

Dấu giá trị tuyệt đối trong công thức góc có lí do: hai vectơ pháp tuyến có thể tạo với nhau góc $\varphi$ hoặc $180^\circ-\varphi$ tuỳ chiều ta chọn, mà góc giữa hai đường thẳng thì không tù. Khoảng cách giữa hai đường thẳng song song bằng khoảng cách từ một điểm bất kì của đường này đến đường kia.

### 3. Đường tròn

:::definition Phương trình đường tròn
Đường tròn tâm $I(a; b)$, bán kính $R>0$ có phương trình
$$(x-a)^2+(y-b)^2=R^2.$$
Phương trình $x^2+y^2-2ax-2by+c=0$ là phương trình đường tròn khi và chỉ khi $a^2+b^2-c>0$; khi đó tâm là $I(a; b)$ và $R=\sqrt{a^2+b^2-c}$.
:::

Điều kiện $a^2+b^2-c>0$ đến từ việc đưa về dạng $(x-a)^2+(y-b)^2=a^2+b^2-c$: vế trái không âm, nên vế phải phải dương thì mới có một đường tròn thật sự.

:::theorem Tiếp tuyến và vị trí của đường thẳng với đường tròn
- Tiếp tuyến của đường tròn tâm $I(a; b)$ tại điểm $M_0(x_0; y_0)$ thuộc đường tròn nhận $\overrightarrow{IM_0}$ làm vectơ pháp tuyến:
$$(x_0-a)(x-x_0)+(y_0-b)(y-y_0)=0.$$
- Với $d=d(I, \Delta)$: $\Delta$ cắt đường tròn tại hai điểm khi $d<R$, tiếp xúc khi $d=R$, không có điểm chung khi $d>R$.
- Khi $d<R$, dây cung chắn trên $\Delta$ dài $2\sqrt{R^2-d^2}$.
:::

### 4. Ba đường conic

Cho hai điểm $F_1$, $F_2$ với $F_1F_2=2c$ (**tiêu cự**). Elip và hypebol được định nghĩa bằng tổng và hiệu khoảng cách đến hai tiêu điểm; parabol được định nghĩa bằng một tiêu điểm $F$ và một **đường chuẩn** $\Delta$ không đi qua $F$.

| | Elip | Hypebol | Parabol |
|---|---|---|---|
| định nghĩa | $MF_1+MF_2=2a$ $(a>c)$ | $\lvert MF_1-MF_2\rvert=2a$ $(a<c)$ | $MF=d(M, \Delta)$ |
| phương trình chính tắc | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$ | $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ $(a, b>0)$ | $y^2=2px$ $(p>0)$ |
| hệ thức | $c^2=a^2-b^2$ | $c^2=a^2+b^2$ | |
| tiêu điểm | $(\pm c; 0)$ | $(\pm c; 0)$ | $F\left(\dfrac p2; 0\right)$ |
| đỉnh | $(\pm a; 0)$, $(0; \pm b)$ | $(\pm a; 0)$ | $O(0; 0)$ |
| yếu tố khác | trục lớn $2a$, trục nhỏ $2b$ | tiệm cận $y=\pm\dfrac bax$ | đường chuẩn $x=-\dfrac p2$ |

Elip và hypebol nhận cả $Ox$ và $Oy$ làm trục đối xứng; parabol $y^2=2px$ nhận $Ox$ làm trục đối xứng. Với điểm $M(x; y)$ thuộc elip, ta có **bán kính qua tiêu**
$$MF_1=a+\frac cax,\qquad MF_2=a-\frac cax;$$
với $M(x; y)$ thuộc parabol, $MF=x+\dfrac p2$ (vì $MF$ bằng khoảng cách từ $M$ đến đường chuẩn).

Muốn nhận dạng một đường conic, bạn đưa phương trình về dạng vế phải bằng $1$ (với elip, hypebol) rồi mới đọc $a^2$, $b^2$.

## Các dạng toán thường gặp

### Dạng 1. Viết phương trình đường thẳng

**Phương pháp.**
1. Tìm một điểm mà đường thẳng đi qua.
2. Tìm một vectơ chỉ phương $\vec{u}$ (để viết phương trình tham số) hoặc một vectơ pháp tuyến $\vec{n}$ (để viết phương trình tổng quát); chuyển qua lại bằng $\vec{u}=(a; b)\Rightarrow\vec{n}=(-b; a)$.
3. Song song: giữ nguyên vectơ chỉ phương, vectơ pháp tuyến. Vuông góc: vectơ chỉ phương của đường này là vectơ pháp tuyến của đường kia.

:::example Các đường thẳng trong tam giác
Cho tam giác $ABC$ có $A(1; 3)$, $B(-1; -1)$, $C(5; 1)$.

a) Viết phương trình tham số của đường thẳng $BC$.

b) Viết phương trình tổng quát của đường cao $AH$ của tam giác.

c) Viết phương trình tổng quát của đường thẳng $d$ đi qua $A$ và song song với $BC$.

**Lời giải.** Ta có $\overrightarrow{BC}=(6; 2)=2(3; 1)$, nên $\vec{u}=(3; 1)$ là một vectơ chỉ phương của $BC$.

a) Đường thẳng $BC$ đi qua $B(-1; -1)$ và có vectơ chỉ phương $\vec{u}=(3; 1)$, nên có phương trình tham số
$$\begin{cases}x=-1+3t\\ y=-1+t\end{cases}\quad(t\in\mathbb{R}).$$

b) Đường cao $AH$ vuông góc với $BC$, nên nhận $\vec{u}=(3; 1)$ làm vectơ pháp tuyến. Đường cao đi qua $A(1; 3)$, nên có phương trình
$$3(x-1)+1\cdot(y-3)=0\iff 3x+y-6=0.$$

c) Đường thẳng $BC$ có vectơ pháp tuyến $(1; -3)$. Vì $d\parallel BC$ nên $d$ cũng nhận $\vec{n}=(1; -3)$ làm vectơ pháp tuyến. Đường thẳng $d$ đi qua $A(1; 3)$, nên có phương trình
$$1\cdot(x-1)-3(y-3)=0\iff x-3y+8=0.$$

Vậy $BC: \begin{cases}x=-1+3t\\ y=-1+t\end{cases}$, đường cao $AH: 3x+y-6=0$ và $d: x-3y+8=0$.
:::

:::warning Nhầm vectơ chỉ phương với vectơ pháp tuyến
Từ $\vec{u}=(3; 1)$, nhiều bạn viết ngay $3(x-x_0)+(y-y_0)=0$ cho chính đường thẳng có vectơ chỉ phương $\vec{u}$. Phương trình tổng quát cần vectơ **pháp tuyến**, nên phải đổi sang $\vec{n}=(1; -3)$ trước. Mỗi khi viết, bạn tự hỏi: vectơ mình đang cầm song song hay vuông góc với đường thẳng?
:::

### Dạng 2. Vị trí tương đối và góc giữa hai đường thẳng

**Phương pháp.**
1. Đưa hai đường thẳng về dạng tổng quát (hoặc thay phương trình tham số của đường này vào phương trình của đường kia).
2. So sánh hai vectơ pháp tuyến; nếu cần toạ độ giao điểm thì giải hệ.
3. Tính góc bằng công thức $\cos\varphi$; vuông góc khi tích vô hướng hai vectơ pháp tuyến bằng $0$.

:::example Giao điểm, góc và tham số
Cho hai đường thẳng $d_1: x-2y+5=0$ và $d_2: \begin{cases}x=2+t\\ y=1+3t\end{cases}$.

a) Chứng minh $d_1$ và $d_2$ cắt nhau, tìm toạ độ giao điểm và tính góc giữa chúng.

b) Tìm $m$ để đường thẳng $d_3: mx+y-1=0$ vuông góc với $d_1$; song song với $d_1$.

**Lời giải.** a) Thay $x=2+t$, $y=1+3t$ vào phương trình của $d_1$, ta được
$$(2+t)-2(1+3t)+5=0\iff -5t+5=0\iff t=1.$$
Phương trình có đúng một nghiệm, nên $d_1$ và $d_2$ cắt nhau tại điểm ứng với $t=1$, tức là $(3; 4)$.

Đường thẳng $d_2$ có vectơ chỉ phương $(1; 3)$, nên có vectơ pháp tuyến $\vec{n}_2=(3; -1)$; còn $\vec{n}_1=(1; -2)$. Ta có
$$\cos\varphi=\frac{|1\cdot3+(-2)\cdot(-1)|}{\sqrt{1+4}\cdot\sqrt{9+1}}=\frac{5}{\sqrt{50}}=\frac{\sqrt2}{2},$$
suy ra $\varphi=45^\circ$.

b) Đường thẳng $d_3$ có vectơ pháp tuyến $\vec{n}_3=(m; 1)$.

$d_3\perp d_1\iff\vec{n}_1\cdot\vec{n}_3=0\iff m-2=0\iff m=2$.

Nếu $d_3\parallel d_1$ thì $\vec{n}_3$ cùng phương với $\vec{n}_1$: $\dfrac{m}{1}=\dfrac{1}{-2}$, tức là $m=-\dfrac12$. Khi đó $d_3: -\dfrac12x+y-1=0$, hay $x-2y+2=0$; phương trình này không tỉ lệ với $x-2y+5=0$, nên $d_3\parallel d_1$ (không trùng).

Vậy $d_1$ cắt $d_2$ tại $(3; 4)$ dưới góc $45^\circ$; $d_3\perp d_1$ khi $m=2$ và $d_3\parallel d_1$ khi $m=-\dfrac12$.
:::

:::warning Góc giữa hai đường thẳng không tù
Quên dấu giá trị tuyệt đối ở tử số, bạn có thể ra $\cos\varphi<0$ và một góc tù. Góc giữa hai đường thẳng luôn nằm trong $[0^\circ; 90^\circ]$.
:::

### Dạng 3. Khoảng cách từ một điểm đến một đường thẳng

**Phương pháp.**
1. Đưa đường thẳng về dạng tổng quát $ax+by+c=0$.
2. Thay toạ độ điểm vào vế trái, lấy giá trị tuyệt đối, chia cho $\sqrt{a^2+b^2}$.
3. Khi điểm chưa biết, gọi toạ độ theo một ẩn rồi giải phương trình chứa dấu giá trị tuyệt đối.

:::example Tìm điểm cách đường thẳng một khoảng cho trước
Cho đường thẳng $\Delta: 3x-4y+2=0$.

a) Tính khoảng cách từ điểm $A(2; -1)$ đến $\Delta$.

b) Tìm điểm $M$ trên trục $Oy$ sao cho $d(M, \Delta)=2$.

**Lời giải.** a) Theo công thức khoảng cách, ta có
$$d(A, \Delta)=\frac{|3\cdot2-4\cdot(-1)+2|}{\sqrt{3^2+(-4)^2}}=\frac{12}{5}.$$

b) Điểm $M$ thuộc $Oy$ nên $M(0; y)$. Ta có
$$d(M, \Delta)=\frac{|-4y+2|}{5}=2\iff|-4y+2|=10.$$
Suy ra $-4y+2=10$ hoặc $-4y+2=-10$, tức là $y=-2$ hoặc $y=3$.

Vậy $d(A, \Delta)=\dfrac{12}{5}$, và có hai điểm thoả mãn là $M(0; -2)$ và $M(0; 3)$.
:::

### Dạng 4. Phương trình đường tròn

**Phương pháp.**
1. Nhận dạng: đưa về $x^2+y^2-2ax-2by+c=0$ (hệ số của $x^2$, $y^2$ bằng $1$), kiểm tra $a^2+b^2-c>0$, rồi đọc tâm $I(a; b)$, $R=\sqrt{a^2+b^2-c}$.
2. Viết phương trình: tìm tâm và bán kính (tâm là trung điểm đường kính; bán kính bằng khoảng cách từ tâm đến tiếp tuyến...).
3. Biết ba điểm: thay vào dạng khai triển để được hệ ba ẩn $a$, $b$, $c$.

:::example Phương trình chứa tham số
Cho phương trình $x^2+y^2-4x+2y+m=0$ $(1)$.

a) Tìm $m$ để $(1)$ là phương trình đường tròn.

b) Với $m=-4$, tìm tâm và bán kính của đường tròn.

**Lời giải.** Đồng nhất $(1)$ với $x^2+y^2-2ax-2by+c=0$, ta có $-2a=-4$, $-2b=2$, $c=m$, tức là $a=2$, $b=-1$, $c=m$.

a) $(1)$ là phương trình đường tròn khi và chỉ khi
$$a^2+b^2-c>0\iff 4+1-m>0\iff m<5.$$

b) Với $m=-4$ (thoả mãn $m<5$), đường tròn có tâm $I(2; -1)$ và bán kính $R=\sqrt{4+1+4}=3$.

Vậy $(1)$ là phương trình đường tròn khi $m<5$; với $m=-4$, tâm là $I(2; -1)$ và $R=3$.
:::

:::example Đường tròn đi qua ba điểm
Viết phương trình đường tròn $(C)$ đi qua ba điểm $A(5; 5)$, $B(-2; 4)$, $C(2; -4)$.

**Lời giải.** Gọi phương trình của $(C)$ là $x^2+y^2-2ax-2by+c=0$ (điều kiện $a^2+b^2-c>0$). Thay toạ độ ba điểm, ta được hệ
$$\begin{cases}50-10a-10b+c=0\\ 20+4a-8b+c=0\\ 20-4a+8b+c=0.\end{cases}$$

Cộng hai phương trình cuối: $40+2c=0$, nên $c=-20$. Trừ hai phương trình cuối: $8a-16b=0$, nên $a=2b$.

Thay vào phương trình đầu: $50-20b-10b-20=0$, suy ra $b=1$, $a=2$.

Ta có $a^2+b^2-c=4+1+20=25>0$ (thoả mãn), nên tâm $I(2; 1)$, bán kính $R=5$.

Vậy $(C): (x-2)^2+(y-1)^2=25$.
:::

:::warning Sai dấu toạ độ tâm
Đường tròn $(x+2)^2+(y-3)^2=16$ có tâm $(-2; 3)$, không phải $(2; -3)$, vì $x+2=x-(-2)$. Cũng đừng quên vế phải là $R^2$: bán kính $2\sqrt2$ thì vế phải là $8$.
:::

### Dạng 5. Tiếp tuyến, vị trí của đường thẳng và đường tròn

**Phương pháp.**
1. Tiếp tuyến tại $M_0$ thuộc đường tròn: kiểm tra $M_0$ thuộc đường tròn, rồi lấy $\overrightarrow{IM_0}$ làm vectơ pháp tuyến.
2. Vị trí của $\Delta$ với đường tròn: tính $d=d(I, \Delta)$ rồi so sánh với $R$.
3. Tiếp tuyến song song (vuông góc) với một đường thẳng cho trước: viết dạng của tiếp tuyến theo một hệ số chưa biết, rồi giải $d(I, \Delta)=R$.

:::example Tiếp tuyến và dây cung
Cho đường tròn $(C): (x-2)^2+(y+1)^2=10$ và điểm $M(3; 2)$.

a) Viết phương trình tiếp tuyến của $(C)$ tại $M$.

b) Chứng minh đường thẳng $\Delta: x-3y+5=0$ tiếp xúc với $(C)$.

c) Tính độ dài dây cung mà $(C)$ chắn trên trục $Ox$.

**Lời giải.** Đường tròn $(C)$ có tâm $I(2; -1)$ và bán kính $R=\sqrt{10}$.

a) Ta có $(3-2)^2+(2+1)^2=1+9=10$, nên $M$ thuộc $(C)$. Tiếp tuyến tại $M$ nhận $\overrightarrow{IM}=(1; 3)$ làm vectơ pháp tuyến, nên có phương trình
$$1\cdot(x-3)+3(y-2)=0\iff x+3y-9=0.$$

b) Ta có
$$d(I, \Delta)=\frac{|2-3\cdot(-1)+5|}{\sqrt{1+9}}=\frac{10}{\sqrt{10}}=\sqrt{10}=R,$$
nên $\Delta$ tiếp xúc với $(C)$.

c) Trục $Ox$ có phương trình $y=0$, nên $d(I, Ox)=|-1|=1<R$. Độ dài dây cung là
$$2\sqrt{R^2-d^2}=2\sqrt{10-1}=6.$$

Vậy tiếp tuyến tại $M$ là $x+3y-9=0$, $\Delta$ tiếp xúc với $(C)$, và $(C)$ chắn trên $Ox$ một dây cung dài $6$.
:::

### Dạng 6. Elip, hypebol, parabol: nhận dạng và viết phương trình chính tắc

**Phương pháp.**
1. Đưa phương trình về dạng chính tắc (vế phải bằng $1$ với elip, hypebol; dạng $y^2=2px$ với parabol).
2. Đọc $a$, $b$ (hoặc $p$), rồi tính $c$ theo đúng hệ thức của từng đường: elip $c^2=a^2-b^2$, hypebol $c^2=a^2+b^2$.
3. Viết phương trình từ dữ kiện: dịch mỗi dữ kiện thành một phương trình với ẩn $a^2$, $b^2$ (hoặc $p$), giải ra rồi thay vào dạng chính tắc.

:::example Đọc các yếu tố của đường conic
Mỗi phương trình sau là của đường conic nào? Tìm tiêu điểm và đỉnh.

a) $16x^2-9y^2=144$.

b) $y^2=6x$.

c) $\dfrac{x^2}{36}+\dfrac{y^2}{20}=1$.

**Lời giải.** a) Chia hai vế cho $144$, ta được $\dfrac{x^2}{9}-\dfrac{y^2}{16}=1$. Đây là hypebol với $a=3$, $b=4$, nên $c^2=a^2+b^2=25$, $c=5$. Hypebol có tiêu điểm $(\pm5; 0)$, đỉnh $(\pm3; 0)$ và tiệm cận $y=\pm\dfrac43x$.

b) Đây là parabol với $2p=6$, tức $p=3$. Tiêu điểm là $F\left(\dfrac32; 0\right)$, đỉnh $O(0; 0)$, đường chuẩn $x=-\dfrac32$.

c) Đây là elip với $a=6$, $b=2\sqrt5$, nên $c^2=a^2-b^2=36-20=16$, $c=4$. Elip có tiêu điểm $(\pm4; 0)$, đỉnh $(\pm6; 0)$, $(0; \pm2\sqrt5)$.

Vậy a) là hypebol, b) là parabol, c) là elip, với các tiêu điểm và đỉnh như trên.
:::

:::example Viết phương trình chính tắc từ dữ kiện
Viết phương trình chính tắc của:

a) elip có tiêu cự bằng $8$ và đi qua điểm $(0; 3)$;

b) hypebol có một đỉnh là $(2; 0)$ và đi qua điểm $(4; 3)$;

c) parabol có đường chuẩn $x=-\dfrac52$.

**Lời giải.** a) Gọi elip là $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$. Tiêu cự $2c=8$ nên $c=4$. Thay $(0; 3)$ vào, ta được $\dfrac{9}{b^2}=1$, nên $b^2=9$. Suy ra $a^2=b^2+c^2=9+16=25$.

b) Gọi hypebol là $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$. Đỉnh $(2; 0)$ cho $a=2$. Thay $(4; 3)$ vào, ta được
$$\frac{16}{4}-\frac{9}{b^2}=1\iff\frac{9}{b^2}=3\iff b^2=3.$$

c) Gọi parabol là $y^2=2px$ $(p>0)$. Đường chuẩn $x=-\dfrac p2=-\dfrac52$ nên $p=5$.

Vậy a) $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$; b) $\dfrac{x^2}{4}-\dfrac{y^2}{3}=1$; c) $y^2=10x$.
:::

:::warning Lẫn hệ thức giữa $a$, $b$, $c$
Elip: $a$ lớn nhất, $c^2=a^2-b^2$. Hypebol: $c$ lớn nhất, $c^2=a^2+b^2$. Parabol: tiêu điểm ở $\dfrac p2$ chứ không phải ở $p$; chẳng hạn $y^2=8x$ có tiêu điểm $(2; 0)$.
:::

### Dạng 7. Bài toán thực tế

**Phương pháp.**
1. Chọn hệ trục toạ độ thuận tiện (thường đặt gốc tại tâm đối xứng hoặc tại đỉnh), ghi rõ đơn vị.
2. Dịch dữ kiện thành điểm, đường thẳng, đường tròn hay đường conic và viết phương trình.
3. Tính toán rồi trả lời câu hỏi bằng lời, có đơn vị.

:::example Xe tải qua đường hầm hình bán elip
Mặt cắt của một đường hầm là nửa elip, đáy rộng $20$ m, điểm cao nhất cao $8$ m so với mặt đường.

a) Chọn hệ trục toạ độ và viết phương trình elip chứa mặt cắt.

b) Tính chiều cao của đường hầm tại điểm trên mặt đường cách tâm đáy $6$ m.

c) Một xe tải có thùng xe cao $4{,}8$ m. Thành xe phía ngoài cách tâm đáy đường hầm nhiều nhất bao nhiêu mét thì xe đi qua được?

**Lời giải.** a) Đặt gốc toạ độ $O$ tại tâm đáy, trục $Ox$ dọc theo mặt đường, trục $Oy$ hướng lên, đơn vị mét. Elip có $2a=20$ và $b=8$, nên $a=10$, phương trình là
$$\frac{x^2}{100}+\frac{y^2}{64}=1\quad(y\ge0).$$

b) Thay $x=6$, ta được $\dfrac{y^2}{64}=1-\dfrac{36}{100}=\dfrac{16}{25}$, suy ra $y=8\cdot\dfrac45=6{,}4$.

c) Xe đi qua được khi tại vị trí thành xe phía ngoài, đường hầm cao ít nhất $4{,}8$ m. Thay $y=4{,}8$:
$$\frac{x^2}{100}=1-\frac{4{,}8^2}{64}=1-0{,}36=0{,}64\iff x^2=64\iff x=\pm8.$$
Chiều cao của đường hầm giảm dần khi đi ra xa tâm, nên cần $|x|\le8$.

Vậy elip là $\dfrac{x^2}{100}+\dfrac{y^2}{64}=1$; tại điểm cách tâm $6$ m đường hầm cao $6{,}4$ m; thành xe phía ngoài phải cách tâm đáy không quá $8$ m.
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Cho đường thẳng $d$ đi qua $A(2; -1)$ và có vectơ chỉ phương $\vec{u}=(3; 4)$.

a) Viết phương trình tham số và phương trình tổng quát của $d$.

b) Mỗi điểm $B(8; 7)$, $C(5; 2)$ có thuộc $d$ không?

::hint
**Kiến thức:** $\vec{u}=(a; b)$ thì $\vec{n}=(b; -a)$ là một vectơ pháp tuyến; điểm thuộc đường thẳng khi toạ độ của nó thoả mãn phương trình.

**Gợi ý các bước:**
1. Viết phương trình tham số từ $A$ và $\vec{u}$.
2. Đổi sang $\vec{n}=(4; -3)$ để viết phương trình tổng quát.
3. Thay toạ độ $B$, $C$ vào phương trình tổng quát.

::solution
a) Đường thẳng $d$ đi qua $A(2; -1)$, có vectơ chỉ phương $\vec{u}=(3; 4)$, nên có phương trình tham số $\begin{cases}x=2+3t\\ y=-1+4t\end{cases}$ $(t\in\mathbb{R})$.

Đường thẳng $d$ có vectơ pháp tuyến $\vec{n}=(4; -3)$, nên có phương trình tổng quát
$$4(x-2)-3(y+1)=0\iff 4x-3y-11=0.$$

b) Thay $B(8; 7)$: $4\cdot8-3\cdot7-11=0$, nên $B\in d$.

Thay $C(5; 2)$: $4\cdot5-3\cdot2-11=3\neq0$, nên $C\notin d$.

Vậy $d: \begin{cases}x=2+3t\\ y=-1+4t\end{cases}$, hay $4x-3y-11=0$; điểm $B$ thuộc $d$, điểm $C$ không thuộc $d$.

**Đáp số.** $4x-3y-11=0$; $B\in d$, $C\notin d$.
:::

:::exercise
Cho đường tròn $(C): x^2+y^2+4x-6y-12=0$.

a) Tìm tâm và bán kính của $(C)$.

b) Điểm $A(1; 7)$ nằm trong, nằm trên hay nằm ngoài $(C)$?

::hint
**Kiến thức:** $x^2+y^2-2ax-2by+c=0$ có tâm $(a; b)$, $R=\sqrt{a^2+b^2-c}$; so sánh $IA$ với $R$.

**Gợi ý các bước:**
1. Từ $-2a=4$, $-2b=-6$ tìm $a$, $b$; đọc $c$.
2. Tính $R$.
3. Tính $IA^2$ rồi so với $R^2$.

::solution
a) Đồng nhất với $x^2+y^2-2ax-2by+c=0$, ta có $a=-2$, $b=3$, $c=-12$. Ta có $a^2+b^2-c=4+9+12=25>0$, nên $(C)$ có tâm $I(-2; 3)$ và bán kính $R=5$.

b) Ta có $IA^2=(1+2)^2+(7-3)^2=9+16=25=R^2$, nên $IA=R$.

Vậy $(C)$ có tâm $I(-2; 3)$, bán kính $5$, và điểm $A$ nằm trên $(C)$.

**Đáp số.** $I(-2; 3)$, $R=5$; $A$ nằm trên $(C)$.
:::

:::exercise
Cho elip $(E): 4x^2+25y^2=100$. Tìm độ dài trục lớn, trục nhỏ, tiêu cự, toạ độ các đỉnh và các tiêu điểm của $(E)$.

::hint
**Kiến thức:** elip $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ có trục lớn $2a$, trục nhỏ $2b$, $c^2=a^2-b^2$.

**Gợi ý các bước:**
1. Chia hai vế cho $100$.
2. Đọc $a$, $b$, tính $c$.

::solution
Chia hai vế cho $100$, ta được
$$\frac{x^2}{25}+\frac{y^2}{4}=1.$$

Suy ra $a=5$, $b=2$ và $c^2=a^2-b^2=25-4=21$, nên $c=\sqrt{21}$.

Vậy $(E)$ có trục lớn $10$, trục nhỏ $4$, tiêu cự $2\sqrt{21}$; các đỉnh $(\pm5; 0)$, $(0; \pm2)$; các tiêu điểm $(\pm\sqrt{21}; 0)$.

**Đáp số.** $2a=10$, $2b=4$, $2c=2\sqrt{21}$; đỉnh $(\pm5; 0)$, $(0; \pm2)$; tiêu điểm $(\pm\sqrt{21}; 0)$.
:::

:::exercise
a) Tính góc giữa hai đường thẳng $d_1: x+2y-5=0$ và $d_2: 3x+y+2=0$.

b) Tính khoảng cách từ điểm $M(1; -2)$ đến đường thẳng $\Delta: 3x-4y+4=0$.

::hint
**Kiến thức:** $\cos\varphi=\dfrac{|a_1a_2+b_1b_2|}{\sqrt{a_1^2+b_1^2}\sqrt{a_2^2+b_2^2}}$; $d(M, \Delta)=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.

**Gợi ý các bước:**
1. Đọc $\vec{n}_1=(1; 2)$, $\vec{n}_2=(3; 1)$ rồi thay vào công thức góc.
2. Thay toạ độ $M$ vào công thức khoảng cách.

::solution
a) Ta có $\vec{n}_1=(1; 2)$, $\vec{n}_2=(3; 1)$, nên
$$\cos\varphi=\frac{|1\cdot3+2\cdot1|}{\sqrt5\cdot\sqrt{10}}=\frac{5}{5\sqrt2}=\frac{\sqrt2}{2},$$
suy ra $\varphi=45^\circ$.

b) Ta có
$$d(M, \Delta)=\frac{|3\cdot1-4\cdot(-2)+4|}{\sqrt{9+16}}=\frac{15}{5}=3.$$

Vậy góc giữa $d_1$ và $d_2$ là $45^\circ$, và $d(M, \Delta)=3$.

**Đáp số.** a) $45^\circ$; b) $3$.
:::

### Mức vận dụng

:::exercise
Cho tam giác $ABC$ có $A(1; 2)$, $B(4; -2)$, $C(1; -6)$.

a) Viết phương trình tổng quát của đường thẳng $BC$.

b) Tính độ dài đường cao kẻ từ $A$ và diện tích tam giác $ABC$.

::hint
**Kiến thức:** đường cao kẻ từ $A$ dài $d(A, BC)$; $S=\dfrac12\cdot BC\cdot d(A, BC)$.

**Gợi ý các bước:**
1. Tính $\overrightarrow{BC}$, suy ra vectơ pháp tuyến của $BC$.
2. Tính $d(A, BC)$ và $BC$.
3. Áp dụng công thức diện tích.

::solution
a) Ta có $\overrightarrow{BC}=(-3; -4)$, nên đường thẳng $BC$ có vectơ pháp tuyến $\vec{n}=(4; -3)$. Đường thẳng $BC$ đi qua $B(4; -2)$, nên có phương trình
$$4(x-4)-3(y+2)=0\iff 4x-3y-22=0.$$

b) Độ dài đường cao kẻ từ $A$ là
$$d(A, BC)=\frac{|4\cdot1-3\cdot2-22|}{\sqrt{16+9}}=\frac{24}{5}.$$

Ta có $BC=\sqrt{(-3)^2+(-4)^2}=5$, nên
$$S_{ABC}=\frac12\cdot5\cdot\frac{24}{5}=12.$$

Vậy $BC: 4x-3y-22=0$, đường cao kẻ từ $A$ dài $\dfrac{24}{5}$ và diện tích tam giác là $12$.

**Đáp số.** $4x-3y-22=0$; $h_A=\dfrac{24}{5}$; $S=12$.
:::

:::exercise
Viết phương trình đường tròn $(C)$ có tâm $I(2; -1)$ và tiếp xúc với đường thẳng $\Delta: 3x+4y+8=0$. Tìm toạ độ tiếp điểm $H$.

::hint
**Kiến thức:** $(C)$ tiếp xúc với $\Delta$ khi $R=d(I, \Delta)$; tiếp điểm là hình chiếu của $I$ trên $\Delta$.

**Gợi ý các bước:**
1. Tính $R=d(I, \Delta)$.
2. Viết phương trình đường thẳng qua $I$ vuông góc với $\Delta$ (dạng tham số).
3. Tìm giao điểm của đường thẳng đó với $\Delta$.

::solution
Vì $(C)$ tiếp xúc với $\Delta$ nên
$$R=d(I, \Delta)=\frac{|3\cdot2+4\cdot(-1)+8|}{\sqrt{9+16}}=\frac{10}{5}=2.$$
Do đó $(C): (x-2)^2+(y+1)^2=4$.

Tiếp điểm $H$ là hình chiếu của $I$ trên $\Delta$. Đường thẳng qua $I$ vuông góc với $\Delta$ nhận $(3; 4)$ làm vectơ chỉ phương: $\begin{cases}x=2+3t\\ y=-1+4t.\end{cases}$

Thay vào phương trình của $\Delta$:
$$3(2+3t)+4(-1+4t)+8=0\iff 25t+10=0\iff t=-\frac25.$$
Suy ra $H\left(2-\dfrac65; -1-\dfrac85\right)=\left(\dfrac45; -\dfrac{13}{5}\right)$.

Vậy $(C): (x-2)^2+(y+1)^2=4$ và tiếp điểm là $H\left(\dfrac45; -\dfrac{13}{5}\right)$.

**Đáp số.** $(x-2)^2+(y+1)^2=4$; $H\left(\dfrac45; -\dfrac{13}{5}\right)$.
:::

:::exercise
Cho đường tròn $(C): x^2+y^2-2x+4y-20=0$ và đường thẳng $d: 3x-4y+1=0$. Viết phương trình các tiếp tuyến của $(C)$ song song với $d$.

::hint
**Kiến thức:** đường thẳng song song với $d$ có dạng $3x-4y+c=0$ $(c\neq1)$; tiếp xúc khi khoảng cách từ tâm bằng $R$.

**Gợi ý các bước:**
1. Tìm tâm và bán kính của $(C)$.
2. Gọi tiếp tuyến $\Delta: 3x-4y+c=0$, giải $d(I, \Delta)=R$.
3. Đối chiếu điều kiện $c\neq1$.

::solution
Đường tròn $(C)$ có $a=1$, $b=-2$, $c=-20$, nên tâm $I(1; -2)$ và $R=\sqrt{1+4+20}=5$.

Tiếp tuyến $\Delta$ song song với $d$ nên có dạng $3x-4y+c=0$ với $c\neq1$. Điều kiện tiếp xúc:
$$d(I, \Delta)=\frac{|3\cdot1-4\cdot(-2)+c|}{5}=5\iff|11+c|=25.$$

Suy ra $11+c=25$ hoặc $11+c=-25$, tức là $c=14$ hoặc $c=-36$ (đều thoả mãn $c\neq1$).

Vậy có hai tiếp tuyến là $3x-4y+14=0$ và $3x-4y-36=0$.

**Đáp số.** $3x-4y+14=0$ và $3x-4y-36=0$.
:::

:::exercise
Viết phương trình chính tắc của elip $(E)$ có một đỉnh là $A_1(-3; 0)$ và đi qua điểm $M\left(2; \dfrac53\right)$. Tìm các tiêu điểm $F_1$, $F_2$ (với $F_1$ có hoành độ âm) và tính $MF_1$, $MF_2$.

::hint
**Kiến thức:** $(E): \dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ có đỉnh $(\pm a; 0)$; bán kính qua tiêu $MF_1=a+\dfrac cax$, $MF_2=a-\dfrac cax$.

**Gợi ý các bước:**
1. Từ đỉnh $A_1$ suy ra $a$.
2. Thay toạ độ $M$ để tìm $b^2$, rồi tính $c$.
3. Áp dụng công thức bán kính qua tiêu với $x=2$.

::solution
Gọi $(E): \dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ $(a>b>0)$. Đỉnh $A_1(-3; 0)$ nằm trên $Ox$ nên $a=3$.

Thay $M\left(2; \dfrac53\right)$ vào phương trình của $(E)$:
$$\frac49+\frac{25}{9b^2}=1\iff\frac{25}{9b^2}=\frac59\iff b^2=5.$$

Suy ra $c^2=a^2-b^2=9-5=4$, $c=2$, nên $F_1(-2; 0)$, $F_2(2; 0)$.

Theo công thức bán kính qua tiêu với $x=2$:
$$MF_1=3+\frac23\cdot2=\frac{13}{3},\qquad MF_2=3-\frac23\cdot2=\frac53.$$

Kiểm tra: $MF_1+MF_2=6=2a$.

Vậy $(E): \dfrac{x^2}{9}+\dfrac{y^2}{5}=1$, $F_1(-2; 0)$, $F_2(2; 0)$, $MF_1=\dfrac{13}{3}$ và $MF_2=\dfrac53$.

**Đáp số.** $\dfrac{x^2}{9}+\dfrac{y^2}{5}=1$; $MF_1=\dfrac{13}{3}$, $MF_2=\dfrac53$.
:::

:::exercise
Gương của một đèn pha có mặt cắt là một parabol. Miệng gương rộng $24$ cm, gương sâu $8$ cm. Bóng đèn được đặt tại tiêu điểm của parabol.

a) Chọn hệ trục toạ độ có gốc tại đỉnh parabol, trục $Ox$ là trục đối xứng, và viết phương trình chính tắc của parabol.

b) Bóng đèn cách đỉnh của gương bao nhiêu xentimét?

::hint
**Kiến thức:** parabol $y^2=2px$ có tiêu điểm $F\left(\dfrac p2; 0\right)$.

**Gợi ý các bước:**
1. Mép gương là điểm $(8; 12)$ thuộc parabol.
2. Thay vào $y^2=2px$ để tìm $p$.
3. Tiêu điểm cách đỉnh $\dfrac p2$.

::solution
a) Với hệ trục đã chọn (đơn vị cm), parabol có phương trình $y^2=2px$ $(p>0)$. Mép gương cách trục đối xứng $12$ cm và cách đỉnh $8$ cm theo phương của trục, nên điểm $(8; 12)$ thuộc parabol:
$$12^2=2p\cdot8\iff 144=16p\iff p=9.$$
Do đó parabol là $y^2=18x$.

b) Tiêu điểm là $F\left(\dfrac92; 0\right)$, nên bóng đèn cách đỉnh $\dfrac92=4{,}5$ cm.

Vậy parabol là $y^2=18x$ và bóng đèn đặt cách đỉnh gương $4{,}5$ cm.

**Đáp số.** a) $y^2=18x$; b) $4{,}5$ cm.
:::

### Mức vận dụng cao

:::exercise
Một ngọn hải đăng đặt tại gốc toạ độ $O(0; 0)$, radar của nó theo dõi được mọi vật cách nó không quá $10$ km (đơn vị trên các trục là km). Một con tàu xuất phát từ $A(-10; 15)$, chạy thẳng đều theo hướng của vectơ $\vec{u}=(4; -3)$ với tốc độ $20$ km/h.

a) Viết phương trình tham số biểu thị vị trí của tàu sau $t$ giờ, và phương trình tổng quát của đường đi.

b) Tính khoảng cách ngắn nhất từ hải đăng đến đường đi của tàu.

c) Sau bao nhiêu phút kể từ lúc xuất phát thì tàu bắt đầu vào vùng radar, và tàu ở trong vùng radar bao lâu?

::hint
**Kiến thức:** mỗi giờ tàu đi được vectơ cùng hướng $\vec{u}$ có độ dài $20$; khoảng cách từ điểm đến đường thẳng; tàu ở trong vùng radar khi $OM\le10$.

**Gợi ý các bước:**
1. $|\vec{u}|=5$, nên vectơ dịch chuyển mỗi giờ là $4\vec{u}=(16; -12)$.
2. Đổi phương trình tham số sang tổng quát, tính $d(O, \cdot)$.
3. Giải $OM^2=100$ theo $t$.

::solution
a) Ta có $|\vec{u}|=\sqrt{16+9}=5$, nên mỗi giờ tàu dịch chuyển theo vectơ $4\vec{u}=(16; -12)$, có độ dài $20$. Vị trí của tàu sau $t$ giờ là
$$M(t): \begin{cases}x=-10+16t\\ y=15-12t\end{cases}\quad(t\ge0).$$
Đường đi có vectơ pháp tuyến $(3; 4)$ và đi qua $A(-10; 15)$, nên có phương trình $3(x+10)+4(y-15)=0$, tức là $3x+4y-30=0$.

b) Khoảng cách ngắn nhất là
$$d(O, \Delta)=\frac{|3\cdot0+4\cdot0-30|}{\sqrt{9+16}}=6\ \text{(km)}.$$

c) Lúc xuất phát $OA=\sqrt{100+225}=5\sqrt{13}>10$, nên tàu ở ngoài vùng radar. Tàu ở đúng biên vùng radar khi $OM^2=100$:
$$(-10+16t)^2+(15-12t)^2=100\iff 400t^2-680t+225=0\iff 80t^2-136t+45=0.$$
Phương trình có hai nghiệm $t_1=\dfrac{9}{20}$ và $t_2=\dfrac54$. Vì $6<10$, giữa hai thời điểm đó tàu ở trong vùng radar.

Ta có $t_1=\dfrac{9}{20}$ giờ $=27$ phút và $t_2-t_1=\dfrac54-\dfrac{9}{20}=\dfrac45$ giờ $=48$ phút.

Kiểm tra: dây cung mà đường tròn tâm $O$ bán kính $10$ chắn trên đường đi dài $2\sqrt{100-36}=16$ km, đi với tốc độ $20$ km/h hết $\dfrac{16}{20}=\dfrac45$ giờ.

Vậy khoảng cách ngắn nhất là $6$ km; tàu vào vùng radar sau $27$ phút và ở trong đó $48$ phút.

**Đáp số.** a) $x=-10+16t$, $y=15-12t$; $3x+4y-30=0$; b) $6$ km; c) sau $27$ phút, ở trong vùng radar $48$ phút.
:::

:::exercise
Cho đường tròn $(C): x^2+y^2-2x-4y-4=0$ và đường thẳng $\Delta: x-y+m=0$. Tìm $m$ để $\Delta$ cắt $(C)$ tại hai điểm $A$, $B$ sao cho $AB=2\sqrt7$.

::hint
**Kiến thức:** khi $d=d(I, \Delta)<R$, dây cung dài $2\sqrt{R^2-d^2}$.

**Gợi ý các bước:**
1. Tìm tâm $I$ và bán kính $R$.
2. Từ $AB=2\sqrt7$ suy ra $d(I, \Delta)$.
3. Giải phương trình chứa dấu giá trị tuyệt đối theo $m$.

::solution
Đường tròn $(C)$ có tâm $I(1; 2)$ và bán kính $R=\sqrt{1+4+4}=3$.

Gọi $d=d(I, \Delta)$. Vì $AB=2\sqrt{R^2-d^2}=2\sqrt7$ nên $R^2-d^2=7$, suy ra $d^2=2$, $d=\sqrt2$ (thoả mãn $d<R$).

Ta có
$$d(I, \Delta)=\frac{|1-2+m|}{\sqrt{1+1}}=\frac{|m-1|}{\sqrt2}=\sqrt2\iff|m-1|=2.$$

Suy ra $m-1=2$ hoặc $m-1=-2$, tức là $m=3$ hoặc $m=-1$.

Vậy $m=3$ hoặc $m=-1$.

**Đáp số.** $m\in\{-1; 3\}$.
:::

## Lời nhắn cuối

Cả chương xoay quanh một ý: mỗi hình đều là một điều kiện về khoảng cách, và khoảng cách thì tính được bằng toạ độ. Đường thẳng cần một điểm và một hướng, đường tròn cần tâm và bán kính, ba đường conic cần $a$, $b$, $c$ hoặc $p$ cùng đúng hệ thức của chúng. Khi gặp chỗ còn lấn cấn, bạn có thể đọc lại bài [Phương trình đường thẳng](lesson:equation-of-a-line), [Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách](lesson:lines-angles-distances), [Đường tròn trong mặt phẳng toạ độ](lesson:circles) hoặc [Ba đường conic](lesson:conic-sections). Rồi làm lại những bài mà lần đầu bạn phải mở gợi ý; tự làm trọn một bài mình từng vấp là cách nhớ lâu nhất.
