---
title: "Dãy số, cấp số cộng và cấp số nhân"
slug: day-so-cap-so-cong-va-cap-so-nhan-lop-11
grade: 11
chapter: sequences
description: "Toán lớp 11 • Dãy số, cấp số cộng và cấp số nhân. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Với $u_n=\sin\dfrac{n\pi}{2}$, bạn sẽ tìm số hạng thứ $2027$ thế nào nếu chỉ được viết ra vài số hạng đầu?

Chỉ cần nhận ra quy luật lặp lại, bạn sẽ không phải viết hết mọi số hạng. Cẩm nang này đi qua dãy số, cấp số cộng và cấp số nhân cùng những ứng dụng gần gũi của chúng.

## Kiến thức cần nhớ

:::definition Dãy số
Mỗi hàm số $u$ xác định trên tập các số nguyên dương $\mathbb{N}^*$ gọi là một **dãy số vô hạn** (gọi tắt là **dãy số**). Ta viết $u_n=u(n)$ và kí hiệu dãy số là $(u_n)$. Số $u_1$ gọi là **số hạng đầu**, $u_n$ gọi là **số hạng thứ $n$** hay **số hạng tổng quát**.

Hàm số $u$ xác định trên tập $\{1, 2, \dots, m\}$ gọi là một **dãy số hữu hạn**; $u_1$ là số hạng đầu và $u_m$ là số hạng cuối.
:::

:::theorem Số hạng tổng quát của cấp số cộng
Cấp số cộng $(u_n)$ có số hạng đầu $u_1$ và công sai $d$ thì
$$u_n=u_1+(n-1)d\quad\text{với mọi }n\ge1.$$
:::

:::theorem Tổng $n$ số hạng đầu của cấp số cộng
Cấp số cộng $(u_n)$ có số hạng đầu $u_1$ và công sai $d$. Tổng $S_n=u_1+u_2+\dots+u_n$ của $n$ số hạng đầu là
$$S_n=\dfrac{n(u_1+u_n)}{2}=\dfrac{n\left[2u_1+(n-1)d\right]}{2}.$$
:::

:::theorem Số hạng tổng quát của cấp số nhân
Cấp số nhân $(u_n)$ có số hạng đầu $u_1$ và công bội $q$ thì
$$u_n=u_1\cdot q^{n-1}\quad\text{với mọi }n\ge1.$$
:::

:::theorem Tổng $n$ số hạng đầu của cấp số nhân
Cấp số nhân $(u_n)$ có số hạng đầu $u_1$ và công bội $q$. Tổng $S_n=u_1+u_2+\dots+u_n$ của $n$ số hạng đầu là
$$S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}\quad(q\ne1),\qquad S_n=nu_1\quad(q=1).$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Dãy số

Bạn dùng dạng này khi cần mô tả một dãy số bằng công thức và xét xem nó tăng hay giảm.

:::example
Một rạp chiếu phim có hàng ghế thứ nhất gồm $20$ ghế, mỗi hàng sau nhiều hơn hàng trước $2$ ghế. Gọi $a_n$ là số ghế ở hàng thứ $n$. Tìm công thức của $a_n$. Hàng thứ $15$ có bao nhiêu ghế? Hàng nào có $40$ ghế?

**Kiến thức:** $a_1=20$ và $a_{n+1}=a_n+2$; từ $a_1$ đến $a_n$ cộng $2$ đúng $n-1$ lần.

**Các bước gợi ý**
1. Viết $a_n$ theo $n$.
2. Tính $a_{15}$ và giải $a_n=40$.

**Lời giải**

Hàng thứ nhất có $a_1=20$ ghế, mỗi hàng sau nhiều hơn hàng trước $2$ ghế, tức là $a_{n+1}=a_n+2$. Vậy $(a_n)$ là cấp số cộng với số hạng đầu $20$ và công sai $2$.

Công thức của $a_n$:
$$a_n=a_1+(n-1)\cdot2=20+2(n-1)=18+2n.$$

Số ghế ở hàng thứ $15$:
$$a_{15}=18+2\cdot15=18+30=48.$$

Hàng có $40$ ghế: giải $a_n=40$ với $n\in\mathbb N^*$,
$$18+2n=40\iff2n=22\iff n=11.$$
Giá trị $n=11$ là số nguyên dương (thoả mãn điều kiện).

Vậy $a_n=18+2n$; hàng thứ $15$ có $48$ ghế; hàng thứ $11$ có $40$ ghế.
:::

### Dạng 2. Cấp số cộng

Cấp số cộng thêm cùng một số sau mỗi bước, nên số hạng thứ n chỉ cách số hạng đầu n trừ một bước.

:::example
Tính tổng $2+5+8+\dots+98$.

**Kiến thức:** đây là cấp số cộng $u_1=2$, $d=3$; tìm số số hạng trước khi tính tổng.

**Các bước gợi ý**
1. Giải $2+3(n-1)=98$ để tìm $n$.
2. Dùng $S_n=\dfrac{n(u_1+u_n)}{2}$.

**Lời giải**

Các số $2, 5, 8, \dots, 98$ lập thành một cấp số cộng với $u_1=2$ và công sai $d=5-2=3$.

Giả sử $98$ là số hạng thứ $n$ $(n\in\mathbb{N}^*)$. Khi đó
$$2+3(n-1)=98\iff3(n-1)=96\iff n=33.$$
Vậy tổng có $33$ số hạng, $u_{33}=98$.

Áp dụng công thức tổng $n$ số hạng đầu $S_n=\dfrac{n(u_1+u_n)}2$, ta có
$$S_{33}=\frac{33\cdot(2+98)}2=\frac{33\cdot100}2=1650.$$

Vậy $2+5+8+\dots+98=1650$.
:::

### Dạng 3. Cấp số nhân

Cấp số nhân nhân cùng một số sau mỗi bước, và tổng của nó có công thức riêng rất gọn.

:::example
Tính a) $5+10+20+\dots$ ($8$ số hạng); b) tổng $5$ số hạng đầu của cấp số nhân có $u_1=9$ và $q=\dfrac13$.

**Kiến thức:** $S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}$.

**Các bước gợi ý**
1. Xác định $u_1$, $q$, $n$ trong từng câu.
2. Thay vào công thức.

**Lời giải**

Tổng $n$ số hạng đầu của cấp số nhân có công bội $q\ne1$ là $S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}$.

a) Dãy $5, 10, 20,\dots$ là cấp số nhân có $u_1=5$ và $q=\dfrac{10}{5}=2$. Với $n=8$:
$$S_8=\frac{5\left(1-2^8\right)}{1-2}=\frac{5\cdot(-255)}{-1}=5\cdot255=1275.$$
Vậy tổng $8$ số hạng đầu là $1275$.

b) Với $u_1=9$, $q=\dfrac13$ và $n=5$:
$$S_5=\frac{9\left(1-\left(\frac13\right)^5\right)}{1-\frac13}=\frac{9\cdot\frac{242}{243}}{\frac23}=\frac{27}{2}\cdot\frac{242}{243}=\frac{121}{9}.$$
Vậy tổng $5$ số hạng đầu là $\dfrac{121}{9}$.

**Đáp số.** a) $1275$; b) $\dfrac{121}{9}$.
:::

### Dạng 4. Tính các số hạng từ công thức

Tính số hạng từ công thức là bước nền, nhất là khi công thức có lũy thừa hay lượng giác.

:::example
Cho dãy số $(u_n)$ với $u_n=\dfrac{2n-1}{n+1}$. Viết năm số hạng đầu.

**Lời giải**

Thay lần lượt $n=1, 2, 3, 4, 5$ vào công thức:
$$u_1=\dfrac{1}{2},\quad u_2=\dfrac{3}{3}=1,\quad u_3=\dfrac{5}{4},\quad u_4=\dfrac{7}{5},\quad u_5=\dfrac{9}{6}=\dfrac32.$$
Vậy năm số hạng đầu là $\dfrac12, 1, \dfrac54, \dfrac75, \dfrac32$.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Nhầm $n-1$ thành $n$ trong công thức số hạng tổng quát.**

**Dễ nhầm.** $u_n=u_1+nd$.

**Vì sao?** Với $n=1$ công thức cho $u_1+d$ chứ không phải $u_1$.

**Sửa lại.** $u_n=u_1+(n-1)d$.
:::

:::warning
**Nhầm số mũ $n-1$ thành $n$.**

**Dễ nhầm.** $u_n=u_1q^n$.

**Vì sao?** Với $n=1$ công thức cho $u_1q$ chứ không phải $u_1$.

**Sửa lại.** $u_n=u_1q^{n-1}$.
:::

:::warning
**Chỉ kiểm tra hai số hạng đầu rồi kết luận là cấp số cộng.**

**Dễ nhầm.** Dãy $1, 3, 5, 8$ là cấp số cộng vì $3-1=5-3=2$.

**Vì sao?** Hiệu tiếp theo là $8-5=3\ne2$.

**Sửa lại.** Phải kiểm tra $u_{k+1}-u_k$ bằng nhau với mọi $k$.
:::

:::warning
**Chỉ kiểm tra hai số hạng đầu rồi kết luận là cấp số nhân.**

**Dễ nhầm.** $1, 2, 4, 9$ là cấp số nhân vì $\dfrac21=\dfrac42=2$.

**Vì sao?** Thương tiếp theo là $\dfrac94\ne2$.

**Sửa lại.** Phải kiểm tra $\dfrac{u_{k+1}}{u_k}$ bằng nhau với mọi $k$.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Viết ba số hạng đầu từ công thức tổng quát. Kiểm tra chỉ số bắt đầu và đếm số lần bạn đã cộng công sai hoặc nhân công bội.

### Nhận biết

:::exercise Nhận biết
Chứng minh dãy số $(u_n)$ với $u_n=3n-5$ là cấp số cộng. Tìm $u_1$ và công sai.

::hint
**Kiến thức:** dãy là cấp số cộng nếu $u_{n+1}-u_n$ là hằng số.

**Các bước gợi ý**
1. Tính $u_{n+1}-u_n$.
2. Tính $u_1$.

::solution
Xét hiệu hai số hạng liên tiếp bất kì: với mọi $n\in\mathbb{N}^*$, ta có
$$u_{n+1}-u_n=\left(3(n+1)-5\right)-(3n-5)=3n+3-5-3n+5=3.$$

Hiệu này không phụ thuộc vào $n$ nên $(u_n)$ là cấp số cộng với công sai $d=3$.

Số hạng đầu là $u_1=3\cdot1-5=-2$.

Vậy $(u_n)$ là cấp số cộng với $u_1=-2$ và công sai $d=3$.
:::

:::exercise Nhận biết
Chứng minh dãy số $(u_n)$ với $u_n=5\cdot(-2)^n$ là cấp số nhân. Tìm $u_1$ và công bội.

::hint
**Kiến thức:** dãy là cấp số nhân nếu $\dfrac{u_{n+1}}{u_n}$ là hằng số.

**Các bước gợi ý**
1. Tính $\dfrac{u_{n+1}}{u_n}$.
2. Tính $u_1$.

::solution
Để chứng minh $(u_n)$ là cấp số nhân, ta chứng minh tỉ số $\dfrac{u_{n+1}}{u_n}$ là một hằng số với mọi $n\in\mathbb{N}^*$ (các số hạng đều khác $0$ vì $5\cdot(-2)^n\ne0$).

Ta có
$$\frac{u_{n+1}}{u_n}=\frac{5\cdot(-2)^{n+1}}{5\cdot(-2)^n}=-2,$$
không phụ thuộc vào $n$. Do đó $(u_n)$ là cấp số nhân với công bội $q=-2$.

Số hạng đầu là $u_1=5\cdot(-2)^1=-10$.

Vậy $(u_n)$ là cấp số nhân với $u_1=-10$ và công bội $q=-2$.
:::

### Thông hiểu

:::exercise Thông hiểu
Cho dãy số $(u_n)$ với $u_n=n^2-3n$. Viết năm số hạng đầu. Số $28$ có phải là số hạng của dãy không? Nếu có, nó là số hạng thứ mấy?

::hint
**Kiến thức:** thay $n$ vào công thức; $28$ là số hạng khi phương trình $u_n=28$ có nghiệm nguyên dương.

**Các bước gợi ý**
1. Tính $u_1, \dots, u_5$.
2. Giải $n^2-3n=28$ và chọn nghiệm nguyên dương.

::solution
Số hạng thứ $n$ của dãy là $u_n=n^2-3n$ với $n$ là số nguyên dương. Thay lần lượt $n=1,2,3,4,5$:
$$u_1=1-3=-2,\quad u_2=4-6=-2,\quad u_3=9-9=0,\quad u_4=16-12=4,\quad u_5=25-15=10.$$

Để xét $28$ có là số hạng của dãy hay không, ta giải phương trình $u_n=28$ với $n\in\mathbb N^*$:
$$\begin{aligned}n^2-3n&=28\\n^2-3n-28&=0\\ (n-7)(n+4)&=0.\end{aligned}$$

Suy ra $n=7$ hoặc $n=-4$. Chỉ có $n=7$ là số nguyên dương (thoả mãn điều kiện); $n=-4$ bị loại. Kiểm tra: $u_7=49-21=28$.

Vậy năm số hạng đầu là $-2, -2, 0, 4, 10$; số $28$ là số hạng của dãy và là số hạng thứ $7$.
:::

:::exercise Thông hiểu
Cho cấp số nhân có $u_2=-6$ và $u_5=48$. Tìm $u_1$, công bội $q$ và $u_8$.

::hint
**Kiến thức:** $u_5=u_2\cdot q^3$.

**Các bước gợi ý**
1. Tìm $q$ từ $q^3=\dfrac{u_5}{u_2}$.
2. Tính $u_1=\dfrac{u_2}{q}$, rồi $u_8$.

::solution
Gọi $q$ là công bội. Theo công thức $u_n=u_1q^{n-1}$, ta có $u_2=u_1q$ và $u_5=u_1q^4$.

Chia hai đẳng thức cho nhau (vì $u_2=-6\ne0$ nên $u_1\ne0$, $q\ne0$):
$$\frac{u_5}{u_2}=q^3=\frac{48}{-6}=-8.$$

Suy ra $q=-2$.

Từ $u_2=u_1q$ ta có $u_1=\dfrac{u_2}{q}=\dfrac{-6}{-2}=3$.

Khi đó
$$u_8=u_1q^7=3\cdot(-2)^7=3\cdot(-128)=-384.$$

Vậy $u_1=3$, công bội $q=-2$ và $u_8=-384$.
:::

:::exercise Thông hiểu
Tìm $x$ để ba số $1$, $x+2$, $3x+4$ theo thứ tự lập thành một cấp số nhân.

::hint
**Kiến thức:** ba số $a, b, c$ lập cấp số nhân khi $b^2=ac$.

**Các bước gợi ý**
1. Viết $(x+2)^2=1\cdot(3x+4)$.
2. Giải phương trình bậc hai rồi thử lại.

::solution
Ba số $a$, $b$, $c$ theo thứ tự lập thành một cấp số nhân khi $b^2=ac$. Với ba số $1$, $x+2$, $3x+4$, điều kiện là
$$(x+2)^2=1\cdot(3x+4).$$

Khai triển và rút gọn:
$$x^2+4x+4=3x+4\iff x^2+x=0\iff x(x+1)=0.$$

Suy ra $x=0$ hoặc $x=-1$.

Kiểm tra: với $x=0$ ba số là $1, 2, 4$, là cấp số nhân công bội $2$; với $x=-1$ ba số là $1, 1, 1$, là cấp số nhân công bội $1$. Cả hai giá trị đều thoả mãn.

Vậy $x=0$ hoặc $x=-1$.

**Đáp số.** $x=0$ hoặc $x=-1$.
:::

### Vận dụng

:::exercise Vận dụng
Xét dãy số $81, -27, 9, -3, \dots$ (cấp số nhân). Xét tính đúng sai của các mệnh đề sau:

a) Công bội của cấp số nhân là $q=-\dfrac13$.

b) Số hạng tổng quát là $u_n=81\cdot\left(-\dfrac13\right)^{n-1}$.

c) Dãy số đã cho là dãy số giảm.

d) $u_7=-\dfrac19$.

::hint
**Kiến thức:** $q=\dfrac{u_2}{u_1}$; $u_n=u_1q^{n-1}$; dãy giảm khi $u_{n+1}<u_n$ với mọi $n$.

**Các bước gợi ý**
1. Tìm $q$ và $u_n$.
2. c) So sánh $u_1$ và $u_2$, rồi $u_2$ và $u_3$.
3. d) Tính $u_7$.

::solution
Dãy $81, -27, 9, -3,\dots$ là cấp số nhân có $u_1=81$.

a) **Đúng.** Công bội là $q=\dfrac{u_2}{u_1}=\dfrac{-27}{81}=-\dfrac13$.

b) **Đúng.** Số hạng tổng quát là $u_n=u_1q^{n-1}$ với $u_1=81$ và $q=-\dfrac13$, tức là $u_n=81\cdot\left(-\dfrac13\right)^{n-1}$.

c) **Sai.** Ta có $u_1=81>u_2=-27$ nhưng $u_2=-27<u_3=9$. Dãy lúc giảm lúc tăng nên không phải là dãy số giảm.

d) **Sai.** Ta có
$$u_7=81\cdot\left(-\frac13\right)^6=\frac{81}{729}=\frac19,$$
không phải $-\dfrac19$.

Vậy các mệnh đề a), b) đúng; các mệnh đề c), d) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Sai; d) Sai.
:::

:::exercise Vận dụng
Cho dãy số $(u_n)$ với $u_n=\dfrac{2n-1}{n}$. Xét tính đúng sai của các mệnh đề sau:

a) $u_4=\dfrac74$.

b) Dãy số $(u_n)$ là dãy số tăng.

c) $u_n\ge2$ với mọi $n$.

d) $1\le u_n<2$ với mọi $n$.

::hint
**Kiến thức:** $u_n=2-\dfrac1n$; xét dấu $u_{n+1}-u_n$.

**Các bước gợi ý**
1. a) Thay $n=4$.
2. b) Tính $u_{n+1}-u_n=\dfrac1n-\dfrac{1}{n+1}$.
3. c), d) Dùng $0<\dfrac1n\le1$.

::solution
Ta có $u_n=\dfrac{2n-1}{n}=2-\dfrac1n$ với $n\in\mathbb N^*$.

a) **Đúng.** Thay $n=4$, ta được
$$u_4=\frac{2\cdot4-1}{4}=\frac74.$$

b) **Đúng.** Ta có
$$u_{n+1}-u_n=\left(2-\frac1{n+1}\right)-\left(2-\frac1n\right)=\frac1n-\frac1{n+1}=\frac{1}{n(n+1)}.$$
Vì $n\ge1$ nên $\dfrac1{n(n+1)}>0$, suy ra $u_{n+1}>u_n$. Vậy $(u_n)$ là dãy số tăng.

c) **Sai.** Vì $\dfrac1n>0$ nên $u_n=2-\dfrac1n<2$ với mọi $n$. Chẳng hạn $u_1=1<2$, nên không có $u_n\ge2$ với mọi $n$.

d) **Đúng.** Với $n\ge1$ ta có $0<\dfrac1n\le1$, suy ra $-1\le-\dfrac1n<0$. Cộng $2$ vào các vế, ta được $1\le2-\dfrac1n<2$, tức là $1\le u_n<2$.

Vậy các mệnh đề a), b), d) đúng; mệnh đề c) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Sai; d) Đúng.
:::

:::exercise Vận dụng
Xét dãy số $7, 3, -1, -5, \dots$ (cấp số cộng). Xét tính đúng sai của các mệnh đề sau:

a) Công sai của cấp số cộng là $d=-4$.

b) Số hạng tổng quát là $u_n=11-4n$.

c) Số $-45$ là một số hạng của cấp số cộng.

d) Tổng $10$ số hạng đầu bằng $-130$.

::hint
**Kiến thức:** $u_n=u_1+(n-1)d$; $S_n=\dfrac{n\left[2u_1+(n-1)d\right]}{2}$.

**Các bước gợi ý**
1. Tìm $d$ và $u_n$.
2. c) Giải $u_n=-45$.
3. d) Tính $S_{10}$.

::solution
Dãy $7, 3, -1, -5, \dots$ là cấp số cộng có $u_1=7$ và công sai $d=3-7=-4$ (kiểm tra: $-1-3=-4$ và $-5-(-1)=-4$).

a) **Đúng.** Công sai là $d=3-7=-4$.

b) **Đúng.** Số hạng tổng quát là $u_n=u_1+(n-1)d=7+(n-1)\cdot(-4)=11-4n$.

c) **Đúng.** Giả sử $-45$ là số hạng thứ $n$ $(n\in\mathbb{N}^*)$. Khi đó $11-4n=-45$, suy ra $4n=56$ và $n=14$. Đây là số nguyên dương nên $-45$ là số hạng thứ $14$ của cấp số cộng.

d) **Sai.** Áp dụng công thức $S_n=\dfrac{n\left[2u_1+(n-1)d\right]}2$, ta có
$$S_{10}=\frac{10\left[14+9\cdot(-4)\right]}2=5\cdot(-22)=-110\ne-130.$$

Vậy các mệnh đề a), b), c) đúng; mệnh đề d) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Đúng; d) Sai.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Cho dãy số $(u_n)$ với $u_n=\sin\dfrac{n\pi}{2}$. Viết sáu số hạng đầu. Dãy số có bị chặn không? Tính $u_{2027}$.

::hint
**Kiến thức:** hàm số $\sin$ tuần hoàn với chu kì $2\pi$; góc $\dfrac{n\pi}{2}$ tăng thêm $2\pi$ khi $n$ tăng thêm $4$.

**Các bước gợi ý**
1. Tính $\sin\dfrac{\pi}{2}$, $\sin\pi$, $\sin\dfrac{3\pi}{2}$, ...
2. Tìm số dư của $2027$ khi chia cho $4$.

::solution

Hãy tìm xem sau bao nhiêu bước thì góc trong hàm sin tăng đúng một vòng. Khi đó, một nhóm nhỏ số hạng sẽ cho biết cả dãy.

Sáu số hạng đầu. Thay $n=1,\dots,6$ vào $u_n=\sin\dfrac{n\pi}{2}$:
$$\begin{aligned}u_1&=\sin\frac\pi2=1,&u_2&=\sin\pi=0,&u_3&=\sin\frac{3\pi}2=-1,\\u_4&=\sin2\pi=0,&u_5&=\sin\frac{5\pi}2=1,&u_6&=\sin3\pi=0.\end{aligned}$$

Tính bị chặn. Vì $-1\le\sin x\le1$ với mọi $x$ nên $-1\le u_n\le1$ với mọi $n$. Do đó dãy bị chặn.

Tính $u_{2027}$. Ta có
$$u_{n+4}=\sin\left(\frac{n\pi}{2}+2\pi\right)=\sin\frac{n\pi}{2}=u_n,$$
nên dãy tuần hoàn với chu kì $4$: $u_n=u_{n+4}=u_{n+8}=\cdots$. Vì $2027=4\cdot506+3$ nên $u_{2027}=u_3=-1$.

Vậy sáu số hạng đầu là $1, 0, -1, 0, 1, 0$; dãy bị chặn; $u_{2027}=-1$.
:::

:::exercise Vận dụng cao
Tuần 1 chạy 2 km, mỗi tuần tăng 0,5 km. Tuần đầu đạt ít nhất 5 km? Tổng 8 tuần đầu?
::hint
Lập $a_n$, giải $a_n\ge5$, rồi tính $S_8$.
::solution
$a_n=2+0,5(n-1)$. $a_n\ge5\Rightarrow n\ge7$. $a_8=5,5$; $S_8=4(2+5,5)=30$ km. Kiểm tra tuần 6 là 4,5 km, tuần 7 là 5 km.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Dãy số](lesson:sequences-intro)
- [Cấp số cộng](lesson:arithmetic-progressions)
- [Cấp số nhân](lesson:geometric-progressions)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:sequences) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
