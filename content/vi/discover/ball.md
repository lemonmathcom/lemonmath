---
title: Quả bóng bay theo đường gì?
slug: qua-bong-bay-theo-duong-gi
description: Ghi lại độ cao của quả bóng sau những khoảng thời gian bằng nhau, bạn phát hiện một dấu hiệu chỉ hàm số bậc hai mới có. Đường bay của bóng là một parabol.
grade: 10
lesson: quadratic-function
order: 1
minutes: 15
---

Mỗi khi bạn tung một quả bóng lên cao, nó vẽ ra một đường cong rất quen mắt. Đường cong ấy có phải là "cong đại khái" không, hay nó tuân theo một quy luật chính xác? Một bảng số nhỏ sẽ cho bạn câu trả lời.

## Câu hỏi lớn

:::guess
Bạn tung bóng thẳng đứng lên cao. Thời gian bóng đi lên có bằng thời gian bóng rơi xuống lại độ cao ban đầu không?
::reveal
Bằng nhau, nếu bỏ qua sức cản của không khí. Đồ thị độ cao theo thời gian đối xứng qua lúc bóng lên cao nhất, giống hệt một parabol.
:::

## Cùng thử với một bảng số

Một quả bóng được tung lên từ độ cao $1$ m. Bỏ qua sức cản không khí và lấy gia tốc rơi tự do khoảng $10$ m/s², độ cao của bóng sau $t$ giây là
$$h(t)=1+10t-5t^2 \ \text{(m)}.$$

Bạn ghi độ cao sau mỗi nửa giây, rồi tính hiệu giữa hai số liên tiếp.

| $t$ (s) | $0$ | $0{,}5$ | $1$ | $1{,}5$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $h$ (m) | $1$ | $4{,}75$ | $6$ | $4{,}75$ | $1$ |
| Hiệu lần 1 | | $3{,}75$ | $1{,}25$ | $-1{,}25$ | $-3{,}75$ |
| Hiệu lần 2 | | | $-2{,}5$ | $-2{,}5$ | $-2{,}5$ |

Hiệu lần 1 giảm đều, còn hiệu lần 2 thì không đổi. Bảng số cũng đối xứng quanh $t=1$: bóng lên cao nhất $6$ m sau đúng $1$ giây.

## Điều bạn vừa tìm ra

:::theorem Dấu hiệu của hàm số bậc hai
Với các giá trị $x$ cách đều nhau, hàm số bậc hai $y=ax^2+bx+c$ ($a\ne0$) có hiệu lần hai không đổi. Đồ thị của nó là một parabol, đối xứng qua đường thẳng $x=-\dfrac{b}{2a}$.
:::

## Vì sao lại đúng?

Với bước nhảy $d$, hiệu lần 1 là
$$y(x+d)-y(x)=2adx+ad^2+bd.$$
Đây là một hàm số bậc nhất của $x$, nên nó thay đổi đều. Hiệu của hiệu ấy là $2ad^2$, một hằng số. Với quả bóng, $a=-5$, $d=0{,}5$, nên hiệu lần hai là $2\cdot(-5)\cdot0{,}25=-2{,}5$, đúng như bảng.

## Thử thách thêm

:::exercise
Bóng chạm đất lúc nào? Tìm $t>0$ để $h(t)=0$, làm tròn đến hàng phần trăm.

::hint
**Gợi ý:** giải phương trình $5t^2-10t-1=0$ và chỉ giữ nghiệm dương.

::solution
$5t^2-10t-1=0$ có $\Delta'=25+5=30$, nên $t=\dfrac{5\pm\sqrt{30}}{5}$.

Nghiệm dương là $t=\dfrac{5+\sqrt{30}}{5}=1+\dfrac{\sqrt{30}}{5}\approx2{,}10$ (s).
:::

:::exercise
Tung mạnh hơn, độ cao là $h(t)=1+15t-5t^2$. Bóng lên cao nhất bao nhiêu mét, sau bao nhiêu giây?

::hint
**Gợi ý:** đỉnh của parabol ở $t=-\dfrac{b}{2a}$.

::solution
$t=-\dfrac{15}{2\cdot(-5)}=1{,}5$ (s).

$h(1{,}5)=1+22{,}5-11{,}25=12{,}25$ (m).
:::

## Nhìn lại

Bạn viết vào vở một câu: "Muốn biết một bảng số có đến từ hàm số bậc hai hay không, mình…". Dấu hiệu "hiệu lần hai không đổi" sẽ còn gặp lại khi bạn học dãy số ở lớp 11.

**Dùng trên lớp:** quay video một học sinh tung bóng, dừng hình sau mỗi khoảng thời gian bằng nhau, đo độ cao trên màn chiếu và lập bảng hiệu.

**Cùng con 10 phút:** cùng con xem một đường bóng rổ hay vòi nước phun, hỏi con đường cong đó có đối xứng không.

Bài học liên quan: [Hàm số bậc hai](lesson:quadratic-function).
