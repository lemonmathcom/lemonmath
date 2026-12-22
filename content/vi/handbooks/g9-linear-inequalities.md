---
title: "Phương trình quy về bậc nhất và bất phương trình bậc nhất một ẩn"
slug: phuong-trinh-quy-ve-bac-nhat-va-bat-phuong-trinh-bac-nhat-mot-an-lop-9
grade: 9
chapter: g9-linear-inequalities
description: "Toán lớp 9 • Phương trình quy về bậc nhất và bất phương trình bậc nhất một ẩn. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Để mua đủ số vở cho năm học, Linh có hai lựa chọn. Mua loại I thì hết $120$ nghìn đồng, chọn loại II thì hết $90$ nghìn đồng. Biết mỗi quyển loại I đắt hơn $2$ nghìn đồng, bạn tìm giá mỗi loại thế nào?

Bài toán mua vở dẫn tới một phương trình chứa ẩn ở mẫu, dạng đầu tiên của cẩm nang này. Từ đó, bạn sẽ đi tiếp tới bất đẳng thức và bất phương trình bậc nhất một ẩn.

## Kiến thức cần nhớ

:::theorem Cách giải phương trình tích
$$(ax+b)(cx+d)=0\iff ax+b=0\ \text{ hoặc }\ cx+d=0.$$
Giải hai phương trình bậc nhất rồi lấy **tất cả** các nghiệm tìm được.
:::

:::definition Điều kiện xác định
**Điều kiện xác định** của một phương trình chứa ẩn ở mẫu là điều kiện để **tất cả** các mẫu trong phương trình đều khác $0$. Nghiệm của phương trình phải thoả mãn điều kiện này.
:::

:::theorem Tính chất bắc cầu
Nếu $a<b$ và $b<c$ thì $a<c$. (Tương tự với $>$, $\le$, $\ge$.)
:::

:::theorem Liên hệ giữa thứ tự và phép cộng
Với mọi số $a$, $b$, $c$: nếu $a<b$ thì $a+c<b+c$.
:::

:::theorem Liên hệ giữa thứ tự và phép nhân
Cho $a<b$.
- Nếu $c>0$ thì $ac<bc$ (giữ nguyên chiều).
- Nếu $c<0$ thì $ac>bc$ (**đổi chiều**).
:::

:::definition Bất phương trình bậc nhất một ẩn
**Bất phương trình bậc nhất một ẩn** $x$ là bất phương trình dạng
$$ax+b<0,\quad ax+b>0,\quad ax+b\le0\quad\text{hoặc}\quad ax+b\ge0,$$
trong đó $a$, $b$ là các số đã biết và $a\neq0$.

Số $x_0$ là một **nghiệm** nếu thay $x=x_0$ ta được một khẳng định đúng.
:::

:::theorem Hai quy tắc biến đổi
- **Quy tắc chuyển vế:** chuyển một hạng tử từ vế này sang vế kia và **đổi dấu** hạng tử đó.
- **Quy tắc nhân:** nhân (hoặc chia) hai vế với cùng một số khác $0$; giữ nguyên chiều nếu số đó **dương**, **đổi chiều** nếu số đó **âm**.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Phương trình quy về phương trình bậc nhất một ẩn

Bạn dùng dạng này khi phương trình có ẩn ở mẫu hay viết dưới dạng tích, và đừng quên điều kiện xác định.

:::example
Giải phương trình $\dfrac{x+1}{x-3}=2+\dfrac{4}{x-3}$.

**Kiến thức:** khi khử mẫu, nhân **mọi** số hạng với mẫu chung.

**Các bước gợi ý**
1. Điều kiện: $x\neq3$.
2. Nhân hai vế với $x-3$.
3. Đối chiếu điều kiện.

**Lời giải**

Điều kiện xác định: $x\neq3$.

Quy đồng mẫu hai vế với mẫu chung $x-3$, ta có
$$\frac{x+1}{x-3}=\frac{2(x-3)+4}{x-3}.$$

Khử mẫu, ta được $x+1=2(x-3)+4$.

Suy ra $x+1=2x-2$, tức là $x=3$.

Ta thấy $x=3$ không thoả mãn điều kiện xác định.

Vậy phương trình đã cho vô nghiệm.

**Đáp số.** Phương trình vô nghiệm.
:::

### Dạng 2. Bất đẳng thức và tính chất

Tính chất của bất đẳng thức giúp bạn so sánh hai biểu thức mà không cần tính giá trị cụ thể.

:::example
Chứng minh: nếu $a>2$ thì $3a-1>5$.

**Kiến thức:** nhân với số dương, rồi cộng cùng một số.

**Các bước gợi ý**
1. Nhân hai vế với $3$.
2. Cộng $-1$ vào hai vế.

**Lời giải**

Ta có $a>2$.

Nhân hai vế với $3$. Vì $3>0$ nên bất đẳng thức giữ nguyên chiều: $3a>6$.

Cộng $-1$ vào hai vế, ta được $3a-1>6-1$, tức là $3a-1>5$.

Vậy nếu $a>2$ thì $3a-1>5$ (điều phải chứng minh).
:::

### Dạng 3. Bất phương trình bậc nhất một ẩn

Khi nhân hay chia hai vế của bất phương trình cho một số âm, bạn nhớ đổi chiều dấu bất đẳng thức.

:::example
Giải bất phương trình $\dfrac{2x-1}{3}\ge\dfrac{x+2}{4}$.

**Kiến thức:** nhân hai vế với mẫu chung dương $12$, chiều không đổi.

**Các bước gợi ý**
1. Nhân hai vế với $12$.
2. Phá ngoặc, chuyển vế, chia cho hệ số của $x$.

**Lời giải**

Nhân hai vế với $12$ (mẫu chung của $3$ và $4$; vì $12>0$ nên giữ nguyên chiều), ta được
$$4(2x-1)\ge3(x+2).$$

Suy ra
$$\begin{aligned}
8x-4&\ge3x+6\\
8x-3x&\ge6+4\\
5x&\ge10\\
x&\ge2.
\end{aligned}$$

Vậy nghiệm của bất phương trình là $x\ge2$.
:::

### Dạng 4. Phương trình tích

Phương trình tích bằng không khi một trong các thừa số bằng không, nên bạn giải từng thừa số một.

:::example
Giải phương trình $(2x-6)(x+4)=0$.

**Lời giải**

Tích bằng $0$ khi một trong hai thừa số bằng $0$:

$$2x-6=0\iff x=3;\qquad x+4=0\iff x=-4.$$

Vậy phương trình có hai nghiệm $x=3$ và $x=-4$.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Chia hai vế cho biểu thức chứa ẩn.**

**Dễ nhầm.** Từ $(x-1)(2x+1)=(x-1)(x+4)$ chia hai vế cho $x-1$ được $x=3$.

**Vì sao?** Ta làm mất nghiệm $x=1$.

**Sửa lại.** Chuyển vế, đặt nhân tử chung.
:::

:::warning
**Quên đổi chiều khi chia cho số âm.** Sai: $-4x\ge-12\iff x\ge3$. Vì sao sai? Vì chia cho $-4<0$ thì phải đổi chiều. Đúng: $x\le3$.
:::

:::warning
**Quên đối chiếu điều kiện xác định.**

**Dễ nhầm.** Kết luận phương trình $x^2/x=0$ có nghiệm $x=0$. Nhiều bạn hay nhầm chỗ này, vì giải ra nghiệm là thấy xong việc.

**Vì sao?** Tại $x=0$ mẫu bằng $0$.

**Sửa lại.** Loại $x=0$.
:::

:::warning
**Phá ngoặc sai dấu.** Sai: $-2(x-2)=-2x-4$. Vì sao sai? Vì $(-2)\cdot(-2)=4$. Đúng: $-2x+4$.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Thay nghiệm vào phương trình ban đầu. Với bất phương trình bậc nhất, chọn thêm một số ở mỗi phía của mốc vừa tìm để kiểm tra chiều của dấu.

### Nhận biết

:::exercise Nhận biết
Giải phương trình $(x-5)(3x+6)=0$.

::hint
**Kiến thức:** $A\cdot B=0\iff A=0$ hoặc $B=0$.

**Các bước gợi ý**
1. Cho $x-5=0$.
2. Cho $3x+6=0$.

::solution
Ta có $(x-5)(3x+6)=0$.

Tích bằng $0$ khi và chỉ khi có ít nhất một thừa số bằng $0$, nên ta giải hai phương trình sau:

- $x-5=0$, suy ra $x=5$;
- $3x+6=0$, hay $3x=-6$, suy ra $x=-2$.

Vậy phương trình đã cho có hai nghiệm $x=5$ và $x=-2$.

**Đáp số.** $x=5$ hoặc $x=-2$.
:::

:::exercise Nhận biết
Trong các số $-1$, $0$, $3$, số nào là nghiệm của bất phương trình $2x+1>0$?

::hint
**Kiến thức:** $x_0$ là nghiệm nếu thay vào được khẳng định đúng.

**Các bước gợi ý**
1. Thay từng số vào $2x+1$.
2. So sánh với $0$.

::solution
Ta thay lần lượt từng số vào bất phương trình $2x+1>0$:

- Với $x=-1$, ta có $2\cdot(-1)+1=-1$. Vì $-1>0$ là khẳng định sai nên $x=-1$ không là nghiệm.
- Với $x=0$, ta có $2\cdot0+1=1$. Vì $1>0$ là khẳng định đúng nên $x=0$ là nghiệm.
- Với $x=3$, ta có $2\cdot3+1=7$. Vì $7>0$ là khẳng định đúng nên $x=3$ là nghiệm.

Vậy trong ba số đã cho, các số $0$ và $3$ là nghiệm của bất phương trình.
:::

### Thông hiểu

:::exercise Thông hiểu
Viết bất đẳng thức để mô tả mỗi tình huống sau:

a) Số học sinh $n$ của một lớp không quá $45$;
b) Giá vé $p$ (nghìn đồng) ít nhất là $50$;
c) Nhiệt độ $T$ ($^\circ$C) dưới $0$.

::hint
**Kiến thức:** "không quá" là $\le$, "ít nhất" là $\ge$, "dưới" là $<$.

**Các bước gợi ý**
1. Xác định dấu cho từng cụm từ.
2. Viết bất đẳng thức.

::solution
a) "Không quá $45$" nghĩa là nhỏ hơn hoặc bằng $45$. Ta có bất đẳng thức $n\le45$.

b) "Ít nhất là $50$" nghĩa là lớn hơn hoặc bằng $50$. Ta có bất đẳng thức $p\ge50$.

c) "Dưới $0$" nghĩa là nhỏ hơn $0$. Ta có bất đẳng thức $T<0$.

Vậy các bất đẳng thức cần viết là $n\le45$; $p\ge50$; $T<0$.
:::

:::exercise Thông hiểu
Giải phương trình $(2x-1)^2-(x+4)^2=0$.

::hint
**Kiến thức:** hằng đẳng thức $A^2-B^2=(A-B)(A+B)$.

**Các bước gợi ý**
1. Phân tích vế trái thành tích của $(2x-1)-(x+4)$ và $(2x-1)+(x+4)$.
2. Rút gọn từng thừa số rồi giải.

::solution
Vế trái có dạng hiệu hai bình phương $a^2-b^2=(a-b)(a+b)$ với $a=2x-1$ và $b=x+4$. Ta có
$$\begin{aligned}
(2x-1)^2-(x+4)^2&=\big[(2x-1)-(x+4)\big]\big[(2x-1)+(x+4)\big]\\
&=(x-5)(3x+3).
\end{aligned}$$

Do đó phương trình đã cho trở thành $(x-5)(3x+3)=0$. Ta giải hai phương trình sau:

- $x-5=0$, suy ra $x=5$;
- $3x+3=0$, hay $3x=-3$, suy ra $x=-1$.

Vậy phương trình đã cho có hai nghiệm $x=5$ và $x=-1$.

**Đáp số.** $x=5$ hoặc $x=-1$.
:::

:::exercise Thông hiểu
Biết $-2a+3<-2b+3$. So sánh $a$ và $b$.

::hint
**Kiến thức:** cộng $-3$ vào hai vế, rồi chia cho $-2$ (đổi chiều).

**Các bước gợi ý**
1. Bỏ số $3$ ở hai vế.
2. Chia cho $-2$.

::solution
Ta có $-2a+3<-2b+3$.

Cộng $-3$ vào hai vế, ta được $-2a<-2b$.

Chia hai vế cho $-2$. Vì $-2<0$ nên bất đẳng thức đổi chiều, ta được $a>b$.

Vậy $a>b$.

**Đáp số.** $a>b$.
:::

### Vận dụng

:::exercise Vận dụng
Giải phương trình $\dfrac{2}{x+1}-\dfrac{1}{x-1}=\dfrac{3x-11}{x^2-1}$.

::hint
**Kiến thức:** $x^2-1=(x-1)(x+1)$ là mẫu chung.

**Các bước gợi ý**
1. Điều kiện: $x\neq1$, $x\neq-1$.
2. Nhân hai vế với $(x-1)(x+1)$.
3. Giải và đối chiếu.

::solution
Ta có $x^2-1=(x+1)(x-1)$. Điều kiện xác định: $x\neq1$ và $x\neq-1$.

Quy đồng mẫu hai vế với mẫu chung $(x+1)(x-1)$, ta có
$$\frac{2(x-1)-(x+1)}{(x+1)(x-1)}=\frac{3x-11}{(x+1)(x-1)}.$$

Khử mẫu, ta được $2(x-1)-(x+1)=3x-11$.

Suy ra $x-3=3x-11$, hay $2x=8$, tức là $x=4$.

Ta thấy $x=4$ thoả mãn điều kiện xác định.

Vậy phương trình đã cho có nghiệm $x=4$.
:::

:::exercise Vận dụng
Với $120$ nghìn đồng, bạn Linh mua được số vở loại I bằng số vở loại II mà bạn mua được với $90$ nghìn đồng. Mỗi quyển vở loại I đắt hơn mỗi quyển loại II là $2$ nghìn đồng. Tính giá mỗi quyển vở loại II.

::hint
**Kiến thức:** số quyển vở $=$ số tiền $:$ giá một quyển.

**Các bước gợi ý**
1. Gọi giá vở loại II là $x$ nghìn đồng ($x>0$), loại I là $x+2$.
2. Lập phương trình $\dfrac{120}{x+2}=\dfrac{90}{x}$ và giải.

::solution

Điểm mấu chốt là hai lần mua được cùng số vở. Ta chia số tiền mỗi lần cho đơn giá tương ứng rồi đặt hai thương bằng nhau.

Gọi $x$ (nghìn đồng) là giá mỗi quyển vở loại II ($x>0$).

Khi đó giá mỗi quyển vở loại I là $x+2$ (nghìn đồng).

Số vở loại I mua được với $120$ nghìn đồng là $\dfrac{120}{x+2}$ (quyển). Số vở loại II mua được với $90$ nghìn đồng là $\dfrac{90}{x}$ (quyển).

Vì hai số vở này bằng nhau nên ta có phương trình
$$\frac{120}{x+2}=\frac{90}{x}.$$

Quy đồng mẫu hai vế rồi khử mẫu, ta được $120x=90(x+2)$.

Suy ra $120x=90x+180$, hay $30x=180$, tức là $x=6$.

Ta thấy $x=6$ thoả mãn điều kiện $x>0$. Thử lại: $120:8=15$ (quyển) và $90:6=15$ (quyển).

Vậy giá mỗi quyển vở loại II là $6$ nghìn đồng.
:::

:::exercise Vận dụng
Cho biểu thức $A=\dfrac{x}{x+3}+\dfrac{2}{x-3}-\dfrac{12}{x^2-9}$.

a) Tìm điều kiện xác định của $A$.

b) Rút gọn $A$.

c) Tìm $x$ để $A=\dfrac12$.

::hint
**Kiến thức:** $x^2-9=(x-3)(x+3)$; phân tích $x^2-x-6$ bằng cách tách $-x=-3x+2x$.

**Các bước gợi ý**
1. a) Mọi mẫu khác $0$.
2. b) Quy đồng với mẫu chung $(x-3)(x+3)$ rồi rút gọn.
3. c) Giải $\dfrac{x+2}{x+3}=\dfrac12$, đối chiếu điều kiện.

::solution
a) Ta có $x^2-9=(x-3)(x+3)$. Biểu thức $A$ xác định khi các mẫu khác $0$, tức là $x+3\neq0$ và $x-3\neq0$.

Vậy điều kiện xác định của $A$ là $x\neq3$ và $x\neq-3$.

b) Với $x\neq3$ và $x\neq-3$, quy đồng mẫu với mẫu chung $(x-3)(x+3)$, ta có
$$\begin{aligned}
A&=\frac{x(x-3)+2(x+3)-12}{(x-3)(x+3)}\\
&=\frac{x^2-3x+2x+6-12}{(x-3)(x+3)}\\
&=\frac{x^2-x-6}{(x-3)(x+3)}.
\end{aligned}$$

Phân tích tử thức thành nhân tử: $x^2-x-6=x^2-3x+2x-6=x(x-3)+2(x-3)=(x-3)(x+2)$. Do đó
$$A=\frac{(x-3)(x+2)}{(x-3)(x+3)}=\frac{x+2}{x+3}.$$

Vậy $A=\dfrac{x+2}{x+3}$ với $x\neq3$ và $x\neq-3$.

c) Với $x\neq3$ và $x\neq-3$, ta có $A=\dfrac12$ khi
$$\frac{x+2}{x+3}=\frac12.$$

Suy ra $2(x+2)=x+3$, hay $2x+4=x+3$, tức là $x=-1$.

Ta thấy $x=-1$ thoả mãn điều kiện xác định.

Vậy $A=\dfrac12$ khi $x=-1$.

**Đáp số.** a) $x\neq\pm3$; b) $A=\dfrac{x+2}{x+3}$; c) $x=-1$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Chứng minh rằng với mọi số $a$, $b$: $a^2+b^2+2\ge2(a+b)$. Khi nào xảy ra dấu bằng?

::hint
**Kiến thức:** bình phương của mọi số đều không âm.

**Các bước gợi ý**
1. Chuyển hết sang vế trái.
2. Viết vế trái thành $(a-1)^2+(b-1)^2$.

::solution
Xét hiệu của vế trái và vế phải:
$$\begin{aligned}
a^2+b^2+2-2(a+b)&=a^2+b^2+2-2a-2b\\
&=(a^2-2a+1)+(b^2-2b+1)\\
&=(a-1)^2+(b-1)^2.
\end{aligned}$$

Vì $(a-1)^2\ge0$ và $(b-1)^2\ge0$ với mọi $a$, $b$ nên $(a-1)^2+(b-1)^2\ge0$.

Do đó $a^2+b^2+2-2(a+b)\ge0$, tức là $a^2+b^2+2\ge2(a+b)$.

Dấu bằng xảy ra khi và chỉ khi $(a-1)^2=0$ và $(b-1)^2=0$, tức là $a=1$ và $b=1$.

Vậy $a^2+b^2+2\ge2(a+b)$ với mọi số $a$, $b$; dấu bằng xảy ra khi $a=b=1$.
:::

:::exercise Vận dụng cao
Tìm số nguyên $x$ thỏa $(x+2)(x-1)-x(x-2)\ge7$ và $(2x+1)/3<(x+3)/2$.
::hint
Khai triển rồi khử mẫu ở bất phương trình thứ hai.
::solution
Điều kiện đầu cho $3x-2\ge7$, tức $x\ge3$. Điều kiện sau cho $4x+2<3x+9$, tức $x<7$. Vậy $x=3,4,5,6$. Kiểm tra: cả bốn số thỏa $3x-2\ge7$ và $x<7$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Phương trình quy về phương trình bậc nhất một ẩn](lesson:equations-reducible-to-linear)
- [Bất đẳng thức và tính chất](lesson:inequalities-and-properties)
- [Bất phương trình bậc nhất một ẩn](lesson:linear-inequalities-one-unknown)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g9-linear-inequalities) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
