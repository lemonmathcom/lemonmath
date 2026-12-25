---
title: "Đại số: hằng đẳng thức, phương trình và dãy số"
description: "Đại số trong các kì thi Olympic: hằng đẳng thức để tính nhanh, mẹo với tổng và tích, hệ phương trình, dãy số cách đều và tổng rút gọn."
minutes: 45
---

:::goals
- Dùng hằng đẳng thức để tính nhanh những phép tính trông có vẻ cồng kềnh.
- Tìm giá trị của biểu thức từ tổng và tích của hai số mà không cần tìm từng số.
- Giải bài toán có lời văn bằng phương trình hoặc hệ phương trình, và nhận ra mẹo cộng tất cả các phương trình.
- Tính số hạng và tổng của dãy số cách đều, và rút gọn những tổng "tự triệt tiêu".
:::

Hãy thử tính $2027^2-2023^2$ mà không dùng máy tính. Nếu bình phương từng số rồi trừ, bạn sẽ mất vài phút và rất dễ sai. Nhưng với một hằng đẳng thức quen thuộc, phép tính chỉ còn một dòng. Các câu đại số trong đề UKMT và AMC gần như luôn như vậy: chúng không đòi hỏi biến đổi dài dòng, mà thưởng cho người nhìn ra cấu trúc. Bài này giới thiệu những cấu trúc gặp nhiều nhất: hằng đẳng thức, tổng và tích, hệ phương trình đối xứng, và dãy số.

## Hằng đẳng thức để tính nhanh

:::theorem Ba hằng đẳng thức đáng nhớ
Với mọi số $a$, $b$:
$$(a+b)^2=a^2+2ab+b^2,\qquad (a-b)^2=a^2-2ab+b^2,\qquad a^2-b^2=(a-b)(a+b).$$
:::

Hằng đẳng thức thứ ba là "vũ khí" mạnh nhất: một hiệu hai bình phương trở thành một tích, thường của những số rất tròn.

:::example Hiệu hai bình phương
Tính $2027^2-2023^2$.

**Lời giải.** Dùng $a^2-b^2=(a-b)(a+b)$ với $a=2027$, $b=2023$.

Ta có $a-b=4$ và $a+b=4050$.

Vậy $2027^2-2023^2=4\cdot4050=16200$.
:::

Từ $(a+b)^2=a^2+2ab+b^2$ suy ra $a^2+b^2=(a+b)^2-2ab$. Như vậy, chỉ cần biết **tổng** và **tích** của hai số là tính được tổng bình phương của chúng, mà không cần biết từng số.

:::example Biết tổng và tích
Hai số $a$, $b$ có $a+b=7$ và $ab=10$. Tính $a^2+b^2$.

**Lời giải.** Ta có $a^2+b^2=(a+b)^2-2ab$.

Thay số: $a^2+b^2=7^2-2\cdot10=49-20=29$.

Kiểm tra: hai số là $2$ và $5$, và $2^2+5^2=4+25=29$.
:::

Mẹo này có một "phiên bản" rất hay gặp: nếu biết $x+\dfrac1x$, thì $x^2+\dfrac1{x^2}=\left(x+\dfrac1x\right)^2-2$, vì tích của $x$ và $\dfrac1x$ bằng $1$.

## Phương trình và hệ phương trình

Với bài toán có lời văn, hãy gọi đại lượng chưa biết bằng một chữ, viết các điều kiện thành phương trình, rồi giải. Khi các phương trình có dạng "đối xứng", một mẹo rất hiệu quả là **cộng tất cả lại**.

:::example Tổng từng cặp
Ba số có tổng từng cặp lần lượt là $12$, $15$ và $17$. Tìm ba số đó.

**Lời giải.** Gọi ba số là $x$, $y$, $z$ với $x+y=12$, $y+z=15$, $z+x=17$.

Cộng cả ba phương trình: $2(x+y+z)=44$, nên $x+y+z=22$.

Suy ra $z=22-12=10$, $x=22-15=7$, $y=22-17=5$. Kiểm tra: $7+5=12$, $5+10=15$, $10+7=17$.
:::

Một mẹo nữa: để tìm giá trị nhỏ nhất của một biểu thức bậc hai, hãy **thêm bớt để được một bình phương**. Ví dụ $x^2-6x+13=(x-3)^2+4$. Vì một bình phương luôn lớn hơn hoặc bằng $0$, biểu thức nhỏ nhất bằng $4$, khi $x=3$.

## Dãy số cách đều và tổng của chúng

Một **dãy số cách đều** (cấp số cộng) có số hạng đầu $a$ và mỗi số hạng hơn số trước đúng $d$ đơn vị.

:::theorem Số hạng và tổng của dãy cách đều
Số hạng thứ $n$ là $a+(n-1)d$. Tổng của $n$ số hạng đầu là
$$\frac{n\cdot(\text{số đầu}+\text{số cuối})}{2}.$$
:::

Công thức tổng có một câu chuyện dễ nhớ: viết dãy theo thứ tự xuôi, rồi viết ngược bên dưới. Mỗi cột có cùng tổng "số đầu $+$ số cuối", có $n$ cột, và ta đã đếm mỗi số hai lần.

:::example Tổng các số lẻ
Tính $1+3+5+\cdots+99$.

**Lời giải.** Đây là dãy cách đều với $a=1$, $d=2$. Số hạng cuối $99=1+(n-1)\cdot2$, nên $n=50$.

Tổng là $\dfrac{50\cdot(1+99)}2=2500$.

Để ý: $2500=50^2$. Tổng $n$ số lẻ đầu tiên luôn bằng $n^2$.
:::

## Tổng rút gọn

Một số tổng trông đáng sợ nhưng lại "tự triệt tiêu": mỗi số hạng được viết thành hiệu của hai phần, và phần sau của số hạng này xóa phần trước của số hạng kế tiếp.

:::example Tổng các phân số tự triệt tiêu
Tính $\dfrac1{1\cdot2}+\dfrac1{2\cdot3}+\dfrac1{3\cdot4}+\cdots+\dfrac1{99\cdot100}$.

**Lời giải.** Mỗi số hạng viết được thành $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$.

Tổng trở thành $\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\cdots+\left(\dfrac1{99}-\dfrac1{100}\right)$, và mọi số hạng ở giữa đều triệt tiêu.

Vậy tổng bằng $1-\dfrac1{100}=\dfrac{99}{100}$.
:::

:::warning Những chỗ hay nhầm
- **Viết $(a+b)^2=a^2+b^2$.** Thiếu hạng tử $2ab$ ở giữa. Thử với $a=b=1$: vế trái là $4$, vế phải chỉ là $2$.
- **Đếm sai số số hạng.** Từ $1$ đến $99$ có $50$ số lẻ, không phải $49$. Hãy dùng $n=\dfrac{\text{số cuối}-\text{số đầu}}{d}+1$.
- **Chia cho một biểu thức có thể bằng $0$.** Trước khi chia hai vế cho $x-2$, hãy xét riêng trường hợp $x=2$.
- **Tìm từng số khi không cần.** Nhiều câu chỉ hỏi $a^2+b^2$ hay $a+b+c$; tìm từng số vừa mất thời gian vừa dễ sai.
Ai cũng từng vấp những lỗi này. Hãy nhớ lại $2027^2-2023^2$: nhìn cấu trúc trước, rồi mới tính.
:::

:::tip Thử với số nhỏ
Khi gặp một tổng dài, hãy tính vài trường hợp nhỏ: $1$, $1+3$, $1+3+5$ cho $1, 4, 9$. Quy luật hiện ra ngay, và bạn có một cách để kiểm tra lại đáp số.
:::

:::terms
- identity | hằng đẳng thức
- difference of two squares | hiệu hai bình phương
- simultaneous equations | hệ phương trình
- arithmetic sequence | dãy số cách đều, cấp số cộng
- common difference | công sai
- term | số hạng
- telescoping sum | tổng rút gọn (tự triệt tiêu)
- completing the square | thêm bớt để được bình phương
:::

Đại số thi đấu thường thưởng cho người nhận ra một hằng đẳng thức hay một quy luật ẩn. Khi gặp phép tính quá cồng kềnh, bạn thử dừng lại và tìm một cách nhìn khác.

## Bài tập tương tự

:::exercise Hiệu hai bình phương
Tính $101^2-99^2$.

::hint
**Kiến thức cần dùng:** $a^2-b^2=(a-b)(a+b)$.

**Các bước:**
1. Tính $a-b$ và $a+b$.
2. Nhân hai kết quả.

::solution
Ta có $101-99=2$ và $101+99=200$.

Vậy $101^2-99^2=2\cdot200=400$.

**Đáp số.** $400$.
:::

:::exercise Từ x trừ một phần x
Biết $x-\dfrac1x=3$. Tính $x^2+\dfrac1{x^2}$.

::hint
**Kiến thức cần dùng:** $\left(x-\dfrac1x\right)^2=x^2-2+\dfrac1{x^2}$.

**Các bước:**
1. Bình phương hai vế.
2. Chuyển $-2$ sang vế phải.

::solution
Bình phương hai vế: $x^2-2+\dfrac1{x^2}=9$.

Vậy $x^2+\dfrac1{x^2}=9+2=11$.

**Đáp số.** $11$.
:::

:::exercise Biết tổng và hiệu
Hai số $a$, $b$ có $a+b=5$ và $a-b=1$. Tính $a^2-b^2$.

::hint
**Kiến thức cần dùng:** hiệu hai bình phương.

**Các bước:**
1. Viết $a^2-b^2$ thành một tích.
2. Thay số.

::solution
Ta có $a^2-b^2=(a+b)(a-b)=5\cdot1=5$.

Kiểm tra: $a=3$, $b=2$ và $9-4=5$.

**Đáp số.** $5$.
:::

:::exercise Tổng các số chẵn
Tính $2+4+6+\cdots+100$.

::hint
**Kiến thức cần dùng:** tổng của dãy cách đều.

**Các bước:**
1. Đếm số số hạng.
2. Dùng công thức số đầu cộng số cuối.

::solution
Dãy có $\dfrac{100-2}2+1=50$ số hạng.

Tổng là $\dfrac{50\cdot(2+100)}2=2550$.

**Đáp số.** $2550$.
:::

:::exercise Số hạng thứ 50
Dãy $7, 11, 15, 19, \ldots$ tăng đều. Tìm số hạng thứ $50$.

::hint
**Kiến thức cần dùng:** số hạng thứ $n$ là $a+(n-1)d$.

**Các bước:**
1. Tìm $a$ và $d$.
2. Thay $n=50$.

::solution
Ta có $a=7$ và $d=4$.

Số hạng thứ $50$ là $7+49\cdot4=7+196=203$.

**Đáp số.** $203$.
:::

## Bài tập vận dụng

:::exercise Tổng rút gọn với số lẻ
Tính $\dfrac1{1\cdot3}+\dfrac1{3\cdot5}+\dfrac1{5\cdot7}+\cdots+\dfrac1{19\cdot21}$.

::hint
**Kiến thức cần dùng:** $\dfrac1{k(k+2)}=\dfrac12\left(\dfrac1k-\dfrac1{k+2}\right)$.

**Các bước:**
1. Viết mỗi số hạng thành hiệu.
2. Để các số hạng ở giữa triệt tiêu.

::solution
Mỗi số hạng là $\dfrac1{k(k+2)}=\dfrac12\left(\dfrac1k-\dfrac1{k+2}\right)$.

Tổng bằng $\dfrac12\left(1-\dfrac13+\dfrac13-\dfrac15+\cdots+\dfrac1{19}-\dfrac1{21}\right)=\dfrac12\left(1-\dfrac1{21}\right)$.

Vậy tổng là $\dfrac12\cdot\dfrac{20}{21}=\dfrac{10}{21}$.

**Đáp số.** $\dfrac{10}{21}$.
:::

:::exercise Giá trị nhỏ nhất
Tìm giá trị nhỏ nhất của $x^2+4x+9$.

::hint
**Kiến thức cần dùng:** thêm bớt để được một bình phương.

**Các bước:**
1. Viết $x^2+4x=(x+2)^2-4$.
2. Dùng $(x+2)^2\ge0$.

::solution
Ta có $x^2+4x+9=(x+2)^2-4+9=(x+2)^2+5$.

Vì $(x+2)^2\ge0$, biểu thức luôn lớn hơn hoặc bằng $5$, và bằng $5$ khi $x=-2$.

**Đáp số.** $5$.
:::

:::exercise Chia tiền theo tỉ lệ
An và Bình chia một số tiền theo tỉ lệ $3:5$. Bình nhận nhiều hơn An $60$ nghìn đồng. Số tiền ban đầu là bao nhiêu?

::hint
**Kiến thức cần dùng:** chia theo tỉ lệ là chia thành các phần bằng nhau.

**Các bước:**
1. An nhận $3$ phần, Bình nhận $5$ phần. Phần chênh lệch là bao nhiêu phần?
2. Tìm giá trị một phần, rồi tổng số phần.

::solution
Bình nhận nhiều hơn An $5-3=2$ phần, và $2$ phần là $60$ nghìn đồng, nên mỗi phần là $30$ nghìn đồng.

Tổng cộng có $3+5=8$ phần, nên số tiền là $8\cdot30=240$ nghìn đồng.

**Đáp số.** $240$ nghìn đồng.
:::

:::exercise Biết tổng và tích, tìm hai số
Tìm hai số có tổng bằng $20$ và tích bằng $96$.

::hint
**Kiến thức cần dùng:** hai số có tổng $S$ và tích $P$ là hai nghiệm của $t^2-St+P=0$.

**Các bước:**
1. Viết phương trình $t^2-20t+96=0$.
2. Phân tích thành tích, hoặc thử các cặp ước của $96$.

::solution
Hai số cần tìm là nghiệm của $t^2-20t+96=0$.

Ta có $t^2-20t+96=(t-8)(t-12)$, nên hai số là $8$ và $12$.

Kiểm tra: $8+12=20$ và $8\cdot12=96$.

**Đáp số.** $8$ và $12$.
:::

:::exercise Thử thách: mười số nguyên liên tiếp
Tổng của $10$ số nguyên liên tiếp là $1005$. Số lớn nhất trong đó là bao nhiêu?

::hint
**Kiến thức cần dùng:** gọi số nhỏ nhất là $n$, rồi viết tổng theo $n$.

**Các bước:**
1. Tổng là $n+(n+1)+\cdots+(n+9)$.
2. Giải phương trình để tìm $n$.

::solution
Tổng là $10n+(0+1+\cdots+9)=10n+45$.

Từ $10n+45=1005$ ta được $10n=960$, nên $n=96$.

Số lớn nhất là $96+9=105$. Kiểm tra: trung bình của mười số là $\dfrac{96+105}2=100{,}5$, và $10\cdot100{,}5=1005$.

**Đáp số.** $105$.
:::

:::quiz
::mc NB
Khai triển $(x+3)^2$ được
A. $x^2+9$
B. $x^2+3x+9$
C. $x^2+6x+9$
D. $x^2+6x+3$
::key C
$(x+3)^2=x^2+2\cdot3x+9=x^2+6x+9$.

::mc TH
Giá trị của $53^2-47^2$ là
A. $36$
B. $600$
C. $6$
D. $3600$
::key B
$(53-47)(53+47)=6\cdot100=600$.

::mc TH
Biết $a+b=6$ và $ab=5$. Giá trị của $a^2+b^2$ là
A. $26$
B. $36$
C. $31$
D. $46$
::key A
$a^2+b^2=(a+b)^2-2ab=36-10=26$.

::mc NB
Tổng $1+2+3+\cdots+50$ bằng
A. $1250$
B. $2550$
C. $1300$
D. $1275$
::key D
$\dfrac{50\cdot51}2=1275$.

::tf NB TH TH VD
Cho dãy số cách đều $3, 7, 11, 15, \ldots$ Xét tính đúng sai của các mệnh đề sau:
a) Hai số hạng liên tiếp hơn kém nhau $4$ đơn vị.
b) Số hạng thứ $20$ là $79$.
c) Số $100$ là một số hạng của dãy.
d) Tổng $10$ số hạng đầu tiên là $210$.
::key T T F T
a) Đúng: $d=4$. b) Đúng: $3+19\cdot4=79$. c) Sai: $100-3=97$ không chia hết cho $4$. d) Đúng: số hạng thứ $10$ là $39$, và $\dfrac{10\cdot(3+39)}2=210$.

::sa TH
Biết $x+\dfrac1x=3$. Tính $x^2+\dfrac1{x^2}$.
::key 7
$\left(x+\dfrac1x\right)^2-2=9-2=7$.

::sa VD
Tìm giá trị nhỏ nhất của $x^2-10x+30$.
::key 5
$x^2-10x+30=(x-5)^2+5\ge5$, bằng $5$ khi $x=5$.
:::
