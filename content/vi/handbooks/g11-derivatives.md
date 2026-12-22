---
title: "Đạo hàm"
slug: dao-ham-lop-11
grade: 11
chapter: derivatives
description: "Toán lớp 11 • Đạo hàm. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Nhiệt độ của cốc nước sau $t$ phút được mô tả bởi $T(t)=20+60e^{-0{,}1t}$. Đúng vào phút thứ mười, nước đang nguội nhanh đến mức nào?

Câu hỏi về tốc độ nguội ngay tại một thời điểm chính là câu hỏi về đạo hàm. Cẩm nang này đi từ ý nghĩa của đạo hàm đến các quy tắc tính và đạo hàm cấp hai, để bạn đọc được sự thay đổi ẩn sau mỗi công thức.

## Kiến thức cần nhớ

:::definition Đạo hàm tại một điểm
Cho hàm số $y=f(x)$ xác định trên khoảng $(a; b)$ và $x_0\in(a; b)$. Nếu giới hạn
$$\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$$
tồn tại và hữu hạn thì giới hạn đó gọi là **đạo hàm** của $f$ tại $x_0$, kí hiệu $f'(x_0)$, và $f$ gọi là **có đạo hàm** tại $x_0$. Đặt $x=x_0+h$, ta cũng có
$$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}.$$
:::

:::theorem Phương trình tiếp tuyến
Nếu $f$ có đạo hàm tại $x_0$ thì tiếp tuyến của đồ thị tại điểm $M(x_0; f(x_0))$ có phương trình
$$y=f'(x_0)(x-x_0)+f(x_0).$$
:::

:::theorem Có đạo hàm thì liên tục
Nếu hàm số $f$ có đạo hàm tại $x_0$ thì $f$ liên tục tại $x_0$.
:::

:::theorem Bảng đạo hàm
Với $c$, $a$ là hằng số ($a>0$, $a\neq1$):
- $(c)'=0$, $(x)'=1$.
- $(x^n)'=nx^{n-1}$ ($n\in\mathbb{N}^*$).
- $(\sqrt x)'=\dfrac1{2\sqrt x}$ ($x>0$), $\left(\dfrac1x\right)'=-\dfrac1{x^2}$ ($x\neq0$).
- $(e^x)'=e^x$, $(a^x)'=a^x\ln a$.
- $(\ln x)'=\dfrac1x$, $(\log_ax)'=\dfrac1{x\ln a}$ ($x>0$).
:::

:::theorem Quy tắc tổng, hiệu, tích, thương
Giả sử $u=u(x)$ và $v=v(x)$ có đạo hàm. Khi đó
- $(u\pm v)'=u'\pm v'$ và $(ku)'=ku'$ ($k$ là hằng số).
- $(uv)'=u'v+uv'$.
- $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$ (với $v\neq0$).
:::

:::theorem Quy tắc hàm hợp
Nếu $y=f(u)$ và $u=g(x)$ đều có đạo hàm thì $y'_x=f'(u)\cdot g'(x)$. Đặc biệt:
$$\left(u^n\right)'=nu^{n-1}u',\qquad\left(e^u\right)'=u'e^u,\qquad(\ln u)'=\frac{u'}{u}.$$
:::

:::definition Đạo hàm cấp hai
Cho hàm số $y=f(x)$ có đạo hàm $f'(x)$ trên một khoảng. Nếu $f'$ lại có đạo hàm thì đạo hàm của $f'$ gọi là **đạo hàm cấp hai** của $f$, kí hiệu $f''(x)$ hoặc $y''$:
$$f''(x)=\left(f'(x)\right)'.$$
:::

:::theorem Ý nghĩa cơ học: gia tốc
Nếu chuyển động có quãng đường $s=s(t)$ thì vận tốc là $v(t)=s'(t)$ và **gia tốc** là
$$a(t)=v'(t)=s''(t).$$
Đơn vị của gia tốc là m/s$^2$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Đạo hàm

Bạn dùng dạng này khi cần hiểu đạo hàm như tốc độ thay đổi tức thời của một đại lượng.

:::example
Xét tính đúng sai của các mệnh đề sau:

a) Hàm số $y=|x|$ có đạo hàm tại $x=0$.

b) Nếu $f$ có đạo hàm tại $x_0$ thì $f$ liên tục tại $x_0$.

c) Đạo hàm $f'(x_0)$ là hệ số góc của tiếp tuyến của đồ thị tại điểm có hoành độ $x_0$.

d) Với $f(x)=x^3$ thì $f'(2)=6$.

**Kiến thức:** định nghĩa đạo hàm; mối liên hệ có đạo hàm và liên tục; ý nghĩa hình học.

**Các bước gợi ý**
1. Nhớ hai giới hạn một bên của $|x|$ tại $0$.
2. Câu d: dùng kết quả $f'(2)=12$ đã tính.

**Lời giải**

a) **Sai.** Với $y=|x|$ ta có $y(0)=0$ và tỉ số $\dfrac{|x|-0}{x-0}=\dfrac{|x|}{x}$. Giới hạn bên phải là $1$, giới hạn bên trái là $-1$; hai giới hạn khác nhau nên $y=|x|$ không có đạo hàm tại $x=0$.

b) **Đúng.** Nếu $f$ có đạo hàm tại $x_0$ thì $f$ liên tục tại $x_0$. Thật vậy, với $x\neq x_0$:
$$f(x)-f(x_0)=\frac{f(x)-f(x_0)}{x-x_0}\cdot(x-x_0)\to f'(x_0)\cdot0=0\quad(x\to x_0),$$
tức là $\lim_{x\to x_0}f(x)=f(x_0)$.

c) **Đúng.** Theo ý nghĩa hình học của đạo hàm, $f'(x_0)$ là hệ số góc của tiếp tuyến của đồ thị hàm số $y=f(x)$ tại điểm có hoành độ $x_0$.

d) **Sai.** Với $f(x)=x^3$ ta có $f'(x)=3x^2$, nên $f'(2)=3\cdot4=12$, không phải $6$.

Vậy các mệnh đề b), c) đúng; các mệnh đề a), d) sai.

**Đáp số.** a) Sai; b) Đúng; c) Đúng; d) Sai.
:::

### Dạng 2. Các quy tắc tính đạo hàm

Các quy tắc tính đạo hàm giúp bạn đi nhanh, miễn là nhận ra đúng hàm hợp và tích, thương.

:::example
Xét tính đúng sai của các mệnh đề sau:

a) $\left(\sqrt x\right)'=\dfrac1{\sqrt x}$.

b) $(uv)'=u'v+uv'$.

c) $\left(e^{2x}\right)'=2e^{2x}$.

d) $\left(2^x\right)'=2^x$.

**Kiến thức:** bảng đạo hàm và quy tắc hàm hợp.

**Các bước gợi ý**
1. Đối chiếu từng mệnh đề với công thức.
2. Chú ý các hệ số và thừa số $\ln a$.

**Lời giải**

a) **Sai.** Công thức đúng là $\left(\sqrt x\right)'=\dfrac1{2\sqrt x}$ $(x>0)$, không phải $\dfrac1{\sqrt x}$.

b) **Đúng.** Đây là quy tắc đạo hàm của một tích: $(uv)'=u'v+uv'$.

c) **Đúng.** Theo quy tắc hàm hợp với $u=2x$: $\left(e^{2x}\right)'=e^{2x}\cdot(2x)'=2e^{2x}$.

d) **Sai.** Công thức đúng là $\left(a^x\right)'=a^x\ln a$, nên $\left(2^x\right)'=2^x\ln2$, khác $2^x$ vì $\ln2\neq1$.

Vậy các mệnh đề b), c) đúng; các mệnh đề a), d) sai.

**Đáp số.** a) Sai; b) Đúng; c) Đúng; d) Sai.
:::

### Dạng 3. Đạo hàm cấp hai

Đạo hàm cấp hai cho biết tốc độ thay đổi của chính tốc độ, như gia tốc trong chuyển động.

:::example
Giả sử một quả bóng được ném thẳng đứng, sau $t$ giây ở độ cao $s(t)=20t-5t^2$ mét (số liệu giả định).

a) Tính vận tốc tại $t=1$ và gia tốc.

b) Sau bao lâu bóng lên đến độ cao lớn nhất, và độ cao đó là bao nhiêu?

**Kiến thức:** $v=s'$, $a=s''$; tại điểm cao nhất vận tốc bằng $0$.

**Các bước gợi ý**
1. Tính $v(t)$ và $a(t)$.
2. Giải $v(t)=0$ rồi tính $s$.

**Lời giải**

Vận tốc là $v(t)=s'(t)$ và gia tốc là $a(t)=s''(t)$, với $t\ge0$. Từ $s(t)=20t-5t^2$, ta có
$$v(t)=20-10t,\qquad a(t)=-10.$$

a) Thay $t=1$, ta được $v(1)=20-10=10$ (m/s). Gia tốc là hằng số $a=-10$ (m/s$^2$) tại mọi thời điểm.

b) Bóng lên đến độ cao lớn nhất khi vận tốc đổi dấu từ dương sang âm, tức là khi $v(t)=0$. Giải $20-10t=0$ ta được $t=2$. Với $0\le t<2$ thì $v(t)>0$ (bóng đang lên), với $t>2$ thì $v(t)<0$ (bóng đang xuống). Độ cao lớn nhất là
$$s(2)=20\cdot2-5\cdot2^2=40-20=20\ \text{(m)}.$$

Vậy a) $v(1)=10$ m/s và gia tốc là $-10$ m/s$^2$; b) sau $2$ giây bóng lên đến độ cao lớn nhất, bằng $20$ m.

**Đáp số.** a) $v(1)=10$ m/s, $a=-10$ m/s$^2$; b) $t=2$ giây, độ cao $20$ m.
:::

### Dạng 4. Tính đạo hàm bằng định nghĩa

Tính đạo hàm bằng định nghĩa chậm hơn, nhưng giúp bạn thấy rõ vì sao các quy tắc lại đúng.

:::example
Tính đạo hàm bằng định nghĩa:

a) $f(x)=x^2$ tại $x_0=3$.

b) $f(x)=\dfrac1x$ tại $x_0=2$.

**Lời giải**

a) Với $x\neq3$: $\dfrac{x^2-9}{x-3}=\dfrac{(x-3)(x+3)}{x-3}=x+3$. Khi $x\to3$ giá trị này tiến về $6$. Vậy $f'(3)=6$.

b) Với $x\neq2$:
$$\frac{\frac1x-\frac12}{x-2}=\frac{\frac{2-x}{2x}}{x-2}=-\frac{1}{2x}.$$
Khi $x\to2$ giá trị này tiến về $-\dfrac14$. Vậy $f'(2)=-\dfrac14$.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Thay thẳng $x=x_0$ vào tỉ số.**

**Dễ nhầm.** $\dfrac{x^2-9}{x-3}$ tại $x=3$ cho $\dfrac00=0$, nên $f'(3)=0$.

**Vì sao?** $\dfrac00$ chưa xác định, phải rút gọn thừa số $x-3$ trước.

**Sửa lại.** Tỉ số bằng $x+3$ nên giới hạn là $6$.
:::

:::warning
**Đạo hàm của tích bằng tích các đạo hàm.**

**Dễ nhầm.** $(x\cdot x^2)'=1\cdot2x=2x$.

**Vì sao?** Quy tắc tích có hai số hạng $u'v+uv'$.

**Sửa lại.** $(x^3)'=3x^2$, và $1\cdot x^2+x\cdot2x=3x^2$.
:::

:::warning
**Nhầm đạo hàm cấp hai với bình phương đạo hàm.**

**Dễ nhầm.** $(e^{2x})''=\left((e^{2x})'\right)^2=4e^{4x}$.

**Vì sao?** $y''$ là đạo hàm của $y'$, không phải bình phương của $y'$.

**Sửa lại.** $(e^{2x})''=\left(2e^{2x}\right)'=4e^{2x}$.
:::

:::warning
**Cho rằng liên tục thì có đạo hàm.**

**Dễ nhầm.** $y=|x|$ liên tục tại $0$ nên có đạo hàm tại $0$.

**Vì sao?** Chiều ngược lại của định lí không đúng; hai giới hạn một bên là $1$ và $-1$.

**Sửa lại.** $|x|$ liên tục nhưng không có đạo hàm tại $0$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** So sánh dấu của đạo hàm với hướng đi của tiếp tuyến. Một tiếp tuyến dốc xuống khi nhìn từ trái sang phải có hệ số góc mang dấu gì?

### Nhận biết

:::exercise Nhận biết
Tính đạo hàm:

a) $y=x^5-4x^3+2x-9$.

b) $y=3\sqrt x-\dfrac2x$.

c) $y=\sqrt x-\dfrac{x^2}2+7$.

d) $y=\pi$.

::hint
**Kiến thức:** bảng đạo hàm, $(u\pm v)'=u'\pm v'$, $(ku)'=ku'$.

**Các bước gợi ý**
1. Lấy đạo hàm từng số hạng.
2. Cộng lại, chú ý hằng số có đạo hàm bằng $0$.

::solution
Áp dụng các công thức $\left(x^n\right)'=nx^{n-1}$, $\left(\sqrt x\right)'=\dfrac{1}{2\sqrt x}$ $(x>0)$, $\left(\dfrac1x\right)'=-\dfrac{1}{x^2}$ $(x\neq0)$, $(c)'=0$ và quy tắc đạo hàm của tổng, hiệu, tích của hằng số với hàm số.

a) $y'=5x^4-4\cdot3x^2+2-0=5x^4-12x^2+2$.

b) Điều kiện: $x>0$. Ta có
$$y'=3\cdot\frac{1}{2\sqrt x}-2\cdot\left(-\frac{1}{x^2}\right)=\frac{3}{2\sqrt x}+\frac{2}{x^2}.$$

c) Điều kiện: $x\ge0$ (đạo hàm xét với $x>0$). Ta có
$$y'=\frac{1}{2\sqrt x}-\frac{2x}{2}+0=\frac{1}{2\sqrt x}-x.$$

d) Vì $\pi$ là hằng số nên $y'=0$.

Vậy đạo hàm của các hàm số lần lượt là $5x^4-12x^2+2$; $\dfrac{3}{2\sqrt x}+\dfrac{2}{x^2}$; $\dfrac{1}{2\sqrt x}-x$; $0$.

**Đáp số.** a) $5x^4-12x^2+2$; b) $\dfrac3{2\sqrt x}+\dfrac2{x^2}$; c) $\dfrac1{2\sqrt x}-x$; d) $0$.
:::

:::exercise Nhận biết
Tính đạo hàm cấp hai:

a) $y=x^5-2x^3+x$.

b) $y=e^{3x}$.

c) $y=\ln(2x+1)$.

d) $y=x^2e^x$.

::hint
**Kiến thức:** $y''=(y')'$; các quy tắc tích, thương, hàm hợp.

**Các bước gợi ý**
1. Tính $y'$ trước.
2. Lấy đạo hàm của $y'$, dùng lại quy tắc nếu cần.

::solution
Đạo hàm cấp hai của hàm số $y=f(x)$ là $y''=(y')'$. Ta dùng các công thức $(x^n)'=nx^{n-1}$, $\left(e^{kx}\right)'=ke^{kx}$, $(\ln u)'=\dfrac{u'}{u}$, $(uv)'=u'v+uv'$ và $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.

a) Hàm số xác định trên $\mathbb R$. Ta có $y'=5x^4-6x^2+1$. Suy ra
$$y''=(5x^4-6x^2+1)'=20x^3-12x.$$

b) Ta có $y'=3e^{3x}$. Suy ra
$$y''=3\cdot3e^{3x}=9e^{3x}.$$

c) Điều kiện xác định: $2x+1>0$, tức là $x>-\dfrac12$. Ta có $y'=\dfrac{2}{2x+1}$. Suy ra
$$y''=\frac{0\cdot(2x+1)-2\cdot2}{(2x+1)^2}=-\frac{4}{(2x+1)^2}.$$

d) Theo quy tắc đạo hàm của một tích, ta có
$$y'=2xe^x+x^2e^x=(x^2+2x)e^x.$$
Áp dụng tiếp quy tắc đó cho $y'$, ta được
$$\begin{aligned}y''&=(2x+2)e^x+(x^2+2x)e^x\\&=(x^2+4x+2)e^x.\end{aligned}$$

Vậy a) $y''=20x^3-12x$; b) $y''=9e^{3x}$; c) $y''=-\dfrac{4}{(2x+1)^2}$; d) $y''=(x^2+4x+2)e^x$.

**Đáp số.** a) $20x^3-12x$; b) $9e^{3x}$; c) $-\dfrac4{(2x+1)^2}$; d) $(x^2+4x+2)e^x$.
:::

### Thông hiểu

:::exercise Thông hiểu
Tính đạo hàm bằng định nghĩa:

a) $f(x)=2x^2-x$ tại $x_0=1$.

b) $f(x)=x^3$ tại $x_0=2$.

c) $f(x)=\dfrac1x$ tại $x_0=-1$.

d) $f(x)=\sqrt x$ tại $x_0=4$.

::hint
**Kiến thức:** $f'(x_0)=\displaystyle\lim_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}$.

**Các bước gợi ý**
1. Lập tỉ số rồi phân tích tử thành nhân tử chứa $x-x_0$ (câu d: nhân với biểu thức liên hợp).
2. Rút gọn rồi cho $x\to x_0$.

::solution
Áp dụng định nghĩa: $f'(x_0)=\lim_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}$.

a) Ta có $f(1)=2\cdot1^2-1=1$. Với $x\neq1$:
$$\frac{f(x)-f(1)}{x-1}=\frac{2x^2-x-1}{x-1}=\frac{(2x+1)(x-1)}{x-1}=2x+1.$$
Khi $x\to1$ thì $2x+1\to3$. Vậy $f'(1)=3$.

b) Ta có $f(2)=2^3=8$. Với $x\neq2$:
$$\frac{f(x)-f(2)}{x-2}=\frac{x^3-8}{x-2}=\frac{(x-2)\left(x^2+2x+4\right)}{x-2}=x^2+2x+4.$$
Khi $x\to2$ thì $x^2+2x+4\to4+4+4=12$. Vậy $f'(2)=12$.

c) Ta có $f(-1)=\dfrac1{-1}=-1$. Với $x\neq0$, $x\neq-1$:
$$\frac{f(x)-f(-1)}{x-(-1)}=\frac{\frac1x+1}{x+1}=\frac{\frac{1+x}{x}}{x+1}=\frac1x.$$
Khi $x\to-1$ thì $\dfrac1x\to-1$. Vậy $f'(-1)=-1$.

d) Ta có $f(4)=\sqrt4=2$. Với $x>0$, $x\neq4$:
$$\frac{f(x)-f(4)}{x-4}=\frac{\sqrt x-2}{x-4}=\frac{\sqrt x-2}{(\sqrt x-2)(\sqrt x+2)}=\frac{1}{\sqrt x+2}.$$
Khi $x\to4$ thì $\dfrac{1}{\sqrt x+2}\to\dfrac14$. Vậy $f'(4)=\dfrac14$.

Vậy $f'(1)=3$, $f'(2)=12$, $f'(-1)=-1$, $f'(4)=\dfrac14$.
:::

:::exercise Thông hiểu
Viết phương trình tiếp tuyến của đồ thị:

a) $y=x^2$ tại điểm có hoành độ $-1$.

b) $y=x^3$ tại điểm có hoành độ $2$.

c) $y=\dfrac1x$ tại điểm có hoành độ $\dfrac12$.

::hint
**Kiến thức:** $y=f'(x_0)(x-x_0)+f(x_0)$; $(x^2)'=2x$, $(x^3)'=3x^2$, $\left(\dfrac1x\right)'=-\dfrac1{x^2}$.

**Các bước gợi ý**
1. Tính $f(x_0)$ và $f'(x_0)$.
2. Thay vào công thức rồi rút gọn.

::solution
Phương trình tiếp tuyến của đồ thị hàm số $y=f(x)$ tại điểm có hoành độ $x_0$ là
$$y=f'(x_0)(x-x_0)+f(x_0).$$

a) Với $f(x)=x^2$ ta có $f'(x)=2x$. Tại $x_0=-1$: $f(-1)=1$ và $f'(-1)=-2$. Phương trình tiếp tuyến là
$$y=-2(x+1)+1=-2x-1.$$

b) Với $f(x)=x^3$ ta có $f'(x)=3x^2$. Tại $x_0=2$: $f(2)=8$ và $f'(2)=12$. Phương trình tiếp tuyến là
$$y=12(x-2)+8=12x-16.$$

c) Với $f(x)=\dfrac1x$ ta có $f'(x)=-\dfrac{1}{x^2}$. Tại $x_0=\dfrac12$: $f\left(\dfrac12\right)=2$ và $f'\left(\dfrac12\right)=-\dfrac{1}{1/4}=-4$. Phương trình tiếp tuyến là
$$y=-4\left(x-\frac12\right)+2=-4x+4.$$

Vậy các tiếp tuyến lần lượt là $y=-2x-1$, $y=12x-16$ và $y=-4x+4$.
:::

:::exercise Thông hiểu
Giả sử một vật chuyển động với $s(t)=t^3-3t^2+5t$ mét sau $t$ giây (số liệu giả định).

a) Tính vận tốc và gia tốc tại $t=2$. Chuyển động nhanh dần hay chậm dần?

b) Tìm thời điểm gia tốc bằng $0$ và vận tốc lúc đó.

::hint
**Kiến thức:** $v=s'$, $a=s''$; nhanh dần khi $v$ và $a$ cùng dấu.

**Các bước gợi ý**
1. Tính $v(t)$ và $a(t)$.
2. Thay giá trị rồi xét dấu.

::solution
Vận tốc tức thời là đạo hàm cấp một của quãng đường, gia tốc tức thời là đạo hàm cấp hai: $v(t)=s'(t)$, $a(t)=s''(t)$, với $t\ge0$. Từ $s(t)=t^3-3t^2+5t$, ta có
$$v(t)=3t^2-6t+5,\qquad a(t)=6t-6.$$

a) Thay $t=2$, ta được $v(2)=3\cdot4-6\cdot2+5=5$ (m/s) và $a(2)=6\cdot2-6=6$ (m/s$^2$). Vì $v(2)>0$ và $a(2)>0$ cùng dấu nên tại thời điểm $t=2$ chuyển động nhanh dần.

b) Giải $a(t)=0$, tức $6t-6=0$, ta được $t=1$ (thoả mãn $t\ge0$). Khi đó $v(1)=3-6+5=2$ (m/s).

Vậy a) tại $t=2$ giây, vận tốc là $5$ m/s, gia tốc là $6$ m/s$^2$ và chuyển động nhanh dần; b) gia tốc bằng $0$ tại $t=1$ giây, lúc đó vận tốc là $2$ m/s.

**Đáp số.** a) $v=5$ m/s, $a=6$ m/s$^2$, nhanh dần; b) $t=1$ giây, $v=2$ m/s.
:::

### Vận dụng

:::exercise Vận dụng
Giả sử một vật rơi tự do, sau $t$ giây đi được $s(t)=5t^2$ mét (số liệu giả định).

a) Tính vận tốc tức thời tại $t=3$ bằng định nghĩa.

b) Dùng $s'(t)=10t$, sau bao nhiêu giây vật đạt vận tốc $40$ m/s?

::hint
**Kiến thức:** $v(t_0)=s'(t_0)$.

**Các bước gợi ý**
1. a) Rút gọn $\dfrac{5t^2-45}{t-3}$.
2. b) Giải $10t=40$.

::solution
Vận tốc tức thời tại thời điểm $t_0$ là $v(t_0)=s'(t_0)=\lim_{t\to t_0}\dfrac{s(t)-s(t_0)}{t-t_0}$.

a) Ta có $s(3)=5\cdot3^2=45$. Với $t\neq3$:
$$\frac{s(t)-s(3)}{t-3}=\frac{5t^2-45}{t-3}=\frac{5(t-3)(t+3)}{t-3}=5(t+3).$$
Khi $t\to3$ thì $5(t+3)\to30$. Vậy $v(3)=30$ m/s.

b) Vận tốc tại thời điểm $t$ là $v(t)=s'(t)=10t$. Cho $v(t)=40$ ta được $10t=40$, suy ra $t=4$ (giây), thoả mãn $t>0$.

Vậy vận tốc tức thời tại $t=3$ giây là $30$ m/s, và vật đạt vận tốc $40$ m/s sau $4$ giây.
:::

:::exercise Vận dụng
Giả sử nhiệt độ của một cốc nước sau $t$ phút là $T(t)=20+60e^{-0{,}1t}$ ($^\circ$C) (số liệu giả định). Tính $T'(10)$ (làm tròn đến hàng phần mười) và nêu ý nghĩa.

::hint
**Kiến thức:** $\left(e^{kt}\right)'=ke^{kt}$, $e^{-1}=\dfrac1e\approx0{,}3679$.

**Các bước gợi ý**
1. Tính $T'(t)$ bằng quy tắc hàm hợp.
2. Thay $t=10$.

::solution

Câu hỏi nhắm tới một thời điểm cụ thể. Đạo hàm cho biết cả chiều thay đổi lẫn mức thay đổi tức thời của nhiệt độ.

Nhiệt độ là $T(t)=20+60e^{-0{,}1t}$ ($^\circ$C) với $t$ là số phút ($t\ge0$). Tốc độ thay đổi nhiệt độ là $T'(t)$.

Áp dụng quy tắc hàm hợp:
$$T'(t)=0+60\cdot(-0{,}1)e^{-0{,}1t}=-6e^{-0{,}1t}.$$

Thay $t=10$ vào, ta được
$$T'(10)=-6e^{-1}=-\frac6e\approx-2{,}2.$$

Dấu âm cho biết nhiệt độ đang giảm.

Vậy tại phút thứ $10$, nhiệt độ của cốc nước đang giảm khoảng $2{,}2\,^\circ$C mỗi phút.

**Đáp số.** $T'(10)\approx-2{,}2$ ($^\circ$C/phút), nghĩa là nhiệt độ đang giảm.
:::

:::exercise Vận dụng
Ôn lại lôgarit. Dùng $a^x=e^{x\ln a}$ và công thức đổi cơ số $\log_ax=\dfrac{\ln x}{\ln a}$, tính đạo hàm của:

a) $y=3^x$.

b) $y=\log_2x$.

::hint
**Kiến thức:** $(e^u)'=u'e^u$ và $(\ln x)'=\dfrac1x$.

**Các bước gợi ý**
1. Viết lại hàm theo $e$ hoặc $\ln$.
2. Đạo hàm, nhớ $\ln a$ là hằng số.

::solution
a) Ta có $3^x=e^{x\ln3}$. Áp dụng quy tắc hàm hợp với $u=x\ln3$ (và $\ln3$ là hằng số):
$$y'=e^{x\ln3}\cdot(x\ln3)'=\ln3\cdot e^{x\ln3}=3^x\ln3.$$

b) Điều kiện: $x>0$. Theo công thức đổi cơ số, $y=\log_2x=\dfrac{\ln x}{\ln2}$, với $\dfrac1{\ln2}$ là hằng số. Do đó
$$y'=\frac{1}{\ln2}\cdot(\ln x)'=\frac{1}{x\ln2}.$$

Vậy $\left(3^x\right)'=3^x\ln3$ và $\left(\log_2x\right)'=\dfrac{1}{x\ln2}$.

**Đáp số.** a) $3^x\ln3$; b) $\dfrac1{x\ln2}$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Cho $f(x)=(x-1)(x-2)(x-3)$. Tính $f'(1)+f'(2)+f'(3)$.

::hint
**Kiến thức:** quy tắc tích cho ba thừa số: $(uvw)'=u'vw+uv'w+uvw'$.

**Các bước gợi ý**
1. Tính $f'(x)$ bằng quy tắc tích.
2. Thay $x=1,2,3$: hai trong ba số hạng triệt tiêu.

::solution
Áp dụng quy tắc đạo hàm của tích ba thừa số $(uvw)'=u'vw+uv'w+uvw'$ với $u=x-1$, $v=x-2$, $w=x-3$:
$$f'(x)=(x-2)(x-3)+(x-1)(x-3)+(x-1)(x-2).$$

Tại $x=1$: hai số hạng sau đều chứa thừa số $x-1=0$ nên bằng $0$, chỉ còn số hạng đầu:
$$f'(1)=(1-2)(1-3)=(-1)(-2)=2.$$

Tại $x=2$: số hạng đầu và số hạng cuối chứa thừa số $x-2=0$, chỉ còn số hạng giữa:
$$f'(2)=(2-1)(2-3)=1\cdot(-1)=-1.$$

Tại $x=3$: hai số hạng đầu chứa thừa số $x-3=0$, chỉ còn số hạng cuối:
$$f'(3)=(3-1)(3-2)=2\cdot1=2.$$

Do đó $f'(1)+f'(2)+f'(3)=2-1+2=3$.

Vậy $f'(1)+f'(2)+f'(3)=3$.
:::

:::exercise Vận dụng cao
$R=160x$, $C=2x^2+40x+700$ (nghìn đồng), $x$ là số sản phẩm, $0\le x\le50$. Tìm lợi nhuận lớn nhất.
::hint
Lập $P=R-C$, giải $P'=0$ và xét dấu.
::solution
$P=-2x^2+120x-700$, $P'=120-4x$. Dấu đổi dương sang âm tại 30, nên $P_{\max}=P(30)=1100$ nghìn đồng. Kiểm tra $30$ thuộc miền.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Đạo hàm](lesson:derivative-definition)
- [Các quy tắc tính đạo hàm](lesson:differentiation-rules)
- [Đạo hàm cấp hai](lesson:second-derivative)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:derivatives). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
