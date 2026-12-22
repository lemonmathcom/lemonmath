---
title: Tìm thành phần trong phép cộng, phép trừ
description: Em học cách tìm số hạng, số bị trừ, số trừ chưa biết bằng phép tính ngược, rồi thử lại để chắc chắn kết quả đúng.
minutes: 15
---

:::goals
- Gọi đúng tên các thành phần của phép cộng và phép trừ.
- Tìm số hạng, số bị trừ, số trừ chưa biết bằng phép tính ngược.
- Thử lại kết quả và giải bài toán có lời văn dạng "tìm số ban đầu".
:::

Lan có sẵn một số hình dán trong hộp. Mẹ cho Lan thêm $7$ hình, thế là trong hộp có tất cả $15$ hình. Vậy lúc đầu Lan có bao nhiêu hình dán?

Ta để trống chỗ ghi số hình lúc đầu và viết $\square+7=15$. Nếu lấy riêng những hình mẹ vừa cho ra khỏi hộp, em sẽ biết điều gì?

## Cùng khám phá

Em còn nhớ tên các số trong phép cộng $8+7=15$ không? Hai số $8$ và $7$ là **số hạng**, còn $15$ là **tổng**.

Ta thử chia số hình trong hộp của Lan thành hai phần nhé.

- Sau khi mẹ cho thêm, trong hộp có tất cả $15$ hình.
- Trong đó có $7$ hình mẹ vừa cho.
- Để biết lúc đầu Lan có bao nhiêu hình, ta lấy $15$ bớt đi $7$.

Ta có $15-7=8$. Vậy lúc đầu Lan có $8$ hình dán. Trên tia số, em thử đếm xem đoạn có dấu hỏi dài bao nhiêu bước nhé.

:::graph Trên tia số: đi từ 7 đến 15 là đi thêm 8 bước
alt: Tia số từ 0 đến 15 đánh dấu các điểm 0, 7 và 15; đoạn từ 7 đến 15 có dấu hỏi chấm
x: -1..16
y: -1..1
segment: (0, 0) (15, 0)
point: (0, 0) "0" below
point: (7, 0) "7" below
point: (15, 0) "15" below
label: (11, 0.5) "?"
:::

Trong chuyện của Lan, ta đã biết tổng và một số hạng. Em thấy ta đã dùng phép tính nào để tìm số hạng còn lại?

:::theorem Tìm số hạng chưa biết
Số hạng chưa biết bằng tổng trừ đi số hạng đã biết.

Nếu $\square+7=15$ thì $\square=15-7=8$.
:::

Phép trừ cũng có tên riêng cho từng số. Trong $15-7=8$, số $15$ là **số bị trừ**, số $7$ là **số trừ**, số $8$ là **hiệu**.

Ta kể lại một câu chuyện: có $15$ hình, lấy đi $7$ hình, còn $8$ hình. Nếu chỉ biết còn $8$ và đã lấy đi $7$, thì lúc đầu phải có $8+7=15$ hình. Nếu chỉ biết lúc đầu có $15$ và còn $8$, thì số đã lấy đi là $15-8=7$ hình. Từ đó ta rút ra hai cách làm nữa:

:::theorem Tìm số bị trừ, số trừ chưa biết
Số bị trừ bằng hiệu cộng số trừ.

Số trừ bằng số bị trừ trừ đi hiệu.

Nếu $\square-7=8$ thì $\square=8+7=15$. Nếu $15-\square=8$ thì $\square=15-8=7$.
:::

Vì sao các quy tắc này đúng? Em thử cộng thêm một số rồi trừ đi chính số ấy xem. Em lại được số ban đầu! Đó là lí do ta gọi phép cộng và phép trừ là hai phép tính ngược nhau.

## Ví dụ

Trước hết, em thử tìm số hạng còn thiếu ở đầu phép cộng.

:::example Tìm $\square$, biết $\square+6=14$
**Lời giải.** $\square$ là số hạng chưa biết, nên ta lấy tổng trừ đi số hạng đã biết:
$$\square=14-6=8.$$
**Thử lại.** $8+6=14$. Đúng.

Vậy $\square=8$.
:::

Lần này ô trống đứng sau dấu cộng. Em vẫn tìm số hạng chưa biết bằng cách nào?

:::example Tìm $\square$, biết $9+\square=17$
**Lời giải.** Lấy tổng trừ đi số hạng đã biết là $9$:
$$\square=17-9=8.$$
**Thử lại.** $9+8=17$. Đúng.

Vậy $\square=8$.
:::

Khi ô trống đứng trước dấu trừ, em cần gộp phần còn lại với phần đã lấy đi để tìm số bị trừ.

:::example Tìm $\square$, biết $\square-5=12$
**Lời giải.** $\square$ là số bị trừ, nên ta lấy hiệu cộng với số trừ:
$$\square=12+5=17.$$
**Thử lại.** $17-5=12$. Đúng.

Vậy $\square=17$.
:::

Nếu ô trống đứng sau dấu trừ thì sao? Lúc này em cần tìm số trừ.

:::example Tìm $\square$, biết $20-\square=13$
**Lời giải.** $\square$ là số trừ, nên ta lấy số bị trừ trừ đi hiệu:
$$\square=20-13=7.$$
**Thử lại.** $20-7=13$. Đúng.

Vậy $\square=7$.
:::

Bây giờ em thử tìm số còn thiếu trong một câu chuyện giống chuyện hình dán của Lan nhé.

:::example Số viên bi
Bình có một số viên bi. Bạn Nam cho Bình thêm $12$ viên, bây giờ Bình có $30$ viên. Hỏi lúc đầu Bình có bao nhiêu viên bi?

**Lời giải.** Gọi số bi lúc đầu là $\square$. Đề cho biết $\square+12=30$. Số hạng chưa biết bằng tổng trừ đi số hạng đã biết:
$$\square=30-12=18\ \text{(viên)}.$$
**Thử lại.** $18+12=30$. Đúng.

Vậy lúc đầu Bình có $18$ viên bi.
:::

:::warning Những lỗi em hay gặp
- **Cộng thay vì trừ ở phép cộng.** **Dòng sai** $\square+6=14$ nên $\square=14+6=20$. **Vì sao?** $20+6=26$, không bằng $14$. **Sửa lại** $\square=14-6=8$.
- **Trừ thay vì cộng khi tìm số bị trừ.** **Dòng sai** $\square-5=12$ nên $\square=12-5=7$. **Vì sao?** $7-5=2$, không bằng $12$. **Sửa lại** $\square=12+5=17$.
- **Nhầm vị trí số trừ.** **Dòng sai** $20-\square=13$ nên $\square=20+13=33$. **Vì sao?** $20-33$ không làm được ở đây. **Sửa lại** $\square=20-13=7$.
Chỗ này nhiều bạn hay nhầm. Em thử lại bằng cách đặt kết quả vào ô trống là phát hiện ngay.
:::

## Thuật ngữ

:::terms
- số hạng | addend
- tổng | sum (total)
- số bị trừ | minuend
- số trừ | subtrahend
- hiệu | difference
- số chưa biết | missing number
- phép tính ngược | inverse operation
- thử lại | check the answer
:::

## Tóm tắt

- Phép cộng: số hạng + số hạng = tổng. Phép trừ: số bị trừ − số trừ = hiệu.
- Số hạng chưa biết = tổng − số hạng đã biết.
- Số bị trừ chưa biết = hiệu + số trừ.
- Số trừ chưa biết = số bị trừ − hiệu.
- Đặt số vừa tìm được vào ô trống để thử lại. Với bài toán có lời văn, em nhớ ghi đơn vị.
Quay lại hộp hình dán của Lan, em lấy tổng số hình trừ đi số hình mẹ cho thêm là tìm được số hình lúc đầu. Em thử cộng lại xem có đúng bằng số hình trong hộp bây giờ không nhé.

Tìm số còn thiếu là dùng phép tính ngược. Tìm xong, em thay số vào để kiểm tra lại nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Trước khi tính, em nhìn xem ô trống chỉ số hạng hay tổng nhé.

:::exercise
Tìm $\square$, biết $\square+8=15$.

::hint
**Kiến thức:** số hạng chưa biết bằng tổng trừ đi số hạng đã biết.

**Gợi ý các bước:**
1. Đề cho biết gì? Tổng là $15$, một số hạng là $8$.
2. Lấy $15$ trừ $8$ rồi điền kết quả vào ô trống để thử lại.

::solution
Trong phép cộng $\square+8=15$, $\square$ là số hạng chưa biết. Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết.

Ta có
$$\square=15-8=7.$$

Thử lại: $7+8=15$. Đúng.

Vậy $\square=7$.

**Đáp số.** $7$.
:::

:::exercise
Tìm $\square$, biết $24+\square=40$.

::hint
**Kiến thức:** dù ô trống đứng sau dấu cộng, em vẫn lấy tổng trừ đi số hạng đã biết.

**Gợi ý các bước:**
1. Tổng là $40$, số hạng đã biết là $24$.
2. Tính $40-24$ rồi thử lại.

::solution
Trong phép cộng $24+\square=40$, $\square$ là số hạng chưa biết. Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết.

Ta có
$$\square=40-24=16.$$

Thử lại: $24+16=40$. Đúng.

Vậy $\square=16$.

**Đáp số.** $16$.
:::

:::exercise
Em hãy nhớ lại phép cộng có nhớ: tính $46+28$. Rồi tìm $\square$, biết $\square+28=74$.

::hint
**Kiến thức:** cộng hàng đơn vị trước, nhớ $1$ chục khi được $10$ hoặc hơn. Số hạng chưa biết bằng tổng trừ số hạng đã biết.

**Gợi ý các bước:**
1. Tính $46+28$ từ hàng đơn vị, nhớ chuyển sang hàng chục khi cần.
2. So sánh kết quả với $74$ rồi tìm $\square$.

::solution
Đặt tính và cộng từ phải sang trái, bắt đầu từ hàng đơn vị.

Hàng đơn vị: $6+8=14$, viết $4$ nhớ $1$.

Hàng chục: $4+2=6$, thêm $1$ được $7$, viết $7$.

Vậy $46+28=74$.

Trong phép cộng $\square+28=74$, $\square$ là số hạng chưa biết. Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết:
$$\square=74-28=46.$$

Thử lại: $46+28=74$. Đúng.

Vậy $46+28=74$ và $\square=46$.

**Đáp số.** $46+28=74$ và $\square=46$.
:::

:::exercise
Tìm số bị trừ, biết số trừ là $9$ và hiệu là $30$, tức là $\square-9=30$.

::hint
**Kiến thức:** số bị trừ bằng hiệu cộng số trừ.

**Gợi ý các bước:**
1. Ô trống đứng trước dấu trừ. Em đã biết hiệu là $30$ và số trừ là $9$.
2. Tính $30+9$ rồi thử lại.

::solution
Theo đề bài, số trừ là $9$ và hiệu là $30$, tức là $\square-9=30$. Số cần tìm là số bị trừ. Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ.

Ta có
$$\square=30+9=39.$$

Thử lại: $39-9=30$. Đúng.

Vậy số bị trừ là $39$.

**Đáp số.** $39$.
:::

:::exercise
Với mỗi phép tính, em chọn phép cộng hay phép trừ để tìm $\square$? Vì sao? Rồi tìm $\square$.

a) $\square+15=40$.

b) $\square-15=40$.

c) $40-\square=15$.

::hint
**Kiến thức:** xem $\square$ là số hạng, số bị trừ hay số trừ.

**Gợi ý các bước:**
1. Trong từng phép tính, em nhìn vị trí của $\square$ rồi gọi tên thành phần còn thiếu.
2. Áp dụng quy tắc tương ứng.

::solution
a) Trong phép cộng $\square+15=40$, $\square$ là số hạng chưa biết. Em chọn phép trừ, vì muốn tìm số hạng chưa biết ta lấy tổng trừ đi số hạng đã biết:
$$\square=40-15=25.$$
Thử lại: $25+15=40$. Đúng.

b) Trong phép trừ $\square-15=40$, $\square$ là số bị trừ. Em chọn phép cộng, vì muốn tìm số bị trừ ta lấy hiệu cộng với số trừ:
$$\square=40+15=55.$$
Thử lại: $55-15=40$. Đúng.

c) Trong phép trừ $40-\square=15$, $\square$ là số trừ. Em chọn phép trừ, vì muốn tìm số trừ ta lấy số bị trừ trừ đi hiệu:
$$\square=40-15=25.$$
Thử lại: $40-25=15$. Đúng.

Vậy ở câu a) và c) em chọn phép trừ, ở câu b) em chọn phép cộng; ta tìm được $\square=25$; $\square=55$; $\square=25$.

**Đáp số.** a) $25$; b) $55$; c) $25$.
:::

:::exercise
Mai giải bài $63-\square=45$ như sau: "$\square=63+45=108$". Bạn Mai làm sai ở đâu? Hãy sửa lại.

::hint
**Kiến thức:** trong $63-\square=45$, $\square$ là số trừ.

**Gợi ý các bước:**
1. Để tìm số trừ, em cần lấy số bị trừ trừ đi số nào?
2. Thử lại kết quả của Mai: $63-108$ có làm được không?

::solution
Trong phép trừ $63-\square=45$, $\square$ là số trừ. Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu.

Mai đã làm sai ở chỗ lấy $63+45$, tức là Mai đã dùng phép cộng thay vì phép trừ.

Cách làm đúng là
$$\square=63-45=18.$$

Thử lại: $63-18=45$. Đúng.

Vậy Mai sai ở chỗ dùng phép cộng thay cho phép trừ, và $\square=18$.

**Đáp số.** Mai sai phép tính; $\square=18$.
:::

:::exercise
a) Cô giáo có một số quyển vở. Cô phát cho lớp $35$ quyển thì còn lại $18$ quyển. Hỏi lúc đầu cô có bao nhiêu quyển vở?

b) Buổi sáng cửa hàng bán $27$ kg gạo. Cả ngày cửa hàng bán được $60$ kg gạo. Hỏi buổi chiều cửa hàng bán bao nhiêu ki-lô-gam gạo?

::hint
**Kiến thức:** đọc đề, xem số cần tìm là số hạng, số bị trừ hay số trừ.

**Gợi ý các bước:**
1. Với mỗi câu chuyện, em hãy kể lại điều đã biết và điều cần tìm.
2. Viết phép tính có ô trống, tìm số còn thiếu rồi ghi đáp số kèm đơn vị.

::solution
Bài giải

a) Gọi số quyển vở lúc đầu là $\square$. Cô phát $35$ quyển thì còn lại $18$ quyển, nên
$$\square-35=18.$$
Số quyển vở lúc đầu là:
$$18+35=53\ \text{(quyển)}$$
Thử lại: $53-35=18$. Đúng.

b) Gọi số ki-lô-gam gạo bán buổi chiều là $\square$. Buổi sáng bán $27$ kg, cả ngày bán $60$ kg, nên
$$27+\square=60.$$
Số ki-lô-gam gạo bán buổi chiều là:
$$60-27=33\ \text{(kg)}$$
Thử lại: $27+33=60$. Đúng.

Vậy lúc đầu cô có $53$ quyển vở; buổi chiều cửa hàng bán $33$ kg gạo.

**Đáp số.** a) $53$ quyển vở; b) $33$ kg gạo.
:::

:::exercise Thử thách
Tìm $\square$.

a) $\square+28=100-35$.

b) $90-\square=47+16$.

::hint
**Kiến thức:** tính vế đã biết trước, rồi tìm số chưa biết.

**Gợi ý các bước:**
1. Tính $100-35$ và $47+16$.
2. Xem $\square$ là thành phần nào, chọn quy tắc để tìm số đó rồi thử lại.

::solution
a) Tính vế phải trước:
$$100-35=65.$$
Nên $\square+28=65$. Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết:
$$\square=65-28=37.$$
Thử lại: $37+28=65$. Đúng.

b) Tính vế phải trước:
$$47+16=63.$$
Nên $90-\square=63$. Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu:
$$\square=90-63=27.$$
Thử lại: $90-27=63$. Đúng.

Vậy ở câu a) $\square=37$; ở câu b) $\square=27$.

**Đáp số.** a) $37$; b) $27$.
:::

## Kiểm tra mini

:::quiz
::mc TH
Tìm $\square$, biết $\square+7=19$.
A. $26$.
B. $22$.
C. $12$.
D. $19$.
::key C
$\square=19-7=12$. Phương án A là lỗi cộng $19+7$ thay vì trừ.

::mc TH
Tìm $\square$, biết $15-\square=6$.
A. $21$.
B. $8$.
C. $11$.
D. $9$.
::key D
$\square$ là số trừ nên $\square=15-6=9$. Phương án A là lỗi cộng $15+6$.

::mc TH
Tìm $\square$, biết $\square-14=25$.
A. $39$.
B. $11$.
C. $40$.
D. $29$.
::key A
$\square$ là số bị trừ nên $\square=25+14=39$. Phương án B là lỗi trừ $25-14$.

::mc VD
Hà có một số nhãn vở. Hà mua thêm $16$ cái thì có $50$ cái. Lúc đầu Hà có bao nhiêu nhãn vở?
A. $66$ cái.
B. $34$ cái.
C. $44$ cái.
D. $36$ cái.
::key B
Ta có $\square+16=50$ nên $\square=50-16=34$. Phương án A là lỗi cộng $50+16$.

::tf NB TH TH TH
Em xét phép tính $\square+24=70$.
a) Số cần tìm bằng $70-24$.
b) Số cần tìm bằng $46$.
c) Số cần tìm bằng $94$.
d) Thử lại: $46+24=70$.
::key Đ Đ S Đ
a) Đúng: số hạng chưa biết bằng tổng trừ số hạng đã biết. b) Đúng: $70-24=46$. c) Sai: $94$ là $70+24$, và $94+24=118$. d) Đúng: $46+24=70$.

::sa TH
Tìm $\square$, biết $63-\square=29$.
::key 34
$\square$ là số trừ nên $\square=63-29=34$.

::sa VD
Trong sọt có một số quả cam. Mẹ lấy ra $18$ quả thì còn $27$ quả. Lúc đầu trong sọt có bao nhiêu quả cam?
::key 45
Ta có $\square-18=27$ nên $\square=27+18=45$ (quả).
:::
