---
title: Gifted maths (in Vietnamese): integer equations
description: "A Vietnamese-language topic set for gifted students in grades 8–9, with worked examples and three levels of exercises."
minutes: 120
type: pack
textlang: vi
---

This topic set is for students in grades 8–9 who are preparing for competitions. It has a summary of the theory, problem types with worked examples, and exercises at three levels with solutions.

:::note Written in Vietnamese
This topic set prepares students for provincial competitions and specialised-school entrance exams in Vietnam, so the questions and solutions are in Vietnamese. For similar topics in English, see [Maths Olympiad prep](exam:olympiad).
:::

<div lang="vi">

## Kiến thức cần nhớ

**1. Ước và tích.** Nếu $A, B$ là các số nguyên và $A\cdot B = n$ ($n \ne 0$) thì $A$ và $B$ đều là ước của $n$, **kể cả ước âm**. Số nghiệm cần xét bằng số cách viết $n$ thành tích hai thừa số nguyên.

**2. Tính chẵn lẻ.** Với $u, v$ nguyên, $u+v$ và $u-v$ luôn cùng tính chẵn lẻ (vì tổng của chúng là $2u$). Do đó nếu $(u-v)(u+v) = n$ với $n$ chẵn thì cả hai thừa số đều chẵn, và khi đó $n$ phải chia hết cho $4$.

**3. Số dư của lũy thừa.**
- Số chính phương chia cho $3$ dư $0$ hoặc $1$; chia cho $4$ dư $0$ hoặc $1$; chia cho $5$ dư $0, 1, 4$; chia cho $7$ dư $0, 1, 2, 4$; chia cho $8$ dư $0, 1, 4$.
- Lập phương của một số nguyên chia cho $9$ dư $0, 1$ hoặc $8$. Thật vậy, nếu $n = 3k$ thì $n^3 = 27k^3 \equiv 0$; nếu $n = 3k \pm 1$ thì $n^3 = 27k^3 \pm 27k^2 + 9k \pm 1 \equiv \pm 1 \pmod 9$.
- Nếu $p$ là số nguyên tố và $p \mid a^2$ thì $p \mid a$.

**4. Kẹp giữa hai số chính phương liên tiếp.** Không có số nguyên $k$ nào thỏa mãn $n^2 < k^2 < (n+1)^2$ với $n \ge 0$ nguyên.

**5. Phương trình bậc hai có nghiệm nguyên.** Nếu phương trình $ax^2 + bx + c = 0$ ($a, b, c$ nguyên, $a \ne 0$) có nghiệm nguyên $x_0$ thì $\Delta = b^2 - 4ac = (2ax_0 + b)^2$ là số chính phương. Vì vậy, khi coi một phương trình hai ẩn là phương trình bậc hai theo một ẩn, ta có hai điều kiện cần: $\Delta \ge 0$ (giới hạn ẩn kia) và $\Delta$ chính phương.

**6. Phương trình bậc nhất hai ẩn.** Phương trình $ax + by = c$ ($a, b, c$ nguyên, $a, b$ khác $0$) có nghiệm nguyên khi và chỉ khi $\text{ƯCLN}(a, b) \mid c$.

**7. Nguyên tắc trình bày.** Mọi phép biến đổi phải là tương đương (hoặc phải thử lại); kết luận phải liệt kê đủ các nghiệm. Với phương trình đối xứng, được phép giả sử $x \le y \le z$, nhưng khi kết luận phải kể cả các hoán vị.

## Các dạng toán và ví dụ

### Dạng 1: Đưa về phương trình tích

**Phương pháp.** Chuyển vế, thêm bớt hằng số để đưa phương trình về dạng $A(x,y)\cdot B(x,y) = n$ với $n$ là số nguyên. Liệt kê các cặp ước $(A, B)$ của $n$ (cả âm lẫn dương), giải từng hệ. Có thể dùng tính chẵn lẻ, dấu hoặc thứ tự $A < B$ để loại bớt trường hợp.

:::example
Tìm các cặp số nguyên $(x; y)$ thỏa mãn $xy - 3x + 2y = 11$.

**Lời giải.** Ta có
$$xy - 3x + 2y = 11 \iff x(y-3) + 2(y-3) = 11 - 6 \iff (x+2)(y-3) = 5.$$
Vì $x+2$ và $y-3$ là các số nguyên có tích bằng $5$ nên ta có bảng:

| $x+2$ | $1$ | $5$ | $-1$ | $-5$ |
|---|---|---|---|---|
| $y-3$ | $5$ | $1$ | $-5$ | $-1$ |
| $x$ | $-1$ | $3$ | $-3$ | $-7$ |
| $y$ | $8$ | $4$ | $-2$ | $2$ |

Thử lại: chẳng hạn với $(3; 4)$ ta có $12 - 9 + 8 = 11$; các cặp còn lại kiểm tra tương tự đều đúng.

Vậy các cặp cần tìm là $(x; y) \in \{(-1; 8),\ (3; 4),\ (-3; -2),\ (-7; 2)\}$.
:::

:::example
Tìm các số nguyên dương $x, y$ thỏa mãn $x^2 + 6x = y^2 + 11$.

**Lời giải.** Phương trình tương đương
$$(x+3)^2 - y^2 = 20 \iff (x + 3 - y)(x + 3 + y) = 20.$$
Đặt $A = x + 3 - y$, $B = x + 3 + y$. Ta có:
- $A + B = 2(x+3)$ chẵn nên $A, B$ cùng tính chẵn lẻ; vì $AB = 20$ chẵn nên $A, B$ cùng chẵn.
- $y > 0$ nên $B > A$; $B = x + 3 + y > 0$ và $AB = 20 > 0$ nên $A > 0$.

Các cách viết $20$ thành tích hai số chẵn dương $A < B$: chỉ có $20 = 2 \cdot 10$. Do đó $A = 2$, $B = 10$, suy ra $x + 3 = 6$, $y = 4$, tức $x = 3$, $y = 4$.

Thử lại: $3^2 + 6\cdot 3 = 27 = 4^2 + 11$. Vậy $(x; y) = (3; 4)$.
:::

### Dạng 2: Dùng tính chia hết và đồng dư

**Phương pháp.**
- *Chứng minh vô nghiệm:* xét hai vế theo một môđun thích hợp ($3, 4, 5, 7, 8, 9, \dots$) và chỉ ra hai vế không thể có cùng số dư.
- *Rút một ẩn:* nếu phương trình bậc nhất đối với $y$, viết $y = \dfrac{P(x)}{Q(x)}$, chia đa thức để được $y =$ (đa thức) $+ \dfrac{r}{Q(x)}$, khi đó $Q(x)$ là ước của hằng số $r$. Nhớ xét riêng trường hợp $Q(x) = 0$.

:::example
Chứng minh rằng phương trình $x^3 + y^3 + z^3 = 2030$ không có nghiệm nguyên.

**Lời giải.** Theo mục 3 phần Kiến thức cần nhớ, lập phương của mọi số nguyên chia cho $9$ có số dư thuộc $\{0, 1, 8\}$, tức là $n^3 \equiv 0$ hoặc $\pm 1 \pmod 9$.

Do đó $x^3 + y^3 + z^3$ đồng dư với tổng của ba số thuộc $\{-1, 0, 1\}$, tức là đồng dư với một trong các số $-3, -2, -1, 0, 1, 2, 3$ theo môđun $9$. Nói cách khác, $x^3 + y^3 + z^3$ chia cho $9$ có số dư thuộc $\{0, 1, 2, 3, 6, 7, 8\}$.

Mặt khác $2030 = 9 \cdot 225 + 5$, nên $2030$ chia cho $9$ dư $5$. Hai vế không thể bằng nhau, vậy phương trình không có nghiệm nguyên.
:::

:::example
Tìm các số nguyên $x, y$ thỏa mãn $xy + y = x^2 + 3x + 7$.

**Lời giải.** Phương trình viết lại thành $y(x + 1) = x^2 + 3x + 7$.

- Nếu $x = -1$: vế trái bằng $0$, vế phải bằng $1 - 3 + 7 = 5$, vô lí.
- Nếu $x \ne -1$: vì $x^2 + 3x + 7 = (x+1)(x+2) + 5$ nên
$$y = x + 2 + \frac{5}{x+1}.$$
Để $y$ nguyên thì $x + 1$ là ước của $5$, tức $x + 1 \in \{1; -1; 5; -5\}$.

| $x+1$ | $1$ | $-1$ | $5$ | $-5$ |
|---|---|---|---|---|
| $x$ | $0$ | $-2$ | $4$ | $-6$ |
| $y = x + 2 + \frac{5}{x+1}$ | $7$ | $-5$ | $7$ | $-5$ |

Thử lại, chẳng hạn $(-2; -5)$: vế trái $(-2)(-5) + (-5) = 5$, vế phải $4 - 6 + 7 = 5$. Các cặp khác đúng tương tự.

Vậy $(x; y) \in \{(0; 7),\ (-2; -5),\ (4; 7),\ (-6; -5)\}$.
:::

### Dạng 3: Đánh giá miền giá trị của ẩn

**Phương pháp.** Dùng bất đẳng thức để chặn một ẩn trong một tập hữu hạn, rồi thử từng giá trị. Hai kĩ thuật hay gặp:
- *Sắp thứ tự các ẩn* với phương trình đối xứng: giả sử $x \le y \le z$, khi đó $x + y + z \le 3z$, $xy \le yz$, $\dfrac1x \ge \dfrac1y \ge \dfrac1z$, ...
- *Tổng các bình phương:* đưa về $A^2 + B^2 = n$, khi đó $A^2 \le n$, $B^2 \le n$.

:::example
Tìm các số nguyên dương $x, y, z$ thỏa mãn $x + y + z + 4 = xyz$.

**Lời giải.** Phương trình đối xứng với $x, y, z$, nên trước hết ta tìm các nghiệm với $1 \le x \le y \le z$.

Khi đó $xyz = x + y + z + 4 \le 3z + 4$, chia hai vế cho $z > 0$ được
$$xy \le 3 + \frac{4}{z} \le 7.$$
Với $x \le y$ và $xy \le 7$, ta có các khả năng $(x; y) \in \{(1;1), (1;2), (1;3), (1;4), (1;5), (1;6), (1;7), (2;2), (2;3)\}$. Thay vào phương trình (lúc đó phương trình trở thành $xyz - z = x + y + 4$, tức $z(xy - 1) = x + y + 4$):
- $(1;1)$: $0 \cdot z = 6$, vô lí.
- $(1;2)$: $z = 7$, thỏa mãn $z \ge y$.
- $(1;3)$: $2z = 8$, $z = 4$, thỏa mãn.
- $(1;4)$: $3z = 9$, $z = 3 < y$, loại (đây là hoán vị của nghiệm trên).
- $(1;5)$: $4z = 10$, loại vì $z$ không nguyên.
- $(1;6)$: $5z = 11$, loại.
- $(1;7)$: $6z = 12$, $z = 2 < y$, loại.
- $(2;2)$: $3z = 8$, loại.
- $(2;3)$: $5z = 9$, loại.

Thử lại: $1 + 2 + 7 + 4 = 14 = 1\cdot 2\cdot 7$; $1 + 3 + 4 + 4 = 12 = 1 \cdot 3 \cdot 4$.

Vậy các nghiệm là các hoán vị của $(1; 2; 7)$ và của $(1; 3; 4)$ (tổng cộng $12$ bộ số).
:::

### Dạng 4: Phương pháp lùi vô hạn

**Phương pháp.** Giả sử phương trình (thường là thuần nhất) có nghiệm khác nghiệm tầm thường. Dùng đồng dư chứng minh mọi ẩn chia hết cho một số nguyên tố $p$, rồi chia các ẩn cho $p$ được một nghiệm mới "nhỏ hơn". Để lập luận chặt chẽ, ta chọn từ đầu nghiệm có tổng giá trị tuyệt đối nhỏ nhất và dẫn đến mâu thuẫn.

:::example
Tìm các số nguyên $x, y, z$ thỏa mãn $x^2 + y^2 = 7z^2$.

**Lời giải.** Hiển nhiên $(0; 0; 0)$ là một nghiệm. Giả sử phương trình có nghiệm nguyên $(x; y; z) \ne (0; 0; 0)$. Trong các nghiệm như vậy, chọn nghiệm $(x_0; y_0; z_0)$ có $|x_0| + |y_0| + |z_0|$ nhỏ nhất (giá trị này là số nguyên dương nên tồn tại giá trị nhỏ nhất).

Số chính phương chia cho $7$ có số dư thuộc $\{0, 1, 2, 4\}$. Ta cần $x_0^2 + y_0^2 \equiv 0 \pmod 7$. Xét tổng hai số dư thuộc $\{0, 1, 2, 4\}$ chia hết cho $7$: nếu một số dư là $1$ thì số kia phải là $6$; là $2$ thì số kia phải là $5$; là $4$ thì số kia phải là $3$; các số $6, 5, 3$ đều không thuộc tập trên. Vậy chỉ có thể $x_0^2 \equiv y_0^2 \equiv 0 \pmod 7$, suy ra $7 \mid x_0$ và $7 \mid y_0$ (vì $7$ nguyên tố).

Đặt $x_0 = 7x_1$, $y_0 = 7y_1$, ta được $49(x_1^2 + y_1^2) = 7z_0^2$, tức $z_0^2 = 7(x_1^2 + y_1^2)$. Suy ra $7 \mid z_0^2$, nên $7 \mid z_0$; đặt $z_0 = 7z_1$ thì $49z_1^2 = 7(x_1^2 + y_1^2)$, hay
$$x_1^2 + y_1^2 = 7z_1^2.$$
Như vậy $(x_1; y_1; z_1)$ cũng là một nghiệm nguyên khác $(0;0;0)$, nhưng
$$|x_1| + |y_1| + |z_1| = \frac{|x_0| + |y_0| + |z_0|}{7} < |x_0| + |y_0| + |z_0|,$$
mâu thuẫn với cách chọn $(x_0; y_0; z_0)$.

Vậy phương trình có nghiệm nguyên duy nhất $(x; y; z) = (0; 0; 0)$.
:::

### Dạng 5: Coi là phương trình bậc hai theo một ẩn

**Phương pháp.** Với phương trình bậc hai đối với $x$ (hệ số chứa $y$):
- Điều kiện $\Delta \ge 0$ cho ta một bất phương trình theo $y$, thường chặn $y$ trong tập hữu hạn.
- Điều kiện $\Delta$ là số chính phương: đặt $\Delta = k^2$ ($k \ge 0$ nguyên), đưa về phương trình tích.

:::example
Tìm các số nguyên $x, y$ thỏa mãn $x^2 + xy + y^2 = 2x + y$.

**Lời giải.** Viết phương trình dưới dạng phương trình bậc hai ẩn $x$:
$$x^2 + (y - 2)x + (y^2 - y) = 0.$$
Phương trình có nghiệm (thực) nên
$$\Delta = (y-2)^2 - 4(y^2 - y) = 4 - 3y^2 \ge 0 \iff y^2 \le \frac43.$$
Vì $y$ nguyên nên $y \in \{-1; 0; 1\}$.
- $y = 0$: $x^2 - 2x = 0 \iff x \in \{0; 2\}$.
- $y = 1$: $x^2 - x = 0 \iff x \in \{0; 1\}$.
- $y = -1$: $x^2 - 3x + 2 = 0 \iff x \in \{1; 2\}$.

Các nghiệm trên đều nhận được từ phép biến đổi tương đương nên thỏa mãn phương trình. Vậy
$$(x; y) \in \{(0;0),\ (2;0),\ (0;1),\ (1;1),\ (1;-1),\ (2;-1)\}.$$
:::

:::example
Tìm các số nguyên $x, y$ thỏa mãn $x^2 + xy - y - 4 = 0$.

**Lời giải.** Coi phương trình là phương trình bậc hai ẩn $x$: $x^2 + yx - (y + 4) = 0$, có
$$\Delta = y^2 + 4(y + 4) = (y + 2)^2 + 12.$$
Nếu $x$ là nghiệm nguyên thì $\Delta = (2x + y)^2$ là số chính phương. Đặt $\Delta = k^2$ với $k$ nguyên, $k \ge 0$. Khi đó
$$k^2 - (y+2)^2 = 12 \iff (k - y - 2)(k + y + 2) = 12.$$
Hai thừa số có tổng $2k$ chẵn nên cùng tính chẵn lẻ, mà tích bằng $12$ nên cả hai chẵn. Tổng của chúng $2k \ge 0$ và tích dương nên cả hai dương. Vậy $\{k - y - 2;\ k + y + 2\} = \{2; 6\}$, suy ra $k = 4$ và $y + 2 = \pm 2$, tức $y \in \{0; -4\}$.
- $y = 0$: $x^2 - 4 = 0 \iff x = \pm 2$.
- $y = -4$: $x^2 - 4x = 0 \iff x \in \{0; 4\}$.

Vậy $(x; y) \in \{(2; 0),\ (-2; 0),\ (0; -4),\ (4; -4)\}$.

*Nhận xét.* Phương trình này bậc nhất đối với $y$, nên cũng có thể giải theo Dạng 2: $y(x - 1) = 4 - x^2$; $x = 1$ không thỏa mãn; với $x \ne 1$ thì $y = -(x+1) + \dfrac{3}{x-1}$, nên $(x - 1) \mid 3$. Hai cách cho cùng kết quả. Khi một ẩn có bậc nhất, cách rút ẩn thường nhanh hơn.
:::

## Sai lầm thường gặp

:::warning
- Khi đưa về phương trình tích $A \cdot B = n$, chỉ xét các ước dương của $n$ mà quên các ước âm (trừ khi đã chứng minh được $A, B > 0$).
- Khi rút $y = \dfrac{P(x)}{Q(x)}$, quên xét trường hợp $Q(x) = 0$; hoặc viết "$Q(x)$ là ước của $P(x)$" rồi liệt kê ước của $P(x)$ như một số cố định.
- Giả sử $x \le y \le z$ cho phương trình không đối xứng; hoặc với phương trình đối xứng thì giả sử đúng nhưng khi kết luận lại quên các hoán vị.
- Coi $\Delta \ge 0$ là điều kiện đủ để có nghiệm nguyên: sau khi chặn được ẩn vẫn phải giải cụ thể và kiểm tra nghiệm có nguyên không. Trong lùi vô hạn, chia các ẩn cho $p$ nhưng không chỉ ra bộ mới vẫn là nghiệm nguyên, hoặc không nói rõ vì sao quá trình phải dừng.
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
Tìm các số nguyên dương $x, y$ thỏa mãn $7x + 11y = 100$.

::solution
Vì $x \ge 1$ nên $11y = 100 - 7x \le 93$, suy ra $1 \le y \le 8$. Ta cần $7 \mid 100 - 11y$. Theo môđun $7$: $100 \equiv 2$, $11y \equiv 4y$, nên $4y \equiv 2 \pmod 7$. Nhân hai vế với $2$: $8y \equiv 4$, tức $y \equiv 4 \pmod 7$. Với $1 \le y \le 8$ chỉ có $y = 4$, khi đó $7x = 100 - 44 = 56$, $x = 8$.

Thử lại: $7\cdot 8 + 11 \cdot 4 = 56 + 44 = 100$. Vậy $(x; y) = (8; 4)$.
:::

:::exercise
Tìm các số nguyên $x, y$ thỏa mãn $xy + 2x - 3y = 13$.

::solution
$xy + 2x - 3y = 13 \iff x(y + 2) - 3(y+2) = 13 - 6 \iff (x - 3)(y + 2) = 7$.

| $x - 3$ | $1$ | $7$ | $-1$ | $-7$ |
|---|---|---|---|---|
| $y + 2$ | $7$ | $1$ | $-7$ | $-1$ |
| $(x; y)$ | $(4; 5)$ | $(10; -1)$ | $(2; -9)$ | $(-4; -3)$ |

Thử lại đều đúng (chẳng hạn $(4;5)$: $20 + 8 - 15 = 13$). Vậy có $4$ nghiệm: $(4;5), (10;-1), (2;-9), (-4;-3)$.
:::

:::exercise
Chứng minh rằng phương trình $x^2 - 3y^2 = 17$ không có nghiệm nguyên.

::solution
Phương trình tương đương $x^2 = 3y^2 + 17$. Vế phải chia cho $3$ dư $2$ (vì $17 = 3\cdot 5 + 2$). Nhưng số chính phương chia cho $3$ chỉ dư $0$ hoặc $1$. Vậy phương trình không có nghiệm nguyên.
:::

:::exercise
Tìm các số nguyên $x, y$ thỏa mãn $xy + 2y = 2x + 9$.

::solution
Phương trình viết thành $y(x + 2) = 2x + 9$. Nếu $x = -2$ thì $0 = 5$, vô lí. Với $x \ne -2$: $y = \dfrac{2(x+2) + 5}{x + 2} = 2 + \dfrac{5}{x+2}$, nên $(x + 2) \mid 5$.

| $x + 2$ | $1$ | $-1$ | $5$ | $-5$ |
|---|---|---|---|---|
| $x$ | $-1$ | $-3$ | $3$ | $-7$ |
| $y$ | $7$ | $-3$ | $3$ | $1$ |

Thử lại đều đúng. Vậy $(x; y) \in \{(-1; 7), (-3; -3), (3; 3), (-7; 1)\}$.
:::

:::exercise
Tìm các số nguyên $x, y$ thỏa mãn $x^2 + y^2 - 2x + 4y = 0$.

::solution
Phương trình tương đương $(x - 1)^2 + (y + 2)^2 = 5$. Các số chính phương không vượt quá $5$ là $0, 1, 4$, và trong đó chỉ có $1 + 4 = 5$, nên hai số chính phương $(x-1)^2, (y+2)^2$ là $1$ và $4$ theo một thứ tự nào đó.
- $(x-1)^2 = 1$, $(y+2)^2 = 4$: $x \in \{0; 2\}$, $y \in \{0; -4\}$.
- $(x-1)^2 = 4$, $(y+2)^2 = 1$: $x \in \{3; -1\}$, $y \in \{-1; -3\}$.

Vậy có $8$ nghiệm: $(0;0), (0;-4), (2;0), (2;-4), (3;-1), (3;-3), (-1;-1), (-1;-3)$.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
Tìm các số nguyên dương $x, y$ thỏa mãn $x^2 = y^2 + 2y + 13$.

::solution
Phương trình tương đương $x^2 - (y+1)^2 = 12 \iff (x - y - 1)(x + y + 1) = 12$. Vì $x, y$ nguyên dương nên $x + y + 1 > 0$, do đó $x - y - 1 > 0$, và $x - y - 1 < x + y + 1$. Hai thừa số có tổng $2x$ chẵn nên cùng tính chẵn lẻ, tích $12$ chẵn nên cùng chẵn. Cặp số chẵn dương có tích $12$ và số đầu nhỏ hơn: chỉ có $(2; 6)$. Suy ra $2x = 8$, $x = 4$ và $x + y + 1 = 6$, $y = 1$.

Thử lại: $16 = 1 + 2 + 13$. Vậy $(x; y) = (4; 1)$.
:::

:::exercise
Tìm các số nguyên dương $x, y$ thỏa mãn $\dfrac{2}{x} + \dfrac{3}{y} = 1$.

::solution
Với $x, y$ nguyên dương, nhân hai vế với $xy$: $2y + 3x = xy \iff xy - 3x - 2y + 6 = 6 \iff (x - 2)(y - 3) = 6$.

Vì $x \ge 1$, $y \ge 1$ nên $x - 2 \ge -1$, $y - 3 \ge -2$. Nếu cả hai thừa số âm thì $x - 2 = -1$ và $y - 3 = -6$, tức $y = -3$, loại. Vậy cả hai thừa số dương, là các cặp ước dương của $6$:

| $x - 2$ | $1$ | $2$ | $3$ | $6$ |
|---|---|---|---|---|
| $y - 3$ | $6$ | $3$ | $2$ | $1$ |
| $(x; y)$ | $(3; 9)$ | $(4; 6)$ | $(5; 5)$ | $(8; 4)$ |

Thử lại: $\frac23 + \frac39 = 1$, $\frac24 + \frac36 = 1$, $\frac25 + \frac35 = 1$, $\frac28 + \frac34 = 1$. Vậy có $4$ nghiệm như bảng.
:::

:::exercise
Chứng minh rằng không tồn tại các số nguyên $x, y, z$ thỏa mãn $x^2 + y^2 + z^2 = 2031$.

::solution
Số chính phương chia cho $8$ dư $0, 1$ hoặc $4$: nếu $n = 2k$ thì $n^2 = 4k^2$ dư $0$ hoặc $4$ khi chia cho $8$ (tùy $k$ chẵn hay lẻ); nếu $n = 2k+1$ thì $n^2 = 4k(k+1) + 1$, mà $k(k+1)$ chẵn, nên $n^2 \equiv 1 \pmod 8$.

Tổng ba số thuộc $\{0, 1, 4\}$ có thể là $0, 1, 2, 3, 4, 5, 6, 8, 9, 12$, chia cho $8$ dư thuộc $\{0, 1, 2, 3, 4, 5, 6\}$, không bao giờ dư $7$. Trong khi đó $2031 = 8\cdot 253 + 7$. Vậy không tồn tại $x, y, z$ nguyên thỏa mãn.
:::

:::exercise
Tìm các số nguyên $x, y$ thỏa mãn $x^2 + 2xy + 2y^2 - 2x - 4y = 0$.

::solution
Coi là phương trình bậc hai ẩn $x$: $x^2 + 2(y - 1)x + (2y^2 - 4y) = 0$. Ta có
$$\Delta' = (y-1)^2 - (2y^2 - 4y) = -y^2 + 2y + 1 = 2 - (y - 1)^2.$$
Điều kiện có nghiệm: $(y - 1)^2 \le 2$, nên $y - 1 \in \{-1; 0; 1\}$, tức $y \in \{0; 1; 2\}$. Hơn nữa nghiệm $x = -(y - 1) \pm \sqrt{\Delta'}$ nguyên nên $\Delta'$ phải là số chính phương.
- $y = 1$: $\Delta' = 2$ không chính phương, loại.
- $y = 0$: $\Delta' = 1$, $x = 1 \pm 1$, tức $x \in \{0; 2\}$.
- $y = 2$: $\Delta' = 1$, $x = -1 \pm 1$, tức $x \in \{0; -2\}$.

Thử lại, chẳng hạn $(-2; 2)$: $4 - 8 + 8 + 4 - 8 = 0$. Vậy $(x; y) \in \{(0;0), (2;0), (0;2), (-2;2)\}$.
:::

:::exercise
Tìm các số nguyên dương $x, y, z$ thỏa mãn $xy + yz + zx = xyz + 2$.

::solution
Phương trình đối xứng; trước hết tìm nghiệm với $1 \le x \le y \le z$. Khi đó $xy \le yz$, $zx \le yz$ nên
$$xyz + 2 = xy + yz + zx \le 3yz \implies xyz < 3yz \implies x < 3.$$
- $x = 1$: $y + yz + z = yz + 2 \iff y + z = 2$, nên $y = z = 1$.
- $x = 2$: $2y + yz + 2z = 2yz + 2 \iff yz - 2y - 2z + 2 = 0 \iff (y - 2)(z - 2) = 2$. Vì $z \ge y \ge 2$ nên $0 \le y - 2 \le z - 2$, suy ra $y - 2 = 1$, $z - 2 = 2$, tức $y = 3$, $z = 4$.

Thử lại: $(1;1;1)$: $3 = 1 + 2$; $(2;3;4)$: $6 + 12 + 8 = 26 = 24 + 2$.

Vậy nghiệm là $(1; 1; 1)$ và $6$ hoán vị của $(2; 3; 4)$.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
Tìm các số nguyên $x, y, z$ thỏa mãn $x^2 + 2y^2 = 5z^2$.

::solution
Hiển nhiên $(0;0;0)$ là nghiệm. Giả sử có nghiệm khác $(0;0;0)$; chọn nghiệm $(x_0; y_0; z_0)$ như vậy với $|x_0| + |y_0| + |z_0|$ nhỏ nhất.

Số chính phương chia cho $5$ dư $0, 1, 4$, nên $2y_0^2$ chia cho $5$ dư $0, 2, 3$. Ta cần $x_0^2 + 2y_0^2 \equiv 0 \pmod 5$. Nếu $x_0^2 \equiv 1$ thì cần $2y_0^2 \equiv 4$; nếu $x_0^2 \equiv 4$ thì cần $2y_0^2 \equiv 1$; cả hai đều không xảy ra. Vậy $x_0^2 \equiv 0$ và $2y_0^2 \equiv 0 \pmod 5$, suy ra $5 \mid x_0$, $5 \mid y_0$.

Đặt $x_0 = 5x_1$, $y_0 = 5y_1$: $25(x_1^2 + 2y_1^2) = 5z_0^2$, nên $z_0^2 = 5(x_1^2 + 2y_1^2)$, suy ra $5 \mid z_0$. Đặt $z_0 = 5z_1$: $x_1^2 + 2y_1^2 = 5z_1^2$. Bộ $(x_1; y_1; z_1)$ là nghiệm khác $(0;0;0)$ với tổng trị tuyệt đối bằng $\frac15$ của bộ ban đầu, mâu thuẫn với tính nhỏ nhất.

Vậy phương trình chỉ có nghiệm $(x; y; z) = (0; 0; 0)$.
:::

:::exercise
Tìm các số nguyên tố $p, q$ thỏa mãn $p^2 = 8q + 9$.

::solution
Vế phải $8q + 9$ lẻ nên $p$ lẻ. Với $p = 3$ thì $q = 0$, loại; vậy $p \ge 5$. Phương trình viết lại thành
$$(p - 3)(p + 3) = 8q.$$
Hai thừa số $p - 3$ và $p + 3$ đều chẵn; đặt $p - 3 = 2a$ với $a \ge 1$ nguyên thì $p + 3 = 2a + 6$, phương trình thành $4a(a + 3) = 8q$, tức
$$a(a + 3) = 2q.$$
- $a = 1$: $2q = 4$, $q = 2$ (nguyên tố), $p = 5$ (nguyên tố).
- $a = 2$: $2q = 10$, $q = 5$ (nguyên tố), $p = 7$ (nguyên tố).
- $a \ge 3$: nếu $a$ chẵn thì $q = \frac a2 \cdot (a + 3)$ với $\frac a2 \ge 2$ và $a + 3 \ge 7$; nếu $a$ lẻ thì $q = a \cdot \frac{a + 3}{2}$ với $a \ge 3$ và $\frac{a + 3}{2} \ge 3$. Trong cả hai trường hợp $q$ là tích của hai số lớn hơn $1$ nên là hợp số, loại.

Thử lại: $5^2 = 25 = 8 \cdot 2 + 9$ và $7^2 = 49 = 8 \cdot 5 + 9$. Vậy $(p; q) \in \{(5; 2);\ (7; 5)\}$.
:::

:::exercise
Tìm các số nguyên $x, y$ thỏa mãn $x^2 + 3xy + 2y^2 - x - y + 3 = 0$.

::solution
Ta có $x^2 + 3xy + 2y^2 = (x + y)(x + 2y)$, nên phương trình tương đương
$$(x+y)(x+2y) - (x + y) = -3 \iff (x + y)(x + 2y - 1) = -3.$$
Đặt $a = x + y$, $b = x + 2y - 1$ thì $ab = -3$ và $y = b - a + 1$, $x = a - y = 2a - b - 1$.

| $(a; b)$ | $(1; -3)$ | $(-1; 3)$ | $(3; -1)$ | $(-3; 1)$ |
|---|---|---|---|---|
| $y = b - a + 1$ | $-3$ | $5$ | $-3$ | $5$ |
| $x = 2a - b - 1$ | $4$ | $-6$ | $6$ | $-8$ |

Thử lại, chẳng hạn $(4; -3)$: $16 - 36 + 18 - 4 + 3 + 3 = 0$. Vậy $(x; y) \in \{(4; -3), (-6; 5), (6; -3), (-8; 5)\}$.
:::

:::exercise
Tìm các số nguyên $x, y$ thỏa mãn $y^2 = x^4 + 2x^3 + 2x^2 + x + 3$.

::solution
Nhân hai vế với $4$: $(2y)^2 = 4x^4 + 8x^3 + 8x^2 + 4x + 12$. Đặt $m = 2x^2 + 2x + 1 = x^2 + (x+1)^2 > 0$. Ta có
$$m^2 = 4x^4 + 8x^3 + 8x^2 + 4x + 1, \quad (m+1)^2 = 4x^4 + 8x^3 + 12x^2 + 8x + 4.$$
Do đó $(2y)^2 = m^2 + 11 > m^2$ và
$$(m + 1)^2 - (2y)^2 = 4x^2 + 4x - 8 = 4(x - 1)(x + 2).$$
Nếu $x > 1$ hoặc $x < -2$ thì $(x-1)(x+2) > 0$, nên $m^2 < (2|y|)^2 < (m+1)^2$, tức số chính phương $(2|y|)^2$ nằm thực sự giữa hai số chính phương liên tiếp, vô lí. Vậy $-2 \le x \le 1$.
- $x = -2$: $y^2 = 16 - 16 + 8 - 2 + 3 = 9$, $y = \pm 3$.
- $x = -1$: $y^2 = 1 - 2 + 2 - 1 + 3 = 3$, loại.
- $x = 0$: $y^2 = 3$, loại.
- $x = 1$: $y^2 = 1 + 2 + 2 + 1 + 3 = 9$, $y = \pm 3$.

Vậy $(x; y) \in \{(1; 3), (1; -3), (-2; 3), (-2; -3)\}$.
:::

:::exercise
Tìm các số tự nhiên $x, y$ thỏa mãn $3^x + 7 = y^2$.

::solution
Xét theo môđun $4$: $3 \equiv -1 \pmod 4$ nên $3^x \equiv (-1)^x \pmod 4$.
- Nếu $x$ lẻ: $y^2 = 3^x + 7 \equiv -1 + 7 = 6 \equiv 2 \pmod 4$, vô lí vì số chính phương chia $4$ dư $0$ hoặc $1$.
- Nếu $x$ chẵn, $x = 2k$ ($k \ge 0$): $y^2 - (3^k)^2 = 7 \iff (y - 3^k)(y + 3^k) = 7$. Vì $y + 3^k > 0$ nên $y - 3^k > 0$, và $y - 3^k < y + 3^k$, do đó $y - 3^k = 1$, $y + 3^k = 7$. Suy ra $3^k = 3$, $k = 1$, $x = 2$, $y = 4$.

Thử lại: $3^2 + 7 = 16 = 4^2$. Vậy $(x; y) = (2; 4)$.
:::

</div>
