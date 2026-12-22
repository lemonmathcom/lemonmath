---
title: "Xác suất của biến cố trong mô hình xác suất đơn giản"
slug: xac-suat-cua-bien-co-trong-mo-hinh-xac-suat-don-gian-lop-9
grade: 9
chapter: g9-probability-models
description: "Toán lớp 9 • Xác suất của biến cố trong mô hình xác suất đơn giản. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Gieo hai con xúc xắc cân đối rồi nhân số chấm lại. Bạn có thể được một số chính phương ngay cả khi hai mặt hiện ra khác nhau không?

Để trả lời chắc chắn, bạn cần liệt kê đủ mọi kết quả có thể của phép thử. Cẩm nang này giúp bạn mô tả không gian mẫu và tính xác suất của biến cố một cách có hệ thống.

## Kiến thức cần nhớ

:::definition Phép thử ngẫu nhiên và không gian mẫu
- **Phép thử ngẫu nhiên** (gọi tắt là phép thử) là một hoạt động mà ta không thể biết trước kết quả của nó.
- Tập hợp tất cả các kết quả có thể xảy ra của phép thử gọi là **không gian mẫu** của phép thử, kí hiệu là $\Omega$.
:::

:::definition Biến cố và kết quả thuận lợi
- Một **biến cố** liên quan tới phép thử là một sự kiện mà việc nó xảy ra hay không xảy ra tuỳ thuộc vào kết quả của phép thử.
- Một kết quả của phép thử làm cho biến cố $A$ xảy ra gọi là một **kết quả thuận lợi** cho $A$.
:::

:::theorem Công thức tính xác suất
Giả sử các kết quả có thể của một phép thử là đồng khả năng. Khi đó, xác suất của biến cố $A$ là
$$P(A)=\frac{k}{n},$$
trong đó $n$ là số phần tử của không gian mẫu, $k$ là số kết quả thuận lợi cho $A$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Phép thử ngẫu nhiên và không gian mẫu

Bạn dùng dạng này khi cần mô tả phép thử và liệt kê không gian mẫu của nó.

:::example
Giả sử căng tin trường có ba món chính: cơm gà (C), bún (B), xôi (X), và hai loại đồ uống: sữa (S), nước cam (O). Bạn Minh chọn ngẫu nhiên một món chính và một đồ uống. Lập bảng mô tả không gian mẫu.

**Kiến thức:** bảng: hàng là món chính, cột là đồ uống.

**Các bước gợi ý**
1. Kẻ bảng $3$ hàng, $2$ cột.
2. Mỗi ô là một cặp (món chính; đồ uống).

**Lời giải**

Bảng có $3$ hàng C, B, X và $2$ cột S, O, mỗi ô là một kết quả, nên

$$\Omega=\{(C;S);\ (C;O);\ (B;S);\ (B;O);\ (X;S);\ (X;O)\}.$$

Vậy không gian mẫu có $3\cdot2=6$ phần tử.
:::

### Dạng 2. Xác suất của biến cố liên quan tới phép thử

Khi các kết quả đồng khả năng, xác suất bằng số kết quả thuận lợi chia cho số phần tử của không gian mẫu.

:::example
Gieo hai con xúc xắc cân đối. Tính xác suất của biến cố "Tổng số chấm không nhỏ hơn $10$".

**Kiến thức:** $n=36$; tổng có thể là $10$, $11$, $12$.

**Các bước gợi ý**
1. Liệt kê các cặp có tổng $10$, $11$, $12$.
2. Tính $\dfrac{k}{36}$.

**Lời giải**

Mỗi kết quả là một cặp $(i; j)$, trong đó $i$, $j$ lần lượt là số chấm trên con xúc xắc thứ nhất và thứ hai. Không gian mẫu có $6\cdot6=36$ kết quả đồng khả năng.

Gọi $A$ là biến cố "Tổng số chấm không nhỏ hơn $10$", tức là tổng bằng $10$, $11$ hoặc $12$.

- Tổng bằng $10$: $(4; 6)$, $(5; 5)$, $(6; 4)$;
- Tổng bằng $11$: $(5; 6)$, $(6; 5)$;
- Tổng bằng $12$: $(6; 6)$.

Có $6$ kết quả thuận lợi cho $A$. Do đó
$$P(A)=\frac{6}{36}=\frac16.$$

Vậy xác suất để tổng số chấm không nhỏ hơn $10$ là $\dfrac16$.
:::

### Dạng 3. Mô tả không gian mẫu

Một bảng hai chiều hay sơ đồ cây giúp bạn mô tả không gian mẫu mà không bỏ sót.

:::example
Mô tả không gian mẫu của mỗi phép thử sau và cho biết không gian mẫu có bao nhiêu phần tử.

a) Gieo một con xúc xắc và quan sát số chấm xuất hiện.

b) Rút ngẫu nhiên một quả bóng từ túi có ba quả bóng màu xanh (X), đỏ (Đ), vàng (V).

c) Tung một đồng xu và quan sát mặt xuất hiện (S là sấp, N là ngửa).

**Lời giải**

a) Ta có $\Omega=\{1; 2; 3; 4; 5; 6\}$, gồm $6$ phần tử.

b) Ta có $\Omega=\{X; Đ; V\}$, gồm $3$ phần tử.

c) Ta có $\Omega=\{S; N\}$, gồm $2$ phần tử.
:::

### Dạng 4. Liệt kê kết quả thuận lợi

Liệt kê kết quả thuận lợi cẩn thận là bước quyết định độ chính xác của xác suất.

:::example
Tung hai đồng xu. Xét các biến cố $A$: "Hai đồng xu xuất hiện cùng mặt" và $B$: "Có ít nhất một đồng xu xuất hiện mặt ngửa". Liệt kê các kết quả thuận lợi cho $A$ và cho $B$.

**Lời giải**

Không gian mẫu là $\Omega=\{(S; S);\ (S; N);\ (N; S);\ (N; N)\}$.

Các kết quả thuận lợi cho $A$ là $(S; S)$, $(N; N)$.

Các kết quả thuận lợi cho $B$ là $(S; N)$, $(N; S)$, $(N; N)$.

Vậy $A$ có $2$, $B$ có $3$ kết quả thuận lợi.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Gộp các kết quả khác nhau.** Sai: tung hai đồng xu có ba kết quả. Đúng: có bốn kết quả, vì $(S; N)$ và $(N; S)$ là hai kết quả khác nhau.
:::

:::warning
**Dùng không gian mẫu không đồng khả năng.**

**Dễ nhầm.** Khi tung hai đồng xu, $P(\text{1 mặt ngửa})=\dfrac13$.

**Vì sao?** Các kết quả "số mặt ngửa" không đồng khả năng.

**Sửa lại.** $\dfrac24=\dfrac12$.
:::

:::warning
**Quên kết quả trùng khi lấy có hoàn lại**, như $(Đ; Đ)$. Ngược lại, cũng đừng **thêm kết quả trùng khi lấy không hoàn lại**.
:::

:::warning
**Đếm trùng** khi gieo hai con xúc xắc cân đối. Sai: $P(\text{có ít nhất một mặt 6})=\dfrac{12}{36}$. Đúng: $(6; 6)$ chỉ đếm một lần, được $\dfrac{11}{36}$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Thử đổi thứ tự hai kết quả. Nếu phép thử phân biệt thứ tự, hãy giữ cả hai khi liệt kê không gian mẫu.

### Nhận biết

:::exercise Nhận biết
Gieo một con xúc xắc cân đối. Tính xác suất của các biến cố:

a) $A$: "Số chấm xuất hiện chia hết cho $3$".

b) $B$: "Số chấm xuất hiện là số nguyên tố".

::hint
**Kiến thức:** $P(A)=\dfrac kn$ với $n=6$.

**Các bước gợi ý**
1. Liệt kê các kết quả thuận lợi.
2. Chia cho $6$.

::solution
Không gian mẫu là $\Omega=\{1; 2; 3; 4; 5; 6\}$, gồm $6$ kết quả đồng khả năng (vì con xúc xắc cân đối).

a) Các kết quả thuận lợi cho biến cố $A$ là các số chia hết cho $3$: $3$ và $6$. Có $2$ kết quả thuận lợi, nên
$$P(A)=\frac26=\frac13.$$

b) Các kết quả thuận lợi cho biến cố $B$ là các số nguyên tố: $2$, $3$ và $5$. Có $3$ kết quả thuận lợi, nên
$$P(B)=\frac36=\frac12.$$

Vậy $P(A)=\dfrac13$ và $P(B)=\dfrac12$.
:::

:::exercise Nhận biết
Mô tả không gian mẫu của mỗi phép thử sau:

a) Rút ngẫu nhiên một chiếc bút từ hộp có bốn bút màu đỏ, xanh, đen, tím.

b) Một gia đình có hai con; ghi giới tính của con thứ nhất rồi con thứ hai (T là trai, G là gái).

::hint
**Kiến thức:** không gian mẫu là tập hợp mọi kết quả có thể; với hai bước, mỗi kết quả là một cặp có thứ tự.

**Các bước gợi ý**
1. Liệt kê các màu bút.
2. Vẽ sơ đồ cây cho hai con.

::solution
Không gian mẫu $\Omega$ là tập hợp tất cả các kết quả có thể xảy ra của phép thử.

a) Chiếc bút rút ra có thể là bút đỏ, bút xanh, bút đen hoặc bút tím. Do đó
$$\Omega=\{\text{đỏ}; \text{xanh}; \text{đen}; \text{tím}\}.$$

Không gian mẫu có $4$ phần tử.

b) Mỗi kết quả là một cặp $(x; y)$, trong đó $x$ là giới tính của con thứ nhất, $y$ là giới tính của con thứ hai; mỗi vị trí có thể là $T$ hoặc $G$. Do đó
$$\Omega=\{(T; T);\ (T; G);\ (G; T);\ (G; G)\}.$$

Không gian mẫu có $2\cdot2=4$ phần tử.

Vậy hai không gian mẫu là $\{\text{đỏ}; \text{xanh}; \text{đen}; \text{tím}\}$ và $\{(T; T); (T; G); (G; T); (G; G)\}$.

**Đáp số.** a) $\{\text{đỏ}; \text{xanh}; \text{đen}; \text{tím}\}$; b) $\{(T; T); (T; G); (G; T); (G; G)\}$.
:::

### Thông hiểu

:::exercise Thông hiểu
Tung hai đồng xu cân đối. Tính xác suất của biến cố "Có ít nhất một đồng xu xuất hiện mặt ngửa".

::hint
**Kiến thức:** $\Omega$ có $4$ kết quả đồng khả năng.

**Các bước gợi ý**
1. Liệt kê các kết quả có mặt ngửa.
2. Tính $\dfrac k4$.

::solution
Kí hiệu $S$ là mặt sấp, $N$ là mặt ngửa. Không gian mẫu là
$$\Omega=\{(S; S);\ (S; N);\ (N; S);\ (N; N)\},$$
gồm $4$ kết quả đồng khả năng (vì hai đồng xu cân đối).

Gọi $A$ là biến cố "Có ít nhất một đồng xu xuất hiện mặt ngửa". Các kết quả thuận lợi cho $A$ là $(S; N)$, $(N; S)$, $(N; N)$: có $3$ kết quả.

Do đó $P(A)=\dfrac34$.

Vậy xác suất để có ít nhất một đồng xu xuất hiện mặt ngửa là $\dfrac34$.
:::

:::exercise Thông hiểu
Tung một đồng xu rồi gieo một con xúc xắc. Mô tả không gian mẫu và cho biết số phần tử của nó.

::hint
**Kiến thức:** dùng bảng hoặc sơ đồ cây; số phần tử $=2\cdot6$.

**Các bước gợi ý**
1. Mỗi kết quả có dạng (mặt đồng xu; số chấm).
2. Liệt kê với mặt $S$, rồi với mặt $N$.

::solution
Kí hiệu $S$ là mặt sấp, $N$ là mặt ngửa. Mỗi kết quả của phép thử là một cặp $(x; y)$, trong đó $x$ là mặt xuất hiện của đồng xu ($S$ hoặc $N$) và $y$ là số chấm xuất hiện trên con xúc xắc ($1$, $2$, …, $6$).

Do đó
$$\Omega=\{(S; 1); (S; 2); \ldots; (S; 6); (N; 1); (N; 2); \ldots; (N; 6)\}.$$

Đồng xu có $2$ kết quả, với mỗi kết quả đó con xúc xắc có $6$ kết quả. Theo quy tắc nhân, số phần tử của $\Omega$ là $2\cdot6=12$.

Vậy không gian mẫu có $12$ phần tử.
:::

:::exercise Thông hiểu
Từ ba thẻ ghi các chữ số $1$, $2$, $3$, rút ngẫu nhiên lần lượt hai thẻ (không hoàn lại) rồi xếp thành số có hai chữ số theo thứ tự rút. Liệt kê không gian mẫu.

::hint
**Kiến thức:** không hoàn lại nên hai chữ số khác nhau; thứ tự rút quyết định số.

**Các bước gợi ý**
1. Thẻ đầu có $3$ khả năng, thẻ sau còn $2$.
2. Viết các số tạo thành.

::solution
Rút lần lượt hai thẻ không hoàn lại nên chữ số hàng chục và chữ số hàng đơn vị là hai chữ số khác nhau.

- Thẻ rút lần đầu có thể là $1$, $2$ hoặc $3$: có $3$ cách.
- Với mỗi cách đó, thẻ rút lần hai là một trong hai thẻ còn lại: có $2$ cách.

Liệt kê theo thẻ rút lần đầu, ta được các số $12$, $13$; $21$, $23$; $31$, $32$.

Do đó
$$\Omega=\{12; 13; 21; 23; 31; 32\},$$
gồm $3\cdot2=6$ phần tử.

Vậy không gian mẫu là $\{12; 13; 21; 23; 31; 32\}$.
:::

### Vận dụng

:::exercise Vận dụng
Cô giáo chọn ngẫu nhiên đồng thời hai bạn trong bốn bạn An (A), Bình (B), Chi (C), Dũng (D) để trực nhật. Mô tả không gian mẫu.

::hint
**Kiến thức:** chọn đồng thời nên không có thứ tự: $\{A; B\}$ và $\{B; A\}$ là một.

**Các bước gợi ý**
1. Ghép A với từng bạn sau A, rồi B với từng bạn sau B, …
2. Đếm các cặp.

::solution
Chọn đồng thời hai bạn nên không phân biệt thứ tự: mỗi kết quả là một nhóm gồm hai bạn. Ta kí hiệu, chẳng hạn, $AB$ là kết quả "chọn An và Bình".

Liệt kê lần lượt theo bạn có tên đứng trước:

- nhóm có An: $AB$, $AC$, $AD$;
- nhóm có Bình (không có An): $BC$, $BD$;
- nhóm còn lại: $CD$.

Do đó
$$\Omega=\{AB; AC; AD; BC; BD; CD\}.$$

Vậy không gian mẫu có $6$ phần tử.
:::

:::exercise Vận dụng
Một hộp có bốn thẻ ghi các số $1$, $2$, $3$, $4$. Rút ngẫu nhiên lần lượt hai thẻ.

a) Rút không hoàn lại. Mô tả không gian mẫu và cho biết số phần tử.

b) Liệt kê các kết quả có tổng hai số bằng $5$.

c) Nếu rút có hoàn lại thì không gian mẫu có bao nhiêu phần tử?

::hint
**Kiến thức:** sơ đồ cây hoặc bảng; không hoàn lại thì hai thẻ khác nhau.

**Các bước gợi ý**
1. Mỗi thẻ đầu có $3$ thẻ sau.
2. Tìm các cặp có tổng $5$, nhớ thứ tự.
3. Có hoàn lại: mỗi bước có $4$ khả năng.

::solution
Mỗi kết quả là một cặp $(i; j)$, trong đó $i$ là số trên thẻ rút lần đầu và $j$ là số trên thẻ rút lần hai.

a) Rút không hoàn lại nên $i\neq j$. Do đó
$$\Omega=\{(i; j)\mid i, j\in\{1; 2; 3; 4\},\ i\neq j\}.$$

Lần đầu có $4$ cách rút, lần hai còn $3$ cách. Theo quy tắc nhân, $\Omega$ có $4\cdot3=12$ phần tử.

b) Các cặp hai số khác nhau trong $\{1; 2; 3; 4\}$ có tổng bằng $5$ là $1+4$ và $2+3$. Kể cả thứ tự rút, ta được các kết quả
$$(1; 4),\ (4; 1),\ (2; 3),\ (3; 2).$$

c) Rút có hoàn lại thì thẻ rút lần hai có thể trùng thẻ lần đầu: mỗi lần đều có $4$ cách. Theo quy tắc nhân, không gian mẫu có $4\cdot4=16$ phần tử.

Vậy a) không gian mẫu có $12$ phần tử; b) có $4$ kết quả có tổng bằng $5$; c) không gian mẫu có $16$ phần tử.

**Đáp số.** a) $12$; b) $(1; 4), (4; 1), (2; 3), (3; 2)$; c) $16$.
:::

:::exercise Vận dụng
Gieo hai con xúc xắc. Có bao nhiêu kết quả trong không gian mẫu mà hai số chấm hơn kém nhau ít nhất $3$?

::hint
**Kiến thức:** dùng bảng $6\times6$; đếm theo từng hiệu.

**Các bước gợi ý**
1. Đếm các cặp $(i; j)$ với $i-j$ bằng $3$, $4$, $5$.
2. Nhân đôi vì có thể $j>i$.

::solution
Các cặp có $i-j=3$: $(4; 1)$, $(5; 2)$, $(6; 3)$; $i-j=4$: $(5; 1)$, $(6; 2)$; $i-j=5$: $(6; 1)$. Có $3+2+1=6$ cặp với $i>j$, và $6$ cặp đối xứng với $j>i$.

Vậy có $12$ kết quả.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Gieo hai con xúc xắc cân đối. Tính xác suất để tích hai số chấm là một số chính phương.

::hint
**Kiến thức:** các số chính phương có thể là $1, 4, 9, 16, 25, 36$.

**Các bước gợi ý**
1. Hai số bằng nhau thì tích luôn chính phương.
2. Tìm thêm các cặp khác nhau có tích là $4$, $9$, $16$, ….

::solution

Ta tách riêng các cặp có hai số bằng nhau. Với các cặp còn lại, nhớ rằng đổi thứ tự hai con xúc xắc cho một kết quả khác của phép thử.

Các cặp $(i; i)$ cho tích $i^2$: có $6$ kết quả. Các cặp hai số khác nhau có tích chính phương là $(1; 4)$, $(4; 1)$ (tích $4$); không có cặp nào khác vì $9=1\cdot9$, $16=2\cdot8$, $36=4\cdot9$ đều cần số lớn hơn $6$. Do đó $k=8$ và xác suất là $\dfrac{8}{36}=\dfrac29$.

Vậy xác suất cần tìm là $\dfrac29$.

**Đáp số.** $\dfrac{2}{9}$.
:::

:::exercise Vận dụng cao
Chọn ngẫu nhiên 2 thẻ khác nhau từ 6 thẻ số 1–6. Tính xác suất tổng chia hết cho 3 và tích chẵn.
::hint
Nhóm số theo số dư khi chia cho 3.
::solution
Có $6\cdot5/2=15$ cặp đồng khả năng. Tổng chia hết cho 3: $(3,6),(1,2),(1,5),(2,4),(4,5)$. Loại $(1,5)$ vì tích lẻ; $P=4/15$. Kiểm tra 4 cặp còn lại có số chẵn.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Phép thử ngẫu nhiên và không gian mẫu](lesson:random-experiments-sample-space)
- [Xác suất của biến cố liên quan tới phép thử](lesson:event-probability-experiments)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:g9-probability-models) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
