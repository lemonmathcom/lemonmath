---
title: Gifted maths (in Vietnamese): algebraic identities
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

**1. Các hằng đẳng thức mở rộng.** Với mọi số thực $a, b, c$:
- $(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$.
- $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$; $\quad a^3 - b^3 = (a-b)^3 + 3ab(a-b)$.
- $(a + b)(b + c)(c + a) = (a + b + c)(ab + bc + ca) - abc$.
- $(a + b + c)^3 - a^3 - b^3 - c^3 = 3(a + b)(b + c)(c + a)$ (chứng minh ở Bài 6).
- $a^2b^2 + b^2c^2 + c^2a^2 = (ab + bc + ca)^2 - 2abc(a + b + c)$.

**2. Hằng đẳng thức $a^3 + b^3 + c^3 - 3abc$.**
$$a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = \frac12 (a + b + c)\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right].$$
*Chứng minh.* $a^3 + b^3 + c^3 - 3abc = (a+b)^3 + c^3 - 3ab(a + b) - 3abc = (a + b + c)\left[(a+b)^2 - (a+b)c + c^2\right] - 3ab(a+b+c)$, rút gọn ngoặc vuông được $(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$.

*Hệ quả.*
- Nếu $a + b + c = 0$ thì $a^3 + b^3 + c^3 = 3abc$.
- $a^3 + b^3 + c^3 = 3abc \iff a + b + c = 0$ hoặc $a = b = c$.

**3. Phân tích đa thức thành nhân tử.** Ngoài đặt nhân tử chung, dùng hằng đẳng thức, nhóm hạng tử, còn có:
- *Tách hạng tử* (thường dựa vào nghiệm: nếu $x = x_0$ là nghiệm của $P(x)$ thì $P(x)$ chia hết cho $x - x_0$; với đa thức hệ số nguyên, nghiệm nguyên nếu có là ước của hệ số tự do).
- *Thêm bớt cùng một hạng tử* để xuất hiện hiệu hai bình phương.
- *Đặt ẩn phụ* khi biểu thức có các cụm lặp lại.

**4. Căn thức.**
- $\sqrt{A^2} = |A|$; $\sqrt{A}$ xác định khi $A \ge 0$.
- $\sqrt{m \pm 2\sqrt n} = \sqrt{a} \pm \sqrt{b}$ nếu $a + b = m$, $ab = n$, $a \ge b \ge 0$.
- Trục căn ở mẫu: $\dfrac{1}{\sqrt a + \sqrt b} = \dfrac{\sqrt a - \sqrt b}{a - b}$ ($a \ne b$).
- Với căn bậc ba: $\sqrt[3]{a}\cdot\sqrt[3]{b} = \sqrt[3]{ab}$, và nếu $x = \sqrt[3]{a} + \sqrt[3]{b}$ thì $x^3 = a + b + 3\sqrt[3]{ab}\cdot x$.

**5. Nguyên tắc.** Rút gọn biểu thức phải nêu điều kiện xác định; khi tìm giá trị của biến phải đối chiếu với điều kiện đó. Chỉ chia cho một biểu thức khi đã biết nó khác $0$.

## Các dạng toán và ví dụ

### Dạng 1: Phân tích đa thức thành nhân tử

**Phương pháp.** Quan sát bậc và cấu trúc: đa thức bậc bốn dạng $A^2 + B^2$ thì thử thêm bớt $2AB$; tích bốn nhân tử bậc nhất thì ghép cặp sao cho phần chứa biến giống nhau rồi đặt ẩn phụ.

:::example
Phân tích đa thức $4x^4 + 81$ thành nhân tử.

**Lời giải.** Thêm và bớt $2 \cdot 2x^2 \cdot 9 = 36x^2$:
$$4x^4 + 81 = (4x^4 + 36x^2 + 81) - 36x^2 = (2x^2 + 9)^2 - (6x)^2 = (2x^2 - 6x + 9)(2x^2 + 6x + 9).$$
*Nhận xét.* Hai tam thức $2x^2 \pm 6x + 9$ có $\Delta' = 9 - 18 < 0$ nên không phân tích tiếp được thành tích các nhân tử bậc nhất (với hệ số thực). Đây là kết quả cuối cùng.
:::

:::example
Phân tích đa thức $P = (x + 2)(x + 3)(x + 5)(x + 6) - 40$ thành nhân tử.

**Lời giải.** Ghép $(x + 2)(x + 6) = x^2 + 8x + 12$ và $(x + 3)(x + 5) = x^2 + 8x + 15$. Đặt $t = x^2 + 8x + 12$, ta có
$$P = t(t + 3) - 40 = t^2 + 3t - 40 = (t - 5)(t + 8).$$
Thay lại: $t - 5 = x^2 + 8x + 7 = (x + 1)(x + 7)$, $t + 8 = x^2 + 8x + 20$. Vậy
$$P = (x + 1)(x + 7)(x^2 + 8x + 20).$$
(Tam thức $x^2 + 8x + 20 = (x+4)^2 + 4 > 0$ nên không phân tích tiếp được.)
:::

### Dạng 2: Vận dụng hằng đẳng thức $a^3 + b^3 + c^3 - 3abc$

**Phương pháp.** Khi thấy tổng ba lập phương mà tổng ba cơ số bằng $0$, thay ngay bằng $3abc$. Khi có điều kiện $a^3 + b^3 + c^3 = 3abc$, tách thành hai trường hợp $a + b + c = 0$ hoặc $a = b = c$.

:::example
Giải phương trình $(2x - 3)^3 + (5 - 3x)^3 + (x - 2)^3 = 0$.

**Lời giải.** Đặt $a = 2x - 3$, $b = 5 - 3x$, $c = x - 2$. Ta có $a + b + c = (2x - 3) + (5 - 3x) + (x - 2) = 0$, nên $a^3 + b^3 + c^3 = 3abc$. Phương trình trở thành
$$3(2x - 3)(5 - 3x)(x - 2) = 0 \iff x = \frac32 \ \text{hoặc}\ x = \frac53 \ \text{hoặc}\ x = 2.$$
Vậy tập nghiệm là $S = \left\{\dfrac32; \dfrac53; 2\right\}$.

*Nhận xét.* Nếu khai triển trực tiếp, ta được một phương trình bậc ba khá cồng kềnh; nhìn ra "tổng các cơ số bằng $0$" giúp giải trong một dòng.
:::

:::example
Cho các số thực $a, b, c$ khác $0$ thỏa mãn $a^3 + b^3 + c^3 = 3abc$. Tìm tất cả các giá trị có thể của biểu thức
$$Q = \frac{a^2 + b^2 + c^2}{ab + bc + ca}.$$

**Lời giải.** Từ $a^3 + b^3 + c^3 - 3abc = \frac12(a + b + c)\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right] = 0$ suy ra $a + b + c = 0$ hoặc $a = b = c$.

*Trường hợp 1:* $a = b = c$ (khác $0$). Khi đó $ab + bc + ca = 3a^2 \ne 0$ và $Q = \dfrac{3a^2}{3a^2} = 1$.

*Trường hợp 2:* $a + b + c = 0$. Bình phương: $a^2 + b^2 + c^2 + 2(ab + bc + ca) = 0$, nên $ab + bc + ca = -\dfrac{a^2 + b^2 + c^2}{2}$. Vì $a \ne 0$ nên $a^2 + b^2 + c^2 > 0$, do đó $ab + bc + ca \ne 0$ và
$$Q = \frac{a^2 + b^2 + c^2}{-\frac12(a^2 + b^2 + c^2)} = -2.$$
Hai trường hợp không đồng thời xảy ra (vì nếu $a = b = c$ và $a + b + c = 0$ thì $a = 0$). Cả hai giá trị đều đạt được: $a = b = c = 1$ cho $Q = 1$; $a = b = 1$, $c = -2$ (thỏa mãn $1 + 1 - 8 = 3 \cdot (-2)$) cho $Q = \dfrac{6}{-3} = -2$.

Vậy $Q \in \{1; -2\}$.
:::

### Dạng 3: Rút gọn biểu thức chứa căn

**Phương pháp.** Tìm điều kiện xác định; phân tích mẫu thành nhân tử (thường $x - a^2 = (\sqrt x - a)(\sqrt x + a)$); quy đồng; rút gọn tử; triệt tiêu nhân tử chung. Với tổng nhiều số hạng có căn ở mẫu, trục căn để mỗi số hạng thành hiệu hai số liên tiếp rồi "khử liên tiếp".

:::example
Cho biểu thức
$$P = \frac{\sqrt x + 1}{\sqrt x - 2} - \frac{2\sqrt x}{\sqrt x + 2} + \frac{5\sqrt x + 2}{4 - x}.$$
a) Tìm điều kiện xác định và rút gọn $P$.
b) Tìm $x$ để $P = -\dfrac13$.
c) Chứng minh rằng $-1 < P \le 0$ với mọi $x$ thỏa mãn điều kiện xác định.

**Lời giải.**
a) Điều kiện: $x \ge 0$, $\sqrt x \ne 2$, $4 - x \ne 0$, tức $x \ge 0$ và $x \ne 4$. Mẫu chung $x - 4 = (\sqrt x - 2)(\sqrt x + 2)$, và $\dfrac{5\sqrt x + 2}{4 - x} = -\dfrac{5\sqrt x + 2}{x - 4}$. Ta có
$$P = \frac{(\sqrt x + 1)(\sqrt x + 2) - 2\sqrt x(\sqrt x - 2) - (5\sqrt x + 2)}{x - 4}.$$
Tử số bằng $(x + 3\sqrt x + 2) - (2x - 4\sqrt x) - 5\sqrt x - 2 = -x + 2\sqrt x = -\sqrt x(\sqrt x - 2)$. Do đó
$$P = \frac{-\sqrt x(\sqrt x - 2)}{(\sqrt x - 2)(\sqrt x + 2)} = -\frac{\sqrt x}{\sqrt x + 2}.$$
b) $P = -\dfrac13 \iff \dfrac{\sqrt x}{\sqrt x + 2} = \dfrac13 \iff 3\sqrt x = \sqrt x + 2 \iff \sqrt x = 1 \iff x = 1$ (thỏa mãn điều kiện).

c) Vì $\sqrt x \ge 0$ và $\sqrt x + 2 > 0$ nên $P \le 0$ (dấu bằng khi $x = 0$). Mặt khác
$$P + 1 = \frac{-\sqrt x + \sqrt x + 2}{\sqrt x + 2} = \frac{2}{\sqrt x + 2} > 0,$$
nên $P > -1$. Vậy $-1 < P \le 0$.
:::

:::example
Tính tổng
$$S = \frac{1}{1 + \sqrt3} + \frac{1}{\sqrt3 + \sqrt5} + \frac{1}{\sqrt5 + \sqrt7} + \dots + \frac{1}{\sqrt{119} + \sqrt{121}}.$$

**Lời giải.** Số hạng tổng quát là $\dfrac{1}{\sqrt{2k - 1} + \sqrt{2k + 1}}$ với $k = 1, 2, \dots, 60$ (số hạng cuối ứng với $2k + 1 = 121$, tức $k = 60$). Trục căn ở mẫu:
$$\frac{1}{\sqrt{2k - 1} + \sqrt{2k + 1}} = \frac{\sqrt{2k+1} - \sqrt{2k-1}}{(2k + 1) - (2k - 1)} = \frac{\sqrt{2k+1} - \sqrt{2k-1}}{2}.$$
Cộng lại với $k$ từ $1$ đến $60$, các số hạng trung gian triệt tiêu:
$$S = \frac12\left[(\sqrt3 - \sqrt1) + (\sqrt5 - \sqrt3) + \dots + (\sqrt{121} - \sqrt{119})\right] = \frac{\sqrt{121} - 1}{2} = \frac{11 - 1}{2} = 5.$$
:::

### Dạng 4: Tính giá trị biểu thức có căn bậc ba

**Phương pháp.** Với $x = \sqrt[3]{a} + \sqrt[3]{b}$, lập phương hai vế: $x^3 = a + b + 3\sqrt[3]{ab}\, x$. Nếu $ab$ là lập phương đúng thì được phương trình bậc ba hệ số nguyên theo $x$; nhẩm nghiệm rồi chứng minh các nghiệm khác không tồn tại.

:::example
Tính giá trị của $x = \sqrt[3]{9 + 4\sqrt5} + \sqrt[3]{9 - 4\sqrt5}$.

**Lời giải.** *Cách 1.* Đặt $u = \sqrt[3]{9 + 4\sqrt5}$, $v = \sqrt[3]{9 - 4\sqrt5}$. Khi đó $u^3 + v^3 = 18$ và $uv = \sqrt[3]{(9 + 4\sqrt5)(9 - 4\sqrt5)} = \sqrt[3]{81 - 80} = 1$. Do đó
$$x^3 = (u + v)^3 = u^3 + v^3 + 3uv(u + v) = 18 + 3x,$$
tức $x^3 - 3x - 18 = 0 \iff (x - 3)(x^2 + 3x + 6) = 0$. Vì $x^2 + 3x + 6 = \left(x + \frac32\right)^2 + \frac{15}{4} > 0$ nên $x = 3$.

*Cách 2.* Nhận thấy $\left(\dfrac{3 + \sqrt5}{2}\right)^3 = \dfrac{27 + 27\sqrt5 + 45 + 5\sqrt5}{8} = \dfrac{72 + 32\sqrt5}{8} = 9 + 4\sqrt5$, tương tự $\left(\dfrac{3 - \sqrt5}{2}\right)^3 = 9 - 4\sqrt5$. Vậy $x = \dfrac{3 + \sqrt5}{2} + \dfrac{3 - \sqrt5}{2} = 3$.
:::

### Dạng 5: Chứng minh đẳng thức có điều kiện

**Phương pháp.** Đặt ẩn phụ để điều kiện trở nên gọn; biểu diễn biểu thức cần chứng minh qua các tổng đối xứng $u + v + w$, $uv + vw + wu$, $uvw$; dùng điều kiện để thay thế.

:::example
Cho các số thực $a, b, c, x, y, z$ khác $0$ thỏa mãn
$$\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 3 \quad \text{và} \quad \frac{a}{x} + \frac{b}{y} + \frac{c}{z} = 0.$$
Chứng minh rằng $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} + \dfrac{z^2}{c^2} = 9$.

**Lời giải.** Đặt $u = \dfrac xa$, $v = \dfrac yb$, $w = \dfrac zc$ (đều khác $0$). Giả thiết trở thành
$$u + v + w = 3, \qquad \frac1u + \frac1v + \frac1w = 0.$$
Đẳng thức thứ hai tương đương $\dfrac{uv + vw + wu}{uvw} = 0$, mà $uvw \ne 0$ nên $uv + vw + wu = 0$. Do đó
$$\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = u^2 + v^2 + w^2 = (u + v + w)^2 - 2(uv + vw + wu) = 9 - 0 = 9.$$
(Điều kiện của bài là có thể xảy ra, chẳng hạn $u = -1$, $v = w = 2$.)
:::

## Sai lầm thường gặp

:::warning
- Viết $\sqrt{A^2} = A$ mà quên trị tuyệt đối. Ví dụ $\sqrt{11 - 6\sqrt2} = \sqrt{(3 - \sqrt2)^2} = |3 - \sqrt2| = 3 - \sqrt2$ chỉ đúng vì $3 > \sqrt2$; còn $\sqrt{(1 - \sqrt3)^2} = \sqrt3 - 1$ chứ không phải $1 - \sqrt3$.
- Rút gọn biểu thức mà không nêu điều kiện xác định, hoặc tìm được $x$ rồi không đối chiếu điều kiện (chẳng hạn trong Ví dụ 5, nếu một câu hỏi dẫn tới $x = 4$ thì giá trị này phải bị loại).
- Từ $a^3 + b^3 + c^3 = 3abc$ chỉ suy ra $a + b + c = 0$ mà bỏ sót trường hợp $a = b = c$ (hoặc ngược lại).
- Phân tích đa thức chưa triệt để (dừng ở $(x^2 + 8x + 7)(x^2 + 8x + 20)$ trong Ví dụ 2), hoặc chia hai vế cho một biểu thức chứa biến mà không kiểm tra nó khác $0$.
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
Phân tích các đa thức sau thành nhân tử:
a) $x^3 - 7x + 6$; $\quad$ b) $x^4 + x^2 + 1$.

::solution
a) Đa thức có nghiệm $x = 1$ (vì $1 - 7 + 6 = 0$). Tách $-7x = -x - 6x$:
$$x^3 - x - 6x + 6 = x(x-1)(x+1) - 6(x - 1) = (x - 1)(x^2 + x - 6) = (x - 1)(x - 2)(x + 3).$$
b) $x^4 + x^2 + 1 = (x^4 + 2x^2 + 1) - x^2 = (x^2 + 1)^2 - x^2 = (x^2 - x + 1)(x^2 + x + 1)$.
:::

:::exercise
Tính giá trị các biểu thức:
$$A = \sqrt{5 + \sqrt{21}} + \sqrt{5 - \sqrt{21}}, \qquad B = \sqrt{11 + 6\sqrt2} - \sqrt{11 - 6\sqrt2}.$$

::solution
Nhân $A$ với $\sqrt2$:
$$\sqrt2 A = \sqrt{10 + 2\sqrt{21}} + \sqrt{10 - 2\sqrt{21}} = \sqrt{(\sqrt7 + \sqrt3)^2} + \sqrt{(\sqrt7 - \sqrt3)^2} = (\sqrt7 + \sqrt3) + (\sqrt7 - \sqrt3) = 2\sqrt7,$$
(ở đây $\sqrt7 > \sqrt3$), nên $A = \dfrac{2\sqrt7}{\sqrt2} = \sqrt{14}$.

(Cách khác: $A > 0$ và $A^2 = 10 + 2\sqrt{25 - 21} = 14$, nên $A = \sqrt{14}$.)

Với $B$: $11 \pm 6\sqrt2 = 9 \pm 2\cdot 3\sqrt2 + 2 = (3 \pm \sqrt2)^2$, và $3 - \sqrt2 > 0$, nên $B = (3 + \sqrt2) - (3 - \sqrt2) = 2\sqrt2$.
:::

:::exercise
Cho số thực $x \ne 0$ thỏa mãn $x + \dfrac1x = 3$. Tính $x^2 + \dfrac{1}{x^2}$, $x^3 + \dfrac{1}{x^3}$ và $x^5 + \dfrac{1}{x^5}$.

::solution
Đặt $s = x + \dfrac1x = 3$.
- $x^2 + \dfrac{1}{x^2} = s^2 - 2 = 7$.
- $x^3 + \dfrac{1}{x^3} = s^3 - 3s = 27 - 9 = 18$.
- $\left(x^2 + \dfrac1{x^2}\right)\left(x^3 + \dfrac1{x^3}\right) = x^5 + \dfrac1{x^5} + x + \dfrac1x$, nên $x^5 + \dfrac{1}{x^5} = 7 \cdot 18 - 3 = 123$.
:::

:::exercise
Cho biểu thức $P = \dfrac{\sqrt x}{\sqrt x - 1} - \dfrac{2\sqrt x - 1}{x - \sqrt x}$ với $x > 0$, $x \ne 1$.
a) Rút gọn $P$. $\quad$ b) Tìm $x$ để $P < \dfrac12$.

::solution
a) Với $x > 0$, $x \ne 1$: $x - \sqrt x = \sqrt x(\sqrt x - 1)$. Quy đồng:
$$P = \frac{x - (2\sqrt x - 1)}{\sqrt x(\sqrt x - 1)} = \frac{(\sqrt x - 1)^2}{\sqrt x(\sqrt x - 1)} = \frac{\sqrt x - 1}{\sqrt x}.$$
b) Vì $\sqrt x > 0$: $P < \dfrac12 \iff 2(\sqrt x - 1) < \sqrt x \iff \sqrt x < 2 \iff x < 4$. Kết hợp điều kiện: $0 < x < 4$ và $x \ne 1$.
:::

:::exercise
Cho hai số thực $a, b$ thỏa mãn $a + b = 5$ và $ab = 3$. Tính $a^2 + b^2$, $a^3 + b^3$, $a^4 + b^4$ và $|a - b|$.

::solution
$a^2 + b^2 = (a + b)^2 - 2ab = 25 - 6 = 19$.
$a^3 + b^3 = (a + b)^3 - 3ab(a + b) = 125 - 45 = 80$.
$a^4 + b^4 = (a^2 + b^2)^2 - 2a^2b^2 = 361 - 18 = 343$.
$(a - b)^2 = (a + b)^2 - 4ab = 25 - 12 = 13$, nên $|a - b| = \sqrt{13}$.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
a) Phân tích đa thức $(x^2 + 3x + 1)(x^2 + 3x + 3) - 3$ thành nhân tử.
b) Chứng minh rằng $(x + y + z)^3 - x^3 - y^3 - z^3 = 3(x + y)(y + z)(z + x)$ với mọi $x, y, z$.

::solution
a) Đặt $t = x^2 + 3x + 2$, biểu thức bằng $(t - 1)(t + 1) - 3 = t^2 - 4 = (t - 2)(t + 2) = (x^2 + 3x)(x^2 + 3x + 4) = x(x + 3)(x^2 + 3x + 4)$. Tam thức $x^2 + 3x + 4$ có $\Delta = 9 - 16 < 0$ nên không phân tích tiếp.

b) Ta có $(x + y + z)^3 - x^3 = (y + z)\left[(x + y + z)^2 + (x + y + z)x + x^2\right]$ và $y^3 + z^3 = (y + z)(y^2 - yz + z^2)$. Hiệu của chúng bằng $(y + z)\cdot K$ với
$$K = (x+y+z)^2 + x(x + y + z) + x^2 - y^2 + yz - z^2.$$
Khai triển: $K = x^2 + y^2 + z^2 + 2xy + 2yz + 2zx + x^2 + xy + xz + x^2 - y^2 + yz - z^2 = 3x^2 + 3xy + 3yz + 3zx = 3(x + y)(x + z)$.

Vậy $(x + y + z)^3 - x^3 - y^3 - z^3 = 3(x + y)(y + z)(z + x)$.
:::

:::exercise
Tính tổng
$$S = \frac{1}{2\sqrt1 + 1\sqrt2} + \frac{1}{3\sqrt2 + 2\sqrt3} + \frac{1}{4\sqrt3 + 3\sqrt4} + \dots + \frac{1}{25\sqrt{24} + 24\sqrt{25}}.$$

::solution
Số hạng tổng quát (với $k = 1, 2, \dots, 24$):
$$\frac{1}{(k+1)\sqrt k + k\sqrt{k+1}} = \frac{1}{\sqrt k\sqrt{k+1}\left(\sqrt{k+1} + \sqrt k\right)} = \frac{\sqrt{k+1} - \sqrt k}{\sqrt k \sqrt{k+1}} = \frac{1}{\sqrt k} - \frac{1}{\sqrt{k+1}}.$$
Cộng lại: $S = \dfrac{1}{\sqrt1} - \dfrac{1}{\sqrt{25}} = 1 - \dfrac15 = \dfrac45$.
:::

:::exercise
Cho các số thực $a, b, c$ thỏa mãn $a + b + c = 0$. Chứng minh rằng
$$a^4 + b^4 + c^4 = 2(ab + bc + ca)^2.$$

::solution
Đặt $q = ab + bc + ca$. Từ $a + b + c = 0$:
- $a^2 + b^2 + c^2 = (a + b + c)^2 - 2q = -2q$;
- $a^2b^2 + b^2c^2 + c^2a^2 = q^2 - 2abc(a + b + c) = q^2$.

Do đó $a^4 + b^4 + c^4 = (a^2 + b^2 + c^2)^2 - 2(a^2b^2 + b^2c^2 + c^2a^2) = 4q^2 - 2q^2 = 2q^2$, điều phải chứng minh.

(Hệ quả: khi $a + b + c = 0$ thì $2(a^4 + b^4 + c^4) = (a^2 + b^2 + c^2)^2$.)
:::

:::exercise
Cho các số thực $a, b, c$ thỏa mãn $a + b + c = 6$, $a^2 + b^2 + c^2 = 14$ và $abc = 6$. Tính $ab + bc + ca$, $a^3 + b^3 + c^3$ và $(a + b)(b + c)(c + a)$.

::solution
$ab + bc + ca = \dfrac{(a + b + c)^2 - (a^2 + b^2 + c^2)}{2} = \dfrac{36 - 14}{2} = 11$.

$a^3 + b^3 + c^3 = 3abc + (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = 18 + 6\cdot(14 - 11) = 36$.

$(a + b)(b + c)(c + a) = (a + b + c)(ab + bc + ca) - abc = 66 - 6 = 60$.

(Kiểm tra: $a, b, c$ là các nghiệm của $t^3 - 6t^2 + 11t - 6 = (t-1)(t-2)(t-3)$, tức là $1, 2, 3$; quả thật $1 + 8 + 27 = 36$, $3\cdot 5 \cdot 4 = 60$.)
:::

:::exercise
Giải phương trình $(x - 1)^3 + (2x + 3)^3 = (3x + 2)^3$.

::solution
Phương trình tương đương $(x - 1)^3 + (2x + 3)^3 + (-3x - 2)^3 = 0$. Ba cơ số có tổng $(x - 1) + (2x + 3) + (-3x - 2) = 0$, nên phương trình tương đương
$$3(x - 1)(2x + 3)(-3x - 2) = 0 \iff x = 1 \ \text{hoặc}\ x = -\frac32 \ \text{hoặc}\ x = -\frac23.$$
Vậy $S = \left\{1; -\dfrac32; -\dfrac23\right\}$.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
Chứng minh rằng $x = \sqrt[3]{45 + 29\sqrt2} + \sqrt[3]{45 - 29\sqrt2}$ là một số nguyên và tìm số nguyên đó.

::solution
Đặt $u = \sqrt[3]{45 + 29\sqrt2}$, $v = \sqrt[3]{45 - 29\sqrt2}$. Khi đó $u^3 + v^3 = 90$ và
$$uv = \sqrt[3]{45^2 - 2\cdot 29^2} = \sqrt[3]{2025 - 1682} = \sqrt[3]{343} = 7.$$
Suy ra $x^3 = u^3 + v^3 + 3uv(u + v) = 90 + 21x$, tức $x^3 - 21x - 90 = 0 \iff (x - 6)(x^2 + 6x + 15) = 0$. Vì $x^2 + 6x + 15 = (x + 3)^2 + 6 > 0$ nên $x = 6$.

(Có thể kiểm tra: $(3 + \sqrt2)^3 = 27 + 27\sqrt2 + 18 + 2\sqrt2 = 45 + 29\sqrt2$.)
:::

:::exercise
Cho các số thực dương $x, y, z$ thỏa mãn $xy + yz + zx = 5$. Chứng minh rằng
$$\frac{x}{x^2 + 5} + \frac{y}{y^2 + 5} + \frac{z}{z^2 + 5} = \frac{10}{\sqrt{(x^2 + 5)(y^2 + 5)(z^2 + 5)}}.$$

::solution
Từ giả thiết, $x^2 + 5 = x^2 + xy + yz + zx = (x + y)(x + z)$. Tương tự $y^2 + 5 = (y + x)(y + z)$, $z^2 + 5 = (z + x)(z + y)$. Do đó
$$(x^2 + 5)(y^2 + 5)(z^2 + 5) = \left[(x + y)(y + z)(z + x)\right]^2,$$
và vì $x, y, z > 0$ nên $\sqrt{(x^2 + 5)(y^2 + 5)(z^2 + 5)} = (x + y)(y + z)(z + x)$. Vế trái bằng
$$\frac{x}{(x+y)(x+z)} + \frac{y}{(y+x)(y+z)} + \frac{z}{(z+x)(z+y)} = \frac{x(y + z) + y(z + x) + z(x + y)}{(x+y)(y+z)(z+x)} = \frac{2(xy + yz + zx)}{(x+y)(y+z)(z+x)} = \frac{10}{(x+y)(y+z)(z+x)}.$$
Hai vế bằng nhau, điều phải chứng minh.
:::

:::exercise
Phân tích đa thức $a(b - c)^3 + b(c - a)^3 + c(a - b)^3$ thành nhân tử.

::solution
Gọi biểu thức là $E$. Theo Kiến thức cần nhớ, $(b - c)^3 + (c - a)^3 + (a - b)^3 = 3(a - b)(b - c)(c - a)$ (ba cơ số có tổng $0$). Ta có
$$E - c\left[(b - c)^3 + (c - a)^3 + (a - b)^3\right] = (a - c)(b - c)^3 + (b - c)(c - a)^3 = (a - c)(b - c)\left[(b - c)^2 - (a - c)^2\right].$$
Mà $(b - c)^2 - (a - c)^2 = (b - a)(a + b - 2c)$, và $(a - c)(b - a) = (c - a)(a - b)$, nên vế phải bằng $(a - b)(b - c)(c - a)(a + b - 2c)$. Suy ra
$$E = 3c(a - b)(b - c)(c - a) + (a - b)(b - c)(c - a)(a + b - 2c) = (a - b)(b - c)(c - a)(a + b + c).$$
(Kiểm tra tại $a = 0, b = 1, c = 2$: $E = 0 + 1\cdot 8 + 2\cdot(-1) = 6$ và $(-1)(-1)(2)(3) = 6$.)
:::

:::exercise
a) Chứng minh rằng với mọi số nguyên dương $n$:
$$\sqrt{1 + \frac{1}{n^2} + \frac{1}{(n+1)^2}} = 1 + \frac1n - \frac{1}{n+1}.$$
b) Tính $S = \sqrt{1 + \dfrac{1}{1^2} + \dfrac{1}{2^2}} + \sqrt{1 + \dfrac{1}{2^2} + \dfrac{1}{3^2}} + \dots + \sqrt{1 + \dfrac{1}{49^2} + \dfrac{1}{50^2}}$.

::solution
a) Vế phải dương. Bình phương vế phải:
$$\left(1 + \frac1n - \frac1{n+1}\right)^2 = 1 + \frac1{n^2} + \frac1{(n+1)^2} + \frac2n - \frac2{n+1} - \frac{2}{n(n+1)}.$$
Vì $\dfrac2n - \dfrac2{n+1} = \dfrac{2}{n(n+1)}$ nên ba số hạng cuối triệt tiêu, còn lại đúng biểu thức dưới dấu căn ở vế trái. Do hai vế đều không âm nên đẳng thức được chứng minh.

b) Áp dụng a) với $n = 1, 2, \dots, 49$:
$$S = 49 + \left(1 - \frac12\right) + \left(\frac12 - \frac13\right) + \dots + \left(\frac1{49} - \frac1{50}\right) = 49 + 1 - \frac1{50} = \frac{2499}{50}.$$
:::

:::exercise
Cho các số thực $x, y$ thỏa mãn $\left(x + \sqrt{x^2 + 3}\right)\left(y + \sqrt{y^2 + 3}\right) = 3$. Tính giá trị của biểu thức $M = x^3 + y^3 - 3(x + y) + 5$.

::solution
Vì $\sqrt{x^2 + 3} > \sqrt{x^2} = |x| \ge \pm x$ nên $x + \sqrt{x^2 + 3} > 0$ và $\sqrt{x^2 + 3} - x > 0$; ngoài ra $\left(\sqrt{x^2+3} + x\right)\left(\sqrt{x^2+3} - x\right) = 3$. Từ giả thiết:
$$y + \sqrt{y^2 + 3} = \frac{3}{x + \sqrt{x^2 + 3}} = \sqrt{x^2 + 3} - x. \tag{1}$$
Tương tự (vai trò của $x, y$ như nhau):
$$x + \sqrt{x^2 + 3} = \sqrt{y^2 + 3} - y. \tag{2}$$
Cộng (1) và (2): $x + y + \sqrt{x^2+3} + \sqrt{y^2+3} = \sqrt{x^2+3} + \sqrt{y^2+3} - (x + y)$, suy ra $x + y = 0$.

Khi đó $x^3 + y^3 = (x + y)(x^2 - xy + y^2) = 0$, nên $M = 0 - 0 + 5 = 5$.
:::

</div>
