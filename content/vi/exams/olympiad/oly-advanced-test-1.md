---
title: "Đề luyện Olympic nâng cao số 1"
description: "Đề nâng cao gồm 25 câu theo phong cách UKMT Senior Mathematical Challenge và AMC 12: 75 phút, không máy tính, có lời giải đầy đủ."
minutes: 75
type: test
---

Đây là đề Olympic nâng cao đầu tiên của Lemonmath. Đề khó hơn [các đề số 1 đến 5](lesson:oly-practice-test-5) và theo phong cách UKMT Senior Mathematical Challenge và AMC 12, gồm **25 câu trong 75 phút, không dùng máy tính**. Mọi câu hỏi đều mới, do Lemonmath soạn; đây không phải câu hỏi thật của UKMT hay AMC. Mỗi câu có **4 phương án** (đề thật có 5), và mỗi câu đúng được một điểm. Hai chuyên đề nâng cao [bất đẳng thức](lesson:oly-inequalities) và [đồng dư](lesson:oly-congruences) mỗi chuyên đề có năm câu, còn đại số, hình học và đếm mỗi mảng có năm câu. Đừng lo nếu lúc đầu bạn thấy đề khó: đề được soạn để giúp bạn vươn xa hơn.

## Cách làm đề

1. Bấm giờ **75 phút**. Chỉ dùng bút và giấy nháp: không máy tính, không dùng thước để đo.
2. Mỗi câu từ 1 đến 15 chỉ cần một ý rõ ràng. Cố gắng làm xong trong khoảng 35 phút.
3. Các câu 16 đến 25 cần hai, ba bước. Hãy đoán điểm rơi, thử một môđun nhỏ, hoặc thử các phương án.
4. Nộp bài để xem điểm, rồi đọc lời giải của mọi câu sai và mọi câu bạn đã đoán.

## Đề thi

:::quiz test
::mc NB
Số dư khi chia $2026^2$ cho $7$ là
A. $2$
B. $4$
C. $3$
D. $1$
::key A
$2026=7\cdot289+3$, nên $2026\equiv3\pmod7$ và $2026^2\equiv9\equiv2\pmod7$.

::mc NB
Giá trị nhỏ nhất của $x+\dfrac4x$ với $x>0$ là
A. $2$
B. $4$
C. $5$
D. $8$
::key B
Theo Cô-si, $x+\dfrac4x\ge2\sqrt4=4$, dấu bằng tại $x=2$.

::mc NB
Nếu $x+\dfrac1x=3$ thì $x^2+\dfrac1{x^2}$ bằng
A. $9$
B. $11$
C. $7$
D. $6$
::key C
Bình phương hai vế: $x^2+2+\dfrac1{x^2}=9$, nên $x^2+\dfrac1{x^2}=7$.

::mc NB
Một tam giác vuông có hai cạnh góc vuông là $5$ và $12$. Bán kính đường tròn đi qua ba đỉnh của tam giác là
A. $13$
B. $6$
C. $7$
D. $6{,}5$
::key D
Cạnh huyền bằng $\sqrt{25+144}=13$. Trong tam giác vuông, cạnh huyền là đường kính của đường tròn này, nên bán kính bằng $13:2=6{,}5$.

::mc NB
Có bao nhiêu cách sắp xếp năm chữ cái của từ LEMON thành một hàng?
A. $120$
B. $60$
C. $25$
D. $24$
::key A
Năm chữ cái đều khác nhau, nên có $5!=5\cdot4\cdot3\cdot2\cdot1=120$ cách.

::mc TH
Chữ số tận cùng của $2026^{2026}$ là
A. $2$
B. $6$
C. $4$
D. $8$
::key B
$2026$ tận cùng là $6$, và $6\cdot6=36$ lại tận cùng là $6$. Vậy mọi lũy thừa của $2026$ đều tận cùng là $6$.

::mc TH
Các số dương $a$, $b$ thỏa mãn $ab=16$. Giá trị nhỏ nhất của $a+b$ là
A. $4$
B. $16$
C. $8$
D. $10$
::key C
Theo Cô-si, $a+b\ge2\sqrt{ab}=2\sqrt{16}=8$, dấu bằng tại $a=b=4$.

::mc TH
Phương trình $x^2-7x+5=0$ có hai nghiệm $r$ và $s$. Giá trị của $r^2+s^2$ là
A. $49$
B. $44$
C. $59$
D. $39$
::key D
Theo Vi-ét, $r+s=7$ và $rs=5$. Vậy $r^2+s^2=(r+s)^2-2rs=49-10=39$.

::mc TH
Diện tích tam giác có ba cạnh $13$, $14$, $15$ là
A. $84$
B. $91$
C. $105$
D. $78$
::key A
Hạ đường cao xuống cạnh $14$; chân đường cao chia cạnh đó thành $5$ và $9$, vì $13^2-5^2=15^2-9^2=144$. Vậy đường cao bằng $12$ và diện tích bằng $\dfrac12\cdot14\cdot12=84$.

::mc TH
Một đa giác có $12$ cạnh có bao nhiêu đường chéo?
A. $66$
B. $54$
C. $60$
D. $48$
::key B
Từ mỗi đỉnh có $12-3=9$ đường chéo, và mỗi đường chéo được đếm hai lần (từ hai đầu): $\dfrac{12\cdot9}{2}=54$.

::mc TH
Số dư khi chia $2^{2026}+3^{2026}$ cho $5$ là
A. $0$
B. $1$
C. $3$
D. $4$
::key C
Theo Fermat, $2^4\equiv3^4\equiv1\pmod5$, và $2026=4\cdot506+2$. Vậy tổng $\equiv2^2+3^2=13\equiv3\pmod5$.

::mc TH
Các số thực $x$, $y$ thỏa mãn $x+2y=5$. Giá trị nhỏ nhất của $x^2+y^2$ là
A. $\dfrac{25}{3}$
B. $1$
C. $25$
D. $5$
::key D
Theo Bunhiacốpxki, $25=(x+2y)^2\le(1^2+2^2)(x^2+y^2)=5(x^2+y^2)$, nên $x^2+y^2\ge5$, dấu bằng tại $x=1$, $y=2$.

::mc TH
Tổng $1+3+5+\cdots+99$ của $50$ số lẻ đầu tiên bằng
A. $2500$
B. $2450$
C. $5000$
D. $2550$
::key A
Tổng của $n$ số lẻ đầu tiên bằng $n^2$, nên tổng bằng $50^2=2500$. Hoặc ghép cặp: $25$ cặp, mỗi cặp có tổng $100$.

::mc TH
Vẽ một đường tròn nội tiếp hình vuông cạnh $10$. Vẽ tiếp một hình vuông nhỏ nội tiếp đường tròn đó (bốn đỉnh nằm trên đường tròn). Diện tích hình vuông nhỏ là
A. $25$
B. $50$
C. $75$
D. $40$
::key B
Đường tròn có đường kính $10$, chính là đường chéo của hình vuông nhỏ. Hình vuông có đường chéo $d$ thì có diện tích $\dfrac{d^2}{2}=\dfrac{100}{2}=50$.

::mc TH
Chọn ngẫu nhiên một số có hai chữ số. Xác suất để số đó chia hết cho $3$ hoặc cho $5$ là
A. $\dfrac12$
B. $\dfrac8{15}$
C. $\dfrac7{15}$
D. $\dfrac25$
::key C
Có $90$ số có hai chữ số: $30$ số chia hết cho $3$, $18$ số chia hết cho $5$ và $6$ số chia hết cho $15$. Vậy có $30+18-6=42$ số thỏa mãn, và $\dfrac{42}{90}=\dfrac7{15}$.

::mc VD
Có bao nhiêu cặp số nguyên dương $(x;y)$ thỏa mãn $4x+7y=100$?
A. $2$
B. $4$
C. $3$
D. $5$
::key C
Theo môđun $4$: $7y\equiv0$, nên $4$ chia hết $y$. Khi đó $y=4, 8, 12$ cho $x=18, 11, 4$, còn $y=16$ thì quá lớn.

::mc VD
Các số dương $x$, $y$ thỏa mãn $2x+3y=12$. Giá trị lớn nhất của $xy$ là
A. $6$
B. $12$
C. $9$
D. $4$
::key A
Theo Cô-si, $2x\cdot3y\le\left(\dfrac{2x+3y}{2}\right)^2=36$, nên $6xy\le36$ và $xy\le6$. Dấu bằng xảy ra khi $2x=3y=6$, tức là $x=3$, $y=2$.

::mc VD
Hai số $x$, $y$ thỏa mãn $x+y=5$ và $xy=3$. Giá trị của $x^3+y^3$ là
A. $125$
B. $98$
C. $70$
D. $80$
::key D
$x^3+y^3=(x+y)^3-3xy(x+y)=125-3\cdot3\cdot5=125-45=80$.

::mc VD
Hai đường tròn có bán kính $3$ và $5$, hai tâm cách nhau $10$. Một đường thẳng tiếp xúc với cả hai đường tròn, và hai đường tròn nằm cùng một phía của nó. Khoảng cách giữa hai tiếp điểm là
A. $6$
B. $4\sqrt6$
C. $8$
D. $2\sqrt{21}$
::key B
Vẽ các bán kính tới tiếp điểm; cả hai đều vuông góc với tiếp tuyến. Qua tâm đường tròn nhỏ, kẻ đường song song với tiếp tuyến. Ta được tam giác vuông có cạnh huyền $10$ và một cạnh góc vuông $5-3=2$. Cạnh góc vuông còn lại bằng $\sqrt{100-4}=\sqrt{96}=4\sqrt6$. ($6$ là đáp số khi tiếp tuyến đi giữa hai đường tròn.)

::mc VD
Phương trình $a+b+c=10$ có bao nhiêu nghiệm nguyên dương?
A. $45$
B. $66$
C. $28$
D. $36$
::key D
Viết $10$ thành mười số $1$ xếp hàng. Giữa chúng có $9$ khe; chọn $2$ khe để đặt vách ngăn sẽ chia thành ba phần dương. Vậy có $\dbinom92=36$ nghiệm.

::mc VDC
Số nào sau đây **không** viết được thành tổng của ba số chính phương?
A. $2026$
B. $2027$
C. $2028$
D. $2031$
::key D
Số chính phương $\equiv0$, $1$ hoặc $4\pmod8$, và tổng của ba số như vậy không bao giờ $\equiv7\pmod8$. Vì $2031=8\cdot253+7$ nên không viết được như vậy. Các số còn lại thì được, ví dụ $2026=45^2+1^2+0^2$.

::mc VDC
Các số dương $x$, $y$ thỏa mãn $x+y=1$. Giá trị nhỏ nhất của $\left(x+\dfrac1x\right)^2+\left(y+\dfrac1y\right)^2$ là
A. $8$
B. $\dfrac{25}{2}$
C. $9$
D. $\dfrac{25}{4}$
::key B
Theo Bunhiacốpxki, $A^2+B^2\ge\dfrac{(A+B)^2}{2}$. Ở đây $A+B=1+\dfrac1x+\dfrac1y\ge1+\dfrac{(1+1)^2}{x+y}=5$. Vậy biểu thức không nhỏ hơn $\dfrac{25}{2}$, dấu bằng tại $x=y=\dfrac12$.

::mc VDC
Giá trị của $\dfrac1{1\cdot3}+\dfrac1{3\cdot5}+\dfrac1{5\cdot7}+\cdots+\dfrac1{99\cdot101}$ là
A. $\dfrac{50}{101}$
B. $\dfrac{49}{99}$
C. $\dfrac{100}{101}$
D. $\dfrac12$
::key A
Mỗi số hạng tách được: $\dfrac1{k(k+2)}=\dfrac12\left(\dfrac1k-\dfrac1{k+2}\right)$. Các số hạng triệt tiêu dần, còn $\dfrac12\left(1-\dfrac1{101}\right)=\dfrac12\cdot\dfrac{100}{101}=\dfrac{50}{101}$.

::mc VDC
Một tam giác có ba cạnh $7$, $8$, $9$. Bán kính đường tròn nội tiếp tam giác là
A. $2$
B. $2\sqrt5$
C. $\sqrt5$
D. $3$
::key C
Nửa chu vi là $s=12$. Theo công thức Hê-rông, diện tích bằng $\sqrt{12\cdot5\cdot4\cdot3}=\sqrt{720}=12\sqrt5$. Vì diện tích $=rs$ nên bán kính $r=\dfrac{12\sqrt5}{12}=\sqrt5$.

::mc VDC
Gieo lần lượt ba con xúc xắc cân đối. Xác suất để ba số chấm theo thứ tự tăng ngặt là
A. $\dfrac5{18}$
B. $\dfrac16$
C. $\dfrac{10}{27}$
D. $\dfrac5{54}$
::key D
Có $6^3=216$ kết quả. Mỗi cách chọn $3$ số khác nhau cho đúng một thứ tự tăng, nên có $\dbinom63=20$ kết quả thuận lợi, và $\dfrac{20}{216}=\dfrac5{54}$.
:::

## Sau khi làm đề

Dùng bảng sau để biết nên ôn bài nào cho mỗi câu bạn làm sai.

| Câu | Nên ôn |
|---|---|
| 1 | [Đồng dư và phương trình nghiệm nguyên](lesson:oly-congruences) |
| 2 | [Bất đẳng thức: bình phương, Cô-si và Bunhiacốpxki](lesson:oly-inequalities) |
| 3 | [Đại số: hằng đẳng thức, phương trình và dãy số](lesson:oly-algebra) |
| 4 | [Hình học: góc, diện tích và tam giác vuông](lesson:oly-geometry) |
| 5 | [Đếm và xác suất](lesson:oly-counting) |
| 6 | [Đồng dư và phương trình nghiệm nguyên](lesson:oly-congruences) |
| 7 | [Bất đẳng thức: bình phương, Cô-si và Bunhiacốpxki](lesson:oly-inequalities) |
| 8 | [Đại số: hằng đẳng thức, phương trình và dãy số](lesson:oly-algebra) |
| 9 | [Hình học: góc, diện tích và tam giác vuông](lesson:oly-geometry) |
| 10 | [Đếm và xác suất](lesson:oly-counting) |
| 11 | [Đồng dư và phương trình nghiệm nguyên](lesson:oly-congruences) |
| 12 | [Bất đẳng thức: bình phương, Cô-si và Bunhiacốpxki](lesson:oly-inequalities) |
| 13 | [Đại số: hằng đẳng thức, phương trình và dãy số](lesson:oly-algebra) |
| 14 | [Hình học: góc, diện tích và tam giác vuông](lesson:oly-geometry) |
| 15 | [Đếm và xác suất](lesson:oly-counting) |
| 16 | [Đồng dư và phương trình nghiệm nguyên](lesson:oly-congruences) |
| 17 | [Bất đẳng thức: bình phương, Cô-si và Bunhiacốpxki](lesson:oly-inequalities) |
| 18 | [Đại số: hằng đẳng thức, phương trình và dãy số](lesson:oly-algebra) |
| 19 | [Hình học: góc, diện tích và tam giác vuông](lesson:oly-geometry) |
| 20 | [Đếm và xác suất](lesson:oly-counting) |
| 21 | [Đồng dư và phương trình nghiệm nguyên](lesson:oly-congruences) |
| 22 | [Bất đẳng thức: bình phương, Cô-si và Bunhiacốpxki](lesson:oly-inequalities) |
| 23 | [Đại số: hằng đẳng thức, phương trình và dãy số](lesson:oly-algebra) |
| 24 | [Hình học: góc, diện tích và tam giác vuông](lesson:oly-geometry) |
| 25 | [Đếm và xác suất](lesson:oly-counting) |

Đạt từ $15$ điểm trở lên ở đề này đã là kết quả rất tốt. Các câu 21 đến 25 gần với những câu khó nhất của đề thật, nên chỉ cần làm đúng hai câu trong số đó là bạn đã đi được một chặng dài. Hãy ghi mọi mẹo học được hôm nay vào sổ, và làm lại đề này sau vài tuần.
