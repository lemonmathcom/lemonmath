---
title: "Thống kê: số trung bình, biểu đồ và histogram"
description: "GCSE Maths mức Higher: số đặc trưng từ bảng tần số, ước lượng số trung bình, tần số tích luỹ, biểu đồ hộp, histogram, biểu đồ phân tán, chọn mẫu."
minutes: 40
---

:::goals
- Tìm số trung bình, trung vị, mốt từ bảng tần số và ước lượng số trung bình của mẫu số liệu ghép nhóm.
- Vẽ và đọc đồ thị tần số tích luỹ để ước lượng trung vị, khoảng tứ phân vị; so sánh hai mẫu số liệu bằng biểu đồ hộp.
- Vẽ và đọc histogram có các nhóm độ rộng khác nhau, dùng mật độ tần số.
- Mô tả mối tương quan trên biểu đồ phân tán và dùng đường thẳng phù hợp nhất một cách hợp lí.
- Giải thích vì sao một mẫu có thể bị lệch, và dùng mẫu ngẫu nhiên để ước lượng cho tổng thể.
:::

Một tờ báo viết: "thời gian đi làm trung bình ở thị trấn chúng tôi là 22 phút". Điều đó có nghĩa là phần lớn mọi người đi làm mất khoảng 22 phút không? Chưa chắc đâu. Rất có thể một nửa thị trấn chỉ đi mất 10 phút, còn nửa kia phải mất 35 phút mỗi sáng. Muốn thật sự hiểu một bộ số liệu, bạn cần ít nhất hai con số: một cho giá trị điển hình, một cho độ phân tán, và cần biết số liệu ấy đã được thu thập ra sao.

Đó chính là điều mà đề GCSE mức Higher muốn kiểm tra ở phần thống kê. Đề thường cho một bảng hoặc một biểu đồ, yêu cầu tính, rồi yêu cầu **so sánh** hoặc **nhận xét** trong bối cảnh của bài. Phần tính toán thường khá ngắn. Điểm hay bị mất lại nằm ở lời nhận xét, nên trong bài này, mỗi ví dụ đều khép lại bằng một câu mà bạn có thể viết ngay vào bài thi.

## Số đặc trưng từ bảng tần số

Trong bảng tần số, mỗi giá trị $x$ xuất hiện $f$ lần, nên
$$\text{số trung bình}=\frac{\sum fx}{\sum f}.$$
Trung vị là giá trị ở vị trí $\dfrac{n+1}{2}$, và bạn sẽ tìm ra nó rất nhanh nhờ cộng dồn tần số. Còn mốt là giá trị có tần số lớn nhất.

:::example Số bàn thắng mỗi trận
Bảng cho số bàn thắng của một đội bóng trong $25$ trận.

| Số bàn thắng | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Tần số | $5$ | $8$ | $6$ | $4$ | $2$ |

Tìm số trung bình, trung vị và mốt.

**Lời giải.** Nhân mỗi giá trị với tần số rồi cộng lại:
$$\sum fx=0\times5+1\times8+2\times6+3\times4+4\times2=0+8+12+12+8=40.$$

Do đó số trung bình là $\dfrac{40}{25}=1{,}6$ bàn.

Có $25$ giá trị, nên trung vị là giá trị thứ $13$. Tần số cộng dồn là $5$, $13$, $19$, $23$, $25$. Giá trị thứ $13$ là giá trị $1$ cuối cùng, nên trung vị là $1$ bàn.

Tần số lớn nhất là $8$, nên mốt là $1$ bàn.

Vậy số trung bình là $1{,}6$ bàn, trung vị và mốt đều bằng $1$ bàn.
:::

Khi số liệu đã được **ghép nhóm**, ta không còn biết từng giá trị chính xác nữa. Vì vậy ta dùng **giá trị đại diện** (trung điểm) của mỗi nhóm, và số trung bình tính được khi ấy chỉ là một **ước lượng**.

:::example Ước lượng số trung bình
Bảng cho thời gian $t$ (phút) đi đến trường của $40$ học sinh.

| Thời gian $t$ (phút) | $0<t\le10$ | $10<t\le20$ | $20<t\le30$ | $30<t\le40$ | $40<t\le60$ |
|---|---|---|---|---|---|
| Tần số | $4$ | $11$ | $15$ | $7$ | $3$ |

Ước lượng thời gian trung bình. Giải thích vì sao đó chỉ là ước lượng.

**Lời giải.** Các giá trị đại diện là $5$, $15$, $25$, $35$ và $50$. Nhân với tần số rồi cộng:
$$\sum fx=4\times5+11\times15+15\times25+7\times35+3\times50=20+165+375+245+150=955.$$

Ước lượng số trung bình là $\dfrac{955}{40}=23{,}875\approx23{,}9$ phút.

Đây chỉ là ước lượng vì ta dùng giá trị đại diện thay cho thời gian thật của từng bạn, vốn không biết.

Vậy thời gian trung bình khoảng $23{,}9$ phút.
:::

## Tần số tích luỹ và biểu đồ hộp

Đồ thị **tần số tích luỹ** biểu diễn tổng cộng dồn theo **đầu mút phải** của mỗi nhóm. Gióng từ mức $\dfrac n2$ để tìm trung vị, từ $\dfrac n4$ để tìm tứ phân vị thứ nhất (LQ), từ $\dfrac{3n}{4}$ để tìm tứ phân vị thứ ba (UQ). **Khoảng tứ phân vị** IQR $=$ UQ $-$ LQ đo độ phân tán của nửa giữa mẫu số liệu, và khác với khoảng biến thiên, nó bình thản không bị một giá trị quá lớn hay quá nhỏ chi phối.

:::graph Tần số tích luỹ của thời gian đi học
alt: Đồ thị tần số tích luỹ đi qua các điểm (0; 0), (10; 4), (20; 15), (30; 30), (40; 37) và (60; 40), nối bằng các đoạn thẳng; đường ngang nét đứt ở mức 20 gặp đồ thị phía trên khoảng 23 trên trục thời gian
x: 0..65
y: 0..45
shape: free
segment: (0, 0) (10, 4)
segment: (10, 4) (20, 15)
segment: (20, 15) (30, 30)
segment: (30, 30) (40, 37)
segment: (40, 37) (60, 40)
point: (0, 0)
point: (10, 4)
point: (20, 15)
point: (30, 30)
point: (40, 37)
point: (60, 40)
hline: 20 ; dashed
vline: 23.3 ; dashed
label: (50, 43) "n = 40"
:::

:::example Trung vị và IQR từ đồ thị
Dùng số liệu thời gian đi học ở ví dụ trước, đã vẽ thành đồ thị tần số tích luỹ ở trên. Ước lượng trung vị và khoảng tứ phân vị.

**Lời giải.** Tần số tích luỹ tại các đầu mút phải $10$, $20$, $30$, $40$, $60$ lần lượt là $4$, $15$, $30$, $37$, $40$.

Có $40$ học sinh. Gióng ngang từ mức $20$ (một nửa của $40$), đồ thị ở khoảng $t=23$, nên trung vị khoảng $23$ phút.

Gióng từ mức $10$ được LQ $\approx15$ phút, gióng từ mức $30$ được UQ $=30$ phút.

Do đó IQR khoảng $30-15=15$ phút.

Vậy trung vị khoảng $23$ phút và IQR khoảng $15$ phút. Các giá trị đọc từ một đồ thị vẽ cẩn thận, lệch không quá một phút, đều được chấp nhận.
:::

**Biểu đồ hộp** thể hiện năm số: giá trị nhỏ nhất, LQ, trung vị, UQ và giá trị lớn nhất. Khi vẽ hai biểu đồ hộp trên cùng một thang đo, bạn có thể so sánh hai mẫu số liệu chỉ bằng một cái nhìn.

:::graph Thời gian đi làm ở hai thị trấn
alt: Hai biểu đồ hộp trên trục thời gian từ 0 đến 60 phút. Thị trấn A ở trên: râu từ 8 đến 52, hộp từ 15 đến 30, trung vị 22. Thị trấn B ở dưới: râu từ 12 đến 40, hộp từ 20 đến 27, trung vị 24.
x: 0..60
y: 0..4
shape: free
segment: (8, 3) (15, 3)
segment: (30, 3) (52, 3)
segment: (15, 2.6) (30, 2.6)
segment: (15, 3.4) (30, 3.4)
segment: (15, 2.6) (15, 3.4)
segment: (30, 2.6) (30, 3.4)
segment: (22, 2.6) (22, 3.4)
segment: (12, 1) (20, 1)
segment: (27, 1) (40, 1)
segment: (20, 0.6) (27, 0.6)
segment: (20, 1.4) (27, 1.4)
segment: (20, 0.6) (20, 1.4)
segment: (27, 0.6) (27, 1.4)
segment: (24, 0.6) (24, 1.4)
label: (3, 3) "A"
label: (3, 1) "B"
:::

:::example So sánh bằng biểu đồ hộp
Các biểu đồ hộp cho thời gian đi làm (phút) của người lao động ở hai thị trấn. Hãy so sánh hai mẫu số liệu.

**Lời giải.** Ta đọc năm số của mỗi thị trấn: thị trấn A có giá trị nhỏ nhất $8$, LQ $15$, trung vị $22$, UQ $30$, giá trị lớn nhất $52$; thị trấn B có $12$, $20$, $24$, $27$, $40$.

Hai trung vị là $22$ và $24$ phút, nên tính trung bình người ở thị trấn B đi làm lâu hơn một chút.

Hai khoảng tứ phân vị là $30-15=15$ phút (thị trấn A) và $27-20=7$ phút (thị trấn B), nên thời gian ở thị trấn A phân tán hơn nhiều (kém ổn định hơn).

Vậy ở thị trấn B, thời gian đi làm trung bình dài hơn một chút nhưng ổn định hơn thị trấn A. Mỗi ý so sánh đều nêu một số đặc trưng **và** nói nó có ý nghĩa gì với người đi làm.
:::

## Histogram và mật độ tần số

Khi các nhóm có độ rộng khác nhau, các cột của histogram được vẽ sao cho **diện tích** cột thể hiện tần số. Chiều cao cột là **mật độ tần số**:
$$\text{mật độ tần số}=\frac{\text{tần số}}{\text{độ rộng nhóm}},\qquad\text{tần số}=\text{mật độ tần số}\times\text{độ rộng nhóm}.$$
Vì sao không lấy luôn tần số làm chiều cao cho đơn giản? Bởi một nhóm rộng gấp đôi tự nhiên sẽ gom được nhiều giá trị hơn; chia cho độ rộng giúp ta so sánh các cột với nhau một cách công bằng.

:::graph Khối lượng của 60 bưu kiện
alt: Một histogram. Cột từ 0 đến 2 kg cao 6, từ 2 đến 5 kg cao 7, từ 5 đến 10 kg cao 4, từ 10 đến 20 kg cao 0,7; trục đứng là mật độ tần số
x: 0..22
y: 0..8
shape: free
fill: 6 ; 0 ; 0..2
fill: 7 ; 0 ; 2..5
fill: 4 ; 0 ; 5..10
fill: 0.7 ; 0 ; 10..20
segment: (0, 6) (2, 6)
segment: (2, 0) (2, 7)
segment: (2, 7) (5, 7)
segment: (5, 0) (5, 7)
segment: (5, 4) (10, 4)
segment: (10, 0) (10, 4)
segment: (10, 0.7) (20, 0.7)
segment: (20, 0) (20, 0.7)
:::

:::example Đọc histogram
Khối lượng $m$ (kg) của $60$ bưu kiện được ghép nhóm: $0<m\le2$ ($12$ bưu kiện), $2<m\le5$ ($21$), $5<m\le10$ ($20$) và $10<m\le20$ ($7$).

a) Tính mật độ tần số của mỗi nhóm và đối chiếu với histogram.

b) Ước lượng số bưu kiện có khối lượng từ $4$ kg đến $8$ kg.

**Lời giải.** a) Chia mỗi tần số cho độ rộng nhóm:
$$\frac{12}{2}=6,\qquad\frac{21}{3}=7,\qquad\frac{20}{5}=4,\qquad\frac{7}{10}=0{,}7.$$
Đó chính là chiều cao các cột.

b) Từ $4$ đến $5$ kg, mật độ là $7$, nên ước lượng có $7\times1=7$ bưu kiện. Từ $5$ đến $8$ kg, mật độ là $4$, nên ước lượng có $4\times3=12$ bưu kiện.

Vậy có khoảng $7+12=19$ bưu kiện nặng từ $4$ kg đến $8$ kg. Ta giả sử các bưu kiện phân bố đều trong mỗi nhóm, vì thế đây là ước lượng.
:::

## Biểu đồ phân tán, tương quan và chọn mẫu

Biểu đồ phân tán giúp ta nhìn thấy hai đại lượng có liên hệ với nhau hay không. Nếu cả hai có xu hướng cùng tăng, ta có **tương quan thuận**; nếu đại lượng này có xu hướng giảm khi đại lượng kia tăng, ta có **tương quan nghịch**. **Đường thẳng phù hợp nhất** đi theo xu hướng chung. Dùng nó bên trong khoảng số liệu (**nội suy**) là hợp lí; còn dùng bên ngoài khoảng đó (**ngoại suy**) có thể cho kết quả vô lí. Và hãy luôn nhớ rằng tương quan không chứng minh được đại lượng này **gây ra** đại lượng kia.

:::example Đường thẳng phù hợp nhất
Với $30$ học sinh, đường thẳng phù hợp nhất giữa điểm thi thử $y$ (thang $100$) và số giờ ôn bài $x$ là $y=4x+30$. Số liệu nằm trong khoảng $2\le x\le12$ giờ.

a) Mô tả mối tương quan.

b) Ước lượng điểm của một bạn ôn $7$ giờ.

c) Giải thích vì sao không nên dùng đường thẳng này cho một bạn ôn $20$ giờ.

**Lời giải.** a) Hệ số góc $4$ dương, nên đây là tương quan thuận: bạn nào ôn lâu hơn thường có điểm cao hơn.

b) Thay $x=7$, ta được $y=4\times7+30=58$, nên ước lượng là $58$ điểm.

c) $20$ giờ nằm ngoài khoảng số liệu. Đường thẳng cho $y=4\times20+30=110$, vượt quá điểm tối đa $100$, nên phép ngoại suy này không đáng tin.

Vậy tương quan là thuận, ước lượng là $58$ điểm, và không được dùng đường thẳng ở xa ngoài khoảng số liệu.
:::

**Tổng thể** là toàn bộ nhóm ta muốn tìm hiểu; **mẫu** là phần ta thực sự hỏi. Một mẫu **bị lệch** khi có những thành viên của tổng thể dễ được chọn hơn những người khác. Trong **mẫu ngẫu nhiên**, mọi thành viên có cùng cơ hội được chọn, và mẫu ngẫu nhiên lớn hơn thường cho ước lượng đáng tin hơn.

:::example Mẫu có công bằng không?
Chính quyền một thị trấn muốn biết $12000$ cư dân có ủng hộ việc làm một công viên mới hay không. Họ khảo sát $50$ người ở câu lạc bộ quần vợt vào một sáng thứ Bảy.

a) Nêu hai lí do khiến mẫu này có thể bị lệch.

b) Trong một mẫu ngẫu nhiên $80$ cư dân, có $52$ người ủng hộ. Ước lượng số cư dân của thị trấn ủng hộ công viên.

**Lời giải.** a) Người ở câu lạc bộ quần vợt có thể quan tâm đến thể thao và không gian ngoài trời nhiều hơn các cư dân khác. Những người phải làm việc sáng thứ Bảy, hoặc không đến được câu lạc bộ, hoàn toàn không có cơ hội được hỏi.

b) Tỉ lệ ủng hộ trong mẫu là $\dfrac{52}{80}=0{,}65$. Áp dụng cho cả thị trấn:
$$0{,}65\times12000=7800.$$

Vậy có khoảng $7800$ cư dân ủng hộ công viên, với giả thiết mẫu ngẫu nhiên đại diện được cho thị trấn.
:::

:::warning Những bẫy hay gặp
- **Số trung bình của mẫu ghép nhóm:** nhân với **giá trị đại diện**, không nhân với đầu mút hay độ rộng nhóm; chia cho tổng tần số, không chia cho số nhóm.
- **Tần số tích luỹ:** chấm điểm tại đầu mút **phải** của mỗi nhóm.
- **Histogram:** chiều cao là mật độ tần số chứ không phải tần số; diện tích cột mới là tần số.
- **So sánh:** "A có IQR lớn hơn" được ít điểm hơn "A có IQR lớn hơn, nên thời gian kém ổn định hơn". Hãy so sánh một số đo trung tâm **và** một số đo độ phân tán, gắn với bối cảnh.
- **Tương quan:** tương quan mạnh không chứng minh quan hệ nhân quả; có thể có một yếu tố thứ ba.
:::

:::tip Kiểm tra nhanh
Một ước lượng số trung bình hợp lí phải nằm giữa giá trị nhỏ nhất và lớn nhất có thể, và thường ở gần nhóm có tần số lớn nhất. Với histogram, hãy thử cộng diện tích tất cả các cột: bạn phải được đúng tổng tần số. Chế độ thống kê của máy tính có thể tính $\sum fx$ giúp bạn, nhưng bạn vẫn nên ghi giá trị đại diện và tổng vào bài để giữ trọn điểm phương pháp.
:::

:::terms
- bảng tần số | frequency table
- giá trị đại diện / ước lượng số trung bình | midpoint / estimate of the mean
- tần số tích luỹ | cumulative frequency
- tứ phân vị thứ nhất / thứ ba | lower / upper quartile
- khoảng tứ phân vị | interquartile range
- biểu đồ hộp | box plot
- biểu đồ tần số dạng cột liền (histogram) | histogram
- mật độ tần số | frequency density
- biểu đồ phân tán / đường thẳng phù hợp nhất | scatter graph / line of best fit
- tương quan thuận / tương quan nghịch | positive / negative correlation
- tổng thể / mẫu | population / sample
- mẫu bị lệch / mẫu ngẫu nhiên | biased / random sample
:::

Histogram dùng mật độ tần số chứ không dùng tần số, và đây là điểm nhiều bạn dễ nhầm. Bạn đọc kĩ nhãn trục trước khi tính để chắc chắn mình đang đọc đúng đại lượng.

## Bài tập tương tự

:::exercise
Bảng cho số thú cưng của $25$ học sinh.

| Số thú cưng | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Tần số | $7$ | $9$ | $5$ | $3$ | $1$ |

Tìm số trung bình, trung vị và khoảng biến thiên.

::hint
**Kiến thức:** số trung bình $=\dfrac{\sum fx}{\sum f}$; trung vị là giá trị thứ $13$; khoảng biến thiên $=$ giá trị lớn nhất $-$ giá trị nhỏ nhất.

**Gợi ý các bước:**
1. Tính $\sum fx$.
2. Cộng dồn tần số để tìm giá trị thứ $13$.

::solution
Nhân mỗi giá trị với tần số của nó:
$$\sum fx=0\times7+1\times9+2\times5+3\times3+4\times1=0+9+10+9+4=32.$$

Do đó số trung bình là $\dfrac{32}{25}=1{,}28$ con.

Trung vị là giá trị thứ $13$ trong $25$ giá trị. Tần số cộng dồn là $7$, $16$, ...; các giá trị từ thứ $8$ đến thứ $16$ đều bằng $1$, nên trung vị là $1$ con.

Khoảng biến thiên là $4-0=4$ con.

Vậy số trung bình là $1{,}28$, trung vị là $1$ và khoảng biến thiên là $4$.

**Đáp số.** Số trung bình $1{,}28$; trung vị $1$; khoảng biến thiên $4$.
:::

:::exercise
Bảng cho thời lượng $t$ (phút) của $50$ cuộc gọi điện thoại.

| Thời lượng $t$ (phút) | $0<t\le5$ | $5<t\le10$ | $10<t\le20$ | $20<t\le30$ |
|---|---|---|---|---|
| Tần số | $18$ | $14$ | $12$ | $6$ |

a) Ước lượng thời lượng trung bình của một cuộc gọi.

b) Nhóm nào chứa trung vị?

::hint
**Kiến thức:** giá trị đại diện $2{,}5$; $7{,}5$; $15$; $25$; trung vị nằm giữa giá trị thứ $25$ và thứ $26$.

**Gợi ý các bước:**
1. Nhân giá trị đại diện với tần số rồi cộng.
2. Chia cho $50$.
3. Cộng dồn tần số cho câu b).

::solution
a) Dùng các giá trị đại diện $2{,}5$; $7{,}5$; $15$ và $25$:
$$\sum fx=18\times2{,}5+14\times7{,}5+12\times15+6\times25=45+105+180+150=480.$$

Ước lượng số trung bình là $\dfrac{480}{50}=9{,}6$ phút.

b) Trung vị nằm giữa giá trị thứ $25$ và thứ $26$. Tần số cộng dồn là $18$ rồi $32$, nên cả hai giá trị đều thuộc nhóm $5<t\le10$.

Vậy thời lượng trung bình khoảng $9{,}6$ phút và trung vị thuộc nhóm $5<t\le10$.

**Đáp số.** a) $9{,}6$ phút; b) $5<t\le10$.
:::

:::exercise
Điểm kiểm tra của $80$ học sinh được ghép nhóm: $0<x\le20$ ($6$ học sinh), $20<x\le40$ ($18$), $40<x\le60$ ($30$), $60<x\le80$ ($20$) và $80<x\le100$ ($6$).

a) Viết các tần số tích luỹ.

b) Dùng các tần số tích luỹ, nối bằng các đoạn thẳng, để ước lượng trung vị và khoảng tứ phân vị.

::hint
**Kiến thức:** chấm điểm tại đầu mút phải; gióng tại các mức $40$, $20$ và $60$; giữa hai điểm đã chấm, ta đi theo tỉ lệ.

**Gợi ý các bước:**
1. Tần số cộng dồn là $6$, $24$, ...
2. Giá trị thứ $40$ thuộc nhóm $40<x\le60$: nó ở vị trí thứ $16$ trong $30$ giá trị của nhóm.
3. Làm tương tự với giá trị thứ $20$ và thứ $60$.

::solution
a) Tần số tích luỹ tại $20$, $40$, $60$, $80$, $100$ lần lượt là $6$, $24$, $54$, $74$, $80$.

b) Trung vị ứng với tần số tích luỹ $40$. Mức này thuộc nhóm $40<x\le60$, nhóm bắt đầu từ $24$, nên ta đi $\dfrac{40-24}{30}$ độ rộng của nhóm:
$$\text{trung vị}\approx40+\frac{16}{30}\times20\approx50{,}7.$$

LQ ứng với mức $20$, thuộc nhóm $20<x\le40$, nhóm bắt đầu từ $6$:
$$\text{LQ}\approx20+\frac{14}{18}\times20\approx35{,}6.$$

UQ ứng với mức $60$, thuộc nhóm $60<x\le80$, nhóm bắt đầu từ $54$:
$$\text{UQ}\approx60+\frac{6}{20}\times20=66.$$

Vậy trung vị khoảng $51$ điểm và IQR khoảng $66-35{,}6\approx30$ điểm.

**Đáp số.** a) $6$, $24$, $54$, $74$, $80$; b) trung vị $\approx51$, IQR $\approx30$.
:::

:::exercise
Một histogram cho thời gian chờ $t$ (phút) ở một phòng khám. Mật độ tần số của các cột là: $0<t\le10$: $1{,}2$; $10<t\le15$: $3{,}6$; $15<t\le25$: $2{,}4$; $25<t\le45$: $0{,}5$.

a) Tìm tần số của mỗi nhóm và tổng số bệnh nhân.

b) Ước lượng số bệnh nhân phải chờ hơn $20$ phút.

::hint
**Kiến thức:** tần số $=$ mật độ tần số $\times$ độ rộng nhóm.

**Gợi ý các bước:**
1. Nhân mỗi mật độ với độ rộng nhóm.
2. Từ $20$ đến $25$ dùng mật độ $2{,}4$; cộng thêm cả nhóm cuối.

::solution
a) Nhân mỗi mật độ với độ rộng nhóm:
$$1{,}2\times10=12,\qquad3{,}6\times5=18,\qquad2{,}4\times10=24,\qquad0{,}5\times20=10.$$

Tổng là $12+18+24+10=64$ bệnh nhân.

b) Từ $20$ đến $25$ phút, ước lượng có $2{,}4\times5=12$ bệnh nhân, và cả $10$ bệnh nhân của nhóm cuối đều chờ hơn $25$ phút.

Vậy có khoảng $12+10=22$ bệnh nhân chờ hơn $20$ phút.

**Đáp số.** a) $12$, $18$, $24$, $10$; tổng $64$; b) khoảng $22$.
:::

:::exercise
Một cửa hàng ghi nhiệt độ $x$ (°C) mỗi ngày và số que kem bán được $y$. Đường thẳng phù hợp nhất là $y=12x-40$, lập từ số liệu với $15\le x\le30$.

a) Mô tả mối tương quan.

b) Ước lượng số kem bán được vào một ngày nhiệt độ $22$ °C.

c) Giải thích vì sao đường thẳng cho kết quả vô lí với một ngày $2$ °C.

::hint
**Kiến thức:** dấu của hệ số góc cho biết loại tương quan; nội suy và ngoại suy.

**Gợi ý các bước:**
1. Nhìn hệ số góc $12$.
2. Thay $x=22$.
3. Thay $x=2$ và xem kết quả.

::solution
a) Hệ số góc $12$ dương, nên đây là tương quan thuận: ngày càng nóng thì thường bán được càng nhiều kem.

b) Thay $x=22$:
$$y=12\times22-40=224.$$

c) $2$ °C nằm ngoài khoảng số liệu $15\le x\le30$. Đường thẳng cho $y=12\times2-40=-16$, tức là số que kem âm, điều này không thể xảy ra.

Vậy tương quan là thuận, ước lượng là $224$ que kem, và không nên dùng đường thẳng ở $2$ °C.

**Đáp số.** a) thuận; b) $224$; c) ngoại suy cho $-16$, vô lí.
:::

## Bài tập vận dụng

:::exercise
Hai công ty giao hàng ghi lại số ngày bưu kiện đến nơi. Công ty P: nhỏ nhất $1$, LQ $2$, trung vị $3$, UQ $5$, lớn nhất $9$. Công ty Q: nhỏ nhất $2$, LQ $3$, trung vị $4$, UQ $4{,}5$, lớn nhất $6$.

a) Tính khoảng tứ phân vị của mỗi công ty.

b) Laura cần bưu kiện đến đúng một ngày biết trước. Bạn ấy nên chọn công ty nào? Nêu lí do dựa trên số liệu.

::hint
**Kiến thức:** IQR $=$ UQ $-$ LQ; trung vị cho biết thời gian điển hình, IQR cho biết thời gian có ổn định hay không.

**Gợi ý các bước:**
1. Tính hai IQR.
2. So sánh trung vị và IQR, rồi quyết định theo bối cảnh.

::solution
a) Công ty P có IQR là $5-2=3$ ngày; công ty Q có IQR là $4{,}5-3=1{,}5$ ngày.

b) Tính trung bình công ty P giao nhanh hơn (trung vị $3$ ngày so với $4$ ngày), nhưng thời gian của P phân tán gấp đôi (IQR $3$ ngày so với $1{,}5$ ngày), và có bưu kiện mất tới $9$ ngày.

Laura cần biết trước ngày nhận hơn là cần nhận nhanh, nên độ phân tán nhỏ quan trọng hơn.

Vậy Laura nên chọn công ty Q, vì thời gian giao hàng ổn định hơn.

**Đáp số.** a) P: $3$ ngày, Q: $1{,}5$ ngày; b) công ty Q, vì thời gian ổn định hơn.
:::

:::exercise
Một công ty năng lượng muốn ước lượng có bao nhiêu trong $4500$ hộ gia đình của một thị trấn có bộ sạc xe điện tại nhà.

a) Công ty gọi điện cho $60$ hộ đầu tiên trong một cuốn danh bạ điện thoại cũ. Nêu một lí do khiến mẫu này có thể bị lệch.

b) Sau đó công ty chọn một mẫu ngẫu nhiên $60$ hộ, thấy $21$ hộ có bộ sạc. Ước lượng số hộ trong thị trấn có bộ sạc.

::hint
**Kiến thức:** trong một mẫu công bằng, mọi hộ có cùng cơ hội được chọn; nhân tỉ lệ trong mẫu lên cho tổng thể.

**Gợi ý các bước:**
1. Nghĩ xem ai bị bỏ sót trong danh bạ cũ.
2. Tính $\dfrac{21}{60}\times4500$.

::solution
a) Danh bạ cũ bỏ sót các hộ mới chuyển đến và những người không dùng điện thoại cố định, mà đây có thể là nhóm dễ có xe điện hơn. Ngoài ra, $60$ tên đầu tiên đều có họ ở đầu bảng chữ cái và có thể ở cùng một khu. Vì vậy không phải hộ nào cũng có cùng cơ hội được chọn.

b) Tỉ lệ hộ có bộ sạc trong mẫu ngẫu nhiên là $\dfrac{21}{60}=0{,}35$. Áp dụng cho cả thị trấn:
$$0{,}35\times4500=1575.$$

Vậy có khoảng $1575$ hộ có bộ sạc.

**Đáp số.** a) chẳng hạn, các hộ mới bị bỏ sót; b) khoảng $1575$.
:::

:::exercise
Tuổi $a$ (năm) của $100$ người xem phim được biểu diễn bằng một histogram. Mật độ tần số là: $10<a\le20$: $2$; $20<a\le30$: $3{,}5$; $30<a\le50$: $1{,}25$; $50<a\le70$: $1$.

a) Tìm tần số của mỗi nhóm.

b) Ước lượng tuổi trung bình.

::hint
**Kiến thức:** tần số $=$ mật độ $\times$ độ rộng; giá trị đại diện $15$, $25$, $40$, $60$.

**Gợi ý các bước:**
1. Tìm bốn tần số và kiểm tra tổng bằng $100$.
2. Dùng giá trị đại diện để ước lượng số trung bình.

::solution
a) Nhân mỗi mật độ với độ rộng nhóm:
$$2\times10=20,\qquad3{,}5\times10=35,\qquad1{,}25\times20=25,\qquad1\times20=20.$$

Tổng là $100$, đúng như đề cho.

b) Dùng các giá trị đại diện $15$, $25$, $40$, $60$:
$$\sum fx=20\times15+35\times25+25\times40+20\times60=300+875+1000+1200=3375.$$

Ước lượng số trung bình là $\dfrac{3375}{100}=33{,}75$ tuổi.

Vậy tuổi trung bình khoảng $33{,}75$ tuổi.

**Đáp số.** a) $20$, $35$, $25$, $20$; b) khoảng $33{,}75$ tuổi.
:::

:::exercise
Lớp A có $24$ học sinh, điểm trung bình $62$. Lớp B có $16$ học sinh, điểm trung bình $70$. Tính điểm trung bình của cả $40$ học sinh. Giải thích vì sao kết quả không phải là $66$.

::hint
**Kiến thức:** tổng điểm $=$ điểm trung bình $\times$ số học sinh.

**Gợi ý các bước:**
1. Tính tổng điểm của mỗi lớp.
2. Cộng hai tổng rồi chia cho $40$.

::solution
Tổng điểm của lớp A là $24\times62=1488$, của lớp B là $16\times70=1120$.

Điểm trung bình của cả $40$ học sinh là
$$\frac{1488+1120}{40}=\frac{2608}{40}=65{,}2.$$

Kết quả không phải $66$ (trung bình cộng của $62$ và $70$), vì lớp A đông hơn nên điểm trung bình của lớp A có trọng số lớn hơn.

Vậy điểm trung bình của cả hai lớp là $65{,}2$.

**Đáp số.** $65{,}2$.
:::

:::exercise Thử thách
Trong một cuộc thi đố vui, mỗi học sinh được $1$, $2$, $3$ hoặc $4$ điểm, với tần số lần lượt là $4$, $k$, $6$ và $5$. Điểm trung bình là $2{,}6$. Tìm $k$.

::hint
**Kiến thức:** số trung bình $=\dfrac{\sum fx}{\sum f}$, cả hai tổng đều biểu diễn theo $k$.

**Gợi ý các bước:**
1. $\sum fx=4+2k+18+20$ và $\sum f=15+k$.
2. Cho số trung bình bằng $2{,}6$ rồi giải.

::solution
Theo $k$, ta có $\sum fx=1\times4+2k+3\times6+4\times5=42+2k$ và $\sum f=4+k+6+5=15+k$.

Số trung bình bằng $2{,}6$, nên
$$\frac{42+2k}{15+k}=2{,}6.$$

Nhân hai vế với $15+k$: $42+2k=39+2{,}6k$, suy ra $3=0{,}6k$ và $k=5$.

**Kiểm tra.** $\dfrac{4+10+18+20}{20}=\dfrac{52}{20}=2{,}6$.

Vậy $k=5$.

**Đáp số.** $k=5$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Khi nhiệt độ ngoài trời tăng, lượng ga dùng để sưởi ấm một ngôi nhà giảm. Điều này thể hiện
A. tương quan thuận
B. tương quan nghịch
C. không có tương quan
D. nhiệt độ không liên quan gì đến lượng ga dùng
::key B
Đại lượng này giảm khi đại lượng kia tăng.

::mc TH
Nhóm $20<x\le35$ có tần số $45$. Mật độ tần số của nhóm là
A. $45$
B. $15$
C. $1{,}29$
D. $3$
::key D
$45:15=3$. Phương án B là độ rộng nhóm; C chia cho $35$ thay vì chia cho độ rộng.

::mc TH
Khi ước lượng số trung bình của mẫu ghép nhóm, giá trị dùng cho nhóm $10<t\le30$ là
A. $20$
B. $10$
C. $30$
D. $15$
::key A
Giá trị đại diện là $\dfrac{10+30}{2}=20$.

::mc VD
Một biểu đồ hộp có giá trị nhỏ nhất $5$, LQ $14$, trung vị $22$, UQ $31$ và giá trị lớn nhất $40$. Khoảng tứ phân vị là
A. $35$
B. $9$
C. $17$
D. $22$
::key C
$31-14=17$. Phương án A là khoảng biến thiên.

::tf TH NB TH TH
Một trường có $900$ học sinh chọn một mẫu ngẫu nhiên $50$ học sinh; $18$ bạn trong số đó đi bộ đến trường. Xét tính đúng sai của các mệnh đề sau:
a) Một mẫu ngẫu nhiên lớn hơn thường cho ước lượng đáng tin hơn.
b) Chỉ hỏi các thành viên đội bóng đá của trường là một mẫu ngẫu nhiên.
c) Ước lượng số học sinh toàn trường đi bộ đến trường là $324$.
d) Toàn trường có đúng $324$ học sinh đi bộ đến trường.
::key Đ S Đ S
b) Không phải học sinh nào cũng có cùng cơ hội được chọn. c) $\dfrac{18}{50}\times900=324$. d) Đó chỉ là ước lượng.

::sa TH
Các giá trị $1$, $2$, $3$ có tần số lần lượt là $2$, $5$, $3$. Tính số trung bình.
::key 2,1
$\dfrac{2+10+9}{10}=2{,}1$.

::sa TH
Một cột histogram của nhóm $30<x\le45$ có mật độ tần số $1{,}6$. Nhóm này có bao nhiêu giá trị?
::key 24
$1{,}6\times15=24$.
:::
