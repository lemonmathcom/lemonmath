---
title: Các số đặc trưng đo xu thế trung tâm
description: Tìm số trung bình cộng, trung vị, tứ phân vị và mốt của mẫu số liệu, kể cả từ bảng tần số, và chọn số đặc trưng phù hợp nhất.
minutes: 25
---

:::goals
- Tính số trung bình cộng, trung vị và mốt của mẫu số liệu, kể cả từ bảng tần số.
- Tìm các tứ phân vị $Q_1$, $Q_2$, $Q_3$ của mẫu số liệu.
- Giải thích một giá trị bất thường làm thay đổi từng số đặc trưng như thế nào.
- Chọn số đặc trưng mô tả tốt nhất cho một tình huống.
:::

:::guess
Một cửa hàng có $6$ người, lương mỗi tháng (triệu đồng) là $8, 8, 9, 10, 10$ và $65$ (chủ cửa hàng). Lương trung bình khoảng bao nhiêu, và con số đó có tả đúng lương của đa số không?
::reveal
Trung bình là $\dfrac{110}{6}\approx 18{,}3$ triệu đồng, cao gấp đôi lương của năm người còn lại. Một giá trị rất lớn kéo số trung bình lên. Trung vị là $9{,}5$ triệu đồng, tả đúng hơn. Bài này giúp bạn chọn số đặc trưng phù hợp.
:::

Một tổ có $10$ bạn vừa làm bài kiểm tra, điểm như sau: $3, 5, 6, 6, 7, 8, 8, 8, 9, 10$. Tổ trưởng nói: "Điểm trung bình của tổ là $7$." Một bạn nói: "Một nửa tổ được từ $7{,}5$ trở lên." Bạn khác nói: "Điểm hay gặp nhất là $8$." Ai nói đúng?

Nghe thì tưởng phải có người sai, nhưng thật ra cả ba đều đúng. Mỗi bạn đang tìm một con số đại diện cho cả tổ, chỉ là mỗi người nhìn "chỗ giữa" của dãy điểm theo một kiểu. Khi gặp một bảng số liệu dài, ta cũng cần một con số như thế để nói gọn "nhìn chung thì thế này". Cái khó là chọn cho đúng con số, vì mỗi cách có lúc hợp, có lúc lại dễ đánh lừa người đọc.

## Số trung bình cộng

### Khám phá: điểm cân bằng

Con số $7$ của tổ trưởng có gì đặc biệt? Ta thử xem mỗi bạn cao hơn hay thấp hơn $7$ bao nhiêu điểm.

$$-4,\ -2,\ -1,\ -1,\ 0,\ 1,\ 1,\ 1,\ 2,\ 3.$$

Phần thiếu cộng lại là $-8$, phần dư cộng lại là $8$: chúng triệt tiêu nhau vừa khít. Bạn có thể hình dung một chiếc bập bênh: đặt điểm tựa ở $7$ thì hai bên cân nhau. Vì thế số $7$ là "điểm cân bằng" của mẫu số liệu, và nó chính là tổng các điểm ($70$) chia cho số bạn ($10$).

:::definition Số trung bình cộng
Với mẫu số liệu $x_1, x_2, \dots, x_n$, **số trung bình cộng** là
$$\bar{x}=\frac{x_1+x_2+\cdots+x_n}{n}.$$
Nếu giá trị $x_i$ xuất hiện $n_i$ lần (tần số $n_i$) thì $\bar{x}=\dfrac{n_1x_1+n_2x_2+\cdots+n_kx_k}{n}$, trong đó $n=n_1+\cdots+n_k$.
:::

Vì được tính từ mọi giá trị, số trung bình cộng "nghe" thấy tất cả, kể cả những giá trị lớn hay nhỏ bất thường. Đó vừa là điểm mạnh vừa là điểm yếu của nó, ta sẽ quay lại ở cuối bài. Trước hết, thử dùng định nghĩa theo chiều ngược lại: biết trung bình rồi, tìm một giá trị còn thiếu. Đây là bài toán rất nhiều bạn tự hỏi trước mỗi kì thi.

:::example Cần bao nhiêu điểm?
Lan có bốn bài kiểm tra được $7$, $8$, $7$, $8$. Bài thứ năm Lan cần được bao nhiêu điểm để điểm trung bình của năm bài bằng $8$?

**Lời giải.** Trung bình bằng $8$ nghĩa là tổng năm bài bằng $5\cdot8$. Gọi $x$ là điểm bài thứ năm:

$$\frac{7+8+7+8+x}{5}=8\iff 30+x=40\iff x=10.$$

Vậy Lan cần được $10$ điểm ở bài thứ năm.

**Kiểm tra.** Trung bình bốn bài đầu là $\dfrac{30}{4}=7{,}5$; muốn kéo lên $8$ thì bài mới phải cao hơn $8$ khá nhiều, và $10$ là hợp lí.
:::

## Trung vị và tứ phân vị

Số trung bình hỏi "cân bằng ở đâu". Trung vị hỏi một câu khác, giản dị hơn: "đứng ở giữa hàng là ai?". Muốn biết ai đứng giữa thì phải xếp hàng trước, nên việc đầu tiên luôn là sắp xếp mẫu số liệu theo thứ tự không giảm.

:::definition Trung vị và tứ phân vị
- **Trung vị** $M_e$ là giá trị đứng giữa nếu $n$ lẻ, và là trung bình cộng của hai giá trị đứng giữa nếu $n$ chẵn.
- **Tứ phân vị thứ hai** $Q_2$ chính là trung vị. **Tứ phân vị thứ nhất** $Q_1$ là trung vị của nửa số liệu bên dưới $Q_2$; **tứ phân vị thứ ba** $Q_3$ là trung vị của nửa số liệu bên trên $Q_2$.
- Nếu $n$ lẻ, giá trị trung vị **không** được tính vào hai nửa.
:::

Trung vị cắt mẫu số liệu thành hai nửa có số lượng bằng nhau; ba tứ phân vị cắt nó thành bốn phần. Chỗ hay lúng túng là khi nào lấy một giá trị, khi nào lấy trung bình hai giá trị, nên ta làm lần lượt từng trường hợp, bắt đầu với $n$ lẻ.

:::example Điểm của 11 học sinh
Điểm của $11$ học sinh: $4, 5, 6, 6, 7, 7, 7, 8, 9, 9, 10$. Tìm $\bar{x}$, $M_e$, $Q_1$, $Q_3$ và mốt.

**Lời giải.** Số liệu đã được sắp xếp. Tổng bằng $78$:

$$\bar{x}=\frac{78}{11}\approx7{,}09.$$

$n=11$ lẻ nên trung vị là giá trị thứ $6$: $M_e=7$. Bỏ giá trị này ra, mỗi nửa còn $5$ giá trị:

$$\text{nửa dưới } 4, 5, \underline{6}, 6, 7\Rightarrow Q_1=6;\qquad \text{nửa trên } 7, 8, \underline{9}, 9, 10\Rightarrow Q_3=9.$$

Giá trị $7$ xuất hiện nhiều nhất (ba lần) nên mốt $M_o=7$.

Vậy $\bar{x}\approx7{,}09$, $M_e=7$, $Q_1=6$, $Q_3=9$, $M_o=7$.
:::

Khi $n$ chẵn, hàng không có ai đứng đúng chính giữa: ở giữa là hai bạn. Lúc ấy ta lấy trung bình của hai giá trị đó. Dữ liệu dưới đây chính là điểm của tổ ở đầu bài, nên bạn sẽ thấy ba câu nói kia từ đâu mà ra.

:::example Điểm của 10 học sinh
Điểm: $3, 5, 6, 6, 7, 8, 8, 8, 9, 10$. Tìm $\bar{x}$, $M_e$, $Q_1$, $Q_3$ và mốt.

**Lời giải.** Tổng bằng $70$ nên $\bar{x}=7$. $n=10$ chẵn, hai giá trị giữa là giá trị thứ $5$ và thứ $6$:

$$M_e=\frac{7+8}{2}=7{,}5.$$

Hai nửa, mỗi nửa $5$ giá trị:

$$\text{nửa dưới } 3, 5, \underline{6}, 6, 7\Rightarrow Q_1=6;\qquad \text{nửa trên } 8, 8, \underline{8}, 9, 10\Rightarrow Q_3=8.$$

Giá trị $8$ xuất hiện ba lần, nhiều nhất, nên $M_o=8$.

Vậy $\bar{x}=7$, $M_e=7{,}5$, $Q_1=6$, $Q_3=8$, $M_o=8$: đúng ba con số mà ba bạn ở đầu bài đã nói.
:::

## Mốt

Cách thứ ba đơn giản nhất: chỉ cần xem giá trị nào gặp nhiều lần nhất. **Mốt** $M_o$ là giá trị có tần số lớn nhất. Một mẫu số liệu có thể có nhiều mốt (khi nhiều giá trị cùng có tần số lớn nhất). Mốt là số đặc trưng duy nhất dùng được cho dữ liệu không phải là số, chẳng hạn màu áo được chọn nhiều nhất hay cỡ giày bán chạy nhất.

## Số liệu trong bảng tần số

Khi số liệu nhiều, chẳng ai viết ra từng con số; ta ghi gọn vào bảng tần số. Chỉ có điều, nhìn bảng thì khó thấy ngay giá trị thứ $10$ là bao nhiêu. Mẹo là cộng dồn tần số từ trái sang (**tần số tích luỹ**): con số cộng dồn cho biết đến cột ấy đã có bao nhiêu giá trị đứng trong hàng.

:::example Bảng tần số
Điểm của $20$ học sinh được cho trong bảng. Tìm $\bar{x}$, $M_e$, $Q_1$, $Q_3$ và mốt.

| Điểm | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|
| Tần số | 2 | 3 | 5 | 6 | 3 | 1 |

**Lời giải.** $n=2+3+5+6+3+1=20$. Nhân mỗi điểm với tần số của nó rồi cộng lại:

$$\bar{x}=\frac{10+18+35+48+27+10}{20}=\frac{148}{20}=7{,}4.$$

Tần số tích luỹ là $2, 5, 10, 16, 19, 20$. Nghĩa là các giá trị thứ $6$ đến thứ $10$ bằng $7$, các giá trị thứ $11$ đến thứ $16$ bằng $8$. Do đó:

$$M_e=\frac{x_{10}+x_{11}}{2}=\frac{7+8}{2}=7{,}5,\qquad Q_1=\frac{x_5+x_6}{2}=\frac{6+7}{2}=6{,}5,\qquad Q_3=\frac{x_{15}+x_{16}}{2}=\frac{8+8}{2}=8.$$

Tần số lớn nhất là $6$, ứng với điểm $8$, nên $M_o=8$.

Vậy $\bar{x}=7{,}4$, $M_e=7{,}5$, $Q_1=6{,}5$, $Q_3=8$, $M_o=8$.
:::

## Ảnh hưởng của giá trị bất thường

Ở trên ta có nói số trung bình cộng "nghe" thấy mọi giá trị. Ví dụ sau cho thấy điều đó có thể gây hiểu lầm thế nào, và vì sao lúc ấy trung vị đáng tin hơn.

:::example Một giá trị quá lớn
Tiền tiêu vặt hằng tháng của bảy học sinh (nghìn đồng): $50, 60, 60, 70, 80, 90, 500$. So sánh $\bar{x}$ và $M_e$ khi có và khi không có giá trị $500$.

**Lời giải.** Với cả bảy giá trị:

$$\bar{x}=\frac{910}{7}=130,\qquad M_e=70.$$

Bỏ giá trị $500$, còn sáu giá trị:

$$\bar{x}=\frac{410}{6}\approx68{,}33,\qquad M_e=\frac{60+70}{2}=65.$$

Vậy một giá trị bất thường làm số trung bình cộng tăng khoảng $62$ nghìn đồng, còn trung vị chỉ tăng $5$ nghìn đồng. Với cả bảy bạn, $130$ nghìn đồng lớn hơn tiền của sáu bạn, nên trung vị $70$ mô tả "bạn điển hình" tốt hơn.

![Một giá trị ngoại lai kéo trung bình đi xa. Tiền tiêu vặt, đơn vị nghìn đồng; hai hình dùng cùng thang đo.](/assets/img/lemonmath80/vi/LM-053-g10-central-tendency.svg)

:::

:::tip Nên dùng số đặc trưng nào
Không có số nào tốt nhất trong mọi trường hợp. Trước khi chọn, bạn tự hỏi: số liệu có giá trị nào bất thường không, và mình muốn trả lời câu hỏi gì?

- Số trung bình cộng: dữ liệu không có giá trị bất thường, khi mọi giá trị đều quan trọng (tổng, ngân sách).
- Trung vị: dữ liệu có giá trị bất thường hoặc lệch hẳn về một phía (lương, giá nhà).
- Mốt: dữ liệu không phải số, hoặc khi cần giá trị gặp nhiều nhất (cỡ áo cần nhập nhiều nhất).
- Tứ phân vị: cho biết số liệu trải ra quanh trung vị thế nào (bài sau).
:::

:::warning Những sai lầm thường gặp
Ba lỗi dưới đây gặp rất thường xuyên, kể cả ở bạn đã hiểu bài. Phần lớn chỉ vì vội, nên làm chậm một nhịp là tránh được.

- **Sai:** trung vị của $3, 9, 4, 7, 1, 6$ là $\dfrac{4+7}{2}=5{,}5$. **Vì sao sai:** chưa sắp xếp số liệu. **Đúng:** sắp xếp $1, 3, 4, 6, 7, 9$ rồi lấy $\dfrac{4+6}{2}=5$.
- **Sai:** với $4, 5, 6, 6, 7, 7, 7, 8, 9, 9, 10$, lấy nửa trên là $7, 7, 8, 9, 9, 10$ và $Q_3=8{,}5$. **Vì sao sai:** $n$ lẻ thì trung vị (giá trị thứ $6$) không thuộc nửa nào. **Đúng:** nửa trên là $7, 8, 9, 9, 10$, nên $Q_3=9$.
- **Sai:** nói "mốt bằng $6$" vì điểm $8$ có tần số $6$. **Vì sao sai:** mốt là giá trị, không phải tần số. **Đúng:** $M_o=8$.
:::

## Thuật ngữ

:::terms
- số trung bình cộng | mean
- trung vị | median
- tứ phân vị | quartile
- mốt | mode
- tần số | frequency
- tần số tích luỹ | cumulative frequency
- bảng tần số | frequency table
- giá trị bất thường | outlier
- mẫu số liệu | data set
:::

## Tóm tắt

- $\bar{x}=\dfrac{x_1+\cdots+x_n}{n}$; với bảng tần số $\bar{x}=\dfrac{n_1x_1+\cdots+n_kx_k}{n}$. Đó là điểm cân bằng: tổng các độ chênh bằng $0$.
- Sắp xếp trước. $M_e=Q_2$ là giá trị giữa ($n$ lẻ) hoặc trung bình hai giá trị giữa ($n$ chẵn).
- $Q_1$, $Q_3$ là trung vị của nửa dưới, nửa trên; $n$ lẻ thì bỏ trung vị ra trước khi chia đôi.
- Mốt là giá trị có tần số lớn nhất.
- Giá trị bất thường kéo $\bar{x}$ đi xa, còn $M_e$ gần như không đổi.

Nhớ lại ba bạn trong tổ ở đầu bài: không ai sai cả, vì mỗi số đặc trưng trả lời một câu hỏi riêng. Lần sau gặp một con số "trung bình" trên báo hay trong lớp, bạn thử hỏi thêm: đây là trung bình, trung vị hay mốt, và nó có bị một giá trị bất thường kéo lệch không?

## Luyện tập

**Gợi ý cho bài đầu.** Để tính trung bình, bạn chia tổng cho số nào?

:::exercise
a) Tìm số trung bình cộng của $6, 8, 9, 10, 12$.

b) Tìm trung vị của $3, 9, 4, 7, 1, 6$.

::hint
**Kiến thức:** $\bar{x}$ là tổng chia số giá trị; trung vị cần số liệu đã sắp xếp.

**Gợi ý các bước:**
1. a) Cộng năm số rồi chia cho $5$.
2. b) Sắp xếp sáu số, lấy trung bình hai số giữa.

::solution
a) Số trung bình cộng của $n$ số là tổng các số chia cho $n$. Với $5$ số đã cho, ta có
$$\bar{x}=\frac{6+8+9+10+12}{5}=\frac{45}{5}=9.$$

b) Sắp xếp các số theo thứ tự không giảm: $1, 3, 4, 6, 7, 9$. Mẫu có $n=6$ số (chẵn) nên trung vị là trung bình cộng của hai giá trị chính giữa, là giá trị thứ $3$ và thứ $4$:
$$M_e=\frac{4+6}{2}=5.$$

Vậy số trung bình cộng của $6, 8, 9, 10, 12$ bằng $9$, và trung vị của $3, 9, 4, 7, 1, 6$ bằng $5$.

**Đáp số.** a) $9$; b) $5$.
:::

:::exercise
a) Tìm mốt của $2, 3, 3, 5, 5, 5, 7$.

b) Một cửa hàng ghi cỡ áo bán được trong ngày: M, L, S, M, XL, M, L, M, S, L. Tìm mốt. Có thể tính số trung bình cộng của dữ liệu này không?

::hint
**Kiến thức:** mốt là giá trị có tần số lớn nhất; số trung bình cộng chỉ tính được cho dữ liệu là số.

**Gợi ý các bước:**
1. Đếm số lần xuất hiện của từng giá trị.
2. Chọn giá trị xuất hiện nhiều nhất.

::solution
a) Mốt là giá trị xuất hiện nhiều lần nhất. Trong dãy $2, 3, 3, 5, 5, 5, 7$: số $2$ xuất hiện một lần, số $3$ hai lần, số $5$ ba lần, số $7$ một lần. Số $5$ xuất hiện nhiều nhất nên $M_o=5$.

b) Lập bảng tần số của $10$ cỡ áo đã ghi: S xuất hiện $2$ lần, M xuất hiện $4$ lần, L xuất hiện $3$ lần, XL xuất hiện $1$ lần (kiểm tra: $2+4+3+1=10$). Tần số lớn nhất là $4$, ứng với cỡ M nên mốt là cỡ M.

Cỡ áo là dữ liệu không phải số, nên không thể cộng các giá trị rồi chia cho số lượng; do đó không tính được số trung bình cộng của dữ liệu này.

Vậy mốt của dãy ở ý a) là $5$; mốt của cỡ áo là M, và không tính được số trung bình cộng của dữ liệu cỡ áo.

**Đáp số.** a) $M_o=5$; b) $M_o=\text{M}$; không tính được số trung bình cộng.
:::

:::exercise
Tìm $M_e$, $Q_1$, $Q_3$ của mỗi mẫu số liệu:

a) $2, 4, 5, 7, 8, 10, 11, 13, 15$;

b) $3, 4, 6, 7, 9, 10, 12, 13, 15, 16, 18, 20$.

::hint
**Kiến thức:** $Q_1$, $Q_3$ là trung vị của nửa dưới và nửa trên; $n$ lẻ thì bỏ trung vị ra.

**Gợi ý các bước:**
1. Đếm $n$ và tìm trung vị.
2. Chia hai nửa, tìm trung vị mỗi nửa.

::solution
Ta dùng quy ước: $M_e$ là trung vị của cả mẫu; $Q_1$ là trung vị của nửa dưới và $Q_3$ là trung vị của nửa trên. Khi $n$ lẻ, nửa dưới và nửa trên không chứa trung vị $M_e$. Cả hai mẫu đã được sắp xếp tăng dần.

a) Mẫu có $n=9$ (lẻ) nên $M_e$ là giá trị thứ $5$, tức $M_e=8$.

Nửa dưới là $2, 4, 5, 7$ (gồm $4$ số), nên $Q_1=\dfrac{4+5}{2}=4{,}5$.

Nửa trên là $10, 11, 13, 15$ (gồm $4$ số), nên $Q_3=\dfrac{11+13}{2}=12$.

b) Mẫu có $n=12$ (chẵn) nên $M_e$ là trung bình cộng của giá trị thứ $6$ và thứ $7$: $M_e=\dfrac{10+12}{2}=11$.

Nửa dưới là $3, 4, 6, 7, 9, 10$ (gồm $6$ số), nên $Q_1=\dfrac{6+7}{2}=6{,}5$.

Nửa trên là $12, 13, 15, 16, 18, 20$ (gồm $6$ số), nên $Q_3=\dfrac{15+16}{2}=15{,}5$.

Vậy ở ý a) $M_e=8$, $Q_1=4{,}5$, $Q_3=12$; ở ý b) $M_e=11$, $Q_1=6{,}5$, $Q_3=15{,}5$.

**Đáp số.** a) $M_e=8$, $Q_1=4{,}5$, $Q_3=12$; b) $M_e=11$, $Q_1=6{,}5$, $Q_3=15{,}5$.
:::

:::exercise
Bảng cho số quyển sách đã đọc trong tháng của $22$ học sinh. Tìm $\bar{x}$ (làm tròn đến hàng phần trăm), $M_e$ và mốt.

| Số sách | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Số học sinh | 3 | 5 | 8 | 4 | 2 |

::hint
**Kiến thức:** $\bar{x}=\dfrac{\sum n_ix_i}{n}$; dùng tần số tích luỹ để tìm giá trị đứng giữa.

**Gợi ý các bước:**
1. Tính tổng $n_ix_i$.
2. Lập tần số tích luỹ, tìm giá trị thứ $11$ và thứ $12$.

::solution
Tổng số học sinh là $3+5+8+4+2=22$.

Số trung bình cộng được tính bằng tổng (giá trị nhân tần số) chia cho $22$:
$$\bar{x}=\frac{1\cdot3+2\cdot5+3\cdot8+4\cdot4+5\cdot2}{22}=\frac{3+10+24+16+10}{22}=\frac{63}{22}\approx2{,}86.$$

Mẫu có $n=22$ (chẵn) nên trung vị là trung bình cộng của giá trị thứ $11$ và thứ $12$. Tần số tích luỹ ứng với $1, 2, 3, 4, 5$ quyển lần lượt là $3, 8, 16, 20, 22$. Các giá trị từ thứ $9$ đến thứ $16$ đều bằng $3$ (vì $8<9$ và $16\ge16$), nên giá trị thứ $11$ và thứ $12$ đều bằng $3$. Do đó
$$M_e=\frac{3+3}{2}=3.$$

Tần số lớn nhất là $8$, ứng với $3$ quyển, nên mốt là $3$.

Vậy $\bar{x}\approx2{,}86$ quyển, $M_e=3$ quyển và mốt là $3$ quyển.

**Đáp số.** $\bar{x}\approx2{,}86$; $M_e=3$; $M_o=3$.
:::

:::exercise
Cho mẫu số liệu $5, 7, 7, 8, 9, 10, 10, 10, 12$. Mỗi khẳng định sau đúng hay sai?

a) Số trung bình cộng bằng $8$.

b) Trung vị bằng $9$.

c) Tứ phân vị thứ nhất $Q_1=7$.

d) Nếu thêm giá trị $30$ vào mẫu thì trung vị thay đổi nhiều hơn số trung bình cộng.

::hint
**Kiến thức:** định nghĩa $\bar{x}$, $M_e$, $Q_1$; ảnh hưởng của giá trị bất thường.

**Gợi ý các bước:**
1. Tính tổng và $\bar{x}$.
2. $n=9$: tìm $M_e$, rồi nửa dưới $4$ giá trị.
3. Với $n=10$ sau khi thêm $30$, tính lại $\bar{x}$ và $M_e$.

::solution
Mẫu số liệu $5, 7, 7, 8, 9, 10, 10, 10, 12$ đã được sắp xếp tăng dần và có $n=9$ giá trị.

a) **Sai.** Tổng các giá trị là $5+7+7+8+9+10+10+10+12=78$, nên $\bar{x}=\dfrac{78}{9}\approx8{,}67$, khác $8$.

b) **Đúng.** Vì $n=9$ là số lẻ nên trung vị là giá trị thứ $5$, bằng $9$.

c) **Đúng.** Nửa dưới (không chứa trung vị) là $5, 7, 7, 8$, nên $Q_1=\dfrac{7+7}{2}=7$.

d) **Sai.** Sau khi thêm $30$, mẫu là $5, 7, 7, 8, 9, 10, 10, 10, 12, 30$ gồm $10$ giá trị. Trung vị mới là $M_e=\dfrac{9+10}{2}=9{,}5$, tăng $9{,}5-9=0{,}5$. Số trung bình cộng mới là $\bar{x}=\dfrac{78+30}{10}=\dfrac{108}{10}=10{,}8$, tăng khoảng $10{,}8-8{,}67\approx2{,}13$. Trung vị tăng ít hơn số trung bình cộng nên khẳng định "trung vị thay đổi nhiều hơn" là sai.

Vậy các mệnh đề b), c) đúng; các mệnh đề a), d) sai.

**Đáp số.** a) Sai; b) Đúng; c) Đúng; d) Sai.
:::

:::exercise
Một lớp có $20$ bạn nữ với điểm trung bình $7{,}0$ và $10$ bạn nam với điểm trung bình $8{,}5$. Tính điểm trung bình của cả lớp.

::hint
**Kiến thức:** tổng điểm của một nhóm bằng số người nhân điểm trung bình.

**Gợi ý các bước:**
1. Tính tổng điểm của nữ và của nam.
2. Chia tổng cho $30$.

::solution
Điểm trung bình của cả lớp bằng tổng điểm của cả lớp chia cho tổng số học sinh.

Tổng điểm của $20$ bạn nữ là $20\cdot7=140$. Tổng điểm của $10$ bạn nam là $10\cdot8{,}5=85$. Cả lớp có $20+10=30$ học sinh. Do đó
$$\bar{x}=\frac{20\cdot7+10\cdot8{,}5}{30}=\frac{140+85}{30}=\frac{225}{30}=7{,}5.$$

Vậy điểm trung bình của cả lớp là $7{,}5$.

*Nhận xét.* Không được lấy $\dfrac{7+8{,}5}{2}=7{,}75$, vì hai nhóm có số người khác nhau nên phải tính theo tổng điểm và tổng số người.

**Đáp số.** $7{,}5$.
:::

:::exercise
Lương tháng (triệu đồng) của bảy nhân viên một cửa hàng nhỏ là $12, 13, 14, 15, 16, 17, 90$ (số $90$ là lương của chủ cửa hàng). Tính số trung bình cộng và trung vị. Một bạn muốn biết "một nhân viên ở đây thường được trả bao nhiêu"; nên dùng số nào?

::hint
**Kiến thức:** giá trị bất thường kéo số trung bình cộng nhưng ít ảnh hưởng tới trung vị.

**Gợi ý các bước:**
1. Tính $\bar{x}$ và $M_e$.
2. So sánh mỗi số với phần lớn các giá trị.

::solution
Gọi $\bar{x}$ (triệu đồng) là số trung bình cộng và $M_e$ (triệu đồng) là trung vị của lương bảy người.

Tổng lương là $12+13+14+15+16+17+90=177$ (triệu đồng), nên
$$\bar{x}=\frac{177}{7}\approx25{,}29.$$

Bảy giá trị đã được sắp xếp tăng dần; $n=7$ là số lẻ nên trung vị là giá trị thứ $4$, tức $M_e=15$.

Sáu trong bảy người nhận dưới $18$ triệu đồng (từ $12$ đến $17$ triệu đồng), nhưng số trung bình cộng $25{,}29$ lớn hơn cả sáu mức lương đó, vì bị kéo lên bởi giá trị rất lớn $90$ của chủ cửa hàng. Vì vậy $25{,}29$ không đại diện cho ai trong bảy người. Trung vị $15$ không bị giá trị bất thường này làm lệch nên phản ánh đúng mức lương thường gặp.

Vậy số trung bình cộng khoảng $25{,}29$ triệu đồng, trung vị bằng $15$ triệu đồng; để biết một nhân viên ở đây thường được trả bao nhiêu, nên dùng trung vị.

**Đáp số.** $\bar{x}\approx25{,}29$ triệu đồng, $M_e=15$ triệu đồng; nên dùng trung vị.
:::

:::exercise Thử thách
Bảy số có trung bình cộng bằng $10$. Bỏ đi một số thì trung bình cộng của sáu số còn lại bằng $9$. Số bị bỏ đi là số nào?

::hint
**Kiến thức:** tổng $=$ số giá trị $\times$ trung bình.

**Gợi ý các bước:**
1. Tính tổng bảy số và tổng sáu số.
2. Lấy hiệu.

::solution
Gọi $a$ là số bị bỏ đi.

Bảy số có trung bình cộng bằng $10$ nên tổng của chúng là $7\cdot10=70$.

Sáu số còn lại có trung bình cộng bằng $9$ nên tổng của chúng là $6\cdot9=54$.

Tổng bảy số bằng tổng sáu số còn lại cộng với số bị bỏ đi, nên $70=54+a$. Suy ra $a=70-54=16$.

Kiểm tra: bỏ số $16$ khỏi bảy số thì còn tổng $70-16=54$, trung bình cộng của sáu số còn lại là $\dfrac{54}{6}=9$ (đúng).

Vậy số bị bỏ đi là $16$.

**Đáp số.** $16$.
:::

:::exercise Thử thách
Một mẫu gồm $5$ số nguyên dương có số trung bình cộng bằng $6$, trung vị bằng $5$, mốt duy nhất bằng $3$ và giá trị lớn nhất bằng $11$. Tìm mẫu số liệu đó.

::hint
**Kiến thức:** với $5$ giá trị đã sắp xếp $a\le b\le c\le d\le e$, trung vị là $c$.

**Gợi ý các bước:**
1. Viết $c=5$, $e=11$ và tổng bằng $30$.
2. Mốt duy nhất là $3$: số $3$ phải xuất hiện ít nhất hai lần, mà chỉ có $a$, $b$ nhỏ hơn $5$.
3. Tìm $d$ từ tổng.

::solution
Gọi mẫu số liệu, sắp xếp tăng dần, là $a\le b\le c\le d\le e$ (các số nguyên dương).

Trung vị bằng $5$ nên $c=5$. Giá trị lớn nhất bằng $11$ nên $e=11$. Số trung bình cộng bằng $6$ nên tổng năm số là $5\cdot6=30$.

Mốt duy nhất bằng $3$ nên số $3$ phải xuất hiện ít nhất hai lần (nếu mọi giá trị chỉ xuất hiện một lần thì không có mốt duy nhất). Vì $3<5=c$ và các số đứng sau $c$ đều không nhỏ hơn $5$, nên các số bằng $3$ chỉ có thể là $a$ và $b$. Do đó $a=b=3$.

Khi đó
$$d=30-3-3-5-11=8.$$

Kiểm tra: $5\le d=8\le11$ (đúng thứ tự). Mẫu $3, 3, 5, 8, 11$ có trung bình cộng $\dfrac{30}{5}=6$, trung vị $5$, giá trị lớn nhất $11$; số $3$ xuất hiện hai lần còn mỗi giá trị khác chỉ xuất hiện một lần, nên mốt duy nhất là $3$.

Vậy mẫu số liệu cần tìm là $3, 3, 5, 8, 11$.

**Đáp số.** $3, 3, 5, 8, 11$.
:::

:::exercise
(Ôn lại [Bất phương trình bậc nhất hai ẩn](lesson:linear-inequality-two-variables).) Bình đã có bốn bài kiểm tra được $6, 7, 8, 7$. Còn hai bài nữa, được $x$ và $y$ điểm. Viết điều kiện để điểm trung bình của sáu bài ít nhất là $7{,}5$. Cặp điểm $(8; 9)$ và $(10; 6)$ có thoả mãn không?

::hint
**Kiến thức:** tổng $=$ số bài $\times$ trung bình; một điều kiện dạng $ax+by\ge c$ là bất phương trình bậc nhất hai ẩn.

**Gợi ý các bước:**
1. Viết $\dfrac{28+x+y}{6}\ge7{,}5$.
2. Rút gọn thành bất phương trình theo $x, y$.
3. Thay hai cặp số.

::solution
Gọi $x$ và $y$ là điểm của hai bài kiểm tra còn lại (thang điểm $10$, tức $0\le x, y\le10$).

Bốn bài đã có $6, 7, 8, 7$ với tổng $6+7+8+7=28$. Điểm trung bình của sáu bài ít nhất là $7{,}5$ khi
$$\frac{6+7+8+7+x+y}{6}\ge7{,}5.$$

Nhân hai vế với $6>0$ (giữ nguyên chiều bất đẳng thức), ta được $28+x+y\ge45$, suy ra
$$x+y\ge17.$$

Kiểm tra từng cặp điểm:

- Với $(8; 9)$: $8+9=17$ và $17\ge17$ đúng, nên cặp này thoả mãn.
- Với $(10; 6)$: $10+6=16$ và $16\ge17$ sai, nên cặp này không thoả mãn.

Vậy điều kiện là $x+y\ge17$ (với $0\le x, y\le10$); cặp $(8; 9)$ thoả mãn, cặp $(10; 6)$ không thoả mãn.

**Đáp số.** $x+y\ge17$ (với $0\le x, y\le10$); $(8; 9)$ thoả mãn, $(10; 6)$ không thoả mãn.
:::

## Kiểm tra mini

:::warmup
? Số trung bình của $2, 4, 6, 8$ là bao nhiêu?
= $\dfrac{20}{4}=5$.
? Trung vị của $3, 7, 1, 9, 5$ là bao nhiêu?
= Sắp xếp thành $1, 3, 5, 7, 9$; số ở giữa là $5$.
? Mốt của $2, 3, 3, 5, 3, 2$ là bao nhiêu?
= $3$, giá trị xuất hiện nhiều nhất (ba lần).
:::

:::quiz
::mc NB
Số trung bình cộng của mẫu số liệu $2, 5, 6, 9, 13$ là
A. $6$.
B. $7$.
C. $8{,}75$.
D. $35$.
::key B
Tổng bằng $35$, có $5$ giá trị nên $\bar x=\dfrac{35}{5}=7$. Phương án A là trung vị, C là chia nhầm cho $4$, D là tổng chưa chia.

::mc NB
Trung vị của mẫu số liệu $9, 2, 13, 4, 6, 15$ là
A. $6$.
B. $8{,}5$.
C. $7{,}5$.
D. $9$.
::key C
Sắp xếp: $2, 4, 6, 9, 13, 15$. Có $6$ giá trị nên $M_e=\dfrac{6+9}{2}=7{,}5$. Phương án B lấy hai số ở giữa khi chưa sắp xếp ($13$ và $4$).

::mc NB
Trong một tháng, một cửa hàng bán được $5$ đôi giày cỡ $36$, $9$ đôi cỡ $37$, $14$ đôi cỡ $38$, $8$ đôi cỡ $39$ và $3$ đôi cỡ $40$. Mốt của mẫu số liệu cỡ giày là
A. $14$.
B. $37$.
C. $40$.
D. $38$.
::key D
Mốt là giá trị có tần số lớn nhất: cỡ $38$ (bán $14$ đôi). Phương án A nhầm mốt với tần số.

::mc TH
Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu $1, 3, 4, 6, 7, 8, 9, 11, 12$ là
A. $3{,}5$.
B. $4$.
C. $3$.
D. $10$.
::key A
$n=9$ lẻ, $M_e=7$. Bỏ $7$ ra, nửa dưới là $1, 3, 4, 6$ nên $Q_1=\dfrac{3+4}{2}=3{,}5$. Phương án B tính cả $7$ vào nửa dưới; D là $Q_3$.

::tf NB NB TH VD
Cho mẫu số liệu $3, 5, 5, 6, 8, 9, 20$.
a) Số trung bình cộng bằng $8$.
b) Trung vị bằng $6$.
c) Tứ phân vị thứ ba là $Q_3=8{,}5$.
d) Nếu bỏ giá trị $20$ thì số trung bình cộng giảm ít hơn $1$.
::key Đ Đ S S
a) Đúng: $\bar x=\dfrac{56}{7}=8$. b) Đúng: giá trị thứ $4$ là $6$. c) Sai: nửa trên (không tính $6$) là $8, 9, 20$ nên $Q_3=9$. d) Sai: còn lại $\bar x=\dfrac{36}{6}=6$, giảm $2$.

::sa VD
Trong một nhóm $20$ học sinh, có $4$ bạn được $6$ điểm, $6$ bạn được $7$ điểm, $7$ bạn được $8$ điểm và $3$ bạn được $9$ điểm. Tính điểm trung bình của nhóm.
::key 7,45
$\bar x=\dfrac{4\cdot6+6\cdot7+7\cdot8+3\cdot9}{20}=\dfrac{149}{20}=7{,}45$.

::sa VD
Một nhóm $12$ bạn có tuổi trung bình là $15$. Khi cô giáo vào nhóm, tuổi trung bình của cả $13$ người là $17$. Cô giáo bao nhiêu tuổi?
::key 41
Tổng tuổi của $12$ bạn là $12\cdot15=180$, của $13$ người là $13\cdot17=221$. Vậy cô giáo $221-180=41$ tuổi.
:::

:::quiz Tìm lỗi sai
::mc TH
Xét $2,4,9$.
Bước 1. $2+4+9=15$.
Bước 2. $\bar{x}=15/2$.
Bước 3. $M_e=4$.
Bước 4. $9-2=7$.
Lời giải trên sai từ bước nào?
A. Bước 1.
B. Bước 2.
C. Bước 3.
D. Bước 4.
::key B
Kiểm tra lại bằng nhận xét $n=3$.

Bước 2 sai. Viết đúng là $\bar{x}=15/3=5$.
:::

:::story
Trước mặt bạn là một bảng ghi chép dài kín số. Bạn có một phút để chỉ cho người khác thấy điều quan trọng nhất. Bạn sẽ đọc lần lượt từng dòng, khoanh một con số hay vẽ một hình?

Florence Nightingale đã gặp một vấn đề như thế khi tìm hiểu tình trạng sức khoẻ của binh lính trong chiến tranh Crimea. Bà thu thập và phân tích dữ liệu về những người đã mất. Trong đó có một câu chuyện rất buồn mà những dãy số dài dễ che khuất. Nhiều người qua đời vì bệnh tật có thể phòng tránh.

Ở một biểu đồ nổi tiếng của bà, mỗi tháng chiếm một phần hình tròn giống như một miếng quạt. Những màu khác nhau cho biết các nhóm nguyên nhân. Điều dễ bỏ lỡ là diện tích phần được tô mới biểu thị độ lớn của số liệu. Nếu chỉ nhìn xem miếng quạt vươn xa đến đâu, mắt mình có thể đánh lừa mình.

Bạn thử vẽ hai hình quạt có cùng góc ở tâm, bán kính hình sau gấp đôi hình trước. Theo công thức diện tích, phần giấy cần tô ở hình sau nhiều gấp bốn lần. Một lựa chọn khi vẽ có thể thay đổi hẳn cảm giác của người đọc.

Giờ hãy nghĩ đến bảng thời gian đi học của lớp. Một con số trung bình có cho biết hôm nào trời mưa khiến nhiều bạn đến muộn không? Khi học các số đặc trưng, bạn hãy tập hỏi cả điều dữ liệu kể được và điều còn ẩn phía sau.

<small>Nguồn · [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Nightingale/) · [Royal Society](https://royalsociety.org/blog/2021/08/depicting-data/)</small>
:::
