---
title: "Đếm và xác suất"
description: "Bài toán đếm trong các kì thi Olympic: quy tắc nhân, sắp xếp, chọn nhóm, tam giác Pascal, đếm phần bù và tính xác suất bằng cách đếm."
minutes: 45
---

:::goals
- Dùng quy tắc nhân để đếm các cách sắp xếp, có lặp và không lặp.
- Phân biệt khi nào thứ tự quan trọng, và dùng đúng $n!$ và $\dbinom{n}{r}$.
- Đếm phần bù và tránh đếm một thứ hai lần.
- Tính xác suất bằng cách đếm các kết quả đồng khả năng.
:::

Có bao nhiêu mã PIN bốn chữ số mà không chữ số nào dùng hai lần? Bạn có thể bắt đầu viết ra từng mã, nhưng sẽ phải viết rất, rất lâu. Bài toán đếm hỏi "có bao nhiêu?" về những thứ nhiều đến mức không liệt kê nổi, và chúng thưởng cho người biết sắp xếp việc đếm một cách khéo léo. Đề thi Olympic rất thích loại bài này, và bài xác suất thường chỉ là bài đếm "đội lốt": đếm được các kết quả thì xác suất chỉ là một phân số. Trong bài này, bạn sẽ có một bộ công cụ nhỏ đủ dùng cho phần lớn các bài như thế.

## Quy tắc nhân

:::theorem Quy tắc nhân
Nếu một công việc gồm nhiều công đoạn, công đoạn thứ nhất có $m$ cách làm và ứng với mỗi cách đó công đoạn thứ hai có $n$ cách làm, thì cả công việc có $m\cdot n$ cách làm. Điều này cũng đúng với ba công đoạn trở lên.
:::

Xếp $n$ đồ vật khác nhau thành một hàng: vị trí đầu có $n$ cách chọn, vị trí thứ hai có $n-1$ cách, cứ thế, được $n!=n\cdot(n-1)\cdots2\cdot1$ cách xếp.

:::example Mã PIN có các chữ số khác nhau
Có bao nhiêu mã PIN bốn chữ số (các chữ số từ $0$ đến $9$, chữ số đầu được phép là $0$) gồm bốn chữ số khác nhau?

**Lời giải.** Chữ số thứ nhất có $10$ cách chọn, chữ số thứ hai có $9$ cách (khác chữ số thứ nhất), chữ số thứ ba có $8$ cách và chữ số thứ tư có $7$ cách.

Vậy có $10\cdot9\cdot8\cdot7=5040$ mã như vậy.
:::

Một mẹo hay khi một số đồ vật phải đứng cạnh nhau: **dán chúng thành một khối**, xếp các khối, rồi xếp các đồ vật bên trong khối.

:::example Hai chữ cái đứng cạnh nhau
Có bao nhiêu cách sắp xếp các chữ cái của từ LEMON? Trong đó có bao nhiêu cách mà hai nguyên âm E và O đứng cạnh nhau?

**Lời giải.** Năm chữ cái đều khác nhau, nên có $5!=120$ cách xếp.

Bây giờ dán E và O thành một khối. Ta xếp $4$ đối tượng (khối, L, M, N) theo $4!=24$ cách, và bên trong khối có thể là EO hoặc OE: $2$ cách.

Vậy có tất cả $120$ cách xếp, trong đó $24\cdot2=48$ cách có hai nguyên âm đứng cạnh nhau.
:::

## Chọn nhóm: khi thứ tự không quan trọng

Chọn một lớp trưởng rồi một lớp phó khác với chọn một cặp bạn: ở trường hợp sau, cặp {Anh, Bình} cũng là cặp {Bình, Anh}. Khi thứ tự không quan trọng, mỗi nhóm đã bị đếm $r!$ lần trong các cách chọn có thứ tự, nên ta chia đi.

:::theorem Chọn r trong n
Số cách chọn $r$ đồ vật từ $n$ đồ vật khác nhau, không kể thứ tự, là
$$\binom{n}{r}=\frac{n!}{r!\,(n-r)!}=\frac{n(n-1)\cdots(n-r+1)}{r!}.$$
Ngoài ra $\dbinom{n}{r}=\dbinom{n}{n-r}$: chọn ai được vào cũng là chọn ai ở ngoài.
:::

Ở Việt Nam, số $\dbinom{n}{r}$ thường được viết là $\mathrm{C}_n^r$ (số tổ hợp chập $r$ của $n$).

:::example Bắt tay và đường chéo
a) Trong một buổi gặp mặt, mỗi người trong $10$ người bắt tay đúng một lần với mỗi người còn lại. Có bao nhiêu cái bắt tay?
b) Một hình bát giác có bao nhiêu đường chéo?

**Lời giải.** a) Mỗi cái bắt tay là một cách chọn $2$ người từ $10$ người, không kể thứ tự: $\dbinom{10}{2}=\dfrac{10\cdot9}{2}=45$.

b) Hai đỉnh bất kì trong $8$ đỉnh cho một đoạn thẳng: có $\dbinom82=28$ đoạn. Trong đó $8$ đoạn là cạnh.

Vậy có $45$ cái bắt tay, và bát giác có $28-8=20$ đường chéo.
:::

Các số $\dbinom{n}{r}$ xếp thành **tam giác Pascal**: mỗi số bằng tổng hai số ngay phía trên nó. Hàng $n$ gồm $\dbinom{n}{0}, \dbinom{n}{1}, \ldots, \dbinom{n}{n}$.

:::diagram Tam giác Pascal, hàng 0 đến hàng 5: mỗi số bằng tổng hai số ngay phía trên nó
alt: Một tam giác số gồm các hàng 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1
point R00 0.0,5 "1"
point R10 -0.6,4 "1"
point R11 0.6,4 "1"
point R20 -1.2,3 "1"
point R21 0.0,3 "2"
point R22 1.2,3 "1"
point R30 -1.8,2 "1"
point R31 -0.6,2 "3"
point R32 0.6,2 "3"
point R33 1.8,2 "1"
point R40 -2.4,1 "1"
point R41 -1.2,1 "4"
point R42 0.0,1 "6"
point R43 1.2,1 "4"
point R44 2.4,1 "1"
point R50 -3.0,0 "1"
point R51 -1.8,0 "5"
point R52 -0.6,0 "10"
point R53 0.6,0 "10"
point R54 1.8,0 "5"
point R55 3.0,0 "1"
:::

## Đếm phần bù và tránh đếm trùng

"Ít nhất một" thường khó đếm trực tiếp nhưng dễ đếm ngược: đếm **tất cả**, rồi trừ đi các trường hợp **không có cái nào**.

:::example Ít nhất một chữ số 7
Có bao nhiêu số có ba chữ số chứa ít nhất một chữ số $7$?

**Lời giải.** Có $900$ số có ba chữ số (từ $100$ đến $999$).

Các số không có chữ số $7$: chữ số đầu có $8$ cách (khác $0$ và khác $7$), mỗi chữ số còn lại có $9$ cách (khác $7$). Được $8\cdot9\cdot9=648$ số.

Vậy có $900-648=252$ số có ba chữ số chứa ít nhất một chữ số $7$.
:::

Khi hai loại đối tượng chồng lên nhau, cộng chúng lại rồi trừ phần chung một lần: $|A\cup B|=|A|+|B|-|A\cap B|$. Ý này gọi là **nguyên lí bao hàm – loại trừ**.

## Xác suất bằng cách đếm

:::theorem Xác suất của các kết quả đồng khả năng
Nếu mọi kết quả đều đồng khả năng thì xác suất của một biến cố là
$$P=\frac{\text{số kết quả thuận lợi}}{\text{tổng số kết quả}}.$$
Xác suất để biến cố không xảy ra là $1-P$.
:::

:::example Hai con xúc xắc
Gieo hai con xúc xắc cân đối sáu mặt. Tính xác suất để
a) tổng số chấm bằng $7$;
b) có ít nhất một con xúc xắc ra mặt $6$.

**Lời giải.** Có $6\cdot6=36$ kết quả đồng khả năng.

a) Các cặp có tổng $7$ là $(1;6),(2;5),(3;4),(4;3),(5;2),(6;1)$: $6$ kết quả. Vậy $P=\dfrac{6}{36}=\dfrac16$.

b) Đếm phần bù: không con nào ra mặt $6$ có $5\cdot5=25$ kết quả. Vậy $P=1-\dfrac{25}{36}=\dfrac{11}{36}$.
:::

:::warning Những chỗ hay nhầm
- **Thứ tự có quan trọng không?** Hãy hỏi: đổi chỗ hai thứ được chọn có cho kết quả khác không? Lớp trưởng và lớp phó: có; một đội hai người: không.
- **Đếm một thứ hai lần.** Khi hai điều kiện chồng lên nhau, hãy trừ phần chung một lần.
- **Chữ số $0$ đứng đầu.** "Số có ba chữ số" không bắt đầu bằng $0$; mã PIN thì có thể.
- **Các kết quả không đồng khả năng.** Tổng số chấm của hai con xúc xắc không đồng khả năng: tổng $7$ xuất hiện nhiều gấp sáu lần tổng $2$. Hãy đếm các cặp có thứ tự.
Ai cũng từng mắc những bẫy này, nên bạn cứ thong thả. Hãy nhớ lại bài mã PIN: từng công đoạn, từng lựa chọn một.
:::

:::tip Thử với trường hợp nhỏ
Nếu một công thức cho đáp số với $10$ người, hãy thử nó với $3$ người, khi bạn liệt kê được hết. Ba người có $\dbinom32=3$ cái bắt tay: AB, AC, BC. Đúng.
:::

:::terms
- multiplication principle | quy tắc nhân
- arrangement, permutation | cách sắp xếp, hoán vị, chỉnh hợp
- factorial | giai thừa
- combination, choose | tổ hợp, chọn
- Pascal's triangle | tam giác Pascal
- complement | phần bù, biến cố đối
- inclusion–exclusion | nguyên lí bao hàm – loại trừ
- equally likely outcomes | các kết quả đồng khả năng
:::

Đếm là phần dễ mắc bẫy đếm thừa hay đếm thiếu nhất. Bạn thử với trường hợp nhỏ để kiểm tra cách đếm trước khi áp dụng cho số lớn.

## Bài tập tương tự

:::exercise Sách trên giá
Có bao nhiêu cách xếp $6$ quyển sách khác nhau thành một hàng trên giá?

::hint
**Kiến thức cần dùng:** $n$ đồ vật khác nhau có $n!$ cách xếp.

**Các bước:**
1. Đếm số cách chọn cho từng vị trí trên giá.
2. Nhân lại.

::solution
Vị trí đầu có $6$ cách chọn, vị trí thứ hai có $5$ cách, cứ thế.

Vậy số cách xếp là $6!=6\cdot5\cdot4\cdot3\cdot2\cdot1=720$.

**Đáp số.** $720$.
:::

:::exercise Chọn ba bạn
Cô giáo có bao nhiêu cách chọn $3$ bạn trong nhóm $7$ bạn để lau bảng?

::hint
**Kiến thức cần dùng:** thứ tự không quan trọng, nên dùng $\dbinom{n}{r}$.

**Các bước:**
1. Viết $\dbinom73=\dfrac{7\cdot6\cdot5}{3!}$.
2. Rút gọn.

::solution
Ba bạn tạo thành một nhóm, thứ tự không quan trọng.

Vậy số cách chọn là $\dbinom73=\dfrac{7\cdot6\cdot5}{3\cdot2\cdot1}=35$.

**Đáp số.** $35$.
:::

:::exercise Toàn chữ số lẻ
Có bao nhiêu số có ba chữ số mà cả ba chữ số đều lẻ?

::hint
**Kiến thức cần dùng:** các chữ số lẻ là $1, 3, 5, 7, 9$, và được phép lặp lại.

**Các bước:**
1. Đếm số cách chọn cho từng chữ số trong ba chữ số.
2. Nhân lại.

::solution
Mỗi chữ số có thể là một trong $5$ chữ số lẻ $1, 3, 5, 7, 9$; không chữ số nào là $0$, nên chữ số đầu không có vấn đề gì.

Vậy có $5\cdot5\cdot5=125$ số như vậy.

**Đáp số.** $125$.
:::

:::exercise Bốn chữ cái từ MATHS
Có thể lập bao nhiêu "từ" bốn chữ cái (sắp xếp bất kì, có nghĩa hay không) từ các chữ cái của MATHS, mỗi chữ cái dùng nhiều nhất một lần?

::hint
**Kiến thức cần dùng:** quy tắc nhân, mỗi công đoạn ít hơn một cách chọn.

**Các bước:**
1. Đếm số cách chọn chữ cái thứ nhất, thứ hai, thứ ba và thứ tư.
2. Nhân lại.

::solution
Năm chữ cái M, A, T, H, S đều khác nhau.

Chữ cái thứ nhất có $5$ cách chọn, thứ hai có $4$ cách, thứ ba có $3$ cách và thứ tư có $2$ cách.

Vậy có $5\cdot4\cdot3\cdot2=120$ từ.

**Đáp số.** $120$.
:::

:::exercise Hai viên bi đỏ
Một túi có $4$ viên bi đỏ và $6$ viên bi xanh. Lấy ngẫu nhiên đồng thời $2$ viên. Tính xác suất để cả hai viên đều đỏ.

::hint
**Kiến thức cần dùng:** xác suất bằng số kết quả thuận lợi chia tổng số kết quả, với nhóm $2$ viên.

**Các bước:**
1. Đếm mọi cặp: $\dbinom{10}{2}$.
2. Đếm các cặp đỏ: $\dbinom42$.

::solution
Số cách lấy $2$ viên từ $10$ viên là $\dbinom{10}{2}=45$, các cách đồng khả năng.

Số cách lấy $2$ viên đỏ từ $4$ viên đỏ là $\dbinom42=6$.

Vậy xác suất là $\dfrac{6}{45}=\dfrac{2}{15}$.

**Đáp số.** $\dfrac{2}{15}$.
:::

## Bài tập vận dụng

:::exercise Không có chữ số 0 nào
Có bao nhiêu số nguyên dương nhỏ hơn $1000$ không chứa chữ số $0$?

::hint
**Kiến thức cần dùng:** chia theo số chữ số.

**Các bước:**
1. Đếm các số có một, hai và ba chữ số không chứa $0$.
2. Cộng lại.

::solution
Không có chữ số $0$ thì mỗi chữ số là một trong $1, 2, \ldots, 9$.

Có $9$ số có một chữ số, $9\cdot9=81$ số có hai chữ số và $9\cdot9\cdot9=729$ số có ba chữ số như vậy.

Vậy có $9+81+729=819$ số.

**Đáp số.** $819$.
:::

:::exercise Lớp trưởng và đội thi
Một lớp có $12$ học sinh.
a) Có bao nhiêu cách chọn một lớp trưởng và một lớp phó?
b) Có bao nhiêu cách chọn một đội $3$ người đi thi đố vui?

::hint
**Kiến thức cần dùng:** ở câu a) thứ tự quan trọng; ở câu b) thì không.

**Các bước:**
1. Câu a): nhân số cách chọn cho từng vai trò.
2. Câu b): dùng $\dbinom{12}{3}$.

::solution
a) Lớp trưởng có $12$ cách chọn, sau đó lớp phó có $11$ cách: $12\cdot11=132$ cách.

b) Một đội là một nhóm, thứ tự không quan trọng: $\dbinom{12}{3}=\dfrac{12\cdot11\cdot10}{3\cdot2\cdot1}=220$ cách.

**Đáp số.** a) $132$; b) $220$.
:::

:::exercise Đi trên lưới phố
Trên một lưới phố, bạn đi từ góc dưới bên trái $(0;0)$ đến điểm $(4;3)$, mỗi lần đi một ô, luôn đi sang phải hoặc đi lên. Có bao nhiêu đường đi khác nhau?

::hint
**Kiến thức cần dùng:** mọi đường đi gồm $7$ bước, trong đó $3$ bước "đi lên".

**Các bước:**
1. Đếm số bước: $4$ bước sang phải và $3$ bước đi lên.
2. Chọn $3$ trong $7$ bước là bước "đi lên".

::solution
Mọi đường đi có $4$ bước sang phải và $3$ bước đi lên, tổng cộng $7$ bước.

Một đường đi được xác định khi ta chọn $3$ trong $7$ bước là bước đi lên.

Vậy có $\dbinom73=35$ đường đi.

**Đáp số.** $35$.
:::

:::exercise Ba số khác nhau
Gieo ba con xúc xắc cân đối. Tính xác suất để ba con xúc xắc ra ba số khác nhau.

::hint
**Kiến thức cần dùng:** đếm các kết quả có thứ tự, chúng đồng khả năng.

**Các bước:**
1. Tổng số kết quả là $6^3$.
2. Dùng quy tắc nhân đếm các kết quả có ba số khác nhau.

::solution
Có $6^3=216$ kết quả đồng khả năng.

Để ra ba số khác nhau: con thứ nhất có $6$ cách, con thứ hai có $5$ cách, con thứ ba có $4$ cách, được $6\cdot5\cdot4=120$ kết quả.

Vậy xác suất là $\dfrac{120}{216}=\dfrac59$.

**Đáp số.** $\dfrac59$.
:::

:::exercise Thử thách: không chia hết cho 2, 3 hay 5
Từ $1$ đến $100$ có bao nhiêu số nguyên không chia hết cho số nào trong ba số $2$, $3$ và $5$?

::hint
**Kiến thức cần dùng:** nguyên lí bao hàm – loại trừ cho ba tập hợp.

**Các bước:**
1. Đếm các bội của $2, 3, 5$, của $6, 10, 15$ và của $30$.
2. Dùng $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$, rồi lấy $100$ trừ đi.

::solution
Từ $1$ đến $100$ có $50$ bội của $2$, $33$ bội của $3$ và $20$ bội của $5$; $16$ bội của $6$, $10$ bội của $10$ và $6$ bội của $15$; và $3$ bội của $30$.

Số các số chia hết cho ít nhất một trong ba số $2, 3, 5$ là $50+33+20-16-10-6+3=74$.

Vậy có $100-74=26$ số không chia hết cho số nào trong ba số đó.

**Đáp số.** $26$.
:::

:::quiz
::mc NB
Giá trị của $5!$ là
A. $25$
B. $60$
C. $120$
D. $720$
::key C
$5!=5\cdot4\cdot3\cdot2\cdot1=120$.

::mc NB
Có bao nhiêu cách chọn $2$ bạn từ $6$ bạn?
A. $12$
B. $15$
C. $30$
D. $36$
::key B
$\dbinom62=\dfrac{6\cdot5}{2}=15$.

::mc TH
Tung hai đồng xu cân đối. Xác suất để cả hai đồng xu đều ngửa là
A. $\dfrac14$
B. $\dfrac12$
C. $\dfrac13$
D. $\dfrac34$
::key A
Các kết quả NN, NS, SN, SS đồng khả năng, và chỉ NN thỏa mãn.

::mc TH
Một hình lục giác có bao nhiêu đường chéo?
A. $6$
B. $12$
C. $15$
D. $9$
::key D
$\dbinom62-6=15-6=9$.

::tf TH TH TH VD
Một nhóm có $8$ người. Xét tính đúng sai của các mệnh đề sau:
a) Có $28$ cách chọn $2$ người trong nhóm.
b) Có $28$ cách chọn một trưởng nhóm và một thư kí.
c) Có $40320$ cách xếp $8$ người thành một hàng.
d) Số cách chọn $3$ người ít hơn số cách chọn $5$ người.
::key T F T F
a) Đúng: $\dbinom82=28$. b) Sai: thứ tự quan trọng, nên có $8\cdot7=56$ cách. c) Đúng: $8!=40320$. d) Sai: $\dbinom83=\dbinom85=56$.

::sa TH
Có bao nhiêu số có hai chữ số mà hai chữ số khác nhau?
::key 81
$90$ số có hai chữ số, trừ $9$ số có hai chữ số giống nhau ($11, 22, \ldots, 99$).

::sa NB
Sáu bạn, mỗi bạn bắt tay đúng một lần với mỗi bạn còn lại. Có bao nhiêu cái bắt tay?
::key 15
$\dbinom62=15$.
:::
