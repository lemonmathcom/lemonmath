---
title: Gifted maths (in Vietnamese): inequalities and extrema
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

**1. Tính chất cơ bản.** Với mọi $A$: $A^2 \ge 0$, dấu bằng khi $A = 0$. Cộng hai bất đẳng thức cùng chiều được bất đẳng thức cùng chiều; nhân hai vế với số âm thì đổi chiều; chỉ được nhân vế với vế hai bất đẳng thức cùng chiều khi các vế đều không âm.

**2. Các bất đẳng thức phụ hay dùng.** (Chứng minh bằng cách đưa về tổng bình phương.)
- $a^2 + b^2 \ge 2ab$; $\ (a + b)^2 \ge 4ab$; $\ 2(a^2 + b^2) \ge (a + b)^2$. Dấu bằng khi $a = b$.
- $a^2 + b^2 + c^2 \ge ab + bc + ca$, vì hiệu hai vế bằng $\frac12\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right]$. Hệ quả: $3(a^2 + b^2 + c^2) \ge (a + b + c)^2 \ge 3(ab + bc + ca)$.
- Với $a, b > 0$: $\dfrac1a + \dfrac1b \ge \dfrac{4}{a + b}$.

**3. Bất đẳng thức Cô-si (AM-GM).**
- Hai số: với $a, b \ge 0$ thì $\dfrac{a + b}{2} \ge \sqrt{ab}$, dấu bằng khi $a = b$. (Vì $a + b - 2\sqrt{ab} = (\sqrt a - \sqrt b)^2 \ge 0$.)
- Ba số: với $a, b, c \ge 0$ thì $\dfrac{a + b + c}{3} \ge \sqrt[3]{abc}$, dấu bằng khi $a = b = c$. (Đặt $a = x^3$, $b = y^3$, $c = z^3$ với $x, y, z \ge 0$; khi đó $x^3 + y^3 + z^3 - 3xyz = \frac12(x + y + z)\left[(x - y)^2 + (y - z)^2 + (z - x)^2\right] \ge 0$.)

**4. Bất đẳng thức Bu-nhi-a-cốp-xki (Cauchy-Schwarz).**
- $(ax + by)^2 \le (a^2 + b^2)(x^2 + y^2)$, vì hiệu hai vế bằng $(ay - bx)^2$. Dấu bằng khi $ay = bx$ (thường viết $\frac ax = \frac by$).
- $(ax + by + cz)^2 \le (a^2 + b^2 + c^2)(x^2 + y^2 + z^2)$, dấu bằng khi $(a; b; c)$ và $(x; y; z)$ tỉ lệ.

**5. Dạng phân thức (Cauchy-Schwarz dạng Engel).** Với $x, y, z > 0$:
$$\frac{a^2}{x} + \frac{b^2}{y} \ge \frac{(a + b)^2}{x + y}, \qquad \frac{a^2}{x} + \frac{b^2}{y} + \frac{c^2}{z} \ge \frac{(a + b + c)^2}{x + y + z}.$$
Chứng minh dạng hai số: $\left(\dfrac{a^2}{x} + \dfrac{b^2}{y}\right)(x + y) - (a + b)^2 = \dfrac{(ay - bx)^2}{xy} \ge 0$; dạng ba số làm tương tự (áp dụng dạng hai số hai lần). Dấu bằng khi $\dfrac ax = \dfrac by = \dfrac cz$.

**6. Quy trình tìm GTNN (GTLN).** Muốn khẳng định $m$ là GTNN của $P$ phải làm đủ hai việc: (i) chứng minh $P \ge m$ với mọi giá trị thỏa mãn điều kiện; (ii) chỉ ra (ít nhất) một giá trị của biến thỏa mãn điều kiện để $P = m$.

**7. Kĩ thuật điểm rơi.** Dự đoán trước dấu bằng xảy ra tại đâu (thường tại điểm "đối xứng" hoặc tại biên của miền), rồi tách, ghép các hạng tử sao cho mỗi lần dùng Cô-si hay Bu-nhi-a-cốp-xki, dấu bằng đều xảy ra tại chính điểm đó.

## Các dạng toán và ví dụ

### Dạng 1: Biến đổi tương đương

**Phương pháp.** Chuyển vế, biến đổi tương đương bất đẳng thức cần chứng minh về một bất đẳng thức hiển nhiên đúng: tổng các bình phương không âm, tích các thừa số cùng dấu, ...

:::example
Chứng minh rằng với mọi số thực $x, y$ ta có $x^2 + 5y^2 + 1 \ge 4xy + 2y$. Khi nào xảy ra dấu bằng?

**Lời giải.** Bất đẳng thức tương đương
$$x^2 - 4xy + 4y^2 + y^2 - 2y + 1 \ge 0 \iff (x - 2y)^2 + (y - 1)^2 \ge 0,$$
luôn đúng. Dấu bằng xảy ra khi và chỉ khi $x - 2y = 0$ và $y - 1 = 0$, tức $x = 2$, $y = 1$.
:::

:::example
a) Chứng minh rằng với $a, b > 0$ thì $a^3 + b^3 \ge ab(a + b)$.
b) Cho $a, b, c > 0$. Chứng minh rằng
$$\frac{a^3 + b^3}{ab} + \frac{b^3 + c^3}{bc} + \frac{c^3 + a^3}{ca} \ge 2(a + b + c).$$

**Lời giải.** a) Ta có
$$a^3 + b^3 - ab(a + b) = (a + b)(a^2 - ab + b^2) - ab(a + b) = (a + b)(a - b)^2 \ge 0$$
vì $a + b > 0$. Dấu bằng khi $a = b$.

b) Theo câu a), chia hai vế cho $ab > 0$: $\dfrac{a^3 + b^3}{ab} \ge a + b$. Tương tự $\dfrac{b^3 + c^3}{bc} \ge b + c$, $\dfrac{c^3 + a^3}{ca} \ge c + a$. Cộng ba bất đẳng thức được điều phải chứng minh. Dấu bằng khi $a = b = c$.
:::

### Dạng 2: Bất đẳng thức Cô-si và kĩ thuật điểm rơi

**Phương pháp.** Để tìm GTNN của tổng, ta ghép các hạng tử thành những cặp (bộ ba) có tích không đổi rồi dùng Cô-si. Hệ số tách được chọn sao cho các số hạng trong mỗi lần dùng Cô-si bằng nhau tại điểm rơi.

:::example
Cho $x \ge 3$. Tìm GTNN của $A = 2x + \dfrac3x$.

**Lời giải.** *Phân tích.* Nếu dùng ngay Cô-si: $2x + \dfrac3x \ge 2\sqrt6$, dấu bằng khi $2x = \dfrac3x$, tức $x = \sqrt{\frac32} < 3$, không thuộc miền xét, nên $2\sqrt6$ không phải GTNN. Trên miền $x \ge 3$, khi $x$ tăng thì $2x$ tăng nhanh còn $\frac3x$ chỉ giảm chậm, nên ta dự đoán GTNN đạt tại biên $x = 3$. Ta tìm $k > 0$ sao cho hai số $kx$ và $\frac3x$ bằng nhau khi $x = 3$: $3k = 1$, tức $k = \frac13$.

*Lời giải.* Với $x \ge 3$:
$$A = \left(\frac x3 + \frac3x\right) + \frac{5x}{3} \ge 2\sqrt{\frac x3 \cdot \frac3x} + \frac{5\cdot 3}{3} = 2 + 5 = 7.$$
Dấu bằng xảy ra khi $\frac x3 = \frac3x$ và $x = 3$, tức $x = 3$. Khi đó $A = 6 + 1 = 7$.

Vậy GTNN của $A$ là $7$, đạt được khi $x = 3$.
:::

:::example
Cho $x > 0$. Tìm GTNN của $A = x^2 + \dfrac{16}{x}$.

**Lời giải.** Tách $\dfrac{16}{x} = \dfrac8x + \dfrac8x$ để tích ba số không phụ thuộc $x$. Áp dụng Cô-si cho ba số dương:
$$A = x^2 + \frac8x + \frac8x \ge 3\sqrt[3]{x^2 \cdot \frac8x \cdot \frac8x} = 3\sqrt[3]{64} = 12.$$
Dấu bằng khi $x^2 = \dfrac8x$, tức $x^3 = 8$, $x = 2$. Khi đó $A = 4 + 8 = 12$.

Vậy GTNN của $A$ là $12$, đạt khi $x = 2$.
:::

### Dạng 3: Bất đẳng thức Bu-nhi-a-cốp-xki và dạng phân thức

**Phương pháp.** Khi điều kiện là một tổng bậc nhất (như $x + y = 5$) còn biểu thức là tổng các bình phương (hoặc ngược lại), dùng Bu-nhi-a-cốp-xki với các hệ số chọn sao cho tích vô hướng ra đúng điều kiện. Khi biểu thức là tổng các phân thức có tử là bình phương, dùng dạng Engel.

:::example
Cho các số thực $x, y$ thỏa mãn $x + y = 5$. Tìm GTNN của $P = 2x^2 + 3y^2$.

**Lời giải.** Áp dụng Bu-nhi-a-cốp-xki:
$$25 = (x + y)^2 = \left(\frac{1}{\sqrt2}\cdot\sqrt2 x + \frac{1}{\sqrt3}\cdot\sqrt3 y\right)^2 \le \left(\frac12 + \frac13\right)(2x^2 + 3y^2) = \frac56 P.$$
Do đó $P \ge 30$. Dấu bằng khi $\dfrac{\sqrt2 x}{1/\sqrt2} = \dfrac{\sqrt3 y}{1/\sqrt3}$, tức $2x = 3y$; kết hợp $x + y = 5$ được $x = 3$, $y = 2$. Khi đó $P = 18 + 12 = 30$.

Vậy GTNN của $P$ là $30$, đạt khi $x = 3$, $y = 2$.

*Nhận xét.* Có thể thế $y = 5 - x$ để được $P = 5x^2 - 30x + 75 = 5(x - 3)^2 + 30 \ge 30$. Tuy nhiên với ba biến trở lên, Bu-nhi-a-cốp-xki gọn hơn nhiều (xem Bài 8).
:::

:::example
Cho $a, b, c > 0$. Chứng minh rằng
$$\frac{a^2}{b + 2c} + \frac{b^2}{c + 2a} + \frac{c^2}{a + 2b} \ge \frac{a + b + c}{3}.$$

**Lời giải.** Các mẫu đều dương. Áp dụng bất đẳng thức Cauchy-Schwarz dạng Engel:
$$\frac{a^2}{b + 2c} + \frac{b^2}{c + 2a} + \frac{c^2}{a + 2b} \ge \frac{(a + b + c)^2}{(b + 2c) + (c + 2a) + (a + 2b)} = \frac{(a + b + c)^2}{3(a + b + c)} = \frac{a + b + c}{3}.$$
Dấu bằng xảy ra khi $\dfrac{a}{b + 2c} = \dfrac{b}{c + 2a} = \dfrac{c}{a + 2b}$. Theo tính chất dãy tỉ số bằng nhau, giá trị chung bằng $\dfrac{a + b + c}{3(a + b + c)} = \dfrac13$, nên $3a = b + 2c$, $3b = c + 2a$. Từ phương trình đầu $b = 3a - 2c$, thay vào phương trình sau: $9a - 6c = c + 2a$, tức $a = c$, rồi $b = a$. Vậy dấu bằng xảy ra khi và chỉ khi $a = b = c$.
:::

### Dạng 4: GTLN, GTNN có điều kiện (câu khó cuối đề)

**Phương pháp.** Đưa biểu thức về một đại lượng trung gian (chẳng hạn $s = a + b$ hoặc $q = ab$) mà điều kiện cho ta miền giá trị; sau đó dùng điểm rơi. Với bài tìm cả GTLN lẫn GTNN, hai chiều thường cần hai công cụ khác nhau và điểm rơi khác nhau (GTLN tại tâm, GTNN tại biên, hoặc ngược lại).

:::example
Cho $a, b > 0$ thỏa mãn $a + b \le 2$. Tìm GTNN của $P = a + b + \dfrac4a + \dfrac4b$.

**Lời giải.** Theo bất đẳng thức $\dfrac1a + \dfrac1b \ge \dfrac4{a + b}$, ta có $\dfrac4a + \dfrac4b \ge \dfrac{16}{a + b}$. Đặt $s = a + b$ thì $0 < s \le 2$ và
$$P \ge s + \frac{16}{s} = \left(s + \frac4s\right) + \frac{12}{s} \ge 2\sqrt{s \cdot \frac4s} + \frac{12}{2} = 4 + 6 = 10.$$
(Ta tách $\frac{16}{s} = \frac4s + \frac{12}{s}$ để Cô-si cho $s$ và $\frac4s$ xảy ra dấu bằng tại $s = 2$; còn $\frac{12}{s} \ge 6$ do $s \le 2$.)

Dấu bằng khi $a = b$, $s = 2$, tức $a = b = 1$; khi đó $P = 2 + 4 + 4 = 10$.

Vậy GTNN của $P$ là $10$, đạt khi $a = b = 1$.
:::

:::example
Cho các số thực không âm $x, y, z$ thỏa mãn $x + y + z = 3$. Tìm GTLN và GTNN của
$$P = \sqrt{x + 1} + \sqrt{y + 1} + \sqrt{z + 1}.$$

**Lời giải.** *GTLN.* Áp dụng Bu-nhi-a-cốp-xki cho hai bộ $(1; 1; 1)$ và $(\sqrt{x+1}; \sqrt{y+1}; \sqrt{z+1})$:
$$P^2 \le (1 + 1 + 1)\left[(x + 1) + (y + 1) + (z + 1)\right] = 3 \cdot 6 = 18,$$
nên $P \le 3\sqrt2$. Dấu bằng khi $x + 1 = y + 1 = z + 1$, tức $x = y = z = 1$. Vậy GTLN của $P$ là $3\sqrt2$.

*GTNN.* Bổ đề: với $u, v \ge 0$ thì $\sqrt{1 + u} + \sqrt{1 + v} \ge 1 + \sqrt{1 + u + v}$, dấu bằng khi $uv = 0$.

Thật vậy, hai vế dương nên bất đẳng thức tương đương với bất đẳng thức giữa các bình phương:
$$2 + u + v + 2\sqrt{(1 + u)(1 + v)} \ge 2 + u + v + 2\sqrt{1 + u + v} \iff (1 + u)(1 + v) \ge 1 + u + v \iff uv \ge 0,$$
luôn đúng.

Áp dụng bổ đề hai lần:
$$P \ge 1 + \sqrt{1 + x + y} + \sqrt{1 + z} \ge 1 + 1 + \sqrt{1 + x + y + z} = 2 + \sqrt4 = 4.$$
Dấu bằng xảy ra chẳng hạn khi $(x; y; z) = (3; 0; 0)$: $P = 2 + 1 + 1 = 4$.

Vậy GTNN của $P$ là $4$ (đạt khi một biến bằng $3$, hai biến còn lại bằng $0$), GTLN của $P$ là $3\sqrt2$ (đạt khi $x = y = z = 1$).
:::

## Sai lầm thường gặp

:::warning
- Dùng Cô-si cho các số có thể âm (Cô-si chỉ đúng với các số không âm); hoặc nhân vế với vế hai bất đẳng thức cùng chiều khi các vế có thể âm.
- Kết luận GTNN khi dấu bằng không xảy ra trong miền đang xét, như viết "$2x + \frac3x \ge 2\sqrt6$ nên GTNN là $2\sqrt6$" với điều kiện $x \ge 3$ (Ví dụ 3).
- Cộng hoặc nhân nhiều bất đẳng thức mà dấu bằng của chúng xảy ra tại những điểm khác nhau, nên giá trị cuối cùng không đạt được.
- Chỉ chứng minh $P \ge m$ mà không chỉ ra giá trị của biến để $P = m$, hoặc chỉ "thử vài giá trị" rồi kết luận GTNN.
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
Chứng minh rằng với mọi số thực $x, y$:
a) $x^2 + y^2 + 5 \ge 2x + 4y$; $\quad$ b) $2(x^2 + y^2) \ge (x + y)^2$.
Chỉ rõ khi nào xảy ra dấu bằng.

::solution
a) Bất đẳng thức tương đương $(x^2 - 2x + 1) + (y^2 - 4y + 4) \ge 0 \iff (x - 1)^2 + (y - 2)^2 \ge 0$, luôn đúng. Dấu bằng khi $x = 1$, $y = 2$.
b) Tương đương $2x^2 + 2y^2 - x^2 - 2xy - y^2 \ge 0 \iff (x - y)^2 \ge 0$, luôn đúng. Dấu bằng khi $x = y$.
:::

:::exercise
Cho $x > 2$. Tìm GTNN của $A = x + \dfrac{9}{x - 2}$.

::solution
Với $x > 2$ thì $x - 2 > 0$. Theo Cô-si:
$$A = (x - 2) + \frac{9}{x - 2} + 2 \ge 2\sqrt9 + 2 = 8.$$
Dấu bằng khi $x - 2 = \dfrac{9}{x - 2}$, tức $(x - 2)^2 = 9$, $x = 5$ (vì $x > 2$). Khi đó $A = 5 + 3 = 8$. Vậy GTNN của $A$ là $8$, đạt khi $x = 5$.
:::

:::exercise
a) Chứng minh rằng với $a, b > 0$ thì $\dfrac1a + \dfrac1b \ge \dfrac{4}{a + b}$.
b) Cho $a, b, c > 0$. Chứng minh rằng $\dfrac{1}{a + b} + \dfrac{1}{b + c} + \dfrac{1}{c + a} \le \dfrac12\left(\dfrac1a + \dfrac1b + \dfrac1c\right)$.

::solution
a) Với $a, b > 0$, nhân hai vế với $ab(a + b) > 0$: bất đẳng thức tương đương $(a + b)^2 \ge 4ab \iff (a - b)^2 \ge 0$, luôn đúng. Dấu bằng khi $a = b$.
b) Theo a): $\dfrac{1}{a + b} \le \dfrac14\left(\dfrac1a + \dfrac1b\right)$, $\dfrac{1}{b + c} \le \dfrac14\left(\dfrac1b + \dfrac1c\right)$, $\dfrac{1}{c + a} \le \dfrac14\left(\dfrac1c + \dfrac1a\right)$. Cộng lại:
$$\frac{1}{a + b} + \frac{1}{b + c} + \frac{1}{c + a} \le \frac14 \cdot 2\left(\frac1a + \frac1b + \frac1c\right) = \frac12\left(\frac1a + \frac1b + \frac1c\right).$$
Dấu bằng khi $a = b = c$.
:::

:::exercise
Tìm GTLN và GTNN của biểu thức $B = \dfrac{6x - 8}{x^2 + 1}$.

::solution
Biểu thức xác định với mọi $x$ vì $x^2 + 1 > 0$.
- $1 - B = \dfrac{x^2 + 1 - 6x + 8}{x^2 + 1} = \dfrac{(x - 3)^2}{x^2 + 1} \ge 0$, nên $B \le 1$; dấu bằng khi $x = 3$ (khi đó $B = \frac{10}{10} = 1$).
- $B + 9 = \dfrac{6x - 8 + 9x^2 + 9}{x^2 + 1} = \dfrac{(3x + 1)^2}{x^2 + 1} \ge 0$, nên $B \ge -9$; dấu bằng khi $x = -\frac13$ (khi đó $B = \dfrac{-10}{10/9} = -9$).

Vậy GTLN của $B$ là $1$ (khi $x = 3$), GTNN của $B$ là $-9$ (khi $x = -\frac13$).
:::

:::exercise
Cho $x, y > 0$ thỏa mãn $x + y = 4$. Tìm GTNN của $P = \dfrac1x + \dfrac4y$.

::solution
Theo Cauchy-Schwarz dạng Engel:
$$P = \frac{1^2}{x} + \frac{2^2}{y} \ge \frac{(1 + 2)^2}{x + y} = \frac94.$$
Dấu bằng khi $\dfrac1x = \dfrac2y$, tức $y = 2x$; kết hợp $x + y = 4$ được $x = \frac43$, $y = \frac83$. Khi đó $P = \frac34 + \frac32 = \frac94$. Vậy GTNN của $P$ là $\frac94$.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
Cho $a, b, c > 0$ thỏa mãn $abc = 1$. Chứng minh rằng $a^2 + b^2 + c^2 \ge a + b + c$.

::solution
Theo Cô-si ba số: $a + b + c \ge 3\sqrt[3]{abc} = 3$. Theo mục 2 phần Kiến thức cần nhớ:
$$a^2 + b^2 + c^2 \ge \frac{(a + b + c)^2}{3} = (a + b + c)\cdot\frac{a + b + c}{3} \ge (a + b + c)\cdot 1 = a + b + c.$$
Dấu bằng khi $a = b = c = 1$.
:::

:::exercise
Cho $x \ge 2$. Tìm GTNN của $A = x^2 + \dfrac1x$.

::solution
*Điểm rơi.* Dự đoán GTNN đạt tại biên $x = 2$. Theo Ví dụ 4, $x^2 + \dfrac{16}{x} \ge 12$ với dấu bằng tại $x = 2$. Khi $x \ge 2$ thì $\dfrac{15}{x} \le \dfrac{15}{2}$. Do đó
$$A = \left(x^2 + \frac{16}{x}\right) - \frac{15}{x} \ge 12 - \frac{15}{2} = \frac92.$$
Dấu bằng khi $x = 2$; khi đó $A = 4 + \frac12 = \frac92$.

(Cách khác: $A - \dfrac92 = \dfrac{2x^3 - 9x + 2}{2x} = \dfrac{(x - 2)(2x^2 + 4x - 1)}{2x} \ge 0$ vì $x - 2 \ge 0$ và $2x^2 + 4x - 1 \ge 8 + 8 - 1 > 0$ khi $x \ge 2$.)

Vậy GTNN của $A$ là $\frac92$, đạt khi $x = 2$.
:::

:::exercise
Cho các số thực $a, b, c$ thỏa mãn $a + 2b + 3c = 14$. Tìm GTNN của $a^2 + b^2 + c^2$.

::solution
Theo Bu-nhi-a-cốp-xki:
$$196 = (1\cdot a + 2\cdot b + 3\cdot c)^2 \le (1^2 + 2^2 + 3^2)(a^2 + b^2 + c^2) = 14(a^2 + b^2 + c^2),$$
nên $a^2 + b^2 + c^2 \ge 14$. Dấu bằng khi $\dfrac a1 = \dfrac b2 = \dfrac c3 = t$; thay vào điều kiện: $t + 4t + 9t = 14$, $t = 1$, tức $(a; b; c) = (1; 2; 3)$. Khi đó $a^2 + b^2 + c^2 = 14$. Vậy GTNN là $14$.
:::

:::exercise
Cho $a, b, c > 0$ thỏa mãn $a + b + c = 1$. Tìm GTNN của $P = \dfrac1a + \dfrac4b + \dfrac9c$.

::solution
Theo Cauchy-Schwarz dạng Engel:
$$P = \frac{1^2}{a} + \frac{2^2}{b} + \frac{3^2}{c} \ge \frac{(1 + 2 + 3)^2}{a + b + c} = 36.$$
Dấu bằng khi $\dfrac1a = \dfrac2b = \dfrac3c$, tức $a : b : c = 1 : 2 : 3$; kết hợp $a + b + c = 1$: $a = \frac16$, $b = \frac13$, $c = \frac12$. Khi đó $P = 6 + 12 + 18 = 36$. Vậy GTNN của $P$ là $36$.
:::

:::exercise
Cho $a, b > 0$ thỏa mãn $a + b = 1$. Tìm GTNN của $P = \left(2 + \dfrac1a\right)\left(2 + \dfrac1b\right)$.

::solution
Khai triển và dùng $a + b = 1$:
$$P = 4 + \frac2a + \frac2b + \frac1{ab} = 4 + \frac{2(a + b)}{ab} + \frac{1}{ab} = 4 + \frac{3}{ab}.$$
Vì $ab \le \dfrac{(a + b)^2}{4} = \dfrac14$ nên $\dfrac{3}{ab} \ge 12$, do đó $P \ge 16$. Dấu bằng khi $a = b = \frac12$; khi đó $P = 4 \cdot 4 = 16$. Vậy GTNN của $P$ là $16$.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
Cho $a, b, c > 0$ thỏa mãn $a + b + c = 6$. Chứng minh rằng
$$\frac{1}{a^2 + 4} + \frac{1}{b^2 + 4} + \frac{1}{c^2 + 4} \ge \frac38.$$

::solution
(Kĩ thuật "Cô-si ngược dấu".) Với $a > 0$, ta viết
$$\frac{1}{a^2 + 4} = \frac14\cdot\frac{4}{a^2 + 4} = \frac14\left(1 - \frac{a^2}{a^2 + 4}\right).$$
Theo Cô-si, $a^2 + 4 \ge 4a > 0$, nên $\dfrac{a^2}{a^2 + 4} \le \dfrac{a^2}{4a} = \dfrac a4$. Do đó
$$\frac{1}{a^2 + 4} \ge \frac14\left(1 - \frac a4\right).$$
Viết tương tự cho $b, c$ rồi cộng lại:
$$\frac{1}{a^2 + 4} + \frac{1}{b^2 + 4} + \frac{1}{c^2 + 4} \ge \frac14\left(3 - \frac{a + b + c}{4}\right) = \frac14\left(3 - \frac64\right) = \frac38.$$
Dấu bằng khi $a = b = c = 2$.

*Ghi chú.* Nếu đánh giá trực tiếp mẫu $a^2 + 4 \ge 4a$ thì được $\frac{1}{a^2+4} \le \frac{1}{4a}$, sai chiều; vì vậy phải "đổi" phân thức sang dạng $1 - (\dots)$ trước.
:::

:::exercise
Cho các số thực $x, y$ thỏa mãn $x^2 + y^2 - xy = 3$. Tìm GTLN và GTNN của $P = x^2 + y^2$.

::solution
Từ điều kiện, $P = 3 + xy$.
- Vì $xy \le \dfrac{x^2 + y^2}{2} = \dfrac P2$, nên $P \le 3 + \dfrac P2$, tức $P \le 6$. Dấu bằng khi $x = y$, thay vào điều kiện: $x^2 = 3$. Vậy $P = 6$ khi $x = y = \sqrt3$ hoặc $x = y = -\sqrt3$.
- Vì $xy \ge -\dfrac{x^2 + y^2}{2} = -\dfrac P2$ (do $(x + y)^2 \ge 0$), nên $P \ge 3 - \dfrac P2$, tức $P \ge 2$. Dấu bằng khi $x = -y$, thay vào điều kiện: $3x^2 = 3$. Vậy $P = 2$ khi $(x; y) = (1; -1)$ hoặc $(-1; 1)$.

Vậy GTLN của $P$ là $6$, GTNN của $P$ là $2$.
:::

:::exercise
Cho $x, y > 0$ thỏa mãn $x + y \le 1$. Tìm GTNN của $P = \dfrac{2}{x^2 + y^2} + \dfrac{3}{xy}$.

::solution
*Điểm rơi* dự đoán là $x = y = \frac12$. Tại đó $x^2 + y^2 = 2xy = \frac12$, nên ta ghép $\dfrac{2}{x^2 + y^2}$ với $\dfrac{2}{2xy} = \dfrac{1}{xy}$:
$$P = 2\left(\frac{1}{x^2 + y^2} + \frac{1}{2xy}\right) + \frac{2}{xy}.$$
Theo bất đẳng thức $\frac1u + \frac1v \ge \frac{4}{u + v}$:
$$\frac{1}{x^2 + y^2} + \frac{1}{2xy} \ge \frac{4}{x^2 + 2xy + y^2} = \frac{4}{(x + y)^2} \ge 4.$$
Ngoài ra $xy \le \dfrac{(x + y)^2}{4} \le \dfrac14$, nên $\dfrac{2}{xy} \ge 8$. Do đó $P \ge 2\cdot 4 + 8 = 16$.

Dấu bằng khi $x^2 + y^2 = 2xy$ (tức $x = y$) và $x + y = 1$, tức $x = y = \frac12$; khi đó $P = \dfrac{2}{1/2} + \dfrac{3}{1/4} = 4 + 12 = 16$. Vậy GTNN của $P$ là $16$.
:::

:::exercise
Cho các số thực $a, b, c$ thuộc đoạn $[1; 3]$ thỏa mãn $a + b + c = 6$. Tìm GTLN và GTNN của $a^2 + b^2 + c^2$.

::solution
*GTLN.* Vì $a, b, c \in [1; 3]$ nên $(a - 1)(b - 1)(c - 1) \ge 0$ và $(3 - a)(3 - b)(3 - c) \ge 0$. Đặt $q = ab + bc + ca$; khai triển và dùng $a + b + c = 6$:
$$(a - 1)(b - 1)(c - 1) = abc - q + 6 - 1, \qquad (3 - a)(3 - b)(3 - c) = 27 - 54 + 3q - abc.$$
Cộng hai bất đẳng thức: $2q - 22 \ge 0$, tức $q \ge 11$. Suy ra
$$a^2 + b^2 + c^2 = (a + b + c)^2 - 2q = 36 - 2q \le 14.$$
Dấu bằng khi cả hai tích bằng $0$: có một số bằng $1$, một số bằng $3$, số còn lại bằng $6 - 1 - 3 = 2$. Chẳng hạn $(a; b; c) = (1; 2; 3)$: $1 + 4 + 9 = 14$.

*GTNN.* $a^2 + b^2 + c^2 \ge \dfrac{(a + b + c)^2}{3} = 12$, dấu bằng khi $a = b = c = 2$ (thuộc $[1; 3]$).

Vậy GTLN là $14$ (khi $(a; b; c)$ là một hoán vị của $(1; 2; 3)$), GTNN là $12$ (khi $a = b = c = 2$).
:::

:::exercise
Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng
$$\frac{a^3}{b + 2c} + \frac{b^3}{c + 2a} + \frac{c^3}{a + 2b} \ge 1.$$

::solution
Viết $\dfrac{a^3}{b + 2c} = \dfrac{a^4}{ab + 2ac}$ (các mẫu dương) và áp dụng Cauchy-Schwarz dạng Engel:
$$\frac{a^4}{ab + 2ac} + \frac{b^4}{bc + 2ba} + \frac{c^4}{ca + 2cb} \ge \frac{(a^2 + b^2 + c^2)^2}{3(ab + bc + ca)}.$$
Vì $ab + bc + ca \le a^2 + b^2 + c^2$ nên vế phải không nhỏ hơn $\dfrac{(a^2 + b^2 + c^2)^2}{3(a^2 + b^2 + c^2)} = \dfrac{a^2 + b^2 + c^2}{3}$. Cuối cùng
$$\frac{a^2 + b^2 + c^2}{3} \ge \frac{(a + b + c)^2}{9} = \frac{9}{9} = 1.$$
Vậy vế trái $\ge 1$. Dấu bằng khi $a = b = c = 1$.
:::

</div>
