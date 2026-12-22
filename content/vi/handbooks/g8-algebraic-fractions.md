---
title: "Phân thức đại số"
slug: phan-thuc-dai-so-lop-8
grade: 8
chapter: g8-algebraic-fractions
description: "Toán lớp 8 • Phân thức đại số. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Tiền mở cửa taxi là $12\,000$ đồng, mỗi ki-lô-mét thêm $14\,000$ đồng. Vì sao đi càng xa, giá trung bình mỗi ki-lô-mét lại càng thấp?

Muốn giải thích điều ấy, ta cần viết giá trung bình thành một phân thức và nhìn nó thay đổi theo quãng đường. Cẩm nang này đi từ khái niệm phân thức đến bốn phép tính với phân thức, kèm điều kiện xác định ở mỗi bước.

## Kiến thức cần nhớ

:::definition Phân thức đại số
**Phân thức đại số** (gọi tắt là phân thức) là biểu thức có dạng $\dfrac{A}{B}$, trong đó $A$, $B$ là những đa thức và $B$ khác đa thức $0$. Ta gọi $A$ là **tử thức** (tử) và $B$ là **mẫu thức** (mẫu).
:::

:::definition Hai phân thức bằng nhau
Hai phân thức $\dfrac{A}{B}$ và $\dfrac{C}{D}$ **bằng nhau** nếu $A\cdot D=B\cdot C$. Khi đó ta viết $\dfrac{A}{B}=\dfrac{C}{D}$.
:::

:::theorem Tính chất cơ bản của phân thức
- Nếu nhân cả tử và mẫu của một phân thức với cùng một đa thức khác $0$ thì được một phân thức bằng phân thức đã cho: $\dfrac{A}{B}=\dfrac{A\cdot M}{B\cdot M}$ ($M$ là đa thức khác $0$).
- Nếu chia cả tử và mẫu của một phân thức cho một nhân tử chung của chúng thì được một phân thức bằng phân thức đã cho: $\dfrac{A}{B}=\dfrac{A:N}{B:N}$ ($N$ là nhân tử chung).
:::

:::theorem Cộng, trừ hai phân thức cùng mẫu
Muốn cộng (hoặc trừ) hai phân thức có cùng mẫu thức, ta cộng (hoặc trừ) các tử thức và giữ nguyên mẫu thức:
$$\frac{A}{C}+\frac{B}{C}=\frac{A+B}{C},\qquad \frac{A}{C}-\frac{B}{C}=\frac{A-B}{C}.$$
:::

:::theorem Nhân hai phân thức
Muốn nhân hai phân thức, ta nhân các tử thức với nhau và nhân các mẫu thức với nhau:
$$\frac{A}{B}\cdot\frac{C}{D}=\frac{A\cdot C}{B\cdot D}.$$
:::

:::theorem Chia hai phân thức
Muốn chia phân thức $\dfrac AB$ cho phân thức $\dfrac CD$ khác $0$, ta nhân $\dfrac AB$ với phân thức nghịch đảo của $\dfrac CD$:
$$\frac AB:\frac CD=\frac AB\cdot\frac DC\qquad(C\neq0).$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Phân thức đại số. Tính chất cơ bản của phân thức đại số

Bạn dùng dạng này khi cần rút gọn hay viết lại một phân thức, nhờ nhân hoặc chia cả tử và mẫu với cùng một đa thức khác không.

:::example
Điền đa thức thích hợp vào chỗ trống:

a) $\dfrac{x-1}{x+2}=\dfrac{\ ?\ }{x^2+2x}$.

b) $\dfrac{4x^2y}{6xy^2}=\dfrac{2x}{\ ?\ }$.

**Kiến thức:** tính chất cơ bản của phân thức.

**Các bước gợi ý**
1. a) Mẫu mới gấp mẫu cũ bao nhiêu lần?
2. b) Chia tử và mẫu cho nhân tử chung $2xy$.

**Lời giải**

a) Vì $x^2+2x=x(x+2)$ nên nhân cả tử và mẫu với $x$: $\dfrac{x-1}{x+2}=\dfrac{x(x-1)}{x(x+2)}=\dfrac{x^2-x}{x^2+2x}$.

b) Chia cả tử và mẫu cho $2xy$: $\dfrac{4x^2y}{6xy^2}=\dfrac{2x}{3y}$.

Vậy a) $x^2-x$; b) $3y$.
:::

### Dạng 2. Phép cộng và phép trừ phân thức đại số

Cộng trừ phân thức cũng cần mẫu chung như phân số, nên việc phân tích mẫu thành nhân tử trước sẽ giúp bạn rất nhiều.

:::example
Thực hiện phép tính $\dfrac{3}{x-2}-\dfrac{5}{2-x}$.

**Kiến thức:** $\dfrac{5}{2-x}=\dfrac{-5}{x-2}$.

**Các bước gợi ý**
1. Đổi dấu để hai mẫu giống nhau.
2. Trừ hai tử, chú ý dấu.

**Lời giải**

Ta có $-\dfrac{5}{2-x}=\dfrac{5}{x-2}$. Do đó
$$\frac{3}{x-2}-\frac{5}{2-x}=\frac{3}{x-2}+\frac{5}{x-2}=\frac{8}{x-2}.$$

Vậy kết quả là $\dfrac{8}{x-2}$.
:::

### Dạng 3. Phép nhân và phép chia phân thức đại số

Khi nhân hay chia phân thức, bạn rút gọn sớm và nhớ ghi lại mọi điều kiện để mẫu khác không.

:::example
Thực hiện phép tính $\dfrac{x^2-1}{x-2}:\dfrac{1-x}{x^2-4}$.

**Kiến thức:** $1-x=-(x-1)$.

**Các bước gợi ý**
1. Nhân với phân thức nghịch đảo.
2. Đổi dấu rồi rút gọn.

**Lời giải**

Ta có
$$\frac{(x-1)(x+1)}{x-2}\cdot\frac{(x-2)(x+2)}{-(x-1)}=-(x+1)(x+2).$$

Vậy kết quả là $-(x+1)(x+2)$.
:::

### Dạng 4. Nhận biết phân thức

Trước khi tính, bạn nên nhận ra biểu thức nào thật sự là phân thức đại số và nó xác định khi nào.

:::example
Biểu thức nào sau đây là phân thức đại số?

a) $\dfrac{2x}{x-3}$.

b) $\dfrac{x^2+1}{5}$.

c) $\dfrac{3}{x^2+1}$.

d) $\dfrac{4}{0}$.

**Lời giải**

Ta kiểm tra tử và mẫu có là đa thức và mẫu có khác $0$ hay không.

a) Tử $2x$, mẫu $x-3$ là đa thức, mẫu khác $0$: là phân thức.

b) Tử $x^2+1$, mẫu $5$ là đa thức khác $0$: là phân thức.

c) Tử $3$, mẫu $x^2+1$ là đa thức khác $0$: là phân thức.

d) Mẫu bằng $0$ nên không phải phân thức.

Vậy a), b), c) là phân thức đại số.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Cộng tử với tử, mẫu với mẫu.**

**Dễ nhầm.** $\dfrac1x+\dfrac1y=\dfrac{2}{x+y}$.

**Vì sao?** Với $x=y=1$ vế trái bằng $2$ còn vế phải bằng $1$.

**Sửa lại.** $\dfrac1x+\dfrac1y=\dfrac{y+x}{xy}$.
:::

:::warning
**Chia mà không lật ngược số chia.**

**Dễ nhầm.** $\dfrac12:\dfrac14=\dfrac12\cdot\dfrac14=\dfrac18$.

**Vì sao?** $\dfrac12$ chứa $\dfrac14$ được $2$ lần, không phải $\dfrac18$.

**Sửa lại.** $\dfrac12\cdot\dfrac41=2$.
:::

:::warning
**Quên đổi dấu khi trừ.**

**Dễ nhầm.** $\dfrac{x+3}{x}-\dfrac{x-1}{x}=\dfrac{x+3-x-1}{x}=\dfrac2x$.

**Vì sao?** Dấu trừ phải đổi dấu cả $-1$ trong tử thứ hai.

**Sửa lại.** $\dfrac{x+3-(x-1)}{x}=\dfrac4x$.
:::

:::warning
**Không nhân mẫu với mẫu.**

**Dễ nhầm.** $\dfrac2x\cdot\dfrac3x=\dfrac6x$.

**Vì sao?** Với $x=2$, vế trái bằng $1\cdot1{,}5=1{,}5$, vế phải bằng $3$.

**Sửa lại.** $\dfrac2x\cdot\dfrac3x=\dfrac{6}{x^2}$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Ghi điều kiện xác định ở lề bài trước khi rút gọn. Cuối cùng, kiểm tra xem mẫu ban đầu có bằng không tại giá trị nào vừa tìm được không.

### Nhận biết

:::exercise Nhận biết
Biểu thức nào sau đây là phân thức đại số?

a) $\dfrac{x+1}{x^2+1}$.

b) $\dfrac{3x}{0}$.

c) $\dfrac{2x-1}{7}$.

d) $4x-5$.

::hint
**Kiến thức:** phân thức là $\dfrac{A}{B}$ với $A$, $B$ là đa thức và $B\neq0$.

**Các bước gợi ý**
1. Kiểm tra tử và mẫu có là đa thức không.
2. Kiểm tra mẫu có khác $0$ không.

::solution
Phân thức đại số là biểu thức có dạng $\dfrac{A}{B}$, trong đó $A$, $B$ là các đa thức và $B$ khác đa thức $0$. Mỗi đa thức cũng là một phân thức (với mẫu bằng $1$).

a) $\dfrac{x+1}{x^2+1}$ có tử và mẫu là đa thức, mẫu khác $0$. Đây là phân thức đại số.

b) $\dfrac{3x}{0}$ có mẫu bằng $0$ nên không là phân thức đại số.

c) $\dfrac{2x-1}{7}$ có tử là đa thức, mẫu là đa thức $7\neq0$. Đây là phân thức đại số.

d) $4x-5$ là một đa thức, viết được $\dfrac{4x-5}{1}$ nên là phân thức đại số.

Vậy a), c), d) là phân thức đại số.

**Đáp số.** a), c), d).
:::

:::exercise Nhận biết
Thực hiện các phép tính:

a) $\dfrac{2x+1}{x+3}+\dfrac{x+8}{x+3}$.

b) $\dfrac{4x-5}{x^2+1}-\dfrac{x-2}{x^2+1}$.

::hint
**Kiến thức:** cùng mẫu thì cộng (trừ) các tử, giữ nguyên mẫu.

**Các bước gợi ý**
1. a) Cộng các tử rồi rút gọn.
2. b) Đặt tử thứ hai trong ngoặc khi trừ.

::solution
Hai phân thức trong mỗi câu có cùng mẫu thức nên ta cộng (hoặc trừ) các tử thức và giữ nguyên mẫu thức.

a) Điều kiện xác định: $x+3\neq0$, tức là $x\neq-3$. Ta có
$$\frac{2x+1}{x+3}+\frac{x+8}{x+3}=\frac{(2x+1)+(x+8)}{x+3}=\frac{3x+9}{x+3}=\frac{3(x+3)}{x+3}.$$
Vì $x+3\neq0$ nên ta rút gọn được thừa số $x+3$ và thu được kết quả $3$.

b) Điều kiện xác định: $x^2+1\neq0$, luôn thoả mãn vì $x^2+1\ge1>0$ với mọi $x$. Ta có
$$\frac{4x-5}{x^2+1}-\frac{x-2}{x^2+1}=\frac{4x-5-(x-2)}{x^2+1}=\frac{4x-5-x+2}{x^2+1}=\frac{3x-3}{x^2+1}.$$

Vậy kết quả là $3$ (với $x\neq-3$) và $\dfrac{3x-3}{x^2+1}$.
:::

### Thông hiểu

:::exercise Thông hiểu
Thực hiện các phép tính:

a) $\dfrac{3x^2}{5y}\cdot\dfrac{10y^2}{9x}$.

b) $\dfrac{x^2-1}{x}\cdot\dfrac{x^2}{x+1}$.

::hint
**Kiến thức:** nhân tử với tử, mẫu với mẫu, rồi rút gọn.

**Các bước gợi ý**
1. a) Nhân rồi rút gọn các lũy thừa.
2. b) Phân tích $x^2-1=(x-1)(x+1)$.

::solution
Áp dụng quy tắc nhân hai phân thức: $\dfrac AB\cdot\dfrac CD=\dfrac{AC}{BD}$, rồi rút gọn các nhân tử chung của tử và mẫu.

a) Điều kiện xác định: $x\neq0$, $y\neq0$. Ta có
$$\frac{3x^2}{5y}\cdot\frac{10y^2}{9x}=\frac{3x^2\cdot10y^2}{5y\cdot9x}=\frac{30x^2y^2}{45xy}.$$
Chia cả tử và mẫu cho nhân tử chung $15xy$, ta được $\dfrac{2xy}{3}$.

b) Điều kiện xác định: $x\neq0$, $x\neq-1$. Phân tích $x^2-1=(x-1)(x+1)$, ta có
$$\frac{x^2-1}{x}\cdot\frac{x^2}{x+1}=\frac{(x-1)(x+1)\cdot x^2}{x(x+1)}.$$
Chia cả tử và mẫu cho nhân tử chung $x(x+1)$, ta được $x(x-1)$.

Vậy a) kết quả là $\dfrac{2xy}{3}$; b) kết quả là $x(x-1)$.
:::

:::exercise Thông hiểu
Thực hiện phép tính $\dfrac{x}{x^2-4}+\dfrac{1}{x+2}$.

::hint
**Kiến thức:** $x^2-4=(x-2)(x+2)$.

**Các bước gợi ý**
1. Mẫu thức chung là $x^2-4$.
2. Nhân tử phụ của $\dfrac{1}{x+2}$ là $x-2$.

::solution
Ta có
$$\frac{x}{x^2-4}+\frac{1}{x+2}=\frac{x+(x-2)}{(x-2)(x+2)}=\frac{2x-2}{x^2-4}.$$

Vậy kết quả là $\dfrac{2x-2}{x^2-4}$.
:::

:::exercise Thông hiểu
Tìm phân thức nghịch đảo của mỗi phân thức sau và nêu điều kiện:

a) $\dfrac{5}{x-1}$.

b) $x^2+1$.

c) $\dfrac{x-2}{x+3}$.

::hint
**Kiến thức:** nghịch đảo của $\dfrac AB$ ($A\neq0$) là $\dfrac BA$.

**Các bước gợi ý**
1. Đổi chỗ tử và mẫu.
2. Nêu điều kiện để phân thức ban đầu khác $0$.

::solution
Hai phân thức gọi là nghịch đảo của nhau nếu tích của chúng bằng $1$. Phân thức nghịch đảo của $\dfrac AB$ (với $A\neq0$, $B\neq0$) là $\dfrac BA$.

a) Phân thức $\dfrac{5}{x-1}$ xác định khi $x\neq1$, và có tử $5\neq0$. Phân thức nghịch đảo là $\dfrac{x-1}{5}$, với điều kiện $x\neq1$.

b) Đa thức $x^2+1$ viết được thành phân thức $\dfrac{x^2+1}{1}$. Phân thức nghịch đảo là $\dfrac{1}{x^2+1}$. Vì $x^2\ge0$ nên $x^2+1\ge1>0$ với mọi $x$, do đó $x^2+1\neq0$ và không cần thêm điều kiện.

c) Phân thức $\dfrac{x-2}{x+3}$ xác định khi $x\neq-3$. Để có phân thức nghịch đảo, phân thức này phải khác $0$, tức là $x-2\neq0$, suy ra $x\neq2$. Phân thức nghịch đảo là $\dfrac{x+3}{x-2}$, với điều kiện $x\neq2$ và $x\neq-3$.

Vậy các phân thức nghịch đảo lần lượt là: a) $\dfrac{x-1}{5}$; b) $\dfrac{1}{x^2+1}$; c) $\dfrac{x+3}{x-2}$.
:::

### Vận dụng

:::exercise Vận dụng
Giả sử một mảnh vải hình chữ nhật có chiều dài $\dfrac{x^2-4}{x}$ mét và chiều rộng $\dfrac{x}{x+2}$ mét ($x>2$). Viết biểu thức diện tích rồi rút gọn. Tính diện tích khi $x=5$.

::hint
**Kiến thức:** diện tích bằng chiều dài nhân chiều rộng.

**Các bước gợi ý**
1. Viết tích $\dfrac{x^2-4}{x}\cdot\dfrac{x}{x+2}$.
2. Rút gọn rồi thay $x=5$.

::solution
Diện tích là
$$\frac{x^2-4}{x}\cdot\frac{x}{x+2}=\frac{(x-2)(x+2)x}{x(x+2)}=x-2\ \text{(m}^2\text{)}.$$
Với $x=5$: diện tích là $5-2=3$ (m²).

Kiểm tra: chiều dài $\dfrac{21}{5}=4{,}2$ m, chiều rộng $\dfrac57$ m và $4{,}2\cdot\dfrac57=3$.

Vậy diện tích là $(x-2)$ m² và bằng $3$ m² khi $x=5$.
:::

:::exercise Vận dụng
Một xe đi quãng đường $120$ km với vận tốc $x$ km/h. Viết phân thức biểu thị thời gian đi. Tính thời gian khi $x=40$ và $x=60$. Nếu vận tốc ban đầu là $40$ km/h rồi tăng thêm $20$ km/h thì thời gian giảm bao nhiêu giờ?

::hint
**Kiến thức:** thời gian bằng quãng đường chia vận tốc.

**Các bước gợi ý**
1. Viết thời gian $=\dfrac{120}{x}$ với $x>0$.
2. Thay $x=40$ và $x=60$, rồi lấy hiệu.

::solution
Thời gian đi là $\dfrac{120}{x}$ (giờ), $x>0$. Với $x=40$: $\dfrac{120}{40}=3$ (giờ). Với $x=60$: $\dfrac{120}{60}=2$ (giờ). Thời gian giảm $3-2=1$ (giờ).

Vậy thời gian là $3$ giờ và $2$ giờ; khi tăng vận tốc thêm $20$ km/h thì giảm $1$ giờ.

**Đáp số.** $\dfrac{120}{x}$ giờ; $3$ giờ, $2$ giờ; giảm $1$ giờ.
:::

:::exercise Vận dụng
Giả sử một hãng taxi tính cước mở cửa $12\,000$ đồng cộng $14\,000$ đồng cho mỗi ki-lô-mét. Đi $x$ km ($x>0$) thì giá trung bình mỗi ki-lô-mét là bao nhiêu? Rút gọn biểu thức rồi tính khi $x=10$.

::hint
**Kiến thức:** giá trung bình mỗi ki-lô-mét bằng tổng cước chia số ki-lô-mét.

**Các bước gợi ý**
1. Viết tổng cước là $12\,000+14\,000x$.
2. Đặt nhân tử chung $2\,000$ ở tử, rồi thay $x=10$.

::solution

Cước mở cửa chỉ tính một lần cho cả chuyến. Chia đều khoản ấy cho quãng đường đi được sẽ cho thấy phần nào của đơn giá thay đổi.

Giá trung bình mỗi ki-lô-mét là $\dfrac{12\,000+14\,000x}{x}=\dfrac{2\,000(6+7x)}{x}$ (đồng). Với $x=10$: $\dfrac{2\,000\cdot76}{10}=15\,200$ (đồng).

Kiểm tra: tổng cước $12\,000+140\,000=152\,000$ và $152\,000:10=15\,200$.

Vậy giá trung bình là $\dfrac{2\,000(6+7x)}{x}$ đồng mỗi km và bằng $15\,200$ đồng khi đi $10$ km.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Chứng minh rằng
$$\frac{1}{x(x+1)}+\frac{1}{(x+1)(x+2)}+\frac{1}{(x+2)(x+3)}=\frac{3}{x(x+3)}.$$

::hint
**Kiến thức:** $\dfrac{1}{n(n+1)}=\dfrac1n-\dfrac{1}{n+1}$.

**Các bước gợi ý**
1. Viết mỗi phân thức thành hiệu hai phân thức.
2. Cộng lại và để ý các số hạng triệt tiêu nhau.

::solution
Vì $\dfrac1n-\dfrac1{n+1}=\dfrac{1}{n(n+1)}$ nên vế trái bằng
$$\left(\frac1x-\frac1{x+1}\right)+\left(\frac1{x+1}-\frac1{x+2}\right)+\left(\frac1{x+2}-\frac1{x+3}\right)=\frac1x-\frac1{x+3}.$$
Quy đồng: $\dfrac1x-\dfrac1{x+3}=\dfrac{(x+3)-x}{x(x+3)}=\dfrac{3}{x(x+3)}$.

Vậy đẳng thức được chứng minh.
:::

:::exercise Vận dụng cao
Tìm số nguyên $x$ để $P=\frac{x^2+3x+2}{x+2}$ và $\frac{6}{P}$ đều xác định và nguyên.
::hint
Phân tích tử thành nhân tử rồi xét các ước của 6.
::solution
Phân tích tử thành $(x+1)(x+2)$. Ghi điều kiện của phân thức ban đầu và của phép chia cho $P$ trước khi rút gọn.

Điều kiện $x\ne-2,-1$. Rút gọn $P=x+1$. Vì $x+1$ là ước của 6 nên $x\in\{-7,-4,-3,0,1,2,5\}$ sau khi loại $-2$. Kiểm tra bằng phép chia 6.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Phân thức đại số. Tính chất cơ bản của phân thức đại số](lesson:intro-algebraic-fractions)
- [Phép cộng và phép trừ phân thức đại số](lesson:add-subtract-algebraic-fractions)
- [Phép nhân và phép chia phân thức đại số](lesson:multiply-divide-algebraic-fractions)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:g8-algebraic-fractions) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
