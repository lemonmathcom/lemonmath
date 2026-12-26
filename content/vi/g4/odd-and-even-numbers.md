---
title: Số chẵn, số lẻ
description: Em học cách nhận biết số chẵn, số lẻ qua chữ số tận cùng và phép chia cho 2, rồi viết các số chẵn, số lẻ liên tiếp.
minutes: 15
---

:::goals
- Nhận biết số chẵn, số lẻ bằng chữ số tận cùng hoặc bằng phép chia cho $2$.
- Viết được các số chẵn, số lẻ liên tiếp.
- Giải bài toán đơn giản về số chẵn, số lẻ.
:::

Giờ xếp hàng, lớp $4$A có $18$ bạn đứng thành các cặp và không ai bị lẻ. Lớp $4$B có $19$ bạn thì thừa một bạn đứng một mình. Số bạn của lớp nào xếp vừa đủ cặp?

Từ $18$ bạn lên $19$ bạn, chỉ thêm một bạn mà cách xếp hàng đã khác. Làm sao biết một lớp có thể xếp vừa đủ cặp mà không cần gọi các bạn ra xếp thử?

## Cùng khám phá

Mỗi cặp có $2$ bạn. Em thử chia số bạn của từng lớp cho $2$ rồi so sánh hai số dư nhé.

- $18:2=9$, dư $0$. Có $9$ cặp, không thừa ai.
- $19:2=9$, dư $1$. Có $9$ cặp và thừa $1$ bạn.
Hai lớp xếp được số cặp như nhau. Em thấy hai số dư khác nhau thế nào?

Số $18$ chia hết cho $2$, ta gọi là **số chẵn**. Số $19$ chia cho $2$ dư $1$, ta gọi là **số lẻ**. Nói cách khác, số chẵn xếp đủ cặp, còn số lẻ luôn thừa một.

![Mười tám chấm xếp thành 9 cặp. Mười chín chấm xếp thành 9 cặp và còn một chấm lẻ.](/assets/img/lesson-figures/odd-even-pairs.svg)

Bây giờ em nhìn các chữ số tận cùng. Các số chẵn nhỏ: $0$, $2$, $4$, $6$, $8$, $10$, $12$, $14$. Các số lẻ nhỏ: $1$, $3$, $5$, $7$, $9$, $11$, $13$. Em có thấy quy luật không? Chữ số hàng đơn vị của số chẵn luôn là $0$, $2$, $4$, $6$ hoặc $8$; của số lẻ luôn là $1$, $3$, $5$, $7$ hoặc $9$.

:::theorem Số chẵn và số lẻ
- **Số chẵn** là số chia hết cho $2$. Chữ số tận cùng là $0$, $2$, $4$, $6$ hoặc $8$.
- **Số lẻ** là số chia cho $2$ dư $1$. Chữ số tận cùng là $1$, $3$, $5$, $7$ hoặc $9$.
- Hai số chẵn liên tiếp hơn kém nhau $2$ đơn vị. Hai số lẻ liên tiếp cũng hơn kém nhau $2$ đơn vị.
:::

Vì sao chỉ cần nhìn chữ số tận cùng? Cứ đủ một chục là ta ghép được trọn các cặp vì một chục chia hết cho $2$. Em chỉ cần xem số bạn ở hàng đơn vị có ghép vừa đủ cặp không.

## Ví dụ

Em thử che các chữ số khác, chỉ để lộ hàng đơn vị. Em có nhận ra số nào chẵn, số nào lẻ không?

:::example Nhận biết
Trong các số $3\,406$; $5\,719$; $80\,000$; $99\,997$, số nào là số chẵn, số nào là số lẻ?

**Lời giải.** Ta nhìn chữ số tận cùng của mỗi số:

- $3\,406$ tận cùng $6$: số chẵn.
- $5\,719$ tận cùng $9$: số lẻ.
- $80\,000$ tận cùng $0$: số chẵn.
- $99\,997$ tận cùng $7$: số lẻ.

Vậy số chẵn là $3\,406$ và $80\,000$; số lẻ là $5\,719$ và $99\,997$.
:::

Bây giờ ta viết số theo điều kiện cho trước. Em sẽ thấy chữ số tận cùng giúp ta rất nhiều.

:::example Số chẵn lớn nhất, số lẻ nhỏ nhất
Tìm số chẵn lớn nhất có ba chữ số và số lẻ nhỏ nhất có bốn chữ số.

**Lời giải.** Số lớn nhất có ba chữ số là $999$, nhưng $999$ là số lẻ. Số chẵn liền trước nó là $998$.

Số nhỏ nhất có bốn chữ số là $1\,000$, nhưng $1\,000$ là số chẵn. Số lẻ liền sau nó là $1\,001$.

Vậy số chẵn lớn nhất có ba chữ số là $998$, số lẻ nhỏ nhất có bốn chữ số là $1\,001$.
:::

Số chẵn, số lẻ còn cho ta viết được cả một dãy số liên tiếp.

:::example Các số liên tiếp
Viết ba số chẵn liên tiếp bắt đầu từ $48$.

**Lời giải.** Hai số chẵn liên tiếp hơn kém nhau $2$ đơn vị, nên ta cộng thêm $2$ mỗi lần:
$$48,\quad 48+2=50,\quad 50+2=52.$$

Vậy ba số chẵn liên tiếp là $48$, $50$, $52$.
:::

Nếu phải lập số chẵn từ những chữ số cho sẵn, em có thể chọn chữ số nào cho hàng đơn vị?

:::example Lập số chẵn
Từ ba chữ số $1$, $2$, $5$ (mỗi chữ số dùng một lần), lập tất cả các số chẵn có ba chữ số.

**Lời giải.** Số chẵn phải tận cùng bằng chữ số chẵn. Trong ba chữ số chỉ có $2$ là chữ số chẵn, nên hàng đơn vị là $2$. Hai chữ số $1$ và $5$ xếp vào hàng trăm và hàng chục theo hai cách: $152$ và $512$.

Vậy có hai số chẵn là $152$ và $512$.
:::

Khi đi trên phố, em có để ý những số nhà ở cùng một bên đường không?

:::example Số nhà
Các nhà bên phải đường Hoa Lan được đánh số chẵn liên tiếp: $2$, $4$, $6$, … Nhà thứ $10$ có số mấy?

**Lời giải.** Ta liệt kê các số chẵn liên tiếp và đếm đến số thứ $10$:
$$2,\ 4,\ 6,\ 8,\ 10,\ 12,\ 14,\ 16,\ 18,\ 20.$$

Số thứ $10$ trong dãy là $20$. Vậy nhà thứ $10$ có số $20$.
:::

:::warning Những lỗi em hay gặp
- **Nhìn chữ số ở giữa.** **Dòng sai** "$1\,250$ là số lẻ vì có chữ số $5$". **Vì sao?** Chỉ chữ số tận cùng mới quyết định. **Sửa lại** $1\,250$ tận cùng $0$ nên là số chẵn.
- **Nhìn chữ số đầu tiên.** **Dòng sai** "$8\,371$ là số chẵn vì bắt đầu bằng $8$". **Vì sao?** Chỉ xem chữ số hàng đơn vị. **Sửa lại** $8\,371$ tận cùng $1$ nên là số lẻ.
- **Hai số lẻ liên tiếp hơn kém $1$.** **Dòng sai** sau $7$ là $8$. **Vì sao?** $8$ là số chẵn. **Sửa lại** Sau $7$ là $9$.
Đừng lo nếu em từng nhầm ở đây. Em cứ nhớ chỉ nhìn hàng đơn vị là tránh được các lỗi này.
:::

## Thuật ngữ

:::terms
- số chẵn | even number
- số lẻ | odd number
- chia hết | divisible (with no remainder)
- số dư | remainder
- chữ số tận cùng | last digit
- hàng đơn vị | ones place
- liên tiếp | consecutive
- cặp | pair
:::

## Tóm tắt

- Số chẵn chia hết cho $2$; chữ số tận cùng là $0$, $2$, $4$, $6$, $8$.
- Số lẻ chia cho $2$ dư $1$; chữ số tận cùng là $1$, $3$, $5$, $7$, $9$.
- Hai số chẵn (hoặc hai số lẻ) liên tiếp hơn kém nhau $2$ đơn vị.
- Để biết một số chẵn hay lẻ, em chỉ cần xem chữ số hàng đơn vị.
Xem lại hai lớp lúc xếp hàng nhé. Lớp nào có số bạn chẵn thì ai cũng có bạn đứng cùng. Lớp nào có số bạn lẻ thì còn một bạn đứng riêng. Nhìn chữ số cuối của mỗi số, em có đoán được ngay lớp nào còn dư một bạn không?

Chỉ cần nhìn chữ số hàng đơn vị là em biết số đó chẵn hay lẻ. Em thử nhìn số nhà mình xem là số chẵn hay số lẻ nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Nếu chỉ được nhìn một chữ số để biết số chẵn hay lẻ, em sẽ nhìn hàng nào?

:::exercise
Trong các số $7\,482$; $6\,135$; $20\,508$; $9\,999$, những số nào là số chẵn?

::hint
**Kiến thức:** số chẵn có chữ số tận cùng là $0$, $2$, $4$, $6$, $8$.

**Gợi ý các bước:**
1. Khoanh chữ số hàng đơn vị của mỗi số.
2. Chọn những số có chữ số tận cùng chẵn.

::solution
Số chẵn là số có chữ số tận cùng là $0$, $2$, $4$, $6$ hoặc $8$. Ta xét chữ số tận cùng của từng số:

- $7\,482$ tận cùng là $2$, nên là số chẵn.
- $6\,135$ tận cùng là $5$, nên là số lẻ.
- $20\,508$ tận cùng là $8$, nên là số chẵn.
- $9\,999$ tận cùng là $9$, nên là số lẻ.

Vậy các số chẵn là $7\,482$ và $20\,508$.

**Đáp số.** $7\,482$ và $20\,508$.
:::

:::exercise
a) Viết ba số chẵn liên tiếp bắt đầu từ $96$.
b) Viết ba số lẻ liên tiếp bắt đầu từ $49$.

::hint
**Kiến thức:** hai số chẵn (hoặc lẻ) liên tiếp hơn kém nhau $2$ đơn vị.

**Gợi ý các bước:**
1. Cộng thêm $2$ vào số đầu để được số thứ hai.
2. Từ số thứ hai, em cũng bước thêm $2$ đơn vị. Số mới có cùng tính chẵn lẻ với số đầu không?

::solution
Hai số chẵn liên tiếp hơn kém nhau $2$ đơn vị, hai số lẻ liên tiếp cũng hơn kém nhau $2$ đơn vị.

a) Bắt đầu từ $96$, ta có $96$; $96+2=98$; $98+2=100$.

b) Bắt đầu từ $49$, ta có $49$; $49+2=51$; $51+2=53$.

Vậy ba số chẵn liên tiếp là $96$, $98$, $100$ và ba số lẻ liên tiếp là $49$, $51$, $53$.

**Đáp số.** a) $96$, $98$, $100$. b) $49$, $51$, $53$.
:::

:::exercise
a) Tìm số chẵn lớn nhất có bốn chữ số khác nhau.
b) Tìm số lẻ bé nhất có ba chữ số khác nhau.

::hint
**Kiến thức:** số chẵn tận cùng chẵn; số lẻ tận cùng lẻ; các chữ số phải khác nhau.

**Gợi ý các bước:**
1. Ý a): xếp các chữ số lớn ở hàng cao, kiểm tra hàng đơn vị.
2. Ý b) Chọn chữ số đầu bé nhất khác $0$. Em cần để lại một chữ số như thế nào cho hàng đơn vị?

::solution
a) Để số có bốn chữ số khác nhau là lớn nhất, ta chọn các chữ số lớn nhất, xếp từ lớn đến bé: $9$, $8$, $7$, $6$. Số $9\,876$ có chữ số tận cùng là $6$ nên là số chẵn.

Vậy số chẵn lớn nhất có bốn chữ số khác nhau là $9\,876$.

b) Để số có ba chữ số khác nhau là bé nhất, hàng trăm phải bé nhất, tức là $1$. Hàng chục bé nhất khác $1$ là $0$. Hàng đơn vị phải là chữ số lẻ, khác $1$ và khác $0$, bé nhất là $3$. Ta được số $103$.

Vậy số lẻ bé nhất có ba chữ số khác nhau là $103$.

**Đáp số.** a) $9\,876$. b) $103$.
:::

:::exercise
Tổng của hai số lẻ là số chẵn hay số lẻ? Em hãy thử với ba cặp số: $3+5$; $7+9$; $11+15$.

::hint
**Kiến thức:** số chẵn có chữ số tận cùng $0$, $2$, $4$, $6$, $8$.

**Gợi ý các bước:**
1. Tính ba tổng.
2. Nhìn chữ số cuối của từng tổng. Các tổng có điểm gì chung?

::solution
Ta tính tổng của từng cặp số:
$$3+5=8;\qquad 7+9=16;\qquad 11+15=26.$$

Cả ba tổng $8$, $16$, $26$ đều có chữ số tận cùng chẵn nên đều là số chẵn.

Vì sao như vậy? Mỗi số lẻ gồm một số chẵn cộng thêm $1$, nên khi cộng hai số lẻ, ta được một số chẵn cộng thêm $1+1=2$. Kết quả vẫn chia hết cho $2$.

Vậy tổng của hai số lẻ là số chẵn.

**Đáp số.** Tổng của hai số lẻ là số chẵn.
:::

:::exercise
Bình nói: "$1\,250$ là số lẻ vì nó có chữ số $5$". Bình sai ở đâu? Hãy sửa lại.

::hint
**Kiến thức:** chỉ chữ số tận cùng (hàng đơn vị) mới quyết định số chẵn hay lẻ.

**Gợi ý các bước:**
1. Chữ số tận cùng của $1\,250$ là gì?
2. Em thử tính $1\,250:2$. Số dư cho em biết điều gì về lời của Bình?

::solution
Một số là số chẵn hay số lẻ phụ thuộc vào chữ số tận cùng, không phụ thuộc vào việc số đó có chứa chữ số $5$ hay không.

Chữ số tận cùng của $1\,250$ là $0$, nên $1\,250$ là số chẵn.

Thử lại bằng phép chia: $1\,250:2=625$, không dư.

Vậy Bình sai ở chỗ dựa vào chữ số $5$ ở hàng chục; câu đúng là: $1\,250$ là số chẵn vì tận cùng là $0$.

**Đáp số.** Bình sai: $1\,250$ là số chẵn vì tận cùng $0$.
:::

:::exercise
Em hãy nhớ lại bài trước (phép chia). Lớp có $34$ bạn xếp hàng đôi. Sau đó có thêm một bạn nữa, thành $35$ bạn.

a) Tính $34:2$ và $35:2$.
b) Trường hợp nào có bạn bị thừa?

::hint
**Kiến thức:** số chẵn chia cho $2$ không dư; số lẻ chia cho $2$ dư $1$.

**Gợi ý các bước:**
1. Đặt tính chia cho $2$.
2. Số dư cho biết bao nhiêu bạn chưa có người đứng cùng?

::solution
a) Ta thực hiện hai phép chia:
$$34:2=17\ \text{(dư }0\text{)};\qquad 35:2=17\ \text{(dư }1\text{)}.$$

b) Xếp hàng đôi nghĩa là cứ $2$ bạn đứng thành một hàng. Với $34$ bạn thì chia hết, không dư bạn nào. Với $35$ bạn thì dư $1$ bạn, bạn đó không có cặp.

Vậy trường hợp có $35$ bạn thì có bạn bị thừa.

**Đáp số.** a) $17$ dư $0$; $17$ dư $1$. b) Trường hợp $35$ bạn.
:::

:::exercise
Một dãy nhà đánh số lẻ liên tiếp: $15$, $17$, $19$, …. Hỏi nhà số $25$ là nhà thứ mấy trong dãy? Vì sao các số của dãy đều là số lẻ?

::hint
**Kiến thức:** hai số lẻ liên tiếp hơn kém $2$ đơn vị.

**Gợi ý các bước:**
1. Liệt kê các số lẻ liên tiếp từ $15$ đến $25$.
2. Tính ngôi nhà đầu tiên là nhà thứ nhất rồi đếm lần lượt đến cuối dãy vừa viết.

::solution
Dãy các số lẻ liên tiếp, mỗi số hơn số liền trước $2$ đơn vị:
$$15,\ 17,\ 19,\ 21,\ 23,\ 25.$$

Số $15$ là số thứ nhất, $17$ là số thứ hai, $19$ là số thứ ba, $21$ là số thứ tư, $23$ là số thứ năm và $25$ là số thứ sáu.

Các số của dãy đều là số lẻ vì mỗi số bằng số liền trước cộng thêm $2$; cộng $2$ vào một số lẻ thì chữ số tận cùng vẫn là chữ số lẻ.

Vậy nhà số $25$ là nhà thứ $6$ trong dãy.

**Đáp số.** Nhà số $25$ là nhà thứ $6$.
:::

:::exercise Thử thách
Có bao nhiêu số chẵn có hai chữ số? Có bao nhiêu số lẻ có hai chữ số?

::hint
**Kiến thức:** trong mỗi chục (ví dụ từ $10$ đến $19$) có $5$ số chẵn và $5$ số lẻ.

**Gợi ý các bước:**
1. Số có hai chữ số đi từ $10$ đến $99$: có bao nhiêu chục?
2. Mỗi nhóm có $5$ số chẵn. Có bao nhiêu số lẻ trong cùng nhóm? Em thử tính cho tất cả các nhóm.

::solution
Các số có hai chữ số là các số từ $10$ đến $99$. Ta chia chúng thành các chục: $10$–$19$, $20$–$29$, ..., $90$–$99$. Có $9$ chục như vậy.

Mỗi chục có $10$ số, gồm $5$ số chẵn (tận cùng $0$, $2$, $4$, $6$, $8$) và $5$ số lẻ (tận cùng $1$, $3$, $5$, $7$, $9$).

Số các số chẵn có hai chữ số là $9\times5=45$ (số).

Số các số lẻ có hai chữ số là $9\times5=45$ (số).

Vậy có $45$ số chẵn có hai chữ số và $45$ số lẻ có hai chữ số.

**Đáp số.** $45$ số chẵn và $45$ số lẻ.
:::

## Kiểm tra mini

:::quiz
::mc NB
Số nào sau đây là số chẵn?
A. $8\,260$.
B. $5\,713$.
C. $9\,075$.
D. $3\,001$.
::key A
$8\,260$ tận cùng $0$. Các số còn lại tận cùng $3$, $5$, $1$ nên là số lẻ.

::mc TH
Số lẻ nhỏ nhất có bốn chữ số là
A. $1\,000$.
B. $1\,001$.
C. $1\,003$.
D. $1\,111$.
::key B
$1\,000$ là số chẵn nên số lẻ liền sau là $1\,001$. Phương án D lớn hơn.

::mc TH
Ba số chẵn liên tiếp là
A. $10$, $11$, $12$.
B. $10$, $13$, $16$.
C. $10$, $12$, $14$.
D. $11$, $13$, $15$.
::key C
Hai số chẵn liên tiếp hơn kém $2$. Phương án A là ba số liên tiếp (cả chẵn lẻ), phương án D là ba số lẻ.

::mc TH
Số $47$ chia cho $2$ dư
A. $0$.
B. $23$.
C. $2$.
D. $1$.
::key D
$47:2=23$ dư $1$ nên $47$ là số lẻ. Phương án B là thương, không phải số dư.

::tf NB NB TH TH
Cho số $6\,508$.
a) $6\,508$ là số chẵn.
b) $6\,508$ chia cho $2$ dư $0$.
c) Số liền sau của $6\,508$ là số lẻ.
d) Số liền trước của $6\,508$ là số chẵn.
::key Đ Đ Đ S
a) Đúng: tận cùng $8$. b) Đúng. c) Đúng: $6\,509$ là số lẻ. d) Sai: $6\,507$ là số lẻ.

::sa TH
Số chẵn lớn nhất có ba chữ số là số nào?
::key 998
$999$ là số lẻ nên số chẵn lớn nhất là $998$.

::sa TH
Có bao nhiêu số lẻ có một chữ số?
::key 5
Các số lẻ có một chữ số: $1$, $3$, $5$, $7$, $9$.

::sa TH
Đội bóng có $15$ bạn, mặc áo số từ $1$ đến $15$. Các bạn mặc áo số chẵn đứng thành một hàng để chụp ảnh. Hỏi hàng đó có bao nhiêu bạn?
::key 7
Các số chẵn từ $1$ đến $15$ là $2$; $4$; $6$; $8$; $10$; $12$; $14$. Hàng đó có $7$ bạn.
:::
