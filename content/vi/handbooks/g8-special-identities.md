---
title: "Hằng đẳng thức đáng nhớ và phân tích đa thức thành nhân tử"
slug: hang-dang-thuc-dang-nho-va-phan-tich-da-thuc-thanh-nhan-tu-lop-8
grade: 8
chapter: g8-special-identities
description: "Ôn Toán lớp 8 qua 4 ví dụ và 10 bài luyện có gợi ý, lời giải. Bạn có thể tính tổng hai lập phương mà chưa biết từng số không? Hằng đẳng thức giúp nối các dữ kiện tưởng như rời nhau."
---

## Mở đầu

Bạn có thể tính tổng hai lập phương mà chưa biết từng số không? Hằng đẳng thức giúp nối các dữ kiện tưởng như rời nhau.

**Cách tự kiểm tra.** Đọc đề của từng ví dụ và viết ra bước đầu tiên trước khi xem cách làm. Nếu bạn chọn một hướng khác, hãy thử lại bằng dữ kiện của đề. Ở phần luyện tập, chỉ mở gợi ý sau khi bạn đã xác định được chỗ mình mắc.

## Kiến thức cần nhớ

:::theorem Bình phương của một tổng
Với hai số (hoặc hai biểu thức) $a$ và $b$ bất kì,
$$(a+b)^2=a^2+2ab+b^2.$$
Bình phương của một tổng bằng bình phương số thứ nhất, cộng hai lần tích hai số, cộng bình phương số thứ hai.
:::

:::theorem Bình phương của một hiệu
Với hai số (hoặc hai biểu thức) $a$ và $b$ bất kì,
$$(a-b)^2=a^2-2ab+b^2.$$
Bình phương của một hiệu bằng bình phương số thứ nhất, trừ hai lần tích hai số, cộng bình phương số thứ hai.
:::

:::theorem Hiệu hai bình phương
Với hai số (hoặc hai biểu thức) $a$ và $b$ bất kì,
$$a^2-b^2=(a-b)(a+b).$$
Hiệu hai bình phương bằng tích của hiệu và tổng của hai số đó.
:::

:::theorem Lập phương của một tổng
Với hai số (hoặc hai biểu thức) $a$ và $b$ bất kì,
$$(a+b)^3=a^3+3a^2b+3ab^2+b^3.$$
:::

:::theorem Lập phương của một hiệu
Với hai số (hoặc hai biểu thức) $a$ và $b$ bất kì,
$$(a-b)^3=a^3-3a^2b+3ab^2-b^3.$$
:::

:::theorem Tổng và hiệu hai lập phương
Với hai số (hoặc hai biểu thức) $a$ và $b$ bất kì,
$$a^3+b^3=(a+b)(a^2-ab+b^2),$$
$$a^3-b^3=(a-b)(a^2+ab+b^2).$$
:::

:::definition Phân tích đa thức thành nhân tử
**Phân tích một đa thức thành nhân tử** là biến đổi đa thức đó thành **tích** của những đa thức. Mỗi đa thức trong tích gọi là một **nhân tử**.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Hiệu hai bình phương. Bình phương của một tổng hay một hiệu

:::example
Điền vào chỗ trống để được hằng đẳng thức đúng:

a) $x^2+10x+\ldots=(x+\ldots)^2$.

b) $9x^2-\ldots+4=(3x-2)^2$.

c) $\ldots-36=(x-6)(x+6)$.

**Kiến thức:** so sánh với $a^2\pm2ab+b^2$ và $a^2-b^2$.

**Gợi ý các bước:**
1. Tìm $a$ và $b$ từ các hạng tử đã cho.
2. Tính hạng tử còn thiếu.

**Lời giải**

a) Ta có $a=x$ và $2ab=10x$ nên $b=5$. Do đó $x^2+10x+25=(x+5)^2$.

b) Ta có $a=3x$, $b=2$ nên hạng tử giữa là $2\cdot3x\cdot2=12x$. Do đó $9x^2-12x+4=(3x-2)^2$.

c) Ta có $(x-6)(x+6)=x^2-36$, nên chỗ trống là $x^2$.

Vậy a) $25$ và $5$; b) $12x$; c) $x^2$.

**Đáp số.** a) $25$; $5$. b) $12x$. c) $x^2$.
:::

### Dạng 2. Lập phương của một tổng. Lập phương của một hiệu. Tổng và hiệu hai lập phương

:::example
Viết các biểu thức sau thành lập phương của một tổng (hiệu) hoặc thành tích:

a) $x^3+12x^2+48x+64$.

b) $8x^3-125$.

c) $27+x^3$.

**Kiến thức:** đọc các hằng đẳng thức theo chiều ngược lại.

**Gợi ý các bước:**
1. Nhận ra $a$ và $b$ (hạng tử đầu và cuối là các lập phương).
2. Chọn hằng đẳng thức phù hợp.

**Lời giải**

a) Ta thấy $x^3=x^3$, $64=4^3$, $12x^2=3\cdot x^2\cdot4$ và $48x=3\cdot x\cdot4^2$. Với $a=x$, $b=4$, biểu thức có dạng $a^3+3a^2b+3ab^2+b^3$, nên
$$x^3+12x^2+48x+64=x^3+3\cdot x^2\cdot4+3\cdot x\cdot4^2+4^3=(x+4)^3.$$

b) Ta có $8x^3=(2x)^3$ và $125=5^3$. Áp dụng hiệu hai lập phương $a^3-b^3=(a-b)(a^2+ab+b^2)$ với $a=2x$, $b=5$:
$$8x^3-125=(2x)^3-5^3=(2x-5)\left(4x^2+10x+25\right).$$

c) Ta có $27=3^3$. Áp dụng tổng hai lập phương $a^3+b^3=(a+b)(a^2-ab+b^2)$ với $a=3$, $b=x$:
$$27+x^3=3^3+x^3=(3+x)\left(9-3x+x^2\right).$$

Vậy a) $(x+4)^3$; b) $(2x-5)(4x^2+10x+25)$; c) $(3+x)(9-3x+x^2)$.

**Đáp số.** a) $(x+4)^3$. b) $(2x-5)(4x^2+10x+25)$. c) $(3+x)(9-3x+x^2)$.
:::

### Dạng 3. Phân tích đa thức thành nhân tử

:::example
Phân tích thành nhân tử bằng cách nhóm hạng tử:

a) $xy+2x+3y+6$.

b) $x^2-2xy+x-2y$.

c) $a^2-ab-4a+4b$.

**Kiến thức:** ghép các hạng tử để mỗi nhóm có nhân tử chung và các nhóm có nhân tử chung mới.

**Gợi ý các bước:**
1. Nhóm hai hạng tử đầu và hai hạng tử cuối.
2. Đặt nhân tử chung trong mỗi nhóm rồi đặt nhân tử chung mới.

**Lời giải**

Ta nhóm các hạng tử sao cho mỗi nhóm có nhân tử chung, rồi đặt nhân tử chung của cả biểu thức.

a) Nhóm hai hạng tử đầu và hai hạng tử sau:
$$xy+2x+3y+6=(xy+2x)+(3y+6)=x(y+2)+3(y+2)=(y+2)(x+3).$$

b) Nhóm hai hạng tử đầu và hai hạng tử sau:
$$x^2-2xy+x-2y=(x^2-2xy)+(x-2y)=x(x-2y)+(x-2y)=(x-2y)(x+1).$$

c) Nhóm hai hạng tử đầu và hai hạng tử sau:
$$a^2-ab-4a+4b=(a^2-ab)-(4a-4b)=a(a-b)-4(a-b)=(a-b)(a-4).$$

Vậy a) $(y+2)(x+3)$; b) $(x-2y)(x+1)$; c) $(a-b)(a-4)$.

**Đáp số.** a) $(y+2)(x+3)$. b) $(x-2y)(x+1)$. c) $(a-b)(a-4)$.
:::

### Dạng 4. Khai triển bình phương

:::example
Khai triển:

a) $(x+4)^2$.

b) $(3x-2y)^2$.

**Lời giải**

a) Với $a=x$, $b=4$:
$$(x+4)^2=x^2+2\cdot x\cdot4+4^2=x^2+8x+16.$$

b) Với $a=3x$, $b=2y$:
$$(3x-2y)^2=(3x)^2-2\cdot3x\cdot2y+(2y)^2=9x^2-12xy+4y^2.$$

Vậy a) $x^2+8x+16$; b) $9x^2-12xy+4y^2$.
:::

## Những lỗi dễ mắc

:::warning
**Quên hạng tử $2ab$.** **Dòng sai** $(x+3)^2=x^2+9$. **Vì sao?** Bỏ mất hai tích chéo $3x+3x$. **Sửa lại** $(x+3)^2=x^2+6x+9$.
:::

:::warning
**Bỏ hai hạng tử giữa.** **Dòng sai** $(x+2)^3=x^3+8$. **Vì sao?** Thiếu $3\cdot x^2\cdot2$ và $3\cdot x\cdot2^2$. **Sửa lại** $(x+2)^3=x^3+6x^2+12x+8$.
:::

:::warning
**Đặt nhân tử chung chưa đầy đủ.** **Dòng sai** $6x^2y-9xy^2=3x(2xy-3y^2)$. **Vì sao?** Các hạng tử trong ngoặc vẫn còn nhân tử chung $y$. **Sửa lại** $6x^2y-9xy^2=3xy(2x-3y)$.
:::

:::warning
**Sai dấu của hạng tử cuối.** **Dòng sai** $(x-4)^2=x^2-8x-16$. **Vì sao?** $(-4)^2=+16$. **Sửa lại** $(x-4)^2=x^2-8x+16$.
:::

## Tự luyện theo bốn mức

### Nhận biết

:::exercise Nhận biết
Khai triển:

a) $(x+7)^2$.

b) $(x-6)^2$.

c) $(2x+1)^2$.

::hint
**Kiến thức:** $(a+b)^2=a^2+2ab+b^2$ và $(a-b)^2=a^2-2ab+b^2$.

**Gợi ý các bước:**
1. Xác định $a$ và $b$.
2. Viết ba hạng tử $a^2$, $\pm2ab$, $b^2$.

::solution
Áp dụng hằng đẳng thức bình phương của một tổng và bình phương của một hiệu:
$$(A+B)^2=A^2+2AB+B^2,\qquad(A-B)^2=A^2-2AB+B^2.$$

a) Với $A=x$ và $B=7$, ta có
$$(x+7)^2=x^2+2\cdot x\cdot7+7^2=x^2+14x+49.$$

b) Với $A=x$ và $B=6$, ta có
$$(x-6)^2=x^2-2\cdot x\cdot6+6^2=x^2-12x+36.$$

c) Với $A=2x$ và $B=1$, ta có
$$(2x+1)^2=(2x)^2+2\cdot2x\cdot1+1^2=4x^2+4x+1.$$

Vậy a) $x^2+14x+49$; b) $x^2-12x+36$; c) $4x^2+4x+1$.

**Đáp số.** a) $x^2+14x+49$. b) $x^2-12x+36$. c) $4x^2+4x+1$.
:::

:::exercise Nhận biết
Khai triển:

a) $(x+1)^3$.

b) $(x-3)^3$.

c) $(2x+1)^3$.

::hint
**Kiến thức:** $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ và $(a-b)^3=a^3-3a^2b+3ab^2-b^3$.

**Gợi ý các bước:**
1. Xác định $a$ và $b$.
2. Viết bốn hạng tử, chú ý dấu.

::solution
Áp dụng hằng đẳng thức lập phương của một tổng $(A+B)^3=A^3+3A^2B+3AB^2+B^3$ và lập phương của một hiệu $(A-B)^3=A^3-3A^2B+3AB^2-B^3$.

a) Với $A=x$, $B=1$, ta có
$$(x+1)^3=x^3+3\cdot x^2\cdot1+3\cdot x\cdot1^2+1^3=x^3+3x^2+3x+1.$$

b) Với $A=x$, $B=3$, ta có
$$(x-3)^3=x^3-3\cdot x^2\cdot3+3\cdot x\cdot3^2-3^3=x^3-9x^2+27x-27.$$

c) Với $A=2x$, $B=1$, ta có
$$(2x+1)^3=(2x)^3+3\cdot(2x)^2\cdot1+3\cdot2x\cdot1^2+1^3=8x^3+12x^2+6x+1.$$

Vậy a) $x^3+3x^2+3x+1$; b) $x^3-9x^2+27x-27$; c) $8x^3+12x^2+6x+1$.

**Đáp số.** a) $x^3+3x^2+3x+1$. b) $x^3-9x^2+27x-27$. c) $8x^3+12x^2+6x+1$.
:::

### Thông hiểu

:::exercise Thông hiểu
Phân tích thành nhân tử:

a) $4x^2-6x$.

b) $12x^3y-18x^2y^2$.

c) $5x(y-2)-3(y-2)$.

::hint
**Kiến thức:** $AB+AC=A(B+C)$; nhân tử chung gồm ước chung lớn nhất của các hệ số và các biến chung có số mũ nhỏ nhất.

**Gợi ý các bước:**
1. Tìm nhân tử chung.
2. Chia từng hạng tử cho nhân tử chung rồi viết vào ngoặc.

::solution
Ta đặt nhân tử chung ra ngoài dấu ngoặc: tìm ước chung lớn nhất của các hệ số và các luỹ thừa chung của biến.

a) Hai hạng tử $4x^2$ và $6x$ có nhân tử chung là $2x$. Ta có
$$4x^2-6x=2x\cdot2x-2x\cdot3=2x(2x-3).$$

b) Ước chung lớn nhất của $12$ và $18$ là $6$; các biến chung là $x^2y$. Nhân tử chung là $6x^2y$, nên
$$12x^3y-18x^2y^2=6x^2y\cdot2x-6x^2y\cdot3y=6x^2y(2x-3y).$$

c) Hai hạng tử có nhân tử chung là $(y-2)$. Ta có
$$5x(y-2)-3(y-2)=(y-2)(5x-3).$$

Vậy a) $2x(2x-3)$; b) $6x^2y(2x-3y)$; c) $(y-2)(5x-3)$.

**Đáp số.** a) $2x(2x-3)$. b) $6x^2y(2x-3y)$. c) $(y-2)(5x-3)$.
:::

:::exercise Thông hiểu
Phân tích thành nhân tử bằng hằng đẳng thức:

a) $9x^2-16y^2$.

b) $x^2-10x+25$.

c) $4x^2+12x+9$.

::hint
**Kiến thức:** $A^2-B^2=(A-B)(A+B)$ và $A^2\pm2AB+B^2=(A\pm B)^2$.

**Gợi ý các bước:**
1. Nhận ra dạng của đa thức.
2. Xác định $A$ và $B$ rồi viết kết quả.

::solution
a) Ta có $9x^2=(3x)^2$ và $16y^2=(4y)^2$. Áp dụng hiệu hai bình phương $A^2-B^2=(A-B)(A+B)$:
$$9x^2-16y^2=(3x)^2-(4y)^2=(3x-4y)(3x+4y).$$

b) Ta có $x^2$, $25=5^2$ và $10x=2\cdot x\cdot5$. Áp dụng bình phương của một hiệu $A^2-2AB+B^2=(A-B)^2$:
$$x^2-10x+25=x^2-2\cdot x\cdot5+5^2=(x-5)^2.$$

c) Ta có $4x^2=(2x)^2$, $9=3^2$ và $12x=2\cdot2x\cdot3$. Áp dụng bình phương của một tổng $A^2+2AB+B^2=(A+B)^2$:
$$4x^2+12x+9=(2x)^2+2\cdot2x\cdot3+3^2=(2x+3)^2.$$

Vậy a) $(3x-4y)(3x+4y)$; b) $(x-5)^2$; c) $(2x+3)^2$.

**Đáp số.** a) $(3x-4y)(3x+4y)$. b) $(x-5)^2$. c) $(2x+3)^2$.
:::

:::exercise Thông hiểu
Tính nhẩm bằng hằng đẳng thức:

a) $103^2$.

b) $98^2$.

c) $61\cdot59$.

::hint
**Kiến thức:** viết số đã cho thành tổng hoặc hiệu của một số tròn chục (tròn trăm) với một số nhỏ.

**Gợi ý các bước:**
1. Viết $103=100+3$, $98=100-2$, $61\cdot59=(60+1)(60-1)$.
2. Áp dụng hằng đẳng thức tương ứng.

::solution
Ta viết mỗi số đã cho dưới dạng tổng, hiệu của một số tròn chục (hoặc tròn trăm) với một số nhỏ, rồi áp dụng hằng đẳng thức.

a) Ta có $103=100+3$, nên theo hằng đẳng thức bình phương của một tổng,
$$103^2=(100+3)^2=100^2+2\cdot100\cdot3+3^2=10\,000+600+9=10\,609.$$

b) Ta có $98=100-2$, nên theo hằng đẳng thức bình phương của một hiệu,
$$98^2=(100-2)^2=100^2-2\cdot100\cdot2+2^2=10\,000-400+4=9604.$$

c) Ta có $61=60+1$ và $59=60-1$, nên theo hằng đẳng thức hiệu hai bình phương,
$$61\cdot59=(60+1)(60-1)=60^2-1^2=3600-1=3599.$$

Vậy a) $10\,609$; b) $9604$; c) $3599$.

**Đáp số.** a) $10\,609$. b) $9604$. c) $3599$.
:::

### Vận dụng

:::exercise Vận dụng
Phân tích hoàn toàn thành nhân tử:

a) $3x^3-12x$.

b) $2x^2-12x+18$.

c) $x^4-16$.

::hint
**Kiến thức:** đặt nhân tử chung trước, rồi dùng hằng đẳng thức; tiếp tục cho đến khi không phân tích được nữa.

**Gợi ý các bước:**
1. Tìm nhân tử chung của tất cả hạng tử (nếu có).
2. Phân tích phần còn lại bằng hằng đẳng thức.

::solution
Phân tích hoàn toàn nghĩa là tiếp tục phân tích cho đến khi mỗi nhân tử không phân tích được nữa.

a) Đặt nhân tử chung $3x$, rồi áp dụng hiệu hai bình phương:
$$3x^3-12x=3x\left(x^2-4\right)=3x(x-2)(x+2).$$

b) Đặt nhân tử chung $2$, rồi áp dụng bình phương của một hiệu:
$$2x^2-12x+18=2\left(x^2-6x+9\right)=2(x-3)^2.$$

c) Áp dụng hiệu hai bình phương hai lần, vì $x^4=(x^2)^2$ và $16=4^2$:
$$x^4-16=\left(x^2\right)^2-4^2=\left(x^2-4\right)\left(x^2+4\right)=(x-2)(x+2)\left(x^2+4\right).$$

Nhân tử $x^2+4$ không phân tích được nữa (với hệ số thực).

Vậy a) $3x(x-2)(x+2)$; b) $2(x-3)^2$; c) $(x-2)(x+2)(x^2+4)$.

**Đáp số.** a) $3x(x-2)(x+2)$. b) $2(x-3)^2$. c) $(x-2)(x+2)(x^2+4)$.
:::

:::exercise Vận dụng
Giả sử một mảnh đất hình chữ nhật có chu vi $20$ m và diện tích $21$ m². Gọi hai cạnh là $a$ và $b$ (m). Tính $a^2+b^2$, tức là tổng diện tích hai hình vuông dựng trên hai cạnh.

::hint
**Kiến thức:** $a^2+b^2=(a+b)^2-2ab$.

**Gợi ý các bước:**
1. Tìm $a+b$ từ chu vi và $ab$ từ diện tích.
2. Thay vào công thức.

::solution
Chu vi là $2(a+b)=20$ nên $a+b=10$. Diện tích là $ab=21$. Do đó
$$a^2+b^2=(a+b)^2-2ab=10^2-2\cdot21=100-42=58.$$
(Kiểm tra: hai cạnh là $3$ m và $7$ m, và $3^2+7^2=9+49=58$.)

Vậy $a^2+b^2=58\ (\text{m}^2)$.

**Đáp số.** $58\ \text{m}^2$.
:::

:::exercise Vận dụng
Nhớ lại bài về hiệu hai bình phương. Giả sử một tấm bìa hình vuông cạnh $12$ cm bị cắt bỏ một hình vuông cạnh $8$ cm ở một góc. Tính diện tích phần còn lại bằng cách phân tích thành nhân tử.

::hint
**Kiến thức:** diện tích phần còn lại $=12^2-8^2=(12-8)(12+8)$.

**Gợi ý các bước:**
1. Viết hiệu hai bình phương.
2. Phân tích thành tích rồi tính.

::solution
Diện tích phần còn lại bằng diện tích tấm bìa hình vuông trừ diện tích hình vuông bị cắt bỏ:
$$S=12^2-8^2.$$

Áp dụng hiệu hai bình phương $A^2-B^2=(A-B)(A+B)$, ta có
$$S=(12-8)(12+8)=4\cdot20=80\ (\text{cm}^2).$$

Kiểm tra: $12^2-8^2=144-64=80$.

Vậy diện tích phần còn lại là $80\ \text{cm}^2$.

**Đáp số.** $80\ \text{cm}^2$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Chứng minh rằng với mọi số nguyên $n$, biểu thức $n^3-n$ chia hết cho $6$.

::hint
**Kiến thức:** $n^3-n=n(n^2-1)$; trong ba số nguyên liên tiếp có một số chia hết cho $3$ và có ít nhất một số chẵn.

**Gợi ý các bước:**
1. Phân tích $n^3-n$ thành tích ba số nguyên liên tiếp.
2. Lập luận chia hết cho $2$ và cho $3$.

::solution
Ta có $n^3-n=n(n^2-1)=n(n-1)(n+1)=(n-1)\,n\,(n+1)$, là tích của ba số nguyên liên tiếp.

Trong ba số nguyên liên tiếp có ít nhất một số chẵn, nên tích chia hết cho $2$. Cũng trong ba số đó có đúng một số chia hết cho $3$, nên tích chia hết cho $3$. Vì $2$ và $3$ nguyên tố cùng nhau nên tích chia hết cho $2\cdot3=6$.

Vậy $n^3-n$ chia hết cho $6$ với mọi số nguyên $n$.

**Đáp số.** $n^3-n=(n-1)n(n+1)$ chia hết cho $6$.
:::

:::exercise Vận dụng cao
Cho $x+y=7,x^2+y^2=29$. Tính $x^3+y^3$.
::hint
Bình phương tổng để tìm $xy$.
::solution
$2xy=49-29=20$ nên $xy=10$. Do đó $x^3+y^3=(x+y)[(x+y)^2-3xy]=7(49-30)=133$. Kiểm tra: $(x-y)^2=29-20=9$ nên hai số là 2 và 5; $8+125=133$.
:::

## Học tiếp

Chọn bài tương ứng với bước bạn cần ôn. Các ví dụ và bài luyện trong cẩm nang được tuyển chọn, biên tập và bổ sung từ những bài học sau của Lemonmath.

- [Hiệu hai bình phương. Bình phương của một tổng hay một hiệu](lesson:squares-identities)
- [Lập phương của một tổng. Lập phương của một hiệu. Tổng và hiệu hai lập phương](lesson:cubes-of-sums-differences)
- [Phân tích đa thức thành nhân tử](lesson:factorising-polynomials)

Làm [bài kiểm tra ôn chương](review:g8-special-identities), rồi chọn mức luyện phù hợp bên dưới.
