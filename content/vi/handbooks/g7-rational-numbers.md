---
title: "Số hữu tỉ"
slug: so-huu-ti-lop-7
grade: 7
chapter: g7-rational-numbers
description: "Toán lớp 7 • Số hữu tỉ. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Trong ba ngày, một quầy nước lần lượt lãi $\dfrac34$ triệu, lỗ $\dfrac56$ triệu rồi lãi $\dfrac13$ triệu đồng. Cuối cùng chủ quầy lãi hay lỗ?

Để trả lời, bạn chỉ cần cộng ba số hữu tỉ có dấu khác nhau. Cẩm nang này giúp bạn tính toán với số hữu tỉ thật chắc tay, từ phép cộng trừ đến lũy thừa và quy tắc chuyển vế.

## Kiến thức cần nhớ

:::definition Số hữu tỉ
Số hữu tỉ là số viết được dưới dạng phân số $\dfrac ab$, trong đó $a$, $b$ là các số nguyên và $b\neq0$. Tập hợp các số hữu tỉ được kí hiệu là $\mathbb{Q}$.
:::

:::definition Giá trị tuyệt đối
Giá trị tuyệt đối của số hữu tỉ $x$, kí hiệu $|x|$, là khoảng cách từ điểm $x$ đến điểm $O$ trên trục số.
:::

:::definition Nhân, chia số hữu tỉ
Với $x=\dfrac ab$ và $y=\dfrac cd$ ($b\neq0$, $d\neq0$):
$$x\cdot y=\dfrac{a\cdot c}{b\cdot d}.$$
Nếu $y\neq0$ (tức là $c\neq0$) thì
$$x:y=x\cdot\dfrac dc=\dfrac{a\cdot d}{b\cdot c}.$$
Số $\dfrac dc$ gọi là **số nghịch đảo** của $y=\dfrac cd$.

Quy tắc dấu: hai số cùng dấu thì tích và thương dương; hai số khác dấu thì tích và thương âm.
:::

:::definition Lũy thừa với số mũ tự nhiên
Lũy thừa bậc $n$ của số hữu tỉ $x$, kí hiệu $x^n$, là tích của $n$ thừa số $x$ ($n$ là số tự nhiên lớn hơn $1$):

$$x^n=\underbrace{x\cdot x\cdots x}_{n\ \text{thừa số}}.$$

Ta gọi $x$ là **cơ số**, $n$ là **số mũ**. Quy ước $x^1=x$ và $x^0=1$ (với $x\neq0$).

Với $x=\dfrac ab$ ($b\neq0$), ta có $\left(\dfrac ab\right)^n=\dfrac{a^n}{b^n}$.
:::

:::theorem Tích và thương hai lũy thừa cùng cơ số
Với $x$ là số hữu tỉ, $m$, $n$ là số tự nhiên:

- $x^m\cdot x^n=x^{m+n}$;
- $x^m:x^n=x^{m-n}$ ($x\neq0$, $m\geq n$).
:::

:::theorem Lũy thừa của lũy thừa, của một tích, của một thương
Với $x$, $y$ là số hữu tỉ, $m$, $n$ là số tự nhiên:

- $\left(x^m\right)^n=x^{m\cdot n}$;
- $(x\cdot y)^n=x^n\cdot y^n$;
- $\left(\dfrac xy\right)^n=\dfrac{x^n}{y^n}$ ($y\neq0$).
:::

:::theorem Thứ tự thực hiện các phép tính
- Biểu thức không có dấu ngoặc: luỹ thừa, rồi nhân và chia (từ trái sang phải), rồi cộng và trừ (từ trái sang phải).
- Biểu thức có dấu ngoặc: thực hiện trong ngoặc tròn $(\ )$ trước, rồi đến ngoặc vuông $[\ ]$, rồi đến ngoặc nhọn $\{\ \}$.
:::

:::theorem Quy tắc chuyển vế
Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải đổi dấu số hạng đó:
$$a+b=c\ \Rightarrow\ a=c-b,\qquad a-b=c\ \Rightarrow\ a=c+b.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Tập hợp các số hữu tỉ

Bạn dùng dạng này khi cần nhận ra và so sánh số hữu tỉ, kể cả khi chúng mang dấu âm.

:::example
So sánh các cặp số hữu tỉ sau:

a) $-\dfrac58$ và $-\dfrac35$.

b) $-0{,}4$ và $-\dfrac37$.

c) $-\dfrac7{10}$ và $\dfrac1{1000}$.

**Kiến thức:** quy đồng về cùng mẫu dương rồi so sánh tử; số âm nhỏ hơn số dương.

**Các bước gợi ý**
1. Câu a): mẫu chung của $8$ và $5$ là $40$.
2. Câu b): viết $-0{,}4=-\dfrac25$, rồi dùng mẫu chung $35$.
3. Câu c): hai số khác dấu nên không cần quy đồng.

**Lời giải**

a) Quy đồng mẫu số chung $40$ (vì $\text{BCNN}(8, 5)=40$):
$$-\frac58=\frac{-25}{40},\qquad -\frac35=\frac{-24}{40}.$$
Vì $-25<-24$ nên $-\dfrac58<-\dfrac35$.

b) Ta có $-0{,}4=-\dfrac25$. Quy đồng mẫu số chung $35$:
$$-0{,}4=-\frac25=\frac{-14}{35},\qquad -\frac37=\frac{-15}{35}.$$
Vì $-15<-14$ nên $-\dfrac37<-0{,}4$.

c) Vì $-\dfrac7{10}<0$ và $0<\dfrac1{1000}$ nên $-\dfrac7{10}<\dfrac1{1000}$ (số âm nhỏ hơn số dương).

Vậy $-\dfrac58<-\dfrac35$; $-\dfrac37<-0{,}4$; $-\dfrac7{10}<\dfrac1{1000}$.
:::

### Dạng 2. Cộng, trừ, nhân, chia số hữu tỉ

Bốn phép tính với số hữu tỉ giống với phân số, chỉ cần thêm một chút cẩn thận với dấu.

:::example
Một quầy nước giải khát ghi sổ ba ngày liên tiếp (số liệu giả định): ngày thứ nhất lãi $\dfrac34$ triệu đồng, ngày thứ hai lỗ $\dfrac56$ triệu đồng, ngày thứ ba lãi $\dfrac13$ triệu đồng. Hỏi sau ba ngày quầy lãi hay lỗ bao nhiêu nghìn đồng?

**Kiến thức:** lãi là số dương, lỗ là số âm; tổng ba số này là kết quả sau ba ngày; $1$ triệu đồng $=1000$ nghìn đồng.

**Các bước gợi ý**
1. Viết tổng $\dfrac34+\left(-\dfrac56\right)+\dfrac13$.
2. Quy đồng với mẫu số chung $12$.
3. Đổi kết quả từ triệu đồng ra nghìn đồng.

**Lời giải**

Nếu ghi cả ba ngày vào cùng một phép cộng, ta cần một cách để phân biệt khoản làm tiền tăng với khoản làm tiền giảm.

Gọi $S$ (triệu đồng) là tổng kết quả ba ngày, với lãi là số dương và lỗ là số âm. Ta có
$$S=\dfrac34+\left(-\dfrac56\right)+\dfrac13=\dfrac9{12}-\dfrac{10}{12}+\dfrac4{12}=\dfrac3{12}=\dfrac14.$$

Vì $S>0$ nên quầy lãi. Đổi ra nghìn đồng: $\dfrac14\cdot1000=250$.

Vậy sau ba ngày quầy lãi $250$ nghìn đồng.
:::

### Dạng 3. Lũy thừa với số mũ tự nhiên của một số hữu tỉ

Lũy thừa của số hữu tỉ có những quy tắc riêng, và dấu của cơ số quyết định dấu của kết quả.

:::example
Tìm số hữu tỉ $x$ (hoặc số tự nhiên $n$) biết:

a) $x^2=\dfrac{25}{36}$;

b) $x^3=-\dfrac{27}{64}$;

c) $\left(-\dfrac23\right)^n=\dfrac{16}{81}$.

**Kiến thức:** lũy thừa bậc chẵn của hai số đối nhau thì bằng nhau; lũy thừa bậc lẻ của số âm là số âm.

**Các bước gợi ý**
1. Câu a: $25=5^2$ và $36=6^2$; có hai số thoả mãn.
2. Câu b: $27=3^3$ và $64=4^3$; kết quả là số âm.
3. Câu c: viết ra các lũy thừa $\left(-\dfrac23\right)^1$, $\left(-\dfrac23\right)^2$, … cho đến khi gặp $\dfrac{16}{81}$.

**Lời giải**

a) Ta có $\dfrac{25}{36}=\left(\dfrac56\right)^2=\left(-\dfrac56\right)^2$. Vậy $x=\dfrac56$ hoặc $x=-\dfrac56$.

b) Ta có $-\dfrac{27}{64}=\left(-\dfrac34\right)^3$. Vậy $x=-\dfrac34$.

c) Ta có $\left(-\dfrac23\right)^1=-\dfrac23$, $\left(-\dfrac23\right)^2=\dfrac49$, $\left(-\dfrac23\right)^3=-\dfrac8{27}$ và $\left(-\dfrac23\right)^4=\dfrac{16}{81}$. Các lũy thừa sau có giá trị tuyệt đối nhỏ dần nên $n=4$ là số duy nhất thoả mãn. Vậy $n=4$.

**Đáp số.** a) $x=\pm\dfrac56$. b) $x=-\dfrac34$. c) $n=4$.
:::

### Dạng 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế

Quy tắc chuyển vế giúp bạn tìm ẩn gọn hơn, miễn là nhớ đổi dấu số hạng khi chuyển sang vế kia.

:::example
Tìm $x$, biết:

a) $\dfrac35\cdot x=-\dfrac9{10}$.

b) $x:\dfrac23-\dfrac12=\dfrac14$.

c) $\dfrac12-\left(x-\dfrac13\right)=\dfrac16$.

**Kiến thức:** thừa số chưa biết bằng tích chia cho thừa số đã biết; số bị chia bằng thương nhân số chia.

**Các bước gợi ý**
1. b) Chuyển $-\dfrac12$ sang vế phải để được $x:\dfrac23=\dfrac34$.
2. c) Bỏ ngoặc, đổi dấu, gộp số hạng rồi chuyển vế.

**Lời giải**

a) $x=-\dfrac9{10}:\dfrac35=-\dfrac9{10}\cdot\dfrac53=-\dfrac{45}{30}=-\dfrac32$.

b) Chuyển vế: $x:\dfrac23=\dfrac14+\dfrac12=\dfrac34$. Suy ra $x=\dfrac34\cdot\dfrac23=\dfrac12$.

c) Bỏ ngoặc: $\dfrac12-x+\dfrac13=\dfrac16$, tức là $\dfrac56-x=\dfrac16$. Chuyển vế: $-x=\dfrac16-\dfrac56=-\dfrac46$, nên $x=\dfrac23$.

Vậy a) $x=-\dfrac32$; b) $x=\dfrac12$; c) $x=\dfrac23$.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**So sánh số âm như số dương.**

**Dễ nhầm.** $-0{,}75>-0{,}7$ vì $0{,}75>0{,}7$.

**Vì sao?** Số âm càng xa $O$ về bên trái thì càng nhỏ.

**Sửa lại.** $-0{,}75<-0{,}7$.
:::

:::warning
**Cộng tử với tử, mẫu với mẫu.**

**Dễ nhầm.** $\dfrac12+\dfrac13=\dfrac25$.

**Vì sao?** $\dfrac25$ nhỏ hơn $\dfrac12$, trong khi ta vừa cộng thêm một số dương.

**Sửa lại.** $\dfrac36+\dfrac26=\dfrac56$.
:::

:::warning
**Nhầm dấu.**

**Dễ nhầm.** $(-2)^2=-4$, hoặc $-2^2=4$.

**Vì sao?** $(-2)^2$ nâng cả số $-2$ lên bình phương, còn $-2^2$ chỉ nâng số $2$ lên bình phương rồi mới lấy số đối.

**Sửa lại.** $(-2)^2=4$ và $-2^2=-4$.
:::

:::warning
**Cộng trước, nhân sau.**

**Dễ nhầm.** $\dfrac12+\dfrac13\cdot\dfrac32=\dfrac56\cdot\dfrac32$.

**Vì sao?** Phép nhân phải làm trước phép cộng khi không có ngoặc.

**Sửa lại.** $\dfrac12+\dfrac12=1$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Thử giải cùng một phép tính bằng phân số và bằng số thập phân nếu phân số viết được dưới dạng số thập phân hữu hạn. Đối chiếu hai kết quả để tìm chỗ nhầm dấu.

### Nhận biết

:::exercise Nhận biết
Tính:

a) $\left(\dfrac35\right)^2$;

b) $\left(-\dfrac12\right)^5$;

c) $(-0{,}4)^2$;

d) $(-1)^{2027}$.

::hint
**Kiến thức:** $\left(\dfrac ab\right)^n=\dfrac{a^n}{b^n}$; cơ số âm với số mũ chẵn cho kết quả dương, với số mũ lẻ cho kết quả âm.

**Các bước gợi ý**
1. Ở câu a và b, nâng cả tử và mẫu lên lũy thừa.
2. Ở câu d, số mũ $2027$ chẵn hay lẻ?

::solution
a) Ta có $\left(\dfrac35\right)^2=\dfrac{3^2}{5^2}=\dfrac9{25}$.

b) Số mũ $5$ lẻ nên kết quả âm: $\left(-\dfrac12\right)^5=\dfrac{(-1)^5}{2^5}=-\dfrac1{32}$.

c) Số mũ $2$ chẵn nên kết quả dương: $(-0{,}4)^2=0{,}4\cdot0{,}4=0{,}16$.

d) Số mũ $2027$ lẻ nên $(-1)^{2027}=-1$.

Vậy kết quả là $\dfrac9{25}$; $-\dfrac1{32}$; $0{,}16$; $-1$.
:::

:::exercise Nhận biết
Tính:

a) $-\dfrac23+\dfrac14$.

b) $\dfrac58-\dfrac7{12}$.

c) $-\dfrac7{10}-\dfrac1{15}$.

::hint
**Kiến thức:** quy đồng mẫu số, cộng hoặc trừ các tử, rồi rút gọn.

**Các bước gợi ý**
1. Mẫu số chung nhỏ nhất: a) $12$; b) $24$; c) $30$.
2. Cộng, trừ các tử rồi xem kết quả có rút gọn được không.

::solution
a) Mẫu số chung là $12$. Ta có $-\dfrac23+\dfrac14=-\dfrac8{12}+\dfrac3{12}=\dfrac{-8+3}{12}=-\dfrac5{12}$.

b) Mẫu số chung là $24$. Ta có $\dfrac58-\dfrac7{12}=\dfrac{15}{24}-\dfrac{14}{24}=\dfrac1{24}$.

c) Mẫu số chung là $30$. Ta có $-\dfrac7{10}-\dfrac1{15}=-\dfrac{21}{30}-\dfrac2{30}=-\dfrac{23}{30}$ (không rút gọn được vì $23$ là số nguyên tố).

Vậy a) $-\dfrac5{12}$; b) $\dfrac1{24}$; c) $-\dfrac{23}{30}$.
:::

### Thông hiểu

:::exercise Thông hiểu
Điền kí hiệu $\in$ hoặc $\notin$ vào chỗ trống:

a) $0\ldots\mathbb{N}$.

b) $-7\ldots\mathbb{N}$.

c) $-7\ldots\mathbb{Z}$.

d) $\dfrac34\ldots\mathbb{Z}$.

e) $\dfrac{-6}{-3}\ldots\mathbb{Z}$.

f) $-1{,}5\ldots\mathbb{Q}$.

::hint
**Kiến thức:** $\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}$; một số thuộc $\mathbb{Z}$ khi nó bằng một số nguyên.

**Các bước gợi ý**
1. Ở câu e), hãy tính $\dfrac{-6}{-3}$ trước khi kết luận.
2. Ở câu f), viết $-1{,}5$ thành phân số $\dfrac{-3}{2}$.

::solution
a) $0$ là số tự nhiên nên $0\in\mathbb{N}$.

b) $-7$ là số âm nên $-7\notin\mathbb{N}$.

c) $-7$ là số nguyên nên $-7\in\mathbb{Z}$.

d) $\dfrac34$ nằm giữa $0$ và $1$ nên không là số nguyên, tức $\dfrac34\notin\mathbb{Z}$.

e) Ta có $\dfrac{-6}{-3}=2$ nên $\dfrac{-6}{-3}\in\mathbb{Z}$.

f) Ta có $-1{,}5=\dfrac{-3}{2}$ nên $-1{,}5\in\mathbb{Q}$.

Vậy các kí hiệu cần điền lần lượt là $\in$; $\notin$; $\in$; $\notin$; $\in$; $\in$.

**Đáp số.** a) $\in$. b) $\notin$. c) $\in$. d) $\notin$. e) $\in$. f) $\in$.
:::

:::exercise Thông hiểu
Tính:

a) $\dfrac34-\dfrac12\cdot\dfrac23$.

b) $\dfrac12:\left(-\dfrac14\right)+3$.

c) $\left(-\dfrac12\right)^3+\dfrac34\cdot\dfrac13$.

d) $\dfrac56-\left(\dfrac12\right)^2:\dfrac32$.

::hint
**Kiến thức:** luỹ thừa trước, rồi nhân và chia, rồi cộng và trừ.

**Các bước gợi ý**
1. Gạch chân phép tính làm trước trong từng câu.
2. d) Tính $\left(\dfrac12\right)^2=\dfrac14$ rồi chia cho $\dfrac32$ trước khi trừ.

::solution
a) Nhân trước: $\dfrac12\cdot\dfrac23=\dfrac13$. Trừ: $\dfrac34-\dfrac13=\dfrac9{12}-\dfrac4{12}=\dfrac5{12}$.

b) Chia trước: $\dfrac12:\left(-\dfrac14\right)=\dfrac12\cdot(-4)=-2$. Cộng: $-2+3=1$.

c) Luỹ thừa: $\left(-\dfrac12\right)^3=-\dfrac18$. Nhân: $\dfrac34\cdot\dfrac13=\dfrac14$. Cộng: $-\dfrac18+\dfrac28=\dfrac18$.

d) Luỹ thừa: $\left(\dfrac12\right)^2=\dfrac14$. Chia: $\dfrac14:\dfrac32=\dfrac14\cdot\dfrac23=\dfrac16$. Trừ: $\dfrac56-\dfrac16=\dfrac46=\dfrac23$.

Vậy kết quả lần lượt là $\dfrac5{12}$; $1$; $\dfrac18$; $\dfrac23$.
:::

:::exercise Thông hiểu
Mỗi đơn vị của một trục số được chia thành $6$ phần bằng nhau. Điểm $M$ nằm bên phải gốc $O$ và cách $O$ năm phần; điểm $N$ nằm bên trái $O$ và cách $O$ tám phần.

a) Mỗi điểm $M$, $N$ biểu diễn số hữu tỉ nào?

b) Điểm $N$ nằm giữa hai số nguyên liên tiếp nào?

::hint
**Kiến thức:** mỗi phần dài $\dfrac16$ đơn vị; bên phải $O$ là số dương, bên trái $O$ là số âm.

**Các bước gợi ý**
1. Điểm $M$ cách $O$ năm phần nên biểu diễn $\dfrac56$.
2. Điểm $N$ cách $O$ tám phần về bên trái nên biểu diễn $-\dfrac86$; rút gọn rồi so sánh với $-1$ và $-2$ bằng cách quy đồng mẫu $6$.

::solution
a) Mỗi phần dài $\dfrac16$. Điểm $M$ cách $O$ năm phần về bên phải nên $M$ biểu diễn số $\dfrac56$.

Điểm $N$ cách $O$ tám phần về bên trái nên $N$ biểu diễn số $-\dfrac86=-\dfrac43$.

b) Ta có $-1=\dfrac{-6}{6}$, $-\dfrac43=\dfrac{-8}{6}$ và $-2=\dfrac{-12}{6}$. Vì $-12<-8<-6$ nên $-2<-\dfrac43<-1$.

Vậy $N$ biểu diễn $-\dfrac43$ và nằm giữa hai số nguyên $-2$ và $-1$.

**Đáp số.** a) $M$: $\dfrac56$; $N$: $-\dfrac43$. b) Giữa $-2$ và $-1$.
:::

### Vận dụng

:::exercise Vận dụng
Giả sử bạn Hà đọc một quyển sách trong ba ngày. Ngày thứ nhất đọc $\dfrac13$ số trang, ngày thứ hai đọc $\dfrac14$ số trang, ngày thứ ba đọc nốt $15$ trang. Hỏi quyển sách có bao nhiêu trang?

::hint
**Kiến thức:** ba phần đã đọc cộng lại bằng cả quyển sách.

**Các bước gợi ý**
1. Gọi $x$ là số trang, lập $x-\dfrac13x-\dfrac14x=15$.
2. Tính $1-\dfrac13-\dfrac14$ rồi tìm $x$.

::solution
Gọi $x$ là số trang của quyển sách. Ta có $x-\dfrac13x-\dfrac14x=15$, tức là $\left(1-\dfrac13-\dfrac14\right)x=15$.

Vì $1-\dfrac13-\dfrac14=\dfrac{12-4-3}{12}=\dfrac5{12}$ nên $\dfrac5{12}x=15$, suy ra $x=15:\dfrac5{12}=15\cdot\dfrac{12}5=36$.

Kiểm tra: $\dfrac13\cdot36=12$ trang, $\dfrac14\cdot36=9$ trang, và $12+9+15=36$.

Vậy quyển sách có $36$ trang.
:::

:::exercise Vận dụng
Giả sử nhiệt độ buổi sáng là $-\dfrac32\,^\circ\mathrm{C}$ và mỗi giờ sau đó tăng $\dfrac34\,^\circ\mathrm{C}$. Hỏi sau bao nhiêu giờ thì nhiệt độ đạt $3\,^\circ\mathrm{C}$?

::hint
**Kiến thức:** nhiệt độ sau $t$ giờ bằng nhiệt độ ban đầu cộng $t$ lần mức tăng mỗi giờ.

**Các bước gợi ý**
1. Lập đẳng thức $-\dfrac32+\dfrac34\cdot t=3$.
2. Chuyển $-\dfrac32$ sang vế phải rồi chia cho $\dfrac34$.

::solution
Sau $t$ giờ, nhiệt độ là $-\dfrac32+\dfrac34\cdot t$. Ta cần $-\dfrac32+\dfrac34\cdot t=3$.

Chuyển vế: $\dfrac34\cdot t=3+\dfrac32=\dfrac92$. Suy ra $t=\dfrac92:\dfrac34=\dfrac92\cdot\dfrac43=6$.

Kiểm tra: $-\dfrac32+\dfrac34\cdot6=-\dfrac32+\dfrac92=3$.

Vậy sau $6$ giờ nhiệt độ đạt $3\,^\circ\mathrm{C}$.
:::

:::exercise Vận dụng
Tính giá trị của biểu thức $A=\left(-\dfrac12\right)^3+\left(\dfrac23\right)^2$.

::hint
**Kiến thức:** tính từng lũy thừa trước, rồi cộng hai số hữu tỉ bằng cách quy đồng mẫu số.

**Các bước gợi ý**
1. $\left(-\dfrac12\right)^3=-\dfrac18$ và $\left(\dfrac23\right)^2=\dfrac49$.
2. Mẫu chung của $8$ và $9$ là $72$.

::solution
Ta có $\left(-\dfrac12\right)^3=\dfrac{(-1)^3}{2^3}=-\dfrac18$ và $\left(\dfrac23\right)^2=\dfrac{2^2}{3^2}=\dfrac49$.

Quy đồng mẫu số hai phân số với mẫu chung $72$:

$$A=-\dfrac18+\dfrac49=-\dfrac{9}{72}+\dfrac{32}{72}=\dfrac{23}{72}.$$

Vậy $A=\dfrac{23}{72}$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
a) Chứng minh rằng với mọi số nguyên dương $n$ ta có $\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$.

b) Tính $S=\dfrac1{1\cdot2}+\dfrac1{2\cdot3}+\dfrac1{3\cdot4}+\dfrac1{4\cdot5}+\dfrac1{5\cdot6}$.

::hint
**Kiến thức:** quy đồng hiệu hai phân số; $x+(-x)=0$.

**Các bước gợi ý**
1. a) Quy đồng vế phải với mẫu số chung $n(n+1)$.
2. b) Viết mỗi số hạng của $S$ thành hiệu hai phân số theo câu a), rồi gạch các cặp số đối nhau.

::solution
a) Quy đồng vế phải với mẫu số chung $n(n+1)$:
$$\dfrac1n-\dfrac1{n+1}=\dfrac{n+1}{n(n+1)}-\dfrac n{n(n+1)}=\dfrac{(n+1)-n}{n(n+1)}=\dfrac1{n(n+1)}.$$
Đây đúng là vế trái, nên đẳng thức được chứng minh.

b) Áp dụng câu a) với $n=1$, $2$, $3$, $4$, $5$, ta có
$$S=\left(1-\dfrac12\right)+\left(\dfrac12-\dfrac13\right)+\left(\dfrac13-\dfrac14\right)+\left(\dfrac14-\dfrac15\right)+\left(\dfrac15-\dfrac16\right).$$

Theo tính chất kết hợp và $x+(-x)=0$, các cặp $\dfrac12$, $\dfrac13$, $\dfrac14$, $\dfrac15$ triệt tiêu nhau, nên $S=1-\dfrac16=\dfrac56$.

Vậy $S=\dfrac56$.
:::

:::exercise Vận dụng cao
Tính $S=\frac1{1\cdot2}+\frac1{2\cdot3}+\cdots+\frac1{19\cdot20}$.
::hint
Viết mỗi số hạng thành hiệu hai phân số đơn giản.
::solution
Vì $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$ nên các số hạng giữa triệt tiêu. Còn $S=1-\frac1{20}=\frac{19}{20}$. Kiểm tra công thức bằng quy đồng mẫu.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Tập hợp các số hữu tỉ](lesson:set-of-rational-numbers)
- [Cộng, trừ, nhân, chia số hữu tỉ](lesson:rational-number-operations)
- [Lũy thừa với số mũ tự nhiên của một số hữu tỉ](lesson:powers-of-rational-numbers)
- [Thứ tự thực hiện các phép tính. Quy tắc chuyển vế](lesson:operations-and-transposition)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:g7-rational-numbers). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
