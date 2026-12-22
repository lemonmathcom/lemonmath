---
title: Khu vườn rộng nhất với 40 m hàng rào
slug: khu-vuon-rong-nhat
description: Cùng một chiều dài hàng rào, mảnh vườn hình chữ nhật nào rộng nhất? Thử vài kích thước, đoán quy luật, rồi dùng hằng đẳng thức để chứng minh.
grade: 8
lesson: squares-identities
order: 1
minutes: 15
---

Giả sử nhà bạn có đúng $40$ m lưới để rào một mảnh vườn hình chữ nhật trồng rau. Lưới thì không thêm được nữa, nhưng hình dạng mảnh vườn thì bạn được tự chọn. Câu hỏi nghe rất đời thường này lại dẫn tới một ý tưởng đẹp của Toán học: tìm giá trị lớn nhất.

## Câu hỏi lớn

:::guess
Mọi mảnh vườn hình chữ nhật có cùng $40$ m hàng rào thì có rộng bằng nhau không?
::reveal
Không. Mảnh $19$ m $\times$ $1$ m chỉ rộng $19$ m², còn mảnh $10$ m $\times$ $10$ m rộng tới $100$ m². Cùng một chu vi mà diện tích có thể chênh nhau hơn năm lần.
:::

## Cùng thử vài kích thước

Chu vi là $40$ m nên chiều dài cộng chiều rộng luôn bằng $20$ m. Bạn thử tự điền cột diện tích trước khi nhìn bảng nhé.

| Chiều dài | Chiều rộng | Diện tích |
| --- | --- | --- |
| $19$ m | $1$ m | $19$ m² |
| $16$ m | $4$ m | $64$ m² |
| $12$ m | $8$ m | $96$ m² |
| $11$ m | $9$ m | $99$ m² |
| $10$ m | $10$ m | $100$ m² |

Khi hai cạnh càng gần nhau, diện tích càng lớn. Bạn có đoán được kích thước nào cho diện tích lớn nhất không?

## Điều bạn vừa tìm ra

:::theorem Hình chữ nhật có cùng chu vi
Trong các hình chữ nhật có cùng chu vi, hình vuông có diện tích lớn nhất.
:::

## Vì sao lại đúng?

Gọi chiều dài là $x$ (m), với $0<x<20$. Khi đó chiều rộng là $20-x$ (m) và diện tích là
$$S=x(20-x)=20x-x^2.$$

Bây giờ hằng đẳng thức bình phương của một hiệu giúp ta nhìn thấy điều đang ẩn bên trong. Vì $(x-10)^2=x^2-20x+100$, ta viết được
$$S=100-(x-10)^2.$$

Bình phương $(x-10)^2$ không bao giờ âm, nên $S$ không bao giờ vượt quá $100$. Dấu bằng xảy ra khi $x-10=0$, tức là $x=10$: mảnh vườn là hình vuông cạnh $10$ m. Câu "càng gần nhau càng rộng" giờ đã có lí do: $x$ càng gần $10$ thì phần bị trừ $(x-10)^2$ càng nhỏ.

## Thử thách thêm

:::exercise
Nếu mảnh vườn nằm sát một bức tường dài, bạn chỉ cần rào ba cạnh bằng $40$ m lưới. Chọn kích thước thế nào để vườn rộng nhất?

::hint
**Gợi ý:** gọi hai cạnh vuông góc với tường là $x$ (m). Cạnh song song với tường dài $40-2x$ (m). Biến đổi diện tích giống như phần vừa chứng minh.

::solution
Diện tích là $S=x(40-2x)=2x(20-x)$ với $0<x<20$.

Theo phần trên, $x(20-x)=100-(x-10)^2\le100$, nên $S\le200$.

Dấu bằng xảy ra khi $x=10$. Khi đó hai cạnh vuông góc với tường dài $10$ m, cạnh song song với tường dài $20$ m, và diện tích lớn nhất là $200$ m².
:::

:::exercise
Vẫn với $40$ m lưới, nếu được rào thành hình tròn thì mảnh vườn rộng bao nhiêu? So với hình vuông, hình nào rộng hơn? (Lấy $\pi\approx3{,}14$.)

::hint
**Gợi ý:** từ chu vi $2\pi r=40$ tìm bán kính $r$, rồi tính diện tích $\pi r^2$.

::solution
Chu vi hình tròn là $2\pi r=40$, nên $r=\dfrac{40}{2\pi}\approx6{,}37$ (m).

Diện tích là $\pi r^2=\dfrac{1\,600}{4\pi}\approx127{,}4$ (m²), lớn hơn $100$ m² của hình vuông.

Trong mọi hình có cùng chu vi, hình tròn là hình rộng nhất. Điều này được chứng minh ở bậc học cao hơn, nhưng con số vừa tính đã cho bạn thấy trước.
:::

## Nhìn lại

Bạn thử viết vào vở một câu bắt đầu bằng "Muốn rào được nhiều đất nhất, mình nên…", rồi ghi kèm lí do bằng hằng đẳng thức. Lần tới gặp bài tìm giá trị lớn nhất, hãy nhớ rằng một bình phương không bao giờ âm là chiếc chìa khoá rất hay dùng.

**Dùng trên lớp:** phát cho mỗi nhóm một sợi dây dài $40$ cm, cho các nhóm tạo hình chữ nhật trên giấy kẻ ô và đếm diện tích.

**Cùng con 10 phút:** cùng con thắt một vòng dây, căng thành các hình chữ nhật khác nhau và đoán hình nào "chứa" được nhiều đồ nhất.

Bài học liên quan: [Hiệu hai bình phương. Bình phương của một tổng hay một hiệu](lesson:squares-identities).
