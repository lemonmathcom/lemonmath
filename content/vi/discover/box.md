---
title: Chiếc hộp không nắp có thể tích lớn nhất
slug: chiec-hop-the-tich-lon-nhat
description: Cắt bốn góc vuông của một tấm bìa rồi gấp lên thành hộp. Cắt bao nhiêu thì hộp chứa được nhiều nhất? Thử vài số đo rồi dùng đạo hàm để tìm câu trả lời chính xác.
grade: 12
lesson: derivative-real-problems
order: 1
minutes: 15
---

Bạn có một tấm bìa hình vuông cạnh $30$ cm. Cắt ở bốn góc bốn hình vuông nhỏ bằng nhau, rồi gấp các mép lên, bạn được một chiếc hộp không nắp. Cắt ít thì hộp nông, cắt nhiều thì đáy hộp nhỏ. Đâu là điểm cân bằng tốt nhất?

## Câu hỏi lớn

:::guess
Hình vuông cắt ở mỗi góc có cạnh $x$ cm. Bạn đoán $x$ bằng bao nhiêu thì hộp có thể tích lớn nhất?
::reveal
$x=5$ cm, đúng bằng $\dfrac16$ cạnh tấm bìa. Khi đó hộp chứa được $2\,000$ cm³.
:::

## Cùng thử vài số đo

Đáy hộp là hình vuông cạnh $30-2x$, chiều cao là $x$, nên thể tích là
$$V(x)=x(30-2x)^2,\qquad 0<x<15.$$

| $x$ (cm) | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $V$ (cm³) | $784$ | $1\,352$ | $1\,728$ | $1\,936$ | $2\,000$ | $1\,944$ | $1\,792$ |

Thể tích tăng rồi giảm, lớn nhất trong bảng ở $x=5$. Nhưng bảng chỉ thử các số nguyên. Liệu có một giá trị lẻ nào cho thể tích lớn hơn không?

## Điều bạn vừa tìm ra

Tính đạo hàm:
$$V'(x)=(30-2x)^2-4x(30-2x)=(30-2x)(30-6x).$$

Trên khoảng $(0;15)$, $V'(x)=0$ khi $x=5$. $V'$ dương khi $0<x<5$ và âm khi $5<x<15$, nên $V$ đạt giá trị lớn nhất tại $x=5$: $V(5)=5\cdot20^2=2\,000$ (cm³).

:::theorem Chiếc hộp từ tấm bìa vuông
Từ tấm bìa vuông cạnh $a$, hộp không nắp có thể tích lớn nhất khi cạnh hình vuông cắt ở góc là $x=\dfrac{a}{6}$. Thể tích lớn nhất là $\dfrac{2a^3}{27}$.
:::

## Vì sao luôn là một phần sáu?

Với cạnh $a$, $V(x)=x(a-2x)^2$ và $V'(x)=(a-2x)(a-6x)$. Nghiệm nằm trong khoảng $\left(0;\dfrac a2\right)$ luôn là $x=\dfrac a6$, bất kể tấm bìa lớn hay nhỏ. Khi đó $V=\dfrac a6\cdot\left(\dfrac{2a}{3}\right)^2=\dfrac{2a^3}{27}$. Với $a=30$ ta lại được $2\,000$ cm³.

## Thử thách thêm

:::exercise
Tấm bìa vuông cạnh $60$ cm. Cắt bao nhiêu ở mỗi góc để hộp chứa nhiều nhất, và chứa được bao nhiêu?

::hint
**Gợi ý:** dùng điều vừa tìm ra: $x=\dfrac a6$ và $V=\dfrac{2a^3}{27}$.

::solution
$x=\dfrac{60}{6}=10$ (cm). Thể tích lớn nhất là $10\cdot40^2=16\,000$ (cm³).

Kiểm tra bằng công thức: $\dfrac{2\cdot60^3}{27}=16\,000$.
:::

:::exercise
Tấm bìa hình chữ nhật $16$ cm $\times$ $10$ cm. Cắt bốn hình vuông cạnh $x$ ở bốn góc. Tìm $x$ để hộp có thể tích lớn nhất.

::hint
**Gợi ý:** $V(x)=x(16-2x)(10-2x)$ với $0<x<5$. Khai triển rồi tính $V'(x)$.

::solution
$V(x)=4x^3-52x^2+160x$, nên $V'(x)=12x^2-104x+160=4(3x-20)(x-2)$.

Trên $(0;5)$ chỉ có nghiệm $x=2$; $V'$ đổi dấu từ dương sang âm tại đó.

Vậy $x=2$ cm, thể tích lớn nhất là $2\cdot12\cdot6=144$ (cm³). Lần này không còn là $\dfrac16$ của cạnh nào nữa.
:::

## Nhìn lại

Bạn viết vào vở: "Muốn tìm giá trị lớn nhất của một đại lượng thực tế, mình…". Hãy kể đủ các bước, từ đặt ẩn, tìm điều kiện, tới lập bảng biến thiên.

**Dùng trên lớp:** mỗi nhóm cắt một tấm bìa vuông với một giá trị $x$ khác nhau, gấp thành hộp và đổ gạo hoặc cát vào để so sánh thể tích.

**Cùng con 10 phút:** cùng con gấp hộp từ tờ giấy vuông, thử cắt góc to nhỏ khác nhau và đoán hộp nào chứa được nhiều kẹo nhất.

Bài học liên quan: [Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn](lesson:derivative-real-problems).
