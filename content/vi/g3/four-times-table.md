---
title: Bảng nhân 4, bảng chia 4
description: Em học bảng nhân 4 bằng cách gấp đôi bảng nhân 2 và cộng thêm 4, rồi dùng bảng nhân 4 để chia cho 4 và giải bài toán.
minutes: 15
---

:::goals
- Thuộc và lập được bảng nhân 4.
- Dùng bảng nhân 4 để chia cho 4.
- Giải bài toán có lời văn bằng một phép nhân hoặc một phép chia.
:::

Trong chuồng có $5$ con chó, mỗi con có $4$ chân. Em sẽ tính thế nào để biết cả $5$ con có bao nhiêu chân?

Đếm từng chân một dễ bị sót, nhất là khi đàn chó cứ chạy quanh. Em thử đếm theo từng con nhé. Bảng nhân $4$ sẽ giúp em tính nhanh hơn.

## Cùng khám phá

Mỗi con chó có $4$ chân, vậy ta đếm theo từng nhóm $4$ chân. Cứ thêm một con chó thì tổng số chân thay đổi thế nào?

- $1$ con: $4$ chân.
- $2$ con: $4+4=8$ chân.
- $3$ con: $8+4=12$ chân.
- $4$ con: $12+4=16$ chân.
- $5$ con: $16+4=20$ chân.

Cả $5$ con chó có $20$ chân, tức là $4\times5=20$. Thêm một con chó, số chân tăng thêm $4$. Em thử đọc các số ở từng điểm trên tia số xem có đúng như vậy không nhé.

:::graph Trên tia số: mỗi bước nhảy 4 đơn vị
alt: Tia số từ 0 đến 24 đánh dấu các điểm 0, 4, 8, 12, 16, 20 và 24, mỗi điểm cách điểm trước 4 đơn vị
x: -1..25
y: -1..1
segment: (0, 0) (24, 0)
point: (0, 0) "0" below
point: (4, 0) "4" above
point: (8, 0) "8" below
point: (12, 0) "12" above
point: (16, 0) "16" below
point: (20, 0) "20" above
point: (24, 0) "24" below
:::

Nếu đã thuộc bảng nhân $2$, em thử cách này nhé. Vì $4$ gấp đôi $2$ nên $4\times5$ cũng gấp đôi kết quả của $2\times5=10$. Em chỉ cần tính $10+10=20$.

:::theorem Bảng nhân 4
Muốn tính $4\times n$, em lấy $4\times(n-1)$ rồi cộng thêm $4$. Em cũng có thể lấy $2\times n$ rồi gấp đôi.

| $4\times1$ | $4\times2$ | $4\times3$ | $4\times4$ | $4\times5$ |
|---|---|---|---|---|
| $4$ | $8$ | $12$ | $16$ | $20$ |

| $4\times6$ | $4\times7$ | $4\times8$ | $4\times9$ | $4\times10$ |
|---|---|---|---|---|
| $24$ | $28$ | $32$ | $36$ | $40$ |
:::

Từ bảng nhân $4$, em cũng tìm được kết quả các phép chia cho $4$. Chẳng hạn, vì $4\times5=20$ nên $20:4=5$. Với đàn chó lúc nãy, em đếm $20$ chân theo từng nhóm $4$ chân thì được $5$ nhóm, mỗi nhóm ứng với một con chó.

## Ví dụ

Em thử lấy tích ở dòng ngay trên rồi cộng thêm $4$ nhé.

:::example Tính $4\times7$
**Lời giải.** Em biết $4\times6=24$. Thêm một nhóm $4$ nữa:
$$4\times7=4\times6+4=24+4=28.$$
Vậy $4\times7=28$.
:::

Nếu giữ nguyên thừa số thứ nhất và gấp đôi thừa số thứ hai thì tích thay đổi thế nào?

:::example Tính $4\times8$ bằng cách gấp đôi
**Lời giải.** Ta có $4\times4=16$. Mà $8$ gấp đôi $4$ nên $4\times8$ gấp đôi $4\times4$:
$$4\times8=16+16=32.$$
Vậy $4\times8=32$.
:::

Em tìm trong bảng nhân $4$ một tích bằng số bị chia. Số nào nhân với $4$ để được tích đó?

:::example Tính $36:4$
**Lời giải.** Em tìm số nào nhân $4$ bằng $36$. Trong bảng nhân $4$ ta có $4\times9=36$, nên
$$36:4=9.$$
**Thử lại.** $4\times9=36$. Đúng.

Vậy $36:4=9$.
:::

Trước khi nhân, em hãy xem mỗi nhóm có bao nhiêu vật và có tất cả bao nhiêu nhóm như thế.

:::example Chỗ ngồi
Mỗi bàn có $4$ bạn ngồi. Hỏi $6$ bàn như vậy có bao nhiêu bạn ngồi?

**Lời giải.** Mỗi bàn là một nhóm $4$ bạn, $6$ bàn là $6$ nhóm, nên em làm phép nhân. Số bạn ngồi là:
$$4\times6=24\ \text{(bạn)}.$$
Vậy $6$ bàn có $24$ bạn ngồi.
:::

Ta đã biết tổng số quả và số quả trên mỗi đĩa. Muốn tìm số đĩa, em chia số nào cho số nào?

:::example Xếp cam vào đĩa
Có $28$ quả cam, xếp vào các đĩa, mỗi đĩa $4$ quả. Hỏi xếp được bao nhiêu đĩa?

**Lời giải.** Em chia $28$ quả thành các nhóm $4$ quả, nên em làm phép chia. Số đĩa là:
$$28:4=7\ \text{(đĩa)}.$$
**Thử lại.** $4\times7=28$. Đúng.

Vậy xếp được $7$ đĩa.
:::

:::warning Những lỗi em hay gặp
- **Lấy sai hàng liền kề.** **Dòng sai** $4\times7=24$. **Vì sao?** $24$ là $4\times6$, em quên thêm một nhóm $4$. **Sửa lại** $4\times7=24+4=28$.
- **Cộng thay cho nhân.** **Dòng sai** $4\times6=10$. **Vì sao?** $4+6$ là phép cộng, còn $4\times6$ là $6$ nhóm, mỗi nhóm $4$. **Sửa lại** $4\times6=24$.
- **Chia nhầm với tích gần đúng.** **Dòng sai** $36:4=8$. **Vì sao?** $4\times8=32$, không phải $36$. **Sửa lại** $4\times9=36$ nên $36:4=9$. Em thử lại bằng phép nhân là biết ngay mình đúng hay sai.
- **Quên đơn vị.** Sai: "Đáp số: $24$". Đúng: "Đáp số: $24$ bạn". Có đơn vị thì người đọc mới biết em đang đếm gì.
:::

## Thuật ngữ

:::terms
- bảng nhân 4 | 4 times table
- bảng chia 4 | division facts for 4
- thừa số | factor
- tích | product
- số bị chia | dividend
- số chia | divisor
- thương | quotient
- gấp đôi | double
:::

## Tóm tắt

- Bảng nhân $4$: $4,\ 8,\ 12,\ 16,\ 20,\ 24,\ 28,\ 32,\ 36,\ 40$.
- Mỗi lần thêm một nhóm, tích tăng thêm $4$: $4\times n=4\times(n-1)+4$.
- $4$ gấp đôi $2$, nên $4\times n$ gấp đôi $2\times n$.
- Từ $4\times a=b$ ta có $b:4=a$ và $b:a=4$.
- Ghi đơn vị trong đáp số; thử lại phép chia bằng phép nhân.

Em đã tìm được số chân của cả đàn chó bằng cách đếm theo từng nhóm. Nếu quên một tích trong bảng, em thử nhớ lại xem mỗi lần thêm một con chó thì số chân tăng thêm bao nhiêu nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Nếu đã biết hai lần bốn, em thêm bao nhiêu để được ba lần bốn?

:::exercise
Tính:

a) $4\times3$.

b) $4\times5$.

c) $4\times9$.

::hint
**Kiến thức:** bảng nhân $4$: mỗi lần thêm một nhóm, tích tăng thêm $4$.

**Gợi ý các bước:**
1. Đếm cách $4$: $4,\ 8,\ 12,\ \dots$
2. Em đếm đến khi đủ số nhóm mà phép nhân yêu cầu.

::solution
Bài giải

Em dùng bảng nhân $4$ để tính.

a) $4\times3$ là $3$ lần số $4$: $4+4+4=12$. Vậy $4\times3=12$.

b) $4\times5$ là $5$ lần số $4$: $4\times5=20$.

c) $4\times9$ là $9$ lần số $4$: $4\times9=36$.

Vậy $4\times3=12$; $4\times5=20$; $4\times9=36$.

**Đáp số.** a) $12$; b) $20$; c) $36$.
:::

:::exercise
Tính:

a) $4\times7$.

b) $4\times10$.

c) $4\times4$.

::hint
**Kiến thức:** $4\times n=4\times(n-1)+4$.

**Gợi ý các bước:**
1. Em tìm tích ở dòng ngay phía trên trong bảng nhân.
2. Cộng thêm $4$.

::solution
Bài giải

Khi số lần tăng thêm $1$ thì tích trong bảng nhân $4$ tăng thêm $4$. Em dùng tích đứng ngay trước để tính.

a) Ta có $4\times6=24$ nên $4\times7=24+4=28$.

b) Ta có $4\times9=36$ nên $4\times10=36+4=40$.

c) Ta có $4\times3=12$ nên $4\times4=12+4=16$.

Vậy $4\times7=28$; $4\times10=40$; $4\times4=16$.

**Đáp số.** a) $28$; b) $40$; c) $16$.
:::

:::exercise
Em hãy nhớ lại bảng nhân $3$. Tính rồi so sánh:

a) $3\times4$.

b) $4\times3$.

c) $3\times8$ và $4\times6$.

::hint
**Kiến thức:** đổi chỗ hai thừa số thì tích không đổi.

**Gợi ý các bước:**
1. Tính từng tích bằng bảng nhân $3$ hoặc $4$.
2. Khi đổi chỗ hai thừa số, hai kết quả em vừa tính thế nào?

::solution
Bài giải

a) Theo bảng nhân $3$: $3\times4=12$.

b) Theo bảng nhân $4$: $4\times3=12$. Kết quả bằng $3\times4$, vì khi đổi chỗ hai thừa số thì tích không thay đổi.

c) Theo bảng nhân $3$: $3\times8=24$. Theo bảng nhân $4$: $4\times6=24$. Hai tích này bằng nhau.

Vậy $3\times4=4\times3=12$ và $3\times8=4\times6=24$.

**Đáp số.** a) $12$; b) $12$; c) $24$ và $24$.
:::

:::exercise
Tính:

a) $12:4$.

b) $28:4$.

c) $40:4$.

::hint
**Kiến thức:** từ $4\times a=b$ ta có $b:4=a$.

**Gợi ý các bước:**
1. Tìm trong bảng nhân $4$ tích bằng số bị chia.
2. Thừa số còn lại chính là thương em cần tìm.

::solution
Bài giải

Phép chia cho $4$ là phép tính ngược của phép nhân với $4$. Em nghĩ: "$4$ nhân bao nhiêu bằng số bị chia?".

a) Ta có $4\times3=12$ nên $12:4=3$.

b) Ta có $4\times7=28$ nên $28:4=7$.

c) Ta có $4\times10=40$ nên $40:4=10$.

Vậy $12:4=3$; $28:4=7$; $40:4=10$.

**Đáp số.** a) $3$; b) $7$; c) $10$.
:::

:::exercise
Điền dấu $>$, $<$ hoặc $=$ vào chỗ trống. Vì sao?

a) $4\times7 \;\square\; 30$.

b) $24:4 \;\square\; 4\times2$.

c) $4\times9 \;\square\; 3\times12$.

::hint
**Kiến thức:** tính từng vế trước, rồi so sánh hai số.

**Gợi ý các bước:**
1. Em dùng bảng nhân và bảng chia để tính riêng từng vế.
2. So sánh hai kết quả rồi chọn dấu thích hợp.

::solution
Bài giải

Em tính giá trị hai vế rồi so sánh.

a) Ta có $4\times7=28$. Vì $28<30$ nên $4\times7<30$.

b) Ta có $24:4=6$ (vì $4\times6=24$) và $4\times2=8$. Vì $6<8$ nên $24:4<4\times2$.

c) Ta có $4\times9=36$ và $3\times12=36$. Hai vế bằng nhau nên $4\times9=3\times12$.

Vậy các dấu cần điền lần lượt là $<$, $<$, $=$.

**Đáp số.** a) $<$; b) $<$; c) $=$.
:::

:::exercise
Bình làm: "$36:4=8$ vì $4\times8=36$". Bình sai ở đâu? Hãy sửa lại.

::hint
**Kiến thức:** thử lại phép chia bằng phép nhân.

**Gợi ý các bước:**
1. Em thử tính $4\times8$. Kết quả có bằng $36$ không?
2. Tìm số đúng trong bảng nhân $4$.

::solution
Bài giải

Bình viết $36:4=8$ vì cho rằng $4\times8=36$. Nhưng $4\times8=32$, không phải $36$. Vậy Bình đã nhớ sai tích trong bảng nhân $4$.

Cách sửa: ta tìm số nhân với $4$ được $36$. Ta có $4\times9=36$ nên $36:4=9$.

Thử lại: $4\times9=36$. Đúng.

Vậy Bình sai ở chỗ nhớ sai tích $4\times8$; kết quả đúng là $36:4=9$.

**Đáp số.** Bình nhớ sai tích; $36:4=9$.
:::

:::exercise
a) Mỗi xe có $4$ bánh. Hỏi $8$ xe như vậy có bao nhiêu bánh?

b) Có $36$ chiếc bánh xếp vào các hộp, mỗi hộp $4$ chiếc. Hỏi xếp được bao nhiêu hộp?

::hint
**Kiến thức:** các nhóm bằng nhau: tìm số vật thì nhân, tìm số nhóm thì chia.

**Gợi ý các bước:**
1. Trong mỗi câu, em cần tìm tổng số vật hay số nhóm?
2. Chọn phép tính, tính rồi ghi đáp số có đơn vị.

::solution
Bài giải

a) Mỗi xe có $4$ bánh, $8$ xe như vậy thì số bánh xe là:
$$4\times8=32\ \text{(bánh)}$$

b) Có $36$ chiếc bánh, mỗi hộp xếp $4$ chiếc thì số hộp xếp được là:
$$36:4=9\ \text{(hộp)}$$

Vậy $8$ xe có $32$ bánh và xếp được $9$ hộp.

**Đáp số.** a) $32$ bánh; b) $9$ hộp.
:::

:::exercise Thử thách
Lan xếp $40$ quả bóng vào các hộp, mỗi hộp $4$ quả. Lan đã xếp được $6$ hộp. Hỏi:

a) Cần tất cả bao nhiêu hộp?

b) Còn bao nhiêu hộp chưa xếp, và còn bao nhiêu quả bóng chưa xếp?

::hint
**Kiến thức:** số hộp là $40:4$; số bóng đã xếp là $4\times6$.

**Gợi ý các bước:**
1. Nếu xếp hết bóng, Lan cần tất cả bao nhiêu hộp?
2. Trừ đi số hộp đã xếp rồi tính số bóng cần cho vào các hộp còn lại.

::solution
Bài giải

a) Có $40$ quả bóng, mỗi hộp $4$ quả. Số hộp cần dùng tất cả là:
$$40:4=10\ \text{(hộp)}$$

b) Lan đã xếp được $6$ hộp. Số hộp chưa xếp là:
$$10-6=4\ \text{(hộp)}$$

Số bóng Lan đã xếp là:
$$4\times6=24\ \text{(quả)}$$

Số bóng chưa xếp là:
$$40-24=16\ \text{(quả)}$$

Kiểm tra: còn $4$ hộp, mỗi hộp $4$ quả nên $4\times4=16$ (quả). Khớp với kết quả trên.

Vậy cần tất cả $10$ hộp; còn $4$ hộp chưa xếp và $16$ quả bóng chưa xếp.

**Đáp số.** a) $10$ hộp; b) $4$ hộp và $16$ quả bóng.
:::

## Kiểm tra mini

:::quiz
::mc NB
Kết quả của $4\times6$ là
A. $10$.
B. $28$.
C. $20$.
D. $24$.
::key D
$4\times6=4\times5+4=20+4=24$. Phương án A là lỗi cộng $4+6$.

::mc NB
Kết quả của $4\times7$ là
A. $28$.
B. $32$.
C. $24$.
D. $11$.
::key A
$4\times7=24+4=28$. Phương án C là $4\times6$, thiếu một nhóm $4$.

::mc NB
Kết quả của $32:4$ là
A. $9$.
B. $8$.
C. $7$.
D. $28$.
::key B
Vì $4\times8=32$ nên $32:4=8$. Phương án C là $28:4$.

::mc TH
Mỗi chuồng có $4$ con thỏ. Hỏi $9$ chuồng như vậy có bao nhiêu con thỏ?
A. $13$ con.
B. $32$ con.
C. $36$ con.
D. $40$ con.
::key C
$9$ nhóm, mỗi nhóm $4$ con: $4\times9=36$. Phương án A là lỗi cộng $4+9$.

::tf TH NB TH NB
Em xét phép nhân $4\times8=32$.
a) $4\times8=4\times7+4$.
b) $32:4=8$.
c) $32:8=4$.
d) $4\times8$ lớn hơn $36$.
::key Đ Đ Đ S
a) Đúng: $28+4=32$. b) Đúng: $4\times8=32$. c) Đúng: $8\times4=32$. d) Sai: $32<36$.

::sa NB
Tính $4\times9$.
::key 36
$4\times9=4\times8+4=32+4=36$.

::sa TH
Có $40$ cái bút, xếp vào các hộp, mỗi hộp $4$ cái bút. Hỏi xếp được bao nhiêu hộp?
::key 10
$40:4=10$ (hộp), vì $4\times10=40$.
:::
