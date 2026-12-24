---
title: Gifted maths (in Vietnamese): primes, GCD and LCM
description: "A Vietnamese-language topic set for gifted students in grades 6–7, with worked examples and three levels of exercises."
minutes: 120
type: pack
textlang: vi
---

This topic set is for students in grades 6–7 who are preparing for competitions. It has a summary of the theory, problem types with worked examples, and exercises at three levels with solutions.

:::note Written in Vietnamese
This topic set prepares students for provincial competitions and specialised-school entrance exams in Vietnam, so the questions and solutions are in Vietnamese. For similar topics in English, see [Maths Olympiad prep](exam:olympiad).
:::

<div lang="vi">

## Kiến thức cần nhớ

**1. Số nguyên tố và hợp số.** Số nguyên tố là số tự nhiên lớn hơn 1 chỉ có hai ước là 1 và chính nó. Số tự nhiên lớn hơn 1 không phải số nguyên tố gọi là hợp số. Các số 0 và 1 không là số nguyên tố, cũng không là hợp số.

- 2 là số nguyên tố chẵn duy nhất; mọi số nguyên tố lớn hơn 2 đều lẻ.
- Mọi số nguyên tố lớn hơn 3 đều có dạng $6k + 1$ hoặc $6k - 1$ (vì các dạng $6k, 6k \pm 2, 6k + 3$ chia hết cho 2 hoặc 3).
- Mọi số nguyên tố lẻ đều có dạng $4k + 1$ hoặc $4k + 3$.
- Nếu số tự nhiên $n > 1$ không có ước nguyên tố nào nhỏ hơn hoặc bằng $\sqrt{n}$ thì $n$ là số nguyên tố.
- Nếu $p$ là số nguyên tố và $p \mid ab$ thì $p \mid a$ hoặc $p \mid b$.
- **Kĩ thuật then chốt:** để chứng minh $A$ là hợp số, chỉ ra $A$ có một ước $d$ với $1 < d < A$ (thường là $A$ chia hết cho 2, 3, 5 và $A$ lớn hơn số đó), hoặc phân tích $A$ thành tích hai thừa số đều lớn hơn 1.

**2. Có vô số số nguyên tố.** Giả sử chỉ có hữu hạn số nguyên tố $p_1, p_2, \dots, p_k$. Xét $N = p_1 p_2 \cdots p_k + 1 > 1$. $N$ có ít nhất một ước nguyên tố, nhưng $N$ chia cho mỗi $p_i$ đều dư 1, mâu thuẫn.

**3. Phân tích ra thừa số nguyên tố.** Mọi số tự nhiên $n > 1$ viết được duy nhất (không kể thứ tự) dưới dạng
$$n = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k},$$
với $p_1, \dots, p_k$ là các số nguyên tố phân biệt và $a_i \ge 1$.

**Số ước:** số các ước dương của $n$ là $d(n) = (a_1 + 1)(a_2 + 1)\cdots(a_k + 1)$, vì mỗi ước có dạng $p_1^{b_1}\cdots p_k^{b_k}$ với $0 \le b_i \le a_i$, mỗi $b_i$ có $a_i + 1$ cách chọn.

**4. ƯCLN và BCNN.**

- Nếu $d = \text{ƯCLN}(a, b)$ thì $a = dm$, $b = dn$ với $\text{ƯCLN}(m, n) = 1$, và $\text{BCNN}(a, b) = dmn$.
- Với hai số nguyên dương: $\text{ƯCLN}(a, b) \cdot \text{BCNN}(a, b) = ab$. (Đẳng thức này **không** đúng cho ba số.)
- $\text{ƯCLN}(a, b) = \text{ƯCLN}(a - b, b) = \text{ƯCLN}(a - kb, b)$; đây là cơ sở của thuật toán Ơ-clít.
- Hai số nguyên liên tiếp nguyên tố cùng nhau; hai số lẻ liên tiếp nguyên tố cùng nhau.
- **Kĩ thuật khử $n$:** để tìm $\text{ƯCLN}(un + v, u'n + v')$, gọi $d$ là ƯCLN, khi đó $d$ chia hết $u'(un + v) - u(u'n + v') = u'v - uv'$, là một hằng số.

## Các dạng toán và ví dụ

### Dạng 1: Tìm số nguyên tố thỏa mãn điều kiện

Phương pháp: xét số dư của $p$ khi chia cho một số nhỏ (2, 3, 4, 5, 6) để chỉ ra rằng ngoài một vài giá trị đặc biệt, một trong các số đã cho chia hết cho số đó và lớn hơn nó, nên là hợp số. Với phương trình chứa số nguyên tố, đưa về dạng tích rồi dùng tính chất ước của số nguyên tố.

:::example
Tìm tất cả các số nguyên tố $p$ sao cho $p + 8$ và $p + 16$ đều là số nguyên tố.

**Lời giải.** Xét số dư của $p$ khi chia cho 3.

- Nếu $p = 3k + 1$ ($k \in \mathbb{N}$) thì $p + 8 = 3k + 9 = 3(k + 3)$ chia hết cho 3 và lớn hơn 3, nên là hợp số: loại.
- Nếu $p = 3k + 2$ thì $p + 16 = 3k + 18 = 3(k + 6)$ chia hết cho 3 và lớn hơn 3, nên là hợp số: loại.
- Nếu $p \,\vdots\, 3$ thì $p = 3$ (vì $p$ nguyên tố). Khi đó $p + 8 = 11$, $p + 16 = 19$ đều là số nguyên tố.

Vậy $p = 3$.
:::

:::example
Tìm tất cả các cặp số nguyên tố $(p, q)$ thỏa mãn $p^2 = 8q + 1$.

**Lời giải.** Vì $p^2 = 8q + 1$ là số lẻ nên $p$ lẻ. Đặt $p = 2k + 1$ với $k \ge 1$. Ta có
$$8q = p^2 - 1 = (p - 1)(p + 1) = 2k(2k + 2) = 4k(k + 1),$$
suy ra $k(k + 1) = 2q$.

- Nếu $k = 1$ thì $2q = 2$, $q = 1$ không là số nguyên tố: loại.
- Nếu $k \ge 2$ thì $k + 1 = \dfrac{2q}{k} \le q$. Hai số $k$ và $k + 1$ đều là ước của $2q$, đều lớn hơn 1 và nhỏ hơn $2q$. Mà $2q$ (với $q$ nguyên tố) chỉ có các ước là $1, 2, q, 2q$, nên $\{k; k + 1\} \subset \{2; q\}$. Vì $k < k + 1$ nên $k = 2$ và $k + 1 = q$, tức $q = 3$, $p = 5$.

Thử lại: $5^2 = 25 = 8 \cdot 3 + 1$. Vậy $(p, q) = (5, 3)$.
:::

### Dạng 2: Chứng minh một số là hợp số, chứng minh tính chất của số nguyên tố

Phương pháp: dùng dạng $6k \pm 1$ hoặc $3k + 1, 3k + 2$ của số nguyên tố lớn hơn 3; với biểu thức đa thức, thêm bớt để đưa về hiệu hai bình phương rồi phân tích thành tích.

:::example
Cho $p$ là số nguyên tố lớn hơn 3 sao cho $8p + 1$ cũng là số nguyên tố. Chứng minh rằng $4p + 1$ là hợp số.

**Lời giải.** Vì $p$ là số nguyên tố lớn hơn 3 nên $p$ không chia hết cho 3, do đó $p = 3k + 1$ hoặc $p = 3k + 2$ ($k \in \mathbb{N}$).

- Nếu $p = 3k + 1$ thì $8p + 1 = 24k + 9 = 3(8k + 3)$ chia hết cho 3 và lớn hơn 3, nên $8p + 1$ là hợp số, trái giả thiết.
- Do đó $p = 3k + 2$. Khi đó $4p + 1 = 12k + 9 = 3(4k + 3)$ chia hết cho 3 và $4p + 1 > 3$, nên $4p + 1$ là hợp số.

(Ví dụ: $p = 5$: $8p + 1 = 41$ nguyên tố, $4p + 1 = 21 = 3 \cdot 7$; $p = 11$: $89$ nguyên tố, $45$ là hợp số.)
:::

:::example
Chứng minh rằng với mọi số tự nhiên $n$, số $A = n^4 + 64$ là hợp số.

**Lời giải.** Thêm bớt $16n^2$:
$$A = n^4 + 16n^2 + 64 - 16n^2 = (n^2 + 8)^2 - (4n)^2 = (n^2 - 4n + 8)(n^2 + 4n + 8).$$

Với $n = 0$: $A = 64 = 2^6$ là hợp số.

Với $n \ge 1$: thừa số thứ nhất $n^2 - 4n + 8 = (n - 2)^2 + 4 \ge 4 > 1$; thừa số thứ hai $n^2 + 4n + 8 \ge 13 > 1$. Vậy $A$ là tích của hai số tự nhiên lớn hơn 1, nên $A$ là hợp số.

*Nhận xét.* Kĩ thuật "thêm bớt để được hiệu hai bình phương" áp dụng cho mọi biểu thức dạng $n^4 + 4k^4$: $n^4 + 4k^4 = (n^2 - 2kn + 2k^2)(n^2 + 2kn + 2k^2)$. Ở đây $64 = 4 \cdot 2^4$.
:::

### Dạng 3: ƯCLN, số nguyên tố cùng nhau, phân số tối giản

Phương pháp: gọi $d$ là ƯCLN của hai biểu thức, khử $n$ để được $d$ là ước của một hằng số $c$; sau đó tìm điều kiện để $d$ bằng từng ước của $c$. Phân số $\dfrac{a}{b}$ tối giản khi và chỉ khi $\text{ƯCLN}(a, b) = 1$.

:::example
a) Chứng minh rằng với mọi số tự nhiên $n$, phân số $\dfrac{3n + 5}{5n + 8}$ là phân số tối giản.

b) Tìm tất cả các số tự nhiên $n$ để phân số $\dfrac{2n + 3}{7n + 1}$ rút gọn được.

**Lời giải.** a) Gọi $d = \text{ƯCLN}(3n + 5, 5n + 8)$ ($d \ge 1$). Khi đó $d \mid 5(3n + 5) = 15n + 25$ và $d \mid 3(5n + 8) = 15n + 24$, nên $d \mid (15n + 25) - (15n + 24) = 1$. Vậy $d = 1$ và phân số tối giản.

b) Gọi $d = \text{ƯCLN}(2n + 3, 7n + 1)$. Khi đó $d \mid 7(2n + 3) - 2(7n + 1) = 19$. Vì 19 là số nguyên tố nên $d \in \{1; 19\}$. Phân số rút gọn được khi và chỉ khi $d = 19$.

Ta chứng minh $d = 19 \iff 19 \mid 2n + 3$. Chiều thuận hiển nhiên. Ngược lại, nếu $19 \mid 2n + 3$ thì $2(7n + 1) = 7(2n + 3) - 19$ chia hết cho 19; vì $\text{ƯCLN}(2, 19) = 1$ nên $19 \mid 7n + 1$, do đó $d = 19$.

Mà $19 \mid 2n + 3 \iff 19 \mid (2n + 3) - 19 = 2(n - 8) \iff 19 \mid n - 8$ (vì $\text{ƯCLN}(2, 19) = 1$). Vậy phân số rút gọn được khi và chỉ khi $n = 19k + 8$ với $k \in \mathbb{N}$. (Kiểm tra $n = 8$: $\dfrac{19}{57} = \dfrac{1}{3}$.)
:::

### Dạng 4: Tìm hai số biết ƯCLN, BCNN và các điều kiện khác

Phương pháp: đặt $d = \text{ƯCLN}(a, b)$, $a = dm$, $b = dn$ với $\text{ƯCLN}(m, n) = 1$; khi đó $\text{BCNN}(a, b) = dmn$ và $ab = d^2 mn$. Thay vào điều kiện để tìm $d$, rồi liệt kê các cặp $(m, n)$ **nguyên tố cùng nhau**.

:::example
Tìm hai số tự nhiên $a, b$ với $a \le b$, biết $ab = 4320$ và $\text{BCNN}(a, b) = 360$.

**Lời giải.** Ta có $\text{ƯCLN}(a, b) = \dfrac{ab}{\text{BCNN}(a, b)} = \dfrac{4320}{360} = 12$. Đặt $a = 12m$, $b = 12n$ với $m, n$ là số tự nhiên khác 0, $\text{ƯCLN}(m, n) = 1$ và $m \le n$. Khi đó $\text{BCNN}(a, b) = 12mn = 360$, suy ra $mn = 30$.

Các cách viết $30 = m \cdot n$ với $m \le n$: $1 \cdot 30$, $2 \cdot 15$, $3 \cdot 10$, $5 \cdot 6$; cả bốn cặp đều nguyên tố cùng nhau. Do đó
$$(a, b) \in \{(12; 360),\ (24; 180),\ (36; 120),\ (60; 72)\}.$$

Thử lại, chẳng hạn $(60, 72)$: $60 \cdot 72 = 4320$, $\text{BCNN}(60, 72) = 2^3 \cdot 3^2 \cdot 5 = 360$. Các cặp còn lại kiểm tra tương tự.
:::

### Dạng 5: Số ước của một số

Phương pháp: phân tích $n = p_1^{a_1}\cdots p_k^{a_k}$ và dùng công thức $d(n) = (a_1 + 1)\cdots(a_k + 1)$. Với bài "số nhỏ nhất có đúng $N$ ước", ta liệt kê mọi cách viết $N$ thành tích các thừa số lớn hơn 1, ứng với mỗi cách thì gán số mũ lớn hơn cho số nguyên tố nhỏ hơn, rồi so sánh.

:::example
Tìm số tự nhiên nhỏ nhất có đúng 18 ước.

**Lời giải.** Giả sử $n = p_1^{a_1}\cdots p_k^{a_k}$ có $(a_1 + 1)\cdots(a_k + 1) = 18$. Các cách viết 18 thành tích các thừa số lớn hơn 1 (không kể thứ tự): $18$; $9 \cdot 2$; $6 \cdot 3$; $3 \cdot 3 \cdot 2$. Tương ứng:

- $n = p^{17} \ge 2^{17} = 131072$;
- $n = p^8 q \ge 2^8 \cdot 3 = 768$;
- $n = p^5 q^2 \ge 2^5 \cdot 3^2 = 288$;
- $n = p^2 q^2 r$ với $p, q, r$ phân biệt. Số nhỏ nhất đạt được khi các số nguyên tố là 2, 3, 5 và số mũ 1 gán cho 5: $n = 2^2 \cdot 3^2 \cdot 5 = 180$ (các cách gán khác cho $2^2 \cdot 5^2 \cdot 3 = 300$, $3^2 \cdot 5^2 \cdot 2 = 450$, còn dùng số nguyên tố lớn hơn thì càng lớn).

So sánh, số nhỏ nhất là $180 = 2^2 \cdot 3^2 \cdot 5$, có $(2 + 1)(2 + 1)(1 + 1) = 18$ ước.
:::

:::example
Số tự nhiên $n$ có dạng $n = 2^x \cdot 5^y$ ($x, y \in \mathbb{N}$). Biết rằng $2n$ có nhiều hơn $n$ đúng 4 ước và $5n$ có nhiều hơn $n$ đúng 5 ước. Tìm $n$.

**Lời giải.** Ta có $d(n) = (x + 1)(y + 1)$; $2n = 2^{x+1} 5^y$ nên $d(2n) = (x + 2)(y + 1)$; $5n = 2^x 5^{y+1}$ nên $d(5n) = (x + 1)(y + 2)$.

Theo đề bài: $d(2n) - d(n) = (y + 1) = 4$, suy ra $y = 3$; $d(5n) - d(n) = (x + 1) = 5$, suy ra $x = 4$.

Vậy $n = 2^4 \cdot 5^3 = 2000$. Thử lại: $d(2000) = 5 \cdot 4 = 20$, $d(4000) = d(2^5 \cdot 5^3) = 24$, $d(10000) = d(2^4 \cdot 5^4) = 25$; đúng là $24 - 20 = 4$ và $25 - 20 = 5$.
:::

## Sai lầm thường gặp

:::warning
- Coi 1 là số nguyên tố, hoặc khi lập luận "$p$ nguyên tố nên $p$ lẻ" mà quên xét riêng $p = 2$.
- Kết luận "$A$ chia hết cho 3 nên $A$ là hợp số" mà không kiểm tra $A > 3$ (chẳng hạn với $p = 3$, số $p$ chia hết cho 3 nhưng vẫn là số nguyên tố).
- Đặt $a = dm$, $b = dn$ nhưng quên điều kiện $\text{ƯCLN}(m, n) = 1$, dẫn đến lấy cả cặp như $m = 2, n = 4$ khiến ƯCLN thực sự của $a, b$ không còn là $d$.
- Dùng $\text{ƯCLN}(a, b, c) \cdot \text{BCNN}(a, b, c) = abc$ cho ba số (sai, ví dụ $a = b = c = 2$ cho $2 \cdot 2 \ne 8$); hoặc tính số ước khi chưa phân tích đúng ra thừa số nguyên tố (viết $12 = 4 \cdot 3$ rồi tính $d(12) = 2 \cdot 2$ là sai; đúng là $12 = 2^2 \cdot 3$, $d(12) = 6$).
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
a) Tìm số nguyên tố $p$ sao cho $5p + 3$ là số nguyên tố.

b) Tìm số nguyên tố $p$ sao cho $p + 20$ và $p + 40$ đều là số nguyên tố.

::solution
a) Nếu $p$ lẻ thì $5p$ lẻ, $5p + 3$ chẵn và lớn hơn 2 nên là hợp số. Do đó $p = 2$; khi đó $5p + 3 = 13$ là số nguyên tố. Đáp số: $p = 2$.

b) Nếu $p = 3k + 1$ thì $p + 20 = 3k + 21 = 3(k + 7)$ là hợp số. Nếu $p = 3k + 2$ thì $p + 40 = 3k + 42 = 3(k + 14)$ là hợp số. Do đó $p \,\vdots\, 3$, tức $p = 3$; khi đó $p + 20 = 23$, $p + 40 = 43$ đều là số nguyên tố. Đáp số: $p = 3$.
:::

:::exercise
Phân tích 756 và 1176 ra thừa số nguyên tố. Tìm $\text{ƯCLN}(756, 1176)$, $\text{BCNN}(756, 1176)$ và số ước của 756.

::solution
$756 = 2^2 \cdot 3^3 \cdot 7$; $1176 = 2^3 \cdot 3 \cdot 7^2$.

$\text{ƯCLN}(756, 1176) = 2^2 \cdot 3 \cdot 7 = 84$ (lấy các thừa số chung với số mũ nhỏ nhất);

$\text{BCNN}(756, 1176) = 2^3 \cdot 3^3 \cdot 7^2 = 10584$ (lấy mọi thừa số với số mũ lớn nhất).

Kiểm tra: $84 \cdot 10584 = 889056 = 756 \cdot 1176$. Số ước của 756 là $(2 + 1)(3 + 1)(1 + 1) = 24$.
:::

:::exercise
Chứng minh rằng với mọi số tự nhiên $n$, phân số $\dfrac{5n + 3}{7n + 4}$ là phân số tối giản.

::solution
Gọi $d = \text{ƯCLN}(5n + 3, 7n + 4)$. Khi đó $d \mid 7(5n + 3) - 5(7n + 4) = 21 - 20 = 1$, nên $d = 1$. Vậy phân số tối giản.
:::

:::exercise
Một chi đội có 168 quyển vở, 126 bút bi và 84 thước kẻ, muốn chia đều thành các phần quà như nhau (mỗi phần có cả ba loại, số vở, số bút, số thước ở các phần bằng nhau). Có thể chia được nhiều nhất bao nhiêu phần quà? Khi đó mỗi phần có bao nhiêu vở, bút, thước?

::solution
Số phần quà là một ước chung của 168, 126, 84; nhiều nhất là $\text{ƯCLN}(168, 126, 84)$. Ta có $168 = 2^3 \cdot 3 \cdot 7$, $126 = 2 \cdot 3^2 \cdot 7$, $84 = 2^2 \cdot 3 \cdot 7$, nên ƯCLN là $2 \cdot 3 \cdot 7 = 42$. Chia được nhiều nhất 42 phần quà, mỗi phần có $168 : 42 = 4$ quyển vở, $126 : 42 = 3$ bút bi, $84 : 42 = 2$ thước kẻ.
:::

:::exercise
Số học sinh khối 6 của một trường trong khoảng từ 300 đến 800 em. Nếu xếp hàng 8, hàng 10 hay hàng 12 thì đều thiếu 2 em mới đủ hàng; nếu xếp hàng 13 thì vừa đủ. Tính số học sinh khối 6 của trường.

::solution
Gọi số học sinh là $x$ ($300 \le x \le 800$). Thiếu 2 em thì đủ hàng 8, 10, 12, nên $x + 2$ là bội chung của 8, 10, 12. Ta có $\text{BCNN}(8, 10, 12) = 2^3 \cdot 3 \cdot 5 = 120$, nên $x + 2 \in \{120; 240; 360; \dots\}$. Với $302 \le x + 2 \le 802$: $x + 2 \in \{360; 480; 600; 720\}$, tức $x \in \{358; 478; 598; 718\}$. Trong các số này chỉ có $598 = 13 \cdot 46$ chia hết cho 13 (các số còn lại: $358 = 13 \cdot 27 + 7$, $478 = 13 \cdot 36 + 10$, $718 = 13 \cdot 55 + 3$). Đáp số: 598 học sinh.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
Tìm hai số tự nhiên $a, b$ với $a < b$, biết $a + b = 224$ và $\text{ƯCLN}(a, b) = 28$.

::solution
Đặt $a = 28m$, $b = 28n$ với $\text{ƯCLN}(m, n) = 1$, $m < n$. Từ $a + b = 224$ có $m + n = 8$. Các cặp $(m, n)$ với $m < n$, $m + n = 8$: $(1, 7), (2, 6), (3, 5)$; loại $(2, 6)$ vì $\text{ƯCLN}(2, 6) = 2$. Do đó $(a, b) \in \{(28; 196),\ (84; 140)\}$. Thử lại: $\text{ƯCLN}(28, 196) = 28$, $\text{ƯCLN}(84, 140) = 28$.
:::

:::exercise
a) Tìm số tự nhiên nhỏ nhất có đúng 10 ước.

b) Tìm số tự nhiên nhỏ nhất có đúng 10 ước và chia hết cho 9.

::solution
Số 10 chỉ viết được thành tích các thừa số lớn hơn 1 theo hai cách: $10$ và $5 \cdot 2$, nên số có đúng 10 ước có dạng $p^9$ hoặc $p^4 q$ ($p \ne q$ nguyên tố).

a) Nhỏ nhất của dạng $p^9$ là $2^9 = 512$; của dạng $p^4 q$ là $2^4 \cdot 3 = 48$. Đáp số: 48.

b) Số chia hết cho 9 thì số mũ của 3 ít nhất là 2. Dạng $p^9$: nhỏ nhất là $3^9 = 19683$. Dạng $p^4 q$: số mũ 1 không đủ nên phải có $p = 3$, nhỏ nhất là $3^4 \cdot 2 = 162$. Đáp số: 162 (có $(4 + 1)(1 + 1) = 10$ ước).
:::

:::exercise
Cho $p$ và $q$ là hai số nguyên tố lớn hơn 3. Chứng minh rằng $p^2 - q^2$ chia hết cho 24.

::solution
Ta chứng minh $p^2 - 1 \,\vdots\, 24$ với mọi số nguyên tố $p > 3$. Vì $p$ lẻ nên $p - 1$, $p + 1$ là hai số chẵn liên tiếp, một trong hai chia hết cho 4, nên $(p - 1)(p + 1) \,\vdots\, 8$. Trong ba số liên tiếp $p - 1, p, p + 1$ có một số chia hết cho 3, mà $p$ không chia hết cho 3 nên $(p - 1)(p + 1) \,\vdots\, 3$. Do $\text{ƯCLN}(3, 8) = 1$, $p^2 - 1 \,\vdots\, 24$. Tương tự $q^2 - 1 \,\vdots\, 24$. Vậy $p^2 - q^2 = (p^2 - 1) - (q^2 - 1) \,\vdots\, 24$.
:::

:::exercise
Với mỗi số tự nhiên $n$, hãy tìm $\text{ƯCLN}(n + 4, 3n + 17)$.

::solution
Gọi $d = \text{ƯCLN}(n + 4, 3n + 17)$. Khi đó $d \mid (3n + 17) - 3(n + 4) = 5$, nên $d \in \{1; 5\}$.

- Nếu $n + 4 \,\vdots\, 5$, tức $n = 5k + 1$, thì $3n + 17 = 3(n + 4) + 5 \,\vdots\, 5$, nên $d = 5$.
- Nếu $n$ không có dạng $5k + 1$ thì $n + 4$ không chia hết cho 5, nên $d = 1$.

Đáp số: $\text{ƯCLN} = 5$ khi $n = 5k + 1$ ($k \in \mathbb{N}$), và bằng 1 trong các trường hợp còn lại.
:::

:::exercise
Tìm tất cả các cặp số nguyên tố $(p, q)$ thỏa mãn $p^2 = 12q + 1$.

::solution
$p^2 = 12q + 1$ lẻ nên $p$ lẻ. Nếu $p = 3$ thì $12q = 8$, vô lí. Do đó $p > 3$, và theo Bài 8, $p^2 - 1 \,\vdots\, 24$, tức $12q \,\vdots\, 24$, suy ra $q$ chẵn, $q = 2$. Khi đó $p^2 = 25$, $p = 5$. Thử lại: $25 = 12 \cdot 2 + 1$. Đáp số: $(p, q) = (5, 2)$.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
Tìm tất cả các số nguyên tố $p$ sao cho $p^2 + 4$ và $p^2 + 6$ đều là số nguyên tố.

::solution
Với $p = 2$: $p^2 + 4 = 8$ là hợp số, loại. Với $p = 5$: $p^2 + 4 = 29$, $p^2 + 6 = 31$ đều là số nguyên tố, thỏa mãn.

Với $p \ne 5$: $p$ không chia hết cho 5 nên $p = 5k \pm 1$ hoặc $p = 5k \pm 2$.
- Nếu $p = 5k \pm 1$ thì $p^2 = 25k^2 \pm 10k + 1$ chia 5 dư 1, nên $p^2 + 4 \,\vdots\, 5$; mà $p^2 + 4 > 5$ nên $p^2 + 4$ là hợp số.
- Nếu $p = 5k \pm 2$ thì $p^2 = 25k^2 \pm 20k + 4$ chia 5 dư 4, nên $p^2 + 6 \,\vdots\, 5$ và $p^2 + 6 > 5$, nên $p^2 + 6$ là hợp số.

Đáp số: $p = 5$.
:::

:::exercise
a) Chứng minh rằng một số tự nhiên $n > 1$ có đúng ba ước khi và chỉ khi $n = p^2$ với $p$ là số nguyên tố.

b) Có bao nhiêu số tự nhiên nhỏ hơn 1000 có đúng ba ước?

::solution
a) Nếu $n = p^2$ thì các ước của $n$ là $1, p, p^2$: đúng ba ước. Ngược lại, giả sử $n = p_1^{a_1}\cdots p_k^{a_k}$ có $(a_1 + 1)\cdots(a_k + 1) = 3$. Vì 3 là số nguyên tố và mỗi thừa số $a_i + 1 \ge 2$, nên chỉ có một thừa số: $k = 1$, $a_1 + 1 = 3$, tức $n = p_1^2$.

b) Cần đếm các số nguyên tố $p$ với $p^2 < 1000$, tức $p \le 31$ (vì $31^2 = 961 < 1000$, còn số nguyên tố tiếp theo là 37 có $37^2 = 1369$). Các số nguyên tố đó là $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31$. Đáp số: 11 số.
:::

:::exercise
Tìm tất cả các cặp số tự nhiên $(a, b)$ với $1 \le a \le b$ sao cho $\text{BCNN}(a, b) - \text{ƯCLN}(a, b) = 35$.

::solution
Đặt $d = \text{ƯCLN}(a, b)$, $a = dm$, $b = dn$, $\text{ƯCLN}(m, n) = 1$, $1 \le m \le n$. Khi đó $\text{BCNN}(a, b) = dmn$ và điều kiện trở thành $d(mn - 1) = 35$. Vậy $d$ là ước của 35:

- $d = 1$: $mn = 36$; các cặp nguyên tố cùng nhau với $m \le n$ là $(1, 36), (4, 9)$ (loại $(2, 18), (3, 12), (6, 6)$). Được $(a, b) = (1, 36), (4, 9)$.
- $d = 5$: $mn = 8$; chỉ có $(1, 8)$ (loại $(2, 4)$). Được $(5, 40)$.
- $d = 7$: $mn = 6$; có $(1, 6), (2, 3)$. Được $(7, 42), (14, 21)$.
- $d = 35$: $mn = 2$; có $(1, 2)$. Được $(35, 70)$.

Thử lại, ví dụ $(14, 21)$: $\text{BCNN} = 42$, $\text{ƯCLN} = 7$, hiệu là 35. Đáp số: $(a, b) \in \{(1;36), (4;9), (5;40), (7;42), (14;21), (35;70)\}$.
:::

:::exercise
Cho số tự nhiên $n > 1$. Chứng minh rằng nếu $3^n - 2^n$ là số nguyên tố thì $n$ là số nguyên tố. Điều ngược lại có đúng không?

::solution
Giả sử $n$ là hợp số, $n = ab$ với $1 < a < n$, $1 < b < n$. Áp dụng $x^b - y^b \,\vdots\, (x - y)$ với $x = 3^a$, $y = 2^a$:
$$3^n - 2^n = (3^a)^b - (2^a)^b \,\vdots\, (3^a - 2^a).$$
Vì $a \ge 2$ nên $3^a - 2^a \ge 9 - 4 = 5 > 1$. Mặt khác $3^a - 2^a < 3^n - 2^n$, vì
$$(3^n - 2^n) - (3^a - 2^a) = 3^a(3^{n-a} - 1) - 2^a(2^{n-a} - 1) > 0$$
(do $3^a > 2^a$ và $3^{n-a} - 1 > 2^{n-a} - 1 > 0$). Như vậy $3^n - 2^n$ có một ước nằm giữa 1 và chính nó, nên là hợp số, mâu thuẫn. Vậy $n$ là số nguyên tố.

Điều ngược lại không đúng: với $n = 7$ nguyên tố, $3^7 - 2^7 = 2187 - 128 = 2059 = 29 \cdot 71$ là hợp số.
:::

:::exercise
Tìm hai số tự nhiên $a, b$ khác 0, biết $a + 2b = 48$ và $\text{ƯCLN}(a, b) + 3 \cdot \text{BCNN}(a, b) = 114$.

::solution
Đặt $d = \text{ƯCLN}(a, b)$, $a = dm$, $b = dn$, $\text{ƯCLN}(m, n) = 1$. Khi đó $\text{BCNN}(a, b) = dmn$ và
$$d(m + 2n) = 48, \qquad d(1 + 3mn) = 114.$$
Suy ra $d$ là ước chung của 48 và 114, tức $d \mid \text{ƯCLN}(48, 114) = 6$.

- $d = 1$: $3mn = 113$, không chia hết cho 3: loại.
- $d = 2$: $1 + 3mn = 57$, $3mn = 56$: loại.
- $d = 3$: $1 + 3mn = 38$, $3mn = 37$: loại.
- $d = 6$: $m + 2n = 8$ và $1 + 3mn = 19$, tức $mn = 6$. Từ $m + 2n = 8$, $m \ge 1$ có $n \in \{1; 2; 3\}$: $n = 1, m = 6$ ($mn = 6$, thỏa mãn); $n = 2, m = 4$ ($mn = 8$, loại); $n = 3, m = 2$ ($mn = 6$, thỏa mãn). Cả hai cặp $(6, 1)$, $(2, 3)$ đều nguyên tố cùng nhau.

Do đó $(a, b) = (36, 6)$ hoặc $(a, b) = (12, 18)$. Thử lại: với $(36, 6)$: $36 + 12 = 48$, $\text{ƯCLN} = 6$, $\text{BCNN} = 36$, $6 + 108 = 114$; với $(12, 18)$: $12 + 36 = 48$, $\text{ƯCLN} = 6$, $\text{BCNN} = 36$, $6 + 108 = 114$. Đáp số: $(a, b) \in \{(36; 6),\ (12; 18)\}$.
:::

</div>
