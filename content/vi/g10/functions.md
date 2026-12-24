---
title: Hàm số
description: Tìm hiểu khái niệm hàm số, cách tìm tập xác định và tập giá trị, đọc đồ thị, xét tính đồng biến, nghịch biến và làm việc với hàm số cho bởi nhiều công thức.
minutes: 25
---

:::goals
- Giải thích hàm số là gì và mô tả hàm số bằng công thức, bảng, đồ thị hoặc lời.
- Tìm tập xác định của hàm số cho bởi công thức và tập giá trị trong những trường hợp đơn giản.
- Đọc giá trị, không điểm, khoảng đồng biến và nghịch biến từ đồ thị.
- Làm việc với hàm số cho bởi nhiều công thức, như cước taxi hay tiền điện.
:::

:::guess
Hai cách đọc một bảng số đo: "chiều cao của bạn theo tuổi" và "tuổi của bạn theo chiều cao". Cách nào cho ta một hàm số?
::reveal
Chỉ cách thứ nhất. Ở mỗi tuổi, bạn có đúng một chiều cao. Nhưng khi đã lớn hẳn, nhiều năm liền bạn vẫn cao như nhau, nên một chiều cao có thể ứng với nhiều tuổi, và "tuổi theo chiều cao" không phải hàm số. Điều kiện "mỗi $x$ cho đúng một $y$" chính là định nghĩa trong bài này.
:::

Một hãng taxi tính $15$ nghìn đồng cho kilômét đầu tiên, dù bạn đi hết hay chỉ đi một đoạn. Từ đó, mỗi kilômét đi thêm có giá $12$ nghìn đồng. Đi $3$ km thì bạn phải trả bao nhiêu? Nếu chỉ nhìn số tiền trên hoá đơn, liệu bạn có luôn biết được xe đã đi bao xa?

Để tính tiền, bạn chỉ cần nhân rồi cộng. Còn để suy ra quãng đường, hãy thử so sánh vài chuyến đi ngắn. Liệu hai chuyến dài ngắn khác nhau có thể cùng một giá? Câu hỏi ấy sẽ giúp ta hiểu thế nào là hàm số.

## Hàm số là gì?

Cách dễ nhất để nhìn rõ là ghi ra một bảng. Ta lập bảng số tiền $T$ (nghìn đồng) theo quãng đường $d$ (km). Với $d>1$, ngoài $15$ nghìn của kilômét đầu còn $d-1$ kilômét, mỗi kilômét $12$ nghìn:

| $d$ (km) | $0{,}5$ | $1$ | $2$ | $3$ | $5$ |
|---|---|---|---|---|---|
| $T$ (nghìn đồng) | $15$ | $15$ | $27$ | $39$ | $63$ |

Chuyến đi $3$ km hết $15+12\cdot2=39$ nghìn đồng. Bây giờ, bạn thử đọc bảng từ hàng trên xuống hàng dưới, rồi đọc theo chiều ngược lại. Bạn có nhận ra hai điều sau không?

- Mỗi quãng đường cho **đúng một** số tiền. Vậy $T$ là một hàm số của $d$.
- Ngược lại, số tiền $15$ nghìn ứng với **hai** quãng đường khác nhau ($0{,}5$ km và $1$ km). Vậy biết số tiền chưa chắc biết được quãng đường: $d$ **không** là hàm số của $T$.

:::definition Hàm số
Cho $D$ là một tập con khác rỗng của $\mathbb{R}$. **Hàm số** $f$ xác định trên $D$ là một quy tắc cho tương ứng **mỗi** số $x\in D$ với **đúng một** số thực $y$. Ta viết $y=f(x)$.
- $x$ là **biến số** (đối số), $y$ là **giá trị** của hàm số tại $x$.
- $D$ là **tập xác định**. Tập hợp tất cả các giá trị $f(x)$ với $x\in D$ là **tập giá trị**.
- **Đồ thị** của hàm số $f$ là tập hợp các điểm $(x; f(x))$ trên mặt phẳng toạ độ, với $x\in D$.
:::

Điều cốt lõi trong định nghĩa là chữ "đúng một": cho $x$ vào thì chỉ có một kết quả, không lưỡng lự. Còn cách cho hàm số thì rất linh hoạt. Hàm số có thể cho bằng **công thức** ($f(x)=3x-2$), bằng **bảng** giá trị, bằng **đồ thị**, hoặc bằng **lời** ("giá tiền của chuyến đi dài $x$ km"). Một quan hệ cho hai giá trị khác nhau ứng với cùng một $x$ thì **không** phải hàm số. Chẳng hạn đường tròn $x^2+y^2=1$ không phải đồ thị của hàm số, vì $x=0$ cho cả $y=1$ lẫn $y=-1$. Từ đó có một cách kiểm tra bằng mắt rất tiện: trên đồ thị của một hàm số, không có đường thẳng đứng nào cắt đồ thị tại hai điểm.

Ta thử ngay với một tình huống quen thuộc ở trường. Bạn chỉ cần tự hỏi: mỗi giá trị bên này có ứng với đúng một giá trị bên kia không?

:::example Bảng nào cho một hàm số?
Bãi gửi xe của trường thu tiền theo số giờ gửi như sau: $1$ giờ hay $2$ giờ đều $5$ nghìn đồng, $3$ giờ hay $4$ giờ đều $10$ nghìn đồng.

a) Tiền gửi xe có là hàm số của số giờ gửi không?
b) Số giờ gửi có là hàm số của tiền gửi xe không?

**Lời giải.** Ta kiểm tra xem mỗi giá trị của đại lượng thứ nhất có ứng với đúng một giá trị của đại lượng thứ hai không.

a) Mỗi số giờ $1$, $2$, $3$, $4$ ứng với đúng một số tiền ($5$, $5$, $10$, $10$). Hai số giờ cùng một giá tiền vẫn được phép.

b) Số tiền $5$ nghìn ứng với hai số giờ khác nhau là $1$ và $2$.

Vậy tiền gửi xe là hàm số của số giờ, còn số giờ **không** là hàm số của tiền gửi xe.
:::

Khi hàm số cho bằng công thức mà không nói gì thêm, tập xác định là tập tất cả các số thực $x$ làm cho công thức có nghĩa, tức là những số ta "được phép" thay vào. Ở lớp 10, có hai chỗ khiến một công thức mất nghĩa: chia cho $0$, và lấy căn bậc hai của số âm. Vì thế bạn luôn dò hai điều: **mẫu khác $0$** và **biểu thức dưới dấu căn bậc hai không âm**.

:::example Tìm tập xác định
Tìm tập xác định của $f(x)=\dfrac{\sqrt{x-2}}{x-5}$ và tính $f(3)$.

**Lời giải.** Hàm số có một căn thức và một mẫu, nên ta viết cả hai điều kiện:

$$\begin{cases}x-2\ge0\\x-5\neq0\end{cases}\iff\begin{cases}x\ge2\\x\neq5.\end{cases}$$

Vậy $D=[2; 5)\cup(5; +\infty)$. Số $3$ thuộc $D$, và
$$f(3)=\frac{\sqrt{3-2}}{3-5}=-\frac12.$$
:::

## Đọc đồ thị

:::graph Đồ thị của hàm số $f(x)=x^2-2x-3$
alt: Một parabol quay bề lõm lên trên, có điểm thấp nhất (1; -4), cắt trục hoành tại -1 và 3, cắt trục tung tại -3
x: -3..5
y: -5..6
plot: x^2 - 2x - 3
point: (-1, 0) "(-1; 0)" above-left
point: (3, 0) "(3; 0)" above-right
point: (0, -3) "(0; -3)" below-left
point: (1, -4) "(1; -4)" below
:::

Một đồ thị chứa rất nhiều thông tin, nếu ta biết cách nhìn. Từ hình vẽ, không cần tính toán, ta đọc được:
- $f(0)=-3$, là điểm đồ thị cắt trục tung.
- $f(x)=0$ khi $x=-1$ và $x=3$ (các **không điểm** của $f$).
- Điểm thấp nhất là $(1; -4)$ nên **tập giá trị** là $[-4; +\infty)$.
- Đi từ trái sang phải, đồ thị **đi xuống** đến $x=1$, rồi **đi lên**.

:::definition Hàm số đồng biến, nghịch biến
Cho $K$ là một khoảng nằm trong tập xác định của $f$.
- $f$ **đồng biến** trên $K$ nếu với mọi $x_1<x_2$ thuộc $K$ ta có $f(x_1)<f(x_2)$ (đồ thị đi lên).
- $f$ **nghịch biến** trên $K$ nếu với mọi $x_1<x_2$ thuộc $K$ ta có $f(x_1)>f(x_2)$ (đồ thị đi xuống).
:::

Vậy $f(x)=x^2-2x-3$ nghịch biến trên $(-\infty; 1)$ và đồng biến trên $(1; +\infty)$.

Nhưng hình vẽ dù đẹp vẫn chỉ cho ta một dự đoán: mắt có thể nhìn nhầm, và hình chỉ vẽ được một đoạn. Muốn chắc chắn, ta so sánh $f(x_1)$ và $f(x_2)$ bằng cách xét dấu của hiệu. Hiệu dương thì giá trị sau lớn hơn, hiệu âm thì nhỏ hơn, thế thôi.

:::example Chứng minh hàm số đồng biến, nghịch biến
Chứng minh $g(x)=x^2$ đồng biến trên $(0; +\infty)$ và nghịch biến trên $(-\infty; 0)$.

**Lời giải.** Lấy $x_1<x_2$ và phân tích hiệu thành nhân tử:

$$g(x_2)-g(x_1)=x_2^2-x_1^2=(x_2-x_1)(x_2+x_1).$$

Thừa số $x_2-x_1$ luôn dương, nên dấu của hiệu là dấu của $x_2+x_1$:

- Trên $(0; +\infty)$: $x_2+x_1>0$, nên $g(x_1)<g(x_2)$.
- Trên $(-\infty; 0)$: $x_2+x_1<0$, nên $g(x_1)>g(x_2)$.

Vậy $g$ đồng biến trên $(0; +\infty)$ và nghịch biến trên $(-\infty; 0)$.
:::

## Hàm số cho bởi nhiều công thức

Cước taxi ở đầu bài không viết được bằng một công thức duy nhất: kilômét đầu tính một kiểu, các kilômét sau tính kiểu khác. Rất nhiều thứ trong đời sống cũng vậy, như tiền điện theo bậc hay vé vào cửa theo độ tuổi. Khi quy tắc thay đổi theo giá trị của $x$, ta viết hàm số thành **nhiều dòng**, mỗi dòng kèm một điều kiện. Việc đầu tiên khi tính toán luôn là xem $x$ thuộc dòng nào.

:::example Hàm số cho bởi hai công thức
Cho $f(x)=\begin{cases} x+2 & \text{nếu } x<0,\\ x^2 & \text{nếu } x\ge 0.\end{cases}$ Tính $f(-3)$, $f(0)$, $f(2)$ và mô tả đồ thị.

**Lời giải.** Với mỗi số, ta xem nó thoả điều kiện nào rồi dùng dòng tương ứng:

$$f(-3)=-3+2=-1\ (\text{vì } -3<0),\qquad f(0)=0^2=0,\qquad f(2)=2^2=4\ (\text{vì } 0, 2\ge0).$$

Đồ thị gồm phần đường thẳng $y=x+2$ với $x<0$ (kết thúc bằng điểm rỗng $(0; 2)$, vì $x=0$ không dùng dòng này) và phần parabol $y=x^2$ với $x\ge0$.
:::

:::graph Một hàm số cho bởi hai công thức
alt: Một nửa đường thẳng đi từ phía dưới bên trái lên đến điểm rỗng (0; 2), và một nhánh parabol bắt đầu từ gốc toạ độ ở bên phải
x: -4..3
y: -2..6
plot: x + 2 ; -4..0
plot: x^2 ; 0..2.4
open: (0, 2) "(0; 2)" above-left
point: (0, 0) "O" below-right
:::

### Hàm số trong thực tế: cước taxi

Bây giờ ta có đủ công cụ để quay lại hãng taxi ở đầu bài. Với quãng đường $d$ km, số tiền (nghìn đồng) là
$$T(d)=\begin{cases}15 & \text{nếu } 0<d\le 1,\\ 15+12(d-1) & \text{nếu } d>1.\end{cases}$$

Ví dụ cuối đi theo cả hai chiều: từ quãng đường tính tiền, và từ tiền tìm quãng đường. Chiều thứ hai cần cẩn thận hơn một chút, vì phải đoán trước chuyến đi rơi vào dòng nào.

:::example Cước taxi
Tìm số tiền phải trả cho quãng đường $0{,}8$ km và $5$ km. Một chuyến đi hết $99$ nghìn đồng thì dài bao nhiêu kilômét?

**Lời giải.** Với $d=0{,}8\le1$ ta dùng dòng thứ nhất; với $d=5>1$ ta dùng dòng thứ hai:

$$T(0{,}8)=15,\qquad T(5)=15+12\cdot4=63.$$

Số tiền $99>15$ nên chuyến đi dài hơn $1$ km, và ta giải phương trình ở dòng thứ hai:

$$15+12(d-1)=99\iff 12(d-1)=84\iff d-1=7\iff d=8.$$

Vậy hai chuyến đầu hết $15$ nghìn và $63$ nghìn đồng; chuyến đi hết $99$ nghìn đồng dài $8$ km.

**Kiểm tra.** $T(8)=15+12\cdot7=99$.
:::

:::graph Cước taxi $T(d)$
alt: Một đoạn nằm ngang ở độ cao 15 từ d=0 đến d=1, sau đó là một đoạn thẳng đi lên đến độ cao 75 tại d=6
x: 0..6
y: 0..80
plot: 15 ; 0..1
plot: 12x + 3 ; 1..6
open: (0, 15) "" above
point: (1, 15) "(1; 15)" below-right
:::

:::warning Những lỗi thường gặp
Ba chỗ dưới đây nhiều bạn hay vấp, kể cả khi đã hiểu bài. Đọc chậm một lần là đủ để tránh.
- **Quên điều kiện của tập xác định.** Sai: tập xác định của $\dfrac{1}{\sqrt{2-x}}$ là $(-\infty; 2]$. Tại $x=2$ mẫu bằng $0$; đúng là $(-\infty; 2)$.
- **Nói đồng biến "trên toàn bộ".** Sai: "$y=x^2$ đồng biến". Hàm số này chỉ đồng biến trên $(0; +\infty)$; trên $(-\infty; 0)$ nó nghịch biến.
- **Dùng sai dòng của hàm số nhiều công thức.** Sai: với $f$ ở trên, giải $x+2=9$ được $x=7$ rồi kết luận $f(7)=9$. Nhưng $7\ge0$ nên $f(7)=49$; phải kiểm tra nghiệm có thoả điều kiện của dòng đã dùng.
:::

## Thuật ngữ

:::terms
- hàm số | function
- tập xác định | domain
- tập giá trị | range
- biến số (đối số) | independent variable
- đồ thị hàm số | graph of a function
- đồng biến | increasing
- nghịch biến | decreasing
- hàm số cho bởi nhiều công thức | piecewise function
- không điểm (nghiệm) của hàm số | zero of a function
:::

## Tóm tắt

- Hàm số: mỗi $x$ thuộc tập xác định cho **đúng một** $f(x)$; cho bằng công thức, bảng, đồ thị hoặc lời.
- Tập xác định của công thức: mẫu $\ne0$, biểu thức dưới căn $\ge0$ (căn ở mẫu thì $>0$).
- Đồng biến trên $K$: $x_1<x_2\Rightarrow f(x_1)<f(x_2)$; nghịch biến: $f(x_1)>f(x_2)$. Chứng minh bằng dấu của $f(x_2)-f(x_1)$.
- Đồ thị cho biết giá trị, không điểm, tập giá trị và khoảng đồng biến, nghịch biến.
- Hàm số nhiều công thức: chọn dòng theo điều kiện, và kiểm tra nghiệm với điều kiện đó.

Với mỗi quãng đường, ta tính được đúng một số tiền. Chiều ngược lại thì sao? Cùng trả $15$ nghìn đồng, bạn có thể đã đi $0{,}5$ km hoặc $1$ km. Vì vậy, chỉ có tiền cước là hàm số của quãng đường. Khi xét một quan hệ mới, hãy hỏi xem mỗi đầu vào có cho đúng một kết quả hay không.

## Luyện tập

**Gợi ý cho bài đầu.** Khi thay một số âm vào công thức, bạn sẽ đặt dấu ngoặc thế nào để giữ cả dấu âm của số đó?

:::exercise
Cho $f(x)=3x-2$. Tính $f(-1)$ và $f(4)$.

::hint
**Kiến thức:** $f(a)$ là giá trị của công thức khi thay $x=a$.

**Gợi ý các bước:**
1. Thay $x=-1$ vào công thức.
2. Thay $x=4$.

::solution
Để tính giá trị của hàm số $f(x)=3x-2$ tại một điểm, ta thay giá trị của $x$ vào biểu thức.

Với $x=-1$:
$$f(-1)=3\cdot(-1)-2=-3-2=-5.$$

Với $x=4$:
$$f(4)=3\cdot4-2=12-2=10.$$

Vậy $f(-1)=-5$ và $f(4)=10$.

**Đáp số.** $f(-1)=-5$; $f(4)=10$.
:::

:::exercise
Tìm tập xác định của: (a) $f(x)=\sqrt{5-x}$; (b) $g(x)=\dfrac{1}{x^2-4}$.

::hint
**Kiến thức:** biểu thức dưới căn bậc hai phải không âm; mẫu phải khác $0$.

**Gợi ý các bước:**
1. Với (a), giải $5-x\ge0$.
2. Với (b), tìm các $x$ làm $x^2-4=0$ rồi bỏ đi.

::solution
Tập xác định của hàm số là tập các giá trị của $x$ để biểu thức của hàm số có nghĩa.

a) Hàm số $f(x)=\sqrt{5-x}$ xác định khi biểu thức dưới căn không âm:
$$5-x\ge0\iff x\le5.$$
Vậy $D=(-\infty; 5]$.

b) Hàm số $g(x)=\dfrac{1}{x^2-4}$ xác định khi mẫu thức khác $0$, tức là $x^2-4\neq0$.

Ta có $x^2-4=0\iff(x-2)(x+2)=0\iff x=2$ hoặc $x=-2$. Do đó ta bỏ hai giá trị $x=-2$ và $x=2$.

Vậy $D=\mathbb{R}\setminus\{-2; 2\}$.

**Đáp số.** (a) $D=(-\infty; 5]$; (b) $D=\mathbb{R}\setminus\{-2; 2\}$.
:::

:::exercise
Một bảng cho các cặp $(x; y)$: $(1; 4)$, $(2; 5)$, $(2; 6)$, $(3; 7)$. Bảng này có xác định $y$ là hàm số của $x$ không? Vì sao?

::hint
**Kiến thức:** hàm số cho mỗi $x$ đúng một giá trị $y$.

**Gợi ý các bước:**
1. Tìm xem có giá trị $x$ nào xuất hiện hai lần không.
2. Nếu có, so sánh hai giá trị $y$ tương ứng.

::solution
Một bảng xác định $y$ là hàm số của $x$ khi mỗi giá trị của $x$ tương ứng với đúng một giá trị của $y$.

Xét các cặp đã cho: $x=1$ ứng với $y=4$; $x=3$ ứng với $y=7$; còn $x=2$ xuất hiện trong hai cặp $(2; 5)$ và $(2; 6)$.

Giá trị $x=2$ ứng với hai giá trị khác nhau của $y$ là $5$ và $6$. Điều này vi phạm điều kiện mỗi giá trị của $x$ chỉ ứng với một giá trị của $y$.

Vậy bảng này không xác định $y$ là hàm số của $x$.

**Đáp số.** Không phải hàm số.
:::

:::exercise
Chứng minh $h(x)=-2x+5$ nghịch biến trên $\mathbb{R}$.

::hint
**Kiến thức:** $f$ nghịch biến trên $K$ nếu $x_1<x_2$ thì $f(x_1)>f(x_2)$.

**Gợi ý các bước:**
1. Lấy $x_1<x_2$ và tính $h(x_1)-h(x_2)$.
2. Xét dấu của hiệu đó.

::solution
Hàm số $h(x)=-2x+5$ xác định trên $\mathbb{R}$. Hàm số nghịch biến trên $\mathbb{R}$ nếu với mọi $x_1, x_2\in\mathbb{R}$ mà $x_1<x_2$ thì $h(x_1)>h(x_2)$.

Lấy $x_1, x_2\in\mathbb{R}$ tuỳ ý với $x_1<x_2$. Xét hiệu
$$\begin{aligned}h(x_1)-h(x_2)&=(-2x_1+5)-(-2x_2+5)\\ &=-2x_1+2x_2\\ &=2(x_2-x_1).\end{aligned}$$

Vì $x_1<x_2$ nên $x_2-x_1>0$, do đó $2(x_2-x_1)>0$. Suy ra $h(x_1)-h(x_2)>0$, tức là $h(x_1)>h(x_2)$.

Vậy hàm số $h(x)=-2x+5$ nghịch biến trên $\mathbb{R}$.

**Đáp số.** $h$ nghịch biến trên $\mathbb{R}$ (đã chứng minh).
:::

:::exercise
Cho $f(x)=\begin{cases} x+2 & \text{nếu } x<0,\\ x^2 & \text{nếu } x\ge 0.\end{cases}$ Giải các phương trình $f(x)=9$ và $f(x)=-1$.

::hint
**Kiến thức:** với hàm số nhiều công thức, giải trên từng điều kiện rồi giữ nghiệm thoả điều kiện đó.

**Gợi ý các bước:**
1. Trường hợp $x<0$: giải với công thức $x+2$.
2. Trường hợp $x\ge0$: giải với công thức $x^2$.
3. Loại các nghiệm không thoả điều kiện.

::solution
Hàm số $f$ được cho bởi hai công thức, nên mỗi phương trình ta xét hai trường hợp theo điều kiện của $x$.

Giải $f(x)=9$.

Với $x<0$: $f(x)=x+2=9$, suy ra $x=7$. Giá trị này không thoả $x<0$ (vì $7\ge0$), nên loại.

Với $x\ge0$: $f(x)=x^2=9$, suy ra $x=3$ hoặc $x=-3$. Chỉ $x=3$ thoả $x\ge0$, còn $x=-3$ bị loại.

Giải $f(x)=-1$.

Với $x<0$: $x+2=-1$, suy ra $x=-3$. Giá trị này thoả $x<0$ nên nhận.

Với $x\ge0$: $x^2=-1$. Phương trình này vô nghiệm vì $x^2\ge0$ với mọi $x$.

Kiểm tra: $f(3)=3^2=9$ và $f(-3)=-3+2=-1$.

Vậy $f(x)=9$ khi và chỉ khi $x=3$; $f(x)=-1$ khi và chỉ khi $x=-3$.

**Đáp số.** $f(x)=9\iff x=3$; $f(x)=-1\iff x=-3$.
:::

:::exercise
Một công ty điện tính $2$ nghìn đồng cho mỗi kWh trong $50$ kWh đầu và $2{,}5$ nghìn đồng cho mỗi kWh vượt quá $50$. Một hộ gia đình nhận hoá đơn $300$ nghìn đồng. Hộ đó đã dùng bao nhiêu kWh?

::hint
**Kiến thức:** hàm số cho bởi hai công thức: $B(x)=2x$ khi $0\le x\le50$, $B(x)=100+2{,}5(x-50)$ khi $x>50$.

**Gợi ý các bước:**
1. Tính tiền của $50$ kWh đầu để biết hoá đơn rơi vào dòng nào.
2. Giải phương trình ở dòng đó.

::solution
Gọi $x$ (kWh) là lượng điện hộ gia đình đã dùng, $x>0$.

$50$ kWh đầu tiên tốn $2\cdot50=100$ nghìn đồng. Vì $100<300$ nên hộ đã dùng vượt $50$ kWh, tức là $x>50$.

Phần vượt là $x-50$ kWh, mỗi kWh tính $2{,}5$ nghìn đồng. Tổng tiền điện là $300$ nghìn đồng nên ta có phương trình
$$\begin{aligned}100+2{,}5(x-50)&=300\\ 2{,}5(x-50)&=200\\ x-50&=80\\ x&=130.\end{aligned}$$

Đối chiếu điều kiện: $x=130>50$ nên thoả mãn.

Kiểm tra: $100+2{,}5\cdot80=100+200=300$ (nghìn đồng).

Vậy hộ gia đình đã dùng $130$ kWh.

**Đáp số.** $130$.
:::

:::exercise
Dựa vào đồ thị của $f(x)=x^2-2x-3$ trong bài, mỗi khẳng định sau đúng hay sai?

a) $f(0)=-3$.
b) Tập giá trị của $f$ là $[-4; +\infty)$.
c) $f$ đồng biến trên khoảng $(-1; 3)$.
d) $f(x)<0$ khi và chỉ khi $-1<x<3$.

![Đồ thị parabol y = x² − 2x − 3 trên hệ trục tọa độ.](/assets/img/illustrations/g10-practice-parabola.svg)

::hint
**Kiến thức:** đọc giá trị, điểm thấp nhất và hướng đi lên, đi xuống của đồ thị.

**Gợi ý các bước:**
1. Tìm giao điểm với trục tung và điểm thấp nhất.
2. Xem đồ thị đi lên hay đi xuống trên từng đoạn.
3. Xem phần đồ thị nằm dưới trục hoành.

::solution
Ta viết $f(x)=x^2-2x-3=(x-1)^2-4=(x+1)(x-3)$. Đồ thị là parabol có hệ số $a=1>0$, đỉnh $(1; -4)$ và cắt trục hoành tại $x=-1$ và $x=3$.

a) **Đúng.** Ta có $f(0)=0^2-2\cdot0-3=-3$, tức là đồ thị cắt trục tung tại $(0; -3)$.

b) **Đúng.** Vì $f(x)=(x-1)^2-4$ và $(x-1)^2$ nhận mọi giá trị trong $[0; +\infty)$ nên $f(x)$ nhận mọi giá trị trong $[-4; +\infty)$. Điểm thấp nhất của đồ thị là $(1; -4)$ và đồ thị đi lên mãi về hai phía.

c) **Sai.** Hàm số nghịch biến trên $(-\infty; 1)$ và chỉ đồng biến trên $(1; +\infty)$. Khoảng $(-1; 3)$ chứa đoạn $(-1; 1)$ mà hàm số đi xuống, chẳng hạn $0<1$ nhưng $f(0)=-3>f(1)=-4$. Do đó $f$ không đồng biến trên $(-1; 3)$.

d) **Đúng.** Ta có $f(x)=(x+1)(x-3)$ với hai nghiệm $-1$ và $3$, $a=1>0$ nên $f(x)<0$ khi và chỉ khi $x$ nằm giữa hai nghiệm, tức là $-1<x<3$. Đó chính là phần đồ thị nằm dưới trục hoành.

Vậy các mệnh đề a), b), d) đúng; mệnh đề c) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Sai; d) Đúng.
:::

:::exercise
(Ôn lại tập hợp.) Tìm tập xác định $D$ của $f(x)=\sqrt{x+3}+\dfrac{1}{\sqrt{2-x}}$, rồi tìm $D\cap\mathbb{Z}$.

::hint
**Kiến thức:** căn ở mẫu cần biểu thức dưới căn **dương**; giao của hai tập gồm các phần tử thuộc cả hai.

**Gợi ý các bước:**
1. Viết hai điều kiện $x+3\ge0$ và $2-x>0$.
2. Lấy giao của hai khoảng, rồi liệt kê các số nguyên trong đó.

::solution
Hàm số $f(x)=\sqrt{x+3}+\dfrac{1}{\sqrt{2-x}}$ xác định khi cả hai số hạng có nghĩa.

Số hạng $\sqrt{x+3}$ có nghĩa khi $x+3\ge0\iff x\ge-3$.

Số hạng $\dfrac{1}{\sqrt{2-x}}$ có nghĩa khi $2-x\ge0$ và mẫu $\sqrt{2-x}\neq0$, tức là $2-x>0\iff x<2$.

Lấy giao hai điều kiện, ta được $-3\le x<2$. Vậy $D=[-3; 2)$.

Các số nguyên thuộc $D$ là $-3$, $-2$, $-1$, $0$, $1$. Số $2$ không thuộc $D$ vì $D$ không chứa đầu mút $2$.

Vậy $D=[-3; 2)$ và $D\cap\mathbb{Z}=\{-3; -2; -1; 0; 1\}$.

**Đáp số.** $D=[-3; 2)$; $D\cap\mathbb{Z}=\{-3; -2; -1; 0; 1\}$.
:::

:::exercise Thử thách
Tìm tập giá trị của $f(x)=x^2-4x+7$ trên $\mathbb{R}$ và trên đoạn $[0; 3]$.

::hint
**Kiến thức:** $x^2-4x+7=(x-2)^2+3$; một bình phương không âm.

**Gợi ý các bước:**
1. Trên $\mathbb{R}$: $(x-2)^2$ nhận mọi giá trị không âm.
2. Trên $[0; 3]$: tìm khoảng giá trị của $x-2$, rồi của $(x-2)^2$.

::solution
Ta viết lại hàm số bằng cách hoàn thành bình phương:
$$f(x)=x^2-4x+7=(x-2)^2+3.$$

Trên $\mathbb{R}$: $(x-2)^2$ nhận mọi giá trị trong $[0; +\infty)$, nên $f(x)=(x-2)^2+3$ nhận mọi giá trị trong $[3; +\infty)$.

Trên đoạn $[0; 3]$: từ $0\le x\le3$ suy ra $-2\le x-2\le1$.

Khi đó $(x-2)^2$ nhỏ nhất bằng $0$ tại $x=2$ (thuộc đoạn $[0; 3]$) và lớn nhất bằng $4$ tại $x=0$ (vì $(-2)^2=4>1^2=1$). Do $(x-2)^2$ nhận mọi giá trị trong $[0; 4]$ nên $f(x)$ nhận mọi giá trị trong $[3; 7]$.

Kiểm tra: $f(2)=3$, $f(0)=7$ và $f(3)=9-12+7=4$ đều nằm trong $[3; 7]$.

Vậy tập giá trị của $f$ trên $\mathbb{R}$ là $[3; +\infty)$ và trên đoạn $[0; 3]$ là $[3; 7]$.

**Đáp số.** Trên $\mathbb{R}$: $[3; +\infty)$; trên $[0; 3]$: $[3; 7]$.
:::

:::exercise Thử thách
Một nhà mạng có hai gói dữ liệu theo tháng. Gói A: $50$ nghìn đồng cộng $10$ nghìn đồng cho mỗi GB dùng. Gói B: $90$ nghìn đồng cho tối đa $6$ GB, mỗi GB vượt quá $6$ tính thêm $15$ nghìn đồng. Với lượng dùng $x$ GB nào thì gói B rẻ hơn gói A?

::hint
**Kiến thức:** gói B là hàm số cho bởi hai công thức; so sánh trên từng điều kiện.

**Gợi ý các bước:**
1. Viết $A(x)=50+10x$ và $B(x)$ với hai dòng $0\le x\le6$, $x>6$.
2. Giải $B(x)<A(x)$ trên từng điều kiện rồi gộp kết quả.

::solution
Gọi $x$ (GB) là lượng dữ liệu dùng trong tháng, $x\ge0$. Số tiền (nghìn đồng) của hai gói là:

- Gói A: $A(x)=50+10x$.
- Gói B: $B(x)=90$ nếu $0\le x\le6$; và nếu $x>6$ thì $B(x)=90+15(x-6)=15x$.

Ta tìm $x$ để $B(x)<A(x)$.

Với $0\le x\le6$: $90<50+10x\iff40<10x\iff x>4$. Kết hợp với $0\le x\le6$, ta được $4<x\le6$.

Với $x>6$: $15x<50+10x\iff5x<50\iff x<10$. Kết hợp với $x>6$, ta được $6<x<10$.

Gộp hai trường hợp, ta được $4<x<10$.

Kiểm tra: tại $x=4$ có $A=90=B$; tại $x=10$ có $A=150=B$; tại $x=5$ có $A=100>B=90$ (gói B rẻ hơn); tại $x=12$ có $A=170<B=180$ (gói B đắt hơn).

Vậy gói B rẻ hơn gói A khi $4<x<10$ (GB).

**Đáp số.** Gói B rẻ hơn khi $4<x<10$ (GB).
:::

## Kiểm tra mini

:::warmup
? Cho $f(x)=2x+1$. Tính $f(3)$.
= $f(3)=2\cdot3+1=7$.
? Tập xác định của $y=\dfrac{1}{x-2}$ là gì?
= $D=\mathbb R\setminus\{2\}$, vì mẫu phải khác $0$.
? Hàm số $y=-x+5$ đồng biến hay nghịch biến trên $\mathbb R$?
= Nghịch biến, vì hệ số của $x$ là $-1<0$.
:::

:::quiz
::mc TH
Tập xác định của hàm số $f(x)=\dfrac{\sqrt{x+1}}{x-3}$ là
A. $[-1; +\infty)$.
B. $[-1; 3)\cup(3; +\infty)$.
C. $(-1; 3)\cup(3; +\infty)$.
D. $\mathbb{R}\setminus\{3\}$.
::key B
Cần $x+1\ge0$ và $x-3\ne0$, tức $x\ge-1$ và $x\ne3$. Phương án A quên điều kiện mẫu khác $0$; C bỏ nhầm $x=-1$ (tại đó $\sqrt0=0$ vẫn xác định); D quên điều kiện của căn.

::mc TH
Bảng nào sau đây cho $y$ là hàm số của $x$?
A. $(1; 2)$, $(2; 3)$, $(1; 4)$.
B. $(1; 5)$, $(2; 5)$, $(3; 5)$.
C. $(0; 1)$, $(0; -1)$, $(1; 0)$.
D. $(2; 1)$, $(3; 2)$, $(2; 2)$.
::key B
Ở B, mỗi giá trị của $x$ ứng với đúng một giá trị của $y$; nhiều $x$ cùng cho $y=5$ vẫn được phép. Ở A, C, D có một giá trị $x$ ứng với hai giá trị $y$ khác nhau.

::mc TH
Cho hàm số $f(x)=\begin{cases}2x-1 & \text{nếu } x<1,\\ x^2+1 & \text{nếu } x\ge1.\end{cases}$ Giá trị của $f(1)+f(-2)$ là
A. $-3$.
B. $-4$.
C. $7$.
D. $6$.
::key A
$1\ge1$ nên $f(1)=1^2+1=2$; $-2<1$ nên $f(-2)=2\cdot(-2)-1=-5$. Tổng bằng $-3$. Phương án B tính nhầm $f(1)$ bằng dòng thứ nhất; C tính nhầm $f(-2)$ bằng dòng thứ hai.

::mc TH
Hàm số $f(x)=-x^2+4x$ đồng biến trên khoảng nào sau đây?
A. $(-\infty; 2)$.
B. $(2; +\infty)$.
C. $(0; 4)$.
D. $(-\infty; 4)$.
::key A
$f(x)=4-(x-2)^2$: đồ thị là parabol quay bề lõm xuống, đỉnh $(2; 4)$, nên đi lên khi $x<2$ và đi xuống khi $x>2$. Phương án C là khoảng giữa hai không điểm $0$ và $4$, trên đó hàm số vừa tăng vừa giảm.

::tf NB TH TH VD
Cho hàm số $f(x)=x^2-4x+3$.
a) $f(0)=3$.
b) Các không điểm của $f$ là $x=1$ và $x=3$.
c) Tập giá trị của $f$ là $[-1; +\infty)$.
d) $f$ nghịch biến trên khoảng $(1; 3)$.
::key Đ Đ Đ S
a) Đúng. b) Đúng: $f(1)=f(3)=0$. c) Đúng: $f(x)=(x-2)^2-1\ge-1$ và nhận mọi giá trị từ $-1$ trở lên. d) Sai: $f$ chỉ nghịch biến trên $(-\infty; 2)$; trên $(2; 3)$ nó đồng biến, ví dụ $f(2)=-1<f(2{,}5)=-0{,}75$.

::sa VD
Có bao nhiêu số nguyên dương thuộc tập xác định của hàm số $f(x)=\sqrt{12-3x}$?
::key 4
Cần $12-3x\ge0\iff x\le4$. Các số nguyên dương thoả mãn là $1, 2, 3, 4$: có $4$ số.

::sa VD
Một công ty nước tính giá $8$ nghìn đồng mỗi m³ cho $10$ m³ đầu tiên và $12$ nghìn đồng mỗi m³ cho phần vượt quá $10$ m³. Tháng này một gia đình trả $176$ nghìn đồng. Gia đình đó đã dùng bao nhiêu m³ nước?
::key 18
$10$ m³ đầu tiên giá $80$ nghìn đồng $<176$, nên lượng nước $x>10$ và $80+12(x-10)=176\iff 12(x-10)=96\iff x=18$.
:::

:::quiz Tìm lỗi sai
::mc TH
Xét $f(x)=x^2-3$.
Bước 1. $f(-2)=-4-3$.
Bước 2. $f(0)=-3$.
Bước 3. $f(1)=-2$.
Bước 4. $f(2)=1$.
Lời giải trên sai từ bước nào?
A. Bước 1.
B. Bước 2.
C. Bước 3.
D. Bước 4.
::key A
Kiểm tra lại bằng nhận xét $(-2)^2=4$.

Bước 1 sai. Viết đúng là $f(-2)=4-3=1$.
:::
