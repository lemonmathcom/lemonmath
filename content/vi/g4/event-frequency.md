---
title: Số lần xuất hiện của một sự kiện
description: Em học cách ghi kết quả nhiều lần thử, dùng vạch kiểm đếm và đếm số lần xuất hiện của từng sự kiện, rồi kiểm tra tổng bằng số lần thử.
minutes: 15
---

:::goals
- Biết đếm số lần xuất hiện của một sự kiện trong nhiều lần thử.
- Dùng bảng kiểm đếm (vạch kiểm đếm) để ghi và đọc kết quả.
- Kiểm tra: tổng số lần các sự kiện bằng số lần thử.
:::

Nam tung đồng xu $10$ lần. Mỗi lần tung, Nam ghi N nếu được mặt ngửa và S nếu được mặt sấp. Nam ghi được dãy N, S, S, N, N, S, N, N, S, N. Em thử đếm xem mỗi mặt xuất hiện bao nhiêu lần nhé.

Nếu đếm nhẩm, em có thể bỏ sót một chữ hoặc đếm một chữ hai lần. Em đã biết đọc dãy số liệu và biểu đồ cột. Bây giờ, ta thử dùng những vạch nhỏ để ghi lại từng kết quả.

## Cùng khám phá

Mỗi lần Nam tung đồng xu là một **lần thử**. Mặt ngửa xuất hiện là một **sự kiện**. Mặt sấp xuất hiện cũng là một sự kiện. Em dùng **vạch kiểm đếm** để ghi lại kết quả. Cứ mỗi lần một mặt xuất hiện, em thêm một vạch vào hàng của mặt đó. Đủ $5$ vạch thì em gom thành một nhóm cho dễ đếm.

Em hãy dò từng chữ trong dãy N, S, S, N, N, S, N, N, S, N của Nam.

- Lần $1$: N, lần $4$: N, lần $5$: N, lần $7$: N, lần $8$: N, lần $10$: N. Có $6$ lần ngửa.
- Lần $2$, $3$, $6$, $9$ là S. Có $4$ lần sấp.
Ta ghi các kết quả vừa đếm vào bảng kiểm đếm dưới đây.

| Sự kiện | Vạch kiểm đếm | Số lần |
|---|---|---|
| Mặt ngửa | $\mid\mid\mid\mid\mid\ \mid$ | $6$ |
| Mặt sấp | $\mid\mid\mid\mid$ | $4$ |

![Mặt ngửa có một nhóm 5 vạch kiểm đếm và 1 vạch lẻ. Mặt sấp có 4 vạch dọc.](/assets/img/lesson-figures/coin-tally.svg)

Còn một việc nên làm là kiểm tra lại. Cộng hai số lần với nhau, $6+4=10$, đúng bằng số lần tung. Vậy là em không đếm sót, cũng không đếm trùng.

:::definition Số lần xuất hiện của một sự kiện
**Số lần xuất hiện** của một sự kiện là số lần sự kiện đó xảy ra trong tất cả các lần thử. Tổng số lần xuất hiện của mọi sự kiện bằng số lần thử.
:::

Vì sao tổng luôn khớp? Vì mỗi lần thử cho đúng một kết quả, không nhiều hơn, không ít hơn. Nên đếm hết các kết quả thì ta được đúng số lần thử. Nếu tổng bị lệch, chắc chắn đã có chỗ đếm sai.

## Ví dụ

Ta bắt đầu bằng cách đếm trực tiếp từ dãy kết quả của Nam.

:::example Đếm từ dãy kết quả
Tung đồng xu $10$ lần được: N, S, S, N, N, S, N, N, S, N. Hỏi mặt ngửa và mặt sấp mỗi mặt xuất hiện bao nhiêu lần?

**Lời giải.** Ta đếm từng mặt, đánh dấu để không sót và không đếm trùng:
$$\text{ngửa: } 6\ \text{lần},\qquad \text{sấp: } 4\ \text{lần}.$$
Kiểm tra: $6+4=10$ lần tung. Vậy ngửa $6$ lần, sấp $4$ lần.
:::

Lần này có ba kết quả khác nhau thay vì hai, nên em cần chú ý hơn để không lẫn màu.

:::example Lấy bi
Trong hộp có bi đỏ, bi xanh và bi vàng. Hà lấy một viên ra xem rồi bỏ lại, làm $12$ lần. Kết quả lần lượt là: Đ, X, Đ, Đ, V, X, Đ, V, Đ, X, Đ, Đ. Mỗi màu xuất hiện bao nhiêu lần?

**Lời giải.** Đếm từng màu trong dãy:
$$\text{Đỏ: } 7\ \text{lần},\qquad \text{Xanh: } 3\ \text{lần},\qquad \text{Vàng: } 2\ \text{lần}.$$
Kiểm tra: $7+3+2=12$ lần lấy. Vậy đỏ $7$ lần, xanh $3$ lần, vàng $2$ lần.
:::

Đôi khi người ta cho sẵn kết quả trong bảng chứ không cho cả dãy. Khi đó ta đọc bảng thật kĩ rồi mới trả lời, và việc đầu tiên nên làm là kiểm tra tổng.

:::example Gieo xúc xắc
Gieo một con xúc xắc $20$ lần, ta được số lần xuất hiện của từng mặt:

| Mặt | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| Số lần | $3$ | $4$ | $2$ | $5$ | $3$ | $3$ |

Hỏi: a) Mặt nào xuất hiện nhiều nhất, bao nhiêu lần? b) Mặt nào ít nhất? c) Các mặt chẵn ($2$, $4$, $6$) xuất hiện tất cả bao nhiêu lần?

**Lời giải.** Trước hết kiểm tra bảng: $3+4+2+5+3+3=20$, đúng bằng số lần gieo.

a) Số lớn nhất là $5$, ứng với mặt $4$. Mặt $4$ xuất hiện nhiều nhất, $5$ lần.

b) Số nhỏ nhất là $2$, ứng với mặt $3$.

c) Cộng số lần của ba mặt chẵn:
$$4+5+3=12\ \text{(lần)}.$$
Vậy các mặt chẵn xuất hiện $12$ lần.
:::

Có khi ta chỉ biết tổng số lần thử và số lần của một sự kiện. Vậy số lần của sự kiện còn lại tìm thế nào?

:::example Tìm số lần còn thiếu
Tung đồng xu $15$ lần, mặt ngửa xuất hiện $9$ lần. Mặt sấp xuất hiện bao nhiêu lần?

**Lời giải.** Mỗi lần tung cho ngửa hoặc sấp, nên số lần ngửa cộng số lần sấp bằng $15$. Vậy số lần sấp là:
$$15-9=6\ \text{(lần)}.$$
**Kiểm tra.** $9+6=15$. Đúng.
:::

:::warning Những lỗi em hay gặp
- **Đếm sót hoặc đếm trùng.** Chỗ này nhiều bạn hay nhầm. Dãy N, S, S, N, N mà đếm được $2$ lần N là sai, vì đã bỏ sót một lần N. Đúng là $3$ lần N. Em hãy đánh dấu từng kết quả khi đếm.
- **Tổng không bằng số lần thử.** Nếu cộng ra $6+5=11$ mà chỉ tung $10$ lần thì có chỗ đã đếm trùng. Em hãy đếm lại cho đến khi tổng bằng $10$.
- **Nhầm số lần với tên sự kiện.** Khi câu hỏi là mặt nào xuất hiện nhiều nhất, trả lời "$6$" là chưa đúng, vì $6$ là số lần, còn câu hỏi cần tên mặt. Đúng là: mặt ngửa, $6$ lần.
:::

## Thuật ngữ

:::terms
- sự kiện | event
- lần thử | trial
- số lần xuất hiện | frequency (number of times)
- kiểm đếm | tally
- vạch kiểm đếm | tally mark
- đồng xu | coin
- xúc xắc | dice
:::

## Tóm tắt

- Mỗi lần tung đồng xu, lấy bi hay gieo xúc xắc là một lần thử. Mặt ngửa xuất hiện là một ví dụ về sự kiện.
- Em đếm xem sự kiện mình quan tâm xảy ra bao nhiêu lần.
- Mỗi lần sự kiện xảy ra, em ghi một vạch. Cứ đủ $5$ vạch, em gom lại thành một nhóm.
- Nếu mỗi lần thử được ghi đúng vào một nhóm, tổng số lần của các nhóm bằng số lần thử.
- Khi chỉ có hai kết quả có thể xảy ra, em lấy tổng số lần thử trừ số lần xuất hiện của kết quả đã biết để tìm số lần xuất hiện của kết quả kia.
Quay lại đồng xu của Nam: đếm kĩ, ta biết mặt ngửa xuất hiện sáu lần, mặt sấp bốn lần, và cộng lại đúng bằng số lần tung. Em nhớ luôn thử lại tổng, rồi làm các bài luyện tập cho quen tay.

Đếm số lần một sự kiện xảy ra giúp em hiểu nó thường gặp đến đâu. Em thử tung đồng xu vài lần và ghi lại kết quả xem sao.

## Luyện tập

**Gợi ý cho bài đầu.** Em ghi lại mỗi lần xuất hiện mặt ngửa bằng cách nào?

:::exercise
Tung đồng xu $8$ lần được: N, N, S, N, S, S, N, N. Mỗi mặt xuất hiện bao nhiêu lần?

::hint
**Kiến thức:** đếm từng mặt rồi kiểm tra tổng bằng $8$.

**Gợi ý các bước:**
1. Mỗi khi gặp chữ N, em ghi một vạch.
2. Làm tương tự với chữ S.
3. Cộng lại xem có bằng $8$ không.

::solution
Ta đếm từng mặt trong dãy kết quả N, N, S, N, S, S, N, N.

- Mặt ngửa (N) xuất hiện ở lần tung thứ $1$, $2$, $4$, $7$, $8$, tức là $5$ lần.
- Mặt sấp (S) xuất hiện ở lần tung thứ $3$, $5$, $6$, tức là $3$ lần.

Kiểm tra: $5+3=8$, đúng bằng số lần tung.

Vậy mặt ngửa xuất hiện $5$ lần, mặt sấp xuất hiện $3$ lần.

**Đáp số.** Ngửa $5$ lần, sấp $3$ lần.
:::

:::exercise
Rút một thẻ từ ba loại thẻ A, B, C rồi trả lại, làm $10$ lần: A, B, A, C, A, B, A, A, C, B. Mỗi loại thẻ được rút bao nhiêu lần?

::hint
**Kiến thức:** đếm lần lượt từng loại thẻ.

**Gợi ý các bước:**
1. Đếm chữ A, rồi B, rồi C.
2. Cộng ba kết quả lại, em có được $10$ không?

::solution
Ta đếm từng loại thẻ trong dãy A, B, A, C, A, B, A, A, C, B.

- Thẻ A được rút ở lần thứ $1$, $3$, $5$, $7$, $8$, tức là $5$ lần.
- Thẻ B được rút ở lần thứ $2$, $6$, $10$, tức là $3$ lần.
- Thẻ C được rút ở lần thứ $4$, $9$, tức là $2$ lần.

Kiểm tra: $5+3+2=10$, đúng bằng số lần rút.

Vậy thẻ A được rút $5$ lần, thẻ B được rút $3$ lần, thẻ C được rút $2$ lần.

**Đáp số.** A $5$ lần, B $3$ lần, C $2$ lần.
:::

:::exercise
Em hãy nhớ lại bài biểu đồ cột: biểu đồ cho số lần xuất hiện của ba mặt xúc xắc, cột mặt $1$ cao $3$, cột mặt $2$ cao $5$, cột mặt $3$ cao $4$. Tổng số lần gieo là bao nhiêu? Mặt nào xuất hiện nhiều nhất?

::hint
**Kiến thức:** cột cao nhất là số lớn nhất; tổng các số lần là số lần gieo.

**Gợi ý các bước:**
1. Đọc số trên đỉnh ba cột.
2. Tổng ba số là bao nhiêu? Số nào lớn nhất?

::solution
Chiều cao của mỗi cột cho biết số lần mặt đó xuất hiện: mặt $1$ xuất hiện $3$ lần, mặt $2$ xuất hiện $5$ lần, mặt $3$ xuất hiện $4$ lần.

Tổng số lần gieo là tổng số lần xuất hiện của ba mặt:
$$3+5+4=12\ \text{(lần)}.$$

Ta so sánh các số $3$, $5$, $4$: số lớn nhất là $5$, ứng với cột cao nhất, đó là cột của mặt $2$.

Vậy tổng số lần gieo là $12$ lần, và mặt $2$ xuất hiện nhiều nhất ($5$ lần).

**Đáp số.** $12$ lần; mặt $2$.
:::

:::exercise
Tung đồng xu $20$ lần, mặt ngửa xuất hiện $11$ lần. Mặt sấp xuất hiện bao nhiêu lần?

::hint
**Kiến thức:** số lần ngửa cộng số lần sấp bằng số lần tung.

**Gợi ý các bước:**
1. Em cần trừ số lần ngửa khỏi số nào?
2. Kiểm tra bằng phép cộng.

::solution
Mỗi lần tung đồng xu cho đúng một mặt: ngửa hoặc sấp. Vì vậy số lần sấp bằng số lần tung trừ đi số lần ngửa.

Số lần mặt sấp xuất hiện là:
$$20-11=9\ \text{(lần)}.$$

*Thử lại.* $11+9=20$, đúng bằng số lần tung.

Vậy mặt sấp xuất hiện $9$ lần.

**Đáp số.** $9$ lần.
:::

:::exercise
Vì sao tổng số lần xuất hiện của hai mặt đồng xu luôn bằng số lần tung? Kiểm tra với trường hợp ngửa $6$ lần, sấp $4$ lần.

::hint
**Kiến thức:** mỗi lần tung cho đúng một kết quả: ngửa hoặc sấp.

**Gợi ý các bước:**
1. Mỗi lần tung, em ghi một vạch hay hai vạch?
2. Cộng $6$ và $4$.

::solution
Mỗi lần tung đồng xu chỉ cho một mặt: ngửa hoặc sấp, không thể có cả hai. Vì vậy mỗi lần tung được đếm đúng một lần, hoặc ở mặt ngửa, hoặc ở mặt sấp.

Do đó khi cộng số lần xuất hiện của hai mặt, ta đếm hết tất cả các lần tung, và tổng đó bằng số lần tung.

Kiểm tra với ngửa $6$ lần, sấp $4$ lần: $6+4=10$, đúng bằng $10$ lần tung.

Vậy tổng số lần xuất hiện của hai mặt luôn bằng số lần tung, vì mỗi lần tung có đúng một kết quả.

**Đáp số.** Vì mỗi lần tung có đúng một kết quả; $6+4=10$.
:::

:::exercise
Lan đếm dãy Đ, X, Đ, Đ, X và nói: "Đ xuất hiện $4$ lần, X xuất hiện $2$ lần." Lan sai ở đâu? Hãy đếm lại.

::hint
**Kiến thức:** tổng số lần phải bằng số lần thử.

**Gợi ý các bước:**
1. Đếm có bao nhiêu lần thử.
2. Em thử gạch một vạch cho mỗi chữ đã đếm.

::solution
Dãy Đ, X, Đ, Đ, X có $5$ lần thử.

Lan nói Đ xuất hiện $4$ lần và X xuất hiện $2$ lần, nên tổng là $4+2=6$. Tổng này lớn hơn $5$, nên Lan đã đếm trùng một lần.

Ta đếm lại:
- Đ xuất hiện ở vị trí thứ $1$, $3$, $4$, tức là $3$ lần.
- X xuất hiện ở vị trí thứ $2$, $5$, tức là $2$ lần.

Kiểm tra: $3+2=5$, đúng bằng số lần thử.

Vậy Lan đã đếm Đ thừa một lần; đếm đúng thì Đ xuất hiện $3$ lần và X xuất hiện $2$ lần.

**Đáp số.** Đ $3$ lần, X $2$ lần.
:::

:::exercise
Trong $30$ phút trước cổng trường, bảng kiểm đếm số xe đi qua là: xe đạp $12$, xe máy $9$, ô tô $5$, còn lại là người đi bộ. 
a) Có bao nhiêu người đi bộ?
b) Xe máy và ô tô đi qua tất cả bao nhiêu chiếc?
c) Xe đạp nhiều hơn ô tô bao nhiêu chiếc?

::hint
**Kiến thức:** đề cho tổng $30$ lượt; trừ đi các số đã biết.

**Gợi ý các bước:**
1. Tính tổng xe đạp, xe máy, ô tô.
2. Lấy $30$ trừ đi để tìm số người đi bộ.

::solution
Số người đi bộ bằng tổng số lượt qua trừ đi số lượt của các loại xe.

a) Số xe đạp, xe máy và ô tô đi qua là:
$$12+9+5=26\ \text{(chiếc)}.$$
Số người đi bộ là:
$$30-26=4\ \text{(người)}.$$
Vậy có $4$ người đi bộ.

b) Số xe máy và ô tô đi qua tất cả là:
$$9+5=14\ \text{(chiếc)}.$$
Vậy xe máy và ô tô đi qua tất cả $14$ chiếc.

c) Số xe đạp nhiều hơn số ô tô là:
$$12-5=7\ \text{(chiếc)}.$$
Vậy xe đạp nhiều hơn ô tô $7$ chiếc.

Vậy có $4$ người đi bộ; xe máy và ô tô đi qua tất cả $14$ chiếc; xe đạp nhiều hơn ô tô $7$ chiếc.

**Đáp số.** a) $4$ người; b) $14$ chiếc; c) $7$ chiếc.
:::

:::exercise Thử thách
Gieo một con xúc xắc $20$ lần, các mặt chẵn xuất hiện tất cả $12$ lần. Biết mặt $2$ xuất hiện $5$ lần, mặt $6$ xuất hiện $3$ lần. Hỏi mặt $4$ xuất hiện bao nhiêu lần? Các mặt lẻ xuất hiện tất cả bao nhiêu lần?

::hint
**Kiến thức:** các mặt chẵn là $2$, $4$, $6$; tổng các mặt chẵn là $12$ lần.

**Gợi ý các bước:**
1. Từ số lần ra mặt chẵn, em trừ những số nào để tìm số lần ra mặt $4$?
2. Số lần mặt lẻ bằng $20$ trừ số lần mặt chẵn.

::solution
Các mặt chẵn của xúc xắc là mặt $2$, mặt $4$ và mặt $6$. Tổng số lần xuất hiện của ba mặt này là $12$ lần.

Số lần mặt $4$ xuất hiện là:
$$12-5-3=4\ \text{(lần)}.$$

Mỗi lần gieo cho một mặt, chẵn hoặc lẻ, nên số lần xuất hiện các mặt lẻ bằng số lần gieo trừ đi số lần xuất hiện các mặt chẵn:
$$20-12=8\ \text{(lần)}.$$

*Kiểm tra.* $5+4+3=12$ và $12+8=20$. Đúng.

Vậy mặt $4$ xuất hiện $4$ lần, và các mặt lẻ xuất hiện tất cả $8$ lần.

**Đáp số.** Mặt $4$ xuất hiện $4$ lần; mặt lẻ $8$ lần.
:::

## Kiểm tra mini

:::quiz
::mc TH
Tung đồng xu $10$ lần, mặt ngửa xuất hiện $6$ lần. Mặt sấp xuất hiện
A. $6$ lần.
B. $4$ lần.
C. $16$ lần.
D. $10$ lần.
::key B
$10-6=4$. Phương án C là cộng thay vì trừ.

::mc NB
Trong dãy Đ, X, Đ, Đ, X, kí hiệu Đ xuất hiện bao nhiêu lần?
A. $2$ lần.
B. $3$ lần.
C. $5$ lần.
D. $4$ lần.
::key B
Đ ở lần $1$, $3$, $4$, tức $3$ lần. Phương án C là số lần thử.

::mc TH
Tổng số lần xuất hiện của mọi sự kiện luôn bằng
A. số lần thử.
B. số lần lớn nhất.
C. $1$.
D. $0$.
::key A
Mỗi lần thử cho đúng một kết quả. Phương án B là nhầm với số lớn nhất.

::mc TH
Trước cổng trường có $12$ xe đạp, $9$ xe máy và $5$ ô tô đi qua. Có tất cả bao nhiêu xe?
A. $26$ xe.
B. $14$ xe.
C. $17$ xe.
D. $12$ xe.
::key A
$12+9+5=26$. Phương án B bỏ sót xe đạp, C bỏ sót xe máy.

::tf NB NB TH TH
Gieo xúc xắc $20$ lần được số lần các mặt $1$ đến $6$ lần lượt là $3, 4, 2, 5, 3, 3$.
a) Mặt $4$ xuất hiện $5$ lần.
b) Mặt $3$ xuất hiện ít nhất.
c) Tổng số lần xuất hiện của các mặt là $20$.
d) Các mặt chẵn xuất hiện tất cả $10$ lần.
::key Đ Đ Đ S
a) Đúng. b) Đúng: $2$ lần là ít nhất. c) Đúng: $3+4+2+5+3+3=20$. d) Sai: $4+5+3=12$ lần.

::sa TH
Tung đồng xu $15$ lần, ngửa xuất hiện $9$ lần. Sấp xuất hiện bao nhiêu lần?
::key 6
$15-9=6$.

::sa TH
Gieo xúc xắc $20$ lần với số lần các mặt $1$ đến $6$ là $3, 4, 2, 5, 3, 3$. Các mặt chẵn xuất hiện tất cả bao nhiêu lần?
::key 12
Mặt $2$, $4$, $6$: $4+5+3=12$.
:::
