---
title: "Đa thức nhiều biến và các phép tính"
slug: da-thuc-nhieu-bien-va-cac-phep-tinh-lop-8
grade: 8
chapter: g8-polynomials
description: "Toán lớp 8 • Đa thức nhiều biến và các phép tính. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Ở bài luyện thứ chín, biểu thức $E$ có cả $x^2$, $xy$ và $y^2$. Thế mà thay bất kì cặp số nào vào cũng cho cùng một kết quả. Làm sao nhận ra điều đó trước khi thử số?

Bí quyết nằm ở việc thu gọn đa thức trước khi thay số. Cẩm nang này giúp bạn làm việc với đơn thức, đa thức nhiều biến và các phép tính với chúng một cách gọn gàng.

## Kiến thức cần nhớ

:::definition Đơn thức
**Đơn thức** là biểu thức chỉ gồm một số, hoặc một biến, hoặc một tích của các số và các biến (các biến có số mũ là số tự nhiên).
:::

:::definition Đơn thức thu gọn, hệ số, phần biến, bậc
Đơn thức **thu gọn** là đơn thức chỉ gồm một số nhân với các lũy thừa của các biến, và mỗi biến chỉ xuất hiện một lần.

Trong đơn thức thu gọn $-5x^2y$:
- số $-5$ là **hệ số**;
- $x^2y$ là **phần biến**;
- **bậc** của đơn thức là tổng các số mũ của các biến: $2+1=3$.
:::

:::definition Đơn thức đồng dạng
Hai đơn thức có hệ số khác $0$ và có **cùng phần biến** gọi là **đơn thức đồng dạng**.

Muốn cộng (trừ) các đơn thức đồng dạng, ta cộng (trừ) các hệ số và giữ nguyên phần biến.
:::

:::theorem Nhân hai đơn thức
Muốn nhân hai đơn thức, ta nhân các hệ số với nhau và nhân các phần biến với nhau (với cùng một biến thì cộng các số mũ):
$$(a\,x^m y^n)\cdot(b\,x^p y^q)=ab\,x^{m+p}y^{n+q}.$$
:::

:::definition Đơn thức
**Đơn thức** là biểu thức gồm một số, hoặc một biến, hoặc tích của các số và các biến (mỗi biến có thể có số mũ nguyên dương).

Trong đơn thức thu gọn, số đứng trước gọi là **hệ số**, phần còn lại gọi là **phần biến**. **Bậc của đơn thức** (khác $0$) là tổng số mũ của tất cả các biến. Số thực khác $0$ là đơn thức bậc $0$.
:::

:::definition Đa thức
**Đa thức** là tổng của những đơn thức. Mỗi đơn thức trong tổng gọi là một **hạng tử** của đa thức. Hạng tử chỉ là một số gọi là **hạng tử tự do**.

**Thu gọn đa thức** là cộng các hạng tử đồng dạng. **Bậc của đa thức** là bậc cao nhất của các hạng tử trong dạng thu gọn.
:::

:::theorem Nhân đơn thức với đa thức
Muốn nhân một đơn thức với một đa thức, ta nhân đơn thức đó với từng hạng tử của đa thức rồi cộng các tích với nhau:
$$A(B+C-D)=AB+AC-AD.$$
:::

:::theorem Nhân đa thức với đa thức
Muốn nhân một đa thức với một đa thức, ta nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích với nhau:
$$(A+B)(C+D)=AC+AD+BC+BD.$$
Sau đó ta thu gọn bằng cách cộng các hạng tử đồng dạng.
:::

:::definition Chia hết
Cho hai đơn thức $A$ và $B$ ($B\neq0$). Ta nói $A$ **chia hết** cho $B$ nếu mỗi biến của $B$ đều là biến của $A$ với số mũ không lớn hơn số mũ trong $A$. Khi đó thương $A:B$ là một đơn thức.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Đơn thức

Bạn dùng dạng này khi cần đọc hệ số, phần biến và bậc của một đơn thức.

:::example
Cho đơn thức $-4x^3yz^2$. Hãy cho biết:

a) hệ số của đơn thức;

b) phần biến của đơn thức;

c) bậc của đơn thức.

**Kiến thức:** hệ số là số đứng đầu; bậc là tổng các số mũ (nhớ $y=y^1$).

**Các bước gợi ý**
1. Tìm số đứng đầu.
2. Viết phần biến còn lại.
3. Cộng các số mũ $3$, $1$, $2$.

**Lời giải**

Đơn thức $-4x^3yz^2$ đã được thu gọn, gồm một số (hệ số) nhân với các luỹ thừa của các biến khác nhau.

a) Hệ số của đơn thức là số đứng trước các biến, tức là $-4$.

b) Phần biến của đơn thức gồm các biến cùng số mũ của chúng, tức là $x^3yz^2$.

c) Bậc của đơn thức là tổng các số mũ của các biến: $3+1+2=6$ (biến $y$ có số mũ $1$).

Vậy hệ số là $-4$, phần biến là $x^3yz^2$ và bậc là $6$.
:::

### Dạng 2. Đa thức. Phép cộng và phép trừ đa thức

Cộng trừ đa thức thực chất là gom các hạng tử đồng dạng, nên hãy sắp xếp chúng trước khi tính.

:::example
Cho $M=x^2+2xy-y^2$ và $N=3x^2-xy+2y^2$. Tính $M+N$ và $M-N$.

**Kiến thức:** cộng, trừ đa thức hai biến cũng làm như đa thức một biến.

**Các bước gợi ý**
1. Cộng các hạng tử cùng phần biến $x^2$, $xy$, $y^2$.
2. Với $M-N$, đổi dấu các hạng tử của $N$.

**Lời giải**

Cộng hai đa thức: bỏ dấu ngoặc rồi nhóm các hạng tử đồng dạng.
$$\begin{aligned}M+N&=(x^2+2xy-y^2)+(3x^2-xy+2y^2)\\&=(x^2+3x^2)+(2xy-xy)+(-y^2+2y^2)\\&=4x^2+xy+y^2.\end{aligned}$$

Trừ hai đa thức: bỏ dấu ngoặc có dấu $-$ đứng trước nên đổi dấu mọi hạng tử trong ngoặc.
$$\begin{aligned}M-N&=(x^2+2xy-y^2)-(3x^2-xy+2y^2)\\&=x^2+2xy-y^2-3x^2+xy-2y^2\\&=(x^2-3x^2)+(2xy+xy)+(-y^2-2y^2)\\&=-2x^2+3xy-3y^2.\end{aligned}$$

Vậy $M+N=4x^2+xy+y^2$ và $M-N=-2x^2+3xy-3y^2$.
:::

### Dạng 3. Phép nhân đa thức. Phép chia đa thức cho đơn thức

Khi nhân đa thức hay chia cho đơn thức, bạn đi lần lượt từng hạng tử để không bỏ sót.

:::example
Thực hiện phép chia:

a) $12x^3y^2:(-4xy)$.

b) $(15x^4y^3-10x^2y^2+5xy):(5xy)$.

c) $(8x^3-4x^2+6x):(2x)$.

**Kiến thức:** chia hệ số, chia lũy thừa cùng biến ($x^m:x^n=x^{m-n}$); chia đa thức cho đơn thức thì chia từng hạng tử.

**Các bước gợi ý**
1. Chia hệ số cho hệ số.
2. Chia các lũy thừa cùng biến rồi cộng các thương.

**Lời giải**

Áp dụng quy tắc chia đơn thức cho đơn thức (chia các hệ số, rồi chia các luỹ thừa cùng cơ số) và chia đa thức cho đơn thức (chia từng hạng tử cho đơn thức đó).

a) Ta có
$$12x^3y^2:(-4xy)=\left(12:(-4)\right)\cdot\left(x^3:x\right)\cdot\left(y^2:y\right)=-3x^2y.$$

b) Chia từng hạng tử cho $5xy$:
$$\begin{aligned}(15x^4y^3-10x^2y^2+5xy):(5xy)&=15x^4y^3:(5xy)-10x^2y^2:(5xy)+5xy:(5xy)\\&=3x^3y^2-2xy+1.\end{aligned}$$

c) Chia từng hạng tử cho $2x$:
$$(8x^3-4x^2+6x):(2x)=8x^3:(2x)-4x^2:(2x)+6x:(2x)=4x^2-2x+3.$$

Vậy a) $-3x^2y$; b) $3x^3y^2-2xy+1$; c) $4x^2-2x+3$.
:::

### Dạng 4. Nhận biết đơn thức

Trước khi tính, bạn nên nhận ra biểu thức nào là đơn thức và biểu thức nào thì không.

:::example
Trong các biểu thức $5$, $-x^2y$, $2x+3$, $\dfrac{4}{y}$, $\dfrac{1}{3}xy^2$, biểu thức nào là đơn thức?

**Lời giải**

Ta kiểm tra từng biểu thức xem nó có phải là số, biến hoặc tích của số và biến không:

- $5$ là một số, nên là đơn thức.
- $-x^2y$ là tích của $-1$ và các biến, nên là đơn thức.
- $2x+3$ có phép cộng, nên không là đơn thức.
- $\dfrac{4}{y}$ có biến ở mẫu, nên không là đơn thức.
- $\dfrac{1}{3}xy^2$ là tích của số $\dfrac13$ và các biến, nên là đơn thức.

Vậy có ba đơn thức: $5$, $-x^2y$ và $\dfrac{1}{3}xy^2$.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Cho rằng $x+y$ là đơn thức.** Nhiều bạn viết: $x+y$ là đơn thức. Chỗ này sai vì đơn thức chỉ có phép nhân giữa số và biến, không có phép cộng. Đúng là $x+y$ không phải đơn thức.
:::

:::warning
**Không đổi dấu khi bỏ ngoặc có dấu trừ.**

**Dễ nhầm.** $(x^2-3x)-(2x^2-x)=x^2-3x-2x^2-x$.

**Vì sao?** Dấu $-$ trước ngoặc tác động lên cả $2x^2$ và $-x$.

**Sửa lại.** $x^2-3x-2x^2+x=-x^2-2x$.
:::

:::warning
**Sai dấu khi nhân với số âm.**

**Dễ nhầm.** $-2x(x-3)=-2x^2-6x$.

**Vì sao?** $(-2x)\cdot(-3)=+6x$.

**Sửa lại.** $-2x(x-3)=-2x^2+6x$.
:::

:::warning
**Tính bậc bằng cách nhân số mũ.** Bạn dễ viết bậc của $x^2y^3$ là $2\cdot3=6$. Nhưng bậc là tổng các số mũ, nên đúng là $2+3=5$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Khi thu gọn, hãy che các hệ số và nhìn phần biến trước. Chỉ những hạng tử có phần biến giống hệt nhau mới gộp được.

### Nhận biết

:::exercise Nhận biết
Tìm hệ số và bậc của các đơn thức sau:

a) $6x^3y^2$.

b) $-x^2yz$.

c) $15$.

::hint
**Kiến thức:** bậc của đơn thức là tổng số mũ của các biến; số khác $0$ có bậc $0$.

**Các bước gợi ý**
1. Viết đơn thức dưới dạng "số nhân phần biến".
2. Cộng các số mũ.

::solution
a) Hệ số $6$, bậc $3+2=5$.

b) Hệ số $-1$, bậc $2+1+1=4$.

c) Hệ số $15$, bậc $0$.

Vậy a) $6$ và $5$; b) $-1$ và $4$; c) $15$ và $0$.
:::

:::exercise Nhận biết
Thực hiện phép nhân:

a) $3x^2(2x-5)$.

b) $-2xy(x^2-3y+1)$.

c) $\dfrac12x(4x^2-6x+2)$.

::hint
**Kiến thức:** nhân đơn thức với từng hạng tử của đa thức; $x^m\cdot x^n=x^{m+n}$.

**Các bước gợi ý**
1. Nhân đơn thức với hạng tử thứ nhất, thứ hai, thứ ba.
2. Chú ý dấu của từng tích.

::solution
Áp dụng quy tắc nhân đơn thức với đa thức: $A(B+C)=AB+AC$.

a) Nhân $3x^2$ với từng hạng tử trong ngoặc:
$$3x^2(2x-5)=3x^2\cdot2x-3x^2\cdot5=6x^3-15x^2.$$

b) Nhân $-2xy$ với từng hạng tử trong ngoặc:
$$\begin{aligned}-2xy(x^2-3y+1)&=-2xy\cdot x^2+(-2xy)(-3y)+(-2xy)\cdot1\\&=-2x^3y+6xy^2-2xy.\end{aligned}$$

c) Nhân $\dfrac12x$ với từng hạng tử trong ngoặc:
$$\frac12x(4x^2-6x+2)=\frac12x\cdot4x^2-\frac12x\cdot6x+\frac12x\cdot2=2x^3-3x^2+x.$$

Vậy a) $6x^3-15x^2$; b) $-2x^3y+6xy^2-2xy$; c) $2x^3-3x^2+x$.
:::

### Thông hiểu

:::exercise Thông hiểu
Trong các biểu thức $-3$, $x^2y$, $x-2y$, $\dfrac{5}{x}$, $\dfrac{2}{3}ab$, $y^3$, biểu thức nào là đơn thức?

::hint
**Kiến thức:** đơn thức là số, biến, hoặc tích của số và các biến.

**Các bước gợi ý**
1. Xem biểu thức có phép cộng, trừ không.
2. Xem có biến nào ở mẫu không.

::solution
Đơn thức là biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc tích của các số và các biến (kể cả luỹ thừa với số mũ tự nhiên của biến).

Biểu thức $-3$ là một số nên là đơn thức.

Biểu thức $x^2y$ là tích của các biến nên là đơn thức.

Biểu thức $x-2y$ có phép trừ nên không là đơn thức.

Biểu thức $\dfrac{5}{x}$ có biến ở mẫu nên không là đơn thức.

Biểu thức $\dfrac23ab$ là tích của một số và các biến nên là đơn thức.

Biểu thức $y^3$ là luỹ thừa của một biến nên là đơn thức.

Vậy các đơn thức là $-3$, $x^2y$, $\dfrac23ab$, $y^3$.
:::

:::exercise Thông hiểu
Tính:

a) $6xy^2+(-2xy^2)+xy^2$.

b) $9x^3y-4x^3y-x^3y$.

::hint
**Kiến thức:** các đơn thức đồng dạng: cộng, trừ các hệ số và giữ nguyên phần biến.

**Các bước gợi ý**
1. Kiểm tra các đơn thức có cùng phần biến.
2. Tính tổng đại số các hệ số.

::solution
Các đơn thức trong mỗi câu đồng dạng (cùng phần biến), nên ta cộng, trừ các hệ số và giữ nguyên phần biến.

a) Ta có
$$6xy^2+(-2xy^2)+xy^2=(6-2+1)xy^2=5xy^2.$$

b) Ta có
$$9x^3y-4x^3y-x^3y=(9-4-1)x^3y=4x^3y.$$

Vậy a) kết quả là $5xy^2$; b) kết quả là $4x^3y$.
:::

:::exercise Thông hiểu
Cho $A=2x^2-3x+5$ và $B=-x^2+4x-1$. Tính $A+B$ và $A-B$.

::hint
**Kiến thức:** $A-B=A+(-B)$; bỏ ngoặc có dấu $-$ thì đổi dấu.

**Các bước gợi ý**
1. Viết $A+B$ rồi nhóm các hạng tử đồng dạng.
2. Viết $A-B$, đổi dấu các hạng tử của $B$, rồi nhóm.

::solution
Cộng hai đa thức: bỏ dấu ngoặc rồi nhóm các hạng tử đồng dạng.
$$\begin{aligned}A+B&=(2x^2-3x+5)+(-x^2+4x-1)\\&=(2x^2-x^2)+(-3x+4x)+(5-1)\\&=x^2+x+4.\end{aligned}$$

Trừ hai đa thức: khi bỏ dấu ngoặc có dấu $-$ đứng trước, ta đổi dấu mọi hạng tử trong ngoặc.
$$\begin{aligned}A-B&=(2x^2-3x+5)-(-x^2+4x-1)\\&=2x^2-3x+5+x^2-4x+1\\&=(2x^2+x^2)+(-3x-4x)+(5+1)\\&=3x^2-7x+6.\end{aligned}$$

Vậy $A+B=x^2+x+4$ và $A-B=3x^2-7x+6$.
:::

### Vận dụng

:::exercise Vận dụng
Giả sử một cửa hàng bán mỗi ngày $(2x+5)$ kg gạo với giá $(x+3)$ nghìn đồng một ki-lô-gam. Viết đa thức biểu thị doanh thu một ngày (nghìn đồng), rồi tính khi $x=10$.

::hint
**Kiến thức:** doanh thu $=$ số ki-lô-gam $\times$ giá một ki-lô-gam.

**Các bước gợi ý**
1. Nhân hai đa thức.
2. Thay $x=10$.

::solution
Doanh thu là $(2x+5)(x+3)=2x^2+6x+5x+15=2x^2+11x+15$ (nghìn đồng).

Khi $x=10$, doanh thu là $2\cdot100+11\cdot10+15=325$ (nghìn đồng). (Kiểm tra: $25\cdot13=325$.)

Vậy doanh thu là $2x^2+11x+15$ nghìn đồng, và bằng $325$ nghìn đồng khi $x=10$.
:::

:::exercise Vận dụng
Tìm lỗi sai trong lời giải của bạn Hà rồi sửa lại.

a) $4x^2+3x^2=7x^4$.

b) $(-2x)\cdot(3x^2)=-6x^2$.

c) Bậc của đơn thức $5x^3y$ là $3$.

::hint
**Kiến thức:** cộng đơn thức đồng dạng giữ nguyên phần biến; nhân đơn thức thì cộng số mũ; bậc là tổng các số mũ.

**Các bước gợi ý**
1. Xem mỗi câu dùng đúng quy tắc nào.
2. Thử lại bằng cách thay $x=2$.

::solution
Ta kiểm tra từng bước làm của bạn Hà bằng các quy tắc về đơn thức.

a) Quy tắc: khi cộng các đơn thức đồng dạng, ta cộng các hệ số và giữ nguyên phần biến. Bạn Hà đã sai ở phần biến (viết $x^4$). Lời giải đúng là
$$4x^2+3x^2=(4+3)x^2=7x^2.$$
Thử với $x=2$: $4\cdot4+3\cdot4=16+12=28$ và $7\cdot4=28$.

b) Quy tắc: khi nhân các luỹ thừa cùng cơ số, ta cộng các số mũ. Bạn Hà đã sai ở số mũ vì $x\cdot x^2=x^{1+2}=x^3$. Lời giải đúng là
$$(-2x)\cdot(3x^2)=(-2\cdot3)\cdot x^3=-6x^3.$$

c) Bậc của đơn thức là tổng các số mũ của các biến. Bạn Hà đã quên số mũ của $y$ (bằng $1$). Lời giải đúng là bậc của $5x^3y$ bằng $3+1=4$.

Vậy bạn Hà sai ở cả ba câu; kết quả đúng là a) $7x^2$; b) $-6x^3$; c) bậc $4$.
:::

:::exercise Vận dụng
Tìm đa thức $C$ sao cho $C+(x^2-2xy)=3x^2+xy-y^2$.

::hint
**Kiến thức:** nếu $C+B=A$ thì $C=A-B$.

**Các bước gợi ý**
1. Viết $C=(3x^2+xy-y^2)-(x^2-2xy)$.
2. Bỏ ngoặc (đổi dấu) rồi thu gọn.

::solution
Từ $C+(x^2-2xy)=3x^2+xy-y^2$, muốn tìm $C$ ta lấy tổng trừ đi số hạng đã biết:
$$C=(3x^2+xy-y^2)-(x^2-2xy).$$

Bỏ dấu ngoặc có dấu $-$ đứng trước (đổi dấu mọi hạng tử trong ngoặc) rồi nhóm các hạng tử đồng dạng:
$$\begin{aligned}C&=3x^2+xy-y^2-x^2+2xy\\&=(3x^2-x^2)+(xy+2xy)-y^2\\&=2x^2+3xy-y^2.\end{aligned}$$

Vậy $C=2x^2+3xy-y^2$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Chứng minh rằng giá trị của biểu thức
$$E=(4x^2-3xy+y^2+7)+(-x^2+2xy-3y^2)-(3x^2-xy-2y^2)$$
không phụ thuộc vào $x$ và $y$.

::hint
**Kiến thức:** thu gọn đa thức; nếu mọi hạng tử chứa biến triệt tiêu thì còn lại một số.

**Các bước gợi ý**
1. Bỏ ngoặc, đổi dấu ở ngoặc thứ ba.
2. Nhóm các hạng tử cùng phần biến $x^2$, $xy$, $y^2$.

::solution

Hãy nhìn dấu trừ trước ngoặc cuối. Chỉ cần bỏ sót một lần đổi dấu là các hạng tử đồng dạng sẽ không còn triệt tiêu hết.

Ta có $E=4x^2-3xy+y^2+7-x^2+2xy-3y^2-3x^2+xy+2y^2$. Nhóm các hạng tử đồng dạng:
$$\begin{aligned} E&=(4x^2-x^2-3x^2)+(-3xy+2xy+xy)+(y^2-3y^2+2y^2)+7\\ &=0+0+0+7=7. \end{aligned}$$
Vậy $E=7$ với mọi $x$, $y$, nên giá trị của $E$ không phụ thuộc vào $x$ và $y$.
:::

:::exercise Vận dụng cao
Cho $x+y=7$ và $(2x-y)(x+3y)-(x-y)(2x+5y)=42$. Tìm $x,y$.
::hint
Khai triển, gom các hạng tử đồng dạng.
::solution
Vế trái bằng $2xy+2y^2=2y(x+y)=14y$. Vậy $y=3,x=4$. Kiểm tra: $x+y=7$ và $5\cdot13-1\cdot23=42$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Đơn thức](lesson:monomials)
- [Đa thức. Phép cộng và phép trừ đa thức](lesson:polynomials-several-variables)
- [Phép nhân đa thức. Phép chia đa thức cho đơn thức](lesson:g8-multiplying-polynomials)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:g8-polynomials). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
