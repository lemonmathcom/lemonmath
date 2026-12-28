---
title: Số học đồng dư và ứng dụng
description: Thuật toán Euclid và đẳng thức Bézout, đồng dư và nghịch đảo modulo, định lí Fermat nhỏ, định lí phần dư Trung Hoa và mã hoá RSA.
minutes: 60
---

:::goals
- Tìm ước chung lớn nhất bằng thuật toán Euclid và viết nó thành tổ hợp tuyến tính (đẳng thức Bézout).
- Tính toán với đồng dư, tìm nghịch đảo modulo và giải phương trình đồng dư bậc nhất.
- Dùng định lí Fermat nhỏ để tính luỹ thừa lớn theo modulo.
- Giải hệ đồng dư bằng định lí phần dư Trung Hoa và hiểu cách mã hoá RSA hoạt động.
:::

Mỗi lần bạn mua hàng trực tuyến hay đăng nhập ngân hàng, dữ liệu được bảo vệ bằng một phép tính rất cổ xưa: luỹ thừa theo modulo. Mã hoá RSA, nền tảng của bảo mật Internet suốt mấy chục năm, chỉ dựa trên những điều bạn sẽ học trong bài này: thuật toán Euclid có từ thời Hi Lạp cổ, định lí Fermat thế kỉ XVII, và một quan sát đơn giản rằng nhân hai số nguyên tố lớn thì dễ, còn phân tích ngược lại thì vô cùng khó.

Số học đồng dư cũng có mặt trong mã số ISBN của sách, số kiểm tra trên thẻ ngân hàng, hàm băm trong lập trình và cả việc tính ngày trong tuần. Bạn đã biết chia hết và ước chung từ phổ thông; bài này biến chúng thành một công cụ tính toán thực sự.

:::note Bài này trong đề cương
Ứng với phần lí thuyết số trong Toán rời rạc ở nhiều trường kĩ thuật; theo chuẩn ACM CS2023, số học modulo và mật mã cơ bản thuộc phần Toán rời rạc bắt buộc.
:::

## Chia hết và thuật toán Euclid

:::theorem Phép chia có dư
Với mọi số nguyên $a$ và số nguyên dương $m$, tồn tại duy nhất cặp số nguyên $q,r$ sao cho $a=qm+r$ và $0\leq r<m$. Ta viết $r=a\bmod m$.
:::

Thuật toán Euclid dựa trên nhận xét: nếu $a=qb+r$ thì $\gcd(a,b)=\gcd(b,r)$. Lặp lại phép chia cho tới khi số dư bằng $0$; số dư khác $0$ cuối cùng là ước chung lớn nhất.

:::theorem Đẳng thức Bézout
Với mọi số nguyên $a,b$ không đồng thời bằng $0$, tồn tại các số nguyên $x,y$ sao cho
$$ax+by=\gcd(a,b).$$
:::

:::example Euclid và Bézout
Tìm $\gcd(252,198)$ và các số nguyên $x,y$ với $252x+198y=\gcd(252,198)$.

**Lời giải.** Thuật toán Euclid:
$$252=1\cdot198+54,\quad198=3\cdot54+36,\quad54=1\cdot36+18,\quad36=2\cdot18.$$
Vậy $\gcd=18$. Đi ngược lên:
$$18=54-36=54-(198-3\cdot54)=4\cdot54-198=4(252-198)-198=4\cdot252-5\cdot198.$$
Vậy $x=4$, $y=-5$. Kiểm tra: $1008-990=18$.
:::

## Đồng dư

:::definition Đồng dư
Ta nói $a$ **đồng dư** với $b$ theo modulo $m$, viết $a\equiv b\pmod m$, nếu $m\mid(a-b)$, tức $a$ và $b$ có cùng số dư khi chia cho $m$.
:::

Đồng dư cộng, trừ, nhân và luỹ thừa được như đẳng thức: nếu $a\equiv b$ và $c\equiv d\pmod m$ thì $a+c\equiv b+d$, $ac\equiv bd$, $a^k\equiv b^k\pmod m$. Riêng phép **chia** cần cẩn thận: chia cho $a$ theo modulo $m$ thực chất là nhân với **nghịch đảo** của $a$.

:::theorem Nghịch đảo modulo
Số $a$ có nghịch đảo modulo $m$ (tức tồn tại $\bar a$ với $a\bar a\equiv1\pmod m$) khi và chỉ khi $\gcd(a,m)=1$. Nghịch đảo tìm được từ đẳng thức Bézout: nếu $ax+my=1$ thì $\bar a\equiv x$.
:::

:::example Nghịch đảo và phương trình đồng dư
Tìm nghịch đảo của $7$ modulo $26$, rồi giải $7x\equiv3\pmod{26}$.

**Lời giải.** Euclid: $26=3\cdot7+5$, $7=1\cdot5+2$, $5=2\cdot2+1$. Đi ngược:
$$1=5-2\cdot2=5-2(7-5)=3\cdot5-2\cdot7=3(26-3\cdot7)-2\cdot7=3\cdot26-11\cdot7.$$
Vậy $7\cdot(-11)\equiv1$, nghịch đảo là $-11\equiv15\pmod{26}$. Kiểm tra: $7\cdot15=105=4\cdot26+1$.

Nhân hai vế phương trình với $15$: $x\equiv45\equiv19\pmod{26}$. Kiểm tra: $7\cdot19=133=5\cdot26+3$.
:::

## Định lí Fermat nhỏ

:::theorem Định lí Fermat nhỏ
Nếu $p$ là số nguyên tố và $p\nmid a$ thì $a^{p-1}\equiv1\pmod p$.
:::

Định lí này giúp hạ những số mũ khổng lồ: chỉ cần lấy số mũ chia cho $p-1$ để lấy số dư.

:::example Luỹ thừa lớn
Tìm số dư của $3^{100}$ khi chia cho $7$.

**Lời giải.** Theo Fermat, $3^6\equiv1\pmod7$. Vì $100=6\cdot16+4$:
$$3^{100}=\left(3^6\right)^{16}\cdot3^4\equiv3^4=81\equiv4\pmod7.$$
:::

## Định lí phần dư Trung Hoa

:::theorem Định lí phần dư Trung Hoa
Nếu $m_1,\dots,m_k$ đôi một nguyên tố cùng nhau thì hệ $x\equiv a_i\pmod{m_i}$, $i=1,\dots,k$, có nghiệm duy nhất theo modulo $M=m_1m_2\cdots m_k$.
:::

:::example Bài toán của Tôn Tử
Tìm số nguyên dương nhỏ nhất chia $3$ dư $2$, chia $5$ dư $3$, chia $7$ dư $2$.

**Lời giải.** $M=105$. Với từng modulo, đặt $M_i=\frac M{m_i}$ và tìm $y_i$ là nghịch đảo của $M_i$ theo $m_i$:
- $M_1=35\equiv2\pmod3$, nghịch đảo $y_1=2$.
- $M_2=21\equiv1\pmod5$, nghịch đảo $y_2=1$.
- $M_3=15\equiv1\pmod7$, nghịch đảo $y_3=1$.

Nghiệm $x\equiv2\cdot35\cdot2+3\cdot21\cdot1+2\cdot15\cdot1=233\equiv23\pmod{105}$. Số cần tìm là $23$.
:::

## Mã hoá RSA

RSA dùng hai số nguyên tố $p,q$, đặt $n=pq$ và $\varphi=(p-1)(q-1)$. Chọn $e$ nguyên tố cùng nhau với $\varphi$ và tính $d$ là nghịch đảo của $e$ modulo $\varphi$. **Khoá công khai** là $(n,e)$, **khoá bí mật** là $d$. Mã hoá $c\equiv m^e$, giải mã $m\equiv c^d\pmod n$.

:::example RSA với số nhỏ
Với $p=5$, $q=11$, $e=3$: tìm $d$, mã hoá $m=8$ rồi giải mã lại.

**Lời giải.** $n=55$, $\varphi=40$. Vì $3\cdot27=81\equiv1\pmod{40}$, ta có $d=27$. Mã hoá: $8^3=512=9\cdot55+17$, nên $c=17$. Giải mã: tính $17^{27}\bmod55$ bằng bình phương liên tiếp, được $8$, đúng bản tin ban đầu.

Với số nhỏ thì ai cũng phân tích được $55=5\cdot11$. Trong thực tế, $p,q$ có hàng trăm chữ số, và chưa ai biết cách phân tích $n$ đủ nhanh để tìm ra $d$.
:::

## Các dạng bài thường gặp trong đề thi

Câu số học trong đề Toán rời rạc thường là một chuỗi tính toán có kiểm tra được: Euclid, Bézout, nghịch đảo, rồi một phương trình hoặc hệ đồng dư. Bạn nên kiểm tra mỗi kết quả bằng phép nhân ngược lại.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| ƯCLN và Bézout | "tìm $\gcd$ và $x,y$" | Euclid xuôi, rồi thế ngược |
| Nghịch đảo, phương trình $ax\equiv b$ | $\gcd(a,m)=1$ | nhân hai vế với $\bar a$ |
| $ax\equiv b$ khi $d=\gcd(a,m)>1$ | | có nghiệm khi $d\mid b$; chia cả ba số cho $d$, được $d$ nghiệm modulo $m$ |
| Luỹ thừa lớn, chữ số tận cùng | $a^{N}\bmod p$ | Fermat hoặc tìm chu kì |
| Hệ đồng dư | nhiều điều kiện "chia… dư…" | định lí phần dư Trung Hoa |
| RSA | cho $p,q,e$ | $\varphi$, $d=e^{-1}\bmod\varphi$, luỹ thừa modulo |

:::example Phương trình đồng dư có nhiều nghiệm (đề thi)
Giải phương trình $4x\equiv6\pmod{10}$.

**Lời giải.** $\gcd(4,10)=2$ và $2\mid6$, nên phương trình có $2$ nghiệm modulo $10$. Chia cho $2$: $2x\equiv3\pmod5$. Nghịch đảo của $2$ modulo $5$ là $3$, nên $x\equiv9\equiv4\pmod5$. Vậy $x\equiv4$ hoặc $x\equiv9\pmod{10}$.
:::

:::example Chữ số tận cùng (đề thi)
Tìm chữ số tận cùng của $7^{2026}$.

**Lời giải.** Các luỹ thừa của $7$ modulo $10$: $7,9,3,1,7,\dots$, chu kì $4$. Vì $2026=4\cdot506+2$, ta có $7^{2026}\equiv7^2\equiv9\pmod{10}$. Chữ số tận cùng là $9$.
:::

## Thuật ngữ

:::terms
- ước chung lớn nhất | greatest common divisor
- thuật toán Euclid | Euclidean algorithm
- đẳng thức Bézout | Bézout's identity
- đồng dư theo modulo $m$ | congruent modulo $m$
- nghịch đảo modulo | modular inverse
- định lí Fermat nhỏ | Fermat's little theorem
- định lí phần dư Trung Hoa | Chinese remainder theorem
- khoá công khai, khoá bí mật | public key, private key
:::

## Tóm tắt

- Euclid: $\gcd(a,b)=\gcd(b,a\bmod b)$; thế ngược cho $ax+by=\gcd(a,b)$.
- $a$ có nghịch đảo modulo $m$ khi và chỉ khi $\gcd(a,m)=1$.
- $ax\equiv b\pmod m$ có nghiệm khi $\gcd(a,m)\mid b$.
- Fermat: $a^{p-1}\equiv1\pmod p$ khi $p$ nguyên tố, $p\nmid a$.
- RSA: $n=pq$, $ed\equiv1\pmod{\varphi}$, $c=m^e$, $m=c^d$.

## Luyện tập

Mọi đáp số trong bài này đều tự kiểm tra được: nhân nghịch đảo với số ban đầu xem có ra $1$, thay nghiệm vào hệ xem có đúng mọi số dư. Bạn đừng bỏ qua bước này.

:::exercise
Tìm $\gcd(1071,462)$ bằng thuật toán Euclid.

::hint
**Kiến thức:** thuật toán Euclid.

**Gợi ý các bước:**
1. $1071=2\cdot462+147$.
2. Tiếp tục với $462$ và $147$.

::solution
$462=3\cdot147+21$, $147=7\cdot21$. Vậy $\gcd=21$.

**Đáp số.** $21$.
:::

:::exercise
Tìm các số nguyên $x,y$ sao cho $1071x+462y=21$.

::hint
**Kiến thức:** thế ngược từ bài trước.

**Gợi ý các bước:**
1. $21=462-3\cdot147$.
2. Thay $147=1071-2\cdot462$.

::solution
$21=462-3(1071-2\cdot462)=7\cdot462-3\cdot1071$. Vậy $x=-3$, $y=7$.

**Đáp số.** $x=-3$, $y=7$.
:::

:::exercise
Tìm nghịch đảo của $5$ modulo $17$.

::hint
**Kiến thức:** tìm $x$ với $5x\equiv1\pmod{17}$.

**Gợi ý các bước:**
1. $17=3\cdot5+2$, $5=2\cdot2+1$.
2. Thế ngược.

::solution
$1=5-2\cdot2=5-2(17-3\cdot5)=7\cdot5-2\cdot17$. Nghịch đảo là $7$; kiểm tra $35=2\cdot17+1$.

**Đáp số.** $7$.
:::

:::exercise
Giải phương trình $3x\equiv4\pmod7$.

::hint
**Kiến thức:** nghịch đảo của $3$ modulo $7$ là $5$.

**Gợi ý các bước:**
1. Nhân hai vế với $5$.
2. Rút gọn modulo $7$.

::solution
$x\equiv20\equiv6\pmod7$. Kiểm tra: $3\cdot6=18=2\cdot7+4$.

**Đáp số.** $x\equiv6\pmod7$.
:::

:::exercise
Tìm số dư của $2^{50}$ khi chia cho $7$.

::hint
**Kiến thức:** $2^3=8\equiv1\pmod7$.

**Gợi ý các bước:**
1. $50=3\cdot16+2$.
2. $2^{50}\equiv2^2$.

::solution
$2^{50}=\left(2^3\right)^{16}\cdot2^2\equiv4\pmod7$.

**Đáp số.** $4$.
:::

:::exercise
Tìm số nguyên dương nhỏ nhất chia $4$ dư $1$ và chia $5$ dư $2$.

::hint
**Kiến thức:** định lí phần dư Trung Hoa, hoặc thử các số dạng $5k+2$.

**Gợi ý các bước:**
1. Các số chia $5$ dư $2$: $2,7,12,17,\dots$
2. Chọn số chia $4$ dư $1$.

::solution
$17=4\cdot4+1$. Nghiệm tổng quát $x\equiv17\pmod{20}$.

**Đáp số.** $17$.
:::

:::exercise
Chứng minh $n^3-n$ chia hết cho $6$ với mọi số nguyên $n$.

::hint
**Kiến thức:** $n^3-n=(n-1)n(n+1)$.

**Gợi ý các bước:**
1. Ba số nguyên liên tiếp có một số chia hết cho $3$.
2. Có ít nhất một số chẵn.

::solution
$(n-1)n(n+1)$ là tích ba số nguyên liên tiếp, nên chia hết cho $2$ và cho $3$; vì $\gcd(2,3)=1$ nên chia hết cho $6$.

Cách khác bằng đồng dư: xét $n\equiv0,1,2,3,4,5\pmod6$, mỗi trường hợp đều cho $n^3-n\equiv0$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Hôm nay là thứ Hai. Sau $1000$ ngày nữa là thứ mấy?

::hint
**Kiến thức:** số dư của $1000$ khi chia cho $7$.

**Gợi ý các bước:**
1. $1000=7\cdot142+6$.
2. Tiến thêm $6$ ngày từ thứ Hai.

::solution
$1000\equiv6\pmod7$, nên ngày đó ứng với thứ Hai cộng $6$ ngày, tức Chủ nhật.

**Đáp số.** Chủ nhật.
:::

:::exercise Vận dụng
Trong hệ RSA với $p=3$, $q=11$, $e=3$: tìm khoá bí mật $d$, mã hoá bản tin $m=4$ và giải mã để kiểm tra.

::hint
**Kiến thức:** $n=33$, $\varphi=20$.

**Gợi ý các bước:**
1. Tìm $d$ với $3d\equiv1\pmod{20}$.
2. $c=4^3\bmod33$, rồi $c^d\bmod33$.

::solution
$3\cdot7=21\equiv1\pmod{20}$, nên $d=7$. Mã hoá: $4^3=64=33+31$, nên $c=31$. Giải mã: $31\equiv-2\pmod{33}$, nên $31^7\equiv(-2)^7=-128\equiv-128+132=4\pmod{33}$, đúng bản tin.

Mẹo đổi $31$ thành $-2$ giúp phép tính gọn hẳn: trong đồng dư, bạn luôn được chọn đại diện thuận tiện nhất.

**Đáp số.** $d=7$, $c=31$, giải mã được $4$.
:::

:::exercise Thử thách
Chứng minh có vô số số nguyên tố dạng $4k+3$.

::hint
**Kiến thức:** tích các số dạng $4k+1$ vẫn có dạng $4k+1$.

**Gợi ý các bước:**
1. Giả sử chỉ có hữu hạn: $p_1,\dots,p_r$. Xét $N=4p_1p_2\cdots p_r-1$.
2. $N$ có dạng $4k+3$ và lẻ; xét các ước nguyên tố của $N$.

::solution
Giả sử chỉ có hữu hạn số nguyên tố dạng $4k+3$ là $p_1,\dots,p_r$. Đặt $N=4p_1\cdots p_r-1\equiv3\pmod4$. $N$ lẻ nên mọi ước nguyên tố của $N$ có dạng $4k+1$ hoặc $4k+3$. Nếu mọi ước đều dạng $4k+1$, thì $N$ (tích của chúng) cũng dạng $4k+1$, mâu thuẫn. Vậy $N$ có một ước nguyên tố $p$ dạng $4k+3$, tức $p$ là một trong các $p_i$. Nhưng khi đó $p\mid4p_1\cdots p_r$ và $p\mid N$, nên $p\mid1$, vô lí.

Lập luận giống hệt chứng minh của Euclid về vô số số nguyên tố, chỉ thêm một bước nhìn theo modulo $4$.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
$\gcd(12,18)$ bằng
A. $2$.
B. $3$.
C. $6$.
D. $36$.
::key C
$12=2^2\cdot3$, $18=2\cdot3^2$.

::mc TH
$17\bmod5$ bằng
A. $2$.
B. $3$.
C. $5$.
D. $12$.
::key A
$17=3\cdot5+2$.

::mc TH
Nghịch đảo của $3$ modulo $7$ là
A. $2$.
B. $4$.
C. $3$.
D. $5$.
::key D
$3\cdot5=15\equiv1\pmod7$.

::mc VD
Số dư của $2^{10}$ khi chia cho $11$ là
A. $1$.
B. $2$.
C. $10$.
D. $0$.
::key A
Fermat với $p=11$: $2^{10}\equiv1$. Hoặc $1024=93\cdot11+1$.

::tf NB TH TH VD
Xét tính đúng sai của các mệnh đề sau:
a) $23$ là số nguyên tố.
b) $91$ là số nguyên tố.
c) Với hai số nguyên dương $a,b$: $\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab$.
d) Nếu $6\mid ab$ thì $6\mid a$ hoặc $6\mid b$.
::key Đ S Đ S
a) Đúng. b) Sai: $91=7\cdot13$. c) Đúng. d) Sai: $a=2$, $b=3$. Tính chất này chỉ đúng khi thay $6$ bởi một số nguyên tố.

::sa TH
Tính $\gcd(84,36)$.
::key 12
$84=2\cdot36+12$, $36=3\cdot12$.

::sa VD
Tìm số dư của $3^{100}$ khi chia cho $7$.
::key 4
$3^6\equiv1$, $3^{100}\equiv3^4=81\equiv4$.
:::
