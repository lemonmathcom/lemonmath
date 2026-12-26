---
title: Dãy số liệu thống kê
description: Em học cách đọc một dãy số liệu: đếm số liệu, tìm số lớn nhất và nhỏ nhất, sắp xếp từ bé đến lớn và đếm số lần một số xuất hiện.
minutes: 15
---

:::goals
- Biết dãy số liệu thống kê là gì và đọc được dãy số liệu từ bảng.
- Đếm số số liệu, tìm số lớn nhất, số nhỏ nhất và sắp xếp dãy số liệu từ bé đến lớn.
- Đếm số lần một số xuất hiện và so sánh các số liệu bằng phép trừ.
:::

Cô giáo hỏi sáu bạn trong tổ em xem tháng này mỗi bạn đã đọc bao nhiêu quyển truyện. Mai đọc $5$ quyển, Nam đọc $3$ quyển, Hà đọc $7$ quyển, Bình đọc $4$ quyển, Lan đọc $6$ quyển và Tú đọc $3$ quyển. Em có nhận ra ngay ai đọc nhiều nhất và những ai đọc ít nhất không?

Cô giáo đã ghi lại các số $5, 3, 7, 4, 6, 3$. Nếu chỉ nhìn lướt qua, em có thể bỏ sót một bạn. Ta thử ghi các số vào bảng rồi đọc, so sánh và sắp xếp chúng nhé.

## Cùng khám phá

Em hãy dành một cột trong bảng cho mỗi bạn.

| Bạn | Mai | Nam | Hà | Bình | Lan | Tú |
|---|---|---|---|---|---|---|
| Số quyển truyện | $5$ | $3$ | $7$ | $4$ | $6$ | $3$ |

Đọc hàng số từ trái sang phải, em được dãy $5, 3, 7, 4, 6, 3$. Hãy thử trả lời lần lượt các câu hỏi sau.

- Có bao nhiêu số? Đếm từng số: có $6$ số, ứng với $6$ bạn.
- Số nào lớn nhất? Đó là $7$, số quyển truyện Hà đã đọc.
- Số nào nhỏ nhất? Cả Nam và Tú đều đọc $3$ quyển, ít nhất trong tổ.
- Sắp xếp từ bé đến lớn: $3, 3, 4, 5, 6, 7$. Em chú ý số $3$ xuất hiện hai lần nên viết hai lần.

Trả lời từng câu nhỏ như vậy thì không bỏ sót bạn nào.

![Biểu đồ chấm có hai bạn đọc 3 quyển, và mỗi mức 4, 5, 6, 7 quyển có một bạn.](/assets/img/lesson-figures/books-data-dotplot.svg)

:::definition Dãy số liệu thống kê
Những số ta thu thập được về cùng một việc (ví dụ số quyển truyện, số đo chiều cao) gọi là **số liệu**. Các số liệu viết thành một hàng gọi là **dãy số liệu thống kê**. Mỗi bạn hay mỗi lần đo cho một số liệu, nên số số liệu bằng số bạn hay số lần đo.
:::

Mỗi khi gặp một dãy số liệu, em làm ba việc theo thứ tự: đếm xem có bao nhiêu số, tìm số lớn nhất và nhỏ nhất, rồi mới trả lời câu hỏi của đề. Làm đúng thứ tự thì ít khi bị nhầm.

## Ví dụ

Ta bắt đầu với một dãy ngắn: số bàn thắng của đội bóng lớp em.

:::example Số bàn thắng
Đội bóng lớp em ghi được số bàn thắng trong $7$ trận là: $2, 0, 3, 1, 3, 2, 4$. Hỏi: a) Đội đã đá bao nhiêu trận? b) Trận nhiều bàn thắng nhất có bao nhiêu bàn? c) Có bao nhiêu trận ghi đúng $2$ bàn?

**Lời giải.** Mỗi số cho một trận. Ta đếm số số, tìm số lớn nhất và đếm số $2$:

a) Có $7$ số, nên đội đã đá $7$ trận.

b) Số lớn nhất là $4$, nên trận nhiều nhất có $4$ bàn.

c) Số $2$ xuất hiện ở trận đầu và trận thứ sáu, nên có $2$ trận.
:::

Em thử xếp các số từ bé đến lớn. Khi đó, em sẽ tìm thấy số bé nhất và số lớn nhất ở đâu?

:::example Chiều cao
Chiều cao của $5$ bạn (cm) là: $132, 128, 135, 130, 128$. Hãy sắp xếp từ bé đến lớn, rồi tìm bạn cao nhất hơn bạn thấp nhất bao nhiêu xăng-ti-mét.

**Lời giải.** Tìm số nhỏ nhất rồi lần lượt viết các số lớn dần, mỗi số viết đủ số lần:
$$128,\ 128,\ 130,\ 132,\ 135.$$
Số lớn nhất là $135$, số nhỏ nhất là $128$. Muốn biết hơn bao nhiêu, ta lấy hiệu:
$$135-128=7\ \text{(cm)}.$$
Vậy bạn cao nhất hơn bạn thấp nhất $7$ cm.
:::

Dãy số liệu thường được cho trong bảng. Em đọc bảng để lấy dãy số, rồi làm tiếp như trước.

:::example Sĩ số các lớp
Bảng cho sĩ số các lớp khối Bốn:

| Lớp | 4A | 4B | 4C | 4D |
|---|---|---|---|---|
| Số học sinh | $32$ | $30$ | $34$ | $32$ |

Hỏi lớp nào đông nhất? Cả khối có bao nhiêu học sinh?

**Lời giải.** Dãy số liệu là $32, 30, 34, 32$. Số lớn nhất là $34$, ứng với lớp $4$C. Tổng số học sinh là:
$$32+30+34+32=128\ \text{(học sinh)}.$$
Vậy lớp $4$C đông nhất, cả khối có $128$ học sinh.
:::

Nếu một số xuất hiện nhiều lần, em hãy đánh dấu mỗi lần gặp số đó để đếm cho đủ nhé.

:::example Số lần xuất hiện
Cho dãy số liệu $6, 9, 4, 9, 7$. Có bao nhiêu số liệu? Số nào xuất hiện nhiều lần nhất?

**Lời giải.** Đếm các số, kể cả số lặp lại: $6, 9, 4, 9, 7$ có $5$ số. Số $9$ xuất hiện $2$ lần, các số khác chỉ $1$ lần. Vậy có $5$ số liệu và số $9$ xuất hiện nhiều lần nhất.

**Kiểm tra.** Cộng số lần xuất hiện: $1+2+1+1=5$. Khớp với $5$ số liệu.
:::

:::warning Những lỗi em hay gặp
- **Bỏ số lặp lại.** **Dòng sai** dãy $6, 9, 4, 9, 7$ có $4$ số. **Vì sao?** Mỗi bạn hay mỗi lần đo cho một số, số $9$ xuất hiện hai lần thì tính hai lần. **Sửa lại** $5$ số.
- **Nhầm số lớn nhất với số xuất hiện nhiều nhất.** **Dòng sai** dãy $3, 8, 3, 5$ có số xuất hiện nhiều nhất là $8$. **Vì sao?** $8$ chỉ là số lớn nhất, còn $3$ xuất hiện hai lần. **Sửa lại** Số $3$.
- **Khi sắp xếp, làm mất số lặp lại.** **Dòng sai** sắp $7, 3, 9, 3$ thành $3, 7, 9$. **Vì sao?** Dãy mới thiếu một số $3$. **Sửa lại** $3, 3, 7, 9$.

Ba chỗ này nhiều bạn hay nhầm. Em đếm chậm, từng số một, là tránh được.
:::

## Thuật ngữ

:::terms
- dãy số liệu | data list
- số liệu | data value
- thống kê | statistics
- lớn nhất | greatest
- nhỏ nhất | least
- sắp xếp từ bé đến lớn | put in order, smallest first
- số lần xuất hiện | number of times it appears
:::

## Tóm tắt

- Các số ta thu thập được là số liệu. Viết chúng thành hàng, ta có một dãy số liệu thống kê.
- Mỗi bạn hay mỗi lần đo cho một số liệu. Nếu một số lặp lại, em vẫn đếm đủ từng lần.
- Em so sánh lần lượt các số trong dãy để tìm số lớn nhất và số nhỏ nhất.
- Khi xếp từ bé đến lớn, em nhớ viết đủ các số, kể cả số lặp lại.
- Muốn biết hai số liệu hơn kém nhau bao nhiêu, em tính $\text{lớn}-\text{bé}$.

Quay lại câu hỏi đầu bài: sáu bạn cho sáu số, bạn Hà đọc nhiều nhất, còn Nam và Tú đọc ít nhất. Em nhớ đếm đủ mọi số, kể cả số lặp lại, rồi làm các bài luyện tập để quen dần nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Dãy có bao nhiêu số liệu?

:::exercise
Cho dãy số liệu $4, 8, 6, 9, 5$. Dãy có bao nhiêu số? Số lớn nhất và số nhỏ nhất là số nào?

::hint
**Kiến thức:** đếm từng số; so sánh để tìm số lớn nhất và nhỏ nhất.

**Gợi ý các bước:**
1. Em đếm được bao nhiêu số?
2. So sánh các số với nhau.

::solution
Ta đếm các số trong dãy $4, 8, 6, 9, 5$: có $5$ số.

So sánh các số với nhau, ta thấy $9$ lớn hơn mọi số còn lại và $4$ bé hơn mọi số còn lại.

Vậy dãy có $5$ số; số lớn nhất là $9$ và số nhỏ nhất là $4$.

**Đáp số.** $5$ số; lớn nhất $9$; nhỏ nhất $4$.
:::

:::exercise
Sắp xếp dãy số liệu $15, 9, 12, 20, 9$ từ bé đến lớn.

::hint
**Kiến thức:** viết đủ mọi số, kể cả số lặp lại.

**Gợi ý các bước:**
1. Tìm số nhỏ nhất.
2. Viết lần lượt từ số bé nhất đến số lớn nhất.

::solution
Ta tìm số nhỏ nhất trong dãy $15, 9, 12, 20, 9$. Số nhỏ nhất là $9$ và số $9$ xuất hiện hai lần nên phải viết hai lần.

Các số còn lại, từ bé đến lớn, là $12$, $15$, $20$.

Vậy dãy sắp xếp từ bé đến lớn là $9, 9, 12, 15, 20$.

**Đáp số.** $9, 9, 12, 15, 20$.
:::

:::exercise
Em hãy nhớ lại bài trước (rút về đơn vị): $5$ hộp bút có $30$ cái bút. Mỗi hộp có bao nhiêu bút? Hãy viết dãy số bút trong $1$, $2$, $3$ và $4$ hộp.

::hint
**Kiến thức:** rút về một hộp; số bút trong nhiều hộp bằng số bút một hộp nhân số hộp.

**Gợi ý các bước:**
1. Chia đều $30$ cái bút vào $5$ hộp thì mỗi hộp có bao nhiêu cái?
2. Nhân kết quả lần lượt với $1$, $2$, $3$, $4$.

::solution
Bài giải

Số bút trong mỗi hộp là:
$$30:5=6\ \text{(cái bút)}.$$

Số bút trong $1$ hộp là $6$ cái. Số bút trong $2$ hộp là $6\times2=12$ (cái). Số bút trong $3$ hộp là $6\times3=18$ (cái). Số bút trong $4$ hộp là $6\times4=24$ (cái).

Vậy mỗi hộp có $6$ cái bút, và dãy số bút trong $1$, $2$, $3$, $4$ hộp là $6, 12, 18, 24$.

**Đáp số.** Mỗi hộp $6$ cái; dãy $6, 12, 18, 24$.
:::

:::exercise
Điểm kiểm tra của $6$ bạn là: $8, 9, 7, 10, 9, 8$.
a) Có bao nhiêu bạn được $9$ điểm?
b) Điểm cao nhất hơn điểm thấp nhất bao nhiêu điểm?
c) Có bao nhiêu bạn được từ $9$ điểm trở lên?

::hint
**Kiến thức:** đếm số lần một số xuất hiện; so sánh bằng phép trừ.

**Gợi ý các bước:**
1. Có bao nhiêu bạn được điểm $9$?
2. Tìm số lớn nhất, nhỏ nhất rồi trừ.
3. Đếm các số $9$ và $10$.

::solution
Dãy điểm của $6$ bạn là $8, 9, 7, 10, 9, 8$.

a) Trong dãy, số $9$ xuất hiện $2$ lần. Vậy có $2$ bạn được $9$ điểm.

b) Điểm cao nhất là $10$ và điểm thấp nhất là $7$. Điểm cao nhất hơn điểm thấp nhất là:
$$10-7=3\ \text{(điểm)}.$$

c) Các bạn được từ $9$ điểm trở lên là các bạn được $9$ điểm hoặc $10$ điểm. Có hai điểm $9$ và một điểm $10$, tức là $2+1=3$ bạn.

Vậy có $2$ bạn được $9$ điểm; điểm cao nhất hơn điểm thấp nhất $3$ điểm; có $3$ bạn được từ $9$ điểm trở lên.

**Đáp số.** a) $2$ bạn; b) $3$ điểm; c) $3$ bạn.
:::

:::exercise
Cho dãy số liệu $3, 8, 3, 5, 3, 8$. Số lớn nhất và số xuất hiện nhiều nhất có phải cùng là một số không? Vì sao?

::hint
**Kiến thức:** số lớn nhất là số có giá trị lớn nhất; số xuất hiện nhiều nhất là số có nhiều lần nhất.

**Gợi ý các bước:**
1. Số nào lớn nhất trong dãy?
2. Đếm số lần xuất hiện của từng số.

::solution
Trong dãy $3, 8, 3, 5, 3, 8$, số lớn nhất là $8$ và số $8$ xuất hiện $2$ lần.

Số $3$ xuất hiện $3$ lần, số $5$ xuất hiện $1$ lần. Số xuất hiện nhiều nhất là $3$ vì $3$ lần nhiều hơn $2$ lần.

Số lớn nhất là $8$, còn số xuất hiện nhiều nhất là $3$, mà $8\neq3$.

Vậy số lớn nhất và số xuất hiện nhiều nhất không phải là cùng một số.

**Đáp số.** Không: số lớn nhất là $8$, số xuất hiện nhiều nhất là $3$.
:::

:::exercise
Hà làm: "Dãy $5, 9, 3, 7, 9$ có $4$ số vì số $9$ chỉ tính một lần; số nhỏ nhất là $5$." Hà sai ở những chỗ nào? Hãy làm lại cho đúng.

::hint
**Kiến thức:** số lặp lại vẫn đếm đủ số lần; nhỏ nhất là số bé nhất trong dãy.

**Gợi ý các bước:**
1. Em đã đếm cả những số lặp lại chưa?
2. So sánh tất cả các số để tìm số nhỏ nhất.

::solution
Hà sai ở hai chỗ.

Chỗ thứ nhất: Hà nói dãy có $4$ số vì chỉ tính số $9$ một lần. Thực ra số $9$ xuất hiện hai lần, nên phải đếm hai lần. Các số trong dãy $5, 9, 3, 7, 9$ là $5$, $9$, $3$, $7$, $9$, tức là có $5$ số.

Chỗ thứ hai: Hà nói số nhỏ nhất là $5$. Thực ra $3$ bé hơn $5$ và bé hơn mọi số còn lại, nên số nhỏ nhất là $3$.

Vậy dãy có $5$ số và số nhỏ nhất là $3$.

**Đáp số.** $5$ số; số nhỏ nhất là $3$.
:::

:::exercise
Sáu bạn thi nhảy dây. Số lần nhảy: An $24$, Bình $31$, Chi $28$, Dũng $31$, Em $25$, Giang $30$.
a) Viết dãy số liệu và cho biết số lớn nhất.
b) Sắp xếp từ bé đến lớn.
c) Bạn nhảy nhiều nhất hơn bạn nhảy ít nhất bao nhiêu lần?

::hint
**Kiến thức:** đọc số liệu từ đề, sắp xếp, rồi lấy hiệu.

**Gợi ý các bước:**
1. Viết các số theo thứ tự trong đề.
2. Xếp xong, em có đủ sáu số không?
3. Lấy số lớn nhất trừ số nhỏ nhất.

::solution
a) Dãy số liệu số lần nhảy của sáu bạn, theo thứ tự An, Bình, Chi, Dũng, Em, Giang, là $24, 31, 28, 31, 25, 30$. So sánh các số, số lớn nhất là $31$ (của Bình và Dũng).

b) Ta xếp các số từ bé đến lớn: số nhỏ nhất là $24$, rồi $25$, $28$, $30$, và cuối cùng là hai số $31$. Dãy sắp xếp là $24, 25, 28, 30, 31, 31$.

c) Bạn nhảy nhiều nhất nhảy $31$ lần, bạn nhảy ít nhất nhảy $24$ lần. Bạn nhảy nhiều nhất hơn bạn nhảy ít nhất là:
$$31-24=7\ \text{(lần)}.$$

Vậy số lớn nhất là $31$; dãy sắp xếp là $24, 25, 28, 30, 31, 31$; bạn nhảy nhiều nhất hơn bạn nhảy ít nhất $7$ lần.

**Đáp số.** a) $31$; b) $24, 25, 28, 30, 31, 31$; c) $7$ lần.
:::

:::exercise Thử thách
Dãy có $5$ số: $6, 9, ?, 4, 9$. Số nhỏ nhất là $4$, số lớn nhất là $9$, và số $9$ xuất hiện đúng $2$ lần. Số $?$ có thể là những số nào?

::hint
**Kiến thức:** số $?$ không nhỏ hơn $4$, không lớn hơn $9$, và không bằng $9$.

**Gợi ý các bước:**
1. Vì sao $?$ không được nhỏ hơn $4$?
2. Vì sao $?$ không được bằng $9$?
3. Những số nào thỏa mãn cả hai điều kiện?

::solution
Nếu $?<4$ thì số nhỏ nhất không còn là $4$. Nếu $?>9$ thì số lớn nhất không còn là $9$. Nếu $?=9$ thì số $9$ xuất hiện $3$ lần. Vậy $?$ là số tự nhiên từ $4$ đến $8$.

**Kiểm tra.** Với $?=6$: dãy $6, 9, 6, 4, 9$ có nhỏ nhất $4$, lớn nhất $9$, số $9$ xuất hiện $2$ lần. Đúng.

**Đáp số.** $4, 5, 6, 7, 8$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Dãy số liệu $4, 9, 6, 9, 3$ có bao nhiêu số?
A. $4$.
B. $5$.
C. $3$.
D. $9$.
::key B
Có $5$ số, mỗi số đếm một lần kể cả số lặp lại. Phương án A là lỗi chỉ đếm số $9$ một lần.

::mc NB
Số lớn nhất trong dãy $12, 8, 15, 9$ là
A. $8$.
B. $12$.
C. $15$.
D. $9$.
::key C
So sánh các số thì $15$ lớn nhất. Phương án B là lỗi chọn số đầu tiên.

::mc NB
Sắp xếp dãy $7, 3, 9, 3$ từ bé đến lớn được
A. $3, 3, 7, 9$.
B. $9, 7, 3, 3$.
C. $3, 7, 9, 3$.
D. $3, 7, 9$.
::key A
Phải viết đủ hai số $3$. Phương án D bỏ một số $3$, B là sắp từ lớn đến bé.

::mc TH
Nhiệt độ năm ngày là $24, 27, 22, 27, 25$ (độ). Nhiệt độ cao nhất hơn nhiệt độ thấp nhất bao nhiêu độ?
A. $5$ độ.
B. $3$ độ.
C. $27$ độ.
D. $2$ độ.
::key A
$27-22=5$. Phương án B lấy $27-24$ vì quên tìm số nhỏ nhất, C là số lớn nhất.

::tf NB NB NB TH
Cho dãy số liệu $6, 2, 8, 2, 5, 2$.
a) Dãy có $6$ số.
b) Số lớn nhất là $8$.
c) Số $2$ xuất hiện $2$ lần.
d) Sắp xếp từ bé đến lớn được $2, 2, 2, 5, 6, 8$.
::key Đ Đ S Đ
a) Đúng: đếm đủ sáu số. b) Đúng: $8$ lớn nhất. c) Sai: số $2$ xuất hiện $3$ lần. d) Đúng: đủ ba số $2$.

::sa TH
Cho dãy $15, 9, 12, 20, 9$. Số lớn nhất hơn số nhỏ nhất bao nhiêu?
::key 11
$20-9=11$.

::sa NB
Số $7$ xuất hiện bao nhiêu lần trong dãy $7, 3, 7, 5, 7, 4$?
::key 3
Số $7$ ở vị trí thứ nhất, thứ ba và thứ năm, tức $3$ lần.

::sa NB
Nam ghi số lần mèo đòi ăn mỗi ngày trong một tuần: $3$; $4$; $3$; $5$; $3$; $4$; $3$. Hỏi có bao nhiêu ngày mèo đòi ăn đúng $3$ lần?
::key 4
Trong dãy số liệu, số $3$ xuất hiện $4$ lần. Vậy có $4$ ngày mèo đòi ăn đúng $3$ lần.
:::
