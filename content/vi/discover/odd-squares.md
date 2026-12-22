---
title: Bí mật của tổng các số lẻ
slug: bi-mat-tong-cac-so-le
description: Cộng các số lẻ liên tiếp từ 1, bạn luôn được một số chính phương. Tự tìm ra quy luật bằng những ô vuông nhỏ, rồi hiểu vì sao nó luôn đúng.
grade: 6
lesson: powers-natural-exponents
order: 1
minutes: 15
---

Có những phép cộng nhìn qua thì dài và chán, nhưng ẩn bên trong lại là một quy luật gọn gàng đến bất ngờ. Bài khám phá này bắt đầu từ phép cộng các số lẻ $1, 3, 5, 7, \ldots$ quen thuộc. Bạn chỉ cần một cây bút, vài ô vuông vẽ nháp và một chút tò mò.

## Câu hỏi lớn

:::guess
Cộng $50$ số lẻ đầu tiên: $1+3+5+\ldots+99$. Không cần tính, bạn đoán kết quả khoảng bao nhiêu?
::reveal
Kết quả là $2\,500$, một con số tròn trịa đến lạ. Phần dưới đây giúp bạn tự tìm ra nó mà không phải cộng lần lượt $50$ số.
:::

## Cùng thử với những tổng nhỏ

Trước khi đụng tới con số $99$, mình cùng thử với vài tổng thật ngắn. Bạn tự tính từng dòng rồi mới bấm xem đáp án nhé.

:::warmup
? $1+3=\ ?$
= $4$, tức là $2\times2$.
? $1+3+5=\ ?$
= $9$, tức là $3\times3$.
? $1+3+5+7=\ ?$
= $16$, tức là $4\times4$.
:::

Các kết quả $1, 4, 9, 16$ đều là bình phương của một số tự nhiên. Điều thú vị là số được bình phương lại đúng bằng **số các số hạng** trong tổng.

![Bốn hình vuông chấm lớn dần: 1 chấm, 2 nhân 2 chấm, 3 nhân 3 chấm, 4 nhân 4 chấm. Mỗi lần mở rộng, phần thêm vào là một hình chữ L có 3, 5, rồi 7 chấm.](/assets/img/discover/odd-squares.svg)

Hãy nhìn hình trên. Mỗi lần hình vuông lớn thêm một hàng và một cột, phần được thêm vào có dạng chữ L. Bạn thử đếm số chấm trong từng chữ L xem: $3$, rồi $5$, rồi $7$.

## Điều bạn vừa tìm ra

:::theorem Tổng các số lẻ liên tiếp
Tổng của $n$ số lẻ đầu tiên bằng $n^2$:
$$1+3+5+\ldots+(2n-1)=n^2.$$
:::

Với câu hỏi lớn, $99=2\cdot50-1$ nên tổng có $50$ số hạng. Vậy $1+3+5+\ldots+99=50^2=2\,500$.

## Vì sao điều này luôn đúng?

**Cách 1: nhìn bằng hình.** Từ hình vuông cạnh $k$ muốn có hình vuông cạnh $k+1$, ta thêm một hàng $k$ chấm, một cột $k$ chấm và một chấm ở góc. Phần thêm vào có $k+k+1=2k+1$ chấm, đúng là số lẻ tiếp theo. Vì thế mỗi lần cộng thêm một số lẻ, hình vẫn là một hình vuông.

**Cách 2: ghép cặp.** Ghép số đầu với số cuối: $1+99=100$, $3+97=100$, $5+95=100$, và cứ thế. $50$ số hạng tạo thành $25$ cặp, mỗi cặp bằng $100$. Vậy tổng là $25\times100=2\,500$.

Hai cách đi hai con đường rất khác nhau mà gặp nhau ở cùng một đáp số. Khi điều đó xảy ra, bạn có thể tin chắc hơn vào kết quả của mình.

## Thử thách thêm

:::exercise
Không cộng lần lượt từng số, hãy tính tổng các số lẻ từ $21$ đến $99$.

::hint
**Gợi ý:** lấy tổng từ $1$ đến $99$ rồi bớt đi phần từ $1$ đến $19$.

::solution
Tổng các số lẻ từ $1$ đến $99$ là $50^2=2\,500$.

Từ $1$ đến $19$ có $10$ số lẻ, tổng là $10^2=100$.

Vậy tổng các số lẻ từ $21$ đến $99$ là $2\,500-100=2\,400$.
:::

:::exercise
Tính $2+4+6+\ldots+100$ bằng cách dùng điều bạn vừa tìm ra.

::hint
**Gợi ý:** mỗi số chẵn lớn hơn số lẻ đứng ngay trước nó đúng $1$ đơn vị.

::solution
Ta có $2=1+1$, $4=3+1$, …, $100=99+1$. Có $50$ số chẵn nên tổng bằng tổng $50$ số lẻ đầu tiên cộng thêm $50$:
$$2+4+\ldots+100=2\,500+50=2\,550.$$
:::

## Nhìn lại

Trước khi đóng trang, bạn thử viết vào vở một câu: "Hôm nay mình phát hiện ra rằng…". Nếu viết được thêm một lí do vì sao điều đó đúng, bạn đã thật sự làm chủ khám phá này.

**Dùng trên lớp:** chiếu câu hỏi lớn, cho cả lớp đoán trong 30 giây, rồi chia nhóm xếp hình vuông bằng hạt hoặc ô vở.

**Cùng con 10 phút:** bố mẹ xếp cùng con các hình vuông bằng đồng xu, hỏi con mỗi lần cần thêm bao nhiêu đồng xu.

Bài học liên quan: [Lũy thừa với số mũ tự nhiên](lesson:powers-natural-exponents).
