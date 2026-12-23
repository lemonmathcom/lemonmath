---
title: Tính đơn điệu và cực trị của hàm số
description: Dùng dấu của đạo hàm để tìm khoảng đồng biến, nghịch biến và các điểm cực đại, cực tiểu của hàm đa thức, phân thức và lượng giác.
minutes: 24
---

:::goals
- Tìm các khoảng đồng biến, nghịch biến của hàm số bằng dấu của đạo hàm.
- Lập bảng biến thiên và tìm cực đại, cực tiểu bằng dấu hiệu đổi dấu của $f'$.
- Dùng đạo hàm cấp hai để nhận biết cực trị khi cần.
- Áp dụng vào hàm bậc ba, bậc bốn, phân thức và bài toán thực tế.
:::

Hãy theo dõi một chiếc flycam trong $7$ phút. Sau $t$ phút, độ cao của nó là $h(t)=t^3-12t^2+36t+10$ (mét). Flycam cất cánh từ nóc nhà ở độ cao $10$ m. Sau $2$ phút, nó ở độ cao $42$ m. Đến phút thứ $6$, nó lại ở độ cao $10$ m rồi lên tới $17$ m khi kết thúc chuyến bay. Từ những mốc ấy, bạn đã biết chính xác lúc nào flycam chuyển từ bay lên sang hạ xuống và ngược lại chưa?

Thay vì tính độ cao từng phút, hãy xét dấu của $h'(t)$. Khi đạo hàm dương, flycam đang lên cao. Khi đạo hàm âm, nó đang hạ xuống.

Câu hỏi "đang lên hay đang xuống" gặp ở khắp nơi: mực nước sông đang dâng hay đang rút, nhiệt độ của người bệnh đã bắt đầu hạ chưa, giá một mặt hàng đang tăng hay giảm. Ở lớp 11, bạn đã biết $h'(t)$ là vận tốc tức thời, tức là tốc độ thay đổi độ cao ngay tại thời điểm $t$. Nhận xét "vận tốc dương thì đang đi lên" nghe có vẻ hiển nhiên, nhưng nó đủ mạnh để cho ta biết chính xác một hàm số tăng ở đâu, giảm ở đâu và đổi chiều ở đâu.

## Tính đơn điệu

### Khám phá: khi nào đồ thị đi lên?

Ta ghi lại độ cao tại các phút tròn, cùng với đạo hàm $h'(t)=3t^2-24t+36=3(t-2)(t-6)$, rồi xem hai hàng số liệu đi cùng nhau thế nào:

| $t$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|---|---|---|
| $h(t)$ | $10$ | $35$ | $42$ | $37$ | $26$ | $15$ | $10$ | $17$ |
| $h'(t)$ | $36$ | $15$ | $0$ | $-9$ | $-12$ | $-9$ | $0$ | $15$ |

Nhìn bảng: từ $t=0$ đến $t=2$ độ cao tăng và $h'>0$. Từ $t=2$ đến $t=6$ độ cao giảm và $h'<0$. Sau $t=6$ độ cao lại tăng và $h'>0$. Hai hàng số liệu luôn đi cùng nhau, và lí do không khó đoán: $h'(t)$ là hệ số góc của tiếp tuyến, mà hệ số góc dương thì đồ thị đi lên.

:::graph Độ cao của flycam $h(t)=t^3-12t^2+36t+10$
alt: Đồ thị bậc ba trên đoạn từ 0 đến 7, đi lên đến điểm cao nhất tại t bằng 2 với độ cao 42, đi xuống đến điểm thấp tại t bằng 6 với độ cao 10, rồi đi lên lại
x: 0..7
y: 0..45
plot: x^3 - 12x^2 + 36x + 10 ; 0..7
point: (2, 42) "(2; 42)" above
point: (6, 10) "(6; 10)" below
:::

:::definition Hàm số đồng biến, nghịch biến
Cho hàm số $y=f(x)$ xác định trên khoảng $K$.
- $f$ **đồng biến** (tăng) trên $K$ nếu với mọi $x_1<x_2$ thuộc $K$ ta có $f(x_1)<f(x_2)$.
- $f$ **nghịch biến** (giảm) trên $K$ nếu với mọi $x_1<x_2$ thuộc $K$ ta có $f(x_1)>f(x_2)$.

Hàm số đồng biến hoặc nghịch biến trên $K$ được gọi chung là **đơn điệu** trên $K$.
:::

:::theorem Dấu của đạo hàm và tính đơn điệu
Cho $f$ có đạo hàm trên khoảng $K$.
- Nếu $f'(x)>0$ với mọi $x\in K$ thì $f$ đồng biến trên $K$.
- Nếu $f'(x)<0$ với mọi $x\in K$ thì $f$ nghịch biến trên $K$.
- Nếu $f'(x)\ge 0$ (hoặc $f'(x)\le 0$) với mọi $x\in K$ và $f'(x)=0$ chỉ tại hữu hạn điểm, thì $f$ vẫn đồng biến (nghịch biến) trên $K$.
:::

Vì sao định lí đúng? Đạo hàm $f'(x)$ là giới hạn của tỉ số $\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$, tức là độ dốc của đồ thị. Nếu đồ thị có tiếp tuyến dốc lên ở **mọi** điểm của $K$ thì nó không thể đi xuống ở đâu trong $K$. Còn vài điểm có tiếp tuyến nằm ngang (như $y=x^3$ tại $x=0$) thì sao? Chúng không làm đồ thị quay đầu, vì ngay hai bên điểm đó đồ thị vẫn dốc lên.

**Hiểu sâu hơn.** Định lí đi từ thông tin *tại từng điểm* (độ dốc) đến kết luận *trên cả khoảng*. Bước nhảy này chỉ đúng trên một khoảng liền, không bị đứt. Ví dụ, hàm số $y=-\dfrac1x$ có $y'=\dfrac{1}{x^2}>0$ tại mọi điểm của tập xác định, nhưng $y(-1)=1>y(1)=-1$. Vì tập xác định bị "đứt" tại $x=0$ nên ta chỉ kết luận được hàm số đồng biến trên từng khoảng $(-\infty; 0)$ và $(0; +\infty)$, chứ không phải trên hai khoảng gộp lại.

**Kết nối.** Ở đây bạn sẽ dùng đạo hàm (lớp 11) và dấu của tam thức bậc hai (lớp 10). Đổi lại, khoảng đơn điệu và cực trị là nguyên liệu chính cho những bài sau: tìm giá trị lớn nhất, nhỏ nhất, khảo sát và vẽ đồ thị, giải các bài toán tối ưu trong thực tế.

Để xét tính đơn điệu của một hàm số, ta làm theo bốn bước sau:

1. Tìm tập xác định.
2. Tính $f'(x)$, tìm các điểm làm $f'(x)=0$ hoặc $f'(x)$ không xác định.
3. Lập bảng biến thiên: xét dấu $f'$ trên từng khoảng.
4. Kết luận các khoảng đồng biến, nghịch biến.

:::example Hàm bậc ba
Tìm các khoảng đơn điệu của hàm số $y=x^3-6x^2+9x+1$.

**Lời giải.** Tập xác định của hàm số là $\mathbb{R}$. Ta có

$$y'=3x^2-12x+9=3(x-1)(x-3),\qquad y'=0\iff x=1\ \text{hoặc}\ x=3.$$

Vì tam thức $y'$ có $a=3>0$ nên $y'$ dương ở ngoài hai nghiệm, âm ở giữa hai nghiệm. Ta có $y(1)=5$, $y(3)=1$. Bảng biến thiên:

| $x$ | $-\infty$ | | $1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $y'$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $y$ | $-\infty$ | $\nearrow$ | $5$ | $\searrow$ | $1$ | $\nearrow$ | $+\infty$ |

Vậy hàm số đồng biến trên các khoảng $(-\infty; 1)$ và $(3; +\infty)$, nghịch biến trên khoảng $(1; 3)$.
:::

Còn một điều dễ gây hiểu lầm: $f'(x_0)=0$ chưa chắc làm hàm số đổi chiều. Ví dụ sau cho thấy điều đó.

:::example Đạo hàm bằng $0$ tại một điểm
Chứng minh rằng hàm số $y=x^3-3x^2+3x+5$ đồng biến trên $\mathbb{R}$.

**Lời giải.** Ta có

$$y'=3x^2-6x+3=3(x-1)^2\ge 0\quad\text{với mọi } x,\ \text{và } y'=0 \iff x=1.$$

Vì $y'$ không âm và chỉ bằng $0$ tại $x=1$ (tại đó tiếp tuyến nằm ngang) nên theo phần thứ ba của định lí, hàm số đồng biến trên $\mathbb{R}$.

Vậy hàm số đồng biến trên $\mathbb{R}$.
:::

## Cực trị của hàm số

Quay lại chiếc flycam: tại thời điểm $t=2$, độ cao lớn hơn ở mọi thời điểm **lân cận**, dù chưa chắc đã là cao nhất trong cả chuyến bay. Một thời điểm như vậy gọi là một điểm cực đại.

:::definition Cực đại, cực tiểu
Cho $f$ xác định trên tập $D$ và $x_0\in D$.
- $x_0$ là **điểm cực đại** của $f$ nếu có khoảng $(a; b)\subset D$ chứa $x_0$ sao cho $f(x)<f(x_0)$ với mọi $x\in(a; b)$, $x\neq x_0$. Khi đó $f(x_0)$ là **giá trị cực đại** (cực đại), kí hiệu $y_{\text{CĐ}}$.
- $x_0$ là **điểm cực tiểu** nếu thay "$<$" bằng "$>$". Khi đó $f(x_0)$ là **giá trị cực tiểu**, kí hiệu $y_{\text{CT}}$.
- Điểm $M(x_0; f(x_0))$ là **điểm cực đại (cực tiểu) của đồ thị**. Cực đại và cực tiểu gọi chung là **cực trị**.
:::

:::theorem Dấu hiệu nhận biết cực trị
Cho $f$ liên tục trên khoảng $(a; b)$ chứa $x_0$ và có đạo hàm trên $(a; b)$, có thể trừ tại $x_0$.
- Nếu $f'$ **đổi dấu từ $+$ sang $-$** khi $x$ đi qua $x_0$ thì $x_0$ là điểm cực đại.
- Nếu $f'$ **đổi dấu từ $-$ sang $+$** khi $x$ đi qua $x_0$ thì $x_0$ là điểm cực tiểu.
:::

Lí do thì dễ hình dung: đổi dấu từ $+$ sang $-$ nghĩa là đồ thị đi lên ngay trước $x_0$ và đi xuống ngay sau $x_0$, nên $f(x_0)$ lớn hơn các giá trị lân cận. Trong Ví dụ 1, $y'$ đổi dấu từ $+$ sang $-$ tại $x=1$, nên $x=1$ là điểm cực đại, $y_{\text{CĐ}}=5$; tương tự $x=3$ là điểm cực tiểu, $y_{\text{CT}}=1$.

:::example Hàm bậc bốn có ba cực trị
Tìm cực trị của hàm số $y=x^4-2x^2+3$.

**Lời giải.** Tập xác định của hàm số là $\mathbb{R}$. Ta có

$$y'=4x^3-4x=4x(x-1)(x+1),\qquad y'=0\iff x\in\{-1; 0; 1\}.$$

Thay các giá trị này vào hàm số, ta được $y(-1)=2$, $y(0)=3$, $y(1)=2$. Bảng biến thiên:

| $x$ | $-\infty$ | | $-1$ | | $0$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $y'$ | | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $y$ | $+\infty$ | $\searrow$ | $2$ | $\nearrow$ | $3$ | $\searrow$ | $2$ | $\nearrow$ | $+\infty$ |

Vậy hàm số đạt cực tiểu tại $x=\pm1$ với $y_{\text{CT}}=2$, và đạt cực đại tại $x=0$ với $y_{\text{CĐ}}=3$.
:::

:::graph Đồ thị $y=x^4-2x^2+3$
alt: Đồ thị hình chữ W có hai điểm cực tiểu tại x bằng trừ 1 và 1 với tung độ 2, một điểm cực đại tại x bằng 0 với tung độ 3
x: -2.5..2.5
y: 0..6
plot: x^4 - 2x^2 + 3
point: (-1, 2) "(-1; 2)" below
point: (0, 3) "(0; 3)" above
point: (1, 2) "(1; 2)" below
:::

Không phải hàm số nào cũng có cực trị. Với $y=x^3+ax$ ta có $y'=3x^2+a$. Bạn mở hình và kéo $a$: khi $a<0$, đạo hàm đổi dấu hai lần nên đồ thị có một điểm cực đại và một điểm cực tiểu; khi $a\ge0$, $y'\ge0$ với mọi $x$ nên hàm số luôn đồng biến, không có cực trị.

:::graph Đồ thị $y=x^3+ax$ khi thay đổi $a$
alt: Đồ thị y = x^3 + ax với thanh trượt a từ −6 đến 6; khi a âm có hai điểm cực trị, khi a không âm hàm số luôn đồng biến.
x: -3..3
y: -8..8
slider: a = -3 ; -6..6 ; 0.5
plot: x^3 + a*x
:::

Với phân thức có một chỗ hay bị quên: điểm làm mẫu bằng $0$ không thuộc tập xác định, nhưng ta vẫn phải ghi nó vào bảng biến thiên, vì đó là chỗ chia khoảng.

:::example Hàm phân thức
Tìm các khoảng đơn điệu và cực trị của hàm số $y=\dfrac{x^2+3}{x-1}$.

**Lời giải.** Tập xác định: $D=\mathbb{R}\setminus\{1\}$. Theo công thức đạo hàm của thương, ta có

$$y'=\frac{2x(x-1)-(x^2+3)}{(x-1)^2}=\frac{x^2-2x-3}{(x-1)^2}=\frac{(x+1)(x-3)}{(x-1)^2}.$$

Vì mẫu số dương trên $D$ nên $y'$ cùng dấu với $(x+1)(x-3)$. Ta có $y(-1)=-2$, $y(3)=6$. Bảng biến thiên:

| $x$ | $-\infty$ | | $-1$ | | $1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $y'$ | | $+$ | $0$ | $-$ | $\Vert$ | $-$ | $0$ | $+$ | |
| $y$ | $-\infty$ | $\nearrow$ | $-2$ | $\searrow$ | $\Vert$ | $\searrow$ | $6$ | $\nearrow$ | $+\infty$ |

Ta thấy $y_{\text{CĐ}}<y_{\text{CT}}$. Điều này không mâu thuẫn, vì giá trị cực đại chỉ lớn hơn các giá trị **gần** nó.

Vậy hàm số đồng biến trên các khoảng $(-\infty; -1)$ và $(3; +\infty)$, nghịch biến trên các khoảng $(-1; 1)$ và $(1; 3)$; hàm số có giá trị cực đại $y_{\text{CĐ}}=y(-1)=-2$ và giá trị cực tiểu $y_{\text{CT}}=y(3)=6$.
:::

:::graph Đồ thị $y=\dfrac{x^2+3}{x-1}$
alt: Đồ thị gồm hai nhánh tách nhau bởi đường thẳng đứng nét đứt x bằng 1; nhánh trái có điểm cực đại tại (-1; -2), nhánh phải có điểm cực tiểu tại (3; 6)
x: -7..9
y: -12..16
plot: (x^2 + 3)/(x - 1)
vline: 1 ; dashed
point: (-1, -2) "(-1; -2)" above-left
point: (3, 6) "(3; 6)" below-right
:::

### Dùng đạo hàm cấp hai

Có lúc việc xét dấu $f'$ khá rắc rối, nhất là với hàm lượng giác. Khi đó ta có thể dùng đạo hàm cấp hai (lớp 11), vì dấu của nó cho biết đồ thị cong lên hay cong xuống.

:::note Dấu hiệu dùng đạo hàm cấp hai
Giả sử $f'(x_0)=0$ và $f$ có đạo hàm cấp hai tại $x_0$. Khi đó:
- Nếu $f''(x_0)<0$ thì $x_0$ là điểm cực đại.
- Nếu $f''(x_0)>0$ thì $x_0$ là điểm cực tiểu.
- Nếu $f''(x_0)=0$ thì dấu hiệu này chưa kết luận được; bạn hãy quay lại xét dấu $f'$.
:::

:::example Hàm lượng giác
Tìm cực trị của hàm số $f(x)=x-2\sin x$ trên khoảng $(0; 2\pi)$.

**Lời giải.** Xét trên khoảng $(0; 2\pi)$, ta có

$$f'(x)=1-2\cos x=0\iff \cos x=\frac12\iff x=\frac{\pi}{3}\ \text{hoặc}\ x=\frac{5\pi}{3}.$$

Ta có $f''(x)=2\sin x$. Do đó

$$f''\left(\frac{\pi}{3}\right)=\sqrt3>0,\qquad f''\left(\frac{5\pi}{3}\right)=-\sqrt3<0.$$

Vậy $f$ đạt cực tiểu tại $x=\dfrac{\pi}{3}$ với $f_{\text{CT}}=\dfrac{\pi}{3}-\sqrt3$, và đạt cực đại tại $x=\dfrac{5\pi}{3}$ với $f_{\text{CĐ}}=\dfrac{5\pi}{3}+\sqrt3$.
:::

Bây giờ ta đã đủ công cụ để trả lời câu hỏi về flycam ở đầu bài.

:::example Flycam lên và xuống
Độ cao của flycam là $h(t)=t^3-12t^2+36t+10$ (mét), $0\le t\le 7$ (phút). Tìm các khoảng thời gian flycam lên cao, các khoảng thời gian flycam hạ xuống và tìm các cực trị của độ cao.

**Lời giải.** Ta có $h'(t)=3(t-2)(t-6)$. Xét trên khoảng $(0; 7)$, vì tam thức có $a=3>0$ nên nó âm giữa hai nghiệm $2$ và $6$, dương ở ngoài hai nghiệm. Do đó

$$h'(t)>0 \text{ khi } t\in(0; 2)\cup(6; 7),\qquad h'(t)<0 \text{ khi } t\in(2; 6).$$

Suy ra $h'$ đổi dấu từ $+$ sang $-$ tại $t=2$ và từ $-$ sang $+$ tại $t=6$.

Vậy flycam lên cao trong $2$ phút đầu và trong phút cuối (từ phút thứ $6$ đến phút thứ $7$), hạ xuống từ phút thứ $2$ đến phút thứ $6$. Nó đạt cực đại $42$ m lúc $t=2$ và cực tiểu $10$ m lúc $t=6$.

**Nhìn lại.** Cực đại $42$ m có phải là độ cao lớn nhất của cả chuyến bay không? Trên đoạn $[0; 7]$, so với hai đầu mút $h(0)=10$ và $h(7)=17$ thì đúng là cao nhất. Nhưng nếu flycam bay đến phút thứ $9$ thì $h(9)=91>42$. Cực đại chỉ là "cao nhất trong lân cận"; bài sau sẽ trả lời câu hỏi "cao nhất trên cả đoạn" một cách đầy đủ.
:::

:::warning Những sai lầm thường gặp
- **Gộp hai khoảng bằng dấu hợp.** **Dòng sai** "$y=\dfrac{x+2}{x-1}$ nghịch biến trên $(-\infty; 1)\cup(1; +\infty)$". **Vì sao?** $y(0)=-2<y(2)=4$ dù $0<2$. **Sửa lại** Hàm số nghịch biến trên **từng** khoảng $(-\infty; 1)$ và $(1; +\infty)$.
- **Cho rằng $f'(x_0)=0$ là có cực trị.** **Dòng sai** "$y=x^3-3x^2+3x+5$ có $y'(1)=0$ nên đạt cực trị tại $x=1$". **Vì sao?** $y'=3(x-1)^2$ không đổi dấu qua $x=1$. **Sửa lại** Hàm số không có cực trị.
- **Nhầm điểm cực trị với giá trị cực trị.** **Dòng sai** "điểm cực đại của $y=x^4-2x^2+3$ là $3$". **Vì sao?** Điểm cực đại là một giá trị của $x$. **Sửa lại** Điểm cực đại $x=0$, giá trị cực đại $y_{\text{CĐ}}=3$, điểm cực đại của đồ thị $(0; 3)$.
- **Quên tập xác định.** **Dòng sai** lập bảng biến thiên của $y=\dfrac{x^2+3}{x-1}$ mà không ghi $x=1$. **Vì sao?** Dấu của $y'$ có thể đổi qua $x=1$ và hàm số không xác định tại đó. **Sửa lại** Luôn ghi các điểm không xác định vào bảng.
Hai mục đầu là chỗ nhiều bạn hay nhầm nhất, nên đừng lo nếu lần đầu bạn cũng vậy. Trước khi kết luận, hãy nhìn lại tập xác định và dấu của đạo hàm.
:::

## Thuật ngữ

:::terms
- đồng biến | increasing
- nghịch biến | decreasing
- tính đơn điệu | monotonicity
- bảng biến thiên | table of variations
- điểm cực đại | local maximum point
- điểm cực tiểu | local minimum point
- giá trị cực đại | local maximum value
- giá trị cực tiểu | local minimum value
- cực trị | extremum (turning point)
- đạo hàm cấp hai | second derivative
:::

## Tóm tắt

- $f'>0$ trên $K$ thì $f$ đồng biến trên $K$; $f'<0$ thì nghịch biến. $f'\ge0$ và chỉ bằng $0$ tại hữu hạn điểm thì vẫn đồng biến.
- Các bước: tập xác định → $f'$ và nghiệm của $f'$ → bảng biến thiên → kết luận theo **từng khoảng**.
- $f'$ đổi dấu $+\to-$ tại $x_0$: cực đại; $-\to+$: cực tiểu. Không đổi dấu: không có cực trị.
- Dấu hiệu cấp hai: $f'(x_0)=0$ và $f''(x_0)<0$ thì cực đại, $f''(x_0)>0$ thì cực tiểu.
- Phân biệt điểm cực trị $x_0$, giá trị cực trị $f(x_0)$ và điểm cực trị của đồ thị $(x_0; f(x_0))$.
Quay lại chiếc flycam: chỉ cần dấu của đạo hàm, ta biết nó lên ở đâu, xuống ở đâu và đổi chiều lúc nào, mà không phải tính độ cao ở thật nhiều thời điểm. Bạn nhớ thêm rằng cực đại chỉ là "cao nhất ở gần", đừng vội coi đó là cao nhất cả chuyến bay.

Hãy đọc bảng biến thiên từ trái sang phải. Dấu của đạo hàm cho biết đồ thị đi lên hay đi xuống trên từng khoảng. Tại điểm hàm số liên tục, nếu đạo hàm đổi dấu từ dương sang âm thì hàm đạt cực đại, còn từ âm sang dương thì hàm đạt cực tiểu.

## Luyện tập

**Gợi ý cho bài đầu.** Trước khi lập bảng xét dấu, hãy tìm những giá trị của biến làm đạo hàm bằng không.

:::exercise
Tìm các khoảng đơn điệu của hàm số $y=-x^3+3x^2+1$.

::hint
**Kiến thức:** $y'>0$ trên một khoảng thì hàm số đồng biến trên khoảng đó, $y'<0$ thì nghịch biến.

**Gợi ý các bước:**
1. Tính $y'$ và phân tích thành nhân tử.
2. Xét dấu $y'$ (chú ý hệ số âm).

::solution
Ta có $y'=-3x^2+6x=-3x(x-2)$, có hai nghiệm $0$ và $2$. Vì tam thức có $a=-3<0$ nên $y'$ dương giữa hai nghiệm, âm ở ngoài hai nghiệm.

Vậy hàm số đồng biến trên khoảng giữa hai nghiệm và nghịch biến trên hai khoảng còn lại.

**Đáp số.** Đồng biến trên $(0; 2)$; nghịch biến trên $(-\infty; 0)$ và $(2; +\infty)$.
:::

:::exercise
Tìm cực trị của hàm số $y=x^4-8x^2+1$.

::hint
**Kiến thức:** $y'$ đổi dấu từ $-$ sang $+$ tại điểm cực tiểu, từ $+$ sang $-$ tại điểm cực đại.

**Gợi ý các bước:**
1. Tính $y'=4x^3-16x$ và tìm ba nghiệm.
2. Lập bảng biến thiên.
3. Tính giá trị của $y$ tại các điểm cực trị.

::solution
Ta có $y'=4x(x-2)(x+2)$, có ba nghiệm $-2$, $0$, $2$. Dấu của $y'$ trên bốn khoảng lần lượt là $-, +, -, +$. Vậy hàm số đạt cực tiểu tại $x=\pm2$ với $y=16-32+1=-15$ và đạt cực đại tại $x=0$ với $y=1$.

**Đáp số.** $y_{\text{CT}}=-15$ tại $x=\pm2$; $y_{\text{CĐ}}=1$ tại $x=0$.
:::

:::exercise
Xét tính đơn điệu của hàm số $y=\dfrac{x+2}{x-1}$.

::hint
**Kiến thức:** $\left(\dfrac{ax+b}{cx+d}\right)'=\dfrac{ad-bc}{(cx+d)^2}$.

**Gợi ý các bước:**
1. Tìm tập xác định.
2. Tính $y'$ và xem dấu của tử.

::solution
Tập xác định: $D=\mathbb{R}\setminus\{1\}$ (vì mẫu thức $x-1\neq0$).

Trên $D$ hàm số có đạo hàm. Áp dụng quy tắc đạo hàm của một thương với $u=x+2$, $v=x-1$, ta có
$$y'=\frac{u'v-uv'}{v^2}=\frac{1\cdot(x-1)-(x+2)\cdot1}{(x-1)^2}=\frac{-3}{(x-1)^2}.$$

Vì $(x-1)^2>0$ với mọi $x\in D$ nên $y'<0$ với mọi $x\in D$. Suy ra $y'$ không bằng $0$ và không đổi dấu trên $D$.

Do đó hàm số nghịch biến trên từng khoảng $(-\infty; 1)$ và $(1; +\infty)$, đồng thời không có cực trị.

Vậy hàm số nghịch biến trên từng khoảng xác định và không có cực trị.

**Đáp số.** Hàm số nghịch biến trên từng khoảng $(-\infty; 1)$ và $(1; +\infty)$, không có cực trị.
:::

:::exercise
Tìm cực trị của hàm số $y=x+\dfrac{4}{x}$.

::hint
**Kiến thức:** quy đồng $y'$ để xét dấu; nhớ $x=0$ không thuộc tập xác định.

**Gợi ý các bước:**
1. Tính $y'=1-\dfrac{4}{x^2}=\dfrac{x^2-4}{x^2}$.
2. Lập bảng biến thiên với các mốc $-2$, $0$, $2$.

::solution
Ta có $y'=\dfrac{(x-2)(x+2)}{x^2}$. Vì $x^2>0$ với mọi $x\neq 0$ nên $y'$ cùng dấu với $(x-2)(x+2)$: dương khi $|x|>2$, âm khi $0<|x|<2$. Suy ra $y'$ đổi dấu $+\to-$ tại $x=-2$ và $-\to+$ tại $x=2$.

Vậy hàm số đạt cực đại tại $x=-2$ và đạt cực tiểu tại $x=2$.

**Đáp số.** $y_{\text{CĐ}}=y(-2)=-4$; $y_{\text{CT}}=y(2)=4$.
:::

:::exercise
Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=x(x-1)^2(x+2)$ với mọi $x\in\mathbb{R}$. Xét tính đúng sai của các mệnh đề sau:

a) Hàm số $f$ đồng biến trên khoảng $(0; +\infty)$.

b) Hàm số $f$ có ba điểm cực trị.

c) Hàm số $f$ đạt cực đại tại $x=-2$.

d) Hàm số $f$ nghịch biến trên khoảng $(-2; 1)$.

::hint
**Kiến thức:** thừa số $(x-1)^2$ không âm nên không làm $f'$ đổi dấu; cực trị chỉ có tại nơi $f'$ đổi dấu.

**Gợi ý các bước:**
1. Lập bảng xét dấu của $f'$ với các mốc $-2$, $0$, $1$.
2. Đọc khoảng đơn điệu và các điểm đổi dấu.

::solution
Ta có $f'(x)=x(x-1)^2(x+2)$. Vì $(x-1)^2\ge0$ với mọi $x$ và $(x-1)^2=0$ chỉ khi $x=1$, nên với $x\neq1$ thì $f'(x)$ cùng dấu với $x(x+2)$.

Tam thức $x(x+2)$ dương khi $x<-2$ hoặc $x>0$, âm khi $-2<x<0$. Ta có bảng xét dấu của $f'$:

| $x$ | $-\infty$ | | $-2$ | | $0$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | $0$ | $+$ | |

a) **Đúng.** Trên $(0; +\infty)$ ta có $f'(x)\ge0$ và $f'(x)=0$ chỉ tại $x=1$, nên hàm số đồng biến trên khoảng $(0; +\infty)$.

b) **Sai.** $f'$ chỉ đổi dấu tại $x=-2$ (từ $+$ sang $-$) và tại $x=0$ (từ $-$ sang $+$). Tại $x=1$ thì $f'=0$ nhưng không đổi dấu. Do đó hàm số có hai điểm cực trị, không phải ba.

c) **Đúng.** Khi $x$ đi qua $-2$, $f'$ đổi dấu từ $+$ sang $-$, nên hàm số đạt cực đại tại $x=-2$.

d) **Sai.** Trên $(-2; 0)$ ta có $f'<0$ nhưng trên $(0; 1)$ ta có $f'>0$, nên hàm số đồng biến trên $(0; 1)$. Do đó $f$ không nghịch biến trên cả khoảng $(-2; 1)$.

Vậy các mệnh đề a), c) đúng; các mệnh đề b), d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

:::exercise
Hàm số $y=x^3-3x^2-9x+4$ có giá trị cực đại $y_{\text{CĐ}}$ và giá trị cực tiểu $y_{\text{CT}}$. Tính $y_{\text{CĐ}}-y_{\text{CT}}$.

::hint
**Kiến thức:** với hàm bậc ba có hai cực trị và $a>0$, điểm cực đại là nghiệm nhỏ hơn của $y'$.

**Gợi ý các bước:**
1. Giải $y'=3x^2-6x-9=0$.
2. Tính $y$ tại hai nghiệm.

::solution
Hàm số xác định và có đạo hàm trên $\mathbb{R}$. Ta có
$$y'=3x^2-6x-9=3\left(x^2-2x-3\right)=3(x+1)(x-3).$$

Suy ra $y'=0\iff x=-1$ hoặc $x=3$.

Vì hệ số $a=3>0$ nên $y'>0$ khi $x<-1$ hoặc $x>3$, và $y'<0$ khi $-1<x<3$. Do đó $y'$ đổi dấu từ $+$ sang $-$ tại $x=-1$ và từ $-$ sang $+$ tại $x=3$.

Suy ra hàm số đạt cực đại tại $x=-1$ và đạt cực tiểu tại $x=3$. Ta có
$$\begin{aligned}y_{\text{CĐ}}&=y(-1)=(-1)^3-3\cdot(-1)^2-9\cdot(-1)+4=-1-3+9+4=9,\\ y_{\text{CT}}&=y(3)=3^3-3\cdot3^2-9\cdot3+4=27-27-27+4=-23.\end{aligned}$$

Vậy $y_{\text{CĐ}}-y_{\text{CT}}=9-(-23)=32$.

**Đáp số.** $32$.
:::

:::exercise
Giả sử nồng độ một loại thuốc trong máu sau khi tiêm $t$ giờ là $C(t)=\dfrac{30t}{t^2+9}$ (mg/l), $t>0$. Tìm các khoảng thời gian nồng độ thuốc tăng, giảm. Nồng độ đạt cực đại tại thời điểm nào và giá trị cực đại bằng bao nhiêu?

::hint
**Kiến thức:** đạo hàm của thương $\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$.

**Gợi ý các bước:**
1. Tính $C'(t)$ và rút gọn tử.
2. Xét dấu $C'(t)$ với $t>0$.

::solution
Gọi $C(t)$ (mg/l) là nồng độ thuốc trong máu sau $t$ giờ, với $t>0$. Hàm số có đạo hàm trên $(0; +\infty)$.

Áp dụng quy tắc đạo hàm của một thương với $u=30t$, $v=t^2+9$, ta có
$$C'(t)=\frac{30\left(t^2+9\right)-30t\cdot2t}{\left(t^2+9\right)^2}=\frac{30\left(9-t^2\right)}{\left(t^2+9\right)^2}.$$

Vì $30>0$ và $\left(t^2+9\right)^2>0$ nên $C'(t)$ cùng dấu với $9-t^2$. Với $t>0$: $C'(t)>0$ khi $0<t<3$ và $C'(t)<0$ khi $t>3$; $C'(t)=0\iff t=3$ (vì $t>0$). Ta có bảng biến thiên:

| $t$ | $0$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|
| $C'(t)$ | | $+$ | $0$ | $-$ | |
| $C(t)$ | | $\nearrow$ | $5$ | $\searrow$ | |

Do đó nồng độ thuốc tăng trong khoảng $(0; 3)$ và giảm trong khoảng $(3; +\infty)$. Hàm số đạt cực đại tại $t=3$ với giá trị cực đại
$$C(3)=\frac{30\cdot3}{3^2+9}=\frac{90}{18}=5.$$

Vậy nồng độ thuốc tăng trong $3$ giờ đầu, giảm sau đó; nồng độ đạt cực đại $5$ mg/l tại thời điểm $t=3$ giờ.

**Đáp số.** Tăng trong $3$ giờ đầu, giảm sau đó; cực đại $5$ mg/l lúc $t=3$ giờ.
:::

:::exercise Ôn tập
Tìm cực trị của hàm số $y=x+2\cos x$ trên khoảng $(0; \pi)$.

::hint
**Kiến thức:** phương trình $\sin x=\dfrac12$ (phương trình lượng giác cơ bản, lớp 11) và dấu hiệu dùng đạo hàm cấp hai.

**Gợi ý các bước:**
1. Giải $y'=1-2\sin x=0$ trên $(0; \pi)$.
2. Tính $y''=-2\cos x$ tại từng nghiệm.

::solution
Trên khoảng $(0; \pi)$, ta có $y'=0\iff\sin x=\dfrac12\iff x=\dfrac{\pi}{6}$ hoặc $x=\dfrac{5\pi}{6}$. Vì $y''\left(\dfrac{\pi}{6}\right)=-\sqrt3<0$ nên hàm số đạt cực đại tại $x=\dfrac{\pi}{6}$; vì $y''\left(\dfrac{5\pi}{6}\right)=\sqrt3>0$ nên hàm số đạt cực tiểu tại $x=\dfrac{5\pi}{6}$.

Vậy hàm số có một cực đại và một cực tiểu trên khoảng $(0; \pi)$.

**Đáp số.** $y_{\text{CĐ}}=\dfrac{\pi}{6}+\sqrt3$ tại $x=\dfrac{\pi}{6}$; $y_{\text{CT}}=\dfrac{5\pi}{6}-\sqrt3$ tại $x=\dfrac{5\pi}{6}$.
:::

:::exercise Ôn tập
Chứng minh rằng hàm số $y=x^3+x^2+x+1$ đồng biến trên $\mathbb{R}$.

::hint
**Kiến thức:** tam thức bậc hai có $\Delta<0$ thì luôn cùng dấu với $a$ (xem [dấu của tam thức bậc hai](lesson:sign-of-quadratic)).

**Gợi ý các bước:**
1. Tính $y'$.
2. Tính biệt thức của $y'$ và xem dấu của $a$.

::solution
Hàm số $y=x^3+x^2+x+1$ có đạo hàm trên $\mathbb{R}$. Ta có
$$y'=3x^2+2x+1.$$

Tam thức bậc hai $3x^2+2x+1$ có hệ số $a=3>0$ và biệt thức
$$\Delta=2^2-4\cdot3\cdot1=4-12=-8<0.$$

Vì $a>0$ và $\Delta<0$ nên $3x^2+2x+1>0$ với mọi $x\in\mathbb{R}$, tức là $y'>0$ với mọi $x\in\mathbb{R}$.

Vậy hàm số $y=x^3+x^2+x+1$ đồng biến trên $\mathbb{R}$.

**Đáp số.** $y'>0$ với mọi $x\in\mathbb{R}$, nên hàm số đồng biến trên $\mathbb{R}$.
:::

:::exercise Thử thách
Tìm các khoảng đơn điệu và cực trị của hàm số $y=x\sqrt{4-x^2}$.

::hint
**Kiến thức:** $\left(\sqrt{u}\right)'=\dfrac{u'}{2\sqrt{u}}$; hàm căn chỉ xác định khi biểu thức dưới căn không âm.

**Gợi ý các bước:**
1. Tìm tập xác định.
2. Tính $y'$ và quy đồng thành một phân thức.
3. Xét dấu tử trên $(-2; 2)$.

::solution
Tập xác định: $D=[-2; 2]$. Trên khoảng $(-2; 2)$, ta có
$$y'=\sqrt{4-x^2}-\frac{x^2}{\sqrt{4-x^2}}=\frac{4-2x^2}{\sqrt{4-x^2}},$$
và $y'$ bằng $0$ khi $x=\pm\sqrt2$. Vì mẫu dương nên $y'$ cùng dấu với tử: dương khi $|x|<\sqrt2$, âm khi $\sqrt2<|x|<2$. Ta có $y(\sqrt2)=\sqrt2\cdot\sqrt2=2$, $y(-\sqrt2)=-2$.

Vậy hàm số đạt cực tiểu tại $x=-\sqrt2$ và đạt cực đại tại $x=\sqrt2$.

**Đáp số.** Đồng biến trên $(-\sqrt2; \sqrt2)$, nghịch biến trên $(-2; -\sqrt2)$ và $(\sqrt2; 2)$; $y_{\text{CT}}=-2$ tại $x=-\sqrt2$, $y_{\text{CĐ}}=2$ tại $x=\sqrt2$.
:::

## Kiểm tra mini

:::quiz
::mc TH
Hàm số $y=x^3-3x^2+2$ nghịch biến trên khoảng nào dưới đây?
A. $(-\infty; 0)$.
B. $(2; +\infty)$.
C. $(0; 2)$.
D. $(-2; 0)$.
::key C
Ta có $y'=3x^2-6x=3x(x-2)$. Vì $a=3>0$ nên $y'<0$ giữa hai nghiệm $0$ và $2$. Phương án D sai do giải nhầm $y'=0$ thành $x=0$, $x=-2$.

::mc TH
Điểm cực đại của hàm số $y=-x^3+3x+1$ là
A. $x=-1$.
B. $x=1$.
C. $x=3$.
D. $x=0$.
::key B
Ta có $y'=-3(x-1)(x+1)$ đổi dấu từ $+$ sang $-$ khi $x$ đi qua $x=1$ nên $x=1$ là điểm cực đại. Phương án C là giá trị cực đại $y(1)=3$, không phải điểm cực đại; $x=0$ là nghiệm của $y''$.

::mc TH
Cho hàm số $y=f(x)$ có đạo hàm cấp hai trên $\mathbb{R}$, thoả mãn $f'(2)=0$ và $f''(2)=-3$. Khẳng định nào dưới đây đúng?
A. Hàm số đạt cực tiểu tại $x=2$.
B. Hàm số đạt cực đại tại $x=-3$.
C. Hàm số không có cực trị tại $x=2$.
D. Hàm số đạt cực đại tại $x=2$.
::key D
Vì $f'(2)=0$ và $f''(2)<0$ nên $x=2$ là điểm cực đại (dấu hiệu dùng đạo hàm cấp hai). Số $-3$ là giá trị của $f''(2)$, không phải một điểm.

::mc TH
Hàm số nào dưới đây đồng biến trên $\mathbb{R}$?
A. $y=x^3+3x-1$.
B. $y=x^3-3x$.
C. $y=\dfrac{2x+1}{x+3}$.
D. $y=x^4+2x^2$.
::key A
Hàm số A có $y'=3x^2+3>0$ với mọi $x$ nên đồng biến trên $\mathbb{R}$. Hàm số C không xác định tại $x=-3$ nên chỉ đồng biến trên từng khoảng $(-\infty; -3)$ và $(-3; +\infty)$; hàm số D có $y'=4x(x^2+1)$ âm khi $x<0$.

::tf NB TH VD VD
Cho hàm số $f(x)=2x^3-3x^2-12x+1$. Xét tính đúng sai của các mệnh đề sau:
a) $f'(x)=6x^2-6x-12$.
b) Hàm số đồng biến trên khoảng $(-1; 2)$.
c) Giá trị cực đại của hàm số bằng $8$.
d) Đường thẳng đi qua hai điểm cực trị của đồ thị hàm số có hệ số góc bằng $9$.
::key Đ S Đ S
a) Đúng: đạo hàm từng hạng tử, ta được kết quả trên. b) Sai: ta có $f'(x)=6(x+1)(x-2)<0$ trên $(-1; 2)$ nên hàm số nghịch biến trên khoảng này. c) Đúng: vì $f'$ đổi dấu từ $+$ sang $-$ tại $x=-1$ nên giá trị cực đại là $f(-1)=8$. d) Sai: hai điểm cực trị là $(-1; 8)$ và $(2; -19)$, do đó hệ số góc là $\dfrac{-19-8}{2-(-1)}=-9$.

::sa VD
Tính tổng giá trị cực đại và giá trị cực tiểu của hàm số $y=-x^4+8x^2-3$.
::key 10
Ta có $y'=-4x(x-2)(x+2)$. Hàm số đạt cực đại tại $x=\pm2$ với $y_{\text{CĐ}}=13$ và đạt cực tiểu tại $x=0$ với $y_{\text{CT}}=-3$. Vậy tổng cần tìm là $13+(-3)=10$ (giá trị cực đại chỉ tính một lần).

::sa VD
Mực nước trong một hồ chứa sau $t$ giờ được mô hình bởi $h(t)=t^3-15t^2+60t+100$ (cm), $0\le t\le 12$. Hỏi mực nước giảm trong khoảng thời gian dài bao nhiêu giờ (làm tròn kết quả đến hàng phần mười)?
::key 4,5
Ta có $h'(t)=3(t^2-10t+20)<0$ khi $5-\sqrt5<t<5+\sqrt5$, và khoảng này nằm trong $[0; 12]$. Do đó mực nước giảm trong khoảng thời gian dài $2\sqrt5\approx 4{,}47$ giờ. Vậy kết quả làm tròn là $4{,}5$ giờ.
:::
