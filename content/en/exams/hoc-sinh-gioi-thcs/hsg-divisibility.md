---
title: Gifted maths (in Vietnamese): divisibility and congruences
description: "A Vietnamese-language topic set for gifted students in grades 6–8, with worked examples and three levels of exercises."
minutes: 120
type: pack
textlang: vi
---

This topic set is for students in grades 6–8 who are preparing for competitions. It has a summary of the theory, problem types with worked examples, and exercises at three levels with solutions.

:::note Written in Vietnamese
This topic set prepares students for provincial competitions and specialised-school entrance exams in Vietnam, so the questions and solutions are in Vietnamese. For similar topics in English, see [Maths Olympiad prep](exam:olympiad).
:::

<div lang="vi">

## Kiến thức cần nhớ

**1. Định nghĩa và tính chất cơ bản.** Với các số nguyên $a, b$ ($b \ne 0$), ta nói $a$ chia hết cho $b$, kí hiệu $a \,\vdots\, b$ (hay $b \mid a$), nếu có số nguyên $q$ sao cho $a = bq$.

- Nếu $a \,\vdots\, b$ và $b \,\vdots\, c$ thì $a \,\vdots\, c$.
- Nếu $a \,\vdots\, m$ và $b \,\vdots\, m$ thì $(xa + yb) \,\vdots\, m$ với mọi số nguyên $x, y$.
- Nếu $a \,\vdots\, m$, $a \,\vdots\, n$ và $\text{ƯCLN}(m, n) = 1$ thì $a \,\vdots\, mn$.
- Nếu $ab \,\vdots\, m$ và $\text{ƯCLN}(b, m) = 1$ thì $a \,\vdots\, m$.

**2. Tích các số nguyên liên tiếp.** Trong $k$ số nguyên liên tiếp có đúng một số chia hết cho $k$. Do đó tích của 2 số nguyên liên tiếp chia hết cho 2; tích của 3 số nguyên liên tiếp chia hết cho 6; tích của 4 số nguyên liên tiếp chia hết cho 24 (có hai số chẵn liên tiếp, một trong hai chia hết cho 4 nên tích chia hết cho 8, lại có một số chia hết cho 3); tích của 5 số nguyên liên tiếp chia hết cho 120.

**3. Dấu hiệu chia hết.** Với $N = \overline{a_k a_{k-1}\ldots a_1 a_0}$:

- chia hết cho 2, 5: xét chữ số tận cùng; cho 4, 25: xét số tạo bởi hai chữ số tận cùng; cho 8, 125: xét số tạo bởi ba chữ số tận cùng;
- chia hết cho 3, 9: xét tổng các chữ số;
- chia hết cho 11: hiệu (tổng các chữ số ở vị trí lẻ) $-$ (tổng các chữ số ở vị trí chẵn), đếm vị trí từ phải sang, chia hết cho 11 (vì $10 \equiv -1 \pmod{11}$);
- vì $1001 = 7 \cdot 11 \cdot 13$ và $1000 \equiv -1 \pmod{1001}$, số $N = 1000X + Y$ (với $Y$ là số tạo bởi ba chữ số cuối) chia hết cho 7 (hoặc 11, 13) khi và chỉ khi $X - Y$ chia hết cho 7 (hoặc 11, 13).

**4. Hằng đẳng thức dùng trong chia hết.** Với số tự nhiên $n \ge 1$:

- $a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \dots + b^{n-1})$, nên $(a^n - b^n) \,\vdots\, (a - b)$;
- với $n$ lẻ: $(a^n + b^n) \,\vdots\, (a + b)$.

Hệ quả hay dùng: $(a^n - 1) \,\vdots\, (a - 1)$.

**5. Đồng dư thức.** Cho số nguyên dương $m$. Ta viết $a \equiv b \pmod{m}$ nếu $a - b$ chia hết cho $m$ (tức $a$ và $b$ có cùng số dư khi chia cho $m$). Nếu $a \equiv b$ và $c \equiv d \pmod m$ thì

$$a + c \equiv b + d,\quad a - c \equiv b - d,\quad ac \equiv bd,\quad a^n \equiv b^n \pmod m.$$

**Chú ý:** không được chia hai vế của đồng dư thức tùy tiện. Chỉ được giản ước $ka \equiv kb \pmod m$ thành $a \equiv b \pmod m$ khi $\text{ƯCLN}(k, m) = 1$.

**6. Định lí Fermat nhỏ.** Nếu $p$ là số nguyên tố thì $a^p \equiv a \pmod p$ với mọi số nguyên $a$; nếu thêm $p \nmid a$ thì $a^{p-1} \equiv 1 \pmod p$.

*Chứng minh ngắn (với $a \ge 0$).* Với $0 < k < p$, số $\binom{p}{k} = \dfrac{p!}{k!(p-k)!}$ chia hết cho $p$ (tử có thừa số $p$, mẫu không có). Theo khai triển nhị thức, $(a+1)^p \equiv a^p + 1 \pmod p$, nên $(a+1)^p - (a+1) \equiv a^p - a \pmod p$. Quy nạp từ $0^p - 0 = 0$ ta có $a^p - a \,\vdots\, p$ với mọi $a \ge 0$; với $a < 0$ thì thay $a$ bởi $a + tp \ge 0$. Ở lớp 6–7, với $p$ nhỏ (3, 5, 7) có thể kiểm tra trực tiếp bằng cách xét số dư.

**7. Chữ số tận cùng của lũy thừa.**

- Số tận cùng bằng 0, 1, 5, 6 thì mọi lũy thừa bậc nguyên dương của nó tận cùng bằng chính chữ số đó.
- Số tận cùng bằng 4 (hoặc 9): lũy thừa bậc lẻ tận cùng bằng 4 (hoặc 9), bậc chẵn tận cùng bằng 6 (hoặc 1).
- Số tận cùng bằng 2, 3, 7, 8: lũy thừa bậc $4k$ ($k \ge 1$) tận cùng bằng 6 (với 2, 8) hoặc bằng 1 (với 3, 7). Vì vậy ta chia số mũ cho 4 và xét số dư.
- Để tìm hai chữ số tận cùng, ta tìm số dư khi chia cho 100, thường bằng cách tìm một lũy thừa đồng dư với 1 (hoặc với 76) theo môđun 100. Lưu ý $76^k \equiv 76 \pmod{100}$ với mọi $k \ge 1$.

## Các dạng toán và ví dụ

### Dạng 1: Dấu hiệu chia hết, tìm chữ số

Phương pháp: phân tích số chia thành tích các thừa số nguyên tố cùng nhau (ví dụ $72 = 8 \cdot 9$, $99 = 9 \cdot 11$), dùng dấu hiệu chia hết cho từng thừa số; ưu tiên điều kiện cho ít khả năng nhất trước. Luôn chú ý điều kiện của chữ số (chữ số đầu khác 0, mỗi chữ số từ 0 đến 9).

:::example
Tìm các chữ số $x, y$ sao cho số $\overline{2x19y}$ chia hết cho 72.

**Lời giải.** Vì $72 = 8 \cdot 9$ và $\text{ƯCLN}(8, 9) = 1$ nên $\overline{2x19y} \,\vdots\, 72$ khi và chỉ khi số đó chia hết cho cả 8 và 9.

*Điều kiện chia hết cho 8:* số tạo bởi ba chữ số tận cùng là $\overline{19y} = 190 + y$ phải chia hết cho 8. Ta có $190 = 8 \cdot 23 + 6$ nên cần $6 + y \,\vdots\, 8$. Vì $0 \le y \le 9$ nên $6 \le 6 + y \le 15$, suy ra $6 + y = 8$, tức $y = 2$.

*Điều kiện chia hết cho 9:* tổng các chữ số $2 + x + 1 + 9 + 2 = 14 + x$ phải chia hết cho 9. Vì $0 \le x \le 9$ nên $14 \le 14 + x \le 23$, suy ra $14 + x = 18$, tức $x = 4$.

Thử lại: $24192 = 72 \cdot 336$. Vậy $x = 4,\ y = 2$.
:::

:::example
Cho số có sáu chữ số $N = \overline{abcdef}$. Đặt $X = \overline{abc}$, $Y = \overline{def}$.

a) Chứng minh rằng $N$ chia hết cho 13 khi và chỉ khi $X - Y$ chia hết cho 13.

b) Không thực hiện phép chia, hãy cho biết số $512\,486$ có chia hết cho 13 không, có chia hết cho 7 không.

**Lời giải.** a) Ta có $N = 1000X + Y = 1001X - (X - Y)$. Vì $1001 = 7 \cdot 11 \cdot 13$ nên $1001X \,\vdots\, 13$. Do đó $N \,\vdots\, 13$ khi và chỉ khi $(X - Y) \,\vdots\, 13$.

b) Với $N = 512\,486$ thì $X - Y = 512 - 486 = 26 = 2 \cdot 13$ chia hết cho 13, nên $N$ chia hết cho 13. Lập luận như câu a) với 7 thay cho 13 (vì $1001 \,\vdots\, 7$): $N \,\vdots\, 7$ khi và chỉ khi $X - Y \,\vdots\, 7$. Mà $26$ không chia hết cho 7, nên $N$ không chia hết cho 7.
:::

### Dạng 2: Chứng minh biểu thức chia hết với mọi số nguyên $n$

Phương pháp:

- Phân tích biểu thức thành tích có chứa các số nguyên liên tiếp; nếu chưa được thì thêm bớt để viết thành tổng của một tích các số nguyên liên tiếp với một bội của số chia.
- Tách số chia thành tích các thừa số nguyên tố cùng nhau và chứng minh chia hết cho từng thừa số.
- Khi cần, xét tất cả các số dư của $n$ khi chia cho số chia (hoặc cho từng thừa số của nó).

:::example
a) Chứng minh rằng với mọi số nguyên $n$, $n^5 - n$ chia hết cho 30. Từ đó suy ra $n^5 + 29n$ chia hết cho 30.

b) Chứng minh rằng với mọi số nguyên lẻ $n$, $n^5 - n$ chia hết cho 240.

**Lời giải.** a) Ta có
$$n^5 - n = n(n^4 - 1) = (n-1)n(n+1)(n^2 + 1).$$

Vì $(n-1)n(n+1)$ là tích ba số nguyên liên tiếp nên chia hết cho 6, do đó $n^5 - n \,\vdots\, 6$.

Để chứng minh chia hết cho 5, viết $n^2 + 1 = (n^2 - 4) + 5 = (n-2)(n+2) + 5$. Khi đó
$$n^5 - n = (n-2)(n-1)n(n+1)(n+2) + 5(n-1)n(n+1).$$
Số hạng thứ nhất là tích năm số nguyên liên tiếp nên chia hết cho 5; số hạng thứ hai chia hết cho 5. Vậy $n^5 - n \,\vdots\, 5$.

Vì $\text{ƯCLN}(5, 6) = 1$ nên $n^5 - n \,\vdots\, 30$. Cuối cùng $n^5 + 29n = (n^5 - n) + 30n$ là tổng của hai số chia hết cho 30, nên chia hết cho 30.

b) Có $240 = 16 \cdot 3 \cdot 5$ với 16, 3, 5 đôi một nguyên tố cùng nhau. Theo câu a), $n^5 - n$ chia hết cho 3 và 5. Ta chứng minh nó chia hết cho 16 khi $n$ lẻ. Đặt $n = 2k + 1$ ($k \in \mathbb{Z}$), ta có $(n-1)(n+1) = 2k(2k+2) = 4k(k+1)$; vì $k(k+1)$ chẵn nên $(n-1)(n+1) \,\vdots\, 8$. Ngoài ra $n^2 + 1$ là số chẵn. Do đó $(n-1)(n+1)(n^2+1) \,\vdots\, 16$, kéo theo $n^5 - n = n(n-1)(n+1)(n^2+1) \,\vdots\, 16$.

Vậy $n^5 - n$ chia hết cho $16 \cdot 3 \cdot 5 = 240$ với mọi số nguyên lẻ $n$. (Ví dụ $n = 3$: $3^5 - 3 = 240$.)
:::

:::example
Chứng minh rằng với mọi số nguyên $n$, $A = 2n^3 + 3n^2 + 7n$ chia hết cho 6.

**Lời giải.** *Cách 1 (thêm bớt).* Ta có $A = (2n^3 + 3n^2 + n) + 6n$ và
$$2n^3 + 3n^2 + n = n(2n^2 + 3n + 1) = n(n+1)(2n+1).$$
Viết $2n + 1 = (n + 2) + (n - 1)$, ta được
$$n(n+1)(2n+1) = n(n+1)(n+2) + (n-1)n(n+1).$$
Mỗi số hạng là tích ba số nguyên liên tiếp nên chia hết cho 6. Vậy $2n^3 + 3n^2 + n \,\vdots\, 6$, và $A = (2n^3 + 3n^2 + n) + 6n \,\vdots\, 6$.

*Cách 2 (xét số dư).* $A = n(2n^2 + 3n + 7)$. Nếu $n$ chẵn thì $A$ chẵn; nếu $n$ lẻ thì $2n^2 + 3n + 7$ là tổng của một số chẵn với hai số lẻ nên chẵn. Vậy $A \,\vdots\, 2$. Xét theo môđun 3: $A \equiv 2n^3 + n = n(2n^2 + 1) \pmod 3$. Nếu $n \equiv 0$ thì $A \equiv 0$; nếu $n \equiv \pm 1$ thì $n^2 \equiv 1$, $2n^2 + 1 \equiv 3 \equiv 0$. Vậy $A \,\vdots\, 3$. Do $\text{ƯCLN}(2, 3) = 1$ nên $A \,\vdots\, 6$.
:::

### Dạng 3: Số dư của lũy thừa lớn, chứng minh chia hết bằng đồng dư

Phương pháp: tìm một lũy thừa nhỏ $a^k \equiv 1$ hoặc $a^k \equiv -1 \pmod m$, rồi chia số mũ cho $k$. Với bài chứng minh biểu thức dạng $\alpha \cdot a^{n} + \beta \cdot b^{n}$ chia hết cho $m$, ta đưa các cơ số về cùng một số theo môđun $m$ rồi đặt nhân tử chung.

:::example
a) Tìm số dư khi chia $2^{2026} + 3^{2026}$ cho 7.

b) Chứng minh rằng với mọi số tự nhiên $n$, $4^{2n+1} + 3^{n+2}$ chia hết cho 13.

**Lời giải.** a) Ta có $2^3 = 8 \equiv 1 \pmod 7$. Vì $2026 = 3 \cdot 675 + 1$ nên
$$2^{2026} = (2^3)^{675} \cdot 2 \equiv 1 \cdot 2 = 2 \pmod 7.$$
Ta có $3^3 = 27 \equiv -1 \pmod 7$ nên $3^6 \equiv 1 \pmod 7$. Vì $2026 = 6 \cdot 337 + 4$ nên
$$3^{2026} = (3^6)^{337} \cdot 3^4 \equiv 81 \equiv 4 \pmod 7.$$
Do đó $2^{2026} + 3^{2026} \equiv 2 + 4 = 6 \pmod 7$. Số dư cần tìm là 6.

b) Ta có $4^{2n+1} = 4 \cdot 16^n$ và $16 \equiv 3 \pmod{13}$, nên $4^{2n+1} \equiv 4 \cdot 3^n \pmod{13}$. Mặt khác $3^{n+2} = 9 \cdot 3^n$. Do đó
$$4^{2n+1} + 3^{n+2} \equiv 4 \cdot 3^n + 9 \cdot 3^n = 13 \cdot 3^n \equiv 0 \pmod{13}.$$
Vậy $4^{2n+1} + 3^{n+2}$ chia hết cho 13 với mọi số tự nhiên $n$.
:::

:::example
a) Tìm chữ số tận cùng của $A = 2^{2026} + 3^{2027} + 7^{2028}$.

b) Tìm hai chữ số tận cùng của $7^{2026}$.

**Lời giải.** a) Xét từng số hạng.

- $2026 = 4 \cdot 506 + 2$ nên $2^{2026} = (2^4)^{506} \cdot 2^2 = 16^{506} \cdot 4$. Số $16^{506}$ tận cùng bằng 6, nhân với 4 được số tận cùng bằng 4.
- $2027 = 4 \cdot 506 + 3$ nên $3^{2027} = 81^{506} \cdot 27$; $81^{506}$ tận cùng bằng 1, nhân với 27 được số tận cùng bằng 7.
- $2028 = 4 \cdot 507$ nên $7^{2028} = 2401^{507}$ tận cùng bằng 1.

Tổng các chữ số tận cùng là $4 + 7 + 1 = 12$, nên $A$ tận cùng bằng chữ số 2.

b) Ta có $7^4 = 2401 \equiv 1 \pmod{100}$. Vì $2026 = 4 \cdot 506 + 2$ nên
$$7^{2026} = (7^4)^{506} \cdot 7^2 \equiv 1 \cdot 49 = 49 \pmod{100}.$$
Vậy hai chữ số tận cùng của $7^{2026}$ là 49.
:::

### Dạng 4: Tìm số nguyên $n$ để phép chia hết

Phương pháp: với điều kiện $f(n) \,\vdots\, g(n)$ trong đó $f, g$ là đa thức, ta chia $f(n)$ cho $g(n)$ để được $f(n) = g(n) \cdot q(n) + r$ với $r$ là hằng số (hoặc đa thức bậc thấp hơn). Khi $q(n)$ nhận giá trị nguyên, điều kiện trở thành $r \,\vdots\, g(n)$, tức $g(n)$ là ước của $r$. Cuối cùng phải đối chiếu điều kiện của $n$ và thử lại.

:::example
Tìm tất cả các số tự nhiên $n$ sao cho $n^2 + 5$ chia hết cho $n + 3$.

**Lời giải.** Ta có $n^2 + 5 = (n^2 - 9) + 14 = (n + 3)(n - 3) + 14$. Vì $(n+3)(n-3)$ chia hết cho $n + 3$ nên
$$(n^2 + 5) \,\vdots\, (n+3) \iff 14 \,\vdots\, (n+3).$$
Do $n$ là số tự nhiên nên $n + 3 \ge 3$, mà các ước dương của 14 là $1, 2, 7, 14$. Suy ra $n + 3 \in \{7; 14\}$, tức $n \in \{4; 11\}$.

Thử lại: $n = 4$: $n^2 + 5 = 21 = 3 \cdot 7$; $n = 11$: $n^2 + 5 = 126 = 9 \cdot 14$. Cả hai đều thỏa mãn.

Vậy $n \in \{4; 11\}$.
:::

### Dạng 5: Chứng minh không chia hết

Phương pháp: giả sử ngược lại rồi dẫn đến mâu thuẫn; hay dùng: biến đổi về dạng bình phương (nhân với 4 rồi thêm bớt), tính chất "nếu số nguyên tố $p$ chia hết $a^2$ thì $p^2$ chia hết $a^2$", hoặc xét đủ các số dư.

:::example
Chứng minh rằng với mọi số nguyên $n$, số $A = n^2 + 7n + 22$ không chia hết cho 169.

**Lời giải.** Ta có
$$4A = 4n^2 + 28n + 88 = (2n + 7)^2 + 39.$$
Giả sử tồn tại số nguyên $n$ sao cho $A \,\vdots\, 169$. Khi đó $4A \,\vdots\, 13$. Vì $39 = 3 \cdot 13 \,\vdots\, 13$ nên $(2n+7)^2 = 4A - 39 \,\vdots\, 13$. Do 13 là số nguyên tố nên $2n + 7 \,\vdots\, 13$, suy ra $(2n + 7)^2 \,\vdots\, 169$.

Mặt khác $4A \,\vdots\, 169$ (vì $A \,\vdots\, 169$). Do đó $39 = 4A - (2n+7)^2$ chia hết cho 169, vô lí vì $0 < 39 < 169$.

Vậy $A$ không chia hết cho 169 với mọi số nguyên $n$.

*Nhận xét.* $A$ vẫn có thể chia hết cho 13, ví dụ $n = 3$ cho $A = 52 = 4 \cdot 13$. Vì thế không thể chứng minh bằng cách nói "$A$ không chia hết cho 13".
:::

## Sai lầm thường gặp

:::warning
- Kết luận "$a \,\vdots\, 4$ và $a \,\vdots\, 6$ nên $a \,\vdots\, 24$". Sai vì 4 và 6 không nguyên tố cùng nhau (ví dụ $a = 12$). Chỉ được nhân các số chia khi chúng nguyên tố cùng nhau; đúng là $a \,\vdots\, \text{BCNN}(4, 6) = 12$.
- Chia hai vế của đồng dư thức cho một số không nguyên tố cùng nhau với môđun, chẳng hạn từ $2a \equiv 2b \pmod 6$ suy ra $a \equiv b \pmod 6$ (sai với $a = 0, b = 3$).
- Khi tìm $n$ để $14 \,\vdots\, (n + 3)$: với $n$ nguyên thì quên các ước âm; với $n$ tự nhiên thì quên loại các ước làm $n < 0$; và bỏ qua bước thử lại.
- Tìm chữ số tận cùng của $a^m$ khi $m$ chia hết cho 4: viết nhầm $a^m$ "tận cùng như $a^0 = 1$". Đúng phải là tận cùng như $a^4$ (ví dụ $2^{2028}$ tận cùng bằng 6, không phải 1).
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
Tìm các chữ số $a, b$ sao cho số $\overline{a183b}$ chia hết cho cả 2, 5 và 9.

::solution
Số chia hết cho cả 2 và 5 nên tận cùng bằng 0, suy ra $b = 0$. Số $\overline{a1830}$ chia hết cho 9 nên $a + 1 + 8 + 3 + 0 = a + 12$ chia hết cho 9. Vì $1 \le a \le 9$ (chữ số đầu khác 0) nên $13 \le a + 12 \le 21$, suy ra $a + 12 = 18$, $a = 6$. Thử lại: $61830 = 90 \cdot 687$ chia hết cho 2, 5, 9. Đáp số: $a = 6,\ b = 0$.
:::

:::exercise
Chứng minh rằng với mọi số nguyên $n$, $n^3 + 17n$ chia hết cho 6.

::solution
Ta có $n^3 + 17n = (n^3 - n) + 18n = (n-1)n(n+1) + 18n$. Tích ba số nguyên liên tiếp $(n-1)n(n+1)$ chia hết cho 6, và $18n \,\vdots\, 6$. Vậy $n^3 + 17n \,\vdots\, 6$ với mọi số nguyên $n$.
:::

:::exercise
Tìm chữ số tận cùng của $A = 3^{2026} + 9^{2027} + 4^{2026}$.

::solution
- $2026 = 4 \cdot 506 + 2$ nên $3^{2026} = 81^{506} \cdot 9$ tận cùng bằng 9.
- $9^{2027}$ là lũy thừa bậc lẻ của 9 nên tận cùng bằng 9.
- $4^{2026}$ là lũy thừa bậc chẵn của 4 nên tận cùng bằng 6.

Tổng các chữ số tận cùng $9 + 9 + 6 = 24$, nên $A$ tận cùng bằng 4.
:::

:::exercise
Tìm tất cả các số tự nhiên $n$ sao cho $2n + 13$ chia hết cho $n + 2$.

::solution
Ta có $2n + 13 = 2(n + 2) + 9$, nên $(2n + 13) \,\vdots\, (n+2) \iff 9 \,\vdots\, (n + 2)$. Vì $n + 2 \ge 2$ nên $n + 2 \in \{3; 9\}$, tức $n \in \{1; 7\}$. Thử lại: $n = 1$: $15 \,\vdots\, 3$; $n = 7$: $27 \,\vdots\, 9$. Đáp số: $n \in \{1; 7\}$.
:::

:::exercise
Tìm số dư khi chia $5^{2026}$ cho 7 và khi chia $5^{2026}$ cho 13.

::solution
*Chia cho 7:* $5^3 = 125 = 7 \cdot 17 + 6 \equiv -1 \pmod 7$, nên $5^6 \equiv 1 \pmod 7$. Vì $2026 = 6 \cdot 337 + 4$ nên $5^{2026} \equiv 5^4 = 5^3 \cdot 5 \equiv -5 \equiv 2 \pmod 7$. Số dư là 2.

*Chia cho 13:* $5^2 = 25 \equiv -1 \pmod{13}$, nên $5^{2026} = (5^2)^{1013} \equiv (-1)^{1013} = -1 \equiv 12 \pmod{13}$. Số dư là 12.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
Chứng minh rằng với mọi số nguyên $n$, $n^4 + 2n^3 - n^2 - 2n$ chia hết cho 24.

::solution
Phân tích:
$$n^4 + 2n^3 - n^2 - 2n = n^3(n + 2) - n(n + 2) = n(n+2)(n^2 - 1) = (n-1)n(n+1)(n+2).$$
Đây là tích bốn số nguyên liên tiếp. Trong đó có hai số chẵn liên tiếp, một trong hai số này chia hết cho 4, nên tích chia hết cho $2 \cdot 4 = 8$; trong ba số liên tiếp bất kì có một số chia hết cho 3 nên tích chia hết cho 3. Vì $\text{ƯCLN}(8, 3) = 1$ nên tích chia hết cho 24.
:::

:::exercise
Chứng minh rằng với mọi số tự nhiên $n$, $5^{2n+1} + 3 \cdot 2^{3n+2}$ chia hết cho 17.

::solution
Ta có $5^{2n+1} = 5 \cdot 25^n$, $3 \cdot 2^{3n+2} = 12 \cdot 8^n$, và $25 \equiv 8 \pmod{17}$. Do đó
$$5^{2n+1} + 3 \cdot 2^{3n+2} \equiv 5 \cdot 8^n + 12 \cdot 8^n = 17 \cdot 8^n \equiv 0 \pmod{17}.$$
Vậy biểu thức chia hết cho 17 với mọi số tự nhiên $n$. (Kiểm tra: $n = 0$ cho $5 + 12 = 17$; $n = 1$ cho $125 + 96 = 221 = 13 \cdot 17$.)
:::

:::exercise
Tìm hai chữ số tận cùng của $3^{2026}$ và của $2^{2026}$.

::solution
*Với $3^{2026}$:* $3^5 = 243 \equiv 43$, $3^{10} \equiv 43^2 = 1849 \equiv 49$, $3^{20} \equiv 49^2 = 2401 \equiv 1 \pmod{100}$. Vì $2026 = 20 \cdot 101 + 6$ nên $3^{2026} \equiv 3^6 = 729 \equiv 29 \pmod{100}$. Hai chữ số tận cùng là 29.

*Với $2^{2026}$:* $2^{10} = 1024 \equiv 24$, $2^{20} \equiv 24^2 = 576 \equiv 76 \pmod{100}$. Vì $76^2 = 5776 \equiv 76 \pmod{100}$ nên $76^k \equiv 76 \pmod{100}$ với mọi $k \ge 1$. Do đó $2^{2026} = (2^{20})^{101} \cdot 2^6 \equiv 76 \cdot 64 = 4864 \equiv 64 \pmod{100}$. Hai chữ số tận cùng là 64.
:::

:::exercise
Tìm tất cả các số nguyên $n$ sao cho $n^2 - n + 13$ chia hết cho $n - 2$.

::solution
Điều kiện $n \ne 2$. Ta có $n^2 - n + 13 = (n - 2)(n + 1) + 15$ (vì $(n-2)(n+1) = n^2 - n - 2$). Do đó $(n^2 - n + 13) \,\vdots\, (n - 2) \iff 15 \,\vdots\, (n - 2)$, tức
$$n - 2 \in \{\pm 1; \pm 3; \pm 5; \pm 15\} \iff n \in \{3; 1; 5; -1; 7; -3; 17; -13\}.$$
Vì các bước biến đổi là tương đương nên tất cả các giá trị này đều thỏa mãn (chẳng hạn $n = 17$: $n^2 - n + 13 = 285 = 15 \cdot 19$; $n = -13$: $195 = (-15) \cdot (-13)$). Đáp số: $n \in \{-13; -3; -1; 1; 3; 5; 7; 17\}$.
:::

:::exercise
Cho $a, b$ là các số nguyên. Chứng minh rằng $5a + 3b$ chia hết cho 13 khi và chỉ khi $a + 11b$ chia hết cho 13.

::solution
Ta có
$$8(5a + 3b) = 40a + 24b = 13(3a + b) + (a + 11b).$$
- Nếu $5a + 3b \,\vdots\, 13$ thì $8(5a+3b) \,\vdots\, 13$, mà $13(3a + b) \,\vdots\, 13$, nên $a + 11b \,\vdots\, 13$.
- Ngược lại, nếu $a + 11b \,\vdots\, 13$ thì $8(5a + 3b) = 13(3a+b) + (a + 11b) \,\vdots\, 13$. Vì $\text{ƯCLN}(8, 13) = 1$ nên $5a + 3b \,\vdots\, 13$.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
a) Chứng minh rằng với mọi số nguyên $n$, $n^7 - n$ chia hết cho 42.

b) Tìm số nguyên dương $d$ lớn nhất sao cho $n^7 - n$ chia hết cho $d$ với mọi số nguyên lẻ $n$.

::solution
a) Ta có $n^7 - n = n(n^6 - 1) = n(n^3 - 1)(n^3 + 1)$, và cũng có $n^7 - n = (n-1)n(n+1)(n^4 + n^2 + 1)$ (vì $n^6 - 1 = (n^2 - 1)(n^4 + n^2 + 1)$). Từ dạng thứ hai, $n^7 - n$ chứa tích ba số nguyên liên tiếp nên chia hết cho 6.

Chia hết cho 7: xét số dư của $n$ khi chia cho 7. Nếu $n \equiv 0$ thì $n \,\vdots\, 7$. Nếu $n \equiv \pm 1, \pm 2, \pm 3 \pmod 7$ thì $n^3 \equiv \pm 1, \pm 8, \pm 27$, tức $n^3 \equiv \pm 1 \pmod 7$ (vì $8 \equiv 1$, $27 \equiv -1$). Khi đó một trong hai thừa số $n^3 - 1$, $n^3 + 1$ chia hết cho 7. Vậy luôn có $n^7 - n \,\vdots\, 7$ (đây cũng chính là định lí Fermat nhỏ với $p = 7$).

Vì $\text{ƯCLN}(6, 7) = 1$ nên $n^7 - n \,\vdots\, 42$.

b) Với $n$ lẻ, $(n-1)(n+1)$ là tích hai số chẵn liên tiếp nên chia hết cho 8. Kết hợp câu a), $n^7 - n$ chia hết cho 8, 3, 7 đôi một nguyên tố cùng nhau, nên chia hết cho $168$. Vậy $d = 168$ thỏa mãn.

Ngược lại, nếu $d$ thỏa mãn thì $d$ chia hết $3^7 - 3 = 2184 = 168 \cdot 13$ và $5^7 - 5 = 78120 = 168 \cdot 465$. Vì $465 = 13 \cdot 35 + 10$ và $\text{ƯCLN}(13, 10) = 1$ nên $\text{ƯCLN}(13, 465) = 1$, suy ra $\text{ƯCLN}(2184, 78120) = 168$. Do đó $d \mid 168$, tức $d \le 168$.

Đáp số: $d = 168$.
:::

:::exercise
Tìm tất cả các số tự nhiên $n$ sao cho $2^n + 3^n$ chia hết cho 13.

::solution
Vì $16 \equiv 3 \pmod{13}$ nên $3^n \equiv 16^n = 2^{4n} \pmod{13}$. Do đó
$$2^n + 3^n \equiv 2^n + 2^{4n} = 2^n(1 + 8^n) \pmod{13}.$$
Vì $\text{ƯCLN}(2^n, 13) = 1$ nên $2^n + 3^n \,\vdots\, 13 \iff 8^n \equiv -1 \pmod{13}$.

Ta có $8^2 = 64 = 65 - 1 \equiv -1 \pmod{13}$, nên $8^4 \equiv 1$. Xét $n$ theo số dư khi chia cho 4:
- $n = 4k$: $8^n \equiv 1$;
- $n = 4k + 1$: $8^n \equiv 8$;
- $n = 4k + 2$: $8^n \equiv -1$;
- $n = 4k + 3$: $8^n \equiv -8 \equiv 5$.

Chỉ trường hợp $n = 4k + 2$ cho $8^n \equiv -1 \pmod{13}$. Đáp số: $n = 4k + 2$ với $k \in \mathbb{N}$ (chẳng hạn $n = 2$: $2^2 + 3^2 = 13$).
:::

:::exercise
Cho $S = 1^5 + 2^5 + 3^5 + \dots + 2026^5$. Chứng minh rằng $S$ chia hết cho 2027 và chia hết cho 1013. Từ đó suy ra $S$ chia hết cho $1013 \cdot 2027$.

::solution
Ta dùng tính chất: với $a, b$ nguyên, $a^5 + b^5$ chia hết cho $a + b$ (số mũ lẻ).

*Chia hết cho 2027.* Ghép các số hạng thành 1013 cặp $k^5 + (2027 - k)^5$ với $k = 1, 2, \dots, 1013$ (các cặp $(1, 2026), (2, 2025), \dots, (1013, 1014)$ dùng hết 2026 số hạng, mỗi số hạng đúng một lần). Mỗi cặp chia hết cho $k + (2027 - k) = 2027$. Vậy $S \,\vdots\, 2027$.

*Chia hết cho 1013.* Viết $S = \left[\sum_{k=1}^{1012}\left(k^5 + (2026 - k)^5\right)\right] + 1013^5 + 2026^5$. Mỗi cặp $k^5 + (2026-k)^5$ chia hết cho $2026 = 2 \cdot 1013$, nên chia hết cho 1013; $1013^5$ và $2026^5$ cũng chia hết cho 1013. Vậy $S \,\vdots\, 1013$.

Vì $2027 = 2 \cdot 1013 + 1$ nên $\text{ƯCLN}(1013, 2027) = \text{ƯCLN}(1013, 1) = 1$. Do đó $S \,\vdots\, 1013 \cdot 2027$.
:::

:::exercise
a) Tìm các chữ số $a, b$ sao cho số $\overline{a2026b}$ chia hết cho 99.

b) Tìm tất cả các số nguyên $n$ sao cho $n^3 - 3n^2 + 4n + 9$ chia hết cho $n^2 + 1$.

::solution
a) $99 = 9 \cdot 11$, $\text{ƯCLN}(9, 11) = 1$.

*Chia hết cho 9:* $a + 2 + 0 + 2 + 6 + b = a + b + 10 \,\vdots\, 9$. Vì $1 \le a + b \le 18$ nên $a + b \in \{8; 17\}$.

*Chia hết cho 11:* đếm từ phải sang, các chữ số ở vị trí lẻ là $b, 2, 2$, ở vị trí chẵn là $6, 0, a$. Cần $(b + 4) - (a + 6) = b - a - 2 \,\vdots\, 11$. Vì $1 \le a \le 9$, $0 \le b \le 9$ nên $-11 \le b - a - 2 \le 6$, suy ra $b - a - 2 \in \{-11; 0\}$, tức $b = a + 2$ hoặc ($a = 9$, $b = 0$).

- Nếu $a = 9, b = 0$ thì $a + b = 9 \notin \{8; 17\}$: loại.
- Nếu $b = a + 2$ thì $a + b = 2a + 2$ chẵn, nên $2a + 2 = 8$, $a = 3$, $b = 5$.

Thử lại: $320265 = 99 \cdot 3235$. Đáp số: $a = 3,\ b = 5$.

b) Chia đa thức: $n^3 - 3n^2 + 4n + 9 = (n^2 + 1)(n - 3) + 3n + 12$. Vì $(n^2+1)(n-3)$ chia hết cho $n^2 + 1$ nên điều kiện tương đương với $(3n + 12) \,\vdots\, (n^2 + 1)$.

Khi đó $(3n + 12)(3n - 12) = 9n^2 - 144 = 9(n^2 + 1) - 153$ cũng chia hết cho $n^2 + 1$, suy ra $153 \,\vdots\, (n^2 + 1)$. Các ước dương của $153 = 3^2 \cdot 17$ là $1, 3, 9, 17, 51, 153$, nên $n^2 \in \{0; 2; 8; 16; 50; 152\}$. Vì $n^2$ là số chính phương nên $n^2 \in \{0; 16\}$, tức $n \in \{0; 4; -4\}$.

Thử lại với điều kiện $(3n+12) \,\vdots\, (n^2+1)$:
- $n = 0$: $12 \,\vdots\, 1$, đúng;
- $n = 4$: $24$ không chia hết cho $17$, loại;
- $n = -4$: $0 \,\vdots\, 17$, đúng (khi đó $n^3 - 3n^2 + 4n + 9 = -119 = (-7) \cdot 17$).

Đáp số: $n \in \{-4; 0\}$.
:::

:::exercise
Chứng minh rằng với mọi số tự nhiên $n$, $5^{2n} - 24n - 1$ chia hết cho 576.

::solution
Với $n = 0$: $5^0 - 0 - 1 = 0$ chia hết cho 576. Xét $n \ge 1$. Ta có $5^{2n} = 25^n$ và
$$25^n - 1 = (25 - 1)(25^{n-1} + 25^{n-2} + \dots + 25 + 1) = 24 \sum_{k=0}^{n-1} 25^k.$$
Do đó
$$25^n - 24n - 1 = 24\left(\sum_{k=0}^{n-1} 25^k - n\right) = 24 \sum_{k=0}^{n-1}\left(25^k - 1\right).$$
Với mỗi $k \ge 1$, $25^k - 1 \,\vdots\, (25 - 1) = 24$; với $k = 0$ thì $25^0 - 1 = 0$. Vậy tổng trong ngoặc chia hết cho 24, nên $25^n - 24n - 1$ chia hết cho $24 \cdot 24 = 576$.
:::

</div>
