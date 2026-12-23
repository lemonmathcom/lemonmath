---
title: Phòng luyện lập luận AP Calculus: viết sao cho được điểm
description: Tám chỗ thí sinh AP Calculus hay mất điểm lập luận, mỗi chỗ có bài mất điểm và bài được điểm đặt cạnh nhau, kèm mười hai thẻ mẫu câu tiếng Anh.
minutes: 45
type: guide
---

:::goals
- Nhận ra tám kiểu lập luận hay mất điểm nhất trong phần tự luận.
- Phân biệt lập luận địa phương với lập luận trên cả đoạn.
- Viết được câu giải thích ngắn, gọi đúng tên hàm số, bằng tiếng Anh.
- Tự sửa một câu trả lời còn thiếu thành câu được điểm.
:::

Thử hình dung hai bạn cùng tìm ra đúng thời điểm lượng nước lớn nhất. Một bạn được điểm giải thích, bạn kia thì không, dù con số cuối giống hệt nhau. Trong kì thi AP Calculus AB năm 2025, chỉ khoảng $7\%$ bài làm lấy được điểm lập luận ấy ở câu 1. Phần còn lại không thiếu kiến thức. Họ thiếu một dòng.

Vì vậy trang này không dạy thêm định lí nào. Mỗi mục đặt một bài mất điểm cạnh một bài được điểm, để bạn thấy dòng còn thiếu nằm ở đâu. Bài làm trong khung do Lemonmath viết để minh hoạ, không phải bài thật của thí sinh. Các tỉ lệ lấy từ [báo cáo của Trưởng ban chấm thi năm 2025](https://apcentral.collegeboard.org/media/pdf/ap25-cr-report-calculus-ab-bc.pdf) do College Board công bố.

## Tám điểm lập luận khó lấy nhất

Bảng này cho biết điểm nào hiếm người lấy được. Càng ít người lấy được, bạn càng nên luyện kĩ.

| Điểm lập luận | Câu trong đề 2025 | Tỉ lệ bài được điểm |
|---|---|---|
| Xét dấu vận tốc của cả hai hạt trên toàn khoảng | AB, câu 5 | khoảng $3\%$ |
| Giải thích vì sao đó là điểm xa trục nhất | BC, câu 2 | khoảng $6\%$ |
| Giải thích vì sao đó là giá trị lớn nhất trên cả đoạn | AB, câu 1 | khoảng $7\%$ |
| Xét hai đầu mút của khoảng hội tụ | BC, câu 6 | khoảng $14\%$ |
| Giải thích điểm uốn dựa vào đồ thị đã cho | AB, câu 4 | khoảng $18\%$ |
| Nói rõ hàm khả vi nên liên tục | AB, câu 3 | khoảng $27\%$ |
| Dùng đúng cận sai số Lagrange | BC, câu 5 | khoảng $28\%$ |

## Bốn chỗ hay mất điểm ở cả AB và BC

### 1. Lớn nhất trên cả đoạn khác với cực đại

Đạo hàm đổi dấu từ dương sang âm chỉ nói rằng điểm ấy cao hơn các điểm *ở sát bên cạnh*. Nó chưa nói gì về một điểm ở xa, nhất là đầu mút.

:::compare Tìm giá trị lớn nhất của f trên [0, 6]
Cho $f(x)=\dfrac{x^3}{3}-\dfrac{5x^2}{2}+4x+2$, có $f'(x)=(x-1)(x-4)$.
::lose
"$f'(1)=0$ và $f'$ đổi dấu từ dương sang âm tại $x=1$. Vậy $f$ đạt giá trị lớn nhất tại $x=1$, bằng $\dfrac{23}{6}$."
::earn
"$f$ liên tục trên $[0, 6]$ và $f'(x)=0$ khi $x=1$, $x=4$. Ta có $f(0)=2$, $f(1)=\dfrac{23}{6}$, $f(4)=-\dfrac23$, $f(6)=8$. Giá trị lớn nhất là $8$, tại $x=6$."
::why
Bài mất điểm không chỉ thiếu lí do mà còn sai đáp số: giá trị lớn nhất nằm ở đầu mút. Thói quen an toàn là lập một bảng nhỏ gồm hai đầu mút và mọi điểm tới hạn rồi so sánh.
:::

### 2. Xét dấu trên toàn khoảng, không thử vài điểm

:::compare Khi nào hạt đi sang trái, với t trong [0, 5]?
Vận tốc của hạt là $v(t)=t^2-4t+3$.
::lose
"$v(0)=3>0$ và $v(2)=-1<0$. Vậy hạt đi sang trái khoảng lúc $t=2$."
::earn
"$v(t)=(t-1)(t-3)=0$ khi $t=1$ và $t=3$. Ta có $v(t)>0$ trên $(0, 1)$, $v(t)<0$ trên $(1, 3)$ và $v(t)>0$ trên $(3, 5)$. Hạt đi sang trái khi $1<t<3$ vì ở đó $v(t)<0$."
::why
Thử vài giá trị nguyên không cho biết dấu đổi ở đâu. Hãy giải $v(t)=0$ trước, rồi nêu dấu trên *từng khoảng* cho đến hết đoạn.
:::

### 3. Gọi đúng tên hàm số khi nói về điểm uốn

:::compare Vì sao g có điểm uốn tại x = 3?
Đề cho đồ thị của $f$ và $g(x)=\displaystyle\int_0^xf(t)\,dt$. Trên đồ thị, $f$ tăng đến $x=3$ rồi giảm.
::lose
"Vì đồ thị đổi từ tăng sang giảm tại $x=3$."
::earn
"Vì $g'=f$ và $f$ đổi từ tăng sang giảm tại $x=3$."
::why
"Đồ thị" ở đây là của ai? Người chấm không được đoán giúp bạn. Hãy bỏ hẳn các chữ "nó", "đồ thị", "hàm số" đứng một mình, và viết tên hàm: $f$, $g$ hay $g'$.
:::

### 4. Khả vi nên liên tục, rồi mới dùng định lí

:::compare Có thời điểm nào nhiệt độ đúng bằng 60 không?
Nhiệt độ $T(t)$ là hàm khả vi, với $T(2)=55$ và $T(5)=68$.
::lose
"Có, vì $60$ nằm giữa $55$ và $68$."
::earn
"$T$ khả vi nên $T$ liên tục trên $[2, 5]$. Vì $T(2)=55<60<68=T(5)$, theo định lí giá trị trung gian có $c$ trong $(2, 5)$ sao cho $T(c)=60$."
::why
Một hàm không liên tục có thể nhảy qua $60$ mà không bao giờ chạm tới. Tính liên tục là lí do thật sự, và đề đã cho nó dưới cái tên "khả vi".
:::

## Hai chỗ dễ nói ngược

### 5. Nhanh dần hay chậm dần

:::compare Tốc độ của hạt đang tăng hay giảm lúc t = 2?
Biết $v(2)=-3$ và $a(2)=-1$.
::lose
"Giảm, vì gia tốc âm."
::earn
"Tăng, vì $v(2)<0$ và $a(2)<0$ cùng dấu."
::why
Vận tốc đang từ $-3$ xuống thấp hơn nữa, nên độ lớn của nó tăng lên. Hạt lao sang trái mỗi lúc một nhanh. Luôn nêu dấu của *cả hai* đại lượng.
:::

### 6. Xấp xỉ lớn hơn hay nhỏ hơn giá trị thật

:::compare Tiếp tuyến tại x = 1 cho xấp xỉ f(1.2) lớn hơn hay nhỏ hơn?
Biết $f''(x)>0$ với mọi $x$ trong $[1, 2]$.
::lose
"Nhỏ hơn, vì $f$ đồng biến."
::earn
"Nhỏ hơn, vì $f''(x)>0$ trên $[1, 1{,}2]$ nên đồ thị $f$ lõm lên và tiếp tuyến nằm dưới đồ thị."
::why
Kết luận giống nhau nhưng chỉ một lí do đúng. Với tiếp tuyến và hình thang, hãy nói về bề lõm. Với tổng Riemann trái và phải, hãy nói về đồng biến, nghịch biến.
:::

## Hai chỗ riêng của BC

### 7. Hai đầu mút của khoảng hội tụ

:::compare Chuỗi có hội tụ tại x = 4 không?
Tại $x=4$, chuỗi trở thành $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n}{\sqrt n}$.
::lose
"Hội tụ theo tiêu chuẩn chuỗi đan dấu."
::earn
"Chuỗi đan dấu, các số hạng $\dfrac{1}{\sqrt n}$ giảm dần và $\displaystyle\lim_{n\to\infty}\frac{1}{\sqrt n}=0$. Vậy chuỗi hội tụ theo tiêu chuẩn chuỗi đan dấu, và $x=4$ thuộc khoảng hội tụ."
::why
Gọi tên tiêu chuẩn là chưa đủ: bạn cần cho thấy điều kiện của nó được thoả mãn. Làm như vậy cho *cả hai* đầu mút, kể cả đầu mút mà chuỗi phân kì.
:::

### 8. Cận sai số là một cái trần, không phải sai số

:::compare Chứng minh sai số nhỏ hơn 0.01
Biết $\left|f^{(4)}(x)\right|\le6$ trên $[0, 0{,}4]$, và $T_3$ là đa thức Taylor bậc ba của $f$ quanh $0$.
::lose
"Sai số $=\dfrac{6}{4!}(0{,}4)^4=0{,}0064$."
::earn
"$\left|f(0{,}4)-T_3(0{,}4)\right|\le\dfrac{6}{4!}(0{,}4)^4=0{,}0064<0{,}01$."
::why
Ta không biết sai số bằng bao nhiêu. Ta chỉ biết nó không vượt quá $0{,}0064$. Dấu $\le$ và giá trị tuyệt đối chính là phần được điểm.
:::

## Thẻ mẫu câu: đề hỏi gì, viết gì

Đọc câu hỏi, nói to câu trả lời bằng tiếng Anh rồi mới lật thẻ. Mỗi ngày một lượt, trong một tuần các câu này sẽ tự đến khi bạn cần.

:::warmup Mười hai thẻ mẫu câu
? "Justify that $f$ has a relative maximum at $x=a$." (cực đại)
= "$f'$ changes from positive to negative at $x=a$."
? "Justify that $f$ has a relative minimum at $x=a$." (cực tiểu)
= "$f'$ changes from negative to positive at $x=a$."
? "Find the absolute maximum of $f$ on $[a, b]$. Justify." (giá trị lớn nhất)
= "$f$ is continuous on $[a, b]$. The candidates are the endpoints and the critical points." Sau đó lập bảng giá trị và so sánh.
? "Explain why the graph of $f$ has a point of inflection at $x=a$." (điểm uốn)
= "$f''$ changes sign at $x=a$." Nếu đề cho đồ thị $f'$: "$f'$ changes from increasing to decreasing at $x=a$."
? "Must there be a time $c$ with $f(c)=k$?" (định lí giá trị trung gian)
= "$f$ is differentiable, so $f$ is continuous on $[a, b]$. Because $k$ is between $f(a)$ and $f(b)$, the IVT guarantees such a $c$."
? "Must there be a time $c$ with $f'(c)=m$?" (định lí giá trị trung bình)
= "$f$ is differentiable on $(a, b)$ and continuous on $[a, b]$, and $\dfrac{f(b)-f(a)}{b-a}=m$. By the MVT, there is such a $c$."
? "Is the speed increasing at $t=c$?" (tốc độ tăng)
= "Yes, because $v(c)$ and $a(c)$ have the same sign."
? "When does the particle change direction?" (đổi chiều)
= "At $t=c$, because $v$ changes sign at $t=c$."
? "Is the left Riemann sum an underestimate?" (tổng trái)
= "Yes, because $f$ is increasing on $[a, b]$."
? "Is the tangent line approximation an overestimate?" (xấp xỉ bằng tiếp tuyến)
= "Yes, because $f''(x)<0$ on the interval, so the graph of $f$ is concave down and the tangent line lies above it."
? "Interpret $R'(3)$ in context." (nêu ý nghĩa)
= "At time $t=3$ hours, the rate at which water enters the tank is increasing (or decreasing) at ... liters per hour per hour." Đủ ba phần: thời điểm, đại lượng, đơn vị.
? "Use L'Hôpital's rule." (hai giới hạn riêng)
= "$\displaystyle\lim_{x\to a}f(x)=0$ and $\displaystyle\lim_{x\to a}g(x)=0$, so L'Hôpital's rule applies." Đừng viết $\dfrac00$ như một đáp số.
:::

## Đến lượt bạn: sửa câu còn thiếu

Bốn câu trả lời dưới đây đều có kết luận đúng hoặc gần đúng, nhưng chưa được điểm lập luận. Bạn hãy viết lại từng câu trong khoảng một phút.

:::exercise
Với $h'(x)=x(x-3)$ trên $[-1, 4]$, một bạn viết: "Đạo hàm bằng $0$ tại $x=3$ nên $h$ đạt cực tiểu tại $x=3$." Hãy sửa câu này.

::hint
**Kiến thức:** $h'(3)=0$ chỉ cho biết $x=3$ là điểm tới hạn.

::solution
Với $0<x<3$, ta có $h'(x)<0$. Với $3<x<4$, ta có $h'(x)>0$.

Câu đủ điểm: "$h'$ đổi dấu từ âm sang dương tại $x=3$, nên $h$ đạt cực tiểu tại $x=3$."

Bằng tiếng Anh: "$h$ has a relative minimum at $x=3$ because $h'$ changes from negative to positive there."

**Đáp số.** Thêm lí do $h'$ đổi dấu từ âm sang dương tại $x=3$.
:::

:::exercise
Vẫn với $h'(x)=x(x-3)$ trên $[-1, 4]$ và $h(0)=5$. Một bạn viết: "$h$ có giá trị nhỏ nhất tại $x=3$ vì đó là cực tiểu duy nhất." Hãy kiểm tra và viết lập luận trên cả đoạn.

::hint
**Kiến thức:** $h(x)=\dfrac{x^3}{3}-\dfrac{3x^2}{2}+5$. Các ứng viên là $-1$, $0$, $3$, $4$.

::solution
Hàm $h$ liên tục trên $[-1, 4]$ và $h'(x)=0$ khi $x=0$, $x=3$. Ta có
$$h(-1)=-\frac13-\frac32+5=\frac{19}{6},\quad h(0)=5,\quad h(3)=9-\frac{27}{2}+5=\frac12,\quad h(4)=\frac{64}{3}-24+5=\frac73.$$

Số nhỏ nhất trong bốn số này là $\dfrac12$.

Vậy giá trị nhỏ nhất của $h$ trên $[-1, 4]$ là $\dfrac12$, đạt tại $x=3$. Bạn ấy kết luận đúng vị trí, nhưng chưa so sánh với hai đầu mút nên chưa có lập luận trên cả đoạn.

**Đáp số.** $\dfrac12$, tại $x=3$.
:::

:::exercise
Một hàm $W$ có đạo hàm đến cấp hai, $W'(1)=2$ và $W'(4)=8$. Một bạn viết: "Có $c$ để $W''(c)=2$ vì $\dfrac{8-2}{4-1}=2$." Câu này còn thiếu gì?

::hint
**Kiến thức:** định lí giá trị trung bình đang được dùng cho hàm $W'$, nên giả thiết phải nói về $W'$.

::solution
Câu này thiếu giả thiết của định lí.

Câu đủ điểm: "$W$ có đạo hàm đến cấp hai nên $W'$ khả vi, do đó $W'$ liên tục trên $[1, 4]$. Vì $\dfrac{W'(4)-W'(1)}{4-1}=2$, theo định lí giá trị trung bình có $c$ trong $(1, 4)$ sao cho $W''(c)=2$."

**Đáp số.** Thiếu câu: $W'$ khả vi nên liên tục trên $[1, 4]$.
:::

:::exercise
Lượng khách trong bảo tàng thay đổi với tốc độ $V(t)$ người mỗi giờ, và $V'(2)=-15$. Một bạn viết: "Lúc $t=2$, số khách đang giảm $15$ người." Hãy sửa câu này.

::hint
**Kiến thức:** $V$ đã là một tốc độ. $V'$ cho biết tốc độ ấy đang thay đổi nhanh chậm ra sao.

::solution
$V'(2)$ nói về $V$, tức là về *tốc độ thay đổi* của số khách, không phải về số khách.

Câu đủ điểm: "Lúc $t=2$ giờ, tốc độ thay đổi của số khách đang giảm với tốc độ $15$ người mỗi giờ, trong mỗi giờ."

Số khách lúc đó tăng hay giảm còn tuỳ dấu của $V(2)$, mà đề chưa cho.

**Đáp số.** Tốc độ thay đổi của số khách đang giảm $15$ người mỗi giờ trong mỗi giờ.
:::

Nếu chỉ mang theo một điều khi rời trang này, bạn hãy mang câu hỏi sau: "Người đọc bài mình có phải đoán điều gì không?" Khi câu trả lời là không, điểm lập luận gần như đã nằm trong tay bạn. Giờ hãy thử sức với [đề tự luận AB](lesson:apcalc-frq-exam-ab) hoặc [đề tự luận BC](lesson:apcalc-frq-exam-bc).
