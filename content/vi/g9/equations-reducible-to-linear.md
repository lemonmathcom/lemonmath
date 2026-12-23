---
title: Phương trình quy về phương trình bậc nhất một ẩn
description: Giải phương trình tích (ax+b)(cx+d)=0 và phương trình chứa ẩn ở mẫu bằng cách đưa về phương trình bậc nhất một ẩn, có đối chiếu điều kiện xác định.
minutes: 20
---

:::goals
- Giải phương trình tích $(ax+b)(cx+d)=0$, và đưa một phương trình về dạng tích bằng cách phân tích đa thức thành nhân tử.
- Tìm điều kiện xác định của phương trình chứa ẩn ở mẫu.
- Giải phương trình chứa ẩn ở mẫu và loại các giá trị không thoả mãn điều kiện xác định.
:::

Khi giải phương trình $x^2=3x$, An làm rất nhanh. “Chia hai vế cho $x$, ta được $x=3$.” Bình lại bảo An còn thiếu một nghiệm. Bạn thử thay $x=0$ vào phương trình ban đầu xem sao. Đẳng thức $0^2=3\cdot0$ đúng, nên $0$ cũng là nghiệm. Vậy An đã bỏ sót nghiệm này ở bước nào?

Thoạt nhìn, $x^2=3x$ không có dạng bậc nhất. Liệu ta có thể **quy về** những phương trình bậc nhất quen thuộc mà vẫn giữ đủ nghiệm không? Ta sẽ thử với hai dạng thường gặp là phương trình tích và phương trình chứa ẩn ở mẫu.

## Phương trình tích

### Khám phá: khi nào một tích bằng $0$?

Hãy nhìn vài phép nhân $5\cdot0=0$, $0\cdot(-7)=0$, còn $2\cdot3=6\neq0$. Hai phép nhân đầu có một thừa số bằng không, phép nhân thứ ba thì không. Một tích bằng $0$ chỉ khi có ít nhất một thừa số bằng $0$. Đó là chìa khoá để giải phương trình mà vế trái là một tích và vế phải bằng $0$. Ta gọi phương trình như vậy là **phương trình tích**.

:::theorem Cách giải phương trình tích
$$(ax+b)(cx+d)=0\iff ax+b=0\ \text{ hoặc }\ cx+d=0.$$
Giải hai phương trình bậc nhất rồi lấy **tất cả** các nghiệm tìm được.
:::

:::example Phương trình tích
Giải phương trình $(2x-6)(x+4)=0$.

**Lời giải.** Tích bằng $0$ khi một trong hai thừa số bằng $0$:

$$2x-6=0\iff x=3;\qquad x+4=0\iff x=-4.$$

Vậy phương trình có hai nghiệm $x=3$ và $x=-4$.
:::

Không phải phương trình nào cũng có sẵn dạng tích. Khi chưa có, ta chuyển mọi số hạng sang vế trái rồi phân tích thành nhân tử (như ở lớp 8). Ví dụ dưới đây dùng cách này để trả lời câu hỏi của An và Bình.

:::example Trả lời câu hỏi của An và Bình
Giải phương trình $x^2=3x$.

**Lời giải.** Chuyển $3x$ sang vế trái rồi đặt nhân tử chung $x$:

$$x^2-3x=0\iff x(x-3)=0\iff x=0\ \text{ hoặc }\ x=3.$$

Vậy phương trình có hai nghiệm $x=0$ và $x=3$. An bỏ sót nghiệm $x=0$, vì không được chia hai vế cho $x$ khi $x$ có thể bằng $0$.
:::

:::example Có nhân tử chung ở hai vế
Giải phương trình $(x-1)(2x+1)=(x-1)(x+4)$.

**Lời giải.** Chuyển vế phải sang vế trái và đặt nhân tử chung $x-1$:

$$\begin{aligned} (x-1)(2x+1)-(x-1)(x+4)&=0\\ (x-1)(2x+1-x-4)&=0\\ (x-1)(x-3)&=0. \end{aligned}$$

Vậy phương trình có hai nghiệm $x=1$ và $x=3$.
:::

## Phương trình chứa ẩn ở mẫu

Hai bạn Hoà và Bình đạp xe cùng một lúc. Trong cùng khoảng thời gian, Hoà đi được $12$ km, còn Bình đi được $18$ km. Bình đi nhanh hơn Hoà $4$ km/h. Gọi vận tốc của Hoà là $x$ (km/h). Thời gian bằng quãng đường chia cho vận tốc, và thời gian của hai bạn bằng nhau, nên ta có phương trình
$$\frac{12}{x}=\frac{18}{x+4}.$$
Lần này ẩn nằm ở **mẫu**. Chỗ này cần cẩn thận vì một phân thức chỉ có nghĩa khi mẫu khác $0$. Vì vậy, trước khi giải, ta phải hỏi ẩn được phép nhận những giá trị nào.

:::definition Điều kiện xác định
**Điều kiện xác định** của một phương trình chứa ẩn ở mẫu là điều kiện để **tất cả** các mẫu trong phương trình đều khác $0$. Nghiệm của phương trình phải thoả mãn điều kiện này.
:::

:::note Các bước giải phương trình chứa ẩn ở mẫu
1. Tìm điều kiện xác định (không mẫu nào được bằng không).
2. Quy đồng mẫu hai vế rồi khử mẫu.
3. Giải phương trình vừa nhận được.
4. Đối chiếu với điều kiện xác định, loại giá trị không thoả mãn rồi kết luận.
Bước đầu và bước cuối là hai bước dễ bị bỏ quên nhất.
:::

:::example Bài toán đạp xe
Giải phương trình $\dfrac{12}{x}=\dfrac{18}{x+4}$ và trả lời bài toán.

**Lời giải.** Điều kiện xác định: $x\neq0$ và $x\neq-4$. Nhân hai vế với mẫu chung $x(x+4)$:

$$12(x+4)=18x\iff 12x+48=18x\iff 6x=48\iff x=8.$$

Giá trị $x=8$ thoả mãn điều kiện xác định. Vậy Hoà đi với vận tốc $8$ km/h, Bình đi với vận tốc $12$ km/h.
:::

Bước đối chiếu điều kiện không phải để cho đủ thủ tục. Có khi phương trình sau khi khử mẫu cho ra một giá trị làm mẫu bằng $0$, và giá trị đó phải bị loại. Ví dụ sau cho thấy điều đó.

:::example Phải loại một giá trị
Giải phương trình $\dfrac{x}{x-2}-\dfrac{1}{x}=\dfrac{2}{x(x-2)}$.

**Lời giải.** Điều kiện xác định: $x\neq0$ và $x\neq2$. Nhân hai vế với mẫu chung $x(x-2)$:

$$x^2-(x-2)=2\iff x^2-x=0\iff x(x-1)=0\iff x=0\ \text{ hoặc }\ x=1.$$

Giá trị $x=0$ không thoả mãn điều kiện xác định nên bị loại. Vậy phương trình có một nghiệm $x=1$.

**Kiểm tra.** Với $x=1$: vế trái $\dfrac{1}{-1}-1=-2$, vế phải $\dfrac{2}{1\cdot(-1)}=-2$.
:::

:::graph Điều kiện xác định và nghiệm trên trục số
alt: Trục số với hai điểm rỗng tại 0 và 2 là các giá trị bị loại, và một điểm tô đậm tại 1 là nghiệm
x: -2..4
y: -1..1
segment: (-2, 0) (4, 0)
open: (0, 0) "0" below
open: (2, 0) "2" below
point: (1, 0) "1" above
:::

:::warning Những sai lầm thường gặp
- **Chia hai vế cho biểu thức chứa ẩn.** **Dòng sai** từ $(x-1)(2x+1)=(x-1)(x+4)$ chia hai vế cho $x-1$ được $x=3$. **Vì sao?** Ta làm mất nghiệm $x=1$. **Sửa lại** Chuyển vế, đặt nhân tử chung.
- **Quên đối chiếu điều kiện xác định.** **Dòng sai** kết luận phương trình ở ví dụ cuối có nghiệm $x=0$. Nhiều bạn hay nhầm chỗ này, vì giải ra nghiệm là thấy xong việc. **Vì sao?** Tại $x=0$ mẫu bằng $0$. **Sửa lại** Loại $x=0$.
- **Khử mẫu nhưng quên nhân số hạng không có mẫu.** **Dòng sai** từ $\dfrac{x+1}{x-3}=2+\dfrac{4}{x-3}$ viết $x+1=2+4$. **Vì sao?** Khi nhân hai vế với mẫu, số $2$ cũng phải được nhân với $x-3$. **Sửa lại** $x+1=2(x-3)+4$.
:::

## Thuật ngữ

:::terms
- phương trình tích | product equation (an equation of the form A·B = 0)
- thừa số | factor
- phân tích thành nhân tử | factorise
- nhân tử chung | common factor
- phương trình chứa ẩn ở mẫu | equation with the unknown in the denominator
- điều kiện xác định | condition for the equation to be defined
- mẫu chung | common denominator
- khử mẫu | clear the fractions
:::

## Tóm tắt

- $A\cdot B=0\iff A=0$ hoặc $B=0$. Đưa phương trình về dạng tích: chuyển hết sang một vế, phân tích thành nhân tử.
- Không chia hai vế cho biểu thức chứa ẩn.
- Phương trình chứa ẩn ở mẫu: tìm điều kiện xác định, quy đồng và khử mẫu, giải, rồi **đối chiếu điều kiện**.
- Một phương trình có thể vô nghiệm nếu mọi giá trị tìm được đều bị loại.
An đã chia hai vế cho ẩn mà chưa xét trường hợp ẩn bằng không. Nếu chuyển các hạng tử về một vế rồi đặt nhân tử chung, bạn sẽ thấy cả hai nghiệm khi giải phương trình tích.

Trước khi chia hai vế cho một biểu thức chứa ẩn, hãy kiểm tra xem biểu thức ấy có thể nhận giá trị bằng không hay không. Với phương trình chứa ẩn ở mẫu, bạn nhớ tìm điều kiện xác định trước rồi đối chiếu từng giá trị tìm được với điều kiện ấy.

## Luyện tập

**Gợi ý cho bài đầu.** Muốn tích bằng không, ít nhất một thừa số phải nhận giá trị nào?

:::exercise
Giải phương trình $(x-5)(3x+6)=0$.

::hint
**Kiến thức:** $A\cdot B=0\iff A=0$ hoặc $B=0$.

**Gợi ý các bước:**
1. Cho $x-5=0$.
2. Cho $3x+6=0$.

::solution
Ta có $(x-5)(3x+6)=0$.

Tích bằng $0$ khi và chỉ khi có ít nhất một thừa số bằng $0$, nên ta giải hai phương trình sau:

- $x-5=0$, suy ra $x=5$;
- $3x+6=0$, hay $3x=-6$, suy ra $x=-2$.

Vậy phương trình đã cho có hai nghiệm $x=5$ và $x=-2$.

**Đáp số.** $x=5$ hoặc $x=-2$.
:::

:::exercise
Giải phương trình $2x^2+7x=0$.

::hint
**Kiến thức:** đặt nhân tử chung để đưa về phương trình tích.

**Gợi ý các bước:**
1. Viết $2x^2+7x=x(2x+7)$.
2. Giải từng phương trình bậc nhất.

::solution
Đặt nhân tử chung $x$ ở vế trái, ta được
$$2x^2+7x=0\iff x(2x+7)=0.$$

Ta giải hai phương trình sau:

- $x=0$;
- $2x+7=0$, hay $2x=-7$, suy ra $x=-\dfrac72$.

Vậy phương trình đã cho có hai nghiệm $x=0$ và $x=-\dfrac72$.

**Đáp số.** $x=0$ hoặc $x=-\dfrac72$.
:::

:::exercise
Giải phương trình $(2x-1)^2-(x+4)^2=0$.

::hint
**Kiến thức:** hằng đẳng thức $A^2-B^2=(A-B)(A+B)$.

**Gợi ý các bước:**
1. Phân tích vế trái thành tích của $(2x-1)-(x+4)$ và $(2x-1)+(x+4)$.
2. Rút gọn từng thừa số rồi giải.

::solution
Vế trái có dạng hiệu hai bình phương $a^2-b^2=(a-b)(a+b)$ với $a=2x-1$ và $b=x+4$. Ta có
$$\begin{aligned}
(2x-1)^2-(x+4)^2&=\big[(2x-1)-(x+4)\big]\big[(2x-1)+(x+4)\big]\\
&=(x-5)(3x+3).
\end{aligned}$$

Do đó phương trình đã cho trở thành $(x-5)(3x+3)=0$. Ta giải hai phương trình sau:

- $x-5=0$, suy ra $x=5$;
- $3x+3=0$, hay $3x=-3$, suy ra $x=-1$.

Vậy phương trình đã cho có hai nghiệm $x=5$ và $x=-1$.

**Đáp số.** $x=5$ hoặc $x=-1$.
:::

:::exercise
Giải phương trình $\dfrac{3}{x-2}=\dfrac{5}{x+2}$.

::hint
**Kiến thức:** các bước giải phương trình chứa ẩn ở mẫu.

**Gợi ý các bước:**
1. Điều kiện: $x\neq2$, $x\neq-2$.
2. Nhân hai vế với $(x-2)(x+2)$.
3. Giải và đối chiếu điều kiện.

::solution
Điều kiện xác định: $x\neq2$ và $x\neq-2$.

Quy đồng mẫu hai vế rồi khử mẫu, ta được
$$3(x+2)=5(x-2).$$

Suy ra $3x+6=5x-10$, hay $2x=16$, tức là $x=8$.

Ta thấy $x=8$ thoả mãn điều kiện xác định.

Vậy phương trình đã cho có nghiệm $x=8$.

**Đáp số.** $x=8$.
:::

:::exercise
Giải phương trình $\dfrac{x+1}{x-3}=2+\dfrac{4}{x-3}$.

::hint
**Kiến thức:** khi khử mẫu, nhân **mọi** số hạng với mẫu chung.

**Gợi ý các bước:**
1. Điều kiện: $x\neq3$.
2. Nhân hai vế với $x-3$.
3. Đối chiếu điều kiện.

::solution
Điều kiện xác định: $x\neq3$.

Quy đồng mẫu hai vế với mẫu chung $x-3$, ta có
$$\frac{x+1}{x-3}=\frac{2(x-3)+4}{x-3}.$$

Khử mẫu, ta được $x+1=2(x-3)+4$.

Suy ra $x+1=2x-2$, tức là $x=3$.

Ta thấy $x=3$ không thoả mãn điều kiện xác định.

Vậy phương trình đã cho vô nghiệm.

**Đáp số.** Phương trình vô nghiệm.
:::

:::exercise
Giải phương trình $\dfrac{2}{x+1}-\dfrac{1}{x-1}=\dfrac{3x-11}{x^2-1}$.

::hint
**Kiến thức:** $x^2-1=(x-1)(x+1)$ là mẫu chung.

**Gợi ý các bước:**
1. Điều kiện: $x\neq1$, $x\neq-1$.
2. Nhân hai vế với $(x-1)(x+1)$.
3. Giải và đối chiếu.

::solution
Ta có $x^2-1=(x+1)(x-1)$. Điều kiện xác định: $x\neq1$ và $x\neq-1$.

Quy đồng mẫu hai vế với mẫu chung $(x+1)(x-1)$, ta có
$$\frac{2(x-1)-(x+1)}{(x+1)(x-1)}=\frac{3x-11}{(x+1)(x-1)}.$$

Khử mẫu, ta được $2(x-1)-(x+1)=3x-11$.

Suy ra $x-3=3x-11$, hay $2x=8$, tức là $x=4$.

Ta thấy $x=4$ thoả mãn điều kiện xác định.

Vậy phương trình đã cho có nghiệm $x=4$.

**Đáp số.** $x=4$.
:::

:::exercise
Với $120$ nghìn đồng, bạn Linh mua được số vở loại I bằng số vở loại II mà bạn mua được với $90$ nghìn đồng. Mỗi quyển vở loại I đắt hơn mỗi quyển loại II là $2$ nghìn đồng. Tính giá mỗi quyển vở loại II.

::hint
**Kiến thức:** số quyển vở $=$ số tiền $:$ giá một quyển.

**Gợi ý các bước:**
1. Gọi giá vở loại II là $x$ nghìn đồng ($x>0$), loại I là $x+2$.
2. Lập phương trình $\dfrac{120}{x+2}=\dfrac{90}{x}$ và giải.

::solution
Gọi $x$ (nghìn đồng) là giá mỗi quyển vở loại II ($x>0$).

Khi đó giá mỗi quyển vở loại I là $x+2$ (nghìn đồng).

Số vở loại I mua được với $120$ nghìn đồng là $\dfrac{120}{x+2}$ (quyển). Số vở loại II mua được với $90$ nghìn đồng là $\dfrac{90}{x}$ (quyển).

Vì hai số vở này bằng nhau nên ta có phương trình
$$\frac{120}{x+2}=\frac{90}{x}.$$

Quy đồng mẫu hai vế rồi khử mẫu, ta được $120x=90(x+2)$.

Suy ra $120x=90x+180$, hay $30x=180$, tức là $x=6$.

Ta thấy $x=6$ thoả mãn điều kiện $x>0$. Thử lại: $120:8=15$ (quyển) và $90:6=15$ (quyển).

Vậy giá mỗi quyển vở loại II là $6$ nghìn đồng.

**Đáp số.** $6$ nghìn đồng.
:::

:::exercise
Cho biểu thức $A=\dfrac{x}{x+3}+\dfrac{2}{x-3}-\dfrac{12}{x^2-9}$.

a) Tìm điều kiện xác định của $A$.

b) Rút gọn $A$.

c) Tìm $x$ để $A=\dfrac12$.

::hint
**Kiến thức:** $x^2-9=(x-3)(x+3)$; phân tích $x^2-x-6$ bằng cách tách $-x=-3x+2x$.

**Gợi ý các bước:**
1. a) Mọi mẫu khác $0$.
2. b) Quy đồng với mẫu chung $(x-3)(x+3)$ rồi rút gọn.
3. c) Giải $\dfrac{x+2}{x+3}=\dfrac12$, đối chiếu điều kiện.

::solution
a) Ta có $x^2-9=(x-3)(x+3)$. Biểu thức $A$ xác định khi các mẫu khác $0$, tức là $x+3\neq0$ và $x-3\neq0$.

Vậy điều kiện xác định của $A$ là $x\neq3$ và $x\neq-3$.

b) Với $x\neq3$ và $x\neq-3$, quy đồng mẫu với mẫu chung $(x-3)(x+3)$, ta có
$$\begin{aligned}
A&=\frac{x(x-3)+2(x+3)-12}{(x-3)(x+3)}\\
&=\frac{x^2-3x+2x+6-12}{(x-3)(x+3)}\\
&=\frac{x^2-x-6}{(x-3)(x+3)}.
\end{aligned}$$

Phân tích tử thức thành nhân tử: $x^2-x-6=x^2-3x+2x-6=x(x-3)+2(x-3)=(x-3)(x+2)$. Do đó
$$A=\frac{(x-3)(x+2)}{(x-3)(x+3)}=\frac{x+2}{x+3}.$$

Vậy $A=\dfrac{x+2}{x+3}$ với $x\neq3$ và $x\neq-3$.

c) Với $x\neq3$ và $x\neq-3$, ta có $A=\dfrac12$ khi
$$\frac{x+2}{x+3}=\frac12.$$

Suy ra $2(x+2)=x+3$, hay $2x+4=x+3$, tức là $x=-1$.

Ta thấy $x=-1$ thoả mãn điều kiện xác định.

Vậy $A=\dfrac12$ khi $x=-1$.

**Đáp số.** a) $x\neq\pm3$; b) $A=\dfrac{x+2}{x+3}$; c) $x=-1$.
:::

:::exercise Thử thách
Giải phương trình $x^3+2x^2-x-2=0$.

::hint
**Kiến thức:** nhóm hạng tử để đặt nhân tử chung; phương trình tích có thể có ba thừa số.

**Gợi ý các bước:**
1. Nhóm $(x^3+2x^2)-(x+2)$.
2. Đặt nhân tử chung $x+2$, rồi dùng $x^2-1=(x-1)(x+1)$.

::solution
Nhóm các hạng tử ở vế trái rồi đặt nhân tử chung, ta có
$$\begin{aligned}
x^3+2x^2-x-2&=x^2(x+2)-(x+2)\\
&=(x+2)(x^2-1)\\
&=(x+2)(x-1)(x+1).
\end{aligned}$$

Do đó phương trình đã cho trở thành $(x+2)(x-1)(x+1)=0$. Ta giải ba phương trình sau:

- $x+2=0$, suy ra $x=-2$;
- $x-1=0$, suy ra $x=1$;
- $x+1=0$, suy ra $x=-1$.

Vậy phương trình đã cho có ba nghiệm $x=-2$, $x=1$ và $x=-1$.

**Đáp số.** $x=-2$, $x=1$ hoặc $x=-1$.
:::

## Kiểm tra mini

:::warmup
? Điền dấu hoặc số thích hợp. $2x-4=0\Rightarrow x=?$
= $2$
? Điền dấu hoặc số thích hợp. $(x-1)(x+3)=0\Rightarrow x\in ?$
= $\{1,-3\}$
? Điền điều kiện xác định. $\frac1{x+5}\Rightarrow x\ne ?$
= $-5$
:::

:::quiz
::mc TH
Tập nghiệm của phương trình $(x-2)(3x+9)=0$ là
A. $S=\{2; -3\}$.
B. $S=\{-2; 3\}$.
C. $S=\{2; 3\}$.
D. $S=\{2; -9\}$.
::key A
$x-2=0\iff x=2$; $3x+9=0\iff x=-3$. B sai dấu cả hai; D quên chia cho $3$.

::mc TH
Điều kiện xác định của phương trình $\dfrac{x}{x+1}+\dfrac{3}{x-4}=2$ là
A. $x\neq-1$ và $x\neq4$.
B. $x\neq1$ và $x\neq-4$.
C. $x\neq-1$.
D. $x\neq4$.
::key A
Cả hai mẫu $x+1$ và $x-4$ phải khác $0$. B sai dấu; C, D chỉ xét một mẫu.

::mc TH
Phương trình $x^2=5x$ có tập nghiệm là
A. $S=\{5\}$.
B. $S=\{0; 5\}$.
C. $S=\{0\}$.
D. $S=\{0; -5\}$.
::key B
$x(x-5)=0$. Phương án A là kết quả khi chia hai vế cho $x$ và mất nghiệm $0$.

::mc VD
Phương trình $\dfrac{x+1}{x-2}=\dfrac{3}{x-2}$
A. có nghiệm $x=2$.
B. có nghiệm $x=-2$.
C. vô nghiệm.
D. có nghiệm $x=4$.
::key C
Khử mẫu được $x+1=3$, $x=2$, nhưng $x=2$ làm mẫu bằng $0$ nên bị loại. Phương án A quên đối chiếu điều kiện; D chuyển $1$ sang vế phải mà không đổi dấu ($x=3+1$).

::tf TH TH VD TH
Cho phương trình $\dfrac{4}{x+1}=\dfrac{3}{x-2}$.
a) Điều kiện xác định là $x\neq-1$ và $x\neq2$.
b) Khử mẫu được $4(x-2)=3(x+1)$.
c) Phương trình có nghiệm $x=-11$.
d) Phương trình có hai nghiệm.
::key Đ Đ S S
a) Đúng. b) Đúng. c) Sai: $4x-8=3x+3\iff x=11$. d) Sai: chỉ có một nghiệm $x=11$.

::sa TH
Tính tổng các nghiệm của phương trình $(2x-8)(x+7)=0$.
::key -3
Hai nghiệm là $4$ và $-7$, tổng bằng $-3$.

::sa VD
Giải phương trình $\dfrac{5}{x+2}=\dfrac{3}{x-2}$.
::key 8
Điều kiện $x\neq\pm2$. $5(x-2)=3(x+2)\iff 2x=16\iff x=8$ (thoả mãn).

::sa VD
Hà đạp xe $9$ km về quê ngoại. Cũng trong khoảng thời gian ấy, bố đi xe máy được $24$ km. Xe máy đi nhanh hơn xe đạp $20$ km/h. Tốc độ của Hà là bao nhiêu ki-lô-mét trên giờ?
::key 12
Gọi tốc độ của Hà là $x$ (km/h, $x>0$). Hai người đi trong thời gian như nhau nên $\dfrac{9}{x}=\dfrac{24}{x+20}$. Suy ra $9x+180=24x$, do đó $x=12$ (thoả mãn điều kiện).
:::
