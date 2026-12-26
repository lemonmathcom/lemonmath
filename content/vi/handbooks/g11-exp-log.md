---
title: "Hàm số mũ và hàm số lôgarit"
slug: ham-so-mu-va-ham-so-logarit-lop-11
grade: 11
chapter: exp-log
description: "Toán lớp 11 • Hàm số mũ và hàm số lôgarit. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Giả sử một khoản tiền tăng $5\%$ mỗi năm và phần lãi được nhập vào vốn. Phải qua ít nhất bao nhiêu năm trọn vẹn thì số tiền mới tăng gấp đôi?

Bài toán gửi tiết kiệm dẫn tới lũy thừa và lôgarit, hai công cụ để đo sự tăng trưởng theo tỉ lệ. Cẩm nang này đi từ lũy thừa với số mũ thực đến hàm số mũ, hàm số lôgarit và các phương trình liên quan.

## Kiến thức cần nhớ

:::theorem Tính chất của luỹ thừa với số mũ thực
Với $a>0$, $b>0$ và mọi số thực $\alpha$, $\beta$:
- $a^{\alpha}\cdot a^{\beta}=a^{\alpha+\beta}$; $\dfrac{a^{\alpha}}{a^{\beta}}=a^{\alpha-\beta}$; $(a^{\alpha})^{\beta}=a^{\alpha\beta}$.
- $(ab)^{\alpha}=a^{\alpha}b^{\alpha}$; $\left(\dfrac ab\right)^{\alpha}=\dfrac{a^{\alpha}}{b^{\alpha}}$.
- Nếu $a>1$ thì $a^{\alpha}>a^{\beta}\Leftrightarrow\alpha>\beta$. Nếu $0<a<1$ thì $a^{\alpha}>a^{\beta}\Leftrightarrow\alpha<\beta$.
:::

:::definition Lôgarit
Cho $a>0$, $a\neq1$ và $b>0$. Số $\alpha$ thoả mãn $a^{\alpha}=b$ gọi là **lôgarit cơ số $a$** của $b$, kí hiệu $\log_a b$. Như vậy
$$\log_a b=\alpha\Leftrightarrow a^{\alpha}=b.$$
:::

:::theorem Quy tắc tính lôgarit
Với $a>0$, $a\neq1$, $M>0$, $N>0$ và mọi số thực $\alpha$:
- $\log_a(MN)=\log_aM+\log_aN$.
- $\log_a\dfrac{M}{N}=\log_aM-\log_aN$.
- $\log_a\left(M^{\alpha}\right)=\alpha\log_aM$.
:::

:::theorem Công thức đổi cơ số
Với $a>0$, $a\neq1$, $b>0$, $c>0$, $c\neq1$:
$$\log_ab=\frac{\log_cb}{\log_ca},\qquad\log_ab=\frac{1}{\log_ba}\ (b\neq1).$$
:::

:::definition Hàm số mũ
Cho $a>0$, $a\neq1$. Hàm số $y=a^x$ gọi là **hàm số mũ cơ số $a$**.
:::

:::theorem Tính chất của hàm số lôgarit $y=\log_ax$
- Tập xác định $(0; +\infty)$, tập giá trị $\mathbb{R}$.
- Nếu $a>1$ thì hàm số đồng biến trên $(0; +\infty)$; nếu $0<a<1$ thì hàm số nghịch biến trên $(0; +\infty)$.
- Đồ thị luôn đi qua $(1; 0)$ và $(a; 1)$, nằm hoàn toàn bên phải trục tung, và nhận trục tung ($x=0$) làm tiệm cận đứng.
- Hai hàm $y=a^x$ và $y=\log_ax$ là hai hàm ngược của nhau; đồ thị của chúng đối xứng qua đường thẳng $y=x$.
:::

:::theorem Phương trình cơ bản
Với $a>0$, $a\neq1$:
- **Phương trình mũ.** $a^x=b$: nếu $b>0$ thì có đúng một nghiệm $x=\log_ab$; nếu $b\le0$ thì vô nghiệm. Ngoài ra, $a^{f(x)}=a^{g(x)}\Leftrightarrow f(x)=g(x)$.
- **Phương trình lôgarit.** $\log_ax=b$ có đúng một nghiệm $x=a^b$ với mọi số thực $b$. Ngoài ra, $\log_af(x)=\log_ag(x)\Leftrightarrow f(x)=g(x)>0$.
:::

:::theorem Bất phương trình cơ bản
Với $a>0$, $a\neq1$ (ví dụ cho dấu $>$; các dấu khác làm tương tự):
- $a^{f(x)}>a^{g(x)}\Leftrightarrow f(x)>g(x)$ nếu $a>1$; $\Leftrightarrow f(x)<g(x)$ nếu $0<a<1$.
- $\log_af(x)>\log_ag(x)\Leftrightarrow f(x)>g(x)>0$ nếu $a>1$; $\Leftrightarrow0<f(x)<g(x)$ nếu $0<a<1$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Luỹ thừa với số mũ thực

Bạn dùng dạng này khi cần viết căn thức thành lũy thừa với số mũ hữu tỉ để tính gọn hơn.

:::example
Với $a>0$, viết mỗi biểu thức sau dưới dạng $a^{r}$ với $r$ là số hữu tỉ:

a) $\sqrt{a}\cdot\sqrt[3]{a}$.

b) $\dfrac{a^2}{\sqrt[3]{a}}$.

c) $\dfrac{1}{a\sqrt{a}}$.

**Kiến thức:** $\sqrt[n]{a}=a^{1/n}$ và các tính chất của luỹ thừa.

**Các bước gợi ý**
1. Đổi mọi căn thành luỹ thừa số mũ hữu tỉ.
2. Cộng hoặc trừ các số mũ.

**Lời giải**

Vì $a>0$ nên ta dùng $\sqrt{a}=a^{1/2}$, $\sqrt[3]{a}=a^{1/3}$ và các tính chất $a^{\alpha}\cdot a^{\beta}=a^{\alpha+\beta}$, $\dfrac{a^{\alpha}}{a^{\beta}}=a^{\alpha-\beta}$, $\dfrac1{a^{\alpha}}=a^{-\alpha}$.

a) Ta có
$$\sqrt{a}\cdot\sqrt[3]{a}=a^{1/2}\cdot a^{1/3}=a^{\frac12+\frac13}=a^{\frac36+\frac26}=a^{5/6}.$$

b) Ta có
$$\frac{a^2}{\sqrt[3]{a}}=\frac{a^2}{a^{1/3}}=a^{2-\frac13}=a^{\frac53}.$$

c) Ta có $a\sqrt a=a\cdot a^{1/2}=a^{1+\frac12}=a^{3/2}$, do đó
$$\frac{1}{a\sqrt a}=\frac{1}{a^{3/2}}=a^{-3/2}.$$

Vậy a) $a^{5/6}$; b) $a^{5/3}$; c) $a^{-3/2}$.
:::

### Dạng 2. Lôgarit

Lôgarit trả lời câu hỏi cần nâng cơ số lên mũ bao nhiêu, và các tính chất của nó giúp biến tích thành tổng.

:::example
Độ pH của một dung dịch được tính bằng $\mathrm{pH}=-\lg[\mathrm{H}^+]$ ($[\mathrm{H}^+]$ tính bằng mol/lít).

a) Một dung dịch có $[\mathrm{H}^+]=2\cdot10^{-4}$ (số liệu giả định). Tính $\mathrm{pH}$ (làm tròn đến hàng phần trăm).

b) Một dung dịch có $\mathrm{pH}=6{,}5$. Tìm $[\mathrm{H}^+]$, viết dưới dạng $c\cdot10^{-7}$ với $c$ làm tròn đến hàng phần mười.

**Kiến thức:** $\mathrm{pH}=-\lg[\mathrm{H}^+]$ và $[\mathrm{H}^+]=10^{-\mathrm{pH}}$.

**Các bước gợi ý**
1. a) Tách $\lg\left(2\cdot10^{-4}\right)=\lg2-4$.
2. b) Viết $10^{-6{,}5}=10^{0{,}5}\cdot10^{-7}$.

**Lời giải**

Độ pH được tính bằng công thức $\mathrm{pH}=-\lg[\mathrm{H}^+]$, trong đó $[\mathrm{H}^+]$ tính bằng mol/lít.

a) Với $[\mathrm{H}^+]=2\cdot10^{-4}$, ta có
$$\mathrm{pH}=-\lg\left(2\cdot10^{-4}\right)=-\left(\lg2+\lg10^{-4}\right)=-(\lg2-4)=4-\lg2.$$
Dùng máy tính, $\lg2\approx0{,}3010$, nên $\mathrm{pH}\approx4-0{,}3010=3{,}699\approx3{,}70$ (làm tròn đến hàng phần trăm).

b) Với $\mathrm{pH}=6{,}5$, từ $-\lg[\mathrm{H}^+]=6{,}5$ ta có $\lg[\mathrm{H}^+]=-6{,}5$, suy ra
$$[\mathrm{H}^+]=10^{-6{,}5}=10^{0{,}5}\cdot10^{-7}.$$
Dùng máy tính, $10^{0{,}5}=\sqrt{10}\approx3{,}16\approx3{,}2$ (làm tròn đến hàng phần mười), nên $[\mathrm{H}^+]\approx3{,}2\cdot10^{-7}$.

Vậy a) $\mathrm{pH}\approx3{,}70$; b) $[\mathrm{H}^+]\approx3{,}2\cdot10^{-7}$ mol/lít.
:::

### Dạng 3. Hàm số mũ và hàm số lôgarit

Hàm số mũ và hàm số lôgarit là hai hàm ngược của nhau, nên đồ thị của chúng đối xứng qua đường phân giác.

:::example
Giả sử một khoản tiền gửi tăng $5\%$ mỗi năm, lãi kép (số liệu giả định). Sau ít nhất bao nhiêu năm nguyên thì số tiền ít nhất gấp đôi số ban đầu?

**Kiến thức:** số tiền sau $n$ năm là $A\cdot1{,}05^n$; hàm $1{,}05^n$ đồng biến.

**Các bước gợi ý**
1. Lập điều kiện $1{,}05^n\ge2$.
2. Tính $n_0=\log_{1{,}05}2$ rồi lấy số nguyên đủ lớn nhất cần thiết.

**Lời giải**

Vì số năm cần tìm nằm ở số mũ, ta dùng lôgarit để tìm ngưỡng rồi chọn năm nguyên đầu tiên đạt ngưỡng đó.

Gọi $A$ là số tiền ban đầu và $n$ là số năm nguyên ($n\in\mathbb{N}^*$). Vì tiền tăng $5\%$ mỗi năm theo lãi kép nên sau $n$ năm số tiền là $A\cdot1{,}05^n$.

Số tiền ít nhất gấp đôi số ban đầu khi
$$A\cdot1{,}05^n\ge2A\iff1{,}05^n\ge2.$$

Vì cơ số $1{,}05>1$ nên hàm số $y=\log_{1{,}05}t$ đồng biến; do đó
$$n\ge\log_{1{,}05}2=\frac{\ln2}{\ln1{,}05}\approx14{,}2.$$

Vì $n$ nguyên nên $n\ge15$, giá trị nhỏ nhất là $n=15$.

Kiểm tra: $1{,}05^{14}\approx1{,}98<2$ và $1{,}05^{15}\approx2{,}08\ge2$.

Vậy sau ít nhất $15$ năm thì số tiền ít nhất gấp đôi số ban đầu.
:::

### Dạng 4. Phương trình, bất phương trình mũ và lôgarit

Khi giải phương trình mũ hay lôgarit, bạn nhớ đặt điều kiện trước rồi mới biến đổi.

:::example
Xét tính đúng sai của các mệnh đề sau:

a) Phương trình $5^x=0$ vô nghiệm.

b) $x=2$ là nghiệm của phương trình $2^x+3^x=5$.

c) Bất phương trình $\log_{1/2}x>1$ có tập nghiệm là $\left(\dfrac12; +\infty\right)$.

d) Phương trình $\log_3(x^2)=4$ có hai nghiệm.

**Kiến thức:** $a^x>0$; tính đơn điệu; $\log_3(x^2)=4\Leftrightarrow x^2=3^4$.

**Các bước gợi ý**
1. Thay trực tiếp giá trị vào (câu b).
2. Câu c, đảo chiều khi cơ số nhỏ hơn $1$; câu d, giải $x^2=81$.

**Lời giải**

a) **Đúng.** Hàm số mũ $y=5^x$ luôn nhận giá trị dương: $5^x>0$ với mọi $x$. Do đó $5^x=0$ không thể xảy ra, phương trình vô nghiệm.

b) **Sai.** Thay $x=2$ vào vế trái: $2^2+3^2=4+9=13\neq5$. Vậy $x=2$ không là nghiệm.

c) **Sai.** Điều kiện: $x>0$. Ta có $1=\log_{1/2}\dfrac12$, nên $\log_{1/2}x>\log_{1/2}\dfrac12$. Vì cơ số $\dfrac12<1$ nên bất phương trình tương đương với $0<x<\dfrac12$. Tập nghiệm là $\left(0; \dfrac12\right)$, không phải $\left(\dfrac12; +\infty\right)$.

d) **Đúng.** Điều kiện: $x^2>0$, tức là $x\neq0$. Ta có $\log_3\left(x^2\right)=4\Leftrightarrow x^2=3^4=81\Leftrightarrow x=\pm9$. Cả hai giá trị đều thoả $x\neq0$, nên phương trình có hai nghiệm.

Vậy các mệnh đề a), d) đúng; các mệnh đề b), c) sai.

**Đáp số.** a) Đúng; b) Sai; c) Sai; d) Đúng.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Nhân số mũ khi nhân hai luỹ thừa cùng cơ số.**

**Dễ nhầm.** $2^3\cdot2^4=2^{12}$.

**Vì sao?** Khi nhân luỹ thừa cùng cơ số ta cộng số mũ.

**Sửa lại.** $2^3\cdot2^4=2^7$.
:::

:::warning
**Lôgarit của một tổng.**

**Dễ nhầm.** $\log_2(4+4)=\log_24+\log_24=4$.

**Vì sao?** Quy tắc chỉ có cho tích; $\log_a(M+N)$ không tách được.

**Sửa lại.** $\log_2(4+4)=\log_28=3$.
:::

:::warning
**Nhầm chiều biến thiên.**

**Dễ nhầm.** $y=\left(\dfrac12\right)^x$ đồng biến vì $\dfrac12>0$.

**Vì sao?** Chiều biến thiên phụ thuộc cơ số lớn hay nhỏ hơn $1$, không phải dấu của cơ số.

**Sửa lại.** Cơ số $\dfrac12<1$ nên hàm số nghịch biến.
:::

:::warning
**Bỏ điều kiện của lôgarit.**

**Dễ nhầm.** Giải $\log_2(x+1)+\log_2(x-1)=3$ được $x=\pm3$ và nhận cả hai.

**Vì sao?** Với $x=-3$ thì $x+1=-2<0$, lôgarit không có nghĩa.

**Sửa lại.** Loại $x=-3$, nghiệm là $x=3$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Khoanh cơ số và biểu thức bên trong mỗi lôgarit. Khi giải bất phương trình, cơ số nằm ở phía nào của $1$?

### Nhận biết

:::exercise Nhận biết
Tính:

a) $\log_5125$.

b) $\log_2\dfrac18$.

c) $\log_{1/3}9$.

d) $\ln e^5$.

::hint
**Kiến thức:** $\log_ab=\alpha\Leftrightarrow a^{\alpha}=b$.

**Các bước gợi ý**
1. Viết số trong dấu lôgarit thành luỹ thừa của cơ số.
2. Đọc số mũ.

::solution
a) Vì $5^3=125$ nên $\log_5125=3$.

b) Vì $2^{-3}=\dfrac18$ nên $\log_2\dfrac18=-3$.

c) Vì $\left(\dfrac13\right)^{-2}=9$ nên $\log_{1/3}9=-2$.

d) Ta có $\ln e^5=\log_ee^5=5$.

Vậy a) $3$; b) $-3$; c) $-2$; d) $5$.
:::

:::exercise Nhận biết
Giải các phương trình:

a) $3^{2x-1}=27$.

b) $\left(\dfrac12\right)^{x+1}=8$.

c) $2^x=-3$.

d) $4^x=9$ (làm tròn đến hàng phần trăm).

::hint
**Kiến thức:** $a^{f}=a^{g}\Leftrightarrow f=g$; $a^x=b$ ($b>0$) có nghiệm $x=\log_ab$; $a^x>0$ với mọi $x$.

**Các bước gợi ý**
1. Viết vế phải là luỹ thừa của cơ số (câu a, b).
2. Câu c: nhận xét dấu của vế phải; câu d: dùng $\log_4$.

::solution
a) $27=3^3$ nên $2x-1=3$, suy ra $x=2$.

b) $8=\left(\dfrac12\right)^{-3}$ nên $x+1=-3$, suy ra $x=-4$.

c) $2^x>0$ với mọi $x$ nên phương trình vô nghiệm.

d) $x=\log_49=\dfrac{\ln9}{\ln4}\approx1{,}58$.

Vậy a) $x=2$; b) $x=-4$; c) vô nghiệm; d) $x\approx1{,}58$.
:::

### Thông hiểu

:::exercise Thông hiểu
Tìm tập xác định của các hàm số:

a) $y=\log_2(3x+6)$.

b) $y=\lg(x^2-5x+6)$.

c) $y=3^{\frac{1}{x-1}}$.

d) $y=\ln(2-|x|)$.

::hint
**Kiến thức:** $\log_au$ cần $u>0$; hàm mũ xác định khi số mũ có nghĩa.

**Các bước gợi ý**
1. Viết điều kiện cho đối số hoặc số mũ.
2. Giải bất phương trình hoặc điều kiện mẫu khác $0$.

::solution
a) Cần $3x+6>0$, tức $x>-2$.

b) Cần $x^2-5x+6>0\Leftrightarrow(x-2)(x-3)>0$, tức $x<2$ hoặc $x>3$.

c) Cần $x-1\neq0$, tức $x\neq1$.

d) Cần $2-|x|>0$, tức $|x|<2$ hay $-2<x<2$.

Vậy a) $(-2; +\infty)$; b) $(-\infty; 2)\cup(3; +\infty)$; c) $\mathbb{R}\setminus\{1\}$; d) $(-2; 2)$.
:::

:::exercise Thông hiểu
Tính:

a) $2^{-5}$.

b) $(-3)^{-3}$.

c) $\left(\dfrac23\right)^{-2}$.

::hint
**Kiến thức:** $a^{-n}=\dfrac{1}{a^n}$ với $a\neq0$.

**Các bước gợi ý**
1. Viết mỗi luỹ thừa dưới dạng $\dfrac{1}{a^n}$.
2. Chú ý dấu ở câu b và nghịch đảo phân số ở câu c.

::solution
Các cơ số $2$, $-3$, $\dfrac23$ đều khác $0$. Áp dụng định nghĩa luỹ thừa với số mũ nguyên âm: $a^{-n}=\dfrac{1}{a^n}$ ($a\neq0$, $n$ nguyên dương), và hệ quả $\left(\dfrac ab\right)^{-n}=\left(\dfrac ba\right)^n$.

a) Ta có
$$2^{-5}=\frac{1}{2^5}=\frac{1}{32}.$$

b) Ta có $(-3)^{-3}=\dfrac{1}{(-3)^3}$. Vì $(-3)^3=-27$ nên
$$(-3)^{-3}=\frac{1}{-27}=-\frac{1}{27}.$$

c) Ta có
$$\left(\frac23\right)^{-2}=\left(\frac32\right)^2=\frac{3^2}{2^2}=\frac94.$$

Vậy a) $\dfrac1{32}$; b) $-\dfrac1{27}$; c) $\dfrac94$.
:::

:::exercise Thông hiểu
Tính:

a) $\dfrac{7^{\sqrt5+1}}{7^{\sqrt5-1}}$.

b) $\left(3^{\sqrt2}\right)^{\sqrt2}$.

c) $4^{\sqrt3}\cdot2^{2-2\sqrt3}$.

::hint
**Kiến thức:** $\dfrac{a^{\alpha}}{a^{\beta}}=a^{\alpha-\beta}$, $(a^{\alpha})^{\beta}=a^{\alpha\beta}$; viết $4=2^2$.

**Các bước gợi ý**
1. Đưa về cùng một cơ số.
2. Cộng, trừ hoặc nhân các số mũ.

::solution
Với $a>0$ và các số thực $\alpha$, $\beta$, ta dùng các tính chất của luỹ thừa với số mũ thực: $\dfrac{a^{\alpha}}{a^{\beta}}=a^{\alpha-\beta}$, $\left(a^{\alpha}\right)^{\beta}=a^{\alpha\beta}$, $a^{\alpha}\cdot a^{\beta}=a^{\alpha+\beta}$.

a) Theo tính chất của luỹ thừa một thương, ta có
$$\frac{7^{\sqrt5+1}}{7^{\sqrt5-1}}=7^{(\sqrt5+1)-(\sqrt5-1)}=7^2=49.$$

b) Theo tính chất của luỹ thừa của luỹ thừa, ta có
$$\left(3^{\sqrt2}\right)^{\sqrt2}=3^{\sqrt2\cdot\sqrt2}=3^2=9.$$

c) Vì $4=2^2$ nên $4^{\sqrt3}=\left(2^2\right)^{\sqrt3}=2^{2\sqrt3}$. Do đó
$$4^{\sqrt3}\cdot2^{2-2\sqrt3}=2^{2\sqrt3+\left(2-2\sqrt3\right)}=2^2=4.$$

Vậy a) $49$; b) $9$; c) $4$.
:::

### Vận dụng

:::exercise Vận dụng
Giả sử một chất phóng xạ có chu kì bán rã $5$ ngày (số liệu giả định), khối lượng ban đầu $100$ g. Sau $t$ ngày, khối lượng còn lại là $m(t)=100\cdot\left(\dfrac12\right)^{t/5}$ gam.

a) Còn lại bao nhiêu gam sau $12$ ngày (làm tròn đến hàng đơn vị)?

b) Sau bao nhiêu ngày thì còn $10$ g (làm tròn đến hàng phần mười)?

::hint
**Kiến thức:** $m(t)$ là hàm mũ cơ số $\dfrac12$; $\left(\dfrac12\right)^{u}=c\Leftrightarrow u=\log_{1/2}c$.

**Các bước gợi ý**
1. a) Thay $t=12$ rồi bấm máy.
2. b) Giải $\left(\dfrac12\right)^{t/5}=0{,}1$, tìm $\dfrac t5$ bằng lôgarit.

::solution
Khối lượng còn lại sau $t$ ngày là $m(t)=100\cdot\left(\dfrac12\right)^{t/5}$ (gam).

a) Thay $t=12$ vào công thức, ta được
$$m(12)=100\cdot\left(\frac12\right)^{12/5}=100\cdot2^{-2{,}4}\approx18{,}9.$$
Làm tròn đến hàng đơn vị, $m(12)\approx19$ g. Vậy sau $12$ ngày còn lại khoảng $19$ g.

b) Cần tìm $t$ để $m(t)=10$, tức là
$$100\cdot\left(\frac12\right)^{t/5}=10\iff\left(\frac12\right)^{t/5}=0{,}1.$$
Lấy lôgarit cơ số $\dfrac12$ hai vế, ta được
$$\frac t5=\log_{1/2}0{,}1=\log_210,$$
suy ra
$$t=5\log_210\approx5\cdot3{,}3219\approx16{,}6.$$
Vậy sau khoảng $16{,}6$ ngày thì còn lại $10$ g.

**Đáp số.** a) $19$ g; b) $16{,}6$ ngày.
:::

:::exercise Vận dụng
Tính giá trị của biểu thức $\left(3^{\sqrt5-1}\right)^{\sqrt5+1}$.

::hint
**Kiến thức:** $(a^{\alpha})^{\beta}=a^{\alpha\beta}$ và $(x-1)(x+1)=x^2-1$.

**Các bước gợi ý**
1. Nhân hai số mũ.
2. Tính $3$ mũ kết quả.

::solution
Áp dụng tính chất luỹ thừa của luỹ thừa $\left(a^{\alpha}\right)^{\beta}=a^{\alpha\beta}$ với $a=3>0$, ta có
$$\left(3^{\sqrt5-1}\right)^{\sqrt5+1}=3^{(\sqrt5-1)(\sqrt5+1)}.$$

Theo hằng đẳng thức hiệu hai bình phương, $(\sqrt5-1)(\sqrt5+1)=(\sqrt5)^2-1^2=5-1=4$. Suy ra
$$3^{(\sqrt5-1)(\sqrt5+1)}=3^4=81.$$

Vậy giá trị của biểu thức bằng $81$.
:::

:::exercise Vận dụng
Ôn lại luỹ thừa với số mũ hữu tỉ. Với $a>0$, $a\neq1$, tính:

a) $\log_a\left(a^2\sqrt{a}\right)$.

b) $\log_a\dfrac{a}{\sqrt[3]{a}}$.

::hint
**Kiến thức:** $\sqrt[n]{a}=a^{1/n}$ và $\log_a\left(a^{\alpha}\right)=\alpha$.

**Các bước gợi ý**
1. Viết biểu thức trong dấu lôgarit dưới dạng $a^{r}$.
2. Đọc số mũ $r$.

::solution
Với $a>0$, $a\neq1$, ta dùng $\sqrt a=a^{\frac12}$, $\sqrt[3]a=a^{\frac13}$, $a^m\cdot a^n=a^{m+n}$, $\dfrac{a^m}{a^n}=a^{m-n}$ và $\log_aa^\alpha=\alpha$.

a) Ta có
$$a^2\sqrt a=a^2\cdot a^{\frac12}=a^{2+\frac12}=a^{\frac52}.$$
Do đó $\log_a\left(a^2\sqrt a\right)=\log_aa^{\frac52}=\dfrac52$.

b) Ta có
$$\frac{a}{\sqrt[3]a}=\frac{a^1}{a^{\frac13}}=a^{1-\frac13}=a^{\frac23}.$$
Do đó $\log_a\dfrac{a}{\sqrt[3]a}=\log_aa^{\frac23}=\dfrac23$.

Vậy a) $\dfrac52$; b) $\dfrac23$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Giải phương trình $2^x+3^x=5^x$.

::hint
**Kiến thức:** chia hai vế cho $5^x$ để được tổng của hai hàm nghịch biến; một hàm đơn điệu nhận mỗi giá trị đúng một lần.

**Các bước gợi ý**
1. Đoán một nghiệm bằng cách thử số nguyên nhỏ.
2. Chia cho $5^x$ và chứng minh nghiệm đó duy nhất.

::solution
Thử $x=1$: $2+3=5$, nên $x=1$ là nghiệm.

Chia hai vế cho $5^x>0$: $\left(\dfrac25\right)^x+\left(\dfrac35\right)^x=1$. Vế trái là tổng của hai hàm nghịch biến (cơ số $\dfrac25$ và $\dfrac35$ đều nhỏ hơn $1$) nên nghịch biến trên $\mathbb{R}$, và nhận giá trị $1$ đúng một lần. Vậy $x=1$ là nghiệm duy nhất.

**Đáp số.** $x=1$.
:::

:::exercise Vận dụng cao
Quần thể 200 cá thể tăng 50% mỗi năm: $N(t)=200\cdot1,5^t$. Năm nguyên đầu đạt ít nhất 1000?
::hint
Giải $1,5^t\ge5$ bằng lôgarit, rồi kiểm tra.
::solution
Chia hai vế của $200\cdot1{,}5^t\ge1000$ cho $200$ rồi lấy lôgarit. Vì $1{,}5>1$, chiều bất đẳng thức giữ nguyên.

$t\ge\ln5/\ln1,5\approx3,97$, nên năm đầu là 4. Kiểm tra $N(3)=675<1000<N(4)=1012,5$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Luỹ thừa với số mũ thực](lesson:real-exponents)
- [Lôgarit](lesson:logarithms)
- [Hàm số mũ và hàm số lôgarit](lesson:exp-log-functions)
- [Phương trình, bất phương trình mũ và lôgarit](lesson:exp-log-equations)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:exp-log). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
