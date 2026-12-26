---
title: Xác suất cổ điển
slug: xac-suat-co-dien-lop-10
grade: 10
chapter: probability
description: Tóm tắt phép thử, không gian mẫu, biến cố, định nghĩa cổ điển của xác suất lớp 10, tám dạng toán có lời giải mẫu và bài luyện tập.
minutes: 130
---

:::goals
- Mô tả một phép thử bằng không gian mẫu $\Omega$, viết các biến cố và biến cố đối dưới dạng tập con của $\Omega$.
- Tính xác suất theo định nghĩa cổ điển $P(A)=\dfrac{n(A)}{n(\Omega)}$ bằng cách liệt kê, lập bảng hoặc vẽ sơ đồ hình cây.
- Dùng hoán vị, chỉnh hợp, tổ hợp để đếm $n(\Omega)$ và $n(A)$ khi chọn đồ vật, chọn người, xếp chỗ, lập số.
- Dùng biến cố đối và công thức $P(\overline{A})=1-P(A)$ cho các câu hỏi "có ít nhất một".
- Giải bài toán thực tế: trò chơi có công bằng không, bốc thăm chia bảng, kiểm tra sản phẩm.
:::

Trước trận đấu, trọng tài tung đồng xu để chọn sân. Ở lớp, cô giáo bốc thăm tên bạn lên bảng. Trong trò chơi cờ cá ngựa, bạn gieo xúc xắc và mong ra mặt sáu. Không ai biết trước kết quả, vậy mà ta vẫn cảm thấy có chuyện "dễ xảy ra", có chuyện "khó xảy ra". Xác suất biến cảm giác ấy thành một con số từ $0$ đến $1$, để ta so sánh được, tính toán được và quyết định có cơ sở hơn.

Chương này chỉ cần một công thức, cái khó nằm ở chỗ đếm cho đúng. Bạn đọc phần Kiến thức cần nhớ trước, rồi đi qua từng dạng toán: đọc phương pháp, theo dõi ví dụ mẫu và cách trình bày. Phần luyện tập thì tự làm ra giấy trước; chỉ mở gợi ý khi thật sự bí, và chỉ mở lời giải khi đã có đáp số của riêng mình. Với bài nhỏ, cứ liệt kê hết ra để kiểm tra lại.

## Kiến thức cần nhớ

### 1. Phép thử, không gian mẫu, biến cố

:::definition Phép thử ngẫu nhiên và không gian mẫu
- **Phép thử ngẫu nhiên** (gọi tắt là phép thử) là một hoạt động mà ta không biết trước được kết quả của nó, nhưng biết được tập hợp tất cả các kết quả có thể xảy ra.
- Tập hợp tất cả các kết quả có thể xảy ra của phép thử là **không gian mẫu**, kí hiệu $\Omega$. Số phần tử của $\Omega$ kí hiệu là $n(\Omega)$.
:::

:::definition Biến cố
- **Biến cố** $A$ liên quan đến phép thử là một tập con của không gian mẫu $\Omega$. Mỗi phần tử của $A$ gọi là một **kết quả thuận lợi** cho $A$; số kết quả thuận lợi kí hiệu là $n(A)$.
- $\Omega$ là **biến cố chắc chắn** (luôn xảy ra); $\varnothing$ là **biến cố không thể** (không bao giờ xảy ra).
- **Biến cố đối** của $A$ là $\overline{A}=\Omega\setminus A$. Biến cố $\overline{A}$ xảy ra khi và chỉ khi $A$ không xảy ra.
:::

Biến cố thường được cho bằng một câu; ta viết nó thành tập các kết quả làm câu đó đúng. Lấy biến cố đối là phủ định câu: đối của "có ít nhất một bạn nữ" là "không có bạn nữ nào", **không phải** "có ít nhất một bạn nam". Khi tung đồng xu, kí hiệu $S$ là mặt sấp, $N$ là mặt ngửa. Làm nhiều bước (gieo hai lần, rút lần lượt) thì mỗi kết quả là một **dãy có thứ tự**; lấy cùng lúc nhiều đối tượng thì mỗi kết quả là một **nhóm không có thứ tự**.

### 2. Định nghĩa cổ điển của xác suất

:::definition Định nghĩa cổ điển của xác suất
Cho phép thử có không gian mẫu $\Omega$ gồm hữu hạn kết quả **có cùng khả năng xảy ra** (đồng khả năng). Xác suất của biến cố $A$ là
$$P(A)=\frac{n(A)}{n(\Omega)}.$$
:::

Điều kiện "đồng khả năng" là chỗ hay bị quên. Đồng xu, xúc xắc cân đối, thẻ cùng loại, chọn "ngẫu nhiên" là những dấu hiệu của nó. Nhưng nếu ghi kết quả gieo hai xúc xắc là "tổng số chấm" thì $11$ tổng từ $2$ đến $12$ **không** đồng khả năng (tổng $2$ có một cách, tổng $7$ có sáu cách).

:::theorem Tính chất của xác suất
Với mọi biến cố $A$ liên quan đến phép thử:
- $0\le P(A)\le 1$;
- $P(\Omega)=1$, $P(\varnothing)=0$;
- $P(\overline{A})=1-P(A)$.
:::

Vì sao? Vì $0\le n(A)\le n(\Omega)$, và mỗi kết quả thuộc đúng một trong hai tập $A$, $\overline{A}$ nên $n(A)+n(\overline{A})=n(\Omega)$; chia cho $n(\Omega)$ là xong. Nếu bạn tính ra xác suất lớn hơn $1$ hoặc âm, chắc chắn đã đếm sai.

### 3. Công cụ để đếm $n(\Omega)$ và $n(A)$

| Tình huống | Công cụ | Ví dụ |
|---|---|---|
| Ít kết quả, một bước | Liệt kê | Gieo một xúc xắc: $\Omega=\{1; 2; 3; 4; 5; 6\}$ |
| Hai bước, mỗi bước vài khả năng | Bảng hai chiều | Gieo hai xúc xắc: bảng $6\times6$, $n(\Omega)=36$ |
| Nhiều bước, bước sau phụ thuộc bước trước | Sơ đồ hình cây, quy tắc nhân | Rút lần lượt hai thẻ không hoàn lại |
| Xếp $n$ đối tượng theo thứ tự | Hoán vị | $P_n=n!$ |
| Chọn $k$ trong $n$ đối tượng **có** thứ tự | Chỉnh hợp | $A_n^k=\dfrac{n!}{(n-k)!}$ |
| Chọn $k$ trong $n$ đối tượng **không** thứ tự | Tổ hợp | $C_n^k=\dfrac{n!}{k!\,(n-k)!}$ |
| Lặp lại $k$ lần một phép thử có $m$ kết quả | Quy tắc nhân | $n(\Omega)=m^k$ |

**Sơ đồ hình cây.** Mỗi bước của phép thử là một tầng nhánh; mỗi đường đi từ gốc đến một "lá" là một kết quả. Khi các đồ vật được đánh số để phân biệt, các lá đồng khả năng và ta chỉ việc đếm lá.

Nhớ rằng $n(\Omega)$ và $n(A)$ phải đếm **cùng một kiểu**: cùng không thứ tự (tổ hợp) hoặc cùng có thứ tự.

### 4. Biến cố đối và câu hỏi "có ít nhất một"

:::theorem Dùng biến cố đối
$$P(A)=1-P(\overline{A}).$$
Với $A$: "có ít nhất một ...", biến cố đối $\overline{A}$ là "không có ... nào".
:::

Đếm thẳng "có ít nhất một" phải chia nhiều trường hợp, còn "không có cái nào" thường chỉ có một. Tương tự, đối của "có cả hai loại" là "chỉ có một loại".

### 5. Nguyên lí xác suất bé

:::theorem Nguyên lí xác suất bé
Nếu một biến cố có xác suất rất bé thì trong thực tế, khi thực hiện phép thử một lần, có thể coi biến cố đó sẽ không xảy ra.
:::

"Rất bé" là bao nhiêu tuỳ lĩnh vực: đoán bừa một bài kiểm tra thì $0{,}001$ đã là rất bé, còn an toàn máy bay đòi hỏi con số nhỏ hơn nhiều.

## Các dạng toán thường gặp

### Dạng 1. Mô tả không gian mẫu, biến cố và biến cố đối

**Phương pháp.**
1. Đọc kĩ phép thử: có bao nhiêu bước, có kể thứ tự không, có hoàn lại không.
2. Chọn cách ghi một kết quả (một số, một dãy có thứ tự, một nhóm không thứ tự) rồi liệt kê $\Omega$.
3. Với mỗi biến cố cho bằng lời, chọn ra các kết quả làm câu đó đúng; biến cố đối gồm các kết quả còn lại.

:::example Ghép thẻ thành số
Một hộp có ba tấm thẻ ghi các số $2$, $4$, $5$. Rút ngẫu nhiên lần lượt hai thẻ (không hoàn lại), rồi ghép thành số có hai chữ số, trong đó thẻ rút trước là chữ số hàng chục.

a) Viết không gian mẫu.

b) Viết các biến cố $A$: "Số tạo thành chia hết cho $4$" và $B$: "Số tạo thành lớn hơn $40$".

c) Viết biến cố $\overline{B}$ và phát biểu nó bằng lời.

**Lời giải.**

a) Rút trước thẻ nào thì thẻ đó là chữ số hàng chục, nên thứ tự có ý nghĩa. Thẻ thứ nhất có $3$ cách, thẻ thứ hai còn $2$ cách. Không gian mẫu là
$$\Omega=\{24; 25; 42; 45; 52; 54\},$$
nên $n(\Omega)=6$.

b) Trong sáu số trên, các số chia hết cho $4$ là $24$ và $52$. Các số lớn hơn $40$ là $42$, $45$, $52$, $54$. Do đó
$$A=\{24; 52\},\qquad B=\{42; 45; 52; 54\}.$$

c) Biến cố đối của $B$ gồm các kết quả không thuộc $B$:
$$\overline{B}=\Omega\setminus B=\{24; 25\}.$$

Đó là biến cố "Số tạo thành nhỏ hơn $40$" (cũng là "Thẻ rút đầu tiên là thẻ số $2$").

Vậy $\Omega$ có $6$ kết quả, $A=\{24; 52\}$, $B=\{42; 45; 52; 54\}$ và $\overline{B}=\{24; 25\}$.
:::

:::warning Có thứ tự hay không có thứ tự
Ở ví dụ trên, $24$ và $42$ là hai kết quả khác nhau. Nhưng nếu chọn hai bạn An, Bình đi trực nhật thì "An và Bình" với "Bình và An" là một kết quả. Trước khi liệt kê, bạn tự hỏi: đổi chỗ hai đối tượng thì kết quả có đổi không?
:::

### Dạng 2. Tính xác suất bằng cách liệt kê

**Phương pháp.**
1. Viết $\Omega$, đếm $n(\Omega)$ và kiểm tra các kết quả đồng khả năng.
2. Liệt kê các kết quả thuận lợi cho $A$, đếm $n(A)$.
3. Tính $P(A)=\dfrac{n(A)}{n(\Omega)}$, rút gọn phân số.

:::example Rút một thẻ trong ba mươi thẻ
Một hộp có $30$ tấm thẻ cùng loại, được đánh số từ $1$ đến $30$. Rút ngẫu nhiên một thẻ. Tính xác suất của mỗi biến cố sau:

a) $A$: "Số trên thẻ chia hết cho $3$ hoặc chia hết cho $5$";

b) $B$: "Số trên thẻ là số nguyên tố".

**Lời giải.**

Không gian mẫu là $\Omega=\{1; 2; \ldots; 30\}$, nên $n(\Omega)=30$. Các thẻ cùng loại nên các kết quả đồng khả năng.

a) Trong các số từ $1$ đến $30$ có $10$ số chia hết cho $3$ và $6$ số chia hết cho $5$. Các số $15$ và $30$ chia hết cho cả $3$ và $5$ nên bị đếm hai lần. Do đó $n(A)=10+6-2=14$ và
$$P(A)=\frac{14}{30}=\frac{7}{15}.$$

b) Các số nguyên tố không vượt quá $30$ là $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$. Do đó $n(B)=10$ và
$$P(B)=\frac{10}{30}=\frac13.$$

Vậy $P(A)=\dfrac{7}{15}$ và $P(B)=\dfrac13$.
:::

### Dạng 3. Gieo hai con xúc xắc: dùng bảng

**Phương pháp.**
1. Mỗi kết quả là một cặp có thứ tự $(i; j)$, với $i$, $j$ là số chấm của con thứ nhất và con thứ hai; $n(\Omega)=6\cdot6=36$.
2. Kẻ bảng $6\times6$: hàng là $i$, cột là $j$, mỗi ô ghi đại lượng cần xét (tổng, tích...).
3. Đếm các ô thoả mãn theo từng hàng, rồi chia cho $36$.

:::example Tích và hiệu số chấm
Gieo hai con xúc xắc cân đối. Tính xác suất của mỗi biến cố sau:

a) $A$: "Tích số chấm của hai con xúc xắc chia hết cho $6$";

b) $B$: "Số chấm của hai con xúc xắc hơn kém nhau $2$".

**Lời giải.**

Mỗi kết quả là một cặp $(i; j)$ với $i, j\in\{1; 2; 3; 4; 5; 6\}$. Theo quy tắc nhân, $n(\Omega)=36$, và vì hai con xúc xắc cân đối nên các kết quả đồng khả năng.

a) Bảng tích số chấm $i\cdot j$:

| $i$ \ $j$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 | 5 | **6** |
| 2 | 2 | 4 | **6** | 8 | 10 | **12** |
| 3 | 3 | **6** | 9 | **12** | 15 | **18** |
| 4 | 4 | 8 | **12** | 16 | 20 | **24** |
| 5 | 5 | 10 | 15 | 20 | 25 | **30** |
| 6 | **6** | **12** | **18** | **24** | **30** | **36** |

Đếm các ô in đậm (chia hết cho $6$) theo từng hàng: $1+2+3+2+1+6=15$. Do đó $n(A)=15$ và
$$P(A)=\frac{15}{36}=\frac{5}{12}.$$

b) Các cặp có số chấm hơn kém nhau $2$ là
$$(1; 3), (3; 1), (2; 4), (4; 2), (3; 5), (5; 3), (4; 6), (6; 4).$$
Do đó $n(B)=8$ và $P(B)=\dfrac{8}{36}=\dfrac29$.

Vậy $P(A)=\dfrac{5}{12}$ và $P(B)=\dfrac29$.
:::

:::warning Cặp $(1; 3)$ và $(3; 1)$ là hai kết quả
Hai con xúc xắc dù giống nhau vẫn là hai vật khác nhau; cứ hình dung một con màu đỏ, một con màu xanh. Đếm "một con ra $1$, một con ra $3$" chỉ một lần thì các kết quả không còn đồng khả năng.
:::

### Dạng 4. Phép thử nhiều bước: sơ đồ hình cây

**Phương pháp.**
1. Chia phép thử thành các bước liên tiếp; ghi số kết quả của mỗi bước (bước sau có phụ thuộc bước trước không).
2. Đánh số các đồ vật giống nhau, vẽ sơ đồ hình cây hoặc dùng quy tắc nhân để có $n(\Omega)$.
3. Đánh dấu các nhánh thuận lợi cho biến cố, đếm và chia.

:::example Rút bi có hoàn lại và không hoàn lại
Một túi có $2$ viên bi đỏ và $2$ viên bi xanh, cùng kích thước. Lấy ngẫu nhiên lần lượt hai viên. Tính xác suất để hai viên lấy được cùng màu trong mỗi trường hợp:

a) Viên thứ nhất không được trả lại túi trước khi lấy viên thứ hai;

b) Viên thứ nhất được trả lại túi trước khi lấy viên thứ hai.

**Lời giải.**

Để các kết quả đồng khả năng, ta đánh số các viên bi: $\text{Đ}_1$, $\text{Đ}_2$ (đỏ) và $X_1$, $X_2$ (xanh). Mỗi kết quả là một cặp có thứ tự (viên thứ nhất; viên thứ hai).

a) Sơ đồ hình cây: lần thứ nhất có $4$ nhánh; từ mỗi nhánh, lần thứ hai còn $3$ nhánh. Do đó $n(\Omega)=4\cdot3=12$.

Gọi $A$ là biến cố "Hai viên cùng màu". Các kết quả thuận lợi là $(\text{Đ}_1; \text{Đ}_2)$, $(\text{Đ}_2; \text{Đ}_1)$, $(X_1; X_2)$, $(X_2; X_1)$, nên $n(A)=4$ và
$$P(A)=\frac{4}{12}=\frac13.$$

b) Lần nào cũng có $4$ viên trong túi, nên $n(\Omega)=4\cdot4=16$.

Gọi $B$ là biến cố "Hai viên cùng màu". Hai viên cùng đỏ: viên thứ nhất có $2$ cách, viên thứ hai có $2$ cách, được $4$ kết quả; tương tự hai viên cùng xanh có $4$ kết quả. Do đó $n(B)=8$ và
$$P(B)=\frac{8}{16}=\frac12.$$

Vậy xác suất hai viên cùng màu là $\dfrac13$ khi không hoàn lại và $\dfrac12$ khi có hoàn lại.
:::

### Dạng 5. Chọn đồ vật, chọn người: dùng tổ hợp

**Phương pháp.**
1. Lấy "đồng thời", "chọn một nhóm" là không có thứ tự: $n(\Omega)=C_n^k$.
2. Tách yêu cầu thành số đối tượng lấy từ mỗi loại; chọn từng loại bằng tổ hợp rồi nhân.
3. Có nhiều khả năng rời nhau (cùng xanh hoặc cùng đỏ...) thì cộng lại.

:::example Lấy ba chiếc bút
Một hộp bút có $6$ bút bi xanh, $4$ bút bi đỏ và $2$ bút bi đen, các bút cùng kiểu dáng. Lấy ngẫu nhiên đồng thời $3$ chiếc bút. Tính xác suất của mỗi biến cố sau:

a) $A$: "Ba chiếc bút cùng màu";

b) $B$: "Ba chiếc bút có ba màu khác nhau";

c) $C$: "Có đúng hai chiếc bút màu xanh".

**Lời giải.**

Mỗi kết quả là một tổ hợp chập $3$ của $12$ chiếc bút, nên $n(\Omega)=C_{12}^3=220$.

a) Ba bút cùng xanh có $C_6^3=20$ cách, ba bút cùng đỏ có $C_4^3=4$ cách; chỉ có $2$ bút đen nên không lấy được ba bút đen. Theo quy tắc cộng, $n(A)=20+4=24$. Do đó
$$P(A)=\frac{24}{220}=\frac{6}{55}.$$

b) Chọn $1$ bút xanh, $1$ bút đỏ và $1$ bút đen. Theo quy tắc nhân, $n(B)=6\cdot4\cdot2=48$. Do đó
$$P(B)=\frac{48}{220}=\frac{12}{55}.$$

c) Chọn $2$ trong $6$ bút xanh có $C_6^2=15$ cách, chọn $1$ trong $6$ bút còn lại (đỏ hoặc đen) có $6$ cách. Do đó $n(C)=15\cdot6=90$ và
$$P(C)=\frac{90}{220}=\frac{9}{22}.$$

Vậy $P(A)=\dfrac{6}{55}$, $P(B)=\dfrac{12}{55}$ và $P(C)=\dfrac{9}{22}$.
:::

### Dạng 6. Xếp chỗ và lập số: dùng hoán vị, chỉnh hợp

**Phương pháp.**
1. Xếp $n$ người vào $n$ chỗ: $n(\Omega)=n!$. Lập số có $k$ chữ số khác nhau từ $n$ chữ số khác $0$: $n(\Omega)=A_n^k$.
2. Xếp trước các đối tượng hoặc các vị trí có điều kiện (đầu hàng, chữ số cuối, chữ số đầu...).
3. Các đối tượng phải đứng cạnh nhau: "buộc" chúng thành một khối, xếp khối cùng các đối tượng khác, rồi nhân với số cách xếp bên trong khối.

:::example Chọn một số có bốn chữ số khác nhau
Gọi $X$ là tập hợp các số tự nhiên có bốn chữ số đôi một khác nhau, lập từ các chữ số $1$, $2$, $3$, $4$, $5$, $6$. Chọn ngẫu nhiên một số thuộc $X$. Tính xác suất của mỗi biến cố sau:

a) $A$: "Số được chọn chia hết cho $5$";

b) $B$: "Số được chọn là số chẵn và lớn hơn $4000$".

**Lời giải.**

Mỗi số thuộc $X$ là một chỉnh hợp chập $4$ của $6$ chữ số, nên $n(\Omega)=A_6^4=360$.

a) Số chia hết cho $5$ khi chữ số tận cùng là $0$ hoặc $5$; ở đây không có chữ số $0$ nên chữ số tận cùng là $5$. Ba chữ số còn lại là một chỉnh hợp chập $3$ của $5$ chữ số còn lại: $A_5^3=60$ cách. Do đó $n(A)=60$ và
$$P(A)=\frac{60}{360}=\frac16.$$

b) Gọi số đó là $\overline{abcd}$. Số lớn hơn $4000$ khi $a\in\{4; 5; 6\}$; số chẵn khi $d\in\{2; 4; 6\}$. Ta xét hai trường hợp của $a$.

Trường hợp $a$ chẵn ($a=4$ hoặc $a=6$): có $2$ cách chọn $a$; $d$ là chữ số chẵn khác $a$ nên có $2$ cách; $b$, $c$ chọn từ $4$ chữ số còn lại có $A_4^2=12$ cách. Được $2\cdot2\cdot12=48$ số.

Trường hợp $a=5$: $d$ có $3$ cách, $b$, $c$ có $A_4^2=12$ cách. Được $3\cdot12=36$ số.

Do đó $n(B)=48+36=84$ và
$$P(B)=\frac{84}{360}=\frac{7}{30}.$$

Vậy $P(A)=\dfrac16$ và $P(B)=\dfrac{7}{30}$.
:::

:::warning Hai điều kiện cùng "đụng" vào một chữ số
Ở câu b), nếu chọn $a$ có $3$ cách và $d$ có $3$ cách rồi nhân lại, ta sẽ đếm cả những số như $4\ldots4$, có hai chữ số $4$. Khi chữ số đầu và chữ số cuối cùng có thể nhận một giá trị, hãy chia trường hợp.
:::

### Dạng 7. Dùng biến cố đối cho câu hỏi "có ít nhất một"

**Phương pháp.**
1. Gặp "có ít nhất một", "có cả hai loại": viết biến cố đối $\overline{A}$ ("không có cái nào", "chỉ có một loại").
2. Tính $P(\overline{A})$.
3. Kết luận $P(A)=1-P(\overline{A})$.

:::example Nhóm thuyết trình
Một nhóm học tập có $5$ bạn nam và $4$ bạn nữ. Cô giáo chọn ngẫu nhiên $3$ bạn đi thuyết trình. Tính xác suất của mỗi biến cố sau:

a) $A$: "Có ít nhất một bạn nữ được chọn";

b) $B$: "Trong ba bạn được chọn có cả nam và nữ".

**Lời giải.**

Mỗi kết quả là một nhóm $3$ trong $9$ bạn, nên $n(\Omega)=C_9^3=84$.

a) Biến cố đối $\overline{A}$ là "Không có bạn nữ nào được chọn", tức là cả ba bạn đều là nam: $n(\overline{A})=C_5^3=10$. Do đó
$$P(A)=1-\frac{10}{84}=\frac{74}{84}=\frac{37}{42}.$$

b) Biến cố đối $\overline{B}$ là "Ba bạn cùng giới": ba bạn nam có $C_5^3=10$ cách, ba bạn nữ có $C_4^3=4$ cách. Do đó $n(\overline{B})=14$ và
$$P(B)=1-\frac{14}{84}=\frac{70}{84}=\frac56.$$

Vậy $P(A)=\dfrac{37}{42}$ và $P(B)=\dfrac56$.
:::

:::warning "Chọn một bạn nữ trước rồi chọn hai bạn bất kì"
Nhiều bạn đếm câu a) bằng $4\cdot C_8^2=112$. Con số này còn lớn hơn cả $n(\Omega)=84$, vì nhóm có từ hai bạn nữ trở lên bị đếm nhiều lần (mỗi bạn nữ một lần làm "bạn chọn trước"). Biến cố đối tránh được lỗi đếm trùng này.
:::

### Dạng 8. Bài toán thực tế

**Phương pháp.**
1. Dịch tình huống thành phép thử: một kết quả trông như thế nào, các kết quả có đồng khả năng không.
2. Đặt tên các biến cố cần tính, đếm bằng các công cụ ở các dạng trên.
3. Trả lời câu hỏi thực tế bằng lời (trò chơi có công bằng không, ai có lợi hơn...).

:::example Trò chơi có công bằng không?
An và Bình chơi trò gieo hai con xúc xắc cân đối. Nếu số chấm của hai con bằng nhau hoặc hơn kém nhau $1$ thì An thắng; các trường hợp còn lại Bình thắng. Trò chơi này có công bằng không?

**Lời giải.**

Không gian mẫu gồm các cặp $(i; j)$ với $i, j\in\{1; 2; \ldots; 6\}$, nên $n(\Omega)=36$, các kết quả đồng khả năng.

Gọi $A$ là biến cố "An thắng". Có $6$ cặp có số chấm bằng nhau. Các cặp hơn kém nhau $1$ là $(1; 2), (2; 3), (3; 4), (4; 5), (5; 6)$ và năm cặp đổi thứ tự của chúng, tức $10$ cặp. Do đó $n(A)=6+10=16$ và
$$P(A)=\frac{16}{36}=\frac49.$$

Biến cố "Bình thắng" là $\overline{A}$, nên $P(\overline{A})=1-\dfrac49=\dfrac59>\dfrac49$.

Vậy trò chơi không công bằng: Bình có lợi hơn, với xác suất thắng $\dfrac59$ so với $\dfrac49$ của An.
:::

:::example Bốc thăm chia bảng
Giải bóng đá của trường có $8$ đội, trong đó có hai đội mạnh nhất là $10A$ và $10B$. Ban tổ chức bốc thăm ngẫu nhiên $4$ đội vào bảng $1$, $4$ đội còn lại vào bảng $2$. Tính xác suất để hai đội $10A$ và $10B$ nằm cùng một bảng.

**Lời giải.**

Mỗi cách chia bảng được xác định hoàn toàn bởi nhóm $4$ đội vào bảng $1$. Do đó $n(\Omega)=C_8^4=70$, và vì bốc thăm ngẫu nhiên nên các kết quả đồng khả năng.

Gọi $A$ là biến cố "Hai đội $10A$ và $10B$ cùng bảng".

Trường hợp cả hai đội ở bảng $1$: chọn thêm $2$ trong $6$ đội còn lại vào bảng $1$, có $C_6^2=15$ cách.

Trường hợp cả hai đội ở bảng $2$: bảng $1$ gồm $4$ trong $6$ đội còn lại, có $C_6^4=15$ cách.

Do đó $n(A)=15+15=30$ và
$$P(A)=\frac{30}{70}=\frac37.$$

Vậy xác suất để hai đội mạnh nhất nằm cùng một bảng là $\dfrac37\approx0{,}43$.
:::

Kiểm tra nhanh: đội $10A$ đã ở một bảng; trong $7$ chỗ còn lại có $3$ chỗ cùng bảng với $10A$, nên đội $10B$ rơi vào đó với xác suất $\dfrac37$.

## Bài luyện tập

### Mức cơ bản

:::exercise
Một hộp có $20$ tấm thẻ cùng loại, đánh số từ $1$ đến $20$. Rút ngẫu nhiên một thẻ. Tính xác suất của mỗi biến cố sau:

a) $A$: "Số trên thẻ chia hết cho $4$";

b) $B$: "Tổng các chữ số của số trên thẻ bằng $5$".

::hint
**Kiến thức:** $P(A)=\dfrac{n(A)}{n(\Omega)}$.

**Gợi ý các bước:**
1. Viết $n(\Omega)$.
2. Liệt kê các số chia hết cho $4$, các số có tổng chữ số bằng $5$ (nhớ cả số có hai chữ số).

::solution
Không gian mẫu là $\Omega=\{1; 2; \ldots; 20\}$, nên $n(\Omega)=20$. Các thẻ cùng loại nên các kết quả đồng khả năng.

a) Các số chia hết cho $4$ là $4$, $8$, $12$, $16$, $20$, nên $n(A)=5$ và $P(A)=\dfrac{5}{20}=\dfrac14$.

b) Số có một chữ số có tổng chữ số bằng $5$ là $5$. Số có hai chữ số từ $10$ đến $20$ có tổng chữ số bằng $5$ là $14$. Do đó $B=\{5; 14\}$, $n(B)=2$ và $P(B)=\dfrac{2}{20}=\dfrac{1}{10}$.

Vậy $P(A)=\dfrac14$ và $P(B)=\dfrac{1}{10}$.

**Đáp số.** $P(A)=\dfrac14$; $P(B)=\dfrac{1}{10}$.
:::

:::exercise
Tung một đồng xu cân đối rồi gieo một con xúc xắc cân đối.

a) Viết không gian mẫu.

b) Tính xác suất của biến cố $A$: "Đồng xu xuất hiện mặt ngửa và số chấm của xúc xắc là số nguyên tố".

c) Tính xác suất của biến cố $B$: "Đồng xu xuất hiện mặt sấp hoặc xúc xắc xuất hiện mặt $6$ chấm".

::hint
**Kiến thức:** Quy tắc nhân; mỗi kết quả là một cặp (mặt đồng xu; số chấm).

**Gợi ý các bước:**
1. Liệt kê $12$ kết quả.
2. Với $A$, mặt đồng xu là $N$ và số chấm thuộc $\{2; 3; 5\}$.
3. Với $B$, lấy tất cả kết quả có $S$, thêm kết quả $N6$.

::solution
a) Kí hiệu kết quả bằng mặt đồng xu kèm số chấm, ví dụ $S3$ là "đồng xu sấp, xúc xắc ra $3$ chấm". Ta có
$$\Omega=\{S1; S2; S3; S4; S5; S6; N1; N2; N3; N4; N5; N6\},$$
nên $n(\Omega)=2\cdot6=12$. Đồng xu và xúc xắc cân đối nên các kết quả đồng khả năng.

b) Ta có $A=\{N2; N3; N5\}$, nên $n(A)=3$ và $P(A)=\dfrac{3}{12}=\dfrac14$.

c) Các kết quả có mặt sấp là $S1$, ..., $S6$ ($6$ kết quả); thêm kết quả $N6$. Do đó $n(B)=7$ và $P(B)=\dfrac{7}{12}$.

Vậy không gian mẫu có $12$ kết quả, $P(A)=\dfrac14$ và $P(B)=\dfrac{7}{12}$.

**Đáp số.** a) $n(\Omega)=12$; b) $\dfrac14$; c) $\dfrac{7}{12}$.
:::

:::exercise
Gieo hai con xúc xắc cân đối. Tính xác suất của mỗi biến cố sau:

a) $A$: "Tổng số chấm bằng $9$";

b) $B$: "Hai con xúc xắc xuất hiện cùng số chấm";

c) $\overline{B}$.

::hint
**Kiến thức:** $n(\Omega)=36$; $P(\overline{B})=1-P(B)$.

**Gợi ý các bước:**
1. Liệt kê các cặp $(i; j)$ có $i+j=9$.
2. Đếm các cặp $(i; i)$.
3. Dùng công thức biến cố đối cho câu c).

::solution
Mỗi kết quả là một cặp có thứ tự $(i; j)$, nên $n(\Omega)=36$ và các kết quả đồng khả năng.

a) Các cặp có tổng bằng $9$ là $(3; 6)$, $(4; 5)$, $(5; 4)$, $(6; 3)$. Do đó $n(A)=4$ và $P(A)=\dfrac{4}{36}=\dfrac19$.

b) Các cặp có hai số chấm bằng nhau là $(1; 1)$, $(2; 2)$, ..., $(6; 6)$. Do đó $n(B)=6$ và $P(B)=\dfrac{6}{36}=\dfrac16$.

c) Biến cố $\overline{B}$ là "Hai con xúc xắc xuất hiện số chấm khác nhau". Ta có $P(\overline{B})=1-P(B)=1-\dfrac16=\dfrac56$.

Vậy $P(A)=\dfrac19$, $P(B)=\dfrac16$ và $P(\overline{B})=\dfrac56$.

**Đáp số.** a) $\dfrac19$; b) $\dfrac16$; c) $\dfrac56$.
:::

:::exercise
Một túi có $6$ viên bi trắng và $4$ viên bi đen, cùng kích thước. Lấy ngẫu nhiên đồng thời $3$ viên. Tính xác suất của mỗi biến cố sau:

a) $A$: "Cả ba viên đều màu trắng";

b) $B$: "Có đúng hai viên màu trắng";

c) $C$: "Có ít nhất một viên màu đen".

::hint
**Kiến thức:** $n(\Omega)=C_{10}^3$; quy tắc nhân; biến cố đối.

**Gợi ý các bước:**
1. Tính $n(\Omega)$.
2. Câu b): chọn $2$ viên trắng rồi chọn $1$ viên đen.
3. Câu c): biến cố đối của $C$ chính là $A$.

::solution
Mỗi kết quả là một tổ hợp chập $3$ của $10$ viên bi, nên $n(\Omega)=C_{10}^3=120$.

a) Chọn $3$ trong $6$ viên trắng: $n(A)=C_6^3=20$. Do đó $P(A)=\dfrac{20}{120}=\dfrac16$.

b) Chọn $2$ trong $6$ viên trắng có $C_6^2=15$ cách, chọn $1$ trong $4$ viên đen có $4$ cách. Do đó $n(B)=15\cdot4=60$ và $P(B)=\dfrac{60}{120}=\dfrac12$.

c) Biến cố đối của $C$ là "Không có viên đen nào", tức là ba viên đều trắng, chính là biến cố $A$. Do đó $P(C)=1-P(A)=1-\dfrac16=\dfrac56$.

Vậy $P(A)=\dfrac16$, $P(B)=\dfrac12$ và $P(C)=\dfrac56$.

**Đáp số.** a) $\dfrac16$; b) $\dfrac12$; c) $\dfrac56$.
:::

### Mức vận dụng

:::exercise
Xếp ngẫu nhiên $6$ cuốn sách khác nhau, gồm $2$ cuốn Toán, $2$ cuốn Vật lí và $2$ cuốn Hoá học, thành một hàng trên giá. Tính xác suất của mỗi biến cố sau:

a) $A$: "Hai cuốn Toán đứng cạnh nhau";

b) $B$: "Hai cuốn sách cùng môn nào cũng đứng cạnh nhau".

::hint
**Kiến thức:** Hoán vị $P_n=n!$; buộc các đối tượng đứng cạnh nhau thành một khối.

**Gợi ý các bước:**
1. $n(\Omega)=6!$.
2. Câu a): một khối Toán và $4$ cuốn còn lại, nhân với số cách xếp trong khối.
3. Câu b): ba khối, mỗi khối đổi chỗ bên trong được $2$ cách.

::solution
Mỗi cách xếp là một hoán vị của $6$ cuốn sách, nên $n(\Omega)=6!=720$.

a) Coi hai cuốn Toán là một khối. Xếp khối này cùng $4$ cuốn còn lại (tức $5$ đối tượng) có $5!=120$ cách; trong khối, hai cuốn Toán đổi chỗ được $2$ cách. Do đó $n(A)=120\cdot2=240$ và
$$P(A)=\frac{240}{720}=\frac13.$$

b) Coi mỗi cặp sách cùng môn là một khối, ta có $3$ khối, xếp được $3!=6$ cách. Mỗi khối đổi chỗ bên trong được $2$ cách, nên có $2^3=8$ cách. Do đó $n(B)=6\cdot8=48$ và
$$P(B)=\frac{48}{720}=\frac{1}{15}.$$

Vậy $P(A)=\dfrac13$ và $P(B)=\dfrac{1}{15}$.

**Đáp số.** a) $\dfrac13$; b) $\dfrac{1}{15}$.
:::

:::exercise
Đội văn nghệ của lớp có $6$ bạn nam và $8$ bạn nữ. Chọn ngẫu nhiên $4$ bạn để hát tốp ca. Tính xác suất để số bạn nữ được chọn nhiều hơn số bạn nam.

::hint
**Kiến thức:** Tổ hợp; quy tắc cộng cho các trường hợp rời nhau.

**Gợi ý các bước:**
1. $n(\Omega)=C_{14}^4$.
2. "Nữ nhiều hơn nam" với $4$ bạn: $3$ nữ và $1$ nam, hoặc $4$ nữ.
3. Đếm từng trường hợp rồi cộng.

::solution
Mỗi kết quả là một nhóm $4$ trong $14$ bạn, nên $n(\Omega)=C_{14}^4=1001$.

Gọi $A$ là biến cố "Số bạn nữ được chọn nhiều hơn số bạn nam". Với $4$ bạn, điều này xảy ra khi có $3$ nữ và $1$ nam, hoặc có $4$ nữ.

Trường hợp $3$ nữ, $1$ nam: có $C_8^3\cdot C_6^1=56\cdot6=336$ cách.

Trường hợp $4$ nữ: có $C_8^4=70$ cách.

Do đó $n(A)=336+70=406$ và
$$P(A)=\frac{406}{1001}=\frac{58}{143}.$$

Vậy xác suất để số bạn nữ nhiều hơn số bạn nam là $\dfrac{58}{143}$.

**Đáp số.** $\dfrac{58}{143}$.
:::

:::exercise
Một bài kiểm tra trắc nghiệm có $5$ câu hỏi, mỗi câu có $4$ phương án trả lời, trong đó chỉ có $1$ phương án đúng. Một bạn không học bài nên chọn ngẫu nhiên một phương án cho mỗi câu.

a) Tính xác suất để bạn đó trả lời đúng ít nhất một câu.

b) Tính xác suất để bạn đó trả lời đúng cả $5$ câu. Theo nguyên lí xác suất bé, ta có thể nói gì về khả năng này?

::hint
**Kiến thức:** Quy tắc nhân $n(\Omega)=4^5$; biến cố đối; nguyên lí xác suất bé.

**Gợi ý các bước:**
1. Mỗi kết quả là một dãy $5$ lựa chọn, mỗi lựa chọn có $4$ khả năng.
2. Đối của "đúng ít nhất một câu" là "sai cả $5$ câu".
3. Đúng cả $5$ câu chỉ có một kết quả.

::solution
Mỗi kết quả là một dãy gồm $5$ phương án được chọn cho $5$ câu. Mỗi câu có $4$ cách chọn, nên $n(\Omega)=4^5=1024$. Bạn chọn ngẫu nhiên nên các kết quả đồng khả năng.

a) Gọi $A$ là biến cố "Trả lời đúng ít nhất một câu". Biến cố đối $\overline{A}$ là "Trả lời sai cả $5$ câu". Mỗi câu có $3$ phương án sai, nên $n(\overline{A})=3^5=243$. Do đó
$$P(A)=1-\frac{243}{1024}=\frac{781}{1024}\approx0{,}763.$$

b) Gọi $B$ là biến cố "Trả lời đúng cả $5$ câu". Chỉ có một kết quả thuận lợi (mỗi câu chọn đúng phương án đúng), nên
$$P(B)=\frac{1}{1024}\approx0{,}001.$$

Xác suất này rất bé. Theo nguyên lí xác suất bé, trong thực tế có thể coi việc đoán bừa mà đúng cả $5$ câu là không xảy ra.

Vậy xác suất đúng ít nhất một câu là $\dfrac{781}{1024}$, xác suất đúng cả năm câu là $\dfrac{1}{1024}$.

**Đáp số.** a) $\dfrac{781}{1024}\approx0{,}763$; b) $\dfrac{1}{1024}\approx0{,}001$.
:::

:::exercise
Ba bạn Lan, Mai, Ngọc treo ba chiếc mũ lên giá. Khi ra về, đèn tắt nên mỗi bạn lấy ngẫu nhiên một chiếc mũ. Tính xác suất của mỗi biến cố sau:

a) $A$: "Không bạn nào lấy đúng mũ của mình";

b) $B$: "Có đúng một bạn lấy đúng mũ của mình".

::hint
**Kiến thức:** Sơ đồ hình cây; hoán vị $P_3=3!$.

**Gợi ý các bước:**
1. Vẽ cây: Lan chọn trước ($3$ nhánh), Mai chọn tiếp ($2$ nhánh), Ngọc nhận chiếc còn lại.
2. Ghi mỗi kết quả là bộ ba (mũ của Lan; mũ của Mai; mũ của Ngọc).
3. Đánh dấu các nhánh thoả mãn từng biến cố.

::solution
Kí hiệu mũ của Lan, Mai, Ngọc lần lượt là $L$, $M$, $N$. Mỗi kết quả là bộ ba (mũ Lan lấy; mũ Mai lấy; mũ Ngọc lấy), là một hoán vị của $L$, $M$, $N$. Theo sơ đồ hình cây, Lan có $3$ cách, Mai có $2$ cách, Ngọc có $1$ cách, nên $n(\Omega)=3!=6$:
$$\Omega=\{LMN; LNM; MLN; MNL; NLM; NML\}.$$

a) Không ai lấy đúng mũ khi chữ cái đầu khác $L$, chữ thứ hai khác $M$, chữ thứ ba khác $N$. Đó là $MNL$ và $NLM$. Do đó $n(A)=2$ và $P(A)=\dfrac26=\dfrac13$.

b) Đúng một bạn lấy đúng mũ: $LNM$ (chỉ Lan đúng), $NML$ (chỉ Mai đúng), $MLN$ (chỉ Ngọc đúng). Do đó $n(B)=3$ và $P(B)=\dfrac36=\dfrac12$.

Vậy $P(A)=\dfrac13$ và $P(B)=\dfrac12$.

**Đáp số.** a) $\dfrac13$; b) $\dfrac12$.
:::

:::exercise
Một lô hàng có $15$ sản phẩm, trong đó có $2$ phế phẩm. Người kiểm tra lấy ngẫu nhiên đồng thời $3$ sản phẩm. Nếu cả $3$ sản phẩm đều tốt thì lô hàng được chấp nhận, ngược lại lô hàng bị trả lại. Tính xác suất để lô hàng được chấp nhận và xác suất để lô hàng bị trả lại.

::hint
**Kiến thức:** Tổ hợp; biến cố đối.

**Gợi ý các bước:**
1. $n(\Omega)=C_{15}^3$.
2. "Được chấp nhận": $3$ sản phẩm lấy từ $13$ sản phẩm tốt.
3. "Bị trả lại" là biến cố đối.

::solution
Mỗi kết quả là một nhóm $3$ trong $15$ sản phẩm, nên $n(\Omega)=C_{15}^3=455$.

Gọi $A$ là biến cố "Lô hàng được chấp nhận", tức là cả $3$ sản phẩm lấy ra đều tốt. Lô có $15-2=13$ sản phẩm tốt, nên $n(A)=C_{13}^3=286$ và
$$P(A)=\frac{286}{455}=\frac{22}{35}\approx0{,}63.$$

Biến cố "Lô hàng bị trả lại" là $\overline{A}$, nên
$$P(\overline{A})=1-\frac{22}{35}=\frac{13}{35}\approx0{,}37.$$

Vậy xác suất lô hàng được chấp nhận là $\dfrac{22}{35}$ và xác suất bị trả lại là $\dfrac{13}{35}$.

**Đáp số.** Chấp nhận: $\dfrac{22}{35}$; trả lại: $\dfrac{13}{35}$.
:::

### Mức vận dụng cao

:::exercise
Gieo đồng thời ba con xúc xắc cân đối. Biến cố "Tổng số chấm bằng $9$" và biến cố "Tổng số chấm bằng $10$", biến cố nào có xác suất lớn hơn? Tính xác suất của mỗi biến cố.

::hint
**Kiến thức:** $n(\Omega)=6^3$; hoán vị của một bộ ba số.

**Gợi ý các bước:**
1. Liệt kê các cách viết $9$ và $10$ thành tổng ba số từ $1$ đến $6$, không kể thứ tự.
2. Bộ ba số khác nhau cho $6$ kết quả có thứ tự, bộ có đúng hai số bằng nhau cho $3$, bộ ba số bằng nhau cho $1$.
3. Cộng lại, chia cho $216$ và so sánh.

::solution
Mỗi kết quả là một bộ ba có thứ tự số chấm của ba con xúc xắc, nên $n(\Omega)=6^3=216$, các kết quả đồng khả năng.

Gọi $A$ là biến cố "Tổng số chấm bằng $9$", $B$ là biến cố "Tổng số chấm bằng $10$".

Các cách viết $9$ thành tổng ba số từ $1$ đến $6$ (không kể thứ tự) và số kết quả có thứ tự tương ứng:
$$1+2+6\ (6),\quad 1+3+5\ (6),\quad 1+4+4\ (3),\quad 2+2+5\ (3),\quad 2+3+4\ (6),\quad 3+3+3\ (1).$$
Do đó $n(A)=6+6+3+3+6+1=25$.

Tương tự với tổng bằng $10$:
$$1+3+6\ (6),\quad 1+4+5\ (6),\quad 2+2+6\ (3),\quad 2+3+5\ (6),\quad 2+4+4\ (3),\quad 3+3+4\ (3).$$
Do đó $n(B)=6+6+3+6+3+3=27$.

Suy ra
$$P(A)=\frac{25}{216},\qquad P(B)=\frac{27}{216}=\frac18.$$

Vậy biến cố "Tổng số chấm bằng $10$" có xác suất lớn hơn: $P(B)=\dfrac18$, còn $P(A)=\dfrac{25}{216}$.

**Đáp số.** Tổng bằng $9$: $\dfrac{25}{216}$; tổng bằng $10$: $\dfrac18$; tổng bằng $10$ dễ xảy ra hơn.
:::

:::exercise
Cho bát giác đều $A_1A_2\ldots A_8$ nội tiếp đường tròn tâm $O$. Chọn ngẫu nhiên $3$ đỉnh của bát giác. Tính xác suất của mỗi biến cố sau:

a) $M$: "Ba đỉnh được chọn là ba đỉnh của một tam giác vuông";

b) $K$: "Ba đỉnh được chọn là ba đỉnh của một tam giác không có cạnh nào là cạnh của bát giác".

::hint
**Kiến thức:** Tam giác nội tiếp đường tròn là tam giác vuông khi và chỉ khi nó có một cạnh là đường kính; tổ hợp; phần bù.

**Gợi ý các bước:**
1. $n(\Omega)=C_8^3$.
2. Câu a): có $4$ đường chéo đi qua $O$; chọn một đường kính rồi chọn đỉnh thứ ba.
3. Câu b): đếm tam giác có đúng $2$, đúng $1$ cạnh là cạnh của bát giác, rồi lấy phần bù.

::solution
Không có ba đỉnh nào của bát giác thẳng hàng, nên mỗi cách chọn $3$ đỉnh cho một tam giác. Do đó $n(\Omega)=C_8^3=56$.

a) Ba đỉnh nằm trên đường tròn tâm $O$, nên tam giác vuông khi và chỉ khi nó có một cạnh là đường kính. Các đỉnh đối xứng nhau qua $O$ tạo thành $4$ đường kính $A_1A_5$, $A_2A_6$, $A_3A_7$, $A_4A_8$. Chọn một đường kính có $4$ cách, chọn đỉnh thứ ba trong $6$ đỉnh còn lại có $6$ cách. Một tam giác không thể có hai cạnh là đường kính (vì cần $4$ đỉnh), nên không có tam giác nào bị đếm hai lần. Do đó $n(M)=4\cdot6=24$ và
$$P(M)=\frac{24}{56}=\frac37.$$

b) Vì bát giác có $8>3$ đỉnh nên không có tam giác nào có cả ba cạnh là cạnh của bát giác.

Tam giác có đúng $2$ cạnh là cạnh của bát giác có ba đỉnh liên tiếp; mỗi tam giác như vậy được xác định bởi đỉnh ở giữa, nên có $8$ tam giác.

Tam giác có đúng $1$ cạnh là cạnh của bát giác: chọn cạnh đó có $8$ cách; đỉnh thứ ba khác hai đầu mút và không kề với chúng, nên có $8-4=4$ cách. Có $8\cdot4=32$ tam giác.

Do đó $n(K)=56-8-32=16$ và
$$P(K)=\frac{16}{56}=\frac27.$$

Vậy $P(M)=\dfrac37$ và $P(K)=\dfrac27$.

**Đáp số.** a) $\dfrac37$; b) $\dfrac27$.
:::

## Lời nhắn cuối

Mọi bài xác suất cổ điển đều đi cùng một con đường: nói rõ phép thử, đếm không gian mẫu, kiểm tra các kết quả đồng khả năng, đếm kết quả thuận lợi, rồi chia. Hai câu hỏi giúp bạn ít sai nhất là "có kể thứ tự không" và "có dùng được biến cố đối không". Khi còn lúng túng, bạn mở lại bài [Biến cố và định nghĩa cổ điển của xác suất](lesson:events-classical-probability), bài [Thực hành tính xác suất theo định nghĩa cổ điển](lesson:probability-practice), và ôn các công thức đếm ở bài [Hoán vị, chỉnh hợp và tổ hợp](lesson:permutations-combinations). Lần tới khi chơi một trò có xúc xắc hay bốc thăm, bạn thử tính xem ai có lợi hơn: xác suất sẽ trở nên gần gũi hơn nhiều.
