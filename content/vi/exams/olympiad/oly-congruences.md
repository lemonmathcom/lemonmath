---
title: "Đồng dư: số dư, định lí Fermat nhỏ và phương trình nghiệm nguyên"
description: "Số học Olympic nâng cao: kí hiệu đồng dư, số dư của lũy thừa lớn, định lí Fermat nhỏ, và dùng số dư để giải phương trình nghiệm nguyên."
minutes: 50
---

:::goals
- Viết và dùng đồng dư thức $a\equiv b\pmod n$: cộng, nhân và nâng lên lũy thừa.
- Tìm chữ số tận cùng hoặc số dư của một lũy thừa rất lớn, nhờ chu kì hoặc định lí Fermat nhỏ.
- Dùng số dư của số chính phương để chứng minh một phương trình không có nghiệm nguyên.
- Tìm mọi nghiệm nguyên dương của phương trình dạng $7x+5y=100$.
:::

"Số dư khi chia $3^{2026}$ cho $11$ là bao nhiêu?" Không máy tính nào hiện được $3^{2026}$ trên màn hình, vậy mà lời giải chỉ cần ba dòng. Trong UKMT Senior, AMC 12 hay Olympic Singapore, năm nào cũng có câu về số dư, chữ số tận cùng hay "chứng minh phương trình không có nghiệm nguyên". Tất cả đều dùng chung một ý: ta chỉ cần theo dõi **số dư**, không bao giờ cần cả con số.

## Kí hiệu đồng dư

Ta viết $a\equiv b\pmod n$, đọc là "$a$ đồng dư với $b$ theo môđun $n$", khi $a$ và $b$ có cùng số dư khi chia cho $n$. Nói cách khác, $n$ chia hết $a-b$. Ví dụ $17\equiv2\pmod5$ và $-1\equiv4\pmod5$.

:::theorem Tính chất của đồng dư thức
Nếu $a\equiv b\pmod n$ và $c\equiv d\pmod n$ thì
$$a+c\equiv b+d,\quad a-c\equiv b-d,\quad ac\equiv bd,\quad a^k\equiv b^k\pmod n$$
với mọi số nguyên dương $k$.
:::

Vì vậy trong một phép tính dài, ta có thể thay mỗi số bằng số dư của nó vào bất cứ lúc nào.

:::example Một tích lớn
Tìm số dư khi chia $2026\cdot2027+2028$ cho $5$.

**Lời giải.** Theo môđun $5$: $2026\equiv1$, $2027\equiv2$ và $2028\equiv3$. Do đó

$$2026\cdot2027+2028\equiv1\cdot2+3=5\equiv0\pmod5.$$

Vậy số dư là $0$. Bạn có thể kiểm tra: số đó bằng $4108730$, tận cùng là $0$.
:::

## Số dư của lũy thừa lớn

Số dư của $a, a^2, a^3, \ldots$ luôn lặp lại theo một **chu kì**. Hãy tìm chu kì, rồi dùng số dư của số mũ khi chia cho độ dài chu kì.

:::example Chữ số tận cùng
Chữ số tận cùng của $7^{2026}$ là gì?

**Lời giải.** Chữ số tận cùng chính là số dư theo môđun $10$. Chữ số tận cùng của $7^1, 7^2, 7^3, 7^4$ lần lượt là $7, 9, 3, 1$, rồi chu kì bắt đầu lại, vì $7^4\equiv1\pmod{10}$.

$2026=4\cdot506+2$, nên $7^{2026}=(7^4)^{506}\cdot7^2\equiv1\cdot49\equiv9\pmod{10}$.

Vậy chữ số tận cùng là $9$.
:::

Khi môđun là số nguyên tố, có một lối tắt nổi tiếng.

:::theorem Định lí Fermat nhỏ
Nếu $p$ là số nguyên tố và $a$ không chia hết cho $p$ thì $a^{p-1}\equiv1\pmod p$.
:::

:::example Dùng định lí Fermat
Tìm số dư khi chia $3^{2026}$ cho $11$.

**Lời giải.** $11$ là số nguyên tố và không chia hết $3$, nên $3^{10}\equiv1\pmod{11}$.

$2026=10\cdot202+6$, nên $3^{2026}\equiv3^6=729\pmod{11}$.

$729=11\cdot66+3$, nên số dư là $3$.
:::

## Phương trình nghiệm nguyên

Phương trình mà ẩn phải là số nguyên gọi là **phương trình nghiệm nguyên** (phương trình Diophantus). Hai ý sau giải được phần lớn các câu trong đề thi.

**Ý 1: xét hai vế theo một môđun nhỏ.** Số dư của số chính phương rất hạn chế:

- theo môđun $3$, số chính phương $\equiv0$ hoặc $1$;
- theo môđun $4$, số chính phương $\equiv0$ hoặc $1$;
- theo môđun $8$, số chính phương $\equiv0$, $1$ hoặc $4$.

:::example Không có nghiệm
Chứng minh phương trình $x^2+y^2=2027$ không có nghiệm nguyên.

**Lời giải.** Xét theo môđun $4$. Mỗi số $x^2$, $y^2$ đều $\equiv0$ hoặc $1$, nên $x^2+y^2\equiv0$, $1$ hoặc $2\pmod4$.

Nhưng $2027=4\cdot506+3$, nên $2027\equiv3\pmod4$.

Hai vế không bao giờ bằng nhau, nên phương trình không có nghiệm nguyên.
:::

**Ý 2: với phương trình bậc nhất, dùng đồng dư để khoanh vùng một ẩn.**

:::example Nghiệm nguyên dương
Tìm mọi cặp số nguyên dương $(x;y)$ thỏa mãn $7x+5y=100$.

**Lời giải.** Xét theo môđun $5$: $5y\equiv0$ và $100\equiv0$, nên $7x\equiv0\pmod5$. Vì $5$ không chia hết $7$ nên $5$ phải chia hết $x$.

Thử $x=5$: $5y=65$, nên $y=13$. Thử $x=10$: $5y=30$, nên $y=6$. Thử $x=15$: $5y=-5$, không dương.

Vậy có đúng $2$ nghiệm: $(5;13)$ và $(10;6)$.
:::

:::warning Những chỗ hay nhầm
- **Rút gọn số mũ theo môđun $p$.** Trong định lí Fermat nhỏ, số mũ được rút gọn theo $p-1$, không phải theo $p$.
- **Dùng Fermat khi $n$ không nguyên tố.** Ví dụ $4^8$ không $\equiv1\pmod9$, vì $9$ không phải số nguyên tố.
- **Chia hai vế đồng dư một cách tùy tiện.** Từ $2a\equiv2b\pmod4$ không suy ra được $a\equiv b\pmod4$: thử $a=1$, $b=3$.
- **Quên điều kiện của ẩn.** "Nguyên dương" loại $0$ và các giá trị âm; hãy kiểm tra giá trị cuối cùng bạn thử.
Ai cũng từng mắc những lỗi này. Trước khi ghi đáp số, hãy kiểm tra lại một giá trị bằng cách tính trực tiếp.
:::

:::tip Chọn môđun nào?
Với số chính phương, thử $3$, $4$ hoặc $8$. Với lập phương, thử $7$ hoặc $9$. Với chữ số tận cùng, dùng $10$. Với phương trình bậc nhất $ax+by=c$, dùng $a$ hoặc $b$.
:::

:::terms
- remainder | số dư
- congruent modulo | đồng dư theo môđun
- modulus | môđun
- cycle | chu kì
- Fermat's little theorem | định lí Fermat nhỏ
- Diophantine equation | phương trình nghiệm nguyên
- perfect square | số chính phương
- last digit | chữ số tận cùng
:::

Đồng dư giúp bạn làm việc với số dư mà không cần tính những số khổng lồ. Bạn thử với vài số nhỏ trước để thấy quy luật lặp lại của số dư nhé.

## Bài tập tương tự

:::exercise Bỏ đi các số 9
Tìm số dư khi chia $1234\cdot5678$ cho $9$.

::hint
**Cần dùng:** một số đồng dư với tổng các chữ số của nó theo môđun $9$.

**Các bước:**
1. Tính tổng các chữ số của $1234$ và $5678$.
2. Nhân các số dư với nhau.

::solution
$1234\equiv1+2+3+4=10\equiv1\pmod9$ và $5678\equiv5+6+7+8=26\equiv8\pmod9$.

Do đó $1234\cdot5678\equiv1\cdot8=8\pmod9$.

**Đáp số.** $8$.
:::

:::exercise Chữ số tận cùng của lũy thừa 3
Chữ số tận cùng của $3^{2027}$ là gì?

::hint
**Cần dùng:** chu kì chữ số tận cùng của các lũy thừa của $3$.

**Các bước:**
1. Viết chữ số tận cùng của $3^1, 3^2, 3^3, 3^4$.
2. Tìm số dư khi chia $2027$ cho $4$.

::solution
Chữ số tận cùng lặp lại $3, 9, 7, 1$, chu kì độ dài $4$.

$2027=4\cdot506+3$, nên chữ số tận cùng là số thứ ba trong chu kì.

**Đáp số.** $7$.
:::

:::exercise Âm một
Tìm số dư khi chia $5^{100}$ cho $6$.

::hint
**Cần dùng:** $5\equiv-1\pmod6$.

**Các bước:**
1. Thay $5$ bởi $-1$.
2. $(-1)$ mũ chẵn bằng $1$.

::solution
$5\equiv-1\pmod6$, nên $5^{100}\equiv(-1)^{100}=1\pmod6$.

**Đáp số.** $1$.
:::

:::exercise Fermat theo môđun 13
Tìm số dư khi chia $2^{2026}$ cho $13$.

::hint
**Cần dùng:** định lí Fermat nhỏ với $p=13$.

**Các bước:**
1. $2^{12}\equiv1\pmod{13}$.
2. Tìm $2026$ theo môđun $12$, rồi tính lũy thừa nhỏ hơn.

::solution
Theo Fermat, $2^{12}\equiv1\pmod{13}$. Lại có $2026=12\cdot168+10$, nên $2^{2026}\equiv2^{10}=1024\pmod{13}$.

$1024=13\cdot78+10$.

**Đáp số.** $10$.
:::

:::exercise Không bao giờ chia hết cho 3
Chứng minh $n^2+1$ không bao giờ chia hết cho $3$.

::hint
**Cần dùng:** số dư của số chính phương theo môđun $3$.

**Các bước:**
1. Số chính phương $\equiv0$ hoặc $1\pmod3$.
2. Cộng thêm $1$.

::solution
$n^2\equiv0$ hoặc $1\pmod3$, nên $n^2+1\equiv1$ hoặc $2\pmod3$, không bao giờ bằng $0$.

**Đáp số.** $n^2+1$ luôn chia $3$ dư $1$ hoặc $2$, nên không bao giờ chia hết cho $3$.
:::

## Bài tập vận dụng

:::exercise Tem giá 3 và 5
Tìm mọi cặp số nguyên dương $(x;y)$ thỏa mãn $3x+5y=47$.

::hint
**Cần dùng:** xét theo môđun $3$ để khoanh vùng $y$.

**Các bước:**
1. $5y\equiv47\pmod3$, tức là $2y\equiv2\pmod3$.
2. Vậy $y\equiv1\pmod3$: thử $y=1, 4, 7, \ldots$

::solution
Theo môđun $3$: $2y\equiv2$, nên $y\equiv1\pmod3$.

$y=1$ cho $x=14$; $y=4$ cho $x=9$; $y=7$ cho $x=4$; $y=10$ cho $3x=-3$, không thỏa mãn.

**Đáp số.** $3$ cặp: $(14;1)$, $(9;4)$, $(4;7)$.
:::

:::exercise Mười mũ lớn
Tìm số dư khi chia $10^{2026}$ cho $7$.

::hint
**Cần dùng:** $10\equiv3\pmod7$ và định lí Fermat nhỏ.

**Các bước:**
1. $3^6\equiv1\pmod7$.
2. Tìm $2026$ theo môđun $6$.

::solution
$10^{2026}\equiv3^{2026}\pmod7$. Theo Fermat $3^6\equiv1$, và $2026=6\cdot337+4$.

Do đó $10^{2026}\equiv3^4=81=7\cdot11+4\equiv4\pmod7$.

**Đáp số.** $4$.
:::

:::exercise Ba số chính phương
Chứng minh phương trình $x^2+y^2+z^2=2023$ không có nghiệm nguyên.

::hint
**Cần dùng:** số chính phương theo môđun $8$.

**Các bước:**
1. Mỗi số chính phương $\equiv0$, $1$ hoặc $4\pmod8$.
2. Tổng của ba số như vậy có thể có những số dư nào?

::solution
Tổng của ba số lấy từ $\{0, 1, 4\}$ có thể là $0, 1, 2, 3, 4, 5, 6, 8, 9, 12$. Theo môđun $8$, các tổng này chỉ cho số dư từ $0$ đến $6$, không bao giờ là $7$.

Nhưng $2023=8\cdot252+7\equiv7\pmod8$.

**Đáp số.** Phương trình không có nghiệm nguyên.
:::

:::exercise Thử thách: lũy thừa bậc năm
Chứng minh $n^5-n$ chia hết cho $5$ với mọi số nguyên $n$.

::hint
**Cần dùng:** định lí Fermat nhỏ với $p=5$.

**Các bước:**
1. Nếu $5$ chia hết $n$ thì kết quả hiển nhiên.
2. Nếu không, $n^4\equiv1\pmod5$; nhân hai vế với $n$.

::solution
Nếu $5$ chia hết $n$ thì $5$ chia hết $n^5-n=n(n^4-1)$.

Nếu không, theo Fermat $n^4\equiv1\pmod5$, nên $n^5\equiv n$ và $n^5-n\equiv0\pmod5$.

**Đáp số.** Trong mọi trường hợp $5$ đều chia hết $n^5-n$.
:::

:::quiz
::mc NB
Số dư khi chia $17$ cho $5$, tức là $17\equiv\ ?\pmod5$, bằng
A. $3$
B. $2$
C. $4$
D. $1$
::key B
$17=5\cdot3+2$.

::mc TH
Chữ số tận cùng của $2^{2026}$ là
A. $2$
B. $8$
C. $6$
D. $4$
::key D
Chữ số tận cùng lặp lại $2, 4, 8, 6$. $2026=4\cdot506+2$, nên chữ số tận cùng là số thứ hai, $4$.

::mc TH
Số dư khi chia $3^{100}$ cho $7$ là
A. $4$
B. $1$
C. $3$
D. $2$
::key A
Theo Fermat $3^6\equiv1\pmod7$, và $100=6\cdot16+4$, nên $3^{100}\equiv3^4=81\equiv4\pmod7$.

::mc VD
Có bao nhiêu cặp số nguyên dương $(x;y)$ thỏa mãn $2x+3y=20$?
A. $2$
B. $4$
C. $3$
D. $6$
::key C
$y$ phải chẵn: $y=2, 4, 6$ cho $x=7, 4, 1$. $y=8$ cho $x=-2$.

::tf NB TH TH VD
Mỗi khẳng định sau đúng hay sai?
a) Mọi số chính phương chia cho $4$ đều dư $0$ hoặc $1$.
b) $2027$ viết được thành tổng của hai số chính phương.
c) $3^{10}\equiv1\pmod{11}$.
d) $4^8\equiv1\pmod9$.
::key T F T F
Số chính phương $\equiv0$ hoặc $1\pmod4$, còn $2027\equiv3\pmod4$. Định lí Fermat cho c). Với d), $9$ không phải số nguyên tố: thật ra $4^8\equiv7\pmod9$.

::sa TH
Chữ số tận cùng của $9^{2027}$ là gì?
::key 9
Chữ số tận cùng của các lũy thừa của $9$ lặp lại $9, 1$. $2027$ là số lẻ, nên chữ số tận cùng là $9$.

::sa VD
Tìm số dư khi chia $2^{2026}$ cho $7$.
::key 2
$2^3=8\equiv1\pmod7$, và $2026=3\cdot675+1$, nên $2^{2026}\equiv2\pmod7$.
:::
