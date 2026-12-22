---
title: "Biến cố và xác suất (lớp 7)"
slug: bien-co-va-xac-suat-lop-7
grade: 7
chapter: g7-events-probability
description: "Toán lớp 7 • Biến cố và xác suất (lớp 7). Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Hộp A có ba viên bi đỏ trong mười viên, còn hộp B có hai viên đỏ trong năm viên. Nếu được chọn hộp để rút ngẫu nhiên một viên, bạn chọn hộp nào để dễ lấy được bi đỏ hơn?

Để chọn hộp, bạn cần so sánh khả năng xảy ra chứ không chỉ đếm số bi đỏ. Cẩm nang này giúp bạn làm quen với biến cố và xác suất, từ những trò chơi rất gần gũi.

## Kiến thức cần nhớ

:::definition Phép thử ngẫu nhiên
Phép thử ngẫu nhiên là một hoạt động mà ta không thể đoán trước kết quả, nhưng biết được tất cả các kết quả có thể xảy ra. Mỗi khả năng riêng lẻ gọi là một **kết quả**.

:::

:::definition Biến cố
Biến cố là một sự kiện liên quan đến kết quả của phép thử. Có ba loại:
- **Biến cố chắc chắn**: luôn xảy ra.
- **Biến cố không thể**: không bao giờ xảy ra.
- **Biến cố ngẫu nhiên**: có thể xảy ra, cũng có thể không xảy ra.
:::

:::theorem Xác suất của biến cố
Nếu phép thử có $n$ kết quả đồng khả năng và biến cố $A$ có $k$ kết quả thuận lợi thì xác suất của $A$ là
$$P(A)=\frac{k}{n}.$$
Luôn có $0\le P(A)\le1$. Biến cố chắc chắn có xác suất $1$, biến cố không thể có xác suất $0$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Làm quen với biến cố

Bạn dùng dạng này khi cần liệt kê những gì có thể xảy ra trong một phép thử.

:::example
Một túi có $4$ bi đỏ, $3$ bi xanh, $2$ bi vàng và $1$ bi trắng, các viên bi giống hệt nhau về kích thước. Lấy ngẫu nhiên một viên bi.

a) Tính xác suất lấy được bi đỏ.

b) Tính xác suất lấy được bi không phải màu xanh.

c) Màu bi nào có khả năng được lấy ra cao nhất?

**Kiến thức:** số kết quả có thể là tổng số bi; "không phải màu xanh" gồm các bi đỏ, vàng, trắng.

**Các bước gợi ý**
1. Tính tổng số bi.
2. Ở b), cộng số bi đỏ, vàng, trắng, hoặc lấy tổng trừ số bi xanh.
3. Ở c), so sánh số bi của từng màu.

**Lời giải**

Tổng số bi trong túi là $4+3+2+1=10$. Các viên bi giống hệt nhau về kích thước nên lấy ngẫu nhiên một viên có $10$ kết quả đồng khả năng.

a) Có $4$ bi đỏ nên có $4$ kết quả thuận lợi. Do đó xác suất lấy được bi đỏ là
$$\frac{4}{10}=\frac25.$$

b) Số bi không phải màu xanh là $10-3=7$. Do đó xác suất lấy được bi không phải màu xanh là $\dfrac{7}{10}$.

c) Số bi mỗi màu là: đỏ $4$, xanh $3$, vàng $2$, trắng $1$. Màu đỏ có nhiều bi nhất nên xác suất lấy được bi đỏ là lớn nhất.

Vậy xác suất lấy được bi đỏ là $\dfrac25$, xác suất lấy được bi không phải màu xanh là $\dfrac{7}{10}$, và màu đỏ có khả năng được lấy ra cao nhất.
:::

### Dạng 2. Làm quen với xác suất của biến cố

Xác suất cho biết khả năng xảy ra của biến cố, nên hãy luôn so sánh theo tỉ số chứ đừng chỉ nhìn số lượng.

:::example
Hộp $A$ có $3$ bi đỏ và $7$ bi xanh. Hộp $B$ có $2$ bi đỏ và $3$ bi xanh. Lấy ngẫu nhiên một viên bi từ mỗi hộp. Lấy từ hộp nào thì khả năng được bi đỏ lớn hơn? Vì sao?

**Kiến thức:** tính xác suất lấy bi đỏ ở mỗi hộp rồi so sánh hai phân số.

**Các bước gợi ý**
1. Tìm tổng số bi của mỗi hộp.
2. Tính hai xác suất, rồi quy đồng mẫu số để so sánh.

**Lời giải**

Một viên bi đỏ trong hộp ít bi có thể dễ rút trúng hơn bạn tưởng. Ta cần so số bi đỏ với tổng số bi trong từng hộp.

Lấy ngẫu nhiên một viên bi từ một hộp thì mọi viên bi trong hộp có khả năng được lấy như nhau. Xác suất lấy được bi đỏ bằng số bi đỏ chia cho tổng số bi trong hộp.

Hộp $A$ có $3+7=10$ viên bi, trong đó có $3$ bi đỏ. Gọi $P_A$ là xác suất lấy được bi đỏ từ hộp $A$, ta có
$$P_A=\frac{3}{10}.$$

Hộp $B$ có $2+3=5$ viên bi, trong đó có $2$ bi đỏ. Gọi $P_B$ là xác suất lấy được bi đỏ từ hộp $B$, ta có
$$P_B=\frac25=\frac{4}{10}.$$

Hai phân số đã có cùng mẫu số $10$ và $3<4$ nên $\dfrac{3}{10}<\dfrac{4}{10}$, tức là $P_A<P_B$.

Vậy lấy từ hộp $B$ thì khả năng được bi đỏ lớn hơn, vì $\dfrac25>\dfrac{3}{10}$.
:::

### Dạng 3. Phân loại biến cố

Phân loại biến cố chắc chắn, không thể hay ngẫu nhiên giúp bạn hình dung kết quả trước khi tính.

:::example
Gieo một con xúc xắc cân đối có $6$ mặt. Mỗi biến cố sau là chắc chắn, không thể hay ngẫu nhiên?

a) Số chấm xuất hiện nhỏ hơn $7$.

b) Số chấm xuất hiện là $7$.

c) Số chấm xuất hiện là số chẵn.

d) Số chấm xuất hiện lớn hơn $4$.

**Lời giải**

Các kết quả có thể là $1$, $2$, $3$, $4$, $5$, $6$. Với mỗi biến cố, ta xem nó xảy ra với mọi kết quả, với không kết quả nào, hay chỉ với một số kết quả.

a) Cả sáu kết quả đều nhỏ hơn $7$, nên biến cố luôn xảy ra: chắc chắn.

b) Không kết quả nào bằng $7$, nên biến cố không bao giờ xảy ra: không thể.

c) Biến cố xảy ra khi ra $2$, $4$, $6$ và không xảy ra khi ra $1$, $3$, $5$: ngẫu nhiên.

d) Biến cố xảy ra khi ra $5$ hoặc $6$ và không xảy ra khi ra $1$, $2$, $3$, $4$: ngẫu nhiên.

Vậy a) chắc chắn; b) không thể; c) và d) ngẫu nhiên.
:::

### Dạng 4. Lấy bi trong hộp

Bài lấy bi là cách quen thuộc để luyện đếm kết quả thuận lợi một cách cẩn thận.

:::example
Một hộp có $12$ viên bi cùng kích thước: $5$ bi đỏ, $4$ bi xanh, $3$ bi vàng. Lấy ngẫu nhiên một viên bi. Tính xác suất của biến cố $A$: "Lấy được bi đỏ" và biến cố $B$: "Lấy được bi xanh".

**Lời giải**

Các viên bi cùng kích thước nên $12$ kết quả có thể có khả năng như nhau. Ta đếm kết quả thuận lợi của từng biến cố rồi lập tỉ số $\dfrac{k}{n}$ với $n=12$:

$$P(A)=\dfrac{5}{12},\qquad P(B)=\dfrac{4}{12}=\dfrac13.$$

Ở biến cố $B$ ta rút gọn bằng cách chia cả tử và mẫu cho $4$. Vậy xác suất lấy được bi đỏ là $\dfrac{5}{12}$, xác suất lấy được bi xanh là $\dfrac13$.

**Kiểm tra.** Ba màu có $5+4+3=12$ viên, đúng bằng tổng số bi.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Thấy hai khả năng thì cho xác suất là $\dfrac12$.**

**Dễ nhầm.** Vòng quay có "có giải" hoặc "không giải", nên xác suất trúng giải là $\dfrac12$.

**Vì sao?** Hai trường hợp này không đồng khả năng, một bên chiếm $7$ ô và một bên chiếm $5$ ô.

**Sửa lại.** Đếm các kết quả đồng khả năng ($12$ ô) rồi lấy $\dfrac{7}{12}$.
:::

:::warning
**Viết ngược tỉ số.**

**Dễ nhầm.** $P(\text{bi đỏ})=\dfrac{12}{5}$.

**Vì sao?** Xác suất không thể lớn hơn $1$.

**Sửa lại.** $\dfrac{5}{12}$, tức là số kết quả thuận lợi chia cho số kết quả có thể.
:::

:::warning
**Nghĩ rằng phép thử "nhớ" lần trước.**

**Dễ nhầm.** Đồng xu vừa ra mặt sấp $5$ lần liên tiếp nên lần sau chắc chắn ra mặt ngửa.

**Vì sao?** Mỗi lần tung là độc lập, đồng xu không nhớ.

**Sửa lại.** Lần nào cũng có $2$ kết quả đồng khả năng, xác suất ra mặt ngửa vẫn là $\dfrac12$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Trước khi tính xác suất, thử liệt kê các kết quả và giải thích vì sao chúng có hoặc không có cùng khả năng xảy ra.

### Nhận biết

:::exercise Nhận biết
Gieo một con xúc xắc cân đối.

a) Liệt kê các kết quả có thể.

b) Biến cố $A$: "Số chấm là số lẻ". Liệt kê các kết quả thuận lợi cho $A$ và tính $P(A)$.

::hint
**Kiến thức:** $P(A)=\dfrac{k}{n}$, với $n$ là số kết quả có thể và $k$ là số kết quả thuận lợi.

**Các bước gợi ý**
1. Viết các số chấm từ $1$ đến $6$.
2. Chọn ra các số lẻ rồi lập tỉ số.

::solution
Gieo một con xúc xắc cân đối, các mặt có số chấm từ $1$ đến $6$ và khả năng xuất hiện của mỗi mặt là như nhau.

a) Các kết quả có thể là $1$, $2$, $3$, $4$, $5$, $6$. Có tất cả $n=6$ kết quả.

b) Biến cố $A$: "Số chấm là số lẻ". Các kết quả thuận lợi cho $A$ là $1$, $3$, $5$, nên $k=3$.

Áp dụng công thức $P(A)=\dfrac kn$, ta có
$$P(A)=\frac36=\frac12.$$

Vậy có $6$ kết quả có thể và $P(A)=\dfrac12$.
:::

:::exercise Nhận biết
Mỗi biến cố sau là chắc chắn, không thể hay ngẫu nhiên?

a) Rút một thẻ từ hộp chỉ có thẻ xanh: thẻ rút được màu xanh.

b) Tung một đồng xu: xuất hiện mặt sấp.

c) Gieo một con xúc xắc: số chấm bằng $0$.

d) Một túi có $5$ bi đỏ và $3$ bi xanh, lấy một bi: được bi vàng.

e) Cũng túi đó, lấy một bi: được bi đỏ hoặc bi xanh.

::hint
**Kiến thức:** chắc chắn là luôn xảy ra; không thể là không bao giờ xảy ra; còn lại là ngẫu nhiên.

**Các bước gợi ý**
1. Ở a), trong hộp có thẻ màu nào khác không?
2. Ở c), xúc xắc có mặt $0$ chấm không?
3. Ở d) và e), túi có những màu bi nào?

::solution
Ta xét từng biến cố xem nó xảy ra với mọi kết quả (chắc chắn), không xảy ra với kết quả nào (không thể), hay chỉ xảy ra với một số kết quả (ngẫu nhiên).

a) Hộp chỉ có thẻ xanh nên mọi thẻ rút ra đều xanh. Biến cố này luôn xảy ra: chắc chắn.

b) Đồng xu có thể xuất hiện mặt sấp hoặc mặt ngửa, ta không biết trước kết quả. Biến cố này có thể xảy ra, có thể không: ngẫu nhiên.

c) Con xúc xắc chỉ có các mặt từ $1$ đến $6$ chấm, không có mặt $0$ chấm. Biến cố này không bao giờ xảy ra: không thể.

d) Túi chỉ có bi đỏ và bi xanh, không có bi vàng nên không thể lấy được bi vàng: không thể.

e) Túi chỉ có bi đỏ và bi xanh nên bi lấy ra luôn thuộc một trong hai màu đó. Biến cố này luôn xảy ra: chắc chắn.

Vậy a) chắc chắn; b) ngẫu nhiên; c) không thể; d) không thể; e) chắc chắn.

**Đáp số.** a) chắc chắn; b) ngẫu nhiên; c) không thể; d) không thể; e) chắc chắn.
:::

### Thông hiểu

:::exercise Thông hiểu
Gieo một con xúc xắc cân đối. Liệt kê các kết quả thuận lợi và tính xác suất của các biến cố:

a) $A$: "số chấm là số nguyên tố".

b) $B$: "số chấm lớn hơn $2$ và nhỏ hơn $6$".

c) $C$: "số chấm chia hết cho $7$".

::hint
**Kiến thức:** $P=\dfrac{k}{6}$ với $k$ là số kết quả thuận lợi trong sáu kết quả $1$ đến $6$.

**Các bước gợi ý**
1. Ở a), nhớ rằng $1$ không phải số nguyên tố.
2. Ở b), các số lớn hơn $2$ và nhỏ hơn $6$ là $3$, $4$, $5$.
3. Ở c), có số nào trong $1$ đến $6$ chia hết cho $7$ không?

::solution
Gieo một con xúc xắc cân đối có $6$ kết quả đồng khả năng: $1$, $2$, $3$, $4$, $5$, $6$.

Xác suất của biến cố bằng số kết quả thuận lợi chia cho tổng số kết quả có thể.

a) Các số nguyên tố trong các kết quả trên là $2$, $3$, $5$. Có $3$ kết quả thuận lợi cho $A$.

Do đó $P(A)=\dfrac36=\dfrac12$.

b) Các số lớn hơn $2$ và nhỏ hơn $6$ là $3$, $4$, $5$. Có $3$ kết quả thuận lợi cho $B$.

Do đó $P(B)=\dfrac36=\dfrac12$.

c) Không có số nào từ $1$ đến $6$ chia hết cho $7$, nên không có kết quả thuận lợi cho $C$. Biến cố $C$ là biến cố không thể.

Do đó $P(C)=\dfrac06=0$.

Vậy $P(A)=\dfrac12$; $P(B)=\dfrac12$; $P(C)=0$.
:::

:::exercise Thông hiểu
Một hộp có $12$ thẻ giống hệt nhau, đánh số từ $1$ đến $12$. Rút ngẫu nhiên một thẻ. Tính xác suất của các biến cố: "thẻ số chia hết cho $3$", "thẻ số nguyên tố", "thẻ số lớn hơn $12$". Biến cố nào trong ba biến cố ấy dễ xảy ra hơn: chia hết cho $3$ hay nguyên tố?

::hint
**Kiến thức:** có $12$ kết quả đồng khả năng; so sánh hai phân số cùng mẫu $12$.

**Các bước gợi ý**
1. Liệt kê các thẻ chia hết cho $3$: bắt đầu từ $3$, cứ cách $3$ đơn vị.
2. Liệt kê các số nguyên tố từ $1$ đến $12$ (không có số $1$).
3. So sánh hai số kết quả thuận lợi.

::solution
Rút ngẫu nhiên một thẻ trong $12$ thẻ giống hệt nhau nên có $12$ kết quả đồng khả năng: $1$, $2$, $\dots$, $12$.

Biến cố "thẻ số chia hết cho $3$": các thẻ thoả mãn là $3$, $6$, $9$, $12$, có $4$ kết quả thuận lợi. Do đó xác suất là
$$\frac{4}{12}=\frac13.$$

Biến cố "thẻ số nguyên tố": các thẻ thoả mãn là $2$, $3$, $5$, $7$, $11$, có $5$ kết quả thuận lợi. Do đó xác suất là $\dfrac{5}{12}$.

Biến cố "thẻ số lớn hơn $12$": các thẻ đều mang số không vượt quá $12$, nên không có kết quả thuận lợi. Đây là biến cố không thể, xác suất bằng $0$.

So sánh hai biến cố đầu: $\dfrac{4}{12}<\dfrac{5}{12}$, tức là $\dfrac13<\dfrac{5}{12}$.

Vậy xác suất của ba biến cố lần lượt là $\dfrac13$; $\dfrac{5}{12}$; $0$, và biến cố "thẻ số nguyên tố" dễ xảy ra hơn biến cố "thẻ số chia hết cho $3$".
:::

:::exercise Thông hiểu
Một túi có $20$ tấm thẻ ghi các số từ $1$ đến $20$. Rút ngẫu nhiên một thẻ. Tính xác suất để thẻ rút được:

a) ghi số nhỏ hơn $6$;

b) ghi số chẵn;

c) ghi số có một chữ số.

::hint
**Kiến thức:** $n=20$; đếm các số thoả mãn từng điều kiện để tìm $k$.

**Các bước gợi ý**
1. Liệt kê các số thoả mãn mỗi điều kiện.
2. Lập tỉ số $\dfrac{k}{20}$ và rút gọn.

::solution
Trong túi có $20$ tấm thẻ ghi các số từ $1$ đến $20$, rút ngẫu nhiên một thẻ nên có $n=20$ kết quả đồng khả năng.

a) Các số nhỏ hơn $6$ là $1$, $2$, $3$, $4$, $5$, nên $k=5$.

Do đó
$$P=\frac{5}{20}=\frac14.$$

b) Các số chẵn từ $1$ đến $20$ là $2$, $4$, $\dots$, $20$. Có $20:2=10$ số, nên $k=10$.

Do đó
$$P=\frac{10}{20}=\frac12.$$

c) Các số có một chữ số là $1$, $2$, $\dots$, $9$, nên $k=9$.

Do đó
$$P=\frac{9}{20}.$$

Vậy xác suất để thẻ rút được ghi số nhỏ hơn $6$, ghi số chẵn, ghi số có một chữ số lần lượt là $\dfrac14$, $\dfrac12$, $\dfrac{9}{20}$.
:::

### Vận dụng

:::exercise Vận dụng
Tìm lỗi sai trong lời giải của hai bạn rồi sửa lại.

a) Mai: "Hộp có $5$ bi đỏ và $1$ bi xanh. Hộp chỉ có hai màu nên xác suất lấy được bi xanh là $\dfrac12$."

b) Bình: "Gieo xúc xắc, biến cố $M$: số chấm chia hết cho $2$. Các kết quả thuận lợi là $2, 4, 6$ nên $P(M)=\dfrac33=1$."

::hint
**Kiến thức:** $P=\dfrac{k}{n}$; $n$ là tổng số kết quả có thể và các kết quả phải có khả năng như nhau.

**Các bước gợi ý**
1. Với mỗi câu, tìm xem $n$ đã được đếm đúng chưa.
2. Tính lại.

::solution
Xác suất của biến cố bằng $\dfrac kn$, trong đó $n$ là số kết quả có thể (đồng khả năng) và $k$ là số kết quả thuận lợi.

a) Lỗi sai của Mai: bạn coi hai màu có khả năng như nhau, nhưng bi đỏ nhiều hơn bi xanh nên hai màu không đồng khả năng. Mỗi viên bi mới là một kết quả đồng khả năng.

Sửa lại: hộp có $5+1=6$ viên bi nên $n=6$; có $1$ bi xanh nên $k=1$. Do đó
$$P=\frac16.$$

b) Lỗi sai của Bình: bạn lấy $n=3$ (chỉ đếm các kết quả thuận lợi), trong khi con xúc xắc có $6$ kết quả có thể.

Sửa lại: $n=6$, $k=3$ (các kết quả $2$, $4$, $6$). Do đó
$$P(M)=\frac36=\frac12.$$

Vậy xác suất lấy được bi xanh là $\dfrac16$ và $P(M)=\dfrac12$.
:::

:::exercise Vận dụng
Một hộp có $30$ viên bi, được ghi lại trong bảng sau:

| Màu | Đỏ | Xanh | Vàng | Trắng |
|---|---|---|---|---|
| Số viên | $6$ | $9$ | $5$ | $10$ |

Lấy ngẫu nhiên một viên bi. Tính xác suất lấy được mỗi màu rồi cộng bốn xác suất lại.

::hint
**Kiến thức:** $n$ là tổng số viên bi trong bảng; $k$ là số viên của màu đang xét.

**Các bước gợi ý**
1. Cộng các số trong bảng để kiểm tra $n=30$.
2. Tính bốn tỉ số $\dfrac{k}{30}$ và rút gọn.
3. Cộng bốn xác suất.

::solution
Tổng số viên bi trong hộp là
$$6+9+5+10=30,$$
nên lấy ngẫu nhiên một viên bi có $n=30$ kết quả đồng khả năng.

Xác suất lấy được mỗi màu bằng số bi màu đó chia cho $30$:
$$P(\text{đỏ})=\frac{6}{30}=\frac15,\qquad P(\text{xanh})=\frac{9}{30}=\frac{3}{10},$$
$$P(\text{vàng})=\frac{5}{30}=\frac16,\qquad P(\text{trắng})=\frac{10}{30}=\frac13.$$

Tổng bốn xác suất là
$$\frac{6+9+5+10}{30}=\frac{30}{30}=1.$$

Vậy xác suất lấy được bi đỏ, xanh, vàng, trắng lần lượt là $\dfrac15$, $\dfrac{3}{10}$, $\dfrac16$, $\dfrac13$ và tổng bốn xác suất bằng $1$.
:::

:::exercise Vận dụng
Một vòng quay được chia thành $10$ ô bằng nhau gồm bốn loại: Giải nhất, Giải nhì, Giải ba và "Không giải". Cần thiết kế sao cho xác suất trúng Giải nhất là $\dfrac{1}{10}$, trúng Giải nhì là $\dfrac15$ và trúng Giải ba là $\dfrac{3}{10}$.

a) Mỗi loại cần bao nhiêu ô?

b) Xác suất không trúng giải là bao nhiêu?

::hint
**Kiến thức:** xác suất $=\dfrac{\text{số ô}}{10}$, nên số ô $=$ xác suất $\cdot10$.

**Các bước gợi ý**
1. Đưa $\dfrac15$ về mẫu $10$.
2. Tính số ô Giải nhất, Giải nhì, Giải ba.
3. Số ô "Không giải" là phần còn lại của $10$ ô.

::solution
Vòng quay có $10$ ô bằng nhau nên xác suất trúng một loại giải bằng số ô của loại đó chia cho $10$.

a) Xác suất trúng Giải nhất là $\dfrac{1}{10}$, nên cần $1$ ô Giải nhất.

Xác suất trúng Giải nhì là $\dfrac15=\dfrac{2}{10}$, nên cần $2$ ô Giải nhì.

Xác suất trúng Giải ba là $\dfrac{3}{10}$, nên cần $3$ ô Giải ba.

Số ô "Không giải" là
$$10-1-2-3=4.$$

b) Có $4$ ô "Không giải" trong $10$ ô, nên xác suất không trúng giải là
$$\frac{4}{10}=\frac25.$$

Kiểm tra: $\dfrac{1}{10}+\dfrac{2}{10}+\dfrac{3}{10}+\dfrac{4}{10}=1$.

Vậy cần $1$ ô Giải nhất, $2$ ô Giải nhì, $3$ ô Giải ba, $4$ ô "Không giải"; xác suất không trúng giải là $\dfrac25$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Một hộp có $3$ thẻ đỏ và một số thẻ xanh, các thẻ giống hệt nhau. Rút ngẫu nhiên một thẻ thì xác suất rút được thẻ xanh là $\dfrac25$. Hộp có bao nhiêu thẻ xanh?

::hint
**Kiến thức:** rút được thẻ xanh hoặc thẻ đỏ là biến cố chắc chắn, nên hai xác suất cộng lại bằng $1$.

**Các bước gợi ý**
1. Tính xác suất rút được thẻ đỏ: $1-\dfrac25$.
2. $3$ thẻ đỏ ứng với phân số đó của tổng số thẻ; từ đó tìm tổng số thẻ.
3. Lấy tổng số thẻ trừ số thẻ đỏ.

::solution
Mỗi thẻ rút ra chắc chắn là đỏ hoặc xanh, nên xác suất rút được thẻ đỏ là $1-\dfrac25=\dfrac35$.

Như vậy $3$ thẻ đỏ chiếm $\dfrac35$ tổng số thẻ. Cứ mỗi $\dfrac15$ tổng số thẻ ứng với $3:3=1$ thẻ, nên tổng số thẻ là $5\cdot1=5$.

Số thẻ xanh là $5-3=2$. Kiểm tra: $\dfrac25$ đúng bằng xác suất rút thẻ xanh.

Vậy hộp có $2$ thẻ xanh.
:::

:::exercise Vận dụng cao
Rút ngẫu nhiên một thẻ từ 24 thẻ đánh số 1 đến 24. A thắng nếu số rút được chia hết cho 4 hoặc 6. B thắng trong các trường hợp còn lại. Cần thêm ít nhất bao nhiêu thẻ mang số 24 để trò chơi công bằng?
::hint
Đếm các số chia hết đồng thời cho 4 và 6.
::solution
A có $6+4-2=8$ thẻ thắng, B có 16. Thêm $16-8=8$ thẻ. Kiểm tra: mỗi bên có xác suất $16/32=1/2$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Làm quen với biến cố](lesson:intro-to-events)
- [Làm quen với xác suất của biến cố](lesson:intro-to-probability)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:g7-events-probability). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
