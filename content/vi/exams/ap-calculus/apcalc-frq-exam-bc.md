---
title: Đề tự luận AP Calculus BC: 6 câu, thang điểm từng ý
description: Đề tự luận AP Calculus BC theo cấu trúc 2027: 6 câu, 90 phút, có toạ độ cực, Euler, Taylor, cận sai số Lagrange, khoảng hội tụ và khung tự chấm 54 điểm.
minutes: 90
type: exam
---

Đề BC không chỉ là đề AB thêm vài công thức. Nó đòi bạn chuyển rất nhanh từ một tích phân quen thuộc sang toạ độ cực, rồi sang chuỗi, mà mỗi nơi lại có một cách lập luận riêng. Đề này gồm sáu câu trong 90 phút, mỗi câu 9 điểm. Câu 1 và câu 4 dùng chung kiến thức với AB; bốn câu còn lại đi vào phần riêng của BC. Mọi câu do Lemonmath tự soạn, không lấy từ đề AP đã thi, và thang điểm cũng là của Lemonmath.

Nếu chưa vững phần AB, bạn nên làm [đề tự luận AB](lesson:apcalc-frq-exam-ab) trước.

## Cách làm đề

| | Part A | Part B |
|---|---|---|
| Số câu | 2 (câu 1, 2) | 4 (câu 3 đến 6) |
| Thời gian | 30 phút | 60 phút |
| Máy tính | bắt buộc có máy tính đồ thị, chế độ radian | không được dùng |

1. Viết tay trên giấy và bấm giờ từng phần.
2. Làm xong cả đề rồi mới mở lời giải.
3. Với mỗi câu, mở khung tự chấm và chỉ tích điểm nào thật sự có trên giấy.
4. Đáp số thập phân ở Part A lấy đúng đến ba chữ số sau dấu phẩy.

## Part A: có máy tính đồ thị

<div data-frq-min="30"></div>

:::exercise Hội sách: người vào, người ra [9 điểm]
Một hội sách mở cửa lúc $t=0$, khi bên trong chưa có khách nào, và đóng cửa lúc $t=9$ (giờ). Khách vào với tốc độ $E(t)=250te^{-t^2/20}$ người mỗi giờ. Khách ra về với tốc độ $L(t)=40\sqrt t$ người mỗi giờ.

a) Có bao nhiêu khách vào hội sách từ $t=0$ đến $t=4$? Làm tròn đến số nguyên gần nhất.
b) Tìm $E'(5)$. Nêu ý nghĩa của $E'(5)$ trong bối cảnh bài toán, kèm đơn vị đúng.
c) Tìm giá trị trung bình của $E(t)$ trên $0\le t\le9$.
d) Trong khoảng $0\le t\le9$, số khách có mặt trong hội sách nhiều nhất tại thời điểm nào? Giải thích câu trả lời.

::hint
**Kiến thức:** số khách bên trong thay đổi với tốc độ $E(t)-L(t)$. Giá trị trung bình trên $[a, b]$ là tích phân chia cho $b-a$.

::solution
a) Số khách vào là $\displaystyle\int_0^4E(t)\,dt\approx1376{,}678$.

Vậy có khoảng $1377$ khách vào hội sách.

b) Máy tính cho $E'(5)\approx-107{,}439$.

Vậy lúc $t=5$ giờ, tốc độ khách vào đang giảm với tốc độ khoảng $107{,}439$ người mỗi giờ, trong mỗi giờ.

c) Giá trị trung bình là
$$\frac19\int_0^9E(t)\,dt\approx272{,}938.$$

Vậy trung bình có $272{,}938$ người vào mỗi giờ.

d) Gọi $N(t)$ là số khách bên trong, ta có $N(t)=\displaystyle\int_0^t\big(E(x)-L(x)\big)\,dx$ và $N'(t)=E(t)-L(t)$.

Trên $0<t<9$, phương trình $E(t)=L(t)$ có một nghiệm $t\approx7{,}540$. Hàm $N$ liên tục trên $[0, 9]$, nên ta so sánh:

| $t$ | $0$ | $7{,}540$ | $9$ |
|---|---|---|---|
| $N(t)$ | $0$ | $1802{,}202$ | $1736{,}444$ |

Vậy số khách trong hội sách nhiều nhất lúc $t\approx7{,}540$ giờ.

**Đáp số.** a) $1377$; b) $-107{,}439$; c) $272{,}938$; d) $t\approx7{,}540$.
:::

:::rubric
a | Viết tích phân $\int_0^4E(t)\,dt$. | Tính $E(4)$, tức là tốc độ tại một thời điểm.
a | Đáp số $1377$. | Làm tròn sai yêu cầu của đề.
b | $E'(5)\approx-107{,}439$. | Ghi $E(5)\approx358{,}131$.
b | Ý nghĩa: lúc $t=5$, *tốc độ khách vào* đang giảm; đơn vị người mỗi giờ trong mỗi giờ. | Viết "số khách đang giảm". Lúc đó khách vào vẫn nhiều hơn khách ra.
c | Viết $\dfrac19\int_0^9E(t)\,dt$. | Tính $\dfrac{E(9)-E(0)}{9}$: đó là tốc độ thay đổi trung bình.
c | Đáp số $272{,}938$. | Quên chia cho $9$.
d | Đặt $E(t)=L(t)$. | Tìm lúc $E$ lớn nhất.
d | Lập luận trên cả đoạn: so sánh $N(0)$, $N(7{,}540)$, $N(9)$. | Chỉ dùng đổi dấu tại $t=7{,}540$ mà không nói gì về hai đầu mút.
d | Trả lời $t\approx7{,}540$. | Trả lời số khách $1802$ thay cho thời điểm.
> [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc)
:::

:::exercise Đường cong cực và điểm xa trục nhất [9 điểm]
Đường cong $C$ có phương trình cực $r(\theta)=3+2\sin(2\theta)$ với $0\le\theta\le\dfrac{\pi}{2}$.

a) Tính diện tích miền giới hạn bởi đường cong $C$ và hai trục toạ độ.
b) Tính diện tích miền nằm bên trong đường cong $C$ và bên ngoài đường tròn $r=4$.
c) Tìm giá trị $\theta$ ứng với điểm trên đường cong $C$ có khoảng cách tới trục $y$ lớn nhất. Giải thích câu trả lời.
d) Một hạt chạy dọc đường cong $C$ sao cho $\dfrac{d\theta}{dt}=2$ với mọi $t$. Tìm $\dfrac{dr}{dt}$ tại thời điểm $\theta=\dfrac{\pi}{3}$. Lúc đó hạt đang lại gần hay ra xa gốc toạ độ? Giải thích.

::hint
**Kiến thức:** khoảng cách từ một điểm của $C$ tới trục $y$ là $x(\theta)=r(\theta)\cos\theta$, vì ở góc phần tư này $x\ge0$. Diện tích cực là $\dfrac12\displaystyle\int r^2\,d\theta$.

::solution
a) Diện tích của miền là
$$\frac12\int_0^{\pi/2}\big(3+2\sin(2\theta)\big)^2\,d\theta\approx14{,}639.$$

b) Giải $3+2\sin(2\theta)=4$, ta được $\sin(2\theta)=\dfrac12$, suy ra $\theta=\dfrac{\pi}{12}$ và $\theta=\dfrac{5\pi}{12}$. Ở giữa hai góc này $r(\theta)>4$. Do đó diện tích cần tìm là
$$\frac12\int_{\pi/12}^{5\pi/12}\Big[\big(3+2\sin(2\theta)\big)^2-4^2\Big]\,d\theta\approx3{,}011.$$

c) Khoảng cách tới trục $y$ là $x(\theta)=\big(3+2\sin(2\theta)\big)\cos\theta$.

Giải $x'(\theta)=0$ trên $0<\theta<\dfrac{\pi}{2}$ bằng máy tính, ta được một nghiệm $\theta\approx0{,}471$. Ta so sánh với hai đầu mút:

| $\theta$ | $0$ | $0{,}471$ | $\dfrac{\pi}{2}$ |
|---|---|---|---|
| $x(\theta)$ | $3$ | $4{,}115$ | $0$ |

Vậy điểm xa trục $y$ nhất ứng với $\theta\approx0{,}471$.

d) Theo quy tắc chuỗi, $\dfrac{dr}{dt}=\dfrac{dr}{d\theta}\cdot\dfrac{d\theta}{dt}=4\cos(2\theta)\cdot2$. Tại $\theta=\dfrac{\pi}{3}$, ta có
$$\frac{dr}{dt}=4\cos\frac{2\pi}{3}\cdot2=-2\cdot2=-4.$$

Tại đó $r>0$ và $\dfrac{dr}{dt}<0$ nên $r$ đang giảm. Vậy hạt đang lại gần gốc toạ độ.

**Đáp số.** a) $14{,}639$; b) $3{,}011$; c) $\theta\approx0{,}471$; d) $-4$, lại gần.
:::

:::rubric
a | Hàm dưới dấu tích phân $\big(3+2\sin(2\theta)\big)^2$ với cận $0$ và $\dfrac{\pi}{2}$. | Quên bình phương $r$.
a | Đủ hệ số $\dfrac12$ và đáp số $14{,}639$. | Quên hệ số $\dfrac12$, ra $29{,}279$.
b | Cận $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$ và hiệu $r^2-4^2$. | Viết $(r-4)^2$ thay cho $r^2-4^2$.
b | Đáp số $3{,}011$. | Dùng cận $0$ và $\dfrac{\pi}{2}$ cho cả miền.
c | Viết $x(\theta)=r(\theta)\cos\theta$ và xét $x'(\theta)=0$. | Cho $r'(\theta)=0$: đó là điểm xa *gốc toạ độ* nhất.
c | Lập luận trên cả đoạn: so sánh $x$ tại $0$; $0{,}471$; $\dfrac{\pi}{2}$. | Chỉ dùng dấu hiệu địa phương. Trong đề thật năm 2025, khoảng $6\%$ bài BC lấy được điểm tương tự.
c | $\theta\approx0{,}471$. | Ghi khoảng cách $4{,}115$ thay cho góc.
d | Dùng quy tắc chuỗi $\dfrac{dr}{dt}=\dfrac{dr}{d\theta}\cdot\dfrac{d\theta}{dt}$. | Lấy luôn $\dfrac{dr}{d\theta}=-2$ làm đáp số.
d | $-4$, "lại gần gốc toạ độ" vì $r>0$ và $r$ đang giảm. | Kết luận từ dấu âm mà không nhắc $r>0$.
> [Hàm tham số, hàm véc-tơ và toạ độ cực](lesson:apcalc-bc-parametric-polar)
:::

## Part B: không dùng máy tính

<div data-frq-min="60"></div>

:::exercise Bảng giá trị, tích phân từng phần và tích phân suy rộng [9 điểm]
Hàm số $f$ có đạo hàm đến cấp hai trên $[0, 6]$. Một số giá trị của $f$ và $f'$ được cho trong bảng.

| $x$ | $0$ | $1$ | $3$ | $4$ | $6$ |
|---|---|---|---|---|---|
| $f(x)$ | $5$ | $3$ | $2$ | $4$ | $9$ |
| $f'(x)$ | $-3$ | $-1$ | $1$ | $2$ | $3$ |

a) Dùng tổng hình thang với bốn khoảng con trong bảng để xấp xỉ $\displaystyle\int_0^6f'(x)\,dx$. Tìm giá trị đúng của tích phân đó.
b) Có nhất thiết tồn tại $c$, với $1<c<4$, sao cho $f''(c)=1$ không? Giải thích.
c) Tính $\displaystyle\int_0^6xf''(x)\,dx$.
d) Với $x\ge6$, biết $f'(x)=\dfrac{108}{x^2}$. Tìm $\displaystyle\lim_{x\to\infty}f(x)$.

::hint
**Kiến thức:** áp dụng định lí giá trị trung bình cho hàm $f'$. Với ý c), chọn $u=x$ và $dv=f''(x)\,dx$.

::solution
a) Tổng hình thang là
$$1\cdot\frac{-3+(-1)}{2}+2\cdot\frac{-1+1}{2}+1\cdot\frac{1+2}{2}+2\cdot\frac{2+3}{2}=-2+0+1{,}5+5=4{,}5.$$

Theo định lí cơ bản, giá trị đúng là
$$\int_0^6f'(x)\,dx=f(6)-f(0)=9-5=4.$$

b) Vì $f$ có đạo hàm đến cấp hai nên $f'$ khả vi, do đó $f'$ liên tục trên $[1, 4]$. Ta có
$$\frac{f'(4)-f'(1)}{4-1}=\frac{2-(-1)}{3}=1.$$

Theo định lí giá trị trung bình áp dụng cho $f'$, tồn tại $c$ với $1<c<4$ sao cho $f''(c)=1$. Vậy câu trả lời là có.

c) Đặt $u=x$ và $dv=f''(x)\,dx$, khi đó $du=dx$ và $v=f'(x)$. Suy ra
$$\int_0^6xf''(x)\,dx=\Big[xf'(x)\Big]_0^6-\int_0^6f'(x)\,dx.$$

Ta có $\Big[xf'(x)\Big]_0^6=6\cdot3-0=18$ và $\displaystyle\int_0^6f'(x)\,dx=4$ theo ý a).

Vậy $\displaystyle\int_0^6xf''(x)\,dx=18-4=14$.

d) Ta có
$$\lim_{x\to\infty}f(x)=f(6)+\lim_{b\to\infty}\int_6^b\frac{108}{x^2}\,dx=9+\lim_{b\to\infty}\left[-\frac{108}{x}\right]_6^b=9+\lim_{b\to\infty}\left(18-\frac{108}{b}\right)=27.$$

Vậy $\displaystyle\lim_{x\to\infty}f(x)=27$.

**Đáp số.** a) $4{,}5$ và $4$; b) có; c) $14$; d) $27$.
:::

:::rubric
a | Tổng hình thang với hàng $f'(x)$, ra $4{,}5$. | Dùng nhầm hàng $f(x)$ trong bảng.
a | Giá trị đúng $f(6)-f(0)=4$. | Cho rằng $4{,}5$ cũng là giá trị đúng.
b | Tỉ số $\dfrac{f'(4)-f'(1)}{4-1}=1$. | Dùng $\dfrac{f(4)-f(1)}{4-1}$.
b | Nói rõ $f'$ khả vi nên liên tục trên $[1, 4]$, rồi kết luận "có" bằng định lí giá trị trung bình. | Kết luận đúng nhưng không nêu giả thiết, hoặc nêu giả thiết cho $f$ thay vì $f'$.
c | Viết đúng dạng từng phần $\Big[xf'(x)\Big]_0^6-\int_0^6f'(x)\,dx$. | Chọn $u=f''(x)$, bài toán khó hơn và bị kẹt.
c | Dùng $\int_0^6f'(x)\,dx=f(6)-f(0)$. | Thay bằng giá trị xấp xỉ $4{,}5$ của ý a).
c | Đáp số $14$. | Quên thay cận vào $xf'(x)$.
d | Viết $f(6)$ cộng một *giới hạn* của tích phân khi $b\to\infty$. | Viết $\infty$ như một số, ví dụ $\dfrac{108}{\infty}$.
d | Đáp số $27$. | Đáp số $18$: quên $f(6)=9$.
> [Kĩ thuật tính tích phân](lesson:apcalc-integration-techniques)
:::

:::graph Đồ thị của $f'$ dùng cho câu 4
alt: Đồ thị đạo hàm f' trên đoạn từ -3 đến 6 gồm các đoạn thẳng nối (-3, -2), (-1, 2), (1, 2), (4, -1), (6, 3)
x: -4..7
y: -3..4
segment: (-3, -2) (-1, 2)
segment: (-1, 2) (1, 2)
segment: (1, 2) (4, -1)
segment: (4, -1) (6, 3)
point: (-3, -2) "(-3, -2)" below
point: (-1, 2) "(-1, 2)" above
point: (1, 2) "(1, 2)" above
point: (4, -1) "(4, -1)" below
point: (6, 3) "(6, 3)" above
:::

:::exercise Đọc đồ thị của đạo hàm [9 điểm]
Hàm số $f$ khả vi trên $[-3, 6]$ và $f(1)=4$. Đồ thị của $f'$ gồm bốn đoạn thẳng như hình trên.

a) Tìm $f(3)$ và $f(-2)$.
b) Trên khoảng mở nào hàm $f$ đồng biến và đồ thị $f$ lõm xuống (concave down)? Giải thích.
c) Tìm giá trị lớn nhất của $f$ trên $[-3, 6]$. Giải thích.
d) Tính $\displaystyle\lim_{x\to1}\frac{f(x)-4}{x^2-1}$.

::hint
**Kiến thức:** $f(b)=f(1)+\displaystyle\int_1^bf'(x)\,dx$. Đồ thị $f'$ cắt trục hoành tại $x=-2$, $x=3$ và $x=4{,}5$.

::solution
a) Từ $1$ đến $3$, đồ thị $f'$ tạo với trục hoành một tam giác đáy $2$, chiều cao $2$. Do đó
$$f(3)=4+\int_1^3f'(x)\,dx=4+2=6.$$

Từ $-2$ đến $1$, hình phẳng gồm một tam giác diện tích $1$ và một hình chữ nhật diện tích $4$. Do đó
$$f(-2)=4-\int_{-2}^1f'(x)\,dx=4-(1+4)=-1.$$

b) Hàm $f$ đồng biến khi $f'(x)>0$, và đồ thị $f$ lõm xuống khi $f'$ giảm. Trên $(1, 3)$, $f'$ dương và giảm.

Vậy khoảng cần tìm là $(1, 3)$.

c) Trong $(-3, 6)$, $f'(x)=0$ khi $x=-2$, $x=3$ và $x=4{,}5$. Dùng diện tích, ta tính được giá trị của $f$ tại các ứng viên:

| $x$ | $-3$ | $-2$ | $3$ | $4{,}5$ | $6$ |
|---|---|---|---|---|---|
| $f(x)$ | $0$ | $-1$ | $6$ | $5{,}25$ | $7{,}5$ |

Hàm $f$ liên tục trên $[-3, 6]$. Vậy giá trị lớn nhất của $f$ là $7{,}5$, đạt tại đầu mút $x=6$.

d) Hàm $f$ khả vi nên liên tục, do đó $\displaystyle\lim_{x\to1}\big(f(x)-4\big)=f(1)-4=0$. Mặt khác $\displaystyle\lim_{x\to1}\left(x^2-1\right)=0$.

Vậy ta dùng được quy tắc L'Hôpital:
$$\lim_{x\to1}\frac{f(x)-4}{x^2-1}=\lim_{x\to1}\frac{f'(x)}{2x}=\frac{f'(1)}{2}=\frac22=1.$$

**Đáp số.** a) $f(3)=6$, $f(-2)=-1$; b) $(1, 3)$; c) $7{,}5$; d) $1$.
:::

:::rubric
a | $f(3)=6$. | Lấy diện tích $2$ làm đáp số, quên cộng $f(1)=4$.
a | $f(-2)=-1$. | Cộng thay vì trừ khi đi ngược từ $1$ về $-2$.
b | Khoảng $(1, 3)$. | Trả lời $(1, 4)$: từ $3$ đến $4$, $f'$ âm nên $f$ nghịch biến.
b | Lí do đủ hai vế: $f'>0$ và $f'$ giảm. | Viết "đồ thị đi xuống" mà không nói đồ thị của $f$ hay $f'$.
c | Xét $f'(x)=0$, tìm được $-2$, $3$, $4{,}5$. | Tìm chỗ $f'$ lớn nhất.
c | So sánh đủ các ứng viên, có cả hai đầu mút. | Dừng ở $x=3$ vì $f'$ đổi dấu từ dương sang âm.
c | Giá trị lớn nhất là $7{,}5$. | Trả lời $x=6$ khi đề hỏi giá trị.
d | Nêu rõ giới hạn của tử và của mẫu đều bằng $0$. | Viết $\dfrac00$ như một phép tính. Hãy viết hai giới hạn riêng.
d | Đáp số $1$. | Quên đạo hàm của mẫu là $2x$.
> [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications)
:::

:::exercise Euler, Taylor và cận sai số Lagrange [9 điểm]
Gọi $y=f(x)$ là nghiệm riêng của phương trình vi phân $\dfrac{dy}{dx}=4x-2y$ thoả mãn $f(0)=1$.

a) Tính $\dfrac{d^2y}{dx^2}$ theo $x$ và $y$.
b) Viết đa thức Taylor bậc hai của $f$ quanh $x=0$.
c) Biết $\left|f'''(x)\right|\le16$ với $0\le x\le\dfrac14$. Gọi $T_2$ là đa thức ở ý b). Chứng minh rằng $\left|f\left(\dfrac14\right)-T_2\left(\dfrac14\right)\right|\le\dfrac1{24}$.
d) Dùng phương pháp Euler, bắt đầu từ $x=0$ với hai bước bằng nhau, để xấp xỉ $f\left(\dfrac12\right)$.
e) Bước Euler đầu tiên ở ý d) cho một giá trị xấp xỉ của $f\left(\dfrac14\right)$. Biết $f''(x)>0$ với $0\le x\le\dfrac14$. Giá trị đó lớn hơn hay nhỏ hơn $f\left(\dfrac14\right)$? Giải thích.

::hint
**Kiến thức:** cận sai số Lagrange của $T_n$ quanh $a$ là $\dfrac{M}{(n+1)!}|x-a|^{n+1}$, với $M$ là một cận trên của $\left|f^{(n+1)}\right|$ giữa $a$ và $x$.

::solution
a) Lấy đạo hàm hai vế theo $x$, ta có
$$\frac{d^2y}{dx^2}=4-2\frac{dy}{dx}=4-2(4x-2y)=4-8x+4y.$$

b) Ta có $f(0)=1$, $f'(0)=4\cdot0-2\cdot1=-2$ và $f''(0)=4-0+4\cdot1=8$. Do đó
$$T_2(x)=1-2x+\frac{8}{2!}x^2=1-2x+4x^2.$$

c) Theo cận sai số Lagrange với $n=2$ và $a=0$,
$$\left|f\left(\frac14\right)-T_2\left(\frac14\right)\right|\le\frac{16}{3!}\left(\frac14\right)^3=\frac{16}{6}\cdot\frac1{64}=\frac1{24}.$$

Đó là điều phải chứng minh.

d) Mỗi bước dài $\dfrac14$. Ta lập bảng để người chấm theo dõi được từng bước:

| $x$ | $y$ | $\dfrac{dy}{dx}=4x-2y$ | $\Delta y=\dfrac14\cdot\dfrac{dy}{dx}$ |
|---|---|---|---|
| $0$ | $1$ | $-2$ | $-\dfrac12$ |
| $\dfrac14$ | $\dfrac12$ | $0$ | $0$ |
| $\dfrac12$ | $\dfrac12$ | | |

Vậy $f\left(\dfrac12\right)\approx\dfrac12$.

e) Bước đầu tiên đi dọc theo tiếp tuyến của đồ thị $f$ tại $x=0$ và cho $f\left(\dfrac14\right)\approx\dfrac12$.

Vì $f''(x)>0$ trên $\left[0, \dfrac14\right]$ nên đồ thị $f$ lõm lên ở đó, và tiếp tuyến nằm phía dưới đồ thị. Vậy giá trị xấp xỉ $\dfrac12$ nhỏ hơn $f\left(\dfrac14\right)$.

**Đáp số.** a) $4-8x+4y$; b) $1-2x+4x^2$; d) $\dfrac12$; e) nhỏ hơn.
:::

:::rubric
a | $4-2\dfrac{dy}{dx}$. | Quên rằng $y$ là hàm của $x$, chỉ viết $4$.
a | Thay $\dfrac{dy}{dx}$ vào để được $4-8x+4y$. | Sai dấu khi nhân $-2$ với $-2y$.
b | Hai hạng tử đầu $1-2x$. | Viết đa thức quanh một điểm khác $0$.
b | Hạng tử thứ ba $\dfrac{8}{2!}x^2$, và dừng ở bậc hai. | Quên chia $2!$, hoặc viết thêm "$+\dots$" sau đa thức hữu hạn.
c | Dạng đúng của cận sai số: $\dfrac{16}{3!}\left(\dfrac14\right)^3$. | Dùng $2!$ hoặc luỹ thừa $2$ thay cho $3!$ và luỹ thừa $3$.
c | Kết luận có dấu $\le$ và giá trị tuyệt đối của sai số. | Viết sai số *bằng* $\dfrac1{24}$. Cận chỉ cho biết sai số không vượt quá con số đó.
d | Bước đầu tiên đúng: $f\left(\dfrac14\right)\approx\dfrac12$. | Dùng độ dài bước $\dfrac12$.
d | $f\left(\dfrac12\right)\approx\dfrac12$, có trình bày từng bước. | Chỉ ghi đáp số, không thấy bảng hay phép tính.
e | "Nhỏ hơn", vì đồ thị $f$ lõm lên nên tiếp tuyến nằm dưới đồ thị. | Nói "vì Euler luôn nhỏ hơn". Điều đó không đúng trong mọi trường hợp.
> [Chuỗi vô hạn, chuỗi Taylor và chuỗi luỹ thừa](lesson:apcalc-bc-series), [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations)
:::

:::exercise Chuỗi luỹ thừa và khoảng hội tụ [9 điểm]
Hàm số $f$ được cho bởi chuỗi luỹ thừa
$$f(x)=\sum_{n=1}^{\infty}\frac{(-1)^{n+1}(x-2)^n}{n\cdot3^n}$$
với mọi $x$ mà chuỗi hội tụ.

a) Dùng tiêu chuẩn tỉ số để tìm khoảng hội tụ của chuỗi. Trình bày cả phần xét hai đầu mút.
b) Viết ba số hạng đầu và số hạng tổng quát của chuỗi biểu diễn $f'(x)$. Biết đó là một chuỗi hình học, hãy viết $f'(x)$ dưới dạng một hàm phân thức với $|x-2|<3$.
c) Dùng hai số hạng đầu của chuỗi để xấp xỉ $f(3)$. Chứng minh rằng giá trị xấp xỉ đó sai khác $f(3)$ không quá $\dfrac1{80}$.

::hint
**Kiến thức:** với chuỗi đan dấu có số hạng giảm dần về $0$, sai số không vượt quá giá trị tuyệt đối của số hạng đầu tiên bị bỏ.

::solution
a) Xét tỉ số của hai số hạng liên tiếp:
$$\lim_{n\to\infty}\left|\frac{(x-2)^{n+1}}{(n+1)3^{n+1}}\cdot\frac{n\cdot3^n}{(x-2)^n}\right|=\lim_{n\to\infty}\frac{n}{n+1}\cdot\frac{|x-2|}{3}=\frac{|x-2|}{3}.$$

Chuỗi hội tụ khi $\dfrac{|x-2|}{3}<1$, tức là $-1<x<5$.

Tại $x=5$, chuỗi trở thành $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}$. Đây là chuỗi đan dấu có $\dfrac1n$ giảm dần về $0$ nên hội tụ.

Tại $x=-1$, chuỗi trở thành $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}(-1)^n}{n}=-\sum_{n=1}^{\infty}\frac1n$. Chuỗi điều hoà phân kì nên chuỗi này phân kì.

Vậy khoảng hội tụ là $-1<x\le5$.

b) Lấy đạo hàm từng số hạng, ta được
$$f'(x)=\frac13-\frac{x-2}{9}+\frac{(x-2)^2}{27}-\dots+\frac{(-1)^{n+1}(x-2)^{n-1}}{3^n}+\dots$$

Đây là chuỗi hình học có số hạng đầu $\dfrac13$ và công bội $-\dfrac{x-2}{3}$. Với $|x-2|<3$, ta có
$$f'(x)=\frac{\dfrac13}{1+\dfrac{x-2}{3}}=\frac{1}{3+(x-2)}=\frac{1}{x+1}.$$

c) Tại $x=3$, chuỗi là $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n\cdot3^n}$. Hai số hạng đầu cho
$$f(3)\approx\frac13-\frac1{18}=\frac5{18}.$$

Chuỗi này đan dấu và các số hạng $\dfrac{1}{n\cdot3^n}$ giảm dần về $0$. Vì vậy sai số không vượt quá số hạng thứ ba:
$$\left|f(3)-\frac5{18}\right|\le\frac{1}{3\cdot3^3}=\frac1{81}<\frac1{80}.$$

Đó là điều phải chứng minh.

**Đáp số.** a) $-1<x\le5$; b) $f'(x)=\dfrac{1}{x+1}$; c) $\dfrac5{18}$.
:::

:::rubric
a | Lập đúng tỉ số của hai số hạng liên tiếp. | Quên giá trị tuyệt đối.
a | Tính giới hạn, được $\dfrac{|x-2|}{3}$. | Bỏ kí hiệu $\lim$ giữa chừng.
a | Phần trong của khoảng: $-1<x<5$. | Lấy khoảng đối xứng qua $0$ thay vì qua $2$.
a | Xét *cả hai* đầu mút $x=-1$ và $x=5$. | Dừng ở khoảng mở.
a | Phân tích đúng hai đầu mút và kết luận $-1<x\le5$. | Viết "hội tụ theo tiêu chuẩn đan dấu" mà không nêu số hạng giảm dần về $0$. Năm 2025, khoảng $14\%$ bài lấy được điểm tương tự.
b | Ba số hạng đầu và số hạng tổng quát của $f'(x)$. | Quên giảm số mũ đi $1$.
b | $f'(x)=\dfrac{1}{x+1}$, có nêu số hạng đầu và công bội. | Dùng $1$ làm số hạng đầu thay vì $\dfrac13$.
c | Xấp xỉ $\dfrac5{18}$, và nêu chuỗi đan dấu có số hạng giảm dần về $0$. | Bỏ qua điều kiện của cận sai số.
c | So sánh sai số với số hạng thứ ba: $\dfrac1{81}<\dfrac1{80}$. | Dùng số hạng thứ hai, tức là số hạng đã có trong tổng.
> [Chuỗi vô hạn, chuỗi Taylor và chuỗi luỹ thừa](lesson:apcalc-bc-series)
:::

## Cộng điểm và đọc kết quả

<div class="frq-total"></div>

Tổng điểm tối đa là 54. Ở đề BC, điểm hay rơi vào những dòng kết luận ngắn: vì sao đây là giá trị lớn nhất trên cả đoạn, vì sao chuỗi hội tụ tại đầu mút, vì sao sai số không vượt quá con số ấy. Nếu bạn mất nhiều điểm kiểu này, [Phòng luyện lập luận](lesson:apcalc-justification-lab) là nơi nên ghé trước tiên.

Muốn nhìn tận mắt đa thức Taylor bám dần vào đồ thị, hoặc bước Euler lệch dần khỏi nghiệm, bạn mở [Phòng thí nghiệm giải tích](tool:calculus-lab#taylor). Khi đã sẵn sàng thi thử trọn 3 giờ 10 phút, hãy làm [phần trắc nghiệm BC](lesson:apcalc-practice-exam-bc) trước rồi tới đề này.
