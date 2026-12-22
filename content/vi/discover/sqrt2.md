---
title: Tìm √2 mà không cần máy tính
slug: tim-can-2-khong-can-may-tinh
description: Tờ giấy A4 giấu con số √2 trong kích thước của nó. Bạn tìm √2 gần đúng bằng cách kẹp dần và bằng cách lấy trung bình, thường được gọi là phương pháp Babylon.
grade: 9
lesson: square-roots-radicals
order: 1
minutes: 15
---

Tờ giấy A4 dài $297$ mm, rộng $210$ mm. Lấy chiều dài chia cho chiều rộng, bạn được khoảng $1{,}414$. Con số ấy chính là $\sqrt2$, và hôm nay bạn sẽ tự tìm ra nó chỉ bằng giấy và bút.

## Câu hỏi lớn

:::guess
Không dùng máy tính, bạn đoán $\sqrt2$ nằm giữa hai số thập phân có một chữ số sau dấu phẩy nào?
::reveal
Giữa $1{,}4$ và $1{,}5$, vì $1{,}4^2=1{,}96$ còn nhỏ hơn $2$, còn $1{,}5^2=2{,}25$ đã lớn hơn $2$.
:::

## Cách 1: kẹp dần

Mỗi bước, bạn thử bình phương vài số để xem $\sqrt2$ nằm ở khoảng nào.

:::warmup
? $1{,}41^2$ và $1{,}42^2$ bằng bao nhiêu?
= $1{,}41^2=1{,}9881$ và $1{,}42^2=2{,}0164$. Vậy $1{,}41<\sqrt2<1{,}42$.
? $1{,}414^2$ và $1{,}415^2$ bằng bao nhiêu?
= $1{,}414^2=1{,}999396$ và $1{,}415^2=2{,}002225$. Vậy $1{,}414<\sqrt2<1{,}415$.
:::

Mỗi lần kẹp, bạn có thêm một chữ số đúng. Cách này chắc chắn nhưng khá chậm.

## Cách 2: lấy trung bình

Nếu $x$ hơi lớn hơn $\sqrt2$ thì $\dfrac{2}{x}$ hơi nhỏ hơn $\sqrt2$, vì tích của chúng luôn bằng $2$. Trung bình cộng của hai số ấy gần $\sqrt2$ hơn cả hai.

Bắt đầu với $x=1{,}5$:
$$\frac{1}{2}\left(1{,}5+\frac{2}{1{,}5}\right)=\frac{17}{12}\approx1{,}41667.$$

Lặp lại với $x=\dfrac{17}{12}$:
$$\frac{1}{2}\left(\frac{17}{12}+\frac{24}{17}\right)=\frac{577}{408}\approx1{,}414216.$$

Chỉ hai bước, bạn đã có $\sqrt2\approx1{,}41421$, đúng đến năm chữ số sau dấu phẩy.

## Điều bạn vừa tìm ra

:::theorem Lấy trung bình để tìm căn bậc hai
Muốn tìm gần đúng $\sqrt a$ với $a>0$, chọn một số $x>0$ rồi thay $x$ bằng
$$\frac{1}{2}\left(x+\frac{a}{x}\right).$$
Lặp lại vài lần, kết quả tiến rất nhanh đến $\sqrt a$.
:::

## Vì sao lại đúng?

Hai số $x$ và $\dfrac{a}{x}$ có tích bằng $a$. Nếu một số lớn hơn $\sqrt a$ thì số kia nhỏ hơn $\sqrt a$, nên $\sqrt a$ luôn bị kẹp giữa chúng. Lấy trung bình cộng là đi vào giữa khoảng kẹp ấy, khoảng kẹp nhờ vậy co lại rất nhanh.

Còn tờ A4 thì sao? Gấp đôi tờ A4 theo chiều dài, bạn được tờ A5 có cùng hình dạng. Muốn vậy, tỉ số chiều dài trên chiều rộng phải là $\sqrt2$.

## Thử thách thêm

:::exercise
Dùng cách lấy trung bình, bắt đầu từ $x=2$, tìm gần đúng $\sqrt3$ sau hai bước.

::hint
**Gợi ý:** bước đầu tính $\dfrac{1}{2}\left(2+\dfrac{3}{2}\right)$.

::solution
Bước 1: $\dfrac{1}{2}\left(2+\dfrac{3}{2}\right)=\dfrac{7}{4}=1{,}75$.

Bước 2: $\dfrac{1}{2}\left(\dfrac{7}{4}+\dfrac{12}{7}\right)=\dfrac{97}{56}\approx1{,}7321$.

Thật vậy, $\sqrt3\approx1{,}7320508$, nên sau hai bước đã đúng đến ba chữ số sau dấu phẩy.
:::

:::exercise
Tờ giấy có chiều dài $a$, chiều rộng $b$. Gấp đôi theo chiều dài, tờ mới có chiều dài $b$, chiều rộng $\dfrac{a}{2}$. Tìm tỉ số $\dfrac{a}{b}$ để hai tờ có cùng hình dạng.

::hint
**Gợi ý:** cùng hình dạng nghĩa là $\dfrac{a}{b}=\dfrac{b}{a/2}$.

::solution
Từ $\dfrac{a}{b}=\dfrac{2b}{a}$ ta có $a^2=2b^2$, nên $\dfrac{a^2}{b^2}=2$.

Vì $a, b>0$ nên $\dfrac{a}{b}=\sqrt2$. Với tờ A4: $\dfrac{297}{210}\approx1{,}4143$.
:::

## Nhìn lại

Bạn viết vào vở hai cách tìm $\sqrt2$ đã gặp hôm nay, và ghi cách nào nhanh hơn. Lần tới khi cần ước lượng một căn bậc hai, bạn đã có sẵn công cụ trong tay.

**Dùng trên lớp:** chia lớp thành hai đội, một đội kẹp dần, một đội lấy trung bình, xem đội nào có $\sqrt2$ đúng đến bốn chữ số trước.

**Cùng con 10 phút:** cùng con đo một tờ A4 và một tờ A5, chia chiều dài cho chiều rộng của từng tờ, rồi so sánh hai kết quả.

Bài học liên quan: [Căn bậc hai và căn thức bậc hai](lesson:square-roots-radicals).
