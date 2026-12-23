---
title: Bảng tần số, tần số tương đối ghép nhóm và biểu đồ
description: Ghép nhóm số liệu, lập bảng tần số và tần số tương đối ghép nhóm, vẽ và đọc biểu đồ dạng cột liền nhau và dạng đoạn thẳng.
minutes: 20
---

:::goals
- Hiểu vì sao và khi nào cần ghép nhóm số liệu; biết nhóm $[a; b)$, độ dài nhóm, giá trị đại diện của nhóm.
- Lập được bảng tần số ghép nhóm và bảng tần số tương đối ghép nhóm.
- Vẽ và đọc được biểu đồ tần số (tương đối) ghép nhóm dạng cột và dạng đoạn thẳng.
:::

Giả sử thầy giáo thể dục vừa đo chiều cao (cm) của 20 bạn trong đội tuyển điền kinh và ghi lại như sau.

$$154,\ 161,\ 164,\ 151,\ 161,\ 155,\ 153,\ 163,\ 159,\ 159,\ 154,\ 149,\ 155,\ 146,\ 158,\ 168,\ 169,\ 159,\ 152,\ 157.$$

Nếu ghi riêng từng chiều cao, bảng tần số sẽ có tới 15 giá trị khác nhau, phần lớn chỉ xuất hiện một lần. Để chọn cỡ áo, thầy lại cần biết có bao nhiêu bạn cao từ 155 cm đến dưới 160 cm. Bạn sẽ sắp xếp các số đo thế nào để thầy đọc được ngay kết quả ấy?

## Ghép nhóm số liệu

### Khám phá: gom theo từng khoảng 5 cm

Ta thử chia các số đo thành những khoảng rộng 5 cm. Bạn hãy lần lượt xếp từng bạn vào đúng khoảng chiều cao rồi đếm số bạn trong mỗi khoảng.

| Chiều cao (cm) | $[145; 150)$ | $[150; 155)$ | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ |
|---|---|---|---|---|---|
| Số bạn | $2$ | $5$ | $7$ | $4$ | $2$ |

Bạn hãy để ý hai dấu ngoặc. Khoảng $[155; 160)$ gồm các số $x$ thoả mãn $155\leq x<160$. Vì thế, bạn cao $155$ cm thuộc nhóm này, còn bạn cao $160$ cm thuộc nhóm kế tiếp. Nhìn vào hàng tần số, ta thấy nhóm $[155; 160)$ đông nhất, có $7$ bạn.

:::definition Mẫu số liệu ghép nhóm
- Ghép nhóm là chia các số liệu vào các **nhóm** $[a_1; a_2), [a_2; a_3), \ldots, [a_k; a_{k+1})$, mỗi số liệu thuộc đúng một nhóm. Với nhóm $[a; b)$: $a$ là **đầu mút trái**, $b$ là **đầu mút phải**, $b-a$ là **độ dài nhóm**, $\dfrac{a+b}{2}$ là **giá trị đại diện** của nhóm (số chính giữa nhóm trên trục số).
- **Tần số** của một nhóm là số số liệu thuộc nhóm đó. **Tần số tương đối** của nhóm thứ $i$ là $f_i=\dfrac{m_i}{n}\cdot100\%$.
- **Bảng tần số ghép nhóm** (**bảng tần số tương đối ghép nhóm**) ghi các nhóm và tần số (tần số tương đối) tương ứng.
:::

**Hiểu sâu hơn.** Ghép nhóm là "nhìn từ xa": ta bỏ bớt chi tiết (không còn biết ai cao $151$ hay $153$ cm) để thấy bức tranh chung. Các nhóm thường dài bằng nhau và nối tiếp nhau. Dạng nửa khoảng $[a; b)$ bảo đảm số ở đầu mút chỉ được đếm một lần. Quá ít nhóm thì mất nhiều thông tin, quá nhiều nhóm thì lại rối như bảng ban đầu; thường ta chọn 5 đến 8 nhóm.

:::example Bảng tần số tương đối ghép nhóm
Giả sử chiều cao của 40 học sinh lớp 9A có bảng tần số ghép nhóm:

| Chiều cao (cm) | $[145; 150)$ | $[150; 155)$ | $[155; 160)$ | $[160; 165)$ | $[165; 170)$ | $[170; 175)$ |
|---|---|---|---|---|---|---|
| Tần số | $3$ | $7$ | $12$ | $10$ | $6$ | $2$ |

Lập bảng tần số tương đối ghép nhóm và cho biết có bao nhiêu phần trăm học sinh cao từ $160$ cm trở lên.

**Lời giải.** Cỡ mẫu $n=40$. Chia mỗi tần số cho $40$, ta được

$$\frac{3}{40}=7{,}5\%,\ \ \frac{7}{40}=17{,}5\%,\ \ \frac{12}{40}=30\%,\ \ \frac{10}{40}=25\%,\ \ \frac{6}{40}=15\%,\ \ \frac{2}{40}=5\%.$$

Học sinh cao từ $160$ cm trở lên thuộc ba nhóm cuối, chiếm $25\%+15\%+5\%=45\%$.

Vậy có $45\%$ học sinh cao từ $160$ cm trở lên.
:::

## Biểu đồ của mẫu số liệu ghép nhóm

### Dạng cột

Trong **biểu đồ tần số ghép nhóm dạng cột**, mỗi cột có đáy là cả nhóm $[a; b)$ trên trục ngang. Vì thế **các cột nằm liền nhau**: số liệu chạy liên tục, không có "khoảng trống" giữa $149{,}9$ cm và $150$ cm.

:::graph Chiều cao của 40 học sinh lớp 9A
alt: Biểu đồ cột liền nhau: các nhóm từ 145 đến 175 cm, mỗi nhóm rộng 5 cm, cột cao lần lượt 3, 7, 12, 10, 6, 2
x: 142..177
y: 0..14
fill: 3 ; 0 ; 145..150
fill: 7 ; 0 ; 150..155
fill: 12 ; 0 ; 155..160
fill: 10 ; 0 ; 160..165
fill: 6 ; 0 ; 165..170
fill: 2 ; 0 ; 170..175
segment: (150, 0) (150, 7) ; dashed
segment: (155, 0) (155, 12) ; dashed
segment: (160, 0) (160, 12) ; dashed
segment: (165, 0) (165, 10) ; dashed
segment: (170, 0) (170, 6) ; dashed
:::

Biểu đồ tần số tương đối ghép nhóm dạng cột vẽ giống hệt như vậy, chỉ khác là chiều cao cột bằng tần số tương đối.

### Dạng đoạn thẳng

Với **biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng**, mỗi nhóm cho ta một điểm: hoành độ là giá trị đại diện của nhóm, tung độ là tần số tương đối. Sau đó ta nối các điểm liên tiếp. Với lớp 9A, các giá trị đại diện là $147{,}5$; $152{,}5$; …; $172{,}5$.

:::graph Tần số tương đối (%) theo giá trị đại diện của các nhóm
alt: Đường gấp khúc nối các điểm (147,5; 7,5), (152,5; 17,5), (157,5; 30), (162,5; 25), (167,5; 15), (172,5; 5)
x: 142..177
y: 0..35
segment: (147.5, 7.5) (152.5, 17.5)
segment: (152.5, 17.5) (157.5, 30)
segment: (157.5, 30) (162.5, 25)
segment: (162.5, 25) (167.5, 15)
segment: (167.5, 15) (172.5, 5)
:::

Nhìn đường gấp khúc, ta thấy chiều cao tập trung quanh nhóm $[155; 160)$ và thưa dần về hai phía.

:::example Đọc bảng ghép nhóm
Với bảng tần số ghép nhóm của lớp 9A ở trên, hãy cho biết:

a) Độ dài mỗi nhóm và giá trị đại diện của nhóm có tần số lớn nhất.

b) Có bao nhiêu học sinh cao dưới $155$ cm?

**Lời giải.** a) Mỗi nhóm có độ dài $150-145=5$ (cm). Nhóm có tần số lớn nhất là $[155; 160)$, có giá trị đại diện $\dfrac{155+160}{2}=157{,}5$.

b) Học sinh cao dưới $155$ cm thuộc hai nhóm đầu. Vậy có $3+7=10$ học sinh cao dưới $155$ cm.
:::

:::example Lời hứa của công ty xe buýt
Giả sử một công ty xe buýt khảo sát thời gian chờ xe (phút) của 60 hành khách:

| Thời gian chờ (phút) | $[0; 5)$ | $[5; 10)$ | $[10; 15)$ | $[15; 20)$ | $[20; 25)$ |
|---|---|---|---|---|---|
| Số hành khách | $21$ | $18$ | $12$ | $6$ | $3$ |

Công ty nói: "Đa số hành khách chờ dưới 10 phút". Lời nói này có đúng không? Ta có biết bao nhiêu hành khách chờ dưới 7 phút không?

**Lời giải.**

*Hiểu đề.* "Đa số" nghĩa là hơn một nửa, tức hơn $50\%$ của $60$ hành khách. "Dưới 10 phút" ứng với hai nhóm $[0; 5)$ và $[5; 10)$.

*Tìm cách giải.* Tính tần số tương đối của hai nhóm đầu.

*Giải.* Số hành khách chờ dưới 10 phút là $21+18=39$, chiếm $\dfrac{39}{60}\cdot100\%=65\%>50\%$. Mốc $7$ phút nằm bên trong nhóm $[5; 10)$; bảng chỉ cho biết cả nhóm có $18$ người.

Vậy lời nói của công ty là đúng ($65\%$); còn số hành khách chờ dưới 7 phút thì không xác định được từ bảng.

*Nhìn lại.* Đây là cái giá của ghép nhóm: gọn nhưng mất chi tiết trong nhóm. Muốn trả lời về mốc 7 phút, ta phải dùng số liệu gốc hoặc chia nhóm khác (chẳng hạn dài 1 phút).
:::

:::warning Những sai lầm thường gặp
- **Nhóm chồng lấn.** Sai: $[150; 155]$, $[155; 160]$ (số $155$ bị đếm hai lần). Đúng: $[150; 155)$, $[155; 160)$. Chỗ này nhiều bạn hay nhầm.
- **Vẽ các cột cách nhau.** Với số liệu ghép nhóm, các cột phải liền nhau.
:::

**Kết nối.** Ghép nhóm tiếp nối [bảng tần số](lesson:frequency-tables-charts) và [tần số tương đối](lesson:relative-frequency-tables): vẫn là ý tưởng đếm, chỉ đổi "giá trị" thành "nhóm". Ở lớp 11, 12, từ bảng ghép nhóm và các giá trị đại diện, ta sẽ tính số trung bình, trung vị và độ lệch chuẩn.

## Thuật ngữ

:::terms
- ghép nhóm | grouping data
- nhóm số liệu | class (group)
- độ dài nhóm | class width
- giá trị đại diện của nhóm | midpoint of a class
- bảng tần số ghép nhóm | grouped frequency table
- tần số tương đối ghép nhóm | grouped relative frequency
- biểu đồ tần số ghép nhóm dạng cột | histogram
- biểu đồ dạng đoạn thẳng | frequency polygon
:::

## Tóm tắt

- Nhóm $[a; b)$: $a\leq x<b$; độ dài $b-a$; giá trị đại diện $\dfrac{a+b}{2}$.
- Tần số tương đối của nhóm: $f_i=\dfrac{m_i}{n}\cdot100\%$.
- Dạng cột: các cột liền nhau. Dạng đoạn thẳng: nối các điểm (giá trị đại diện; $f_i$).
- Ghép nhóm làm mất thông tin bên trong mỗi nhóm.
Từ bảng ghép nhóm, thầy có thể đọc ngay số bạn trong mỗi khoảng chiều cao để chọn cỡ áo. Nhưng nếu chỉ nhìn bảng ấy, ta có biết chính xác từng bạn cao bao nhiêu không?

Khi ghép nhóm, ta dùng các nửa khoảng để mỗi số đo chỉ thuộc một nhóm. Khi vẽ biểu đồ cột cho các khoảng liên tiếp, bạn nhớ vẽ các cột liền nhau. Trung điểm của mỗi khoảng là giá trị đại diện cho nhóm đó.

## Luyện tập

**Gợi ý cho bài đầu.** Nếu số đo nằm đúng ở ranh giới hai nhóm, bạn hãy nhìn các dấu ngoặc. Nhóm nào nhận giá trị ở đầu mút ấy?

:::exercise
Giả sử thời gian tự học (phút) trong một ngày của 20 học sinh là:

$$54,\ 76,\ 73,\ 68,\ 98,\ 43,\ 73,\ 32,\ 44,\ 51,\ 38,\ 72,\ 55,\ 44,\ 97,\ 33,\ 46,\ 41,\ 69,\ 91.$$

Lập bảng tần số và tần số tương đối ghép nhóm với các nhóm $[20; 40)$, $[40; 60)$, $[60; 80)$, $[80; 100)$.

::hint
**Kiến thức:** số $x$ thuộc nhóm $[a; b)$ khi $a\leq x<b$; $f_i=\dfrac{m_i}{n}\cdot100\%$.

**Gợi ý các bước:**
1. Đếm số số liệu trong mỗi nhóm, kiểm tra tổng bằng $20$.
2. Chia mỗi tần số cho $20$.

::solution
Đếm số liệu theo nhóm, ta được các tần số $3$, $8$, $6$, $3$ (tổng $20$).

Vậy các tần số tương đối tương ứng là $\dfrac{3}{20}=15\%$, $\dfrac{8}{20}=40\%$, $\dfrac{6}{20}=30\%$, $\dfrac{3}{20}=15\%$.

**Đáp số.** Tần số $3, 8, 6, 3$; tần số tương đối $15\%, 40\%, 30\%, 15\%$.
:::

:::exercise
Cho các nhóm $[0; 5)$, $[5; 10)$, $[10; 15)$, $[15; 20)$.

a) Số $10$ thuộc nhóm nào? Tìm giá trị đại diện của mỗi nhóm.

b) Bạn Lan chia nhóm $[0; 5]$, $[5; 10]$, $[10; 15]$, $[15; 20]$. Cách chia này sai ở đâu?

::hint
**Kiến thức:** $[a; b)$ gồm $a\leq x<b$; giá trị đại diện $\dfrac{a+b}{2}$.

**Gợi ý các bước:**
1. Kiểm tra $10$ thoả mãn bất đẳng thức của nhóm nào.
2. Xét số $5$ trong cách chia của Lan.

::solution
a) Nhóm $[a; b)$ gồm các giá trị $x$ thoả mãn $a\le x<b$. Vì $10\le10<15$ nên số $10$ thuộc nhóm $[10; 15)$ (số $10$ không thuộc nhóm $[5; 10)$ vì nhóm này không chứa đầu mút phải).

Giá trị đại diện của nhóm $[a; b)$ là $\dfrac{a+b}{2}$. Do đó các giá trị đại diện lần lượt là
$$\frac{0+5}{2}=2{,}5;\quad \frac{5+10}{2}=7{,}5;\quad \frac{10+15}{2}=12{,}5;\quad \frac{15+20}{2}=17{,}5.$$

Vậy số $10$ thuộc nhóm $[10; 15)$; các giá trị đại diện là $2{,}5$; $7{,}5$; $12{,}5$; $17{,}5$.

b) Với cách chia của Lan, số $5$ thuộc cả nhóm $[0; 5]$ lẫn nhóm $[5; 10]$; tương tự, các số $10$ và $15$ cũng thuộc hai nhóm. Khi đếm, những giá trị này bị tính hai lần.

Vậy cách chia của Lan sai vì các nhóm chồng lấn lên nhau; các nhóm ghép phải rời nhau, chẳng hạn dùng dạng $[a; b)$.

**Đáp số.** a) $[10; 15)$; $2{,}5$; $7{,}5$; $12{,}5$; $17{,}5$. b) Nhóm chồng lấn.
:::

:::exercise
Giả sử khối lượng rác sinh hoạt (kg) mỗi ngày của 50 hộ gia đình có bảng tần số ghép nhóm: $[0; 2)$: $8$ hộ, $[2; 4)$: $19$ hộ, $[4; 6)$: $15$ hộ, $[6; 8)$: $8$ hộ.

a) Lập bảng tần số tương đối ghép nhóm.

b) Bao nhiêu phần trăm số hộ thải từ 4 kg rác trở lên mỗi ngày?

::hint
**Kiến thức:** $f_i=\dfrac{m_i}{n}\cdot100\%$.

**Gợi ý các bước:**
1. Chia mỗi tần số cho $50$.
2. Cộng tần số tương đối của hai nhóm cuối.

::solution
a) Tần số tương đối của mỗi nhóm bằng tần số của nhóm đó chia cho tổng số hộ ($n=50$):
$$\frac{8}{50}=16\%;\quad \frac{19}{50}=38\%;\quad \frac{15}{50}=30\%;\quad \frac{8}{50}=16\%.$$

Ta có bảng tần số tương đối ghép nhóm:

| Khối lượng rác (kg) | $[0; 2)$ | $[2; 4)$ | $[4; 6)$ | $[6; 8)$ |
|---|---|---|---|---|
| Tần số tương đối | $16\%$ | $38\%$ | $30\%$ | $16\%$ |

Kiểm tra: $16\%+38\%+30\%+16\%=100\%$.

b) Các hộ thải từ $4$ kg rác trở lên mỗi ngày thuộc hai nhóm $[4; 6)$ và $[6; 8)$. Tỉ lệ các hộ đó là
$$30\%+16\%=46\%.$$

Vậy có $46\%$ số hộ thải từ $4$ kg rác trở lên mỗi ngày.

**Đáp số.** a) $16\%, 38\%, 30\%, 16\%$; b) $46\%$.
:::

:::exercise
Giả sử trên một đoạn đường giới hạn 50 km/h, camera ghi tốc độ (km/h) của 80 xe máy: $[30; 40)$: $10$ xe, $[40; 50)$: $38$ xe, $[50; 60)$: $24$ xe, $[60; 70)$: $8$ xe.

a) Bao nhiêu phần trăm số xe chạy với tốc độ từ 50 km/h trở lên?

b) Có xác định được số xe chạy nhanh hơn 55 km/h không? Vì sao?

::hint
**Kiến thức:** bảng ghép nhóm không cho biết số liệu bên trong nhóm.

**Gợi ý các bước:**
1. Cộng tần số hai nhóm cuối rồi chia cho $80$.
2. $55$ có phải đầu mút nhóm không?

::solution
a) Các xe chạy với tốc độ từ $50$ km/h trở lên thuộc hai nhóm $[50; 60)$ và $[60; 70)$. Số xe đó là $24+8=32$ (xe).

Tỉ lệ các xe đó là
$$\frac{32}{80}\cdot100\%=40\%.$$

Vậy có $40\%$ số xe chạy với tốc độ từ $50$ km/h trở lên.

b) Số $55$ nằm bên trong nhóm $[50; 60)$. Bảng tần số ghép nhóm chỉ cho biết có $24$ xe có tốc độ trong khoảng từ $50$ km/h đến dưới $60$ km/h, không cho biết các tốc độ cụ thể của $24$ xe này.

Vậy không xác định được chính xác số xe chạy nhanh hơn $55$ km/h.

**Đáp số.** a) $40\%$; b) không.
:::

:::exercise
**(1,5 điểm)** Giả sử thời gian chạy 100 m (giây) của 40 học sinh có bảng tần số ghép nhóm: $[13; 14)$: $4$, $[14; 15)$: $9$, $[15; 16)$: $x$, $[16; 17)$: $10$, $[17; 18)$: $5$.

a) Tìm $x$.

b) Lập bảng tần số tương đối ghép nhóm.

c) Bao nhiêu phần trăm học sinh chạy dưới 15 giây?

::hint
**Kiến thức:** tổng tần số bằng $n$; $f_i=\dfrac{m_i}{n}\cdot100\%$.

**Gợi ý các bước:**
1. $x=40-(4+9+10+5)$.
2. Chia mỗi tần số cho $40$.
3. Cộng tần số tương đối của hai nhóm đầu.

::solution
a) Tổng các tần số bằng số học sinh, nên
$$4+9+x+10+5=40.$$

Suy ra $x+28=40$, tức là $x=12$.

Vậy $x=12$.

b) Tần số tương đối của mỗi nhóm bằng tần số của nhóm đó chia cho $40$:
$$\frac{4}{40}=10\%;\quad \frac{9}{40}=22{,}5\%;\quad \frac{12}{40}=30\%;\quad \frac{10}{40}=25\%;\quad \frac{5}{40}=12{,}5\%.$$

Ta có bảng tần số tương đối ghép nhóm:

| Thời gian (giây) | $[13; 14)$ | $[14; 15)$ | $[15; 16)$ | $[16; 17)$ | $[17; 18)$ |
|---|---|---|---|---|---|
| Tần số tương đối | $10\%$ | $22{,}5\%$ | $30\%$ | $25\%$ | $12{,}5\%$ |

c) Các học sinh chạy dưới $15$ giây thuộc hai nhóm $[13; 14)$ và $[14; 15)$. Tỉ lệ các học sinh đó là
$$10\%+22{,}5\%=32{,}5\%.$$

Vậy có $32{,}5\%$ số học sinh chạy $100$ m dưới $15$ giây.

**Đáp số.** a) $12$; b) $10\%$, $22{,}5\%$, $30\%$, $25\%$, $12{,}5\%$; c) $32{,}5\%$.
:::

:::exercise
Giả sử lớp 9B có 25 học sinh với chiều cao (cm): $[145; 150)$: $1$, $[150; 155)$: $5$, $[155; 160)$: $9$, $[160; 165)$: $6$, $[165; 170)$: $3$, $[170; 175)$: $1$. So sánh tỉ lệ học sinh cao từ $160$ cm trở lên của lớp 9B với lớp 9A trong ví dụ ($45\%$).

::hint
**Kiến thức:** hai lớp có sĩ số khác nhau thì so sánh tần số tương đối.

**Gợi ý các bước:**
1. Cộng tần số ba nhóm cuối của lớp 9B.
2. Chia cho $25$ rồi so sánh với $45\%$.

::solution
Lớp 9B có $6+3+1=10$ học sinh cao từ $160$ cm trở lên, chiếm $\dfrac{10}{25}\cdot100\%=40\%$.

Vậy tỉ lệ này ở lớp 9B ($40\%$) thấp hơn lớp 9A ($45\%$).

**Đáp số.** $40\%<45\%$.
:::

:::exercise
Giả sử bảng tần số ghép nhóm của một mẫu số liệu cỡ $50$ có năm nhóm với tần số lần lượt $6$, $x$, $15$, $y$, $4$. Biết tần số tương đối của nhóm thứ hai lớn hơn tần số tương đối của nhóm thứ tư là $10\%$. Tìm $x$, $y$. (Ôn lại [giải hệ phương trình](lesson:solving-simultaneous-equations).)

::hint
**Kiến thức:** tổng tần số bằng cỡ mẫu; $f_i=\dfrac{m_i}{n}\cdot100\%$.

**Gợi ý các bước:**
1. Lập phương trình $x+y=25$.
2. Từ $\dfrac{x-y}{50}=10\%$ suy ra $x-y=5$.

::solution
Theo đề bài, ta có $6+x+15+y+4=50$, suy ra $x+y=25$; và $\dfrac{x}{50}-\dfrac{y}{50}=0{,}1$, suy ra $x-y=5$.

Cộng hai phương trình, ta được $2x=30$, suy ra $x=15$, $y=10$ (thoả mãn).

Vậy $x=15$, $y=10$.

**Đáp số.** $x=15$, $y=10$.
:::

:::exercise Thử thách
Biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng của một mẫu số liệu cỡ $60$ đi qua các điểm $(15; 10)$, $(25; 40)$, $(35; 35)$, $(45; 15)$ (tung độ tính theo %). Các nhóm dài bằng nhau. Tìm các nhóm, tần số mỗi nhóm và số số liệu thuộc $[20; 40)$.

::hint
**Kiến thức:** hai giá trị đại diện liên tiếp cách nhau đúng một độ dài nhóm; $m_i=f_i\cdot n$.

**Gợi ý các bước:**
1. Độ dài nhóm là $25-15$; suy ra các đầu mút.
2. Nhân mỗi tần số tương đối với $60$.

::solution
Độ dài nhóm là $25-15=10$, nhóm có giá trị đại diện $15$ là $[10; 20)$. Do đó các nhóm là $[10; 20)$, $[20; 30)$, $[30; 40)$, $[40; 50)$, với tần số $60\cdot10\%=6$, $60\cdot40\%=24$, $60\cdot35\%=21$, $60\cdot15\%=9$.

Vậy có $24+21=45$ số liệu thuộc $[20; 40)$ (hai nhóm giữa).

**Đáp số.** Tần số $6, 24, 21, 9$; $45$ số liệu.
:::

## Kiểm tra mini

:::warmup
? Đúng hay sai? $12\in[10,15)$
= Đúng.
? Đúng hay sai? $15\in[10,15)$
= Sai.
? Điền dấu hoặc số thích hợp. $15-10=?$
= $5$
:::

:::quiz
::mc TH
Với các nhóm $[145; 150)$, $[150; 155)$, $[155; 160)$, số liệu $155$ thuộc nhóm
A. $[150; 155)$.
B. cả hai nhóm $[150; 155)$ và $[155; 160)$.
C. không nhóm nào.
D. $[155; 160)$.
::key D
Ta có $155\leq155<160$. Nhóm $[150; 155)$ không chứa đầu mút phải $155$ (A sai), nên $155$ thuộc đúng một nhóm (B, C sai).

::mc TH
Giá trị đại diện của nhóm $[40; 50)$ là
A. $10$.
B. $40$.
C. $45$.
D. $50$.
::key C
$\dfrac{40+50}{2}=45$. A là độ dài nhóm, B là đầu mút trái, D là đầu mút phải.

::mc TH
Một mẫu số liệu cỡ $30$ có bốn nhóm với tần số $5$, $12$, $8$, $5$. Tần số tương đối của nhóm thứ hai là
A. $40\%$.
B. $12\%$.
C. $60\%$.
D. $2{,}5\%$.
::key A
$\dfrac{12}{30}\cdot100\%=40\%$. B lấy tần số làm phần trăm, C là phần còn lại, D tính $30:12$.

::mc NB
Trong biểu đồ tần số ghép nhóm dạng cột, các cột
A. cách đều nhau, đáy mỗi cột là giá trị đại diện của nhóm.
B. nằm liền nhau, đáy mỗi cột là một nhóm.
C. có chiều rộng bằng tần số.
D. có chiều cao bằng giá trị đại diện của nhóm.
::key B
Số liệu chạy liên tục qua các nhóm nên các cột liền nhau. A là cách vẽ với số liệu không ghép nhóm; chiều rộng cột là độ dài nhóm (C sai), chiều cao cột là tần số (D sai).

::tf NB TH TH TH
Giả sử thời gian chờ (phút) của 50 khách hàng có bảng: $[0; 5)$: $12$, $[5; 10)$: $20$, $[10; 15)$: $10$, $[15; 20)$: $8$. Xét tính đúng sai của các mệnh đề sau:
a) Độ dài mỗi nhóm là $5$ phút.
b) Tần số tương đối của nhóm $[5; 10)$ là $40\%$.
c) Có $18$ khách chờ từ 10 phút trở lên.
d) Từ bảng, ta biết có đúng $6$ khách chờ dưới 2 phút.
::key Đ Đ Đ S
a) Đúng. b) Đúng: $\dfrac{20}{50}=40\%$. c) Đúng: $10+8=18$. d) Sai: bảng không cho biết số liệu bên trong nhóm $[0; 5)$.

::sa VD
Với bảng ở câu trên, bao nhiêu phần trăm khách hàng chờ từ 10 phút trở lên?
::key 36
$\dfrac{18}{50}=36\%$.

::sa TH
Tìm giá trị đại diện của nhóm $[12{,}5; 17{,}5)$.
::key 15
$\dfrac{12{,}5+17{,}5}{2}=15$.

::sa VD
Lớp 9C tự khảo sát thời gian lướt điện thoại mỗi ngày (phút) của $40$ bạn. Nhóm $[0; 60)$ có $8$ bạn, nhóm $[60; 120)$ có $15$ bạn, nhóm $[120; 180)$ có $12$ bạn, nhóm $[180; 240)$ có $5$ bạn. Có bao nhiêu phần trăm số bạn lướt điện thoại từ $2$ giờ trở lên?
::key 42,5
Ta có $2$ giờ là $120$ phút. Hai nhóm cuối có $12+5=17$ bạn, chiếm $\dfrac{17}{40}\cdot100\%=42{,}5\%$.
:::
