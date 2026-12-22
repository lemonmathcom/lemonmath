---
title: "Mẫu số liệu ghép nhóm: số đo độ phân tán"
slug: mau-so-lieu-ghep-nhom-so-do-do-phan-tan-lop-12
grade: 12
chapter: grouped-spread
description: "Toán lớp 12 • Mẫu số liệu ghép nhóm: số đo độ phân tán. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Hai mẫu điện thoại cùng có thời lượng pin trải từ nhóm 8–10 giờ đến nhóm 16–18 giờ. Nếu muốn pin dùng được ổn định giữa các máy, bạn chọn mẫu nào?

Hai mẫu có cùng khoảng giá trị vẫn có thể khác nhau rất nhiều về độ ổn định. Cẩm nang này giúp bạn đo độ phân tán của số liệu ghép nhóm bằng khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn.

## Kiến thức cần nhớ

:::definition Khoảng biến thiên
Khoảng biến thiên của mẫu số liệu ghép nhóm là
$$R=u_{k+1}-u_1,$$
tức là đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu.
:::

:::theorem Tứ phân vị của mẫu số liệu ghép nhóm
Gọi $[u_m; u_{m+1})$ là **nhóm đầu tiên có tần số tích luỹ lớn hơn hoặc bằng $\frac n4$**, $n_m$ là tần số của nó và $C=n_1+\cdots+n_{m-1}$ là tần số tích luỹ của các nhóm đứng trước. Khi đó
$$Q_1=u_m+\frac{\frac n4-C}{n_m}\cdot(u_{m+1}-u_m).$$
$Q_3$ tính giống hệt, chỉ thay $\frac n4$ bằng $\frac{3n}{4}$ (và chọn nhóm theo $\frac{3n}{4}$).
:::

:::definition Khoảng tứ phân vị
Khoảng tứ phân vị của mẫu số liệu ghép nhóm là $\Delta_Q=Q_3-Q_1$. Khoảng từ $Q_1$ đến $Q_3$ chứa khoảng một nửa số liệu nằm ở giữa; $\Delta_Q$ càng nhỏ thì phần giữa của số liệu càng tập trung.
:::

:::definition Phương sai và độ lệch chuẩn
Phương sai của mẫu số liệu ghép nhóm là
$$s^2=\frac{1}{n}\left[n_1(x_1-\bar{x})^2+n_2(x_2-\bar{x})^2+\cdots+n_k(x_k-\bar{x})^2\right].$$
Độ lệch chuẩn là $s=\sqrt{s^2}$. Phương sai cũng tính được bằng công thức
$$s^2=\frac{1}{n}\left(n_1x_1^2+n_2x_2^2+\cdots+n_kx_k^2\right)-\bar{x}^2.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Khoảng biến thiên và khoảng tứ phân vị

Bạn dùng dạng này khi cần một con số cho biết dữ liệu trải rộng đến đâu, và khoảng tứ phân vị ít bị giá trị bất thường làm lệch.

:::example
Số giờ tập thể dục mỗi tuần của $30$ học sinh được cho trong bảng.

| Số giờ | $[0; 2)$ | $[2; 4)$ | $[4; 6)$ | $[6; 8)$ | $[8; 10)$ |
|---|---|---|---|---|---|
| Số học sinh | $3$ | $7$ | $10$ | $6$ | $4$ |

Mỗi khẳng định sau đúng hay sai?

a) Khoảng biến thiên của mẫu số liệu bằng $10$.

b) Tứ phân vị thứ nhất thuộc nhóm $[2; 4)$.

c) $Q_3\approx6{,}83$.

d) Khoảng tứ phân vị lớn hơn $4$.

**Kiến thức:** $R=u_{k+1}-u_1$; nhóm chứa $Q_1$ là nhóm đầu tiên có tần số tích luỹ $\ge\frac n4$.

**Các bước gợi ý**
1. Tần số tích luỹ: $3$, $10$, $20$, $26$, $30$; $\frac n4=7{,}5$, $\frac{3n}{4}=22{,}5$.
2. Tính $Q_1$, $Q_3$ rồi $\Delta_Q$.

**Lời giải**

Cỡ mẫu là $n=3+7+10+6+4=30$. Tần số tích luỹ là $3$, $10$, $20$, $26$, $30$.

a) **Đúng.** Khoảng biến thiên bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $R=10-0=10$.

b) **Đúng.** Ta có $\dfrac n4=7{,}5$ và $3<7{,}5\le10$ nên $Q_1$ thuộc nhóm $[2; 4)$. Cụ thể,
$$Q_1=2+\frac{7{,}5-3}{7}\cdot2=\frac{23}{7}\approx3{,}29.$$

c) **Đúng.** Ta có $\dfrac{3n}{4}=22{,}5$ và $20<22{,}5\le26$ nên $Q_3$ thuộc nhóm $[6; 8)$. Do đó
$$Q_3=6+\frac{22{,}5-20}{6}\cdot2=\frac{41}{6}\approx6{,}83.$$

d) **Sai.** Khoảng tứ phân vị là
$$\Delta_Q=Q_3-Q_1=\frac{41}{6}-\frac{23}{7}=\frac{287-138}{42}=\frac{149}{42}\approx3{,}55.$$
Vì $3{,}55<4$ nên $\Delta_Q$ không lớn hơn $4$.

Vậy các mệnh đề a), b), c) đúng; mệnh đề d) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Đúng; d) Sai.
:::

### Dạng 2. Phương sai và độ lệch chuẩn

Phương sai và độ lệch chuẩn đo mức các giá trị lệch khỏi số trung bình, nên độ lệch chuẩn càng nhỏ thì dữ liệu càng ổn định.

:::example
Hai đơn vị giao hàng P và Q ghi lại thời gian giao (phút) của $40$ đơn hàng mỗi bên.

| Thời gian (phút) | $[20; 25)$ | $[25; 30)$ | $[30; 35)$ | $[35; 40)$ | $[40; 45)$ |
|---|---|---|---|---|---|
| Đơn vị P | $2$ | $10$ | $16$ | $10$ | $2$ |
| Đơn vị Q | $8$ | $8$ | $8$ | $8$ | $8$ |

Tính thời gian trung bình và độ lệch chuẩn của mỗi đơn vị. Đơn vị nào giao hàng đúng hẹn ổn định hơn?

**Kiến thức:** cùng trung bình thì $s$ nhỏ hơn nghĩa là ổn định hơn.

**Các bước gợi ý**
1. Trung điểm $22{,}5$; $27{,}5$; …; $42{,}5$. Cả hai bảng đối xứng quanh $32{,}5$.
2. Các độ lệch là $-10$, $-5$, $0$, $5$, $10$.

**Lời giải**

Giá trị đại diện của các nhóm là $22{,}5$; $27{,}5$; $32{,}5$; $37{,}5$; $42{,}5$ (phút). Mỗi đơn vị có $n=40$ đơn hàng.

Đơn vị P: số trung bình là
$$\bar{x}_P=\frac{2\cdot22{,}5+10\cdot27{,}5+16\cdot32{,}5+10\cdot37{,}5+2\cdot42{,}5}{40}=\frac{1300}{40}=32{,}5.$$

Đơn vị Q: số trung bình là
$$\bar{x}_Q=\frac{8\cdot(22{,}5+27{,}5+32{,}5+37{,}5+42{,}5)}{40}=\frac{8\cdot162{,}5}{40}=32{,}5.$$

Vậy cả hai đơn vị có thời gian giao trung bình bằng nhau, $\bar{x}=32{,}5$ phút. Các độ lệch $x_i-\bar{x}$ là $-10$, $-5$, $0$, $5$, $10$.

Phương sai và độ lệch chuẩn của đơn vị P:
$$s_P^2=\frac{2\cdot100+10\cdot25+16\cdot0+10\cdot25+2\cdot100}{40}=\frac{900}{40}=22{,}5,\qquad s_P=\sqrt{22{,}5}\approx4{,}74.$$

Phương sai và độ lệch chuẩn của đơn vị Q:
$$s_Q^2=\frac{8\cdot(100+25+0+25+100)}{40}=\frac{2000}{40}=50,\qquad s_Q=\sqrt{50}\approx7{,}07.$$

Vì $s_P<s_Q$ nên thời gian giao hàng của đơn vị P ít phân tán quanh giá trị trung bình hơn.

Vậy thời gian giao trung bình của mỗi đơn vị là $32{,}5$ phút; độ lệch chuẩn của P là khoảng $4{,}74$ phút và của Q là khoảng $7{,}07$ phút. Đơn vị P giao hàng đúng hẹn ổn định hơn.

**Đáp số.** Trung bình $32{,}5$ phút; $s\approx4{,}74$ (P) và $s\approx7{,}07$ (Q). Đơn vị P ổn định hơn.
:::

### Dạng 3. Lớp 12A

Bài lớp học là dịp luyện đọc bảng ghép nhóm và tính các số đo độ phân tán từ đầu đến cuối.

:::example
| Thời gian (phút) | $[0;10)$ | $[10;20)$ | $[20;30)$ | $[30;40)$ | $[40;50)$ |
|---|---|---|---|---|---|
| Số học sinh | 4 | 12 | 12 | 8 | 4 |

Tính $R$, $Q_1$, $Q_3$ và $\Delta_Q$ cho thời gian đi học của lớp 12A.

**Lời giải**

Cỡ mẫu $n=40$ và các tần số tích luỹ là $4$, $16$, $28$, $36$, $40$. Trước hết $R=50-0=50$.

Ta có $\frac n4=10$. Vì $4<10\le16$, nhóm chứa $Q_1$ là $[10; 20)$, với $C=4$, $n_m=12$:

$$Q_1=10+\frac{10-4}{12}\cdot10=10+5=15.$$

Ta có $\frac{3n}{4}=30$. Vì $28<30\le36$, nhóm chứa $Q_3$ là $[30; 40)$, với $C=28$, $n_m=8$:

$$Q_3=30+\frac{30-28}{8}\cdot10=30+2{,}5=32{,}5.$$

Vậy $R=50$ phút, $Q_1=15$, $Q_3=32{,}5$ và $\Delta_Q=32{,}5-15=17{,}5$ phút. Khoảng một nửa số học sinh lớp 12A mất từ $15$ đến $32{,}5$ phút để đến trường.
:::

### Dạng 4. Thời gian ngủ của học sinh

Thời gian ngủ của học sinh là ví dụ gần gũi để so sánh độ phân tán của hai nhóm.

:::example
Thời gian ngủ mỗi đêm (giờ) của $40$ học sinh được ghép nhóm như sau. Tính $\bar{x}$, $s^2$ và $s$.

| Thời gian (giờ) | $[4; 5)$ | $[5; 6)$ | $[6; 7)$ | $[7; 8)$ | $[8; 9)$ |
|---|---|---|---|---|---|
| Số học sinh | $2$ | $6$ | $14$ | $12$ | $6$ |

**Lời giải**

Giá trị đại diện là trung điểm mỗi nhóm. Ta lập bảng tính:

| Nhóm | $x_i$ | $n_i$ | $n_ix_i$ | $n_ix_i^2$ |
|---|---|---|---|---|
| $[4; 5)$ | $4{,}5$ | $2$ | $9$ | $40{,}5$ |
| $[5; 6)$ | $5{,}5$ | $6$ | $33$ | $181{,}5$ |
| $[6; 7)$ | $6{,}5$ | $14$ | $91$ | $591{,}5$ |
| $[7; 8)$ | $7{,}5$ | $12$ | $90$ | $675$ |
| $[8; 9)$ | $8{,}5$ | $6$ | $51$ | $433{,}5$ |
| Tổng | | $40$ | $274$ | $1922$ |

Chia hai tổng cuối cho $n=40$:

$$\bar{x}=\frac{274}{40}=6{,}85,\qquad s^2=\frac{1922}{40}-6{,}85^2=48{,}05-46{,}9225=1{,}1275,\qquad s\approx1{,}06.$$

Vậy trung bình mỗi bạn ngủ $6{,}85$ giờ, với độ lệch chuẩn khoảng $1{,}06$ giờ.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Sai đầu mút khi tính $R$.**

**Dễ nhầm.** Với lớp 12A, $R=40-0=40$ (lấy đầu mút trái của nhóm cuối).

**Vì sao?** Giá trị lớn nhất có thể gần $50$.

**Sửa lại.** $R=u_{k+1}-u_1=50$.
:::

:::warning
**Quên nhân với tần số.**

**Dễ nhầm.** Với máy A, $s^2=\dfrac{64+16+0+16+64}{5}=32$.

**Vì sao?** Mỗi giá trị đại diện thay cho $n_i$ túi chứ không phải một túi.

**Sửa lại.** $s^2=\dfrac{512}{50}=10{,}24$.
:::

:::warning
**Lấy $C$ gồm cả nhóm chứa tứ phân vị.** Sai: $Q_1=10+\frac{10-16}{12}\cdot10=5$, nhỏ hơn cả đầu mút $10$ của nhóm. Đúng: $C$ chỉ gồm các nhóm **đứng trước**, $C=4$, nên $Q_1=15$.
:::

:::warning
**Dùng đầu mút nhóm thay cho trung điểm.** Sai: lấy $x_1=4$ cho nhóm $[4; 5)$. Đúng: $x_1=\dfrac{4+5}{2}=4{,}5$.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Nếu cộng cùng một số vào mọi giá trị, trung bình thay đổi. Hãy dự đoán khoảng biến thiên và độ lệch chuẩn có thay đổi theo không.

### Nhận biết

:::exercise Nhận biết
Thời gian dùng điện thoại mỗi ngày (giờ) của $20$ học sinh được cho trong bảng. Tính $s^2$ và $s$ bằng công thức định nghĩa.

| Thời gian (giờ) | $[0; 4)$ | $[4; 8)$ | $[8; 12)$ | $[12; 16)$ |
|---|---|---|---|---|
| Số học sinh | $3$ | $7$ | $7$ | $3$ |

::hint
**Kiến thức:** $s^2=\dfrac1n\sum n_i(x_i-\bar{x})^2$ với $x_i$ là trung điểm.

**Các bước gợi ý**
1. Trung điểm $2$, $6$, $10$, $14$; tính $\bar{x}$.
2. Tính các độ lệch, bình phương, nhân với tần số.

::solution
Giá trị đại diện của các nhóm lần lượt là $2$, $6$, $10$, $14$ (giờ) với tần số $3$, $7$, $7$, $3$. Cỡ mẫu là $n=3+7+7+3=20$.

Số trung bình của mẫu số liệu là
$$\bar{x}=\frac{3\cdot2+7\cdot6+7\cdot10+3\cdot14}{20}=\frac{6+42+70+42}{20}=\frac{160}{20}=8.$$

Áp dụng công thức định nghĩa $s^2=\dfrac1n\sum n_i(x_i-\bar{x})^2$. Các độ lệch $x_i-\bar{x}$ lần lượt là $-6$, $-2$, $2$, $6$, nên
$$s^2=\frac{3\cdot(-6)^2+7\cdot(-2)^2+7\cdot2^2+3\cdot6^2}{20}=\frac{3\cdot36+7\cdot4+7\cdot4+3\cdot36}{20}=\frac{272}{20}=13{,}6.$$

Độ lệch chuẩn là $s=\sqrt{s^2}=\sqrt{13{,}6}\approx3{,}69$.

Vậy phương sai là $s^2=13{,}6$ và độ lệch chuẩn là $s\approx3{,}69$ giờ.
:::

:::exercise Nhận biết
Khối lượng (g) của $40$ quả táo được cho trong bảng. Tính $R$, $Q_1$, $Q_3$ và $\Delta_Q$.

| Khối lượng (g) | $[150; 160)$ | $[160; 170)$ | $[170; 180)$ | $[180; 190)$ | $[190; 200)$ |
|---|---|---|---|---|---|
| Số quả | $4$ | $10$ | $14$ | $8$ | $4$ |

::hint
**Kiến thức:** $R=u_{k+1}-u_1$; công thức $Q_1$, $Q_3$ của mẫu ghép nhóm.

**Các bước gợi ý**
1. Lập dãy tần số tích luỹ.
2. Tìm nhóm chứa vị trí $10$ và vị trí $30$.
3. Thay vào công thức.

::solution
Cỡ mẫu là $n=4+10+14+8+4=40$. Tần số tích luỹ của các nhóm là $4$, $14$, $28$, $36$, $40$.

Khoảng biến thiên là hiệu giữa đầu mút phải của nhóm cuối và đầu mút trái của nhóm đầu: $R=200-150=50$.

Với $\dfrac n4=10$: nhóm đầu tiên có tần số tích luỹ không nhỏ hơn $10$ là $[160; 170)$ (vì $4<10\le14$). Áp dụng công thức tứ phân vị thứ nhất:
$$Q_1=160+\frac{10-4}{10}\cdot10=166.$$

Với $\dfrac{3n}{4}=30$: nhóm đầu tiên có tần số tích luỹ không nhỏ hơn $30$ là $[180; 190)$ (vì $28<30\le36$). Do đó
$$Q_3=180+\frac{30-28}{8}\cdot10=182{,}5.$$

Khoảng tứ phân vị là $\Delta_Q=Q_3-Q_1=182{,}5-166=16{,}5$.

Vậy $R=50$ g, $Q_1=166$, $Q_3=182{,}5$ và $\Delta_Q=16{,}5$ g.
:::

### Thông hiểu

:::exercise Thông hiểu
Thời gian đọc sách mỗi ngày (phút) của $50$ học sinh được cho trong bảng. Tính $Q_1$, $Q_3$ và $\Delta_Q$ (làm tròn đến hàng phần trăm).

| Thời gian (phút) | $[0; 20)$ | $[20; 40)$ | $[40; 60)$ | $[60; 80)$ | $[80; 100)$ |
|---|---|---|---|---|---|
| Số học sinh | $5$ | $9$ | $16$ | $12$ | $8$ |

::hint
**Kiến thức:** vị trí của $Q_1$ là $\frac n4=12{,}5$, của $Q_3$ là $\frac{3n}{4}=37{,}5$; độ rộng nhóm là $20$.

**Các bước gợi ý**
1. Tần số tích luỹ: $5$, $14$, $30$, $42$, $50$.
2. Chọn nhóm cho mỗi vị trí và thay vào công thức.

::solution
Cỡ mẫu là $n=5+9+16+12+8=50$. Tần số tích luỹ là $5$, $14$, $30$, $42$, $50$.

Với $\dfrac n4=12{,}5$: nhóm đầu tiên có tần số tích luỹ không nhỏ hơn $12{,}5$ là $[20; 40)$ (vì $5<12{,}5\le14$). Do đó
$$Q_1=20+\frac{12{,}5-5}{9}\cdot20=20+\frac{50}{3}=\frac{110}{3}\approx36{,}67.$$

Với $\dfrac{3n}{4}=37{,}5$: nhóm đầu tiên có tần số tích luỹ không nhỏ hơn $37{,}5$ là $[60; 80)$ (vì $30<37{,}5\le42$). Do đó
$$Q_3=60+\frac{37{,}5-30}{12}\cdot20=72{,}5.$$

Khoảng tứ phân vị là $\Delta_Q=72{,}5-\dfrac{110}{3}\approx35{,}83$.

Vậy $Q_1\approx36{,}67$ phút, $Q_3=72{,}5$ phút và $\Delta_Q\approx35{,}83$ phút.
:::

:::exercise Thông hiểu
Điểm kiểm tra của $40$ học sinh được ghép nhóm như sau. Lập bảng tính và tìm $\bar{x}$, $s^2$, $s$.

| Điểm | $[4; 5)$ | $[5; 6)$ | $[6; 7)$ | $[7; 8)$ | $[8; 9)$ | $[9; 10)$ |
|---|---|---|---|---|---|---|
| Số học sinh | $2$ | $5$ | $9$ | $14$ | $7$ | $3$ |

::hint
**Kiến thức:** $s^2=\dfrac1n\sum n_ix_i^2-\bar{x}^2$.

**Các bước gợi ý**
1. Trung điểm $4{,}5$; $5{,}5$; …; $9{,}5$.
2. Tính $\sum n_ix_i$ và $\sum n_ix_i^2$.

::solution
Lập bảng tính với giá trị đại diện $x_i$ là trung điểm của mỗi nhóm:

| Nhóm | $x_i$ | $n_i$ | $n_ix_i$ | $n_ix_i^2$ |
|---|---|---|---|---|
| $[4; 5)$ | $4{,}5$ | $2$ | $9$ | $40{,}5$ |
| $[5; 6)$ | $5{,}5$ | $5$ | $27{,}5$ | $151{,}25$ |
| $[6; 7)$ | $6{,}5$ | $9$ | $58{,}5$ | $380{,}25$ |
| $[7; 8)$ | $7{,}5$ | $14$ | $105$ | $787{,}5$ |
| $[8; 9)$ | $8{,}5$ | $7$ | $59{,}5$ | $505{,}75$ |
| $[9; 10)$ | $9{,}5$ | $3$ | $28{,}5$ | $270{,}75$ |
| Tổng | | $40$ | $288$ | $2136$ |

Từ bảng, $n=40$, $\sum n_ix_i=288$ và $\sum n_ix_i^2=2136$.

Số trung bình là
$$\bar{x}=\frac{288}{40}=7{,}2.$$

Áp dụng công thức $s^2=\dfrac1n\sum n_ix_i^2-\bar{x}^2$, ta được
$$s^2=\frac{2136}{40}-7{,}2^2=53{,}4-51{,}84=1{,}56.$$

Độ lệch chuẩn là $s=\sqrt{1{,}56}\approx1{,}25$.

Vậy $\bar{x}=7{,}2$; $s^2=1{,}56$; $s\approx1{,}25$.
:::

:::exercise Thông hiểu
Một cửa hàng thử thời lượng pin (giờ) của $50$ chiếc điện thoại mỗi loại X và Y.

| Thời lượng (giờ) | $[8; 10)$ | $[10; 12)$ | $[12; 14)$ | $[14; 16)$ | $[16; 18)$ |
|---|---|---|---|---|---|
| Loại X | $3$ | $10$ | $24$ | $10$ | $3$ |
| Loại Y | $8$ | $12$ | $10$ | $12$ | $8$ |

Tính khoảng tứ phân vị của mỗi loại. Nếu khách hàng cần thời lượng pin ổn định, nên chọn loại nào?

::hint
**Kiến thức:** $\Delta_Q$ nhỏ hơn thì số liệu ở giữa tập trung hơn.

**Các bước gợi ý**
1. Vị trí $12{,}5$ và $37{,}5$; lập tần số tích luỹ cho từng loại.
2. Tính $Q_1$, $Q_3$ rồi $\Delta_Q$ cho mỗi loại và so sánh.

::solution

Hai khoảng biến thiên bằng nhau vẫn có thể che khuất sự khác biệt ở giữa bảng. Khoảng tứ phân vị cho biết nửa giữa của mỗi mẫu trải rộng đến đâu.

Mỗi loại có $n=50$ chiếc nên $\dfrac n4=12{,}5$ và $\dfrac{3n}{4}=37{,}5$.

Loại X: tần số tích luỹ là $3$, $13$, $37$, $47$, $50$. Vì $3<12{,}5\le13$ nên $Q_1$ thuộc nhóm $[10; 12)$; vì $37<37{,}5\le47$ nên $Q_3$ thuộc nhóm $[14; 16)$. Do đó
$$Q_1=10+\frac{12{,}5-3}{10}\cdot2=11{,}9,\qquad Q_3=14+\frac{37{,}5-37}{10}\cdot2=14{,}1,\qquad \Delta_Q=14{,}1-11{,}9=2{,}2.$$

Loại Y: tần số tích luỹ là $8$, $20$, $30$, $42$, $50$. Vì $8<12{,}5\le20$ nên $Q_1$ thuộc nhóm $[10; 12)$; vì $30<37{,}5\le42$ nên $Q_3$ thuộc nhóm $[14; 16)$. Do đó
$$Q_1=10+\frac{12{,}5-8}{12}\cdot2=10{,}75,\qquad Q_3=14+\frac{37{,}5-30}{12}\cdot2=15{,}25,\qquad \Delta_Q=15{,}25-10{,}75=4{,}5.$$

Hai loại có cùng khoảng biến thiên $R=18-8=10$ giờ, nên $R$ không phân biệt được. Khoảng tứ phân vị càng nhỏ thì nửa giữa của mẫu số liệu càng tập trung, tức là thời lượng pin càng ổn định. Vì $2{,}2<4{,}5$ nên $\Delta_Q$ của X nhỏ hơn nhiều.

Vậy $\Delta_Q=2{,}2$ giờ (loại X) và $\Delta_Q=4{,}5$ giờ (loại Y); khách hàng cần thời lượng pin ổn định nên chọn loại X.
:::

### Vận dụng

:::exercise Vận dụng
Cân nặng (kg) của $40$ học sinh được cho trong bảng. Tính khoảng tứ phân vị (đơn vị: kg, làm tròn đến hàng phần trăm).

| Cân nặng (kg) | $[40; 45)$ | $[45; 50)$ | $[50; 55)$ | $[55; 60)$ | $[60; 65)$ |
|---|---|---|---|---|---|
| Số học sinh | $4$ | $9$ | $15$ | $8$ | $4$ |

::hint
**Kiến thức:** công thức $Q_1$, $Q_3$; độ rộng nhóm là $5$.

**Các bước gợi ý**
1. Tần số tích luỹ: $4$, $13$, $28$, $36$, $40$.
2. Vị trí $10$ thuộc $[45; 50)$, vị trí $30$ thuộc $[55; 60)$.

::solution
Cỡ mẫu là $n=4+9+15+8+4=40$. Tần số tích luỹ là $4$, $13$, $28$, $36$, $40$.

Với $\dfrac n4=10$: vì $4<10\le13$ nên $Q_1$ thuộc nhóm $[45; 50)$. Do đó
$$Q_1=45+\frac{10-4}{9}\cdot5=\frac{145}{3}\approx48{,}33.$$

Với $\dfrac{3n}{4}=30$: vì $28<30\le36$ nên $Q_3$ thuộc nhóm $[55; 60)$. Do đó
$$Q_3=55+\frac{30-28}{8}\cdot5=56{,}25.$$

Khoảng tứ phân vị là
$$\Delta_Q=Q_3-Q_1=56{,}25-\frac{145}{3}\approx7{,}9167.$$

Làm tròn đến hàng phần trăm, ta được $\Delta_Q\approx7{,}92$.

Vậy khoảng tứ phân vị của mẫu số liệu là khoảng $7{,}92$ kg.
:::

:::exercise Vận dụng
Chiều cao (cm) của $50$ học sinh được cho trong bảng. Tính độ lệch chuẩn (đơn vị: cm, làm tròn đến hàng phần trăm).

| Chiều cao (cm) | $[150; 155)$ | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ | $[170; 175)$ |
|---|---|---|---|---|---|
| Số học sinh | $5$ | $12$ | $18$ | $10$ | $5$ |

::hint
**Kiến thức:** $s^2=\dfrac1n\sum n_ix_i^2-\bar{x}^2$; không làm tròn $\bar{x}$ giữa chừng.

**Các bước gợi ý**
1. Trung điểm $152{,}5$; $157{,}5$; …; $172{,}5$.
2. Tính $\bar{x}$ rồi $s^2$, cuối cùng mới khai căn và làm tròn.

::solution
Giá trị đại diện của các nhóm là $152{,}5$; $157{,}5$; $162{,}5$; $167{,}5$; $172{,}5$ (cm) với tần số $5$, $12$, $18$, $10$, $5$. Cỡ mẫu là $n=5+12+18+10+5=50$.

Ta tính tổng
$$\sum n_ix_i=5\cdot152{,}5+12\cdot157{,}5+18\cdot162{,}5+10\cdot167{,}5+5\cdot172{,}5=8115,$$
nên số trung bình là $\bar{x}=\dfrac{8115}{50}=162{,}3$.

Ta tính tiếp
$$\sum n_ix_i^2=116281{,}25+297675+475312{,}5+280562{,}5+148781{,}25=1318612{,}5.$$

Áp dụng công thức $s^2=\dfrac1n\sum n_ix_i^2-\bar{x}^2$, ta được
$$s^2=\frac{1318612{,}5}{50}-162{,}3^2=26372{,}25-26341{,}29=30{,}96.$$

Do đó $s=\sqrt{30{,}96}\approx5{,}564$, làm tròn đến hàng phần trăm được $5{,}56$.

Vậy độ lệch chuẩn của chiều cao là khoảng $5{,}56$ cm.
:::

:::exercise Vận dụng
Ở lớp 12A, ta có $Q_1=15$ và $Q_3=32{,}5$ phút. Một học sinh mới chuyển đến lớp mất $62$ phút để đến trường. Theo quy tắc $1{,}5\,\Delta_Q$, thời gian này có bất thường không?

::hint
**Kiến thức:** giá trị bất thường nếu lớn hơn $Q_3+1{,}5\,\Delta_Q$ hoặc nhỏ hơn $Q_1-1{,}5\,\Delta_Q$.

**Các bước gợi ý**
1. Tính $\Delta_Q$ và $1{,}5\,\Delta_Q$.
2. Tính ngưỡng trên và so sánh với $62$.

::solution
Theo quy tắc $1{,}5\,\Delta_Q$, một giá trị là bất thường nếu nó lớn hơn $Q_3+1{,}5\,\Delta_Q$ hoặc nhỏ hơn $Q_1-1{,}5\,\Delta_Q$.

Với $Q_1=15$ và $Q_3=32{,}5$, ta có $\Delta_Q=32{,}5-15=17{,}5$ và $1{,}5\,\Delta_Q=1{,}5\cdot17{,}5=26{,}25$.

Ngưỡng trên là
$$Q_3+1{,}5\,\Delta_Q=32{,}5+26{,}25=58{,}75.$$

Vì $62>58{,}75$ nên thời gian $62$ phút vượt ngưỡng trên.

Vậy $62$ phút là giá trị bất thường so với lớp.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Một mẫu số liệu ghép nhóm có bảng tần số sau, với $x$ là số nguyên dương chưa biết.

| Nhóm | $[0; 10)$ | $[10; 20)$ | $[20; 30)$ | $[30; 40)$ |
|---|---|---|---|---|
| Tần số | $4$ | $x$ | $10$ | $6$ |

Biết $Q_1=13{,}75$ và $Q_1$ thuộc nhóm $[10; 20)$. Tìm $x$.

::hint
**Kiến thức:** $n=20+x$; $Q_1=u_m+\dfrac{\frac n4-C}{n_m}\cdot h$.

**Các bước gợi ý**
1. Viết $Q_1$ theo $x$ với $u_m=10$, $C=4$, $n_m=x$, $h=10$.
2. Giải phương trình rồi kiểm tra điều kiện chọn nhóm.

::solution
Cỡ mẫu là $n=4+x+10+6=20+x$, nên $\dfrac n4=\dfrac{20+x}{4}$. Vì $Q_1$ thuộc nhóm $[10; 20)$, có tần số $x$ và tần số tích luỹ của nhóm trước là $4$, nên
$$Q_1=10+\frac{\frac{20+x}{4}-4}{x}\cdot10.$$

Theo đề, $Q_1=13{,}75$. Ta có $\dfrac{20+x}{4}-4=\dfrac{x+4}{4}$ nên phương trình trở thành
$$10+\frac{x+4}{4x}\cdot10=13{,}75\iff\frac{x+4}{4x}\cdot10=3{,}75\iff 10x+40=15x\iff x=8.$$

Kiểm tra: $x=8$ là số nguyên dương. Khi đó $n=28$, $\dfrac n4=7$ và $4<7\le12$ nên $Q_1$ đúng là thuộc nhóm $[10; 20)$; thật vậy, $Q_1=10+\dfrac{7-4}{8}\cdot10=13{,}75$.

Vậy $x=8$.
:::

:::exercise Vận dụng cao
Các lớp $[0,10),[10,20),[20,30),[30,40)$ có tần số A: $1,9,9,1$; B: $5,5,5,5$. Tính độ lệch chuẩn theo công thức chia cho cỡ mẫu và chọn nhóm ổn định hơn.
::hint
Dùng trung điểm $5,15,25,35$; so sánh phương sai.
::solution
Cả hai có $\bar x=20$. $s_A^2=[2(15^2)+18(5^2)]/20=45$; $s_B^2=[10(15^2)+10(5^2)]/20=125$. Vậy $s_A=3\sqrt5<s_B=5\sqrt5$: A ổn định hơn. Kiểm tra: hai bảng đối xứng quanh 20.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Khoảng biến thiên và khoảng tứ phân vị](lesson:grouped-range-iqr)
- [Phương sai và độ lệch chuẩn](lesson:grouped-variance-sd)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:grouped-spread) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
