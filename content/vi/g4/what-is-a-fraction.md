---
title: Khái niệm phân số
description: Em học phân số là gì, đọc và viết phân số, biết tử số và mẫu số, và biểu diễn phân số bằng hình và trên trục số.
minutes: 15
---

:::goals
- Hiểu phân số chỉ một hay nhiều phần trong các phần bằng nhau của một cái nguyên.
- Đọc, viết phân số và nhận ra tử số, mẫu số.
- Biểu diễn phân số bằng hình và trên trục số.
:::

Một chiếc pizza được cắt thành $4$ phần bằng nhau. Lan ăn $1$ phần, còn Nam ăn $3$ phần. Nếu muốn nói chính xác mỗi bạn ăn bao nhiêu phần của cả chiếc bánh, em sẽ viết thế nào?

Em có thể dùng số tự nhiên để đếm những chiếc bánh nguyên. Nhưng làm sao để viết “một phần tư” hay “ba phần tư” chiếc bánh? Hôm nay, em sẽ dùng phân số để diễn tả phần bánh mỗi bạn ăn, rồi tìm vị trí của các phân số ấy trên trục số.

## Cùng khám phá

Em hãy hình dung từng phần bánh của Lan và Nam nhé.

- Chiếc bánh được cắt thành $4$ phần **bằng nhau**. Số $4$ cho biết chiếc bánh có bao nhiêu phần bằng nhau.
- Lan ăn $1$ phần. Ta viết số phần Lan ăn là $\dfrac{1}{4}$, đọc là "một phần tư".
- Nam ăn $3$ phần. Ta viết $\dfrac{3}{4}$, đọc là "ba phần tư".
- Lan và Nam ăn cả $4$ phần, tức ăn hết cả chiếc bánh. Ta viết $\dfrac{4}{4}=1$.

Cả hai bạn cùng ăn một chiếc bánh. Số phần mỗi bạn lấy khác nhau thế nào?

Bây giờ, em thử coi đoạn từ $0$ đến $1$ trên trục số là cả chiếc bánh. Chia đoạn ấy thành $4$ phần bằng nhau, em được các đoạn nhỏ có độ dài $\dfrac{1}{4}$.

:::graph Trục số: đoạn từ 0 đến 1 chia thành 4 phần bằng nhau
alt: Trục số từ 0 đến 1 chia thành 4 phần bằng nhau, đánh dấu các điểm 0, 1/4, 2/4, 3/4 và 1
x: -0.1..1.1
y: -0.15..0.15
segment: (0, 0) (1, 0)
point: (0, 0) "0" below
point: (0.25, 0) "1/4" below
point: (0.5, 0) "2/4" below
point: (0.75, 0) "3/4" below
point: (1, 0) "1" below
:::

:::definition Phân số
Chia một cái nguyên thành $b$ phần bằng nhau, lấy $a$ phần. Số phần đã lấy được viết là $\dfrac{a}{b}$ và gọi là một **phân số**.

Số $a$ ở trên gọi là **tử số**. Số $b$ ở dưới gọi là **mẫu số**. Mẫu số không bao giờ bằng $0$.
:::

Em chỉ cần nhớ hai điều. Mẫu số cho biết cái nguyên được chia thành bao nhiêu phần bằng nhau. Tử số cho biết ta lấy bao nhiêu phần. Số ở dưới đếm các phần của cả chiếc bánh, số ở trên đếm các phần ta lấy.

## Ví dụ

Ta bắt đầu với việc viết phân số cho một hình. Em nhìn hình, đếm tất cả các phần, rồi đếm số phần đã lấy.

:::example Viết phân số từ hình
Một chiếc bánh được cắt thành $8$ phần bằng nhau. Mai ăn $3$ phần. Viết phân số chỉ phần bánh Mai đã ăn.

![Chiếc bánh tròn chia tám phần bằng nhau, ba phần chỉ còn viền nét đứt](/assets/img/g4/g4-what-is-a-fraction-01.svg)

**Lời giải.** Cái nguyên chia thành $8$ phần bằng nhau, nên mẫu số là $8$. Mai lấy $3$ phần, nên tử số là $3$:
$$\frac{3}{8}.$$
Vậy Mai ăn $\dfrac{3}{8}$ chiếc bánh.
:::

Bây giờ em đọc phân số và chỉ ra tử số, mẫu số. Đừng lo nếu lần đầu thấy lạ. Em đọc to vài lần là quen.

:::example Đọc phân số
Đọc phân số $\dfrac{5}{6}$, rồi cho biết tử số và mẫu số. Viết phân số "bảy phần chín".

**Lời giải.** Phân số $\dfrac{5}{6}$ đọc là "năm phần sáu". Tử số là $5$ (ở trên) và mẫu số là $6$ (ở dưới). Phân số "bảy phần chín" có tử số $7$ và mẫu số $9$:
$$\frac{7}{9}.$$
:::

Ta cũng có thể viết phân số cho phần chưa lấy. Phần còn lại cũng là một phần của cái nguyên.

:::example Phần còn lại
Một hình vuông được chia thành $6$ phần bằng nhau, tô màu $5$ phần. Viết phân số chỉ phần đã tô và phân số chỉ phần chưa tô.

![Hình vuông chia thành sáu phần bằng nhau, năm phần được tô màu](/assets/img/g4/g4-what-is-a-fraction-02.svg)

**Lời giải.** Mẫu số vẫn là $6$ vì cái nguyên chia thành $6$ phần. Phần đã tô là $5$ phần, phần chưa tô là $6-5=1$ phần:
$$\frac{5}{6}\ \text{(đã tô)},\qquad \frac{1}{6}\ \text{(chưa tô)}.$$
**Kiểm tra.** $5$ phần và $1$ phần là $6$ phần, tức cả hình: $\dfrac{5}{6}$ và $\dfrac{1}{6}$ ghép lại thành cả hình.
:::

Cuối cùng, ta đánh dấu một phân số trên trục số, đếm từng phần một từ điểm gốc.

:::example Phân số trên trục số
Trên trục số, đoạn từ $0$ đến $1$ chia thành $4$ phần bằng nhau. Điểm nào biểu diễn $\dfrac{3}{4}$?

**Lời giải.** Mẫu số $4$ cho biết chia đoạn thành $4$ phần. Từ $0$, ta đi qua $3$ phần theo thứ tự $\dfrac{1}{4}$, $\dfrac{2}{4}$, $\dfrac{3}{4}$. Điểm thứ ba sau $0$ biểu diễn $\dfrac{3}{4}$, nằm trước điểm $1$ một phần.
:::

:::warning Những lỗi em hay gặp
- **Các phần không bằng nhau.** **Dòng sai** cắt chiếc bánh thành $4$ phần to nhỏ khác nhau rồi nói mỗi phần là $\dfrac{1}{4}$. **Vì sao?** Phân số chỉ đúng khi các phần bằng nhau. **Sửa lại** Chia thành $4$ phần bằng nhau.
- **Viết ngược tử số và mẫu số.** **Dòng sai** ăn $3$ phần trong $4$ phần viết là $\dfrac{4}{3}$. **Vì sao?** Mẫu số là số phần của cả cái nguyên. **Sửa lại** $\dfrac{3}{4}$.
- **Mẫu số bằng $0$.** **Dòng sai** $\dfrac{5}{0}$. **Vì sao?** Không có cách chia thành $0$ phần. **Sửa lại** Mẫu số là số khác $0$.

Chỗ ngược tử và mẫu nhiều bạn hay nhầm. Em tự hỏi: số nào đếm cả chiếc bánh, số nào đếm phần đã lấy?
:::

## Thuật ngữ

:::terms
- phân số | fraction
- tử số | numerator
- mẫu số | denominator
- phần bằng nhau | equal parts
- một phần tư | one quarter
- trục số | number line
- cái nguyên | whole
:::

## Tóm tắt

- Phân số $\dfrac{a}{b}$ cho biết ta chia một cái nguyên thành $b$ phần bằng nhau rồi lấy $a$ phần.
- Tử số $a$ nằm trên gạch ngang, mẫu số $b$ nằm dưới và luôn khác $0$.
- Các phần phải bằng nhau.
- Ví dụ: $\dfrac{3}{4}$ đọc là "ba phần tư".
- Em có thể biểu diễn phân số bằng hình vẽ hoặc bằng một điểm trên trục số.

Quay lại chiếc pizza: Lan ăn một phần tư, Nam ăn ba phần tư, và hai bạn ăn hết cả chiếc bánh. Em nhớ: mẫu số đếm các phần của cả cái nguyên, tử số đếm các phần đã lấy. Em làm các bài luyện tập để quen cách đọc, cách viết nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Hình chữ nhật được chia thành bao nhiêu phần bằng nhau?

:::exercise
Một hình chữ nhật được chia thành $5$ phần bằng nhau, tô màu $2$ phần. Viết phân số chỉ phần đã tô.

![Hình chữ nhật chia năm phần bằng nhau, hai phần được tô màu](/assets/img/g4/g4-what-is-a-fraction-03.svg)

::hint
**Kiến thức:** mẫu số là số phần bằng nhau, tử số là số phần được tô.

**Gợi ý các bước:**
1. Trong các phần bằng nhau, có bao nhiêu phần đã tô màu?
2. Số nào là tử số? Số nào là mẫu số?

::solution
Hình chữ nhật được chia thành $5$ phần bằng nhau, nên mẫu số là $5$ (cả hình có $5$ phần).

Có $2$ phần được tô màu, nên tử số là $2$.

Vậy phân số chỉ phần đã tô là $\dfrac{2}{5}$.

**Đáp số.** $\dfrac{2}{5}$.
:::

:::exercise
Viết các phân số: a) bốn phần bảy; b) hai phần năm; c) mười một phần mười hai.

::hint
**Kiến thức:** đọc "a phần b" thì viết $\dfrac{a}{b}$.

**Gợi ý các bước:**
1. Số đọc trước là tử số.
2. Sau chữ “phần”, em nghe thấy số nào?

::solution
Phân số có tử số ở trên, mẫu số ở dưới; đọc tử số trước, rồi đọc mẫu số kèm chữ "phần".

a) "Bốn phần bảy": tử số là $4$, mẫu số là $7$, nên viết $\dfrac{4}{7}$.

b) "Hai phần năm": tử số là $2$, mẫu số là $5$, nên viết $\dfrac{2}{5}$.

c) "Mười một phần mười hai": tử số là $11$, mẫu số là $12$, nên viết $\dfrac{11}{12}$.

Vậy các phân số cần viết là $\dfrac{4}{7}$, $\dfrac{2}{5}$ và $\dfrac{11}{12}$.

**Đáp số.** $\dfrac{4}{7}$, $\dfrac{2}{5}$, $\dfrac{11}{12}$.
:::

:::exercise
Em hãy nhớ lại bài trước (số lần xuất hiện): tung đồng xu $10$ lần, mặt ngửa xuất hiện $6$ lần. Viết phân số chỉ số lần ngửa so với số lần tung.

::hint
**Kiến thức:** số lần tung là mẫu số, số lần ngửa là tử số.

**Gợi ý các bước:**
1. Số lần tung là bao nhiêu?
2. Trong các lần tung đó, mặt ngửa xuất hiện bao nhiêu lần?

::solution
Tổng số lần tung đồng xu là $10$ lần, nên mẫu số là $10$.

Số lần mặt ngửa xuất hiện là $6$ lần, nên tử số là $6$.

Vậy phân số chỉ số lần ngửa so với số lần tung là $\dfrac{6}{10}$.

**Đáp số.** $\dfrac{6}{10}$.
:::

:::exercise
Đọc các phân số $\dfrac{7}{10}$ và $\dfrac{3}{8}$, rồi chỉ ra tử số và mẫu số của mỗi phân số.

::hint
**Kiến thức:** tử số ở trên, mẫu số ở dưới.

**Gợi ý các bước:**
1. Đọc tử số trước, rồi chữ "phần", rồi mẫu số.
2. Chỉ vào từng số khi em đọc.

::solution
Trong một phân số, số ở trên gạch ngang là tử số, số ở dưới gạch ngang là mẫu số.

Phân số $\dfrac{7}{10}$ đọc là "bảy phần mười": tử số là $7$, mẫu số là $10$.

Phân số $\dfrac{3}{8}$ đọc là "ba phần tám": tử số là $3$, mẫu số là $8$.

Vậy $\dfrac{7}{10}$ có tử số $7$, mẫu số $10$; $\dfrac{3}{8}$ có tử số $3$, mẫu số $8$.

**Đáp số.** Xem lời giải.
:::

:::exercise
Một chiếc bánh được cắt thành $4$ phần to nhỏ khác nhau, Lan ăn $1$ phần. Có thể nói Lan ăn $\dfrac{1}{4}$ chiếc bánh không? Vì sao?

::hint
**Kiến thức:** phân số chỉ đúng khi các phần bằng nhau.

**Gợi ý các bước:**
1. Các phần có bằng nhau không?
2. Khi viết phân số, các phần phải thỏa mãn điều gì?

::solution
Muốn nói một phần của chiếc bánh là $\dfrac{1}{4}$, chiếc bánh phải được chia thành $4$ phần bằng nhau.

Ở đây chiếc bánh được cắt thành $4$ phần to nhỏ khác nhau, nên các phần không bằng nhau. Phần Lan ăn có thể to hơn hoặc nhỏ hơn một phần tư chiếc bánh, nên không nhất định là $\dfrac{1}{4}$.

Vậy không thể nói Lan ăn $\dfrac{1}{4}$ chiếc bánh, vì các phần không bằng nhau.

**Đáp số.** Không, vì các phần không bằng nhau.
:::

:::exercise
Nam viết: "Chiếc bánh chia $4$ phần, ăn $3$ phần nên phân số là $\dfrac{4}{3}$." Nam sai ở đâu? Hãy viết lại cho đúng.

::hint
**Kiến thức:** mẫu số là số phần bằng nhau của cả cái nguyên.

**Gợi ý các bước:**
1. Số phần bằng nhau của cả chiếc bánh cho em biết mẫu số nào?
2. Số phần đã ăn là bao nhiêu?

::solution
Nam viết ngược tử số và mẫu số. Mẫu số cho biết cả chiếc bánh được chia thành bao nhiêu phần bằng nhau, tử số cho biết số phần đã ăn. Ngoài ra, phân số $\dfrac{4}{3}$ có tử số lớn hơn mẫu số nên lớn hơn $1$, trong khi phần đã ăn nhỏ hơn cả chiếc bánh.

Viết lại cho đúng: cả chiếc bánh có $4$ phần nên mẫu số là $4$; ăn $3$ phần nên tử số là $3$. Phân số đúng là $\dfrac{3}{4}$.

Vậy Nam sai ở chỗ viết ngược tử số và mẫu số; phân số đúng chỉ phần đã ăn là $\dfrac{3}{4}$.

**Đáp số.** $\dfrac{3}{4}$.
:::

:::exercise
Một thanh sô-cô-la có $12$ ô bằng nhau. Mai ăn $5$ ô, Nam ăn $4$ ô.
a) Viết phân số chỉ phần Mai ăn.
b) Viết phân số chỉ phần Nam ăn.
c) Viết phân số chỉ phần còn lại.

::hint
**Kiến thức:** mẫu số là $12$; tử số là số ô.

**Gợi ý các bước:**
1. Viết riêng phân số chỉ phần mỗi bạn ăn.
2. Tìm số ô còn lại rồi viết phân số.

::solution
Thanh sô-cô-la có $12$ ô bằng nhau nên mẫu số của mọi phân số dưới đây là $12$.

a) Mai ăn $5$ ô nên phần Mai ăn là $\dfrac{5}{12}$ thanh sô-cô-la.

b) Nam ăn $4$ ô nên phần Nam ăn là $\dfrac{4}{12}$ thanh sô-cô-la.

c) Số ô còn lại là:
$$12-5-4=3\ \text{(ô)}.$$
Vậy phần còn lại là $\dfrac{3}{12}$ thanh sô-cô-la.

Kiểm tra: $5+4+3=12$ ô, bằng số ô của cả thanh.

Vậy phần Mai ăn là $\dfrac{5}{12}$, phần Nam ăn là $\dfrac{4}{12}$ và phần còn lại là $\dfrac{3}{12}$.

**Đáp số.** a) $\dfrac{5}{12}$; b) $\dfrac{4}{12}$; c) $\dfrac{3}{12}$.
:::

:::exercise Thử thách
Một băng giấy được chia thành $8$ phần bằng nhau. Em tô $3$ phần màu xanh, $2$ phần màu đỏ, phần còn lại để trắng. Viết phân số chỉ phần mỗi màu và phân số chỉ phần đã tô màu (cả hai màu).

![Băng giấy tám phần gồm ba phần xanh, hai phần đỏ và ba phần trắng](/assets/img/g4/g4-what-is-a-fraction-04.svg)

::hint
**Kiến thức:** mẫu số luôn là $8$; tìm số phần trắng bằng phép trừ.

**Gợi ý các bước:**
1. Em viết phân số nào cho từng màu xanh và đỏ?
2. Tìm số phần trắng: $8-3-2$.
3. Tìm số phần đã tô: $3+2$.

::solution
Băng giấy được chia thành $8$ phần bằng nhau nên mẫu số của mọi phân số dưới đây là $8$.

Phần màu xanh có $3$ phần, nên là $\dfrac{3}{8}$ băng giấy.

Phần màu đỏ có $2$ phần, nên là $\dfrac{2}{8}$ băng giấy.

Số phần để trắng là:
$$8-3-2=3\ \text{(phần)},$$
nên phần màu trắng là $\dfrac{3}{8}$ băng giấy.

Số phần đã tô màu (cả hai màu) là:
$$3+2=5\ \text{(phần)},$$
nên phần đã tô màu là $\dfrac{5}{8}$ băng giấy.

Kiểm tra: $3+2+3=8$ phần, bằng số phần của cả băng giấy.

Vậy phần xanh là $\dfrac{3}{8}$, phần đỏ là $\dfrac{2}{8}$, phần trắng là $\dfrac{3}{8}$ và phần đã tô màu là $\dfrac{5}{8}$.

**Đáp số.** Xanh $\dfrac{3}{8}$, đỏ $\dfrac{2}{8}$, trắng $\dfrac{3}{8}$; đã tô $\dfrac{5}{8}$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Mẫu số của phân số $\dfrac{3}{5}$ là
A. $5$.
B. $3$.
C. $8$.
D. $15$.
::key A
Mẫu số là số ở dưới, $5$. Phương án B là tử số, C là tổng hai số.

::mc TH
Chiếc bánh cắt thành $6$ phần bằng nhau, ăn $1$ phần. Phân số chỉ phần đã ăn là
A. $\dfrac{6}{1}$.
B. $\dfrac{1}{6}$.
C. $\dfrac{1}{5}$.
D. $\dfrac{5}{6}$.
::key B
Cả chiếc bánh có $6$ phần, ăn $1$ phần nên $\dfrac{1}{6}$. Phương án A viết ngược, D là phần chưa ăn.

::mc NB
Phân số "bảy phần mười" viết là
A. $\dfrac{10}{7}$.
B. $7+10$.
C. $\dfrac{7}{10}$.
D. $17$.
::key C
Tử số $7$, mẫu số $10$. Phương án A viết ngược tử số và mẫu số.

::mc TH
Một hình được chia thành $8$ phần bằng nhau, tô màu $5$ phần. Phân số chỉ phần không tô màu là
A. $\dfrac{5}{8}$.
B. $\dfrac{3}{5}$.
C. $\dfrac{8}{3}$.
D. $\dfrac{3}{8}$.
::key D
Phần không tô là $8-5=3$ phần nên $\dfrac{3}{8}$. Phương án A là phần đã tô.

::tf NB NB NB TH
Em xét phân số $\dfrac{5}{9}$.
a) Tử số là $5$.
b) Mẫu số là $9$.
c) Đọc là "chín phần năm".
d) Có thể là $5$ phần trong một hình chia thành $9$ phần bằng nhau.
::key Đ Đ S Đ
a) Đúng. b) Đúng. c) Sai: đọc là "năm phần chín". d) Đúng.

::sa TH
Chiếc bánh chia thành $12$ phần bằng nhau, Mai ăn $5$ phần. Còn lại bao nhiêu phần?
::key 7
$12-5=7$ phần.

::sa NB
Phân số $\dfrac{3}{8}$ có mẫu số là bao nhiêu?
::key 8
Mẫu số là số ở dưới, $8$.

::sa NB
Tấm thảm được chia thành $12$ ô bằng nhau, trong đó có $5$ ô màu xanh. Viết phân số chỉ phần màu xanh của tấm thảm. Hỏi tử số của phân số đó là bao nhiêu?
::key 5
Phần màu xanh là $\dfrac{5}{12}$ tấm thảm. Tử số là số ô màu xanh, tức là $5$.
:::
