---
title: "Xác suất của biến cố (lớp 8)"
slug: xac-suat-cua-bien-co-lop-8
grade: 8
chapter: g8-probability
description: "Toán lớp 8 • Xác suất của biến cố (lớp 8). Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Trong $72$ lần gieo hai con xúc xắc, có $15$ lần tổng số chấm bằng $7$. Dùng kết quả này để dự đoán cho $600$ lần gieo, bạn có được cùng con số như khi tính theo lí thuyết không?

Câu hỏi ấy nối hai cách nhìn xác suất: từ thực nghiệm và từ lí thuyết. Cẩm nang này giúp bạn liệt kê kết quả, tính xác suất bằng tỉ số và hiểu vì sao hai con số ấy gần nhau khi số lần thử đủ lớn.

## Kiến thức cần nhớ

:::definition Phép thử và kết quả có thể
**Phép thử ngẫu nhiên** (gọi tắt là phép thử) là một hoạt động mà ta không đoán trước được kết quả, nhưng biết được tất cả các kết quả có thể xảy ra. Mỗi kết quả như vậy gọi là một **kết quả có thể**. Tập hợp tất cả các kết quả có thể gọi là **không gian mẫu** của phép thử.
:::

:::definition Kết quả thuận lợi
Mỗi kết quả có thể làm cho biến cố $E$ xảy ra gọi là **kết quả thuận lợi** cho biến cố $E$.
:::

:::theorem Cách tính xác suất bằng tỉ số
Giả sử phép thử có $n$ kết quả có thể và chúng đồng khả năng. Nếu biến cố $E$ có $k$ kết quả thuận lợi thì **xác suất** của $E$, kí hiệu $P(E)$, là
$$P(E)=\frac{k}{n}.$$
:::

:::definition Xác suất thực nghiệm
Giả sử ta thực hiện một phép thử $n$ lần và biến cố $E$ xảy ra $m$ lần. **Xác suất thực nghiệm** của $E$ là
$$\frac{m}{n}=\frac{\text{số lần }E\text{ xảy ra}}{\text{tổng số lần thử}}.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Kết quả có thể và kết quả thuận lợi. Cách tính xác suất của biến cố bằng tỉ số

Bạn dùng dạng này khi các kết quả đồng khả năng và cần đếm kết quả thuận lợi.

:::example
Tung một đồng xu cân đối hai lần. Tính xác suất của biến cố "hai mặt khác nhau" và biến cố "cả hai mặt đều ngửa".

**Kiến thức:** liệt kê $4$ kết quả $SS$, $SN$, $NS$, $NN$.

**Các bước gợi ý**
1. Chọn các kết quả thuận lợi cho từng biến cố.
2. Tính tỉ số với $n=4$.

**Lời giải**

Kí hiệu $S$ là mặt sấp và $N$ là mặt ngửa. Tung đồng xu cân đối hai lần, các kết quả có thể là $SS$, $SN$, $NS$, $NN$. Có $n=4$ kết quả có thể, đồng khả năng.

Biến cố "hai mặt khác nhau" có các kết quả thuận lợi là $SN$ và $NS$, tức là $k=2$. Xác suất là $\dfrac24=\dfrac12$.

Biến cố "cả hai mặt đều ngửa" có một kết quả thuận lợi là $NN$, tức là $k=1$. Xác suất là $\dfrac14$.

Vậy xác suất của biến cố "hai mặt khác nhau" là $\dfrac12$ và của biến cố "cả hai mặt đều ngửa" là $\dfrac14$.
:::

### Dạng 2. Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng

Xác suất thực nghiệm đến gần xác suất lí thuyết khi số lần thử tăng lên, nên hãy để ý số lần thử trước khi kết luận.

:::example
Giả sử trong $40$ ngày hè có $14$ ngày nắng nóng. Ước lượng xác suất một ngày hè là ngày nắng nóng và dự đoán số ngày nắng nóng trong $60$ ngày hè tới.

**Kiến thức:** xác suất thực nghiệm rồi nhân với số ngày.

**Các bước gợi ý**
1. Tính $\dfrac{14}{40}$.
2. Nhân với $60$.

**Lời giải**

Xác suất thực nghiệm là $\dfrac{14}{40}=35\%$. Số ngày nắng nóng dự đoán là $60\cdot0{,}35=21$.

Vậy xác suất khoảng $35\%$ và dự đoán khoảng $21$ ngày nắng nóng.
:::

### Dạng 3. Liệt kê kết quả có thể

Liệt kê đủ kết quả có thể là bước nền, và một bảng hay sơ đồ cây sẽ giúp bạn không bỏ sót.

:::example
Tung một đồng xu hai lần liên tiếp. Liệt kê các kết quả có thể.

**Lời giải**

Mỗi lần tung có hai khả năng S hoặc N. Ta ghi kết quả theo thứ tự lần thứ nhất, lần thứ hai:
$$SS,\quad SN,\quad NS,\quad NN.$$
Có $4$ kết quả có thể, và vì đồng xu cân đối nên chúng đồng khả năng.

Vậy các kết quả có thể là $SS$, $SN$, $NS$, $NN$.
:::

### Dạng 4. Tính xác suất thực nghiệm

Xác suất thực nghiệm chỉ là tỉ số giữa số lần xảy ra và tổng số lần thử.

:::example
Gieo một con xúc xắc cân đối $60$ lần, mặt $6$ chấm xuất hiện $12$ lần. Tính xác suất thực nghiệm của biến cố "mặt $6$ chấm" và so sánh với xác suất lí thuyết.

**Lời giải**

Xác suất thực nghiệm là $\dfrac{12}{60}=\dfrac15=0{,}2$. Xác suất lí thuyết của mặt $6$ chấm là $\dfrac16\approx0{,}167$.

Hai giá trị gần nhau; sự chênh lệch nhỏ là bình thường với $60$ lần thử.

Vậy xác suất thực nghiệm là $\dfrac15$, hơi lớn hơn xác suất lí thuyết $\dfrac16$.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Coi các kết quả không đồng khả năng là đồng khả năng.**

**Dễ nhầm.** Tung hai đồng xu có $3$ kết quả "hai ngửa", "hai sấp", "một ngửa một sấp", nên xác suất "một ngửa một sấp" là $\dfrac13$.

**Vì sao?** "một ngửa một sấp" gồm hai kết quả $SN$ và $NS$ nên khả năng gấp đôi các kết quả còn lại.

**Sửa lại.** Có $4$ kết quả đồng khả năng và xác suất là $\dfrac24=\dfrac12$.
:::

:::warning
**Cho rằng xác suất thực nghiệm phải bằng xác suất lí thuyết.**

**Dễ nhầm.** Tung đồng xu $10$ lần thì phải ra đúng $5$ lần ngửa.

**Vì sao?** Với số lần thử nhỏ, kết quả dao động; chỉ khi số lần thử lớn, xác suất thực nghiệm mới gần xác suất lí thuyết.

**Sửa lại.** $7$ lần ngửa trong $10$ lần là hoàn toàn bình thường.
:::

:::warning
**Lấy tỉ số thuận lợi trên không thuận lợi.**

**Dễ nhầm.** $P(\text{đỏ})=\dfrac37$ khi hộp có $3$ bi đỏ và $7$ bi khác.

**Vì sao?** Mẫu số phải là tổng số kết quả có thể $3+7=10$.

**Sửa lại.** $P(\text{đỏ})=\dfrac{3}{10}$.
:::

:::warning
**Tin rằng kết quả trước ảnh hưởng lần sau.**

**Dễ nhầm.** Sau $5$ lần liên tiếp ra mặt sấp thì lần sau nhiều khả năng ra mặt ngửa hơn.

**Vì sao?** Các lần tung độc lập nhau, đồng xu không "nhớ" kết quả trước.

**Sửa lại.** Xác suất ra mặt ngửa vẫn là $\dfrac12$.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Đổi số lần thử nhưng giữ nguyên mô hình. Theo bạn, đại lượng nào có thể thay đổi và xác suất lí thuyết nào vẫn giữ nguyên?

### Nhận biết

:::exercise Nhận biết
Gieo một con xúc xắc cân đối. Nêu các kết quả có thể, các kết quả thuận lợi cho biến cố "mặt xuất hiện có số chấm chia hết cho $3$" và tính xác suất của biến cố đó.

::hint
**Kiến thức:** $P(E)=\dfrac kn$.

**Các bước gợi ý**
1. Liệt kê $6$ kết quả có thể.
2. Chọn các số chia hết cho $3$.

::solution
Các kết quả có thể là $1$, $2$, $3$, $4$, $5$, $6$, nên $n=6$. Các kết quả thuận lợi là $3$ và $6$, nên $k=2$. Do đó xác suất là $\dfrac26=\dfrac13$.

Vậy xác suất là $\dfrac13$.
:::

:::exercise Nhận biết
Tung một đồng xu $50$ lần, được $27$ lần ngửa. Tính xác suất thực nghiệm của mặt ngửa, của mặt sấp và so sánh với $50\%$.

::hint
**Kiến thức:** xác suất thực nghiệm bằng số lần xảy ra chia cho số lần thử.

**Các bước gợi ý**
1. Tính số lần sấp.
2. Tính hai xác suất thực nghiệm.

::solution
Số lần sấp là $50-27=23$. Xác suất thực nghiệm của ngửa là $\dfrac{27}{50}=54\%$; của sấp là $\dfrac{23}{50}=46\%$. Cả hai gần $50\%$.

Vậy $54\%$ và $46\%$, gần xác suất lí thuyết $50\%$.
:::

### Thông hiểu

:::exercise Thông hiểu
Nhà máy kiểm tra ngẫu nhiên $250$ bóng đèn và thấy $5$ bóng hỏng (giả sử). Ước lượng xác suất một bóng bị hỏng và dự đoán số bóng hỏng trong lô $20\,000$ bóng.

::hint
**Kiến thức:** dự đoán bằng $n\cdot p$.

**Các bước gợi ý**
1. Tính xác suất thực nghiệm $\dfrac{5}{250}$.
2. Nhân với $20\,000$.

::solution
Xác suất thực nghiệm là $\dfrac{5}{250}=0{,}02=2\%$. Số bóng hỏng dự đoán là $20\,000\cdot0{,}02=400$.

Vậy xác suất hỏng khoảng $2\%$ và lô có khoảng $400$ bóng hỏng.
:::

:::exercise Thông hiểu
Một hộp có $4$ bi trắng và $6$ bi đen, cùng kích thước. Lấy ngẫu nhiên một bi. Tính xác suất lấy được bi trắng, bi đen và tổng hai xác suất đó.

::hint
**Kiến thức:** $n$ là tổng số bi.

**Các bước gợi ý**
1. Tính $n=4+6$.
2. Tính hai xác suất và cộng lại.

::solution
Hộp có $4+6=10$ bi, các bi cùng kích thước nên có $n=10$ kết quả có thể, đồng khả năng.

Gọi $T$ là biến cố "lấy được bi trắng" và $D$ là biến cố "lấy được bi đen". Có $4$ kết quả thuận lợi cho $T$ và $6$ kết quả thuận lợi cho $D$. Do đó
$$P(T)=\frac{4}{10}=\frac25,\qquad P(D)=\frac{6}{10}=\frac35.$$

Tổng hai xác suất là
$$P(T)+P(D)=\frac25+\frac35=1.$$

Kết quả này bằng $1$ vì $T$ và $D$ là hai biến cố đối nhau: mỗi lần lấy chắc chắn được một bi trắng hoặc một bi đen, không thể được cả hai.

Vậy xác suất lấy được bi trắng là $\dfrac25$, bi đen là $\dfrac35$ và tổng hai xác suất bằng $1$.
:::

:::exercise Thông hiểu
Một vòng quay chia thành $8$ phần bằng nhau, đánh số từ $1$ đến $8$. Tính xác suất của các biến cố:

a) $A$: "số chẵn lớn hơn $4$".

b) $B$: "số nhỏ hơn $9$".

c) $C$: "số $10$".

::hint
**Kiến thức:** biến cố chắc chắn có xác suất $1$, biến cố không thể có xác suất $0$.

**Các bước gợi ý**
1. Liệt kê các kết quả thuận lợi.
2. Chú ý các trường hợp đặc biệt.

::solution
Vòng quay chia thành $8$ phần bằng nhau, đánh số từ $1$ đến $8$, nên có $n=8$ kết quả có thể, đồng khả năng.

a) Các số chẵn lớn hơn $4$ là $6$ và $8$. Có $k=2$ kết quả thuận lợi, nên $P(A)=\dfrac28=\dfrac14$.

b) Mọi số từ $1$ đến $8$ đều nhỏ hơn $9$. Có $k=8$ kết quả thuận lợi, nên $P(B)=\dfrac88=1$. Đây là biến cố chắc chắn.

c) Trên vòng quay không có số $10$. Có $k=0$ kết quả thuận lợi, nên $P(C)=\dfrac08=0$. Đây là biến cố không thể.

Vậy $P(A)=\dfrac14$, $P(B)=1$, $P(C)=0$.
:::

### Vận dụng

:::exercise Vận dụng
Lớp 8A có $40$ học sinh, trong đó $18$ bạn nam. Chọn ngẫu nhiên một bạn để làm trực nhật. Tính xác suất bạn được chọn là nam và là nữ.

::hint
**Kiến thức:** số học sinh nữ bằng tổng trừ số nam.

**Các bước gợi ý**
1. Tính số bạn nữ.
2. Tính hai xác suất.

::solution
Số bạn nữ là $40-18=22$ (bạn).

Chọn ngẫu nhiên một bạn trong $40$ bạn nên có $n=40$ kết quả có thể, đồng khả năng.

Có $18$ kết quả thuận lợi cho biến cố "bạn được chọn là nam", nên xác suất là $\dfrac{18}{40}=\dfrac{9}{20}$.

Có $22$ kết quả thuận lợi cho biến cố "bạn được chọn là nữ", nên xác suất là $\dfrac{22}{40}=\dfrac{11}{20}$.

Kiểm tra: $\dfrac{9}{20}+\dfrac{11}{20}=1$, đúng vì hai biến cố đối nhau.

Vậy xác suất bạn được chọn là nam là $\dfrac9{20}$ và là nữ là $\dfrac{11}{20}$.

**Đáp số.** $\dfrac{9}{20}$; $\dfrac{11}{20}$.
:::

:::exercise Vận dụng
Một hộp có $5$ bi đỏ và $15$ bi xanh. Lấy ngẫu nhiên một bi, ghi màu rồi trả lại, lặp lại $200$ lần. Tính xác suất lí thuyết lấy được bi đỏ và dự đoán số lần lấy được bi đỏ.

::hint
**Kiến thức:** xác suất lí thuyết $\dfrac kn$; dự đoán bằng $n\cdot p$.

**Các bước gợi ý**
1. Tính xác suất lí thuyết của bi đỏ.
2. Nhân với $200$.

::solution
Xác suất lí thuyết lấy bi đỏ là $\dfrac{5}{20}=\dfrac14$. Số lần dự đoán là $200\cdot\dfrac14=50$.

Vậy dự đoán khoảng $50$ lần lấy được bi đỏ.

**Đáp số.** $\dfrac14$; khoảng $50$ lần.
:::

:::exercise Vận dụng
Lập các số có hai chữ số khác nhau từ các chữ số $1$, $2$, $3$. Chọn ngẫu nhiên một số trong các số đó. Tính xác suất số được chọn là số chẵn. (Ôn lại cách viết xác suất bằng phân số tối giản.)

::hint
**Kiến thức:** số chẵn có chữ số tận cùng chẵn.

**Các bước gợi ý**
1. Liệt kê các số có hai chữ số khác nhau.
2. Đếm các số chẵn.

::solution
Các số có hai chữ số khác nhau lập từ các chữ số $1$, $2$, $3$ là $12$, $13$, $21$, $23$, $31$, $32$. Có $n=6$ kết quả có thể, đồng khả năng.

Gọi $A$ là biến cố "số được chọn là số chẵn". Số chẵn là số có chữ số tận cùng chẵn, nên các số chẵn trong các số trên là $12$ và $32$. Có $k=2$ kết quả thuận lợi.

Xác suất của biến cố $A$ là $\dfrac26$. Chia cả tử và mẫu cho ước chung lớn nhất là $2$, ta được phân số tối giản
$$P(A)=\frac26=\frac13.$$

Vậy xác suất để số được chọn là số chẵn bằng $\dfrac13$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Gieo cùng lúc hai con xúc xắc $72$ lần; tổng số chấm bằng $7$ xuất hiện $15$ lần. Tính xác suất thực nghiệm của biến cố đó và so với xác suất lí thuyết $\dfrac16$. Nếu dùng xác suất thực nghiệm để dự đoán cho $600$ lần gieo thì được bao nhiêu lần, và con số lí thuyết là bao nhiêu? Nhận xét.

::hint
**Kiến thức:** dự đoán bằng $n\cdot p$ với $p$ thực nghiệm hoặc lí thuyết.

**Các bước gợi ý**
1. Tính $\dfrac{15}{72}$ và $72\cdot\dfrac16$.
2. Tính $600\cdot\dfrac{15}{72}$ và $600\cdot\dfrac16$.

::solution

Hãy giữ riêng hai cách ước tính. Một cách dựa trên những lần đã gieo, cách kia dựa trên các kết quả đồng khả năng của hai con xúc xắc cân đối.

Gọi $A$ là biến cố "tổng số chấm của hai con xúc xắc bằng $7$".

Xác suất thực nghiệm của $A$ là
$$P(A)=\frac{15}{72}=\frac{5}{24}\approx20{,}8\%.$$

Xác suất lí thuyết là $\dfrac16\approx16{,}7\%$. Vì $20{,}8\%>16{,}7\%$ nên xác suất thực nghiệm lớn hơn xác suất lí thuyết. Cụ thể, theo lí thuyết ta mong đợi $72\cdot\dfrac16=12$ lần, còn thực tế được $15$ lần.

Dự đoán cho $600$ lần gieo theo xác suất thực nghiệm:
$$600\cdot\frac{5}{24}=125\ (\text{lần}).$$

Theo xác suất lí thuyết:
$$600\cdot\frac16=100\ (\text{lần}).$$

*Nhận xét.* $72$ lần thử còn ít nên xác suất thực nghiệm chưa đáng tin; với tổng cặp đồng khả năng ta nên dùng xác suất lí thuyết $\dfrac16$.

Vậy xác suất thực nghiệm là $\dfrac{5}{24}$, lớn hơn xác suất lí thuyết $\dfrac16$; dự đoán theo thực nghiệm là $125$ lần, còn theo lí thuyết là $100$ lần.
:::

:::exercise Vận dụng cao
Hộp có 3 bi đỏ, 5 bi xanh. Thêm ít nhất bao nhiêu bi vàng để xác suất lấy ngẫu nhiên một bi không xanh bằng $\frac23$? Các bi có cùng kích thước và khả năng được lấy như nhau.
::hint
Đếm số bi không xanh và tổng số bi.
::solution
Sau khi thêm $n$ viên, có $3+n$ viên không xanh trong tổng số $8+n$ viên.

Gọi $n$ là số bi vàng thêm vào. Ta có $\frac{3+n}{8+n}=\frac23$, suy ra $n=7$. Kiểm tra: 10 trong 15 bi không xanh, đúng $\frac23$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Kết quả có thể và kết quả thuận lợi. Cách tính xác suất của biến cố bằng tỉ số](lesson:possible-favourable-outcomes)
- [Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng](lesson:experimental-theoretical-probability)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g8-probability) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
