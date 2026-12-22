---
title: "Số học: chia hết, số dư và chữ số tận cùng"
description: "Số học trong các kì thi Olympic: phân tích ra thừa số nguyên tố, đếm ước, ƯCLN và BCNN, số dư, dấu hiệu chia hết và chu kì chữ số tận cùng."
minutes: 45
---

:::goals
- Dùng phân tích ra thừa số nguyên tố để đếm số ước và để biến một số thành số chính phương.
- Tìm ƯCLN, BCNN của hai số và dùng chúng trong bài toán có lời văn.
- Làm việc với số dư: cộng, nhân số dư, và nhận ra khi nào một lũy thừa chia cho một số dư $1$.
- Tìm chữ số tận cùng của một lũy thừa lớn nhờ chu kì.
:::

Chữ số tận cùng của $7^{2026}$ là gì? Không máy tính nào hiện nổi một số có hơn 1700 chữ số, vậy mà ta chỉ cần khoảng một phút làm tay. Những câu hỏi như thế có mặt trong hầu hết các đề UKMT và AMC, vì chúng thưởng cho người nhận ra quy luật chứ không phải người tính miệt mài. Số học nghiên cứu các số nguyên: chúng chia hết cho nhau ra sao, chia còn dư bao nhiêu, lặp lại thế nào. Công cụ của nó ít và đơn giản, và khi đã nắm được, nhiều câu hỏi tưởng "không thể" bỗng trở nên dễ chịu.

## Phân tích ra thừa số nguyên tố và đếm ước

Mọi số nguyên lớn hơn $1$ đều viết được thành tích các số nguyên tố theo đúng một cách (không kể thứ tự). Cách phân tích này như dấu vân tay của số: nó cho biết gần như mọi điều về số đó.

:::theorem Đếm số ước
Nếu $n=p^a q^b r^c\cdots$, trong đó $p, q, r, \ldots$ là các số nguyên tố khác nhau, thì $n$ có
$$(a+1)(b+1)(c+1)\cdots$$
ước nguyên dương.
:::

Vì sao? Một ước của $n$ chứa thừa số $p$ từ $0$ đến $a$ lần: có $a+1$ cách chọn. Nó chứa $q$ từ $0$ đến $b$ lần: $b+1$ cách, và cứ thế. Mỗi bộ lựa chọn cho một ước khác nhau.

:::example Có bao nhiêu ước?
Số $720$ có bao nhiêu ước nguyên dương?

**Lời giải.** Ta có $720=16\cdot45=2^4\cdot3^2\cdot5$.

Mỗi ước có dạng $2^x3^y5^z$ với $0\le x\le4$, $0\le y\le2$, $0\le z\le1$.

Vậy số ước là $(4+1)(2+1)(1+1)=5\cdot3\cdot2=30$.
:::

Một số là **số chính phương** khi và chỉ khi mọi số mũ trong phân tích của nó đều chẵn, và là **số lập phương** khi mọi số mũ đều chia hết cho $3$.

:::example Biến thành số chính phương
Tìm số nguyên dương $n$ nhỏ nhất sao cho $360n$ là số chính phương.

**Lời giải.** Ta có $360=2^3\cdot3^2\cdot5$.

Số mũ của $2$ và của $5$ là lẻ, nên $n$ phải có thêm ít nhất một thừa số $2$ và một thừa số $5$.

Vậy $n$ nhỏ nhất là $2\cdot5=10$, và đúng là $3600=60^2$.
:::

## ƯCLN và BCNN

**Ước chung lớn nhất** (ƯCLN) của hai số lấy mỗi thừa số nguyên tố với số mũ nhỏ hơn; **bội chung nhỏ nhất** (BCNN) lấy số mũ lớn hơn. Ví dụ $12=2^2\cdot3$ và $18=2\cdot3^2$, nên $\text{ƯCLN}=2\cdot3=6$ và $\text{BCNN}=2^2\cdot3^2=36$. Để ý rằng $6\cdot36=12\cdot18$: tổng quát, $\text{ƯCLN}(a,b)\cdot\text{BCNN}(a,b)=ab$.

:::example Hai ngọn hải đăng
Một ngọn hải đăng chớp sáng cứ $12$ giây một lần, ngọn kia cứ $18$ giây một lần. Lúc nửa đêm, hai ngọn cùng chớp. Sau bao nhiêu giây chúng lại cùng chớp?

**Lời giải.** Hai ngọn cùng chớp vào thời điểm là bội của cả $12$ và $18$.

Thời điểm đầu tiên sau nửa đêm là $\text{BCNN}(12,18)=36$.

Vậy sau $36$ giây hai ngọn lại cùng chớp.
:::

## Số dư và dấu hiệu chia hết

Hai số có cùng số dư khi chia cho $m$ thì "cư xử" như nhau trong phép cộng và phép nhân. Ta viết $a\equiv b \pmod m$ (đọc là "$a$ đồng dư với $b$ theo môđun $m$"). Hãy nghĩ đến một chiếc đồng hồ có $m$ giờ: $7$, $14$ và $21$ đều rơi vào số $0$ trên đồng hồ $7$ giờ.

:::theorem Tính toán với số dư
Nếu $a\equiv b$ và $c\equiv d \pmod m$ thì
$$a+c\equiv b+d,\qquad ac\equiv bd,\qquad a^k\equiv b^k \pmod m.$$
:::

:::diagram Đồng hồ 7 giờ: mỗi số nguyên rơi vào đúng số dư của nó khi chia cho 7
alt: Một đường tròn với các số từ 0 đến 6 xếp quanh như các giờ trên mặt đồng hồ
point O 0,0 ""
circle O 2
point K0 0,2 "0"
point K1 1.56,1.25 "1"
point K2 1.95,-0.45 "2"
point K3 0.87,-1.8 "3"
point K4 -0.87,-1.8 "4"
point K5 -1.95,-0.45 "5"
point K6 -1.56,1.25 "6"
label 0,2.6 "7, 14, 21, ..."
label 2.3,1.8 "8, 15, ..."
:::

:::example Lũy thừa khổng lồ, số dư nhỏ xíu
Tìm số dư khi chia $2^{100}$ cho $7$.

**Lời giải.** Tìm một lũy thừa của $2$ chia $7$ dư $1$: $2^3=8=7+1$, nên $2^3\equiv1\pmod7$.

Vì $100=3\cdot33+1$ nên $2^{100}=\left(2^3\right)^{33}\cdot2\equiv1^{33}\cdot2=2\pmod7$.

Vậy số dư là $2$.
:::

Dấu hiệu chia hết thực ra là số dư "đội lốt". Vì $10\equiv1\pmod9$, một số chia cho $9$ có cùng số dư với **tổng các chữ số** của nó. Điều đó cũng đúng với $3$. Ví dụ, $2026$ có tổng các chữ số là $10$, nên $2026\equiv10\equiv1\pmod9$.

## Chữ số tận cùng và chu kì

Chữ số tận cùng của một số chính là số dư khi chia số đó cho $10$. Chữ số tận cùng của các lũy thừa lặp lại theo những chu kì ngắn:

| lũy thừa của | chữ số tận cùng | độ dài chu kì |
|---|---|---|
| $2$ | $2, 4, 8, 6$ | $4$ |
| $3$ | $3, 9, 7, 1$ | $4$ |
| $7$ | $7, 9, 3, 1$ | $4$ |
| $9$ | $9, 1$ | $2$ |

:::example Chữ số tận cùng của 7 mũ 2026
Tìm chữ số tận cùng của $7^{2026}$.

**Lời giải.** Chữ số tận cùng của $7^1, 7^2, 7^3, 7^4$ lần lượt là $7, 9, 3, 1$, rồi chu kì lặp lại.

Vì $2026=4\cdot506+2$ nên $7^{2026}$ đứng ở cùng vị trí trong chu kì với $7^2$.

Vậy chữ số tận cùng là $9$.
:::

:::warning Những chỗ hay nhầm
- **Dùng nguyên số mũ thay vì số dư của nó.** Với chu kì độ dài $4$, điều quan trọng là số dư của $2026$ khi chia cho $4$, không phải $2026$.
- **Số dư bằng $0$.** Nếu số mũ chia hết cho $4$, lũy thừa đứng ở **cuối** chu kì (với $7$ là chữ số $1$), không phải ở đầu.
- **Coi $1$ là số nguyên tố.** $1$ chỉ có một ước; các số nguyên tố bắt đầu từ $2$.
- **Đếm ước từ một phân tích chưa ra thừa số nguyên tố.** $720=8\cdot90$ không cho $(1+1)(1+1)$ ước; hãy phân tích mọi thừa số đến tận số nguyên tố trước.
Ai cũng từng vấp một trong những lỗi này. Hãy nhớ lại chiếc đồng hồ $7$ giờ: số dư chỉ là chỗ một số "đứng" trên mặt đồng hồ.
:::

:::tip Thử lại với số nhỏ
Khi tìm được một quy tắc, hãy thử nó với một số đủ nhỏ để kiểm tra bằng tay. Ví dụ, $12=2^2\cdot3$ phải có $(2+1)(1+1)=6$ ước: $1, 2, 3, 4, 6, 12$. Đúng vậy.
:::

:::terms
- prime factorisation | phân tích ra thừa số nguyên tố
- divisor, factor | ước
- multiple | bội
- highest common factor (HCF) | ước chung lớn nhất (ƯCLN)
- lowest common multiple (LCM) | bội chung nhỏ nhất (BCNN)
- remainder | số dư
- congruent modulo m | đồng dư theo môđun m
- perfect square, perfect cube | số chính phương, số lập phương
- last digit | chữ số tận cùng
:::

Số học thi đấu thường bắt đầu từ việc phân tích ra thừa số nguyên tố hay xét chữ số tận cùng. Bạn thử vài trường hợp nhỏ để thấy quy luật trước khi chứng minh tổng quát.

## Bài tập tương tự

:::exercise Số ước của 2025
Số $2025$ có bao nhiêu ước nguyên dương?

::hint
**Kiến thức cần dùng:** công thức đếm số ước.

**Các bước:**
1. Phân tích $2025=81\cdot25$ ra thừa số nguyên tố.
2. Nhân các (số mũ $+1$) với nhau.

::solution
Ta có $2025=81\cdot25=3^4\cdot5^2$.

Vậy số ước nguyên dương là $(4+1)(2+1)=5\cdot3=15$.

**Đáp số.** $15$.
:::

:::exercise Số dư khi chia cho 8
Tìm số dư khi chia $3^{50}$ cho $8$.

::hint
**Kiến thức cần dùng:** một lũy thừa của $3$ chia $8$ dư $1$.

**Các bước:**
1. Xét $3^2=9$.
2. Viết $3^{50}=\left(3^2\right)^{25}$.

::solution
Ta có $3^2=9=8+1$, nên $3^2\equiv1\pmod8$.

Do đó $3^{50}=\left(3^2\right)^{25}\equiv1^{25}=1\pmod8$.

Vậy số dư là $1$.

**Đáp số.** $1$.
:::

:::exercise Chữ số tận cùng của một lũy thừa của 3
Tìm chữ số tận cùng của $3^{2027}$.

::hint
**Kiến thức cần dùng:** chu kì chữ số tận cùng $3, 9, 7, 1$.

**Các bước:**
1. Tìm số dư của $2027$ khi chia cho $4$.
2. Đọc vị trí tương ứng trong chu kì.

::solution
Chữ số tận cùng của các lũy thừa của $3$ lặp lại theo chu kì $3, 9, 7, 1$, độ dài $4$.

Vì $2027=4\cdot506+3$ nên $3^{2027}$ đứng ở cùng vị trí với $3^3=27$.

Vậy chữ số tận cùng là $7$.

**Đáp số.** $7$.
:::

:::exercise Lần nào cũng dư 1
Tìm số nguyên dương nhỏ nhất lớn hơn $1$ mà chia cho mỗi số $2, 3, 4, 5, 6$ đều dư $1$, và chia hết cho $7$.

::hint
**Kiến thức cần dùng:** một số chia cho mỗi số $2, \ldots, 6$ đều dư $1$ thì bằng một bội chung của chúng cộng $1$.

**Các bước:**
1. Tìm $\text{BCNN}(2,3,4,5,6)$.
2. Thử $60k+1$ với $k=1, 2, 3, \ldots$ cho đến khi chia hết cho $7$.

::solution
Số cần tìm có dạng $60k+1$ với $k$ nguyên dương, vì $\text{BCNN}(2,3,4,5,6)=60$.

Vì $60=56+4$ nên $60k+1\equiv4k+1\pmod7$.

Ta cần $4k+1\equiv0\pmod7$. Thử $k=1,2,3,4,5$ được $5, 9, 13, 17, 21$, và $21$ là bội đầu tiên của $7$, ứng với $k=5$.

Vậy số cần tìm là $60\cdot5+1=301=7\cdot43$.

**Đáp số.** $301$.
:::

:::exercise Chữ số bị che
Số có bốn chữ số $\overline{52A6}$ chia hết cho $9$. Tìm chữ số $A$.

::hint
**Kiến thức cần dùng:** một số chia hết cho $9$ khi và chỉ khi tổng các chữ số của nó chia hết cho $9$.

**Các bước:**
1. Viết tổng các chữ số theo $A$.
2. Tìm chữ số $A$ từ $0$ đến $9$ làm tổng đó chia hết cho $9$.

::solution
Tổng các chữ số là $5+2+A+6=13+A$.

Vì $0\le A\le9$ nên $13\le13+A\le22$, và bội duy nhất của $9$ trong khoảng này là $18$.

Vậy $13+A=18$, suy ra $A=5$. Thử lại: $5256=9\cdot584$.

**Đáp số.** $A=5$.
:::

## Bài tập vận dụng

:::exercise Số chữ số 0 ở cuối 25!
Số $25!=1\cdot2\cdot3\cdots25$ có tận cùng bằng bao nhiêu chữ số $0$?

::hint
**Kiến thức cần dùng:** mỗi chữ số $0$ ở cuối đến từ một thừa số $10=2\cdot5$, và thừa số $2$ nhiều hơn thừa số $5$.

**Các bước:**
1. Đếm các bội của $5$ đến $25$.
2. Nhớ rằng $25=5^2$ cho thêm một thừa số $5$.

::solution
Mỗi chữ số $0$ ở cuối đến từ một tích $2\cdot5$. Thừa số $2$ có rất nhiều, nên ta đếm thừa số $5$.

Các bội của $5$ đến $25$ là $5, 10, 15, 20, 25$: có $5$ số, mỗi số có ít nhất một thừa số $5$.

Số $25=5^2$ cho thêm một thừa số $5$ nữa.

Vậy $25!$ có $5+1=6$ thừa số $5$, nên tận cùng bằng $6$ chữ số $0$.

**Đáp số.** $6$.
:::

:::exercise Hai tuyến xe buýt
Ở một bến xe, tuyến A cứ $12$ phút có một chuyến, tuyến B cứ $20$ phút có một chuyến. Lúc 7 giờ hai tuyến cùng xuất bến. Khi nào hai tuyến lại cùng xuất bến?

::hint
**Kiến thức cần dùng:** bội chung nhỏ nhất.

**Các bước:**
1. Phân tích $12$ và $20$ ra thừa số nguyên tố.
2. Lấy mỗi thừa số với số mũ lớn hơn.

::solution
Ta có $12=2^2\cdot3$ và $20=2^2\cdot5$.

Vậy $\text{BCNN}(12,20)=2^2\cdot3\cdot5=60$.

Hai tuyến lại cùng xuất bến sau $60$ phút kể từ 7 giờ.

**Đáp số.** Lúc 8 giờ.
:::

:::exercise Chia hết cho 3 hoặc 5 nhưng không chia hết cho 15
Có bao nhiêu số nguyên dương nhỏ hơn $1000$ chia hết cho $3$ hoặc cho $5$, nhưng không chia hết cho $15$?

::hint
**Kiến thức cần dùng:** đếm bội của từng số, và đừng đếm các bội của $15$ hai lần.

**Các bước:**
1. Đếm các bội của $3$, của $5$ và của $15$ nhỏ hơn $1000$.
2. Dùng "chia hết cho 3 hoặc 5" $=$ "cho 3" $+$ "cho 5" $-$ "cho 15", rồi bỏ các bội của $15$.

::solution
Nhỏ hơn $1000$ có $333$ bội của $3$, $199$ bội của $5$ và $66$ bội của $15$.

Số các số chia hết cho $3$ hoặc $5$ là $333+199-66=466$, vì các bội của $15$ đã bị đếm hai lần.

Bỏ đi $66$ bội của $15$ còn $466-66=400$.

**Đáp số.** $400$.
:::

:::exercise Tổng các lũy thừa của 2
Tìm số dư khi chia $1+2+2^2+2^3+\cdots+2^{10}$ cho $7$.

::hint
**Kiến thức cần dùng:** $2^3\equiv1\pmod7$, nên số dư của các lũy thừa của $2$ lặp lại $1, 2, 4$.

**Các bước:**
1. Nhóm các số hạng thành từng nhóm ba.
2. Cộng số dư của các số hạng còn thừa.

::solution
Số dư của $2^0, 2^1, 2^2$ khi chia cho $7$ là $1, 2, 4$, và chúng lặp lại vì $2^3\equiv1\pmod7$.

Mỗi nhóm ba số hạng có số dư $1+2+4=7\equiv0\pmod7$.

$11$ số hạng gồm $3$ nhóm đủ (từ $2^0$ đến $2^8$) và hai số hạng nữa là $2^9\equiv1$ và $2^{10}\equiv2$.

Vậy số dư là $1+2=3$. Thử lại: tổng bằng $2^{11}-1=2047=7\cdot292+3$.

**Đáp số.** $3$.
:::

:::exercise Thử thách: khi nào n bình phương cộng 1 chia hết cho 5?
Có bao nhiêu số nguyên $n$ với $1\le n\le100$ sao cho $n^2+1$ chia hết cho $5$?

::hint
**Kiến thức cần dùng:** $n^2+1$ chia cho $5$ chỉ phụ thuộc vào số dư của $n$ khi chia cho $5$.

**Các bước:**
1. Thử $n\equiv0,1,2,3,4\pmod5$.
2. Đếm số các $n$ từ $1$ đến $100$ có số dư thỏa mãn.

::solution
Với $n\equiv0,1,2,3,4\pmod5$, giá trị $n^2+1$ đồng dư với $1, 2, 5, 10, 17$, tức là với $1, 2, 0, 0, 2\pmod5$.

Vậy $n^2+1$ chia hết cho $5$ khi và chỉ khi $n\equiv2$ hoặc $n\equiv3\pmod5$.

Từ $1$ đến $100$, mỗi số dư có đúng $20$ số, nên có $20+20=40$ số $n$ như vậy.

**Đáp số.** $40$.
:::

:::quiz
::mc NB
Số $36$ có bao nhiêu ước nguyên dương?
A. $6$
B. $8$
C. $9$
D. $12$
::key C
$36=2^2\cdot3^2$, nên có $(2+1)(2+1)=9$ ước.

::mc TH
Số dư khi chia $2^{20}$ cho $5$ là
A. $1$
B. $2$
C. $3$
D. $4$
::key A
$2^4=16\equiv1\pmod5$, nên $2^{20}=\left(2^4\right)^5\equiv1$.

::mc TH
Chữ số tận cùng của $9^{2025}$ là
A. $1$
B. $3$
C. $7$
D. $9$
::key D
Chữ số tận cùng của các lũy thừa của $9$ xen kẽ $9, 1$. Số mũ lẻ cho chữ số $9$.

::mc NB
Bội chung nhỏ nhất của $12$ và $18$ là
A. $6$
B. $36$
C. $72$
D. $216$
::key B
$12=2^2\cdot3$, $18=2\cdot3^2$, nên BCNN là $2^2\cdot3^2=36$.

::tf TH VD TH VD
Cho $N=2^3\cdot3^2\cdot5$. Xét tính đúng sai của các mệnh đề sau:
a) $N$ có $24$ ước nguyên dương.
b) $N$ chia hết cho $16$.
c) $N$ là số chính phương.
d) Số nguyên dương $k$ nhỏ nhất để $kN$ là số chính phương là $10$.
::key T F F T
a) Đúng: $(3+1)(2+1)(1+1)=24$. b) Sai: $N$ chỉ có ba thừa số $2$. c) Sai: số mũ $3$ và $1$ là số lẻ. d) Đúng: cần thêm một thừa số $2$ và một thừa số $5$.

::sa TH
Tìm số dư khi chia $10^{10}$ cho $9$.
::key 1
$10\equiv1\pmod9$, nên $10^{10}\equiv1$.

::sa VD
Số $30!$ có tận cùng bằng bao nhiêu chữ số $0$?
::key 7
Từ $1$ đến $30$ có $6$ bội của $5$, và $25$ cho thêm một thừa số $5$: $6+1=7$.
:::
