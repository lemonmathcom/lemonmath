---
title: Giới hạn hàm số, vô cùng bé và tính liên tục
description: Định nghĩa giới hạn bằng ε và δ, dùng vô cùng bé tương đương để tính nhanh, dạng 1 mũ vô cực, phân loại điểm gián đoạn và các định lí về hàm liên tục.
minutes: 50
---

:::goals
- Đọc hiểu định nghĩa giới hạn hàm số bằng $\varepsilon$ và $\delta$.
- Tính giới hạn nhanh bằng bảng vô cùng bé tương đương, đúng cách và đúng chỗ.
- Xử lí dạng vô định $1^\infty$ bằng công thức $e^{\lim uv}$.
- Xét tính liên tục, phân loại điểm gián đoạn và dùng định lí giá trị trung gian.
:::

Hàm $f(x)=\dfrac{\sin x}{x}$ không xác định tại $x=0$. Vậy mà khi bấm máy với $x=0{,}1$; $0{,}01$; $0{,}001$ (đơn vị radian), bạn nhận được $0{,}99833$; $0{,}99998$; $0{,}9999998$, những con số sát $1$ đến lạ. Ở lớp 11, ta đã biết $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$. Năm nhất đi xa hơn một bước: nếu ở gần $0$, $\sin x$ "gần như bằng" $x$, thì có thể thay hẳn $\sin x$ bằng $x$ trong một phép tính giới hạn hay không?

Câu trả lời là có, nếu biết làm đúng chỗ, và đó là ý tưởng của **vô cùng bé tương đương**, công cụ tính giới hạn được dùng nhiều nhất trong các đề thi Giải tích I. Trước khi đến đó, ta làm quen với định nghĩa chặt chẽ của giới hạn hàm số, chính là định nghĩa giới hạn dãy ở bài trước, chỉ thay "đi đủ xa" bằng "đến đủ gần".

:::note Bài này trong đề cương
Ứng với mục giới hạn hàm số, vô cùng bé, vô cùng lớn và tính liên tục trong chương 1 của học phần Giải tích I; ở MIT là phần đầu của 18.01.
:::

## Định nghĩa giới hạn bằng $\varepsilon$ và $\delta$

:::definition Giới hạn của hàm số
Cho $f$ xác định trên một khoảng chứa $a$ (có thể trừ chính điểm $a$). Ta nói $\displaystyle\lim_{x\to a}f(x)=L$ nếu
$$\forall\varepsilon>0,\ \exists\delta>0,\ \forall x:\ 0<|x-a|<\delta\Rightarrow|f(x)-L|<\varepsilon.$$
:::

Cuộc thách đố vẫn như ở bài dãy số: người ta đòi $f(x)$ nằm trong dải $(L-\varepsilon; L+\varepsilon)$, và bạn phải chỉ ra một khoảng $(a-\delta; a+\delta)$ quanh $a$ sao cho mọi $x$ trong đó (trừ $a$) đều đáp ứng được. Điều kiện $0<|x-a|$ nói rằng giá trị tại chính $x=a$ không ảnh hưởng gì đến giới hạn.

:::example Tìm $\delta$ theo $\varepsilon$
Dùng định nghĩa, chứng minh $\displaystyle\lim_{x\to2}(3x-1)=5$.

**Lời giải.** Ta có $|f(x)-5|=|3x-1-5|=3|x-2|$.

Cho $\varepsilon>0$ bất kì. Chọn $\delta=\dfrac\varepsilon3$. Khi đó với mọi $x$ thoả mãn $0<|x-2|<\delta$, ta có
$$|f(x)-5|=3|x-2|<3\cdot\frac\varepsilon3=\varepsilon.$$

Vậy $\displaystyle\lim_{x\to2}(3x-1)=5$. Hệ số $3$ cho biết đồ thị dốc gấp ba, nên khoảng cho $x$ phải hẹp gấp ba khoảng cho $y$.
:::

## Vô cùng bé và vô cùng bé tương đương

:::definition Vô cùng bé tương đương
$\alpha(x)$ là một **vô cùng bé** (VCB) khi $x\to a$ nếu $\displaystyle\lim_{x\to a}\alpha(x)=0$. Hai VCB $\alpha$, $\beta$ gọi là **tương đương**, viết $\alpha\sim\beta$, nếu $\displaystyle\lim_{x\to a}\frac{\alpha(x)}{\beta(x)}=1$.
:::

Khi $x\to0$, ta có bảng các VCB tương đương cơ bản. Mỗi dòng là một giới hạn đặc biệt viết theo cách khác; chẳng hạn $\sin x\sim x$ chính là $\lim\frac{\sin x}{x}=1$.

| Khi $u\to0$ | | Khi $u\to0$ | |
|---|---|---|---|
| $\sin u$ | $\sim u$ | $\ln(1+u)$ | $\sim u$ |
| $\tan u$ | $\sim u$ | $e^u-1$ | $\sim u$ |
| $\arcsin u$, $\arctan u$ | $\sim u$ | $a^u-1$ | $\sim u\ln a$ |
| $1-\cos u$ | $\sim\dfrac{u^2}{2}$ | $(1+u)^\alpha-1$ | $\sim\alpha u$ |

Trong bảng, $u$ có thể là một biểu thức, ví dụ $\sin3x\sim3x$ khi $x\to0$, miễn là biểu thức ấy tiến tới $0$.

:::theorem Thay tương đương trong tích và thương
Nếu $\alpha\sim\alpha_1$ và $\beta\sim\beta_1$ khi $x\to a$ thì
$$\lim_{x\to a}\frac{\alpha(x)}{\beta(x)}=\lim_{x\to a}\frac{\alpha_1(x)}{\beta_1(x)}.$$
Ta được thay một **thừa số** bằng VCB tương đương với nó. Không được thay từng số hạng của một tổng hay hiệu.
:::

Vì sao được thay trong thương? Viết $\dfrac{\alpha}{\beta}=\dfrac{\alpha}{\alpha_1}\cdot\dfrac{\alpha_1}{\beta_1}\cdot\dfrac{\beta_1}{\beta}$. Hai thừa số ở hai đầu tiến tới $1$, nên chỉ còn lại thừa số giữa.

:::example Thay VCB tương đương
Tính $\displaystyle\lim_{x\to0}\frac{1-\cos2x}{x\sin3x}$ và $\displaystyle\lim_{x\to0}\frac{\ln(1+3x)}{e^{2x}-1}$.

**Lời giải.** Khi $x\to0$, ta có $1-\cos2x\sim\dfrac{(2x)^2}{2}=2x^2$ và $\sin3x\sim3x$. Do đó
$$\lim_{x\to0}\frac{1-\cos2x}{x\sin3x}=\lim_{x\to0}\frac{2x^2}{x\cdot3x}=\frac23.$$

Khi $x\to0$, ta có $\ln(1+3x)\sim3x$ và $e^{2x}-1\sim2x$. Do đó
$$\lim_{x\to0}\frac{\ln(1+3x)}{e^{2x}-1}=\lim_{x\to0}\frac{3x}{2x}=\frac32.$$

Vậy hai giới hạn lần lượt bằng $\dfrac23$ và $\dfrac32$.
:::

### Dạng vô định $1^\infty$

Biểu thức $(1+u)^v$ với $u\to0$ và $v\to\infty$ trông như "$1$ mũ gì cũng bằng $1$", nhưng không phải vậy: $\left(1+\frac1n\right)^n\to e$. Ta có quy tắc: nếu $u\to0$, $v\to\infty$ và $uv\to k$, thì
$$\lim(1+u)^v=e^{k}.$$
Lí do là $(1+u)^v=e^{v\ln(1+u)}$ và $v\ln(1+u)\sim vu$.

:::example Giới hạn dạng $1^\infty$
Tính $\displaystyle\lim_{x\to0}(\cos x)^{\frac{1}{x^2}}$.

**Lời giải.** Viết $\cos x=1+u$ với $u=\cos x-1\to0$, và $v=\dfrac{1}{x^2}\to\infty$. Đây là dạng $1^\infty$.

Khi $x\to0$, ta có $u=-(1-\cos x)\sim-\dfrac{x^2}{2}$, nên
$$uv\sim-\frac{x^2}{2}\cdot\frac{1}{x^2}=-\frac12.$$

Do đó $\displaystyle\lim_{x\to0}(\cos x)^{\frac{1}{x^2}}=e^{-\frac12}=\frac{1}{\sqrt e}$.

Vậy giới hạn bằng $\dfrac{1}{\sqrt e}$.
:::

## Tính liên tục và điểm gián đoạn

:::definition Liên tục và gián đoạn
$f$ liên tục tại $a$ nếu $\displaystyle\lim_{x\to a}f(x)=f(a)$. Nếu $f$ không liên tục tại $a$ thì $a$ là điểm gián đoạn, và người ta chia làm hai loại:
- **loại một**: hai giới hạn một bên $f(a^-)$, $f(a^+)$ đều hữu hạn. Nếu chúng bằng nhau thì đó là gián đoạn **khử được**; nếu khác nhau thì đó là **bước nhảy**.
- **loại hai**: ít nhất một giới hạn một bên không tồn tại hoặc bằng vô cực.
:::

Các hàm số sơ cấp liên tục trên mọi khoảng nằm trong tập xác định của chúng. Vì vậy điểm gián đoạn thường chỉ cần tìm ở chỗ mẫu bằng $0$, chỗ hàm số đổi công thức, hoặc ở đầu mút tập xác định.

:::example Làm cho hàm số liên tục
Tìm $a$ để hàm số
$$f(x)=\begin{cases}\dfrac{e^{x}-1}{x}, & x\neq0\\[2mm] a, & x=0\end{cases}$$
liên tục tại $x=0$. Sau đó xét điểm $x=0$ của hàm số $g(x)=\arctan\dfrac1x$.

**Lời giải.** Khi $x\to0$, ta có $e^x-1\sim x$, nên $\displaystyle\lim_{x\to0}f(x)=\lim_{x\to0}\frac{x}{x}=1$. Hàm số liên tục tại $0$ khi và chỉ khi $f(0)=1$, tức là $a=1$.

Với $g$: khi $x\to0^+$ thì $\dfrac1x\to+\infty$, nên $g(x)\to\dfrac\pi2$; khi $x\to0^-$ thì $\dfrac1x\to-\infty$, nên $g(x)\to-\dfrac\pi2$. Hai giới hạn một bên hữu hạn nhưng khác nhau.

Vậy $a=1$, và $x=0$ là điểm gián đoạn loại một kiểu bước nhảy của $g$, với độ nhảy $\dfrac\pi2-\left(-\dfrac\pi2\right)=\pi$.
:::

## Hàm liên tục trên một đoạn

Trên một đoạn $[a; b]$, hàm liên tục có hai tính chất rất mạnh, được dùng để chứng minh sự tồn tại.

:::theorem Hai định lí về hàm liên tục trên đoạn
Cho $f$ liên tục trên đoạn $[a; b]$.
- **Định lí Weierstrass.** $f$ đạt giá trị lớn nhất và giá trị nhỏ nhất trên $[a; b]$.
- **Định lí giá trị trung gian.** $f$ nhận mọi giá trị nằm giữa $f(a)$ và $f(b)$. Đặc biệt, nếu $f(a)f(b)<0$ thì phương trình $f(x)=0$ có ít nhất một nghiệm trong $(a; b)$.
:::

Cả hai điều kiện "liên tục" và "đoạn đóng" đều cần. Hàm $\dfrac1x$ liên tục trên $(0; 1]$ nhưng không có giá trị lớn nhất; hàm $\dfrac1x$ trên $[-1; 1]$ có $f(-1)<0<f(1)$ mà không có nghiệm, vì nó gián đoạn tại $0$.

:::example Người leo núi
Một người leo núi xuất phát từ chân núi lúc $6$ giờ sáng và lên tới đỉnh lúc $6$ giờ chiều. Sáng hôm sau, người ấy xuống núi theo đúng con đường cũ, xuất phát lúc $6$ giờ sáng và về tới chân núi lúc $6$ giờ chiều. Tốc độ mỗi lúc một khác, có lúc còn dừng nghỉ. Chứng minh có một địa điểm trên đường mà người ấy đi qua vào cùng một giờ ở cả hai ngày.

**Lời giải.** Đo vị trí bằng quãng đường tính từ chân núi, và gọi $d$ là độ dài con đường. Gọi $f(t)$, $g(t)$ là vị trí lúc $t$ giờ của ngày đi lên và ngày đi xuống, với $t\in[6; 18]$. Cả hai hàm đều liên tục, vì người ta không thể "nhảy cóc" trên đường.

Xét $h(t)=f(t)-g(t)$, cũng liên tục trên $[6; 18]$. Ta có
$$h(6)=0-d=-d<0,\qquad h(18)=d-0=d>0.$$

Theo định lí giá trị trung gian, tồn tại $t_0\in(6; 18)$ sao cho $h(t_0)=0$, tức là $f(t_0)=g(t_0)$.

Vậy vào lúc $t_0$ giờ, người leo núi ở cùng một địa điểm trong cả hai ngày. Hãy hình dung hai người cùng đi trong một ngày, một lên một xuống: chắc chắn họ phải gặp nhau.
:::

:::warning Những chỗ hay nhầm
- **Thay tương đương trong tổng hay hiệu.** Với $\tan x-\sin x$, nếu thay cả hai bằng $x$ sẽ được $0$, sai hoàn toàn. Thật ra $\tan x-\sin x=\tan x(1-\cos x)\sim x\cdot\dfrac{x^2}{2}=\dfrac{x^3}{2}$.
- **Coi $1^\infty=1$.** Đây là dạng vô định; hãy tính $\lim uv$.
- **Dùng định lí giá trị trung gian mà quên kiểm tra tính liên tục** trên cả đoạn, nhất là khi hàm có mẫu số.
- **Dùng bảng tương đương khi biểu thức không tiến tới $0$.** $\sin x\sim x$ chỉ đúng khi $x\to0$, không đúng khi $x\to\pi$.
:::

## Các dạng bài thường gặp trong đề thi

Câu giới hạn hàm số và tính liên tục trong đề thi thường thuộc một trong các dạng sau. Trước khi biến đổi, bạn hãy thay thử giá trị để biết mình đang gặp dạng vô định nào.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| $\frac00$ dạng tích, thương | tử, mẫu là tích của các VCB quen thuộc | thay từng thừa số bằng VCB tương đương |
| $\frac00$ có hiệu triệt tiêu | tử là hiệu hai VCB cùng cấp, như $\tan x-\sin x$ | biến đổi thành tích, nhân liên hợp, hoặc dùng Taylor ở bài sau |
| Dạng $1^\infty$ | $u^v$ với $u\to1$, $v\to\infty$ | $\lim u^v=e^{\lim v(u-1)}$ |
| Hàm cho từng khúc | công thức khác nhau hai bên một điểm | tính giới hạn trái, phải, so với giá trị tại điểm |
| So sánh VCB | "tìm cấp", "tìm phần chính" | đưa về dạng $c\,x^k$ bằng tương đương |
| Chứng minh có nghiệm | "phương trình có ít nhất một nghiệm" | chọn đoạn, xét dấu hai đầu, dùng định lí giá trị trung gian |

:::example Tìm tham số để hàm số liên tục (đề thi)
Tìm $a$, $b$ để hàm số sau liên tục tại $x=0$:
$$f(x)=\begin{cases}\dfrac{1-\cos2x}{x^2}, & x<0,\\[2mm] a, & x=0,\\[1mm] \dfrac{\ln(1+bx)}{x}, & x>0.\end{cases}$$

**Lời giải.** Giới hạn trái: $1-\cos2x\sim\dfrac{(2x)^2}2=2x^2$, nên $\displaystyle\lim_{x\to0^-}f(x)=2$.

Giới hạn phải: $\ln(1+bx)\sim bx$, nên $\displaystyle\lim_{x\to0^+}f(x)=b$ (với $b\neq0$; nếu $b=0$ thì $f(x)=0$ ở bên phải).

Hàm liên tục tại $0$ khi và chỉ khi hai giới hạn một phía bằng nhau và bằng $f(0)$, tức là $2=b=a$.

Vậy $a=b=2$. Hình dưới vẽ hai nhánh của $f$ với $b=2$: chúng nối liền nhau tại điểm $(0;2)$.
:::

:::graph Hai nhánh của $f$ khi $a=b=2$ gặp nhau tại $(0;2)$
alt: Nhánh trái là đồ thị của (1 trừ cos 2x) chia x bình phương, dao động nhỏ dần và tiến lên 2 khi x tiến về 0; nhánh phải là ln(1 cộng 2x) chia x, giảm dần từ 2; hai nhánh gặp nhau tại điểm (0; 2)
x: -6..4
y: -0.5..2.5
plot: (1-cos(2*x))/x^2 ; -6..-0.01
plot: ln(1+2*x)/x ; 0.01..4
point: (0, 2)
:::

:::example Tìm cấp và phần chính của một VCB (đề thi)
Khi $x\to0$, tìm số $k$ và hằng số $c\neq0$ sao cho $\alpha(x)=\sqrt{1+2x}-1-x\sim c\,x^k$.

**Lời giải.** Hai số hạng $\sqrt{1+2x}-1\sim x$ và $x$ cùng cấp, nên không được thay tương đương trong hiệu. Ta nhân liên hợp:
$$\sqrt{1+2x}-(1+x)=\frac{(1+2x)-(1+x)^2}{\sqrt{1+2x}+1+x}=\frac{-x^2}{\sqrt{1+2x}+1+x}.$$
Mẫu dần về $2$, nên $\alpha(x)\sim-\dfrac{x^2}2$.

Vậy $k=2$ và $c=-\dfrac12$: $\alpha$ là VCB cấp hai với phần chính $-\dfrac{x^2}2$. Nếu thay vội $\sqrt{1+2x}-1$ bằng $x$, ta sẽ được $\alpha\sim0$, một kết luận vô nghĩa.
:::

## Thuật ngữ

:::terms
- vô cùng bé | infinitesimal
- vô cùng bé tương đương | equivalent infinitesimals
- giới hạn một bên | one-sided limit
- liên tục | continuous
- điểm gián đoạn | point of discontinuity
- gián đoạn khử được / bước nhảy | removable / jump discontinuity
- gián đoạn loại hai | essential discontinuity
- định lí giá trị trung gian | intermediate value theorem
- giá trị lớn nhất / nhỏ nhất | maximum / minimum value
:::

## Tóm tắt

- $\lim_{x\to a}f(x)=L$: với mọi $\varepsilon>0$ có $\delta>0$ để $0<|x-a|<\delta$ kéo theo $|f(x)-L|<\varepsilon$.
- Khi $u\to0$: $\sin u$, $\tan u$, $\ln(1+u)$, $e^u-1\sim u$; $1-\cos u\sim\frac{u^2}{2}$; $(1+u)^\alpha-1\sim\alpha u$.
- Chỉ thay tương đương cho thừa số của tích, thương; không thay trong tổng.
- Dạng $1^\infty$: $\lim(1+u)^v=e^{\lim uv}$.
- Liên tục trên đoạn: đạt giá trị lớn nhất, nhỏ nhất và nhận mọi giá trị trung gian.

## Luyện tập

Bạn thử tự làm từng bài trước; với bài dùng bảng tương đương, hãy viết rõ mỗi VCB được thay bằng gì.

:::exercise
Dùng định nghĩa, chứng minh $\displaystyle\lim_{x\to1}(2x+3)=5$.

::hint
**Kiến thức:** định nghĩa giới hạn bằng $\varepsilon$ và $\delta$.

**Gợi ý các bước:**
1. Tính $|2x+3-5|$ theo $|x-1|$.
2. Chọn $\delta$ theo $\varepsilon$.

::solution
Ta có $|(2x+3)-5|=|2x-2|=2|x-1|$.

Cho $\varepsilon>0$ bất kì, chọn $\delta=\dfrac\varepsilon2$. Với mọi $x$ thoả mãn $0<|x-1|<\delta$, ta có
$$|(2x+3)-5|=2|x-1|<2\cdot\frac\varepsilon2=\varepsilon.$$

Vậy $\displaystyle\lim_{x\to1}(2x+3)=5$.

**Đáp số.** Đã chứng minh, với $\delta=\dfrac\varepsilon2$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0}\frac{\sin5x\cdot\tan2x}{1-\cos4x}$.

::hint
**Kiến thức:** $\sin u\sim u$, $\tan u\sim u$, $1-\cos u\sim\dfrac{u^2}{2}$ khi $u\to0$.

**Gợi ý các bước:**
1. Thay từng thừa số bằng VCB tương đương.
2. Rút gọn $x^2$.

::solution
Khi $x\to0$, ta có $\sin5x\sim5x$, $\tan2x\sim2x$ và $1-\cos4x\sim\dfrac{(4x)^2}{2}=8x^2$. Vì đây là thương của các tích, ta được thay tương đương:
$$\lim_{x\to0}\frac{\sin5x\cdot\tan2x}{1-\cos4x}=\lim_{x\to0}\frac{5x\cdot2x}{8x^2}=\frac{10}{8}=\frac54.$$

Vậy giới hạn bằng $\dfrac54$.

**Đáp số.** $\dfrac54$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0}\frac{\sqrt{1+4x}-1}{\sin2x}$.

::hint
**Kiến thức:** $(1+u)^\alpha-1\sim\alpha u$ với $\alpha=\dfrac12$.

**Gợi ý các bước:**
1. $\sqrt{1+4x}-1=(1+4x)^{\frac12}-1\sim\dfrac12\cdot4x$.
2. $\sin2x\sim2x$.

::solution
Khi $x\to0$, ta có $\sqrt{1+4x}-1=(1+4x)^{\frac12}-1\sim\dfrac12\cdot4x=2x$ và $\sin2x\sim2x$. Do đó
$$\lim_{x\to0}\frac{\sqrt{1+4x}-1}{\sin2x}=\lim_{x\to0}\frac{2x}{2x}=1.$$

Vậy giới hạn bằng $1$.

**Đáp số.** $1$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0}\frac{e^{3x}-e^{x}}{x}$.

::hint
**Kiến thức:** đặt nhân tử chung để có dạng $e^u-1$.

**Gợi ý các bước:**
1. Viết $e^{3x}-e^x=e^x\left(e^{2x}-1\right)$.
2. Dùng $e^{2x}-1\sim2x$ và $e^x\to1$.

::solution
Ta có $e^{3x}-e^x=e^x\left(e^{2x}-1\right)$. Khi $x\to0$, $e^x\to1$ và $e^{2x}-1\sim2x$, nên
$$\lim_{x\to0}\frac{e^{3x}-e^{x}}{x}=\lim_{x\to0}e^x\cdot\frac{e^{2x}-1}{x}=1\cdot\lim_{x\to0}\frac{2x}{x}=2.$$

Vậy giới hạn bằng $2$. Lưu ý không thể thay riêng $e^{3x}$ và $e^x$ vì chúng không phải VCB, và hiệu của chúng là một hiệu chứ không phải tích.

**Đáp số.** $2$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to+\infty}\left(\frac{x+2}{x-1}\right)^x$.

::hint
**Kiến thức:** dạng $1^\infty$: $\lim(1+u)^v=e^{\lim uv}$.

**Gợi ý các bước:**
1. Viết $\dfrac{x+2}{x-1}=1+\dfrac{3}{x-1}$.
2. Tính $\lim\dfrac{3x}{x-1}$.

::solution
Ta có $\dfrac{x+2}{x-1}=1+\dfrac{3}{x-1}$. Đặt $u=\dfrac{3}{x-1}\to0$ và $v=x\to+\infty$; đây là dạng $1^\infty$.

Ta có $uv=\dfrac{3x}{x-1}\to3$ khi $x\to+\infty$. Do đó
$$\lim_{x\to+\infty}\left(\frac{x+2}{x-1}\right)^x=e^3.$$

Vậy giới hạn bằng $e^3$.

**Đáp số.** $e^3$.
:::

:::exercise
Xét tính liên tục và phân loại các điểm gián đoạn của hàm số $g(x)=\dfrac{x^2-1}{x^2-x}$.

::hint
**Kiến thức:** hàm phân thức liên tục trên tập xác định; xét giới hạn tại các điểm làm mẫu bằng $0$.

**Gợi ý các bước:**
1. Tập xác định: $x\neq0$, $x\neq1$.
2. Rút gọn và tính giới hạn tại từng điểm.

::solution
Hàm số xác định khi $x^2-x=x(x-1)\neq0$, tức là $x\neq0$ và $x\neq1$. Trên tập xác định, $g$ là hàm phân thức nên liên tục.

Với $x\neq0$ và $x\neq1$, ta có
$$g(x)=\frac{(x-1)(x+1)}{x(x-1)}=\frac{x+1}{x}.$$

Tại $x=1$: $\displaystyle\lim_{x\to1}g(x)=\frac{1+1}{1}=2$, hữu hạn. Do đó $x=1$ là điểm gián đoạn khử được (đặt $g(1)=2$ thì $g$ liên tục tại đó).

Tại $x=0$: khi $x\to0^+$ thì $g(x)\to+\infty$, nên $x=0$ là điểm gián đoạn loại hai.

Vậy $g$ liên tục trên $\mathbb{R}\setminus\{0; 1\}$; $x=1$ là điểm gián đoạn khử được và $x=0$ là điểm gián đoạn loại hai.

**Đáp số.** Khử được tại $x=1$; loại hai tại $x=0$.
:::

:::exercise
Tìm $m$ để hàm số $f(x)=\dfrac{\sqrt{x+4}-2}{x}$ khi $x\neq0$, $f(0)=m$, liên tục tại $x=0$.

::hint
**Kiến thức:** $f$ liên tục tại $0$ khi $\lim_{x\to0}f(x)=f(0)$.

**Các bước:**
1. Nhân liên hợp để khử dạng $\frac00$.
2. Cho giới hạn bằng $m$.

::solution
Ta có
$$\frac{\sqrt{x+4}-2}{x}=\frac{(x+4)-4}{x\left(\sqrt{x+4}+2\right)}=\frac1{\sqrt{x+4}+2}\xrightarrow[x\to0]{}\frac14.$$
Hàm liên tục tại $0$ khi và chỉ khi $m=\dfrac14$.

**Đáp số.** $m=\dfrac14$.
:::

:::exercise
Khi $x\to0$, tìm $k$ và $c$ sao cho $\tan x-\sin x\sim c\,x^k$.

::hint
**Kiến thức:** chỉ thay tương đương trong tích; $1-\cos x\sim\dfrac{x^2}2$.

**Các bước:**
1. Viết $\tan x-\sin x=\tan x\,(1-\cos x)$.
2. Thay từng thừa số bằng VCB tương đương.

::solution
Ta có $\tan x-\sin x=\sin x\left(\dfrac1{\cos x}-1\right)=\tan x\,(1-\cos x)$. Khi $x\to0$, $\tan x\sim x$ và $1-\cos x\sim\dfrac{x^2}2$, nên
$$\tan x-\sin x\sim x\cdot\frac{x^2}2=\frac{x^3}2.$$
Lưu ý: nếu thay $\tan x\sim x$ và $\sin x\sim x$ ngay trong hiệu, ta sẽ được $0$, một kết quả sai.

**Đáp số.** $k=3$, $c=\dfrac12$.
:::

:::exercise Vận dụng
Máy tính giải phương trình bằng cách "chia đôi khoảng" dựa trên định lí giá trị trung gian. Chứng minh phương trình $x\cdot2^x=1$ có nghiệm trong $(0; 1)$, rồi chia đôi hai lần để thu hẹp nghiệm vào một khoảng dài $0{,}25$.

::hint
**Kiến thức:** định lí giá trị trung gian với $f(x)=x\cdot2^x-1$.

**Gợi ý các bước:**
1. Tính $f(0)$, $f(1)$.
2. Tính $f(0{,}5)$, chọn nửa khoảng có hai đầu trái dấu, rồi lặp lại.

::solution
Đặt $f(x)=x\cdot2^x-1$, liên tục trên $\mathbb{R}$. Ta có $f(0)=-1<0$ và $f(1)=2-1=1>0$, nên theo định lí giá trị trung gian, phương trình có nghiệm trong $(0; 1)$.

Lần chia thứ nhất: $f(0{,}5)=0{,}5\cdot\sqrt2-1\approx-0{,}293<0$. Vì $f(0{,}5)<0<f(1)$ nên nghiệm nằm trong $(0{,}5; 1)$.

Lần chia thứ hai: $f(0{,}75)=0{,}75\cdot2^{0{,}75}-1\approx0{,}75\cdot1{,}682-1\approx0{,}261>0$. Vì $f(0{,}5)<0<f(0{,}75)$ nên nghiệm nằm trong $(0{,}5; 0{,}75)$.

Vậy phương trình có nghiệm thuộc $(0{,}5; 0{,}75)$. Mỗi lần chia đôi, độ dài khoảng giảm một nửa; sau $20$ lần, sai số nhỏ hơn một phần triệu.

**Đáp số.** Nghiệm thuộc $(0{,}5; 0{,}75)$.
:::

:::exercise Thử thách
Chứng minh rằng mọi đa thức bậc lẻ với hệ số thực đều có ít nhất một nghiệm thực.

::hint
**Kiến thức:** giới hạn của đa thức khi $x\to\pm\infty$ do số hạng bậc cao nhất quyết định; định lí giá trị trung gian.

**Gợi ý các bước:**
1. Có thể giả sử hệ số cao nhất bằng $1$.
2. Chỉ ra $P(x)\to+\infty$ khi $x\to+\infty$ và $P(x)\to-\infty$ khi $x\to-\infty$.

::solution
Cho $P(x)=a_nx^n+\dots+a_1x+a_0$ với $n$ lẻ và $a_n\neq0$. Chia cho $a_n$ không làm thay đổi nghiệm, nên có thể giả sử $a_n=1$.

Với $x\neq0$, ta viết
$$P(x)=x^n\left(1+\frac{a_{n-1}}{x}+\dots+\frac{a_0}{x^n}\right).$$
Biểu thức trong ngoặc tiến tới $1$ khi $x\to\pm\infty$. Vì $n$ lẻ nên $x^n\to+\infty$ khi $x\to+\infty$ và $x^n\to-\infty$ khi $x\to-\infty$. Do đó tồn tại $b>0$ đủ lớn sao cho $P(b)>0$ và $P(-b)<0$.

Đa thức $P$ liên tục trên $[-b; b]$ và $P(-b)P(b)<0$. Theo định lí giá trị trung gian, tồn tại $c\in(-b; b)$ sao cho $P(c)=0$.

Vậy mọi đa thức bậc lẻ đều có ít nhất một nghiệm thực. (Đa thức bậc chẵn như $x^2+1$ thì có thể vô nghiệm thực.)

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Khi $x\to0$, vô cùng bé nào sau đây tương đương với $x$?
A. $\ln(1+x)$.
B. $1-\cos x$.
C. $x^2$.
D. $e^x$.
::key A
$\lim\frac{\ln(1+x)}{x}=1$. Phương án B tương đương $\frac{x^2}{2}$; phương án D tiến tới $1$, không phải VCB.

::mc TH
$\displaystyle\lim_{x\to0}\frac{1-\cos6x}{x^2}$ bằng
A. $6$.
B. $36$.
C. $18$.
D. $3$.
::key C
$1-\cos6x\sim\frac{(6x)^2}{2}=18x^2$. Phương án B quên chia cho $2$.

::mc TH
$\displaystyle\lim_{x\to0}(1+3x)^{\frac2x}$ bằng
A. $e^{\frac32}$.
B. $e^6$.
C. $1$.
D. $e^{\frac23}$.
::key B
Dạng $1^\infty$ với $uv=3x\cdot\frac2x=6$, nên giới hạn bằng $e^6$. Phương án C là lối nghĩ sai "$1^\infty=1$".

::mc VD
Hàm số $f(x)=\dfrac{\sin(ax)}{x}$ với $x\neq0$ và $f(0)=4$ liên tục tại $x=0$ khi $a$ bằng
A. $\dfrac14$.
B. $2$.
C. $0$.
D. $4$.
::key D
$\lim_{x\to0}\frac{\sin(ax)}{x}=a$, nên cần $a=4$.

::tf NB TH TH VD
Cho hàm số $f(x)=\dfrac{x^2-4}{x-2}$ với $x\neq2$. Xét tính đúng sai của các mệnh đề sau:
a) $\displaystyle\lim_{x\to2}f(x)=4$.
b) $f$ liên tục tại $x=2$.
c) $x=2$ là điểm gián đoạn khử được của $f$.
d) Nếu bổ sung $f(2)=4$ thì $f$ liên tục trên $\mathbb{R}$.
::key Đ S Đ Đ
a) Đúng: $f(x)=x+2\to4$. b) Sai: $f$ không xác định tại $2$. c) Đúng: giới hạn hữu hạn. d) Đúng: khi đó $f(x)=x+2$ với mọi $x$.

::sa TH
Tính $\displaystyle\lim_{x\to0}\frac{e^{5x}-1}{2x}$.
::key 2,5
$e^{5x}-1\sim5x$, nên giới hạn bằng $\frac{5x}{2x}=2{,}5$.

::sa VD
Lúc $7$ giờ sáng, nhiệt kế ngoài sân chỉ $20^\circ$C; lúc $13$ giờ, nhiệt kế chỉ $34^\circ$C. Coi nhiệt độ biến đổi liên tục theo thời gian. Có ít nhất bao nhiêu giá trị nguyên (tính theo $^\circ$C) mà chắc chắn nhiệt độ đã đúng bằng trong khoảng thời gian ấy?
::key 15
Theo định lí giá trị trung gian, nhiệt độ nhận mọi giá trị từ $20$ đến $34$, trong đó có $34-20+1=15$ giá trị nguyên.
:::
