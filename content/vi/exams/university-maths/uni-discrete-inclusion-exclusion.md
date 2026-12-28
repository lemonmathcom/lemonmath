---
title: Nguyên lí bù trừ, nhị thức Newton và các đẳng thức tổ hợp
description: Nguyên lí bù trừ cho hai, ba và n tập, bài toán xếp sai chỗ, đếm toàn ánh, chia kẹo có chặn trên, nhị thức Newton và chứng minh đẳng thức bằng lập luận đếm.
minutes: 55
---

:::goals
- Áp dụng nguyên lí bù trừ cho hai, ba và nhiều tập.
- Đếm hoán vị không có điểm cố định (xếp sai chỗ) và số toàn ánh.
- Đếm nghiệm nguyên có chặn trên bằng chia kẹo kết hợp bù trừ.
- Dùng nhị thức Newton và chứng minh đẳng thức tổ hợp bằng cách đếm một tập theo hai cách.
:::

Ở bài trước, quy tắc cộng chỉ dùng được khi các trường hợp không trùng nhau. Nhưng trong thực tế, các điều kiện hay chồng lên nhau: một số có thể vừa chia hết cho $2$ vừa chia hết cho $3$, một bạn có thể vừa thích Toán vừa thích Lí. Nếu cộng thẳng, những phần tử chung bị đếm hai lần. **Nguyên lí bù trừ** sửa lỗi đó một cách có hệ thống: cộng vào, trừ ra, rồi lại cộng vào.

Nửa sau của bài nói về nhị thức Newton và các đẳng thức tổ hợp. Ở đây bạn sẽ gặp một kiểu chứng minh rất đặc trưng của Toán rời rạc: thay vì biến đổi đại số dài dòng, ta đếm cùng một tập hợp theo hai cách khác nhau, và hai kết quả phải bằng nhau.

:::note Bài này trong đề cương
Ứng với phần nguyên lí bù trừ và hệ số nhị thức trong chương bài toán đếm của Toán rời rạc ở Đại học Bách khoa Hà Nội; theo chuẩn ACM CS2023, thuộc phần Toán rời rạc.
:::

## Nguyên lí bù trừ

:::theorem Nguyên lí bù trừ
Với hai và ba tập hữu hạn:
$$\lvert A\cup B\rvert=\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert,$$
$$\lvert A\cup B\cup C\rvert=\lvert A\rvert+\lvert B\rvert+\lvert C\rvert-\lvert A\cap B\rvert-\lvert A\cap C\rvert-\lvert B\cap C\rvert+\lvert A\cap B\cap C\rvert.$$
Tổng quát, $\lvert A_1\cup\dots\cup A_n\rvert$ bằng tổng các $\lvert A_i\rvert$, trừ tổng các giao từng đôi, cộng tổng các giao từng ba, và cứ thế đổi dấu luân phiên.
:::

Vì sao lại đúng? Một phần tử thuộc đúng $m\geq1$ tập được đếm $\binom m1-\binom m2+\binom m3-\dots=1$ lần, nhờ đẳng thức $\sum_k(-1)^k\binom mk=0$ mà bạn sẽ gặp ở cuối bài.

:::example Chia hết cho $2$, $3$ hoặc $5$
Trong các số $1,2,\dots,1000$, có bao nhiêu số chia hết cho ít nhất một trong các số $2$, $3$, $5$?

**Lời giải.** Gọi $A,B,C$ là tập các số chia hết cho $2$, $3$, $5$. Số các bội của $d$ trong $\{1,\dots,1000\}$ là $\left\lfloor\frac{1000}d\right\rfloor$:
$$\lvert A\cup B\cup C\rvert=500+333+200-166-100-66+33=734.$$
Ở đây $\lvert A\cap B\rvert$ là số bội của $6$, $\lvert A\cap C\rvert$ là số bội của $10$, $\lvert B\cap C\rvert$ là số bội của $15$, và $\lvert A\cap B\cap C\rvert$ là số bội của $30$.
:::

## Xếp sai chỗ và đếm toàn ánh

:::theorem Số cách xếp sai chỗ
Số hoán vị của $n$ phần tử mà không phần tử nào ở đúng vị trí ban đầu là
$$D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\frac1{3!}+\dots+\frac{(-1)^n}{n!}\right).$$
Một vài giá trị: $D_1=0$, $D_2=1$, $D_3=2$, $D_4=9$, $D_5=44$.
:::

Công thức này đến từ bù trừ: gọi $A_i$ là tập các hoán vị giữ nguyên phần tử $i$; giao của $k$ tập như vậy có $(n-k)!$ phần tử. Tỉ số $\frac{D_n}{n!}$ tiến về $\frac1e\approx0{,}368$ rất nhanh: dù có $5$ hay $500$ lá thư, xác suất bỏ nhầm hết vào phong bì gần như không đổi.

:::example Số toàn ánh
Có bao nhiêu cách phân $5$ công việc khác nhau cho $3$ nhân viên sao cho ai cũng có việc?

**Lời giải.** Mỗi cách phân là một ánh xạ từ tập $5$ việc vào tập $3$ người; ta cần đếm các **toàn ánh**. Tất cả ánh xạ: $3^5$. Gọi $A_i$ là tập các ánh xạ mà người $i$ không có việc: $\lvert A_i\rvert=2^5$, $\lvert A_i\cap A_j\rvert=1^5$, $\lvert A_1\cap A_2\cap A_3\rvert=0$. Vậy số toàn ánh là
$$3^5-3\cdot2^5+3\cdot1^5=243-96+3=150.$$
:::

## Chia kẹo có chặn trên

:::example Nghiệm nguyên có chặn trên
Phương trình $x_1+x_2+x_3=10$ có bao nhiêu nghiệm nguyên với $0\leq x_i\leq4$?

**Lời giải.** Không có chặn trên: $\binom{12}2=66$ nghiệm. Gọi $A_i$ là tập nghiệm có $x_i\geq5$; đặt $x_i=5+y$, phương trình còn tổng $5$, nên $\lvert A_i\rvert=\binom72=21$. Nghiệm có $x_i\geq5$ và $x_j\geq5$ thì tổng còn lại $0$: $\lvert A_i\cap A_j\rvert=1$. Không thể có cả ba $x_i\geq5$. Vậy
$$66-3\cdot21+3\cdot1=6.$$
Kiểm tra bằng cách liệt kê: các bộ là hoán vị của $(4;4;2)$ và $(4;3;3)$, mỗi loại $3$ bộ.
:::

## Nhị thức Newton

:::theorem Nhị thức Newton
$$(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k.$$
Hệ số $\binom nk$ là số cách chọn $k$ trong $n$ thừa số $(a+b)$ để lấy $b$.
:::

:::theorem Các đẳng thức tổ hợp cơ bản
1. $\binom nk=\binom n{n-k}$ (đối xứng).
2. $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$ (Pascal).
3. $\sum_{k=0}^n\binom nk=2^n$ và $\sum_{k=0}^n(-1)^k\binom nk=0$ với $n\geq1$.
4. $\sum_{k=0}^r\binom mk\binom n{r-k}=\binom{m+n}r$ (Vandermonde).
:::

:::example Hệ số trong khai triển
Tìm hệ số của $x^5$ trong khai triển $(2x-1)^8$.

**Lời giải.** Số hạng tổng quát $\binom8k(2x)^{8-k}(-1)^k$. Cần $8-k=5$, tức $k=3$. Hệ số là
$$\binom83\cdot2^5\cdot(-1)^3=56\cdot32\cdot(-1)=-1792.$$
:::

**Chứng minh bằng đếm hai cách.** Để chứng minh đẳng thức Pascal, đếm số tập con $k$ phần tử của $\{1,\dots,n\}$. Cách một: $\binom nk$. Cách hai: chia theo tập con có chứa phần tử $n$ hay không. Nếu có, cần chọn thêm $k-1$ phần tử từ $n-1$ phần tử còn lại: $\binom{n-1}{k-1}$; nếu không, chọn cả $k$ phần tử từ $n-1$: $\binom{n-1}k$. Hai cách đếm cùng một tập, nên hai kết quả bằng nhau.

## Các dạng bài thường gặp trong đề thi

Bù trừ và nhị thức là hai chủ đề có mặt thường xuyên trong đề Toán rời rạc, thường kèm một câu chứng minh đẳng thức tổ hợp. Câu chứng minh đó cho điểm trọn vẹn nếu bạn mô tả rõ tập hợp đang đếm.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Đếm số chia hết | "chia hết cho ít nhất một", "không chia hết cho" | bù trừ với $\lfloor N/d\rfloor$ |
| Xếp sai chỗ | "không ai đúng chỗ", thư và phong bì | $D_n=n!\sum(-1)^k/k!$ |
| Toàn ánh | "ai cũng có", "không hộp nào rỗng" | $\sum_k(-1)^k\binom mk(m-k)^n$ |
| Nghiệm có chặn trên | $x_i\leq c$ | chia kẹo rồi trừ các nghiệm vượt chặn |
| Hệ số khai triển | "hệ số của $x^k$" | số hạng tổng quát, giải phương trình số mũ |
| Chứng minh đẳng thức | tổng các $\binom nk$ | thay số vào nhị thức, đạo hàm, hoặc đếm hai cách |

:::example Số không chia hết cho $2$, $3$, $5$ (đề thi)
Trong các số $1,2,\dots,1000$, có bao nhiêu số nguyên tố cùng nhau với $30$?

**Lời giải.** Một số nguyên tố cùng nhau với $30=2\cdot3\cdot5$ khi và chỉ khi nó không chia hết cho $2$, $3$, $5$. Theo ví dụ ở trên, có $734$ số chia hết cho ít nhất một trong ba số đó, nên đáp số là $1000-734=266$.
:::

:::example Thư và phong bì (đề thi)
Một người viết $5$ lá thư cho $5$ người và bỏ ngẫu nhiên vào $5$ phong bì đã ghi địa chỉ. Tính xác suất không lá thư nào đến đúng người nhận.

**Lời giải.** Số cách bỏ thư là $5!=120$; số cách không lá nào đúng là $D_5=44$. Xác suất là $\frac{44}{120}=\frac{11}{30}\approx0{,}367$, rất gần $\frac1e$.
:::

## Thuật ngữ

:::terms
- nguyên lí bù trừ | inclusion–exclusion principle
- hoán vị xếp sai chỗ | derangement
- toàn ánh | surjection, onto function
- nhị thức Newton | binomial theorem
- hệ số nhị thức | binomial coefficient
- tam giác Pascal | Pascal's triangle
- đẳng thức Vandermonde | Vandermonde's identity
- chứng minh bằng đếm hai cách | double counting, combinatorial proof
:::

## Tóm tắt

- $\lvert A\cup B\cup C\rvert$: cộng ba tập, trừ ba giao đôi, cộng giao ba.
- Xếp sai chỗ: $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$, $\frac{D_n}{n!}\to\frac1e$.
- Số toàn ánh từ tập $n$ phần tử lên tập $m$ phần tử: $\sum_{k=0}^m(-1)^k\binom mk(m-k)^n$.
- $(a+b)^n=\sum\binom nka^{n-k}b^k$; $\sum\binom nk=2^n$.
- Đếm hai cách: mô tả một tập, đếm theo hai cách, cho hai kết quả bằng nhau.

## Luyện tập

Với bài bù trừ, bạn hãy vẽ sơ đồ Ven và ghi số phần tử vào từng miền, bắt đầu từ miền giao của tất cả các tập. Cách này giúp bạn tránh được hầu hết lỗi dấu.

:::exercise
Lớp có $40$ bạn: $25$ bạn thích Toán, $18$ bạn thích Lí, $10$ bạn thích cả hai. Có bao nhiêu bạn không thích môn nào trong hai môn đó?

::hint
**Kiến thức:** bù trừ cho hai tập.

**Gợi ý các bước:**
1. Số bạn thích ít nhất một môn: $25+18-10$.
2. Lấy $40$ trừ đi.

::solution
$25+18-10=33$ bạn thích ít nhất một môn, nên $40-33=7$ bạn không thích môn nào.

**Đáp số.** $7$.
:::

:::exercise
Trong các số $1,2,\dots,100$, có bao nhiêu số chia hết cho $3$ hoặc $7$?

::hint
**Kiến thức:** $\lfloor100/3\rfloor$, $\lfloor100/7\rfloor$, $\lfloor100/21\rfloor$.

**Gợi ý các bước:**
1. $33$ bội của $3$, $14$ bội của $7$.
2. $4$ bội của $21$.

::solution
$33+14-4=43$.

**Đáp số.** $43$.
:::

:::exercise
Tìm hệ số của $x^3$ trong khai triển $(1+2x)^6$.

::hint
**Kiến thức:** số hạng $\binom6k(2x)^k$.

**Gợi ý các bước:**
1. $k=3$.
2. $\binom63\cdot2^3$.

::solution
$20\cdot8=160$.

**Đáp số.** $160$.
:::

:::exercise
Tính $\displaystyle\sum_{k=0}^{10}\binom{10}k2^k$.

::hint
**Kiến thức:** nhị thức Newton với $a=1$, $b=2$.

**Gợi ý các bước:**
1. Tổng bằng $(1+2)^{10}$.
2. Tính $3^{10}$.

::solution
$3^{10}=59\,049$.

**Đáp số.** $59\,049$.
:::

:::exercise
$4$ người gửi mũ ở phòng giữ đồ rồi nhận lại ngẫu nhiên. Có bao nhiêu cách để không ai nhận đúng mũ của mình?

::hint
**Kiến thức:** $D_4$.

**Gợi ý các bước:**
1. $D_4=4!\left(1-1+\frac12-\frac16+\frac1{24}\right)$.
2. Rút gọn.

::solution
$D_4=24\left(\frac12-\frac16+\frac1{24}\right)=12-4+1=9$.

**Đáp số.** $9$.
:::

:::exercise
Có bao nhiêu toàn ánh từ tập $4$ phần tử lên tập $2$ phần tử?

::hint
**Kiến thức:** trừ đi các ánh xạ không toàn ánh.

**Gợi ý các bước:**
1. Tất cả ánh xạ: $2^4$.
2. Ánh xạ hằng (không toàn ánh): $2$.

::solution
$2^4-2=14$.

**Đáp số.** $14$.
:::

:::exercise
Có bao nhiêu nghiệm nguyên của $x_1+x_2+x_3=10$ với $0\leq x_i\leq4$? Hãy giải lại bằng bù trừ mà không nhìn ví dụ.

::hint
**Kiến thức:** chia kẹo kết hợp bù trừ.

**Gợi ý các bước:**
1. Không chặn: $\binom{12}2$.
2. Trừ $3\binom72$, cộng lại $3$.

::solution
$66-63+3=6$.

**Đáp số.** $6$.
:::

:::exercise
Chứng minh $\displaystyle\sum_{k=0}^nk\binom nk=n2^{n-1}$.

::hint
**Kiến thức:** đẳng thức $k\binom nk=n\binom{n-1}{k-1}$, hoặc đạo hàm nhị thức.

**Gợi ý các bước:**
1. Đạo hàm $(1+x)^n=\sum\binom nkx^k$.
2. Thay $x=1$.

::solution
Đạo hàm hai vế: $n(1+x)^{n-1}=\sum_kk\binom nkx^{k-1}$. Thay $x=1$ được $n2^{n-1}=\sum_kk\binom nk$.

Cách đếm hai cách: đếm số cặp (nhóm, trưởng nhóm) từ $n$ người. Chọn nhóm $k$ người rồi chọn trưởng nhóm: $\sum k\binom nk$. Chọn trưởng nhóm trước ($n$ cách), mỗi người còn lại vào nhóm hay không ($2^{n-1}$ cách): $n2^{n-1}$.

**Đáp số.** Đã chứng minh.
:::

:::exercise Vận dụng
Có bao nhiêu xâu nhị phân độ dài $8$ bắt đầu bằng $1$ hoặc kết thúc bằng $00$?

::hint
**Kiến thức:** bù trừ cho hai tập.

**Gợi ý các bước:**
1. Bắt đầu bằng $1$: $2^7$; kết thúc bằng $00$: $2^6$.
2. Cả hai: $2^5$.

::solution
$128+64-32=160$.

**Đáp số.** $160$.
:::

:::exercise Thử thách
Chứng minh đẳng thức Vandermonde $\sum_{k=0}^r\binom mk\binom n{r-k}=\binom{m+n}r$ bằng đếm hai cách, rồi suy ra $\sum_{k=0}^n\binom nk^2=\binom{2n}n$.

::hint
**Kiến thức:** chọn một nhóm từ hai lớp học.

**Gợi ý các bước:**
1. Lớp A có $m$ bạn, lớp B có $n$ bạn; chọn $r$ bạn.
2. Cho $m=n=r$ và dùng $\binom n{n-k}=\binom nk$.

::solution
Đếm số cách chọn $r$ bạn từ $m+n$ bạn: $\binom{m+n}r$. Mặt khác, chia theo số bạn $k$ lấy từ lớp A: $\binom mk$ cách, còn $r-k$ bạn từ lớp B: $\binom n{r-k}$ cách. Cộng theo $k$ được vế trái.

Cho $m=n=r$: $\sum_k\binom nk\binom n{n-k}=\binom{2n}n$, và vì $\binom n{n-k}=\binom nk$ nên $\sum_k\binom nk^2=\binom{2n}n$.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với hai tập hữu hạn $A$, $B$, ta có $\lvert A\cup B\rvert$ bằng
A. $\lvert A\rvert+\lvert B\rvert$.
B. $\lvert A\rvert+\lvert B\rvert-\lvert A\cap B\rvert$.
C. $\lvert A\rvert\cdot\lvert B\rvert$.
D. $\lvert A\rvert+\lvert B\rvert+\lvert A\cap B\rvert$.
::key B
Phần chung bị đếm hai lần nên trừ đi một lần.

::mc TH
Hệ số của $x^2$ trong khai triển $(1+x)^5$ là
A. $10$.
B. $5$.
C. $20$.
D. $25$.
::key A
$\binom52=10$.

::mc TH
Số hoán vị của $3$ phần tử không có phần tử nào ở đúng vị trí là
A. $0$.
B. $1$.
C. $3$.
D. $2$.
::key D
Với $1,2,3$: chỉ có $231$ và $312$.

::mc VD
Trong các số $1,2,\dots,60$, có bao nhiêu số chia hết cho $2$ hoặc $3$?
A. $50$.
B. $30$.
C. $40$.
D. $10$.
::key C
$30+20-10=40$.

::tf NB TH TH VD
Với $n\geq1$, xét tính đúng sai của các mệnh đề sau:
a) $\sum_{k=0}^n\binom nk=2^n$.
b) $\binom n0-\binom n1+\binom n2-\dots+(-1)^n\binom nn=0$.
c) $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$ với $1\leq k\leq n-1$.
d) Khai triển $(a+b)^n$ có đúng $n$ số hạng.
::key Đ Đ Đ S
a), b), c) Đúng. d) Sai: có $n+1$ số hạng, ứng với $k=0,1,\dots,n$.

::sa TH
Cho $\lvert A\rvert=10$, $\lvert B\rvert=8$, $\lvert C\rvert=6$, $\lvert A\cap B\rvert=3$, $\lvert A\cap C\rvert=2$, $\lvert B\cap C\rvert=1$, $\lvert A\cap B\cap C\rvert=1$. Tính $\lvert A\cup B\cup C\rvert$.
::key 19
$10+8+6-3-2-1+1=19$.

::sa VD
Có bao nhiêu cách bỏ $5$ lá thư vào $5$ phong bì đã ghi địa chỉ sao cho không lá nào đúng phong bì?
::key 44
$D_5=44$.
:::
