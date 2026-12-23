---
title: Giới hạn của hàm số
description: Hiểu giới hạn hàm số tại một điểm, giới hạn một phía, tại vô cực và giới hạn vô cực; tính giới hạn dạng 0/0 và vận dụng vào vận tốc tức thời.
minutes: 25
---

:::goals
- Hiểu ý nghĩa của giới hạn của hàm số tại một điểm, kể cả khi hàm số không xác định tại điểm đó.
- Tính giới hạn bằng các quy tắc và bằng cách thay giá trị, phân tích thành nhân tử hoặc nhân với biểu thức liên hợp khi gặp dạng $\dfrac00$.
- Dùng giới hạn một phía để xét sự tồn tại của giới hạn.
- Tính giới hạn tại vô cực và nhận biết giới hạn vô cực.
:::

Một vật rơi tự do (bỏ qua sức cản của không khí) từ trạng thái nghỉ. Sau $t$ giây vật đã rơi được quãng đường $s(t)=4{,}9t^2$ mét. Từ giây thứ $1$ đến giây thứ $1+h$, vận tốc trung bình là $\dfrac{s(1+h)-s(1)}{h}$.

Vật chuyển động với vận tốc bao nhiêu vào đúng lúc $t=1$ giây? Nếu đặt $h=0$, cả tử và mẫu đều bằng $0$ nên ta không tính được thương. Thay vào đó, hãy thu ngắn khoảng thời gian $h$ và quan sát xem vận tốc trung bình tiến gần đến số nào.

## Giới hạn hữu hạn của hàm số tại một điểm

### Khám phá: hàm số không xác định tại một điểm

Xét $f(x)=\dfrac{x^2-1}{x-1}$. Tại $x=1$, mẫu bằng $0$ nên hàm số không xác định. Vậy các giá trị $f(x)$ thay đổi thế nào khi $x$ tiến gần đến $1$ từ hai phía? Hãy quan sát bảng sau.

| $x$ | $0{,}9$ | $0{,}99$ | $0{,}999$ | $1{,}001$ | $1{,}01$ | $1{,}1$ |
|---|---|---|---|---|---|---|
| $f(x)$ | $1{,}9$ | $1{,}99$ | $1{,}999$ | $2{,}001$ | $2{,}01$ | $2{,}1$ |

Khi $x$ tiến gần $1$ từ cả hai phía, $f(x)$ tiến gần $2$. Thật vậy, với $x\ne1$ ta có $f(x)=\dfrac{(x-1)(x+1)}{x-1}=x+1$: đồ thị là đường thẳng $y=x+1$ khuyết mất điểm $(1; 2)$.

:::graph Đồ thị $y=\dfrac{x^2-1}{x-1}$: đường thẳng $y=x+1$ khuyết điểm $(1; 2)$
alt: Đường thẳng y bằng x cộng 1 đi qua các điểm tương ứng, tại x bằng 1 đồ thị bị khuyết điểm có tung độ 2
x: -2..4
y: -1..5
plot: x+1
point: (1, 2) "(1; 2)" above
:::

:::definition Giới hạn hữu hạn của hàm số tại một điểm
Cho hàm số $f$ xác định trên một khoảng chứa $x_0$ (có thể trừ điểm $x_0$). Ta nói $f$ có **giới hạn** là $L$ khi $x$ dần tới $x_0$, viết $\lim\limits_{x\to x_0}f(x)=L$, nếu với mọi dãy số $(x_n)$ trong tập xác định thoả mãn $x_n\ne x_0$ và $\lim x_n=x_0$ thì $\lim f(x_n)=L$.
:::

Giới hạn tại $x_0$ chỉ phụ thuộc vào giá trị của $f(x)$ với $x$ gần $x_0$ và khác $x_0$; nó không phụ thuộc vào việc $f(x_0)$ có xác định hay bằng bao nhiêu.

:::theorem Quy tắc tính giới hạn
1. $\lim\limits_{x\to x_0}c=c$ và $\lim\limits_{x\to x_0}x=x_0$.
2. Nếu $\lim\limits_{x\to x_0}f(x)=L$ và $\lim\limits_{x\to x_0}g(x)=M$ thì
$$\lim(f\pm g)=L\pm M,\quad\lim(fg)=LM,\quad\lim\dfrac fg=\dfrac LM\ (M\ne0).$$
3. Với đa thức $P$ thì $\lim\limits_{x\to x_0}P(x)=P(x_0)$; với phân thức $\dfrac{P(x)}{Q(x)}$ mà $Q(x_0)\ne0$ thì $\lim\limits_{x\to x_0}\dfrac{P(x)}{Q(x)}=\dfrac{P(x_0)}{Q(x_0)}$.
:::

Khi thay $x=x_0$ cho dạng $\dfrac00$ ta chưa biết giới hạn. Ta biến đổi (phân tích thành nhân tử rồi rút gọn, hoặc nhân với biểu thức liên hợp) để khử thừa số làm tử và mẫu cùng bằng $0$.

:::example Vận tốc tức thời của vật rơi tự do
Vật rơi tự do có $s(t)=4{,}9t^2$ (mét). Tính giới hạn của vận tốc trung bình trên đoạn $[1; 1+h]$ khi $h\to0$.

**Hiểu đề.** Vận tốc trung bình là $\dfrac{s(1+h)-s(1)}{h}$ với $h\ne0$; ta cần $\lim\limits_{h\to0}$ của nó.

**Tìm cách giải.** Thay $h=0$ cho dạng $\dfrac00$, nên ta khai triển tử số, rút gọn $h$ rồi mới cho $h\to0$.

**Giải.** Với $h\ne0$ ta có
$$\dfrac{s(1+h)-s(1)}{h}=\dfrac{4{,}9(1+h)^2-4{,}9}{h}=\dfrac{4{,}9(2h+h^2)}{h}=4{,}9(2+h)=9{,}8+4{,}9h.$$
Khi $h\to0$, $9{,}8+4{,}9h\to9{,}8$.

Vậy vận tốc tức thời tại $t=1$ giây là $9{,}8$ m/s.

**Nhìn lại.** Với $h=0{,}1$ vận tốc trung bình là $9{,}8+0{,}49=10{,}29$ m/s; với $h=0{,}001$ là $9{,}80490$ m/s: tiến dần tới $9{,}8$. Số $9{,}8$ trùng với gia tốc trọng trường $g$ vì vật rơi từ nghỉ sau $1$ giây có vận tốc $gt=9{,}8$ m/s. Đây là ví dụ đầu tiên của khái niệm đạo hàm, sẽ học ở bài sau.
:::

:::example Thay giá trị trực tiếp
Tính a) $\lim\limits_{x\to2}(x^2+3x-1)$; b) $\lim\limits_{x\to3}\dfrac{x+1}{x^2-2}$.

**Lời giải.** a) Đa thức nên thay $x=2$: $4+6-1=9$.

b) Mẫu số tại $x=3$ là $9-2=7\ne0$ nên thay $x=3$: $\dfrac{3+1}{9-2}=\dfrac47$.

Vậy a) $9$; b) $\dfrac47$.
:::

:::example Dạng $\dfrac00$: phân tích thành nhân tử
Tính a) $\lim\limits_{x\to2}\dfrac{x^2-4}{x-2}$; b) $\lim\limits_{x\to1}\dfrac{x^2-3x+2}{x^2-1}$.

**Lời giải.** a) Thay $x=2$ cho dạng $\dfrac00$. Với $x\ne2$: $\dfrac{x^2-4}{x-2}=\dfrac{(x-2)(x+2)}{x-2}=x+2\to4$.

b) Thay $x=1$ cho dạng $\dfrac00$. Với $x\ne1$: $\dfrac{x^2-3x+2}{x^2-1}=\dfrac{(x-1)(x-2)}{(x-1)(x+1)}=\dfrac{x-2}{x+1}\to\dfrac{1-2}{1+1}=-\dfrac12$.

Vậy a) $4$; b) $-\dfrac12$.
:::

:::example Dạng $\dfrac00$: nhân với biểu thức liên hợp
Tính $\lim\limits_{x\to0}\dfrac{\sqrt{x+4}-2}{x}$.

**Lời giải.** Thay $x=0$ cho dạng $\dfrac00$. Nhân tử và mẫu với $\sqrt{x+4}+2$:
$$\dfrac{\sqrt{x+4}-2}{x}=\dfrac{(x+4)-4}{x\left(\sqrt{x+4}+2\right)}=\dfrac{1}{\sqrt{x+4}+2}\to\dfrac{1}{2+2}=\dfrac14.$$
Vậy giới hạn bằng $\dfrac14$.
:::

## Giới hạn một phía

Đôi khi $f(x)$ tiến tới những số khác nhau khi $x$ tiến tới $x_0$ từ bên phải và từ bên trái. Khi đó ta xét giới hạn một phía: $\lim\limits_{x\to x_0^+}f(x)$ (với $x>x_0$) và $\lim\limits_{x\to x_0^-}f(x)$ (với $x<x_0$).

:::theorem Giới hạn và giới hạn một phía
$\lim\limits_{x\to x_0}f(x)=L$ khi và chỉ khi $\lim\limits_{x\to x_0^+}f(x)=\lim\limits_{x\to x_0^-}f(x)=L$.
:::

:::example Cước phí gửi hàng
Giả sử cước phí gửi một bưu phẩm nặng $x$ kg là $f(x)=20$ (nghìn đồng) nếu $0<x\le1$ và $f(x)=30$ nếu $1<x\le2$. Xét giới hạn của $f(x)$ khi $x\to1$. So sánh với hàm $g(x)=x+1$ nếu $x<1$ và $g(x)=3-x$ nếu $x\ge1$ khi $x\to1$.

**Lời giải.** Với $f$: khi $x\to1^-$ ta có $0<x\le1$ nên $f(x)=20$, giới hạn trái là $20$; khi $x\to1^+$ ta có $1<x\le2$ nên $f(x)=30$, giới hạn phải là $30$. Hai giới hạn khác nhau nên $\lim\limits_{x\to1}f(x)$ không tồn tại.

Với $g$: khi $x\to1^-$, $g(x)=x+1\to2$; khi $x\to1^+$, $g(x)=3-x\to2$. Hai giới hạn bằng nhau nên $\lim\limits_{x\to1}g(x)=2$.

Vậy $f$ không có giới hạn tại $1$ (cước phí nhảy bậc), còn $g$ có giới hạn là $2$.
:::

## Giới hạn tại vô cực và giới hạn vô cực

Ta cũng xét $x$ lớn không giới hạn: $\lim\limits_{x\to+\infty}f(x)=L$ nếu $f(x)\to L$ với mọi dãy $x_n\to+\infty$; tương tự khi $x\to-\infty$.

:::theorem Các giới hạn cơ bản
1. $\lim\limits_{x\to\pm\infty}\dfrac{1}{x^k}=0$ với $k>0$ nguyên dương (và $\lim\limits_{x\to+\infty}x^k=+\infty$).
2. $\lim\limits_{x\to x_0^+}\dfrac{1}{x-x_0}=+\infty$ và $\lim\limits_{x\to x_0^-}\dfrac{1}{x-x_0}=-\infty$.
3. Với phân thức theo $x$ khi $x\to\pm\infty$, chia tử và mẫu cho luỹ thừa cao nhất của $x$.
:::

:::example Giới hạn tại vô cực và giới hạn vô cực
Tính a) $\lim\limits_{x\to+\infty}\dfrac{2x^2+x}{x^2+3}$; b) $\lim\limits_{x\to1^+}\dfrac{1}{x-1}$ và $\lim\limits_{x\to1^-}\dfrac{1}{x-1}$.

**Lời giải.** a) Chia tử và mẫu cho $x^2$: $\dfrac{2+\frac1x}{1+\frac3{x^2}}\to\dfrac{2+0}{1+0}=2$.

b) Khi $x\to1^+$, $x-1$ dương và tiến tới $0$ nên $\dfrac{1}{x-1}\to+\infty$. Khi $x\to1^-$, $x-1$ âm và tiến tới $0$ nên $\dfrac{1}{x-1}\to-\infty$.

Vậy a) $2$; b) giới hạn phải là $+\infty$, giới hạn trái là $-\infty$, nên giới hạn tại $1$ không tồn tại.
:::

**Kết nối.** Giới hạn hàm số mở rộng giới hạn dãy số ở bài trước: định nghĩa dùng chính giới hạn của dãy $f(x_n)$. Bài toán vận tốc tức thời ở đầu bài, giới hạn của $\dfrac{s(1+h)-s(1)}{h}$ khi $h\to0$, chính là đạo hàm của $s$ tại $t=1$. Giới hạn cũng cho phép nói hàm số liên tục: không bị "đứt" tại một điểm.

:::warning Những sai lầm thường gặp
- **Cho rằng hàm số không xác định tại $x_0$ thì không có giới hạn tại $x_0$.** **Dòng sai** $f(x)=\dfrac{x^2-1}{x-1}$ không xác định tại $1$ nên không có giới hạn tại $1$. **Vì sao?** Giới hạn chỉ xét các giá trị $x$ gần $x_0$ và khác $x_0$. **Sửa lại** $\lim\limits_{x\to1}f(x)=2$.
- **Coi dạng $\dfrac00$ là bằng $0$ hoặc không tồn tại.** **Dòng sai** $\lim\limits_{x\to2}\dfrac{x^2-4}{x-2}=\dfrac00=0$. **Vì sao?** $\dfrac00$ là dạng chưa xác định, cần biến đổi. **Sửa lại** Rút gọn $\dfrac{(x-2)(x+2)}{x-2}=x+2\to4$.
- **Bỏ qua giới hạn một phía.** **Dòng sai** hàm $\dfrac{|x|}{x}$ có giới hạn bằng $1$ tại $0$. **Vì sao?** Giới hạn phải bằng $1$ nhưng giới hạn trái bằng $-1$. **Sửa lại** Giới hạn hai phía khác nhau nên không tồn tại giới hạn.
- **Viết $\lim\limits_{x\to0}\dfrac1x=+\infty$.** **Dòng sai** $\dfrac1x\to+\infty$ khi $x\to0$. **Vì sao?** $x\to0^-$ cho $\dfrac1x\to-\infty$. **Sửa lại** Chỉ có $\lim\limits_{x\to0^+}\dfrac1x=+\infty$; giới hạn tại $0$ không tồn tại.
:::

## Thuật ngữ

:::terms
- giới hạn của hàm số | limit of a function
- giới hạn một phía | one-sided limit
- giới hạn bên trái | left-hand limit
- giới hạn bên phải | right-hand limit
- giới hạn tại vô cực | limit at infinity
- giới hạn vô cực | infinite limit
- dạng chưa xác định | indeterminate form
- biểu thức liên hợp | conjugate expression
- vận tốc tức thời | instantaneous velocity
:::

## Tóm tắt

- $\lim\limits_{x\to x_0}f(x)=L$ nếu mọi dãy $x_n\to x_0$ ($x_n\ne x_0$) cho $f(x_n)\to L$; giới hạn không phụ thuộc $f(x_0)$.
- Giới hạn của tổng, hiệu, tích, thương bằng tổng, hiệu, tích, thương các giới hạn (thương cần mẫu có giới hạn khác $0$).
- Với đa thức và phân thức có mẫu khác $0$ tại $x_0$, thay $x=x_0$.
- Dạng $\dfrac00$: phân tích thành nhân tử rồi rút gọn, hoặc nhân với biểu thức liên hợp.
- Giới hạn tồn tại khi và chỉ khi giới hạn trái bằng giới hạn phải.
- $\lim\limits_{x\to\pm\infty}\dfrac1{x^k}=0$; phân thức khi $x\to\pm\infty$: chia cho luỹ thừa cao nhất; $\lim\limits_{x\to x_0^\pm}\dfrac{1}{x-x_0}=\pm\infty$.

Giới hạn cho biết các giá trị của hàm số tiến về đâu khi biến tiến đến một điểm. Ngay cả khi hàm số không xác định tại điểm ấy, giới hạn vẫn có thể tồn tại. Nếu thay trực tiếp cho dạng vô định, hãy thử rút gọn biểu thức hoặc nhân với biểu thức liên hợp.

## Luyện tập

**Gợi ý cho bài đầu.** Biểu thức ở ý đầu là một đa thức. Bạn có thể tính giới hạn bằng cách thay trực tiếp giá trị mà biến tiến tới không?

:::exercise
Tính a) $\lim\limits_{x\to3}(x^2-2x+1)$; b) $\lim\limits_{x\to-1}\dfrac{2x+3}{x^2+2}$.

::hint
**Kiến thức:** đa thức và phân thức có mẫu khác $0$: thay $x=x_0$.

**Gợi ý các bước:**
1. Thay giá trị $x_0$.
2. Với câu b, kiểm tra mẫu khác $0$.

::solution
a) Hàm số $x^2-2x+1$ là đa thức nên liên tục tại $x=3$. Do đó
$$\lim_{x\to3}(x^2-2x+1)=3^2-2\cdot3+1=9-6+1=4.$$

b) Hàm số $\dfrac{2x+3}{x^2+2}$ xác định tại $x=-1$ vì mẫu tại đó bằng $(-1)^2+2=3\ne0$. Áp dụng quy tắc giới hạn của thương, ta có
$$\lim_{x\to-1}\frac{2x+3}{x^2+2}=\frac{2\cdot(-1)+3}{(-1)^2+2}=\frac13.$$

Vậy a) giới hạn bằng $4$; b) giới hạn bằng $\dfrac13$.

**Đáp số.** a) $4$; b) $\dfrac13$.
:::

:::exercise
Tính a) $\lim\limits_{x\to3}\dfrac{x^2-9}{x-3}$; b) $\lim\limits_{x\to2}\dfrac{x^2-5x+6}{x-2}$.

::hint
**Kiến thức:** dạng $\dfrac00$: phân tích thành nhân tử rồi rút gọn.

**Gợi ý các bước:**
1. Phân tích tử số.
2. Rút gọn thừa số chung rồi thay $x_0$.

::solution
a) Khi $x\to3$ thì $x\ne3$, và cả tử lẫn mẫu đều tiến tới $0$. Phân tích tử thành nhân tử rồi rút gọn:
$$\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3\quad(x\ne3).$$
Do đó $\lim\limits_{x\to3}\dfrac{x^2-9}{x-3}=\lim\limits_{x\to3}(x+3)=6$.

b) Khi $x\to2$ thì $x\ne2$, và cả tử lẫn mẫu đều tiến tới $0$. Ta có $x^2-5x+6=(x-2)(x-3)$ nên
$$\frac{x^2-5x+6}{x-2}=\frac{(x-2)(x-3)}{x-2}=x-3\quad(x\ne2).$$
Do đó $\lim\limits_{x\to2}\dfrac{x^2-5x+6}{x-2}=\lim\limits_{x\to2}(x-3)=-1$.

Vậy a) giới hạn bằng $6$; b) giới hạn bằng $-1$.

**Đáp số.** a) $6$; b) $-1$.
:::

:::exercise
Tính $\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}$.

::hint
**Kiến thức:** nhân tử và mẫu với biểu thức liên hợp $\sqrt{x+1}+1$.

**Gợi ý các bước:**
1. Dùng $(a-b)(a+b)=a^2-b^2$.
2. Rút gọn $x$ rồi thay $x=0$.

::solution
Khi $x\to0$, cả tử $\sqrt{x+1}-1$ lẫn mẫu $x$ đều tiến tới $0$. Ta nhân cả tử và mẫu với biểu thức liên hợp $\sqrt{x+1}+1$ (khác $0$ vì $\sqrt{x+1}\ge0$) với $x\ne0$:
$$\frac{\sqrt{x+1}-1}{x}=\frac{\left(\sqrt{x+1}-1\right)\left(\sqrt{x+1}+1\right)}{x\left(\sqrt{x+1}+1\right)}=\frac{(x+1)-1}{x\left(\sqrt{x+1}+1\right)}=\frac{1}{\sqrt{x+1}+1}.$$

Do đó
$$\lim_{x\to0}\frac{\sqrt{x+1}-1}{x}=\lim_{x\to0}\frac{1}{\sqrt{x+1}+1}=\frac{1}{\sqrt1+1}=\frac12.$$

Vậy giới hạn cần tìm bằng $\dfrac12$.

**Đáp số.** $\dfrac12$.
:::

:::exercise
Tính a) $\lim\limits_{x\to+\infty}\dfrac{3x^2-x+1}{x^2+2}$; b) $\lim\limits_{x\to+\infty}\dfrac{x+1}{x^2+1}$.

::hint
**Kiến thức:** chia tử và mẫu cho luỹ thừa cao nhất của $x$.

**Gợi ý các bước:**
1. Câu a: chia cho $x^2$.
2. Câu b: chia cho $x^2$ và để ý bậc.

::solution
a) Với $x\ne0$, chia cả tử và mẫu cho $x^2$ (luỹ thừa bậc cao nhất của mẫu):
$$\frac{3x^2-x+1}{x^2+2}=\frac{3-\frac1x+\frac1{x^2}}{1+\frac2{x^2}}.$$
Khi $x\to+\infty$ thì $\dfrac1x\to0$ và $\dfrac1{x^2}\to0$, nên giới hạn bằng $\dfrac{3-0+0}{1+0}=3$.

b) Tương tự, với $x\ne0$, chia cả tử và mẫu cho $x^2$:
$$\frac{x+1}{x^2+1}=\frac{\frac1x+\frac1{x^2}}{1+\frac1{x^2}}.$$
Khi $x\to+\infty$ thì tử tiến tới $0$ và mẫu tiến tới $1$, nên giới hạn bằng $\dfrac{0}{1}=0$.

Vậy a) giới hạn bằng $3$; b) giới hạn bằng $0$.

**Đáp số.** a) $3$; b) $0$.
:::

:::exercise
Với vật rơi tự do $s(t)=4{,}9t^2$ (mét), tính vận tốc tức thời tại $t=2$ giây bằng cách tính giới hạn của vận tốc trung bình trên đoạn $[2; 2+h]$ khi $h\to0$.

::hint
**Kiến thức:** $\dfrac{s(2+h)-s(2)}{h}$, rút gọn $h$ trước khi cho $h\to0$.

**Gợi ý các bước:**
1. Khai triển $(2+h)^2=4+4h+h^2$.
2. Rút gọn rồi lấy giới hạn.

::solution
Vận tốc trung bình của vật trên đoạn $[2; 2+h]$ (với $h\ne0$) là
$$\bar v=\frac{s(2+h)-s(2)}{h}.$$

Thay $s(t)=4{,}9t^2$, ta được
$$\bar v=\frac{4{,}9(2+h)^2-4{,}9\cdot2^2}{h}=\frac{4{,}9\left(4+4h+h^2-4\right)}{h}=\frac{4{,}9\left(4h+h^2\right)}{h}=4{,}9(4+h)=19{,}6+4{,}9h.$$

Vận tốc tức thời tại $t=2$ là giới hạn của vận tốc trung bình khi $h\to0$:
$$v(2)=\lim_{h\to0}(19{,}6+4{,}9h)=19{,}6.$$

Vậy vận tốc tức thời của vật tại $t=2$ giây là $19{,}6$ m/s.

**Đáp số.** $19{,}6$ m/s.
:::

:::exercise
Xét hàm số $f(x)=\dfrac{|x-2|}{x-2}$. Tính $\lim\limits_{x\to2^+}f(x)$, $\lim\limits_{x\to2^-}f(x)$ và cho biết có tồn tại $\lim\limits_{x\to2}f(x)$ không.

::hint
**Kiến thức:** $|x-2|=x-2$ khi $x>2$ và $|x-2|=-(x-2)$ khi $x<2$.

**Gợi ý các bước:**
1. Rút gọn $f(x)$ trên từng phía.
2. So sánh hai giới hạn một phía.

::solution
Hàm số $f(x)=\dfrac{|x-2|}{x-2}$ xác định với mọi $x\ne2$.

Với $x>2$: $x-2>0$ nên $|x-2|=x-2$ và $f(x)=1$. Do đó
$$\lim_{x\to2^+}f(x)=1.$$

Với $x<2$: $x-2<0$ nên $|x-2|=-(x-2)$ và $f(x)=-1$. Do đó
$$\lim_{x\to2^-}f(x)=-1.$$

Ta thấy $\lim\limits_{x\to2^+}f(x)=1\ne-1=\lim\limits_{x\to2^-}f(x)$, tức là giới hạn phải và giới hạn trái khác nhau.

Vậy giới hạn phải bằng $1$, giới hạn trái bằng $-1$, và không tồn tại $\lim\limits_{x\to2}f(x)$.

**Đáp số.** $1$ và $-1$; không tồn tại giới hạn tại $2$.
:::

:::exercise
Cho hàm số $f(x)=\dfrac{x^2-1}{x-1}$. Xét tính đúng sai của các mệnh đề sau:

a) $f$ xác định tại $x=1$.

b) $\lim\limits_{x\to1}f(x)=2$.

c) $\lim\limits_{x\to0}f(x)=1$.

d) $\lim\limits_{x\to+\infty}f(x)=1$.

::hint
**Kiến thức:** với $x\ne1$, $f(x)=x+1$.

**Gợi ý các bước:**
1. Rút gọn $f(x)$.
2. Tính các giới hạn của $x+1$.

::solution
Hàm số $f(x)=\dfrac{x^2-1}{x-1}$ có tập xác định $\mathbb{R}\setminus\{1\}$. Với $x\ne1$ ta có
$$f(x)=\frac{(x-1)(x+1)}{x-1}=x+1.$$

a) **Sai.** Tại $x=1$ mẫu $x-1=0$ nên $f$ không xác định tại $x=1$.

b) **Đúng.** Ta có $\lim\limits_{x\to1}f(x)=\lim\limits_{x\to1}(x+1)=2$.

c) **Đúng.** Ta có $\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0}(x+1)=1$.

d) **Sai.** Ta có $f(x)=x+1\to+\infty$ khi $x\to+\infty$, nên $\lim\limits_{x\to+\infty}f(x)=+\infty\ne1$.

Vậy các mệnh đề b), c) đúng; các mệnh đề a), d) sai.

**Đáp số.** a) Sai; b) Đúng; c) Đúng; d) Sai.
:::

:::exercise
Tính $\lim\limits_{x\to2}\dfrac{x^3-8}{x-2}$.

::hint
**Kiến thức:** $x^3-8=(x-2)(x^2+2x+4)$.

**Gợi ý các bước:**
1. Phân tích tử số.
2. Rút gọn rồi thay $x=2$.

::solution
Khi $x\to2$ thì $x\ne2$, và cả tử lẫn mẫu đều tiến tới $0$. Ta phân tích tử bằng hằng đẳng thức $a^3-b^3=(a-b)\left(a^2+ab+b^2\right)$:
$$\frac{x^3-8}{x-2}=\frac{(x-2)\left(x^2+2x+4\right)}{x-2}=x^2+2x+4\quad(x\ne2).$$

Do đó
$$\lim_{x\to2}\frac{x^3-8}{x-2}=\lim_{x\to2}\left(x^2+2x+4\right)=4+4+4=12.$$

Vậy giới hạn cần tìm bằng $12$.

**Đáp số.** $12$.
:::

:::exercise Ôn tập
Dùng định nghĩa giới hạn của hàm số qua dãy số và giới hạn của dãy số ở bài trước, chứng tỏ $\lim\limits_{x\to2}x^2=4$ bằng cách xét dãy $x_n=2+\dfrac1n$.

::hint
**Kiến thức:** $\lim x_n=2$ và tính $f(x_n)=x_n^2$; $\lim\dfrac1n=0$.

**Gợi ý các bước:**
1. Tính $x_n^2$.
2. Lấy giới hạn của dãy.

::solution
Xét hàm số $f(x)=x^2$ và dãy số $x_n=2+\dfrac1n$. Ta có $x_n\ne2$ với mọi $n$, và $\lim x_n=2+\lim\dfrac1n=2+0=2$.

Tính giá trị của hàm số tại các điểm của dãy:
$$f(x_n)=\left(2+\frac1n\right)^2=4+\frac4n+\frac1{n^2}.$$

Vì $\lim\dfrac1n=0$ và $\lim\dfrac1{n^2}=0$ nên
$$\lim f(x_n)=4+4\cdot0+0=4.$$

Với một dãy bất kì $(x_n)$ thoả mãn $x_n\ne2$ và $x_n\to2$, theo quy tắc giới hạn của tích ta có $\lim x_n^2=\lim x_n\cdot\lim x_n=2\cdot2=4$. Vậy $\lim f(x_n)=4$ với mọi dãy như vậy, và theo định nghĩa giới hạn của hàm số qua dãy số, $\lim\limits_{x\to2}x^2=4$.

**Đáp số.** $\lim\limits_{x\to2}x^2=4$.
:::

:::exercise Thử thách
Tính $\lim\limits_{x\to0}\dfrac{\sqrt{1+x}-\sqrt{1-x}}{x}$.

::hint
**Kiến thức:** nhân tử và mẫu với $\sqrt{1+x}+\sqrt{1-x}$.

**Gợi ý các bước:**
1. Tử số thành $(1+x)-(1-x)=2x$.
2. Rút gọn $x$.

::solution
Khi $x\to0$, cả tử lẫn mẫu đều tiến tới $0$. Với $x\ne0$ gần $0$ (cụ thể $|x|<1$), ta nhân cả tử và mẫu với biểu thức liên hợp $\sqrt{1+x}+\sqrt{1-x}$ (dương nên khác $0$):
$$\frac{\sqrt{1+x}-\sqrt{1-x}}{x}=\frac{(1+x)-(1-x)}{x\left(\sqrt{1+x}+\sqrt{1-x}\right)}=\frac{2x}{x\left(\sqrt{1+x}+\sqrt{1-x}\right)}=\frac{2}{\sqrt{1+x}+\sqrt{1-x}}.$$

Do đó
$$\lim_{x\to0}\frac{\sqrt{1+x}-\sqrt{1-x}}{x}=\lim_{x\to0}\frac{2}{\sqrt{1+x}+\sqrt{1-x}}=\frac{2}{1+1}=1.$$

Vậy giới hạn cần tìm bằng $1$.

**Đáp số.** $1$.
:::

## Kiểm tra mini

:::quiz
::mc NB
$\lim\limits_{x\to2}\dfrac{x^2+1}{x-1}$ bằng
A. $3$.
B. $5$.
C. $+\infty$.
D. $1$.
::key B
Mẫu tại $x=2$ khác $0$ nên thay $x=2$: $\dfrac{4+1}{2-1}=5$.

::mc TH
$\lim\limits_{x\to3}\dfrac{x^2-9}{x-3}$ bằng
A. $0$.
B. $3$.
C. $6$.
D. không tồn tại.
::key C
$\dfrac{x^2-9}{x-3}=x+3\to6$. Phương án A coi dạng $\dfrac00$ bằng $0$.

::mc TH
$\lim\limits_{x\to+\infty}\dfrac{2x+1}{x-3}$ bằng
A. $1$.
B. $+\infty$.
C. $-3$.
D. $2$.
::key D
Chia tử và mẫu cho $x$: $\dfrac{2+\frac1x}{1-\frac3x}\to2$.

::mc NB
$\lim\limits_{x\to0^+}\dfrac1x$ bằng
A. $+\infty$.
B. $-\infty$.
C. $0$.
D. $1$.
::key A
Với $x>0$ nhỏ dần, $\dfrac1x$ dương và lớn không giới hạn. Phương án B là giới hạn khi $x\to0^-$.

::tf NB NB TH TH
Cho hàm số $g(x)=x+2$ nếu $x<1$ và $g(x)=4-x$ nếu $x\ge1$. Xét tính đúng sai của các mệnh đề sau:
a) $\lim\limits_{x\to1^-}g(x)=3$.
b) $\lim\limits_{x\to1^+}g(x)=4$.
c) $\lim\limits_{x\to1}g(x)=3$.
d) $g(1)=4$.
::key Đ S Đ S
a) Đúng: $x+2\to3$. b) Sai: $4-x\to3$. c) Đúng: hai giới hạn một phía cùng bằng $3$. d) Sai: $g(1)=4-1=3$.

::sa VD
Tính $\lim\limits_{x\to1}\dfrac{x^2-1}{x-1}$.
::key 2
$\dfrac{x^2-1}{x-1}=x+1\to2$.

::sa TH
Tính $\lim\limits_{x\to+\infty}\dfrac{5x^2+1}{x^2-2}$.
::key 5
Chia cho $x^2$: $\dfrac{5+\frac1{x^2}}{1-\frac2{x^2}}\to5$.

::sa TH
Lan để quên cốc nước lạnh trên bàn. Sau $t$ phút, nhiệt độ của nước là $T(t)=\dfrac{30t+10}{t+5}$ (°C). Nếu để rất lâu, nhiệt độ của nước tiến dần tới nhiệt độ phòng. Nhiệt độ phòng là bao nhiêu độ C?
::key 30
Ta có $\lim\limits_{t\to+\infty}\dfrac{30t+10}{t+5}=\lim\limits_{t\to+\infty}\dfrac{30+\frac{10}{t}}{1+\frac{5}{t}}=30$. Nhiệt độ phòng là $30$ °C.
:::
