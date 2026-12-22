---
title: "Tính chia hết, số nguyên tố, ƯCLN và BCNN"
slug: tinh-chia-het-so-nguyen-to-ucln-va-bcnn-lop-6
grade: 6
chapter: g6-divisibility
description: "Toán lớp 6 • Tính chia hết, số nguyên tố, ƯCLN và BCNN. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Hai số nguyên tố có tổng bằng $31$. Bạn có thể tìm cả hai mà không cần thử lần lượt từng cặp không?

Bài toán nhỏ này có một lối tắt rất đẹp, và lối tắt ấy nằm ngay trong tính chẵn lẻ của các số nguyên tố. Cẩm nang này đi qua dấu hiệu chia hết, số nguyên tố, ước chung và bội chung, những công cụ giúp bạn nghĩ gọn thay vì thử từng trường hợp.

## Kiến thức cần nhớ

:::theorem Chia hết, ước và bội
Cho hai số tự nhiên $a$ và $b$ với $b\ne0$. Nếu có số tự nhiên $q$ để $a=b\times q$ thì ta nói $a$ **chia hết cho** $b$, viết $a\vdots b$. Khi đó $b$ là **ước** của $a$ và $a$ là **bội** của $b$. Nếu $a$ không chia hết cho $b$ thì viết $a\not\vdots b$.

Tập hợp các ước của $a$ kí hiệu là $\text{Ư}(a)$. Tập hợp các bội của $b$ kí hiệu là $\text{B}(b)$.
:::

:::theorem Dấu hiệu chia hết cho $2$ và cho $5$
- Số chia hết cho $2$ khi chữ số tận cùng là $0$, $2$, $4$, $6$, $8$ (số chẵn).
- Số chia hết cho $5$ khi chữ số tận cùng là $0$ hoặc $5$.
:::

:::theorem Dấu hiệu chia hết cho $3$ và cho $9$
- Số chia hết cho $3$ khi tổng các chữ số của nó chia hết cho $3$.
- Số chia hết cho $9$ khi tổng các chữ số của nó chia hết cho $9$.
- Số chia hết cho $9$ thì chia hết cho $3$.
:::

:::definition Số nguyên tố, hợp số
- **Số nguyên tố** là số tự nhiên lớn hơn $1$, chỉ có hai ước là $1$ và chính nó.
- **Hợp số** là số tự nhiên lớn hơn $1$, có nhiều hơn hai ước.
:::

:::definition Phân tích ra thừa số nguyên tố
Phân tích một số tự nhiên lớn hơn $1$ ra thừa số nguyên tố là viết số đó thành một tích các thừa số nguyên tố. Các thừa số giống nhau được viết gọn dưới dạng luỹ thừa.
:::

:::theorem Quy tắc tìm ƯCLN
Muốn tìm ƯCLN của hai hay nhiều số lớn hơn $1$, ta làm như sau:
1. Phân tích mỗi số ra thừa số nguyên tố.
2. Chọn ra các thừa số nguyên tố **chung**.
3. Lập tích các thừa số đã chọn, mỗi thừa số lấy với **số mũ nhỏ nhất** của nó. Tích đó là ƯCLN phải tìm.
:::

:::theorem Quy tắc tìm BCNN
Muốn tìm BCNN của hai hay nhiều số lớn hơn $1$, ta làm như sau:
1. Phân tích mỗi số ra thừa số nguyên tố.
2. Chọn ra các thừa số nguyên tố **chung và riêng**.
3. Lập tích các thừa số đã chọn, mỗi thừa số lấy với **số mũ lớn nhất** của nó. Tích đó là BCNN phải tìm.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Quan hệ chia hết và tính chất. Dấu hiệu chia hết

Dấu hiệu chia hết giúp bạn trả lời nhanh mà không cần thực hiện phép chia, nhất là với những số lớn.

:::example
Trong các số $1827$; $5142$; $7305$; $2468$, số nào chia hết cho $3$? Số nào chia hết cho $9$?

**Kiến thức:** tính tổng các chữ số.

**Các bước gợi ý**
1. Tính tổng chữ số từng số.
2. Xét tổng có chia hết cho $3$, cho $9$ không.

**Lời giải**

$1827$: $1+8+2+7=18$, chia hết cho $3$ và $9$. $5142$: tổng $12$, chia hết cho $3$, không chia hết cho $9$. $7305$: tổng $15$, chia hết cho $3$, không chia hết cho $9$. $2468$: tổng $20$, không chia hết cho $3$ và $9$.

**Đáp số.** Chia hết cho $3$: $1827$, $5142$, $7305$; chia hết cho $9$: $1827$.
:::

### Dạng 2. Số nguyên tố

Bạn dùng dạng này khi cần nhận ra số nguyên tố hay phân tích một số ra thừa số nguyên tố.

:::example
Biết $100=2^2\cdot5^2$. Hãy viết tất cả các ước của $100$.

**Kiến thức:** mỗi ước là tích một luỹ thừa của $2$ với một luỹ thừa của $5$.

**Các bước gợi ý**
1. Luỹ thừa của $2$ có thể là $1$, $2$, $4$; của $5$ có thể là $1$, $5$, $25$.
2. Lập bảng nhân $3\times3$.

**Lời giải**

Mỗi ước của $100$ có dạng (một trong $1$, $2$, $4$) nhân (một trong $1$, $5$, $25$).

Nhân lần lượt, ta được các ước: $1$; $5$; $25$; $2$; $10$; $50$; $4$; $20$; $100$.

Vậy $100$ có $9$ ước là $1$; $2$; $4$; $5$; $10$; $20$; $25$; $50$; $100$.
:::

### Dạng 3. Ước chung. Ước chung lớn nhất

Khi đề hỏi chia đều nhiều nhóm đồ vật thành phần bằng nhau, ước chung lớn nhất thường là chìa khóa.

:::example
Tìm $\text{ƯCLN}(36,60,84)$ rồi suy ra tập hợp các ước chung của ba số đó.

**Kiến thức:** các ước chung là các ước của ƯCLN.

**Các bước gợi ý**
1. Phân tích ba số ra thừa số nguyên tố.
2. Tìm ƯCLN, rồi liệt kê các ước của ƯCLN.

**Lời giải**

Ta có $36=2^2\cdot3^2$, $60=2^2\cdot3\cdot5$ và $84=2^2\cdot3\cdot7$.

Các thừa số chung là $2$ (số mũ nhỏ nhất là $2$) và $3$ (số mũ nhỏ nhất là $1$).

Do đó $\text{ƯCLN}(36,60,84)=2^2\cdot3=12$.

Các ước chung là các ước của $12$, gồm $1$; $2$; $3$; $4$; $6$; $12$.

Vậy $\text{ƯC}(36,60,84)=\{1;2;3;4;6;12\}$.

**Đáp số.** $\text{ƯCLN}=12$; $\text{ƯC}=\{1;2;3;4;6;12\}$.
:::

### Dạng 4. Bội chung. Bội chung nhỏ nhất

Bội chung nhỏ nhất xuất hiện khi hai việc lặp lại theo chu kì khác nhau và ta muốn biết lúc nào chúng trùng nhau.

:::example
Tìm $\text{BCNN}(10,12,15)$ rồi viết các bội chung của ba số đó nhỏ hơn $200$.

**Kiến thức:** các bội chung là các bội của BCNN.

**Các bước gợi ý**
1. Phân tích ba số ra thừa số nguyên tố và tìm BCNN.
2. Nhân BCNN với $0$, $1$, $2$, … cho đến khi vượt quá $200$.

**Lời giải**

Ta có $10=2\cdot5$, $12=2^2\cdot3$ và $15=3\cdot5$.

Các thừa số chung và riêng là $2$, $3$, $5$ với số mũ lớn nhất lần lượt là $2$, $1$, $1$.

Do đó $\text{BCNN}(10,12,15)=2^2\cdot3\cdot5=60$.

Các bội của $60$ nhỏ hơn $200$ là $0$; $60$; $120$; $180$.

Vậy $\text{BCNN}(10,12,15)=60$ và các bội chung nhỏ hơn $200$ là $0$; $60$; $120$; $180$.

**Đáp số.** $\text{BCNN}=60$; $0$; $60$; $120$; $180$.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Cho rằng $0$ không là bội.**

**Dễ nhầm.** $0$ không phải bội của $7$.

**Vì sao?** $0=7\times0$.

**Sửa lại.** $0$ là bội của mọi số khác $0$.
:::

:::warning
**Cho rằng $1$ là số nguyên tố.**

**Dễ nhầm.** "Các số nguyên tố nhỏ hơn $10$ là $1$, $2$, $3$, $5$, $7$."

**Vì sao?** $1$ chỉ có một ước.

**Sửa lại.** $2$, $3$, $5$, $7$.
:::

:::warning
**Lấy cả thừa số không chung.**

**Dễ nhầm.** $\text{ƯCLN}(48,72,120)=2^3\cdot3\cdot5=120$.

**Vì sao?** Thừa số $5$ không có trong $48$ và $72$.

**Sửa lại.** $2^3\cdot3=24$.
:::

:::warning
**Nhầm BCNN với ƯCLN.**

**Dễ nhầm.** $\text{BCNN}(12,18)=6$.

**Vì sao?** $6$ nhỏ hơn cả $12$, không thể là bội của $12$.

**Sửa lại.** $\text{BCNN}(12,18)=36$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Khi đề nói “chia đều”, hãy hỏi mình đang tìm số nhóm hay số phần trong mỗi nhóm. Thử chia ngược lại để xem có dư không.

### Nhận biết

:::exercise Nhận biết
Viết tập hợp $\text{Ư}(20)$ và tập hợp các bội của $5$ nhỏ hơn $30$.

::hint
**Kiến thức:** ước của $20$ là số mà $20$ chia hết; bội của $5$ là $5\times q$.

**Các bước gợi ý**
1. Tìm các cặp thừa số có tích $20$.
2. Liệt kê $0$, $5$, $10$, ... cho tới khi chạm $30$.

::solution
$\text{Ư}(20)=\{1;2;4;5;10;20\}$. Các bội của $5$ nhỏ hơn $30$ là $\{0;5;10;15;20;25\}$.

**Đáp số.** $\text{Ư}(20)=\{1;2;4;5;10;20\}$; $\{0;5;10;15;20;25\}$.
:::

:::exercise Nhận biết
Trong các số $2$; $15$; $23$; $27$; $31$; $49$, số nào là số nguyên tố?

::hint
**Kiến thức:** số nguyên tố chỉ có hai ước là $1$ và chính nó.

**Các bước gợi ý**
1. Dùng dấu hiệu chia hết cho $3$, $5$ để loại nhanh.
2. Với số còn lại, thử chia cho $7$.

::solution
Ta có $15=3\cdot5$; $27=3\cdot9$; $49=7\cdot7$. Do đó $15$, $27$, $49$ là hợp số.

Các số $2$, $23$, $31$ chỉ có hai ước là $1$ và chính nó.

Vậy các số nguyên tố là $2$; $23$; $31$.
:::

### Thông hiểu

:::exercise Thông hiểu
Tìm $\text{ƯC}(12,18)$ bằng cách liệt kê các ước, rồi cho biết $\text{ƯCLN}(12,18)$.

::hint
**Kiến thức:** ước chung là số có mặt trong cả hai tập hợp ước.

**Các bước gợi ý**
1. Viết $\text{Ư}(12)$ và $\text{Ư}(18)$.
2. Chọn các số chung, rồi lấy số lớn nhất.

::solution
Ta có $\text{Ư}(12)=\{1;2;3;4;6;12\}$ và $\text{Ư}(18)=\{1;2;3;6;9;18\}$.

Các số có mặt ở cả hai tập hợp là $1$, $2$, $3$, $6$.

Vậy $\text{ƯC}(12,18)=\{1;2;3;6\}$ và $\text{ƯCLN}(12,18)=6$.
:::

:::exercise Thông hiểu
Tìm BCNN của:

a) $15$ và $20$;

b) $28$ và $42$.

::hint
**Kiến thức:** lấy các thừa số chung và riêng, mỗi thừa số với số mũ lớn nhất.

**Các bước gợi ý**
1. Phân tích mỗi số ra thừa số nguyên tố.
2. Nhân các thừa số đã chọn.

::solution
a) Ta có $15=3\cdot5$ và $20=2^2\cdot5$.

Các thừa số chung và riêng là $2$, $3$, $5$ với số mũ lớn nhất lần lượt là $2$, $1$, $1$.

Do đó $\text{BCNN}(15,20)=2^2\cdot3\cdot5=60$.

b) Ta có $28=2^2\cdot7$ và $42=2\cdot3\cdot7$.

Các thừa số chung và riêng là $2$, $3$, $7$ với số mũ lớn nhất lần lượt là $2$, $1$, $1$.

Do đó $\text{BCNN}(28,42)=2^2\cdot3\cdot7=84$.

Vậy $\text{BCNN}(15,20)=60$ và $\text{BCNN}(28,42)=84$.
:::

:::exercise Thông hiểu
Có $36$ học sinh xếp thành các hàng đều nhau, mỗi hàng ít nhất $2$ bạn và có ít nhất $2$ hàng. Có bao nhiêu cách xếp?

::hint
**Kiến thức:** số bạn mỗi hàng là ước của $36$; có ít nhất $2$ hàng nên mỗi hàng nhiều nhất $18$ bạn.

**Các bước gợi ý**
1. Đề cho biết gì? Hỏi gì?
2. Tìm $\text{Ư}(36)$.
3. Giữ các ước từ $2$ đến $18$.

::solution
$\text{Ư}(36)=\{1;2;3;4;6;9;12;18;36\}$. Số bạn mỗi hàng nằm trong $\{2;3;4;6;9;12;18\}$, vậy có $7$ cách xếp.

**Đáp số.** $7$ cách.
:::

### Vận dụng

:::exercise Vận dụng
Dùng BCNN của các mẫu làm mẫu chung, hãy tính:

a) $\dfrac{3}{8}+\dfrac{5}{12}$;

b) $\dfrac{7}{10}-\dfrac{4}{15}$.

::hint
**Kiến thức:** quy đồng mẫu với mẫu chung là BCNN của các mẫu.

**Các bước gợi ý**
1. Tìm BCNN của hai mẫu.
2. Tìm thừa số phụ của mỗi mẫu, quy đồng rồi cộng hoặc trừ các tử.

::solution
a) Ta có $8=2^3$ và $12=2^2\cdot3$, nên $\text{BCNN}(8,12)=2^3\cdot3=24$.

Vì $24:8=3$ và $24:12=2$, ta có
$$\dfrac{3}{8}+\dfrac{5}{12}=\dfrac{9}{24}+\dfrac{10}{24}=\dfrac{19}{24}.$$

b) Ta có $10=2\cdot5$ và $15=3\cdot5$, nên $\text{BCNN}(10,15)=2\cdot3\cdot5=30$.

Vì $30:10=3$ và $30:15=2$, ta có
$$\dfrac{7}{10}-\dfrac{4}{15}=\dfrac{21}{30}-\dfrac{8}{30}=\dfrac{13}{30}.$$

Vậy kết quả là $\dfrac{19}{24}$ và $\dfrac{13}{30}$.
:::

:::exercise Vận dụng
Một đội đồng diễn có $48$ bạn nam và $60$ bạn nữ. Thầy giáo muốn xếp đội thành các hàng dọc, mỗi hàng có số nam như nhau và số nữ như nhau. Có thể xếp được nhiều nhất bao nhiêu hàng? Khi đó mỗi hàng có bao nhiêu nam, bao nhiêu nữ?

::hint
**Kiến thức:** số hàng phải là ước chung của $48$ và $60$; "nhiều nhất" dẫn đến ƯCLN.

**Các bước gợi ý**
1. Gọi số hàng là $h$; nêu điều kiện của $h$.
2. Tìm $\text{ƯCLN}(48,60)$, rồi tính số nam, số nữ mỗi hàng.

::solution
Gọi số hàng là $h$. Vì số nam và số nữ chia đều vào các hàng nên $h$ là ước chung của $48$ và $60$. Đề hỏi $h$ lớn nhất, nên $h=\text{ƯCLN}(48,60)$.

Ta có $48=2^4\cdot3$ và $60=2^2\cdot3\cdot5$.

Do đó $\text{ƯCLN}(48,60)=2^2\cdot3=12$, tức là $h=12$.

Mỗi hàng có $48:12=4$ (bạn nam) và $60:12=5$ (bạn nữ).

Vậy xếp được nhiều nhất $12$ hàng, mỗi hàng $4$ bạn nam và $5$ bạn nữ.
:::

:::exercise Vận dụng
Dùng ba chữ số $0$, $4$, $5$, mỗi chữ số dùng đúng một lần, lập các số có ba chữ số. Trong các số lập được, số nào chia hết cho $5$? Các số đó có chia hết cho $9$ không?

::hint
**Kiến thức:** chữ số hàng trăm khác $0$; số chia hết cho $5$ tận cùng $0$ hoặc $5$.

**Các bước gợi ý**
1. Liệt kê các số có ba chữ số.
2. Chọn các số tận cùng $0$ hoặc $5$.
3. Xét tổng các chữ số.

::solution
Các số lập được là $405$, $450$, $504$, $540$. Chia hết cho $5$: $405$, $450$, $540$ ($504$ tận cùng $4$ nên không). Tổng các chữ số của mọi số đều là $4+0+5=9$ nên tất cả đều chia hết cho $9$.

**Đáp số.** $405$, $450$, $540$; có, tất cả đều chia hết cho $9$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Tổng của hai số nguyên tố bằng $31$. Tìm hai số đó.

::hint
**Kiến thức:** tổng của hai số lẻ là số chẵn; $2$ là số nguyên tố chẵn duy nhất.

**Các bước gợi ý**
1. Vì $31$ là số lẻ, một trong hai số phải là số chẵn.
2. Số nguyên tố chẵn là số nào? Tìm số còn lại và kiểm tra.

::solution

Nếu bắt đầu bằng cách liệt kê, ta phải thử khá nhiều cặp. Tính chẵn lẻ của tổng sẽ giúp thu hẹp ngay những khả năng cần xét.

Nếu cả hai số đều lẻ thì tổng của chúng là số chẵn, trái với $31$ là số lẻ.

Do đó một trong hai số là số chẵn. Số nguyên tố chẵn duy nhất là $2$.

Suy ra số còn lại là $31-2=29$, và $29$ là số nguyên tố.

Vậy hai số cần tìm là $2$ và $29$.
:::

:::exercise Vận dụng cao
Tìm số tự nhiên nhỏ nhất lớn hơn 200, khi chia cho 12, 18 và 30 đều dư 5.
::hint
Bớt 5 rồi tìm bội chung.
::solution
Phân tích $12=2^2\cdot3$, $18=2\cdot3^2$ và $30=2\cdot3\cdot5$. Lấy số mũ cao nhất của từng thừa số nguyên tố.

BCNN$(12,18,30)=180$. Số cần tìm có dạng $180k+5$. Với $k=1$ được 185, chưa đủ; $k=2$ được 365. Kiểm tra: $365=12\cdot30+5=18\cdot20+5=30\cdot12+5$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Quan hệ chia hết và tính chất. Dấu hiệu chia hết](lesson:divisibility-and-properties)
- [Số nguyên tố](lesson:prime-numbers)
- [Ước chung. Ước chung lớn nhất](lesson:highest-common-factor)
- [Bội chung. Bội chung nhỏ nhất](lesson:lowest-common-multiple)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:g6-divisibility). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
