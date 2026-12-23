---
title: Đề tự luận AP Calculus AB: 6 câu, thang điểm từng ý
description: Đề tự luận AP Calculus AB theo cấu trúc 2027: 6 câu trong 90 phút, 54 điểm, lời giải đầy đủ và khung tự chấm chỉ rõ từng điểm được và mất ở đâu.
minutes: 90
type: exam
---

Phần tự luận chiếm một nửa điểm AP, vậy mà nhiều bạn chỉ luyện trắc nghiệm rồi mới gặp nó trong phòng thi. Đề này giúp bạn làm trọn nửa còn lại: sáu câu, 90 phút, mỗi câu 9 điểm. Mọi câu do Lemonmath tự soạn theo sáu dạng hay lặp lại, không lấy từ đề AP đã thi. Thang điểm bên dưới cũng của Lemonmath, viết theo cách các hướng dẫn chấm đã công bố chia điểm.

Điều đáng giá nhất nằm ở khung tự chấm. Mỗi điểm ở đó ứng với đúng một điều phải có trên giấy, kèm lỗi hay làm mất chính điểm ấy.

## Cách làm đề

| | Part A | Part B |
|---|---|---|
| Số câu | 2 (câu 1, 2) | 4 (câu 3 đến 6) |
| Thời gian | 30 phút | 60 phút |
| Máy tính | bắt buộc có máy tính đồ thị, chế độ radian | không được dùng |

1. Viết tay trên giấy, như ở phòng thi: đề đọc trên màn hình, bài làm nằm trong tập giấy.
2. Làm xong cả hai phần rồi mới mở lời giải. Trong giờ của Part B, bạn vẫn được quay lại sửa câu 1 và câu 2 nhưng không dùng máy tính nữa.
3. Chấm bằng bút khác màu. Chỉ tích một điểm khi dòng tương ứng thật sự có trên giấy, không phải ở trong đầu.
4. Đáp số thập phân lấy đúng đến ba chữ số sau dấu phẩy, làm tròn hoặc cắt bớt đều được.

## Part A: có máy tính đồ thị

<div data-frq-min="30"></div>

:::exercise Pin mặt trời: tốc độ vào, tốc độ ra [9 điểm]
Một ngôi nhà có tấm pin mặt trời nối với một bộ pin lưu trữ. Trong khoảng $0\le t\le12$, pin được nạp với tốc độ $C(t)=5{,}2e^{-(t-6)^2/9}$ và ngôi nhà rút điện từ pin với tốc độ $U(t)=1{,}2+0{,}15t$. Cả hai tốc độ tính bằng kilôoát giờ mỗi giờ, còn $t$ là số giờ kể từ 6 giờ sáng. Lúc $t=0$, pin đang chứa $3$ kilôoát giờ.

a) Có bao nhiêu kilôoát giờ được nạp vào pin từ $t=0$ đến $t=12$?
b) Tìm $C'(8)$. Nêu ý nghĩa của $C'(8)$ trong bối cảnh bài toán, kèm đơn vị đúng.
c) Lúc $t=9$, lượng điện trong pin đang tăng hay đang giảm? Giải thích.
d) Trong khoảng $0\le t\le12$, lượng điện trong pin lớn nhất tại thời điểm nào? Giải thích câu trả lời.

::hint
**Kiến thức:** tích phân của tốc độ cho lượng thay đổi. Lượng điện thay đổi với tốc độ $C(t)-U(t)$, và giá trị lớn nhất trên một đoạn phải được so ở cả hai đầu mút.

::solution
a) Lượng điện nạp vào pin là
$$\int_0^{12}C(t)\,dt\approx27{,}521.$$

Vậy có khoảng $27{,}521$ kilôoát giờ được nạp vào pin.

b) Máy tính cho $C'(8)\approx-1{,}482$.

Vậy lúc $t=8$ (2 giờ chiều), tốc độ nạp điện đang giảm với tốc độ $1{,}482$ kilôoát giờ mỗi giờ, trong mỗi giờ.

c) Lượng điện trong pin thay đổi với tốc độ $C(t)-U(t)$. Ta có $C(9)\approx1{,}913$ và $U(9)=2{,}55$.

Vì $C(9)<U(9)$ nên $C(9)-U(9)<0$. Vậy lượng điện trong pin đang giảm lúc $t=9$.

d) Gọi $E(t)$ là lượng điện trong pin, ta có
$$E(t)=3+\int_0^t\big(C(x)-U(x)\big)\,dx.$$

Khi đó $E'(t)=C(t)-U(t)$. Giải $C(t)=U(t)$ trên $0\le t\le12$ bằng máy tính, ta được $t\approx2{,}754$ và $t\approx8{,}577$.

Hàm $E$ liên tục trên một đoạn, nên giá trị lớn nhất chỉ có thể đạt tại đầu mút hoặc điểm tới hạn:

| $t$ | $0$ | $2{,}754$ | $8{,}577$ | $12$ |
|---|---|---|---|---|
| $E(t)$ | $3$ | $0{,}803$ | $11{,}673$ | $5{,}321$ |

Vậy lượng điện trong pin lớn nhất lúc $t\approx8{,}577$ giờ.

**Đáp số.** a) $27{,}521$; b) $-1{,}482$; c) đang giảm; d) $t\approx8{,}577$.
:::

:::rubric
a | Viết tích phân xác định $\int_0^{12}C(t)\,dt$. | Quên cận, hoặc chỉ ghi con số bấm máy.
a | Đáp số $27{,}521$. | Ghi $27{,}5$ hoặc $27{,}52$: chưa đủ ba chữ số sau dấu phẩy.
b | $C'(8)\approx-1{,}482$. | Ghi $C(8)\approx3{,}334$, tức là giá trị của tốc độ chứ không phải đạo hàm.
b | Câu ý nghĩa có đủ ba phần: lúc $t=8$, *tốc độ nạp* đang giảm, đơn vị kilôoát giờ mỗi giờ trong mỗi giờ. | Viết "lượng điện đang giảm". Lượng điện và tốc độ nạp là hai đại lượng khác nhau.
c | So sánh $C(9)$ với $U(9)$ và ghi cả hai giá trị. | Chỉ xét dấu của $C'(9)$.
c | Kết luận "đang giảm" kèm lí do $C(9)<U(9)$. | Kết luận đúng nhưng không nêu lí do.
d | Đặt $C(t)=U(t)$, hoặc $E'(t)=0$. | Giải $C'(t)=0$, tức là tìm lúc *tốc độ nạp* lớn nhất.
d | Lập luận trên cả đoạn: tính $E$ tại $0$; $2{,}754$; $8{,}577$; $12$ rồi so sánh. | Chỉ nói "$E'$ đổi dấu từ dương sang âm": đó mới là cực đại địa phương.
d | Trả lời $t\approx8{,}577$. | Trả lời $11{,}673$, tức là lượng điện, trong khi đề hỏi thời điểm.
> [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc)
:::

:::exercise Diện tích, thiết diện và khối tròn xoay [9 điểm]
Cho $f(x)=1+2\ln(x+1)$ và $g(x)=1+\dfrac{x^2}{3}$. Gọi $R$ là miền ở góc phần tư thứ nhất, giới hạn bởi đồ thị của $f$ và $g$. Hai đồ thị cắt nhau tại $(0, 1)$ và tại một điểm có hoành độ $b>0$.

a) Tính diện tích của $R$.
b) Miền $R$ là đáy của một vật thể. Mỗi thiết diện vuông góc với trục $x$ là một hình vuông. Tính thể tích vật thể.
c) Tính thể tích khối tròn xoay tạo thành khi quay $R$ quanh đường thẳng $y=-1$.
d) Tìm hoành độ $k$, với $0<k<b$, tại đó tiếp tuyến của hai đồ thị song song với nhau.

::hint
**Kiến thức:** khoảng cách từ một đường cong $y=h(x)$ tới trục quay $y=-1$ là $h(x)-(-1)$. Hai tiếp tuyến song song khi hai đạo hàm bằng nhau.

::solution
Giải $f(x)=g(x)$ bằng máy tính, ta được $b\approx2{,}84176$. Lưu giá trị này trong máy và dùng cho mọi ý. Trên $(0, b)$ ta có $f(x)>g(x)$.

a) Diện tích của $R$ là
$$\int_0^b\big(f(x)-g(x)\big)\,dx\approx2{,}108.$$

b) Cạnh hình vuông tại hoành độ $x$ là $f(x)-g(x)$, nên thể tích bằng
$$\int_0^b\big(f(x)-g(x)\big)^2\,dx\approx1{,}867.$$

c) Bán kính ngoài là $f(x)-(-1)=f(x)+1$ và bán kính trong là $g(x)-(-1)=g(x)+1$. Do đó
$$V=\pi\int_0^b\Big[\big(f(x)+1\big)^2-\big(g(x)+1\big)^2\Big]\,dx\approx42{,}474.$$

d) Hai tiếp tuyến song song khi $f'(x)=g'(x)$, tức là
$$\frac{2}{x+1}=\frac{2x}{3}.$$

Giải phương trình trên $(0, b)$, ta được $x\approx1{,}303$. Vậy $k\approx1{,}303$.

**Đáp số.** a) $2{,}108$; b) $1{,}867$; c) $42{,}474$; d) $1{,}303$.
:::

:::rubric
a | Hàm dưới dấu tích phân $f(x)-g(x)$, trong một tích phân xác định. | Viết $g(x)-f(x)$ rồi bỏ dấu trừ ở đáp số mà không giải thích.
a | Đáp số $2{,}108$. | Làm tròn $b$ thành $2{,}8$ ngay từ đầu, khiến mọi đáp số sau đều lệch.
b | Hàm dưới dấu tích phân $\big(f(x)-g(x)\big)^2$. | Viết $f(x)^2-g(x)^2$: bình phương của hiệu khác hiệu hai bình phương.
b | Đáp số $1{,}867$. | Thêm $\pi$ theo thói quen, dù thiết diện là hình vuông.
c | Dạng $R^2-r^2$ với bán kính đo từ $y=-1$. | Quay quanh trục $x$, ra $29{,}229$.
c | Cả hai bán kính đúng, viết rõ ngoặc: $f(x)+1$ và $g(x)+1$. | Thiếu ngoặc, ví dụ $f(x)+1^2$.
c | Đủ $\pi$, cận $0$ và $b$, đáp số $42{,}474$. | Dùng nguyên hàm không có cận.
d | Viết phương trình $f'(x)=g'(x)$. | Giải $f(x)=g(x)$, tức là tìm lại giao điểm.
d | $k\approx1{,}303$. | Ghi $1{,}30$: thiếu một chữ số thập phân.
> [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume)
:::

## Part B: không dùng máy tính

<div data-frq-min="60"></div>

:::exercise Mực nước trên kênh: đọc bảng số [9 điểm]
Độ sâu của nước tại một trạm đo trên kênh là $H(t)$ mét, với $H$ là hàm có đạo hàm đến cấp hai và $t$ tính bằng giờ. Một số giá trị của $H(t)$ được cho trong bảng.

| $t$ (giờ) | $0$ | $3$ | $5$ | $9$ | $12$ |
|---|---|---|---|---|---|
| $H(t)$ (mét) | $1{,}2$ | $1{,}8$ | $2{,}6$ | $2{,}2$ | $1{,}8$ |

a) Dùng số liệu trong bảng để ước lượng $H'(4)$. Viết phép tính dẫn tới đáp số và ghi đơn vị.
b) Có nhất thiết tồn tại một thời điểm $c$, với $3<c<12$, sao cho $H'(c)=0$ không? Giải thích.
c) Dùng tổng hình thang với bốn khoảng con trong bảng để ước lượng độ sâu trung bình của nước trên $0\le t\le12$.
d) Với $12\le t\le18$, độ sâu thay đổi với tốc độ $r(t)=-\dfrac{1}{(t-10)^2}$ mét mỗi giờ. Tìm độ sâu của nước lúc $t=18$.

::hint
**Kiến thức:** định lí giá trị trung bình cần hàm liên tục trên đoạn và khả vi trong khoảng. Giá trị trung bình của $H$ trên $[0, 12]$ là $\dfrac{1}{12}\displaystyle\int_0^{12}H(t)\,dt$.

::solution
a) Thời điểm $t=4$ nằm giữa $3$ và $5$, nên
$$H'(4)\approx\frac{H(5)-H(3)}{5-3}=\frac{2{,}6-1{,}8}{2}=0{,}4.$$

Vậy $H'(4)\approx0{,}4$ mét mỗi giờ.

b) Hàm $H$ khả vi nên $H$ liên tục trên $[3, 12]$. Ta có
$$\frac{H(12)-H(3)}{12-3}=\frac{1{,}8-1{,}8}{9}=0.$$

Theo định lí giá trị trung bình, tồn tại $c$ với $3<c<12$ sao cho $H'(c)=0$. Vậy câu trả lời là có.

c) Tổng hình thang của $\displaystyle\int_0^{12}H(t)\,dt$ là
$$3\cdot\frac{1{,}2+1{,}8}{2}+2\cdot\frac{1{,}8+2{,}6}{2}+4\cdot\frac{2{,}6+2{,}2}{2}+3\cdot\frac{2{,}2+1{,}8}{2}=24{,}5.$$

Vậy độ sâu trung bình xấp xỉ $\dfrac{24{,}5}{12}$ mét. Bạn có thể dừng ở đây, không cần rút gọn.

d) Độ sâu lúc $t=18$ là
$$H(12)+\int_{12}^{18}-\frac{1}{(t-10)^2}\,dt=1{,}8+\left[\frac{1}{t-10}\right]_{12}^{18}=1{,}8+\frac18-\frac12=1{,}425.$$

Vậy lúc $t=18$ nước sâu $1{,}425$ mét.

**Đáp số.** a) $0{,}4$ mét mỗi giờ; b) có; c) $\dfrac{24{,}5}{12}$ mét; d) $1{,}425$ mét.
:::

:::rubric
a | Tỉ số $\dfrac{2{,}6-1{,}8}{5-3}$, có cả hiệu ở tử và hiệu ở mẫu. | Chỉ ghi $0{,}4$, không thấy phép tính từ bảng.
a | Đơn vị mét mỗi giờ. | Ghi "mét".
b | Tính được $\dfrac{H(12)-H(3)}{12-3}=0$. | Nhìn bảng rồi nói "nước dâng lên rồi hạ xuống".
b | Nói rõ: $H$ khả vi *nên* liên tục trên $[3, 12]$. | Viết "$H$ liên tục" mà không nói vì sao. Đây là điểm rất hay bị bỏ qua.
b | Kết luận "có", dựa vào định lí giá trị trung bình (hoặc định lí Rolle). | Dùng nhầm định lí giá trị trung gian cho $H$.
c | Dạng tổng hình thang với đúng bốn độ rộng $3$, $2$, $4$, $3$. | Dùng công thức $\dfrac{h}{2}$ chung cho các khoảng không đều.
c | Kết quả $\dfrac{24{,}5}{12}$, đã chia cho $12$. | Dừng ở $24{,}5$, tức là tích phân chứ chưa phải trung bình.
d | Viết $1{,}8+\displaystyle\int_{12}^{18}r(t)\,dt$. | Quên độ sâu ban đầu $1{,}8$.
d | Nguyên hàm đúng và đáp số $1{,}425$. | Sai dấu của nguyên hàm $\dfrac{1}{t-10}$.
> [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications)
:::

:::graph Đồ thị của $f$ dùng cho câu 4
alt: Đồ thị f trên đoạn từ -4 đến 8 gồm một nửa đường tròn phía trên trục hoành từ -4 đến 0 và các đoạn thẳng nối (0, 0), (2, -4), (4, 0), (6, 2), (8, 2)
x: -5..9
y: -5..3
plot: sqrt(4 - (x+2)^2) ; -4..0
segment: (0, 0) (2, -4)
segment: (2, -4) (4, 0)
segment: (4, 0) (6, 2)
segment: (6, 2) (8, 2)
point: (2, -4) "(2, -4)" right
point: (6, 2) "(6, 2)" above
point: (8, 2) "(8, 2)" above
:::

:::exercise Hàm tích luỹ đọc từ đồ thị [9 điểm]
Đồ thị của hàm số liên tục $f$ trên đoạn $[-4, 8]$ gồm một nửa đường tròn và bốn đoạn thẳng, như hình trên. Cho $g(x)=\displaystyle\int_0^xf(t)\,dt$.

a) Tìm $g(6)$ và $g(-4)$.
b) Tìm hoành độ mọi điểm uốn của đồ thị $g$ trên khoảng $-4<x<8$. Giải thích.
c) Trên khoảng mở nào đồ thị $g$ vừa đi xuống vừa lõm lên (concave up)? Giải thích.
d) Tìm giá trị nhỏ nhất của $g$ trên $[-4, 8]$. Giải thích.

::hint
**Kiến thức:** $g'(x)=f(x)$. Vì vậy $g$ đi lên hay xuống theo *dấu* của $f$, còn bề lõm của $g$ theo *chiều lên xuống* của $f$.

::solution
Theo định lí cơ bản, $g'(x)=f(x)$.

a) Từ $0$ đến $4$, đồ thị $f$ tạo với trục hoành một tam giác nằm dưới trục, đáy $4$ và chiều cao $4$. Từ $4$ đến $6$ là tam giác nằm trên trục, đáy $2$ và chiều cao $2$. Do đó
$$g(6)=-\frac{4\cdot4}{2}+\frac{2\cdot2}{2}=-8+2=-6.$$

Nửa đường tròn có bán kính $2$ nên diện tích bằng $2\pi$. Do đó
$$g(-4)=\int_0^{-4}f(t)\,dt=-\int_{-4}^0f(t)\,dt=-2\pi.$$

b) Đồ thị $g$ có điểm uốn tại $x=-2$ và $x=2$.

Lí do: $f=g'$ chuyển từ tăng sang giảm tại $x=-2$, và chuyển từ giảm sang tăng tại $x=2$.

c) Đồ thị $g$ đi xuống khi $f(x)<0$, và lõm lên khi $f$ tăng. Cả hai điều này cùng xảy ra trên khoảng $(2, 4)$.

Vậy khoảng cần tìm là $(2, 4)$.

d) Ta có $g'(x)=f(x)=0$ trong khoảng $(-4, 8)$ khi $x=0$ và $x=4$. Hàm $g$ liên tục trên đoạn $[-4, 8]$ nên ta so sánh:

| $x$ | $-4$ | $0$ | $4$ | $8$ |
|---|---|---|---|---|
| $g(x)$ | $-2\pi$ | $0$ | $-8$ | $-2$ |

Vì $-2\pi>-8$ nên giá trị nhỏ nhất của $g$ trên $[-4, 8]$ là $-8$, đạt tại $x=4$.

**Đáp số.** a) $g(6)=-6$, $g(-4)=-2\pi$; b) $x=-2$ và $x=2$; c) $(2, 4)$; d) $-8$.
:::

:::rubric
a | $g(6)=-6$. | Cộng diện tích mà quên dấu trừ của phần nằm dưới trục.
a | $g(-4)=-2\pi$. | Ghi $2\pi$: quên đổi dấu khi tích phân đi ngược từ $0$ về $-4$.
b | Đủ và đúng hai giá trị $x=-2$, $x=2$. | Thêm $x=6$: ở đó $f$ đang tăng rồi đứng yên, chưa đổi sang giảm.
b | Lí do nói về $f$ (hoặc $g'$): đổi từ tăng sang giảm, hoặc từ giảm sang tăng. | Viết "đồ thị đổi chiều" mà không nói đồ thị của hàm nào.
c | Khoảng $(2, 4)$. | Trả lời $(0, 4)$: mới xét điều kiện $g$ đi xuống.
c | Lí do đủ hai vế: $f<0$ và $f$ tăng. | Chỉ nêu một trong hai điều kiện.
d | Xét $g'(x)=f(x)=0$, tìm được $x=0$ và $x=4$. | Tìm chỗ $f$ nhỏ nhất ($x=2$) thay vì chỗ $g$ nhỏ nhất.
d | So sánh cả bốn ứng viên $-4$, $0$, $4$, $8$. | Chỉ nói "$f$ đổi dấu từ âm sang dương tại $x=4$": mới là cực tiểu địa phương.
d | Giá trị nhỏ nhất là $-8$. | Trả lời $x=4$ khi đề hỏi *giá trị* của $g$.
> [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc)
:::

:::exercise Hai hạt chuyển động trên một trục [9 điểm]
Hai hạt $P$ và $Q$ chuyển động trên trục $x$ với $0\le t\le5$. Vận tốc của hạt $P$ là $v_P(t)=t^2-5t+4$. Vận tốc của hạt $Q$ là $v_Q(t)=\dfrac{2t-6}{\left(t^2-6t+10\right)^2}$. Lúc $t=0$, hạt $Q$ ở vị trí $x=2$.

a) Tìm mọi khoảng thời gian mà hạt $P$ đi sang trái. Giải thích.
b) Lúc $t=2$, tốc độ của hạt $P$ đang tăng hay đang giảm? Giải thích.
c) Tìm mọi khoảng thời gian trong $0<t<5$ mà hai hạt chuyển động ngược chiều nhau. Trình bày cách tìm.
d) Tìm vị trí của hạt $Q$ lúc $t=3$.

::hint
**Kiến thức:** hai hạt ngược chiều khi $v_P$ và $v_Q$ trái dấu. Mẫu của $v_Q$ là $\left((t-3)^2+1\right)^2$, luôn dương.

::solution
a) Ta có $v_P(t)=(t-1)(t-4)$. Trên $0\le t\le5$, $v_P(t)<0$ khi $1<t<4$.

Vậy hạt $P$ đi sang trái khi $1<t<4$, vì ở đó $v_P(t)<0$.

b) Gia tốc của $P$ là $a_P(t)=2t-5$. Do đó $v_P(2)=-2<0$ và $a_P(2)=-1<0$.

Vì vận tốc và gia tốc cùng dấu nên tốc độ của hạt $P$ đang tăng lúc $t=2$.

c) Mẫu của $v_Q(t)$ luôn dương, nên $v_Q(t)$ cùng dấu với $2t-6$. Ta lập bảng dấu trên toàn khoảng $0<t<5$:

| Khoảng | $(0, 1)$ | $(1, 3)$ | $(3, 4)$ | $(4, 5)$ |
|---|---|---|---|---|
| $v_P(t)$ | dương | âm | âm | dương |
| $v_Q(t)$ | âm | âm | dương | dương |

Hai hạt chuyển động ngược chiều khi hai vận tốc trái dấu. Vậy đó là các khoảng $0<t<1$ và $3<t<4$.

d) Đặt $u=t^2-6t+10$ thì $du=(2t-6)\,dt$. Khi $t=0$ thì $u=10$; khi $t=3$ thì $u=1$. Do đó
$$x_Q(3)=2+\int_0^3\frac{2t-6}{\left(t^2-6t+10\right)^2}\,dt=2+\int_{10}^1\frac{du}{u^2}=2+\left[-\frac1u\right]_{10}^1=2-1+\frac1{10}=\frac{11}{10}.$$

Vậy lúc $t=3$ hạt $Q$ ở vị trí $x=\dfrac{11}{10}$.

**Đáp số.** a) $1<t<4$; b) đang tăng; c) $0<t<1$ và $3<t<4$; d) $\dfrac{11}{10}$.
:::

:::rubric
a | Khoảng $1<t<4$. | Chỉ ghi hai nghiệm $t=1$, $t=4$ mà không nêu khoảng.
a | Lí do: $v_P(t)<0$ trên khoảng đó. | Viết "vì vận tốc âm" nhưng không nói của hạt nào.
b | Tính $a_P(2)=-1$. | Tính $a_P(t)=2t-5$ rồi dừng, không thay $t=2$.
b | "Đang tăng", vì $v_P(2)$ và $a_P(2)$ cùng dấu. | Nói "đang giảm vì gia tốc âm". Tốc độ là độ lớn của vận tốc.
c | Phân tích dấu của *cả hai* vận tốc trên *toàn khoảng* $0<t<5$. | Thử vài giá trị nguyên như $t=0$, $2$, $5$ rồi kết luận. Đây là một trong những điểm khó lấy nhất.
c | Hai khoảng $0<t<1$ và $3<t<4$. | Bỏ sót khoảng $(0, 1)$.
d | Nguyên hàm đúng: $-\dfrac{1}{t^2-6t+10}$. | Đổi biến nhưng giữ nguyên cận của $t$.
d | Cộng vị trí ban đầu $2$. | Đáp số $-\dfrac{9}{10}$: mới là độ dời.
d | Đáp số $\dfrac{11}{10}$. | Sai dấu khi thay cận $u=10$.
> [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications)
:::

:::exercise Phương trình vi phân: tiếp tuyến, bề lõm, tách biến [9 điểm]
Cho phương trình vi phân $\dfrac{dy}{dx}=\dfrac12x(4-y)$. Gọi $y=f(x)$ là nghiệm riêng thoả mãn $f(2)=3$. Biết $f(x)<4$ với mọi $x$.

a) Viết phương trình tiếp tuyến của đồ thị $f$ tại $x=2$. Dùng tiếp tuyến đó để xấp xỉ $f(2{,}1)$.
b) Tính $\dfrac{d^2y}{dx^2}$ theo $x$ và $y$. Giá trị xấp xỉ ở ý a) lớn hơn hay nhỏ hơn $f(2{,}1)$? Giải thích.
c) Tìm nghiệm riêng $y=f(x)$ của phương trình đã cho với $f(2)=3$.

::hint
**Kiến thức:** khi lấy đạo hàm $\dfrac12x(4-y)$ theo $x$, nhớ rằng $y$ cũng là hàm của $x$. Tiếp tuyến nằm trên đồ thị ở nơi đồ thị lõm xuống.

::solution
a) Tại $(2, 3)$, hệ số góc là $\dfrac12\cdot2\cdot(4-3)=1$. Phương trình tiếp tuyến là
$$y=3+1\cdot(x-2).$$

Vậy $f(2{,}1)\approx3+0{,}1=3{,}1$.

b) Áp dụng quy tắc tích và coi $y$ là hàm của $x$, ta có
$$\frac{d^2y}{dx^2}=\frac12(4-y)+\frac12x\left(-\frac{dy}{dx}\right)=\frac12(4-y)-\frac14x^2(4-y)=\frac12(4-y)\left(1-\frac{x^2}{2}\right).$$

Với $2\le x\le2{,}1$, ta có $4-y>0$ và $1-\dfrac{x^2}{2}<0$. Suy ra $\dfrac{d^2y}{dx^2}<0$ nên đồ thị $f$ lõm xuống trên đoạn này.

Vậy tiếp tuyến nằm phía trên đồ thị, và $3{,}1$ lớn hơn $f(2{,}1)$.

c) Tách biến:
$$\frac{dy}{4-y}=\frac12x\,dx.$$

Lấy nguyên hàm hai vế, ta được
$$-\ln|4-y|=\frac{x^2}{4}+C.$$

Thay $x=2$, $y=3$: $-\ln1=1+C$, suy ra $C=-1$.

Vì $y<4$ nên $|4-y|=4-y$. Do đó $\ln(4-y)=1-\dfrac{x^2}{4}$, hay $4-y=e^{1-x^2/4}$.

Vậy nghiệm riêng cần tìm là $y=4-e^{1-x^2/4}$.

**Đáp số.** a) $y=3+(x-2)$, $f(2{,}1)\approx3{,}1$; b) $\dfrac12(4-y)\left(1-\dfrac{x^2}{2}\right)$, lớn hơn; c) $y=4-e^{1-x^2/4}$.
:::

:::rubric
a | Phương trình tiếp tuyến với hệ số góc $1$ qua $(2, 3)$. | Dùng $x=2{,}1$ để tính hệ số góc.
a | $f(2{,}1)\approx3{,}1$. | Viết $f(2{,}1)=3{,}1$ với dấu bằng.
b | Dùng quy tắc tích, có số hạng chứa $\dfrac{dy}{dx}$. | Coi $y$ là hằng số, chỉ được $\dfrac12(4-y)$.
b | Biểu thức đúng theo $x$ và $y$, đã thay $\dfrac{dy}{dx}$. | Để nguyên $\dfrac{dy}{dx}$ trong đáp số, hoặc rơi dấu trừ.
b | "Lớn hơn", vì đồ thị $f$ lõm xuống trên $[2, 2{,}1]$. | Chỉ xét dấu tại $x=2$ rồi nói "vì lõm xuống", không nói của đồ thị nào và ở đâu.
c | Tách biến đúng: $\dfrac{dy}{4-y}=\dfrac12x\,dx$. | Không tách được thì các điểm còn lại của ý c) cũng không được tính.
c | Hai nguyên hàm đúng, có dấu trừ trước $\ln|4-y|$. | Viết $\ln|4-y|$, quên hệ số $-1$.
c | Có $+C$ và dùng $f(2)=3$ để tìm $C=-1$. | Thêm $C$ sau khi đã giải ra $y$.
c | $y=4-e^{1-x^2/4}$. | Bỏ dấu giá trị tuyệt đối mà ra $y=4+e^{\dots}$, trái với $y<4$.
> [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations)
:::

## Cộng điểm và đọc kết quả

<div class="frq-total"></div>

Tổng điểm tối đa là 54. College Board không công bố điểm chuẩn quy đổi, nên bạn đừng quá bận tâm con số này ứng với điểm AP nào. Điều có ích hơn là nhìn xem điểm rơi ở đâu.

- **Rơi ở điểm thiết lập** (tích phân, phương trình, tỉ số): bạn cần ôn lại kiến thức của đúng bài đó.
- **Rơi ở điểm giải thích:** kiến thức đã có, chỉ thiếu cách viết. Bài [Phòng luyện lập luận](lesson:apcalc-justification-lab) dành riêng cho chỗ này.
- **Rơi ở đáp số thập phân:** xem lại cách giữ đủ chữ số trong bài [Desmos trong Bluebook](lesson:apcalc-desmos-bluebook).

Ba ngày sau, bạn thử làm lại hai câu thấp điểm nhất mà không mở lời giải. Lần làm lại ấy thường dạy ta nhiều hơn cả lần đầu. Khi muốn thi thử trọn 3 giờ 10 phút, bạn làm [phần trắc nghiệm AB](lesson:apcalc-practice-exam-ab) trước rồi tới đề này.
