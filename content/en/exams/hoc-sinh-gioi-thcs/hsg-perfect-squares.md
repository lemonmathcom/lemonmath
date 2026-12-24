---
title: Gifted maths (in Vietnamese): perfect squares
description: "A Vietnamese-language topic set for gifted students in grades 7–9, with worked examples and three levels of exercises."
minutes: 120
type: pack
textlang: vi
---

This topic set is for students in grades 7–9 who are preparing for competitions. It has a summary of the theory, problem types with worked examples, and exercises at three levels with solutions.

:::note Written in Vietnamese
This topic set prepares students for provincial competitions and specialised-school entrance exams in Vietnam, so the questions and solutions are in Vietnamese. For similar topics in English, see [Maths Olympiad prep](exam:olympiad).
:::

<div lang="vi">

## Kiến thức cần nhớ

**1. Định nghĩa.** Số chính phương là số bằng bình phương của một số nguyên: $0, 1, 4, 9, 16, 25, \dots$

**2. Chữ số tận cùng.**

- Số chính phương chỉ có thể tận cùng bằng $0, 1, 4, 5, 6, 9$; không bao giờ tận cùng bằng $2, 3, 7, 8$.
- Số chính phương tận cùng bằng 5 thì tận cùng bằng 25, vì $(10k + 5)^2 = 100k(k + 1) + 25$.
- Nếu số chính phương có chữ số hàng chục lẻ thì chữ số hàng đơn vị là 6. *Chứng minh:* với $a = 10k + b$ ($0 \le b \le 9$), $a^2 = 100k^2 + 20kb + b^2$. Phần $100k^2 + 20kb$ có chữ số hàng chục chẵn và hàng đơn vị bằng 0, nên tính chẵn lẻ của chữ số hàng chục của $a^2$ bằng của $b^2$. Trong các số $0, 1, 4, 9, 16, 25, 36, 49, 64, 81$, chỉ có 16 và 36 có chữ số hàng chục lẻ, và cả hai tận cùng bằng 6.

**3. Số dư khi chia cho 3, 4, 5, 8, 9.** Với mọi số nguyên $a$:

- $a^2 \equiv 0$ hoặc $1 \pmod 3$; $a^2 \equiv 0$ hoặc $1 \pmod 4$;
- $a^2 \equiv 0, 1$ hoặc $4 \pmod 5$; $a^2 \equiv 0, 1, 4$ hoặc $7 \pmod 9$;
- $a^2 \equiv 0, 1$ hoặc $4 \pmod 8$. Cụ thể: nếu $a$ lẻ thì $a^2 \equiv 1 \pmod 8$ (vì $a^2 - 1 = (a - 1)(a + 1)$ là tích hai số chẵn liên tiếp); nếu $a = 2k$ thì $a^2 = 4k^2 \equiv 0$ hoặc $4 \pmod 8$.

Hệ quả: số có dạng $3k + 2$, $4k + 2$, $4k + 3$, $8k + 3$, $8k + 5$, $8k + 6$, $8k + 7$ không là số chính phương.

**4. Ước nguyên tố.** Nếu số chính phương $a^2$ chia hết cho số nguyên tố $p$ thì $a^2$ chia hết cho $p^2$. Tổng quát: số tự nhiên $n > 1$ là số chính phương khi và chỉ khi mọi số mũ trong phân tích ra thừa số nguyên tố của nó đều chẵn. Hệ quả: một số tự nhiên khác 0 là số chính phương khi và chỉ khi nó có số ước lẻ.

**5. Kẹp giữa hai số chính phương liên tiếp.** Nếu $k^2 < A < (k + 1)^2$ với $k$ là số tự nhiên thì $A$ không là số chính phương. Dạng dùng trong bài "tìm $n$": nếu $A$ là số chính phương và $A > k^2$ (với $k \ge 0$) thì $A \ge (k + 1)^2$.

**6. Hiệu hai bình phương.** Phương trình $k^2 - m^2 = c$ viết được thành $(k - m)(k + m) = c$; hai thừa số $k - m$ và $k + m$ cùng tính chẵn lẻ (vì tổng của chúng là $2k$).

**7. Tích hai số nguyên tố cùng nhau.** Nếu $a, b$ là các số tự nhiên, $\text{ƯCLN}(a, b) = 1$ và $ab$ là số chính phương thì $a$ và $b$ đều là số chính phương.

**8. Số có các chữ số lặp lại.** Kí hiệu $a = \underbrace{11\ldots1}_{n}$ (gồm $n$ chữ số 1). Khi đó $9a + 1 = 10^n$, và số gồm $2n$ chữ số 1 bằng $a \cdot 10^n + a = 9a^2 + 2a$. Đây là công cụ chính để chứng minh các số "có quy luật chữ số" là số chính phương.

## Các dạng toán và ví dụ

### Dạng 1: Chứng minh một số là số chính phương

Phương pháp: biến đổi về dạng $(\ldots)^2$; với tích bốn thừa số, ghép cặp sao cho hai tích có phần chung, đặt ẩn phụ là trung bình cộng của hai tích; với số có các chữ số lặp lại, đặt $a = \underbrace{11\ldots1}_{n}$ và dùng $10^n = 9a + 1$.

:::example
Chứng minh rằng với mọi số nguyên $n$, $A = (n + 1)(n + 3)(n + 5)(n + 7) + 16$ là số chính phương.

**Lời giải.** Ghép thừa số thứ nhất với thứ tư, thứ hai với thứ ba:
$$(n + 1)(n + 7) = n^2 + 8n + 7, \qquad (n + 3)(n + 5) = n^2 + 8n + 15.$$
Đặt $t = n^2 + 8n + 11$ (trung bình cộng của hai tích), ta có
$$A = (t - 4)(t + 4) + 16 = t^2 - 16 + 16 = t^2 = (n^2 + 8n + 11)^2.$$
Vì $n^2 + 8n + 11$ là số nguyên nên $A$ là số chính phương.
:::

:::example
Cho số nguyên dương $n$. Gọi $P$ là số gồm $2n$ chữ số 1, và $Q$ là số gồm $n$ chữ số 1 viết liền rồi đến chữ số 4 ở hàng đơn vị (chẳng hạn với $n = 3$ thì $P = 111111$, $Q = 1114$). Chứng minh rằng $D = P + Q$ là số chính phương.

**Lời giải.** Đặt $a = \underbrace{11\ldots1}_{n}$, ta có $10^n = 9a + 1$. Khi đó
$$P = a \cdot 10^n + a = a(9a + 1) + a = 9a^2 + 2a, \qquad Q = 10a + 4.$$
Do đó
$$D = 9a^2 + 2a + 10a + 4 = 9a^2 + 12a + 4 = (3a + 2)^2.$$
Vậy $D$ là số chính phương. Cụ thể $3a + 2 = \underbrace{33\ldots3}_{n-1}5$ (gồm $n - 1$ chữ số 3 và tận cùng bằng 5). Kiểm tra: $n = 1$: $11 + 14 = 25 = 5^2$; $n = 2$: $1111 + 114 = 1225 = 35^2$.
:::

### Dạng 2: Chứng minh một số không là số chính phương

Phương pháp:

- Xét chữ số tận cùng (hoặc hai chữ số tận cùng).
- Xét số dư khi chia cho 3, 4, 8, 9: chỉ ra số đã cho có số dư mà số chính phương không thể có.
- Kẹp số đã cho giữa hai số chính phương liên tiếp.

:::example
Chứng minh rằng các số sau không là số chính phương:

a) $A = 2026^{2027} + 3$; b) $B = 10^{2026} + 5$; c) $C = 1 + 3 + 3^2 + 3^3 + \dots + 3^{2026}$.

**Lời giải.** a) $2026$ chẵn nên $2026^{2027}$ chia hết cho $2^{2027}$, đặc biệt chia hết cho 4. Do đó $A \equiv 3 \pmod 4$. Số chính phương chia cho 4 chỉ dư 0 hoặc 1, nên $A$ không là số chính phương.

b) $B = 100\ldots005$ tận cùng bằng $05$. Số chính phương tận cùng bằng 5 thì phải tận cùng bằng 25, nên $B$ không là số chính phương.

c) Xét theo môđun 8: $3^2 = 9 \equiv 1 \pmod 8$, nên $3^{2j} \equiv 1$ và $3^{2j+1} \equiv 3 \pmod 8$. Tổng $C$ có 2027 số hạng $3^0, 3^1, \dots, 3^{2026}$, trong đó có 1014 số hạng với số mũ chẵn ($0, 2, \dots, 2026$) và 1013 số hạng với số mũ lẻ. Do đó
$$C \equiv 1014 \cdot 1 + 1013 \cdot 3 = 4053 = 8 \cdot 506 + 5 \equiv 5 \pmod 8.$$
Số chính phương chia cho 8 chỉ dư 0, 1 hoặc 4, nên $C$ không là số chính phương.

*Nhận xét.* Với câu c), xét môđun 4 không đủ: $C \equiv 1 \pmod 4$. Khi một môđun "không bắt được", hãy thử môđun lớn hơn.
:::

:::example
Chứng minh rằng với mọi số nguyên dương $n$, số $A = n^4 + 2n^3 + 3n^2 + 2n$ không là số chính phương.

**Lời giải.** Ta có
$$(n^2 + n)^2 = n^4 + 2n^3 + n^2, \qquad (n^2 + n + 1)^2 = n^4 + 2n^3 + 3n^2 + 2n + 1.$$
Do đó $A = (n^2 + n + 1)^2 - 1 < (n^2 + n + 1)^2$ và $A - (n^2 + n)^2 = 2n^2 + 2n > 0$ với $n \ge 1$. Vậy
$$(n^2 + n)^2 < A < (n^2 + n + 1)^2.$$
$A$ nằm giữa hai số chính phương liên tiếp nên không là số chính phương.
:::

### Dạng 3: Tìm $n$ để biểu thức là số chính phương bằng phương pháp kẹp

Phương pháp: so sánh biểu thức $A(n)$ với bình phương của các đa thức "gần" nó (cùng hệ số bậc cao nhất). Khi $n$ đủ lớn, $A$ bị kẹp giữa hai số chính phương liên tiếp nên không là số chính phương; chỉ còn hữu hạn giá trị nhỏ của $n$ cần thử trực tiếp.

:::example
Tìm tất cả các số tự nhiên $n$ sao cho $A = n^2 + 5n + 13$ là số chính phương.

**Lời giải.** Ta có $A - (n + 2)^2 = n^2 + 5n + 13 - (n^2 + 4n + 4) = n + 9 > 0$, nên $A > (n + 2)^2$. Nếu $A$ là số chính phương thì $A \ge (n + 3)^2$, tức
$$n^2 + 5n + 13 \ge n^2 + 6n + 9 \iff n \le 4.$$
Thử trực tiếp $n = 0, 1, 2, 3, 4$: $A$ lần lượt bằng $13, 19, 27, 37, 49$. Chỉ có $49 = 7^2$ là số chính phương.

Vậy $n = 4$.
:::

### Dạng 4: Tìm $n$ bằng cách đưa về phương trình ước số

Phương pháp: viết điều kiện $A(n) = k^2$ thành $k^2 - (\ldots)^2 = c$ (hằng số), rồi phân tích $(k - \ldots)(k + \ldots) = c$; xét các cặp ước của $c$, chú ý dấu, thứ tự và tính chẵn lẻ của hai thừa số. Với biểu thức chứa lũy thừa $2^n$, $3^n$, trước hết dùng số dư để loại trường hợp $n$ lẻ.

:::example
Tìm tất cả các số tự nhiên $n$ sao cho $n^2 + 2n + 40$ là số chính phương.

**Lời giải.** Giả sử $n^2 + 2n + 40 = k^2$ với $k$ là số tự nhiên. Khi đó $k^2 = (n + 1)^2 + 39 > (n + 1)^2$, nên $k > n + 1$, và
$$k^2 - (n + 1)^2 = 39 \iff (k - n - 1)(k + n + 1) = 39.$$
Hai thừa số đều nguyên dương và $k - n - 1 < k + n + 1$. Vì $39 = 1 \cdot 39 = 3 \cdot 13$ nên:

- $k - n - 1 = 1$, $k + n + 1 = 39$: trừ vế được $2(n + 1) = 38$, $n = 18$ (và $k = 20$).
- $k - n - 1 = 3$, $k + n + 1 = 13$: được $2(n + 1) = 10$, $n = 4$ (và $k = 8$).

Thử lại: $n = 4$: $16 + 8 + 40 = 64 = 8^2$; $n = 18$: $324 + 36 + 40 = 400 = 20^2$. Vậy $n \in \{4; 18\}$.
:::

:::example
Tìm tất cả các số tự nhiên $n$ sao cho $2^n + 33$ là số chính phương.

**Lời giải.** Với $n = 0$: $2^0 + 33 = 34$ không là số chính phương.

Với $n$ lẻ: $2 \equiv -1 \pmod 3$ nên $2^n \equiv (-1)^n = -1 \equiv 2 \pmod 3$; mà $33 \equiv 0 \pmod 3$, nên $2^n + 33 \equiv 2 \pmod 3$. Số chính phương chia cho 3 chỉ dư 0 hoặc 1, nên loại.

Với $n$ chẵn, $n = 2m$ ($m \ge 1$): giả sử $2^{2m} + 33 = k^2$ ($k$ tự nhiên). Khi đó $k > 2^m$ và
$$(k - 2^m)(k + 2^m) = 33.$$
Hai thừa số nguyên dương, thừa số đầu nhỏ hơn, nên $(k - 2^m, k + 2^m) \in \{(1, 33), (3, 11)\}$. Trừ vế ta được $2 \cdot 2^m = 32$ hoặc $2 \cdot 2^m = 8$, tức $m = 4$ hoặc $m = 2$, ứng với $n = 8$ hoặc $n = 4$.

Thử lại: $2^4 + 33 = 49 = 7^2$; $2^8 + 33 = 289 = 17^2$. Vậy $n \in \{4; 8\}$.
:::

### Dạng 5: Bài toán về chữ số của số chính phương

Phương pháp: biểu diễn số theo các chữ số hoặc theo các khối chữ số (ví dụ $\overline{abcd} = 100 \cdot \overline{ab} + \overline{cd}$), giới hạn miền giá trị của căn bậc hai, rồi dùng tính chia hết (thường cho một số nguyên tố) để thu hẹp còn rất ít trường hợp.

:::example
Tìm số chính phương có bốn chữ số $\overline{abcd}$, biết rằng số $\overline{ab}$ lớn hơn số $\overline{cd}$ đúng 4 đơn vị (ở đây $\overline{cd} = 10c + d$, chữ số $c$ có thể bằng 0).

**Lời giải.** Gọi số cần tìm là $N = k^2$. Vì $1000 \le N \le 9999$ nên $32 \le k \le 99$. Đặt $x = \overline{ab}$ thì $\overline{cd} = x - 4$ và
$$N = 100x + (x - 4) = 101x - 4.$$
Ta có $k^2 - 400 = 101x - 404 = 101(x - 4)$, tức
$$(k - 20)(k + 20) = 101(x - 4).$$
Vì 101 là số nguyên tố nên $101 \mid k - 20$ hoặc $101 \mid k + 20$. Với $32 \le k \le 99$ thì $12 \le k - 20 \le 79$, không chia hết cho 101; còn $52 \le k + 20 \le 119$ nên $k + 20 = 101$, tức $k = 81$.

Khi đó $N = 81^2 = 6561$, và $65 - 61 = 4$ thỏa mãn. Vậy số cần tìm là $6561$.
:::

## Sai lầm thường gặp

:::warning
- Cho rằng số tận cùng bằng $0, 1, 4, 5, 6, 9$ (hay số chia 4 dư 0, 1) thì là số chính phương. Đây chỉ là điều kiện cần, chỉ dùng được để chứng minh một số **không** là số chính phương.
- Trong phương trình ước số $(k - m)(k + m) = c$: liệt kê thiếu cặp ước, quên rằng hai thừa số phải cùng tính chẵn lẻ, hoặc khi $n$ nguyên (có thể âm) thì quên xét $|n|$ hay các ước âm.
- Khi kẹp, chỉ chứng minh một vế $A < (k + 1)^2$ mà quên vế $A > k^2$; hoặc bất đẳng thức kẹp chỉ đúng khi $n$ đủ lớn mà quên thử các giá trị nhỏ của $n$ (trong Ví dụ 5, chính $n = 4$ là nghiệm).
- Áp dụng "$ab$ chính phương thì $a, b$ chính phương" khi $a, b$ không nguyên tố cùng nhau (sai: $2 \cdot 8 = 16$ nhưng 2 và 8 không là số chính phương).
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
Trong ba số $A = 10^{50} + 7$, $B = 2^{2026} + 2$, $C = 3^{2026} + 3^{2027}$, số nào là số chính phương? Giải thích.

::solution
$A = 100\ldots007$ tận cùng bằng 7 nên không là số chính phương.

$B$: vì $2^{2026} \,\vdots\, 4$ nên $B \equiv 2 \pmod 4$, không là số chính phương.

$C = 3^{2026}(1 + 3) = 4 \cdot 3^{2026} = \left(2 \cdot 3^{1013}\right)^2$ là số chính phương.

Đáp số: chỉ có $C$ là số chính phương.
:::

:::exercise
Chứng minh rằng với mọi số nguyên $n$, $(n + 2)(n + 4)(n + 6)(n + 8) + 16$ là số chính phương.

::solution
Ta có $(n + 2)(n + 8) = n^2 + 10n + 16$ và $(n + 4)(n + 6) = n^2 + 10n + 24$. Đặt $t = n^2 + 10n + 20$, biểu thức bằng $(t - 4)(t + 4) + 16 = t^2 = (n^2 + 10n + 20)^2$, là số chính phương.
:::

:::exercise
Tìm tất cả các số tự nhiên $n$ sao cho $n^2 + 2n + 13$ là số chính phương.

::solution
Giả sử $n^2 + 2n + 13 = k^2$ ($k \in \mathbb{N}$). Khi đó $k^2 - (n + 1)^2 = 12$, $k > n + 1$, và $(k - n - 1)(k + n + 1) = 12$. Hai thừa số nguyên dương, cùng tính chẵn lẻ (tổng bằng $2k$), thừa số đầu nhỏ hơn, nên chỉ có $(2, 6)$ (các cặp $(1, 12), (3, 4)$ khác tính chẵn lẻ). Suy ra $k = 4$, $n + 1 = 2$, $n = 1$. Thử lại: $1 + 2 + 13 = 16 = 4^2$. Đáp số: $n = 1$.
:::

:::exercise
Chứng minh rằng tổng các bình phương của bốn số nguyên liên tiếp không là số chính phương.

::solution
Bốn số nguyên liên tiếp là $n, n + 1, n + 2, n + 3$. Tổng các bình phương:
$$n^2 + (n + 1)^2 + (n + 2)^2 + (n + 3)^2 = 4n^2 + 12n + 14 = 4(n^2 + 3n + 3) + 2,$$
chia cho 4 dư 2. Số chính phương chia cho 4 chỉ dư 0 hoặc 1, nên tổng không là số chính phương.
:::

:::exercise
Tìm các chữ số $x, y$ sao cho số $\overline{1x5y}$ là số chính phương.

::solution
Số $\overline{1x5y}$ có chữ số hàng chục là 5 (lẻ), nên theo Kiến thức 2, chữ số hàng đơn vị là $y = 6$. Số cần tìm có dạng $k^2$ với $1000 \le k^2 \le 1999$, tức $32 \le k \le 44$; vì $k^2$ tận cùng bằng 6 nên $k$ tận cùng bằng 4 hoặc 6, tức $k \in \{34; 36; 44\}$. Ta có $34^2 = 1156$, $36^2 = 1296$, $44^2 = 1936$; chỉ có $1156$ có chữ số hàng chục là 5. Đáp số: $x = 1$, $y = 6$.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
Cho số nguyên dương $n$. Chứng minh rằng số gồm $n$ chữ số 9, tiếp theo là $n$ chữ số 0, rồi đến hai chữ số 2 và 5 (chẳng hạn với $n = 2$ là số $990025$) là số chính phương.

::solution
Số đã cho bằng
$$(10^n - 1) \cdot 10^{n+2} + 25 = 10^{2n+2} - 10 \cdot 10^{n+1} + 25 = \left(10^{n+1} - 5\right)^2.$$
Vì $10^{n+1} - 5 = \underbrace{99\ldots9}_{n}5$ là số tự nhiên, số đã cho là số chính phương. (Ví dụ $95^2 = 9025$, $995^2 = 990025$.)
:::

:::exercise
Tìm tất cả các số nguyên $n$ sao cho $n^2 - 4n + 29$ là số chính phương.

::solution
Đặt $m = |n - 2| \ge 0$. Giả sử $n^2 - 4n + 29 = (n - 2)^2 + 25 = k^2$ với $k \ge 0$. Khi đó $k^2 - m^2 = 25$, nên $k > m$ và $(k - m)(k + m) = 25$ với $0 < k - m \le k + m$. Vậy $(k - m, k + m) \in \{(1, 25), (5, 5)\}$:
- $(1, 25)$: $k = 13$, $m = 12$, tức $n - 2 = \pm 12$, $n \in \{14; -10\}$;
- $(5, 5)$: $k = 5$, $m = 0$, tức $n = 2$.

Thử lại: $n = 2$: $25 = 5^2$; $n = 14$: $196 - 56 + 29 = 169 = 13^2$; $n = -10$: $100 + 40 + 29 = 169$. Đáp số: $n \in \{-10; 2; 14\}$.
:::

:::exercise
Cho số tự nhiên $n$ sao cho $n + 1$ và $3n + 1$ đều là số chính phương. Chứng minh rằng $n$ chia hết cho 8. Hãy chỉ ra hai giá trị dương của $n$ như vậy.

::solution
Đặt $n + 1 = a^2$, $3n + 1 = b^2$.

*$n$ chẵn.* Giả sử $n$ lẻ. Khi đó $a^2 = n + 1$ chẵn nên $a$ chẵn, $a^2 \,\vdots\, 4$, tức $n \equiv 3 \pmod 4$. Suy ra $3n + 1 \equiv 10 \equiv 2 \pmod 4$, không là số chính phương: mâu thuẫn. Vậy $n$ chẵn.

*$n \,\vdots\, 8$.* Vì $n$ chẵn nên $n + 1$ và $3n + 1$ lẻ, tức $a, b$ lẻ, suy ra $a^2 \equiv 1 \pmod 8$, tức $n = a^2 - 1 \equiv 0 \pmod 8$.

Ví dụ: $n = 8$ ($9 = 3^2$, $25 = 5^2$) và $n = 120$ ($121 = 11^2$, $361 = 19^2$).
:::

:::exercise
Tìm tất cả các số tự nhiên $n$ sao cho $n^2 + 3n$ là số chính phương.

::solution
Với $n \ge 2$: $(n + 1)^2 = n^2 + 2n + 1 < n^2 + 3n$ (vì $n > 1$) và $n^2 + 3n < n^2 + 4n + 4 = (n + 2)^2$. Vậy $n^2 + 3n$ nằm giữa hai số chính phương liên tiếp, không là số chính phương. Thử $n = 0$: $0 = 0^2$ thỏa mãn; $n = 1$: $4 = 2^2$ thỏa mãn. Đáp số: $n \in \{0; 1\}$.
:::

:::exercise
a) Chứng minh rằng tổng của hai số chính phương lẻ không là số chính phương.

b) Cho các số nguyên dương $x, y, z$ thỏa mãn $x^2 + y^2 = z^2$. Chứng minh rằng $xy$ chia hết cho 6.

::solution
a) Hai số lẻ $2a + 1$ và $2b + 1$ có
$$(2a + 1)^2 + (2b + 1)^2 = 4(a^2 + a + b^2 + b) + 2,$$
chia cho 4 dư 2, nên không là số chính phương.

b) *Chia hết cho 2:* nếu $x, y$ đều lẻ thì theo câu a), $x^2 + y^2$ không là số chính phương, trái với $x^2 + y^2 = z^2$. Vậy ít nhất một trong hai số $x, y$ chẵn, $xy \,\vdots\, 2$.

*Chia hết cho 3:* nếu $x, y$ đều không chia hết cho 3 thì $x^2 \equiv y^2 \equiv 1 \pmod 3$, nên $z^2 = x^2 + y^2 \equiv 2 \pmod 3$, vô lí. Vậy ít nhất một trong hai số chia hết cho 3, $xy \,\vdots\, 3$.

Do $\text{ƯCLN}(2, 3) = 1$ nên $xy \,\vdots\, 6$.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
Tìm tất cả các số nguyên $n$ sao cho $A = n^4 + 2n^3 + 2n^2 + n + 7$ là số chính phương.

::solution
Đặt $t = n^2 + n = n(n + 1)$. Vì $n(n+1)$ là tích hai số nguyên liên tiếp nên $t \ge 0$. Ta có $A = t^2 + t + 7 > t^2$. Nếu $A = s^2$ với $s \ge 0$ thì $s > t \ge 0$, nên $s \ge t + 1$ và $A \ge (t + 1)^2$, tức
$$t^2 + t + 7 \ge t^2 + 2t + 1 \iff t \le 6 \iff n^2 + n - 6 \le 0 \iff (n + 3)(n - 2) \le 0 \iff -3 \le n \le 2.$$
Thử các giá trị: $n = -3$ và $n = 2$ cho $t = 6$, $A = 49 = 7^2$; $n = -2$ và $n = 1$ cho $t = 2$, $A = 13$; $n = -1$ và $n = 0$ cho $t = 0$, $A = 7$. Đáp số: $n \in \{-3; 2\}$.
:::

:::exercise
Cho số tự nhiên $n$ sao cho $2n + 1$ và $5n + 1$ đều là số chính phương. Chứng minh rằng $n$ chia hết cho 24. Chỉ ra một giá trị dương của $n$ như vậy.

::solution
Đặt $2n + 1 = a^2$, $5n + 1 = b^2$.

*Chia hết cho 8.* $a^2 = 2n + 1$ lẻ nên $a$ lẻ, $a^2 \equiv 1 \pmod 8$, suy ra $2n \,\vdots\, 8$, $n \,\vdots\, 4$. Khi đó $n$ chẵn nên $5n + 1$ lẻ, $b$ lẻ, $b^2 \equiv 1 \pmod 8$, suy ra $5n \,\vdots\, 8$; vì $\text{ƯCLN}(5, 8) = 1$ nên $n \,\vdots\, 8$.

*Chia hết cho 3.* Giả sử $n$ không chia hết cho 3.
- Nếu $n \equiv 2 \pmod 3$ thì $2n + 1 \equiv 5 \equiv 2 \pmod 3$, không là số chính phương: loại.
- Nếu $n \equiv 1 \pmod 3$ thì $a^2 = 2n + 1 \equiv 0$ và $b^2 = 5n + 1 \equiv 0 \pmod 3$, nên $3 \mid a$, $3 \mid b$, suy ra $a^2$ và $b^2$ chia hết cho 9. Khi đó $3n = b^2 - a^2 \,\vdots\, 9$, tức $n \,\vdots\, 3$: mâu thuẫn.

Vậy $n \,\vdots\, 3$. Do $\text{ƯCLN}(3, 8) = 1$ nên $n \,\vdots\, 24$.

Ví dụ: $n = 24$ cho $2n + 1 = 49 = 7^2$ và $5n + 1 = 121 = 11^2$.
:::

:::exercise
Tìm tất cả các số chính phương có bốn chữ số $\overline{abcd}$ sao cho số $\overline{ab}$ lớn hơn số $\overline{cd}$ đúng 16 đơn vị (ở đây $\overline{cd} = 10c + d$, chữ số $c$ có thể bằng 0).

::solution
Gọi $N = k^2$ với $32 \le k \le 99$, $x = \overline{ab}$; khi đó $\overline{cd} = x - 16$ và $N = 100x + x - 16 = 101x - 16$. Suy ra
$$k^2 - 1600 = 101(x - 16), \quad \text{tức} \quad (k - 40)(k + 40) = 101(x - 16).$$
Vì 101 là số nguyên tố nên $101 \mid k - 40$ hoặc $101 \mid k + 40$.
- $-8 \le k - 40 \le 59$, nên $101 \mid k - 40$ chỉ khi $k - 40 = 0$, $k = 40$, $N = 1600$.
- $72 \le k + 40 \le 139$, nên $101 \mid k + 40$ chỉ khi $k + 40 = 101$, $k = 61$, $N = 3721$.

Thử lại: $1600$: $16 - 00 = 16$; $3721$: $37 - 21 = 16$. Đáp số: $1600$ và $3721$.
:::

:::exercise
Tìm tất cả các số tự nhiên $n$ sao cho $3^n + 19$ là số chính phương.

::solution
Với $n = 0$: $3^0 + 19 = 20$ không là số chính phương. Với $n$ lẻ: $3 \equiv -1 \pmod 4$ nên $3^n \equiv -1 \equiv 3 \pmod 4$, suy ra $3^n + 19 \equiv 22 \equiv 2 \pmod 4$, không là số chính phương. Với $n = 2m$ ($m \ge 1$): giả sử $3^{2m} + 19 = k^2$, khi đó $(k - 3^m)(k + 3^m) = 19$. Vì 19 là số nguyên tố và $0 < k - 3^m < k + 3^m$ nên $k - 3^m = 1$, $k + 3^m = 19$, suy ra $3^m = 9$, $m = 2$, $n = 4$. Thử lại: $3^4 + 19 = 100 = 10^2$. Đáp số: $n = 4$.
:::

:::exercise
Cho các số nguyên $a, b, c$ thỏa mãn $ab + bc + ca = 9$. Chứng minh rằng $(a^2 + 9)(b^2 + 9)(c^2 + 9)$ là số chính phương.

::solution
Thay $9 = ab + bc + ca$:
$$a^2 + 9 = a^2 + ab + bc + ca = a(a + b) + c(a + b) = (a + b)(a + c).$$
Tương tự $b^2 + 9 = (b + a)(b + c)$ và $c^2 + 9 = (c + a)(c + b)$. Nhân ba đẳng thức:
$$(a^2 + 9)(b^2 + 9)(c^2 + 9) = \left[(a + b)(b + c)(c + a)\right]^2.$$
Vì $(a + b)(b + c)(c + a)$ là số nguyên nên tích đã cho là số chính phương. (Ví dụ $a = b = 1$, $c = 4$: $ab + bc + ca = 9$ và $10 \cdot 10 \cdot 25 = 2500 = 50^2$, đúng bằng $(2 \cdot 5 \cdot 5)^2$.)
:::

</div>
