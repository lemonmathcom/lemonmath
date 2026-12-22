---
title: "Biểu thức đại số và đa thức một biến"
slug: bieu-thuc-dai-so-va-da-thuc-mot-bien-lop-7
grade: 7
chapter: g7-algebraic-expressions
description: "Toán lớp 7 • Biểu thức đại số và đa thức một biến. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Biết thể tích hộp là $x^3+6x^2+8x$ cm³, chiều cao $x$ cm và chiều rộng $x+2$ cm, bạn tìm chiều dài bằng cách nào?

Để đi ngược từ thể tích về chiều dài, bạn cần biết cách viết, cộng, nhân và chia những biểu thức có chữ. Cẩm nang này đi lần lượt qua từng việc ấy, bắt đầu từ biểu thức đại số giản dị nhất.

## Kiến thức cần nhớ

:::definition Biểu thức đại số
Biểu thức đại số là biểu thức gồm các số, các chữ (đại diện cho các số, gọi là **biến**) và các dấu phép tính cộng, trừ, nhân, chia, luỹ thừa, có thể có dấu ngoặc. Khi thay các chữ bằng số, ta tính được **giá trị của biểu thức**.
:::

:::definition Bậc, hệ số cao nhất, hệ số tự do
Cho một đa thức đã thu gọn và sắp xếp theo luỹ thừa giảm dần.
- **Bậc** của đa thức là số mũ lớn nhất của biến.
- **Hệ số cao nhất** là hệ số của hạng tử có số mũ lớn nhất.
- **Hệ số tự do** là hạng tử không chứa biến (hệ số của $x^0$).
:::

:::definition Nghiệm của đa thức
Số $a$ gọi là **nghiệm** của đa thức $P(x)$ nếu $P(a)=0$.
:::

:::theorem Quy tắc cộng, trừ đa thức
- Muốn **cộng** hai đa thức, ta bỏ dấu ngoặc, rồi gộp các hạng tử đồng dạng (cùng luỹ thừa của biến) bằng cách cộng các hệ số.
- Muốn **trừ** đa thức $A$ cho đa thức $B$, ta viết $A-(B)$, bỏ ngoặc bằng cách **đổi dấu mọi hạng tử của $B$**, rồi gộp các hạng tử đồng dạng.
:::

:::theorem Quy tắc nhân đa thức
- **Đơn thức với đơn thức:** nhân các hệ số và nhân các luỹ thừa của biến, $ax^m\cdot bx^n=ab\,x^{m+n}$.
- **Đơn thức với đa thức:** nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích, $A(B+C)=AB+AC$.
- **Đa thức với đa thức:** nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích, sau đó gộp các hạng tử đồng dạng.
:::

:::definition Phép chia đa thức
Cho hai đa thức $A$ (số bị chia) và $B$ (số chia) với $B\neq0$. Khi chia $A$ cho $B$, ta tìm được đa thức $Q$ (**thương**) và đa thức $R$ (**số dư**) sao cho
$$A=B\cdot Q+R,$$
trong đó $R=0$ hoặc bậc của $R$ nhỏ hơn bậc của $B$. Nếu $R=0$, ta nói $A$ **chia hết** cho $B$ và phép chia là phép chia hết; nếu $R\neq0$, đó là phép chia có dư.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Biểu thức đại số. Đa thức một biến

Bạn dùng dạng này khi cần nhận ra bậc, hệ số và nghiệm của một đa thức trước khi tính toán.

:::example
Cho đa thức $P(x)=x^3-2x^2+x-2$.

a) Tính $P(0)$, $P(1)$ và $P(2)$.

b) Trong các số $0$, $1$, $2$, số nào là nghiệm của $P(x)$?

**Kiến thức:** $a$ là nghiệm của $P(x)$ khi $P(a)=0$.

**Các bước gợi ý**
1. a) Thay lần lượt $x=0$, $x=1$, $x=2$ vào $P(x)$.
2. b) So sánh từng giá trị với $0$.

**Lời giải**

a) Ta có $P(0)=-2$. Ta có $P(1)=1-2+1-2=-2$. Ta có $P(2)=8-8+2-2=0$.

b) Chỉ có $P(2)=0$, còn $P(0)=-2\neq0$ và $P(1)=-2\neq0$.

Vậy $x=2$ là nghiệm của $P(x)$; hai số $0$ và $1$ không phải nghiệm.

**Đáp số.** a) $-2$; $-2$; $0$; b) $x=2$.
:::

### Dạng 2. Phép cộng và phép trừ đa thức một biến. Phép nhân đa thức một biến

Khi cộng, trừ hay nhân đa thức, việc sắp xếp theo lũy thừa giảm dần giúp bạn ít sót hạng tử hơn hẳn.

:::example
Tính:

a) $(x-2)(x^2+2x+4)$.

b) $(2x+3)(x-1)$.

**Kiến thức:** nhân từng hạng tử của đa thức này với từng hạng tử của đa thức kia, rồi gộp các hạng tử đồng dạng.

**Các bước gợi ý**
1. a) Có $6$ tích; hai cặp hạng tử sẽ triệt tiêu nhau.
2. b) Có $4$ tích; gộp $-2x$ và $3x$.

**Lời giải**

Để nhân hai đa thức, ta nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích lại.

a) Ta có
$$(x-2)(x^2+2x+4)=x^3+2x^2+4x-2x^2-4x-8.$$

Gộp các hạng tử đồng dạng:
$$x^3+(2x^2-2x^2)+(4x-4x)-8=x^3-8.$$

b) Ta có
$$(2x+3)(x-1)=2x^2-2x+3x-3=2x^2+x-3.$$

Vậy a) kết quả là $x^3-8$; b) kết quả là $2x^2+x-3$.
:::

### Dạng 3. Phép chia đa thức một biến

Phép chia đa thức trông giống phép chia số quen thuộc, nên bạn cứ đặt tính theo cột và đi từng bước một.

:::example
Thực hiện các phép chia sau và viết kết quả dưới dạng $A=B\cdot Q+R$:

a) $(x^2+3x+5):(x+1)$.

b) $(x^3+x^2-4x+5):(x-1)$.

**Kiến thức:** phép chia có dư dừng khi bậc của số dư nhỏ hơn bậc của số chia.

**Các bước gợi ý**
1. a) Hai bước chia, số dư là một số.
2. b) Ba bước chia; chú ý dấu khi trừ.

**Lời giải**

a) Bước 1: $x^2:x=x$; $x(x+1)=x^2+x$; $(x^2+3x)-(x^2+x)=2x$, hạ $5$ xuống được $2x+5$. Bước 2: $2x:x=2$; $2(x+1)=2x+2$; $(2x+5)-(2x+2)=3$. Số dư là $3$, có bậc $0$ nhỏ hơn bậc $1$ của số chia. Vậy $x^2+3x+5=(x+1)(x+2)+3$.

b) Bước 1: $x^3:x=x^2$; $x^2(x-1)=x^3-x^2$; $(x^3+x^2)-(x^3-x^2)=2x^2$, hạ $-4x$ xuống được $2x^2-4x$. Bước 2: $2x^2:x=2x$; $2x(x-1)=2x^2-2x$; $(2x^2-4x)-(2x^2-2x)=-2x$, hạ $5$ xuống được $-2x+5$. Bước 3: $-2x:x=-2$; $-2(x-1)=-2x+2$; $(-2x+5)-(-2x+2)=3$. Vậy $x^3+x^2-4x+5=(x-1)(x^2+2x-2)+3$.

**Đáp số.** a) thương $x+2$, dư $3$; b) thương $x^2+2x-2$, dư $3$.
:::

### Dạng 4. Viết biểu thức đại số

Dạng này nối Toán với đời sống: từ một tình huống bằng lời, ta viết ra biểu thức có chữ.

:::example
Một mảnh đất hình chữ nhật có chiều dài hơn chiều rộng $4$ m. Gọi chiều rộng là $x$ (m).

a) Viết biểu thức biểu thị chu vi và diện tích của mảnh đất.

b) Tính chu vi và diện tích khi $x=6$.

**Lời giải**

a) Chiều dài là $x+4$ (m). Chu vi là $2\cdot(x+x+4)=2(2x+4)=4x+8$ (m). Diện tích là $x(x+4)$ (m²).

b) Thay $x=6$ vào các biểu thức, ta được chu vi $4\cdot6+8=32$ (m) và diện tích $6\cdot(6+4)=60$ (m²).

Vậy a) chu vi $4x+8$, diện tích $x(x+4)$; b) khi $x=6$ thì chu vi là $32$ m, diện tích là $60$ m².
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Tìm bậc khi chưa thu gọn.**

**Dễ nhầm.** $x^3-x^3+2x$ có bậc $3$.

**Vì sao?** Hai hạng tử $x^3$ triệt tiêu nhau.

**Sửa lại.** Thu gọn thành $2x$, bậc $1$.
:::

:::warning
**Quên đổi dấu khi trừ đa thức.**

**Dễ nhầm.** $(2x^2+3x)-(x^2-3x)=2x^2+3x-x^2-3x=x^2$.

**Vì sao?** Dấu trừ trước ngoặc đổi dấu cả hai hạng tử bên trong, nên $-(-3x)=+3x$.

**Sửa lại.** $2x^2+3x-x^2+3x=x^2+6x$.
:::

:::warning
**Chia từng hạng tử cho hạng tử đầu của số chia.**

**Dễ nhầm.** $(x^2+7x+10):(x+2)=x^2:x+7x:x+10:2=x+7+5$.

**Vì sao?** Quy tắc chia từng hạng tử chỉ dùng khi số chia là đơn thức, còn $x+2$ có hai hạng tử.

**Sửa lại.** Đặt phép chia từng bước, được $x+5$.
:::

:::warning
**Sai dấu khi bình phương số âm.**

**Dễ nhầm.** $3\cdot(-2)^2=-12$.

**Vì sao?** $(-2)^2=(-2)(-2)=4$, không phải $-4$.

**Sửa lại.** $3\cdot4=12$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Thay $x=0$ rồi $x=1$ vào biểu thức ban đầu và kết quả thu gọn. Nếu có lần cho hai giá trị khác nhau, hãy kiểm tra lại các hệ số.

### Nhận biết

:::exercise Nhận biết
Thực hiện các phép chia sau:

a) $20x^6:(5x^2)$.

b) $(-18x^4):(6x)$.

c) $15x^3:(-5x^3)$.

::hint
**Kiến thức:** $ax^m:bx^n=\dfrac ab\,x^{m-n}$.

**Các bước gợi ý**
1. Chia hệ số cho hệ số.
2. Lấy số mũ của số bị chia trừ số mũ của số chia.

::solution
a) Ta có $20:5=4$ và $x^6:x^2=x^4$, nên $20x^6:(5x^2)=4x^4$.

b) Ta có $(-18):6=-3$ và $x^4:x=x^3$, nên $(-18x^4):(6x)=-3x^3$.

c) Ta có $15:(-5)=-3$ và $x^3:x^3=1$, nên $15x^3:(-5x^3)=-3$.

Vậy a) $4x^4$; b) $-3x^3$; c) $-3$.
:::

:::exercise Nhận biết
Cho $A=4x^2-3x+7$ và $B=x^2+5x-2$. Tính $A+B$ và $A-B$.

::hint
**Kiến thức:** cộng thì gộp hạng tử đồng dạng; trừ thì đổi dấu mọi hạng tử của $B$.

**Các bước gợi ý**
1. Gộp $4x^2+x^2$, $-3x+5x$ và $7-2$.
2. Với $A-B$, viết $-x^2-5x+2$ sau khi bỏ ngoặc.

::solution
Để cộng hay trừ hai đa thức, ta bỏ dấu ngoặc rồi nhóm các hạng tử đồng dạng (cùng bậc) với nhau.

Ta có
$$A+B=(4x^2+x^2)+(-3x+5x)+(7-2)=5x^2+2x+5.$$

Ta có
$$\begin{aligned}A-B&=4x^2-3x+7-x^2-5x+2\\&=(4x^2-x^2)+(-3x-5x)+(7+2)\\&=3x^2-8x+9.\end{aligned}$$

Vậy $A+B=5x^2+2x+5$ và $A-B=3x^2-8x+9$.
:::

### Thông hiểu

:::exercise Thông hiểu
Một rạp chiếu phim bán vé người lớn giá $40$ nghìn đồng và vé trẻ em giá $25$ nghìn đồng. Một nhóm có $a$ người lớn và $b$ trẻ em.

a) Viết biểu thức biểu thị tổng số tiền vé của nhóm.

b) Tính tổng số tiền khi $a=3$, $b=2$.

::hint
**Kiến thức:** tiền vé bằng số vé nhân với giá một vé.

**Các bước gợi ý**
1. a) Tiền vé người lớn là $40a$, tiền vé trẻ em là $25b$.
2. b) Thay $a=3$, $b=2$ vào biểu thức vừa viết.

::solution
a) Tiền vé người lớn là $40a$ (nghìn đồng), tiền vé trẻ em là $25b$ (nghìn đồng). Tổng số tiền là $40a+25b$ (nghìn đồng).

b) Thay $a=3$, $b=2$, ta được $40\cdot3+25\cdot2=120+50=170$.

Vậy a) tổng số tiền là $40a+25b$ nghìn đồng; b) khi $a=3$, $b=2$ thì nhóm phải trả $170$ nghìn đồng.
:::

:::exercise Thông hiểu
Cho đa thức $A(x)=3x+2x^2-x^3+x^2-4-2x$.

a) Thu gọn $A(x)$ và sắp xếp theo luỹ thừa giảm dần.

b) Cho biết bậc, hệ số cao nhất và hệ số tự do của $A(x)$.

::hint
**Kiến thức:** gộp các hạng tử có cùng luỹ thừa của biến.

**Các bước gợi ý**
1. a) Gộp $2x^2+x^2$ và $3x-2x$.
2. b) Đọc từ đa thức đã sắp xếp.

::solution
a) Ta có $A(x)=-x^3+(2x^2+x^2)+(3x-2x)-4=-x^3+3x^2+x-4$.

b) Số mũ lớn nhất là $3$, nên bậc là $3$. Hệ số cao nhất là $-1$. Hệ số tự do là $-4$.

Vậy $A(x)=-x^3+3x^2+x-4$, bậc $3$, hệ số cao nhất $-1$, hệ số tự do $-4$.
:::

:::exercise Thông hiểu
Thực hiện phép chia $(x^3+2x^2-x-2):(x+2)$.

::hint
**Kiến thức:** sau bước đầu, kết quả của phép trừ có thể bị mất một hạng tử.

**Các bước gợi ý**
1. Chia $x^3$ cho $x$, nhân với $x+2$ rồi trừ; hạng tử $2x^2$ triệt tiêu.
2. Hạ hạng tử tiếp theo xuống và tiếp tục.

::solution
Bước 1: $x^3:x=x^2$; $x^2(x+2)=x^3+2x^2$; $(x^3+2x^2)-(x^3+2x^2)=0$, hạ $-x$ xuống được $-x$, rồi hạ $-2$ xuống được $-x-2$.

Bước 2: $-x:x=-1$; $-1\cdot(x+2)=-x-2$; $(-x-2)-(-x-2)=0$.

Số dư bằng $0$. Vậy $(x^3+2x^2-x-2):(x+2)=x^2-1$.

Kiểm tra: $(x+2)(x^2-1)=x^3-x+2x^2-2=x^3+2x^2-x-2$, đúng.

**Đáp số.** $x^2-1$.
:::

### Vận dụng

:::exercise Vận dụng
Thực hiện phép chia $(x^4-16):(x-2)$.

::hint
**Kiến thức:** viết thêm các hạng tử thiếu: $x^4-16=x^4+0x^3+0x^2+0x-16$.

**Các bước gợi ý**
1. Mỗi bước, hạng tử của thương tăng thêm một bậc theo thứ tự giảm dần.
2. Có $4$ bước chia.

::solution
Viết $x^4-16=x^4+0x^3+0x^2+0x-16$.

Bước 1: $x^4:x=x^3$; $x^3(x-2)=x^4-2x^3$; hiệu là $2x^3$, hạ $0x^2$ được $2x^3+0x^2$. Bước 2: $2x^3:x=2x^2$; $2x^2(x-2)=2x^3-4x^2$; hiệu là $4x^2$, hạ $0x$ được $4x^2+0x$. Bước 3: $4x^2:x=4x$; $4x(x-2)=4x^2-8x$; hiệu là $8x$, hạ $-16$ được $8x-16$. Bước 4: $8x:x=8$; $8(x-2)=8x-16$; hiệu bằng $0$.

Vậy $(x^4-16):(x-2)=x^3+2x^2+4x+8$.

Kiểm tra: $(x-2)(x^3+2x^2+4x+8)=x^4+2x^3+4x^2+8x-2x^3-4x^2-8x-16=x^4-16$, đúng.

**Đáp số.** $x^3+2x^2+4x+8$.
:::

:::exercise Vận dụng
Một hộp hình hộp chữ nhật có thể tích $(x^3+6x^2+8x)$ cm³ và chiều cao $x$ cm. Đáy hộp là hình chữ nhật có chiều rộng $(x+2)$ cm.

a) Tìm biểu thức diện tích đáy.

b) Tìm biểu thức chiều dài đáy.

c) Tính chiều dài đáy khi $x=2$.

::hint
**Kiến thức:** thể tích bằng diện tích đáy nhân chiều cao; diện tích đáy bằng chiều dài nhân chiều rộng.

**Các bước gợi ý**
1. a) Chia thể tích cho chiều cao $x$.
2. b) Chia diện tích đáy cho $x+2$.

::solution

Hãy làm ngược quá trình tính thể tích. Mỗi lần chia cho một kích thước đã biết, ta loại được một thừa số.

a) Diện tích đáy bằng thể tích chia cho chiều cao: $(x^3+6x^2+8x):x=x^2+6x+8$ (cm²).

b) Chiều dài đáy bằng diện tích đáy chia cho chiều rộng $x+2$. Bước 1: $x^2:x=x$; $x(x+2)=x^2+2x$; $(x^2+6x+8)-(x^2+2x)=4x+8$. Bước 2: $4x:x=4$; $4(x+2)=4x+8$; hiệu bằng $0$. Vậy chiều dài đáy là $x+4$ (cm).

c) Khi $x=2$, chiều dài đáy là $2+4=6$ (cm). Kiểm tra: thể tích là $8+24+16=48$ (cm³) và $4\cdot6\cdot2=48$.

Vậy a) $x^2+6x+8$ (cm²); b) $x+4$ (cm); c) $6$ cm.
:::

:::exercise Vận dụng
(Ôn lại phép nhân và cộng đa thức.) Thực hiện phép chia $(x^3-2x^2+x+4):(x-2)$, rồi kiểm tra kết quả bằng phép nhân.

::hint
**Kiến thức:** $A=B\cdot Q+R$.

**Các bước gợi ý**
1. Chia xong bước đầu, kết quả của phép trừ chỉ còn $x+4$.
2. Nhân $(x-2)$ với thương rồi cộng số dư.

::solution
Bước 1: $x^3:x=x^2$; $x^2(x-2)=x^3-2x^2$; $(x^3-2x^2)-(x^3-2x^2)=0$, hạ $x$ và $4$ xuống được $x+4$ (hạng tử bậc nhất của thương bằng $0$). Bước 2: $x:x=1$; $1\cdot(x-2)=x-2$; $(x+4)-(x-2)=6$. Số dư là $6$, có bậc $0$ nhỏ hơn bậc của số chia.

Thương là $x^2+1$ và số dư là $6$. Kiểm tra: $(x-2)(x^2+1)=x^3+x-2x^2-2=x^3-2x^2+x-2$ và $x^3-2x^2+x-2+6=x^3-2x^2+x+4$, đúng.

Vậy $x^3-2x^2+x+4=(x-2)(x^2+1)+6$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
a) Chứng tỏ đa thức $x^2+4$ không có nghiệm.

b) Tìm nghiệm của đa thức $(x-1)(x+2)$.

::hint
**Kiến thức:** bình phương của mọi số đều không âm; tích hai số bằng $0$ khi một trong hai số bằng $0$.

**Các bước gợi ý**
1. a) So sánh $x^2$ với $0$ rồi suy ra $x^2+4$.
2. b) Cho từng thừa số bằng $0$.

::solution
a) Với mọi số $x$ ta có $x^2\geq0$, nên $x^2+4\geq4>0$. Vậy giá trị của $x^2+4$ luôn khác $0$, tức là đa thức không có nghiệm.

b) Tích $(x-1)(x+2)$ bằng $0$ khi $x-1=0$ hoặc $x+2=0$, tức là $x=1$ hoặc $x=-2$. Ta thấy khi $x=1$ thì $(1-1)(1+2)=0$, và khi $x=-2$ thì $(-2-1)(-2+2)=0$.

Vậy a) đa thức $x^2+4$ không có nghiệm; b) hai nghiệm là $x=1$ và $x=-2$.
:::

:::exercise Vận dụng cao
Cho $P(x)=ax^2+bx+3$, biết $P(2)=15$ và $P(-2)=7$. Tìm $a,b$ và tính $P(3)$.
::hint
Cộng và trừ hai đẳng thức để lần lượt khử các hạng tử.
::solution
Ta có $4a+2b=12$, $4a-2b=4$. Cộng được $8a=16$, nên $a=2$; suy ra $b=2$. Vậy $P(3)=27$. Kiểm tra: $P(2)=15$, $P(-2)=7$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Biểu thức đại số. Đa thức một biến](lesson:algebraic-expressions)
- [Phép cộng và phép trừ đa thức một biến. Phép nhân đa thức một biến](lesson:g7-add-subtract-polynomials)
- [Phép chia đa thức một biến](lesson:dividing-polynomials)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:g7-algebraic-expressions) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
