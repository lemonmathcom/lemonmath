---
title: Ôn tập các phép tính với số tự nhiên
description: Em ôn cộng, trừ, nhân, chia số tự nhiên, thứ tự thực hiện phép tính, cách tính nhanh bằng tính chất và bài toán có lời văn nhiều bước.
minutes: 15
---

:::goals
- Cộng, trừ, nhân, chia số tự nhiên nhiều chữ số và thử lại kết quả.
- Làm đúng thứ tự các phép tính, kể cả khi có dấu ngoặc.
- Dùng tính chất giao hoán, kết hợp, phân phối để tính nhanh.
- Giải bài toán nhiều bước và viết gọn thành một biểu thức.
:::

Lớp 5A quyên góp sách cho thư viện. Tuần đầu, các bạn góp được $235$ quyển, tuần sau góp thêm $179$ quyển. Thủ thư xếp đều số sách này vào $9$ thùng. Mỗi thùng có bao nhiêu quyển sách?

Muốn biết mỗi thùng có bao nhiêu quyển, trước hết em cần biết cả hai tuần lớp góp được bao nhiêu quyển. Em sẽ cộng trước hay chia trước? Ta cùng ôn lại bốn phép tính và thử viết hai bước giải vào cùng một biểu thức nhé.

## Cùng khám phá

Em thử viết từng bước vào vở rồi đối chiếu với cách làm dưới đây.

- Số sách của cả hai tuần: $235+179=414$ (quyển).
- Số sách mỗi thùng: $414:9=46$ (quyển).

Khi viết gộp hai bước, làm thế nào để người đọc biết phải cộng trước? Em đặt phép cộng trong **dấu ngoặc**.
$$(235+179):9=414:9=46.$$

Thử bỏ ngoặc xem sao. Biểu thức $235+179:9$ sẽ tính $179:9$ trước, nên kết quả sai. Chỗ này nhiều bạn hay nhầm: cùng những con số ấy, đổi thứ tự tính là đổi cả đáp số. Vì thế ta cần một quy tắc chung về thứ tự các phép tính.

:::theorem Thứ tự thực hiện phép tính
1. Chỉ có cộng và trừ (hoặc chỉ có nhân và chia): làm từ trái sang phải.
2. Có cả bốn phép tính, không có ngoặc: **nhân, chia trước; cộng, trừ sau**.
3. Có ngoặc: làm **trong ngoặc trước**.
:::

Còn khi nào ta được nhóm các số lại để tính cho nhanh? Hình dưới cho thấy tính chất phân phối với $6\times(40+3)$.

:::diagram Tính chất phân phối: 6 × (40 + 3)
alt: Hình chữ nhật cao 6 chia thành hai phần: phần rộng 40 có diện tích 6 × 40 và phần rộng 3 có diện tích 6 × 3
point P 0,0 ""
point Q 4,0 ""
point R 5.6,0 ""
point S 0,2 ""
point T 4,2 ""
point U 5.6,2 ""
polygon P Q T S
polygon Q R U T
label 2,1 "6 × 40"
label 4.8,1 "6 × 3"
label 2,-0.5 "40"
label 4.8,-0.5 "3"
label -0.5,1 "6"
:::

Em có thể tính cả hình một lần, hoặc tính từng phần rồi cộng lại. Cả hình có diện tích $6\times(40+3)=6\times43=258$, cũng bằng $6\times40+6\times3=240+18=258$. Hai cách cho cùng một kết quả, và đó là lí do tính chất phân phối đúng.

:::theorem Ba tính chất của phép tính
- Giao hoán: $a+b=b+a$ và $a\times b=b\times a$.
- Kết hợp: $(a+b)+c=a+(b+c)$ và $(a\times b)\times c=a\times(b\times c)$.
- Phân phối: $a\times(b+c)=a\times b+a\times c$.
:::

## Ví dụ

Ta bắt đầu với phép cộng và phép trừ, hai phép dễ sai nhất ở chỗ nhớ và mượn.

:::example Cộng và trừ nhiều chữ số
Tính a) $4\,586+3\,729$; b) $7\,002-3\,458$.

**Lời giải.** Em đặt tính thẳng hàng, làm từ hàng đơn vị; cộng thì nhớ, trừ thì mượn:
$$\begin{array}{r}4\,586\\+\ 3\,729\\\hline 8\,315\end{array}\qquad\qquad\begin{array}{r}7\,002\\-\ 3\,458\\\hline 3\,544\end{array}$$
Ở câu b, hàng chục và hàng trăm đều là $0$ nên em mượn từ hàng nghìn.

Vậy $4\,586+3\,729=8\,315$ và $7\,002-3\,458=3\,544$.

**Thử lại.** $3\,544+3\,458=7\,002$. Đúng.
:::

Phép nhân và phép chia cũng làm từng bước nhỏ: nhân từng hàng rồi cộng các tích riêng lại, còn chia thì đi từ trái sang phải.

:::example Nhân và chia
Tính a) $537\times48$; b) $2\,184:7$.

**Lời giải.** Câu a: em nhân $537$ với $8$ rồi với $40$, sau đó cộng hai tích riêng:
$$537\times48=537\times8+537\times40=4\,296+21\,480=25\,776.$$
Câu b: em chia từ trái sang phải: $21:7=3$; hạ $8$, $8:7=1$ dư $1$; hạ $4$ được $14$, $14:7=2$. Vậy $2\,184:7=312$.

**Thử lại.** $312\times7=2\,184$. Đúng.
:::

Khi biểu thức có nhiều phép tính, em dừng lại một chút và tự hỏi: phép nào phải làm trước?

:::example Tính giá trị biểu thức
Tính a) $84-12\times5+36:4$; b) $120:(18-6)\times4$.

**Lời giải.** Câu a không có ngoặc, nên nhân và chia làm trước:
$$\begin{aligned}84-12\times5+36:4&=84-60+9\\&=24+9\\&=33.\end{aligned}$$
Câu b làm trong ngoặc trước, rồi chia và nhân từ trái sang phải:
$$\begin{aligned}120:(18-6)\times4&=120:12\times4\\&=10\times4\\&=40.\end{aligned}$$
Vậy hai biểu thức có giá trị $33$ và $40$.
:::

Có những phép tính mà các số "đẹp" cho ta cơ hội làm gọn. Em nhìn xem có thể ghép số nào thành số tròn, rồi dùng tính chất để tính nhanh.

:::example Tính nhanh
Tính a) $25\times37\times4$; b) $6\times43+6\times57$.

**Lời giải.** Câu a: đổi chỗ $37$ và $4$, rồi nhóm $25\times4=100$:
$$25\times37\times4=(25\times4)\times37=100\times37=3\,700.$$
Câu b: hai tích có chung thừa số $6$, nên em đặt $6$ ra ngoài:
$$6\times43+6\times57=6\times(43+57)=6\times100=600.$$
Vậy kết quả là $3\,700$ và $600$.
:::

:::example Chuẩn bị liên hoan lớp
Lớp 5A có $36$ bạn. Buổi liên hoan, mỗi bạn được $2$ chiếc bánh và $1$ cốc nước cam. Mỗi hộp bánh có $8$ chiếc, giá $45\,000$ đồng. Mỗi chai nước cam rót được $6$ cốc, giá $18\,000$ đồng. Hỏi lớp cần mua bao nhiêu hộp bánh, bao nhiêu chai nước và hết tất cả bao nhiêu tiền?

**Lời giải.** Số bánh cần có là $2\times36=72$ (chiếc). Số hộp bánh cần mua là:
$$72:8=9\ (\text{hộp}).$$

Số chai nước cần mua là:
$$36:6=6\ (\text{chai}).$$

Số tiền phải trả là:
$$45\,000\times9+18\,000\times6=405\,000+108\,000=513\,000\ (\text{đồng}).$$

Vậy lớp cần mua $9$ hộp bánh, $6$ chai nước cam, hết tất cả $513\,000$ đồng.
:::

:::warning Những lỗi em hay gặp
- **Làm từ trái sang phải khi có nhân.** **Dòng sai** $18+6\times4=24\times4=96$. **Vì sao?** Phép nhân phải làm trước phép cộng. **Sửa lại** $18+6\times4=18+24=42$.
- **Quên mượn khi có chữ số $0$.** **Dòng sai** $7\,002-3\,458=4\,456$. **Vì sao?** ở từng hàng em lấy số lớn trừ số bé, thay vì mượn từ hàng bên cạnh. **Sửa lại** $7\,002-3\,458=3\,544$.
- **Quên chữ số $0$ ở thương.** **Dòng sai** $1\,260:6=21$. **Vì sao?** $6\times21=126$, không bằng $1\,260$. **Sửa lại** $1\,260:6=210$.
:::

## Thuật ngữ

:::terms
- thừa số | factor
- số bị chia | dividend
- số chia | divisor
- thương | quotient
- số dư | remainder
- biểu thức | expression
- thứ tự thực hiện phép tính | order of operations
- tính chất giao hoán | commutative law
- tính chất kết hợp | associative law
- tính chất phân phối | distributive law
:::

## Tóm tắt

- Khi cộng hoặc trừ theo cột, em đặt các chữ số cùng hàng thẳng cột và tính từ hàng đơn vị. Dùng phép tính ngược để kiểm tra.
- Em tính trong ngoặc trước. Tiếp theo, em nhân và chia từ trái sang phải, rồi cộng và trừ từ trái sang phải.
- Em có thể dùng tính chất giao hoán, kết hợp và phân phối để tính nhanh. Chẳng hạn, $25\times37\times4=(25\times4)\times37$.
- Với bài toán nhiều bước, em nhớ ghi đơn vị ở mỗi bước. Nếu chia nhóm mà vẫn còn người chưa có chỗ, em cần thêm một nhóm nữa.
Câu hỏi đầu bài là mỗi thùng có bao nhiêu quyển sách: ta cộng số sách của hai tuần, rồi chia đều vào các thùng, hoặc viết gọn bằng dấu ngoặc. Em nhớ rằng có ngoặc thì làm trong ngoặc trước, rồi luyện thêm vài bài cho quen tay.

Các phép tính với số tự nhiên là nền móng cho mọi bài toán sau này. Em làm chắc tay từng bước là sẽ ngày càng nhanh.

## Luyện tập

**Gợi ý cho bài đầu.** Ở phép tính đầu, em bắt đầu từ hàng nào?

:::exercise
Đặt tính rồi tính: a) $5\,274+3\,968$; b) $6\,005-2\,847$.

::hint
**Kiến thức:** đặt tính thẳng hàng; cộng thì nhớ, trừ thì mượn.

**Gợi ý các bước:**
1. Em đã đặt các chữ số cùng hàng thẳng cột chưa? Hãy bắt đầu tính từ hàng đơn vị.
2. Thử lại bằng phép tính ngược.

::solution
Bài giải

a) Đặt tính rồi cộng từ phải sang trái:
$$\begin{array}{r} 5\,274 \\ +\ 3\,968 \\ \hline 9\,242 \end{array}$$

Hàng đơn vị: $4+8=12$, viết $2$ nhớ $1$. Hàng chục: $7+6+1=14$, viết $4$ nhớ $1$. Hàng trăm: $2+9+1=12$, viết $2$ nhớ $1$. Hàng nghìn: $5+3+1=9$, viết $9$.

Vậy $5\,274+3\,968=9\,242$.

b) Đặt tính rồi trừ từ phải sang trái:
$$\begin{array}{r} 6\,005 \\ -\ 2\,847 \\ \hline 3\,158 \end{array}$$

Hàng đơn vị: $5$ không trừ được $7$, lấy $15-7=8$, viết $8$ nhớ $1$. Hàng chục: $4+1=5$; $0$ không trừ được $5$, lấy $10-5=5$, viết $5$ nhớ $1$. Hàng trăm: $8+1=9$; $0$ không trừ được $9$, lấy $10-9=1$, viết $1$ nhớ $1$. Hàng nghìn: $2+1=3$; $6-3=3$, viết $3$.

Thử lại: $3\,158+2\,847=6\,005$, đúng với số bị trừ.

Vậy $6\,005-2\,847=3\,158$.

**Đáp số.** a) $9\,242$; b) $3\,158$.
:::

:::exercise
Tính: a) $406\times25$; b) $3\,150:15$.

::hint
**Kiến thức:** $25=20+5$; hàng nào không chia được thì viết $0$ ở thương.

**Gợi ý các bước:**
1. Câu a: tính $406\times20$ và $406\times5$, rồi cộng.
2. Câu b: chia lần lượt từng hàng, chú ý chữ số $0$.

::solution
Bài giải

a) Nhân $406$ lần lượt với chữ số hàng đơn vị và chữ số hàng chục của $25$.

Ta có $406\times5=2\,030$ và $406\times20=8\,120$. Cộng hai tích riêng:
$$406\times25=8\,120+2\,030=10\,150.$$

Vậy $406\times25=10\,150$.

b) Chia từng bước từ trái sang phải. Lấy $31$ chia $15$ được $2$, dư $1$. Hạ $5$ được $15$; $15$ chia $15$ được $1$, dư $0$. Hạ $0$ được $0$; $0$ chia $15$ được $0$. Thương là $210$.

Thử lại: $15\times210=3\,150$, đúng với số bị chia.

Vậy $3\,150:15=210$.

**Đáp số.** a) $10\,150$; b) $210$.
:::

:::exercise
Tính giá trị biểu thức: a) $56+24:6\times5$; b) $90-(18+12)\times2$.

::hint
**Kiến thức:** nhân, chia làm trước cộng, trừ; trong ngoặc làm trước.

**Gợi ý các bước:**
1. Câu a: làm $24:6\times5$ từ trái sang phải trước.
2. Câu b: tính trong ngoặc trước.

::solution
Bài giải

a) Biểu thức chỉ có phép cộng, chia, nhân nên ta thực hiện chia và nhân từ trái sang phải trước, cộng sau:
$$\begin{aligned} 56+24:6\times5 &= 56+4\times5 \\ &= 56+20 \\ &= 76. \end{aligned}$$

Ở đây $24:6=4$, rồi $4\times5=20$.

b) Biểu thức có dấu ngoặc nên ta tính trong ngoặc trước, rồi đến nhân, cuối cùng là trừ:
$$\begin{aligned} 90-(18+12)\times2 &= 90-30\times2 \\ &= 90-60 \\ &= 30. \end{aligned}$$

Vậy giá trị của hai biểu thức là $76$ và $30$.

**Đáp số.** a) $76$; b) $30$.
:::

:::exercise
Tính nhanh: a) $4\times18\times25$; b) $75\times34+75\times66$.

::hint
**Kiến thức:** nhóm $4\times25=100$; đặt thừa số chung ra ngoài.

**Gợi ý các bước:**
1. Ở câu a, vì sao em nên xếp $4$ và $25$ cạnh nhau?
2. Câu b: viết $75\times(34+66)$.

::solution
Bài giải

a) Áp dụng tính chất giao hoán và kết hợp của phép nhân, ta nhóm $4$ với $25$ vì $4\times25=100$:
$$\begin{aligned} 4\times18\times25 &= (4\times25)\times18 \\ &= 100\times18 \\ &= 1\,800. \end{aligned}$$

Vậy $4\times18\times25=1\,800$.

b) Hai tích có chung thừa số $75$. Áp dụng tính chất một số nhân với một tổng, ta có
$$\begin{aligned} 75\times34+75\times66 &= 75\times(34+66) \\ &= 75\times100 \\ &= 7\,500. \end{aligned}$$

Vậy $75\times34+75\times66=7\,500$.

**Đáp số.** a) $1\,800$; b) $7\,500$.
:::

:::exercise
Mẹ mua $3$ hộp sữa, mỗi hộp $38\,000$ đồng, và $2$ túi bánh, mỗi túi $25\,000$ đồng. Mẹ đưa cô bán hàng $200\,000$ đồng. Hỏi cô trả lại mẹ bao nhiêu tiền?

::hint
**Kiến thức:** tiền trả lại bằng tiền đưa trừ tiền phải trả.

**Gợi ý các bước:**
1. Mẹ mua hết bao nhiêu tiền sữa và bao nhiêu tiền bánh?
2. Lấy $200\,000$ trừ tổng hai số tiền.

::solution
Bài giải

Số tiền mẹ mua $3$ hộp sữa là:
$$3\times38\,000=114\,000\ \text{(đồng)}$$

Số tiền mẹ mua $2$ túi bánh là:
$$2\times25\,000=50\,000\ \text{(đồng)}$$

Tổng số tiền mẹ phải trả là:
$$114\,000+50\,000=164\,000\ \text{(đồng)}$$

Số tiền cô bán hàng trả lại mẹ là:
$$200\,000-164\,000=36\,000\ \text{(đồng)}$$

Vậy cô bán hàng trả lại mẹ $36\,000$ đồng.

**Đáp số.** $36\,000$ đồng.
:::

:::exercise
Có $250$ học sinh đi tham quan. Mỗi xe chở nhiều nhất $45$ học sinh. Cần ít nhất bao nhiêu xe?

::hint
**Kiến thức:** nếu phép chia còn dư thì cần thêm một xe.

**Gợi ý các bước:**
1. Khi tính $250:45$, thương và số dư cho em biết điều gì về số xe và số học sinh chưa có chỗ?
2. Số dư khác $0$ nghĩa là còn học sinh chưa có xe.

::solution
Bài giải

Để biết cần bao nhiêu xe, ta chia số học sinh cho số học sinh mỗi xe chở được:
$$250:45=5\ \text{(dư }25\text{)}$$

Vì $45\times5=225$ nên $5$ xe chở được $225$ học sinh, còn lại $250-225=25$ học sinh chưa có xe.

Vì $25$ học sinh này vẫn phải đi xe nên cần thêm $1$ xe nữa:
$$5+1=6\ \text{(xe)}$$

Vậy cần ít nhất $6$ xe.

**Đáp số.** $6$ xe.
:::

:::exercise
Em hãy nhớ lại bài trước. Dùng bốn chữ số $3,\ 0,\ 8,\ 5$, mỗi chữ số đúng một lần, lập số lớn nhất và số bé nhất có bốn chữ số. Tính hiệu hai số đó.

::hint
**Kiến thức:** số lớn nhất: xếp các chữ số từ lớn đến bé. Số bé nhất: chữ số đầu phải khác $0$.

**Gợi ý các bước:**
1. Khi lập số bé nhất, em cần tránh đặt chữ số nào ở hàng nghìn?
2. Lấy số lớn trừ số bé.

::solution
Bài giải

Để lập số lớn nhất, ta xếp các chữ số từ lớn đến bé: $8,\ 5,\ 3,\ 0$. Số lớn nhất là $8\,530$.

Để lập số bé nhất, chữ số hàng nghìn phải khác $0$ và bé nhất có thể, đó là $3$. Các chữ số còn lại $0,\ 5,\ 8$ xếp từ bé đến lớn. Số bé nhất là $3\,058$ (không viết $0\,358$ vì số có bốn chữ số không bắt đầu bằng chữ số $0$).

Hiệu của hai số là:
$$8\,530-3\,058=5\,472$$

Vậy hiệu của số lớn nhất và số bé nhất là $5\,472$.

**Đáp số.** $5\,472$.
:::

:::exercise Thử thách
Tìm số tự nhiên $x$ biết $5\times(x+12)-30=120$.

::hint
**Kiến thức:** tìm thành phần chưa biết bằng phép tính ngược.

**Gợi ý các bước:**
1. Muốn tìm $5\times(x+12)$, em phải tìm số bị trừ bằng cách nào?
2. Tìm $x+12$, rồi tìm $x$.

::solution
Bài giải

Ta có $5\times(x+12)-30=120$.

Số bị trừ bằng hiệu cộng số trừ, nên
$$5\times(x+12)=120+30=150.$$

Một thừa số bằng tích chia cho thừa số kia, nên
$$x+12=150:5=30.$$

Số hạng chưa biết bằng tổng trừ số hạng đã biết, nên
$$x=30-12=18.$$

Thử lại: $5\times(18+12)-30=5\times30-30=150-30=120$, đúng.

Vậy $x=18$.

**Đáp số.** $18$.
:::

## Kiểm tra mini

:::quiz
::mc TH
Giá trị của biểu thức $18+6\times4$ là
A. $96$.
B. $24$.
C. $28$.
D. $42$.
::key D
Nhân trước: $18+24=42$. Phương án A là lỗi cộng trước: $(18+6)\times4=96$.

::mc TH
Kết quả của $7\,000-2\,345$ là
A. $4\,655$.
B. $5\,765$.
C. $5\,345$.
D. $9\,345$.
::key A
$4\,655+2\,345=7\,000$. Phương án C là lấy số lớn trừ số bé ở từng hàng; phương án D là cộng thay vì trừ.

::mc TH
Giá trị của $12\times35+12\times65$ là
A. $485$.
B. $1\,200$.
C. $100$.
D. $112$.
::key B
$12\times(35+65)=12\times100=1\,200$. Phương án A chỉ nhân $12$ với $35$; phương án C quên nhân với $12$.

::mc VD
Mỗi hộp có $12$ cái bút. Cô mua $9$ hộp rồi tặng đi $25$ cái. Cô còn lại bao nhiêu cái bút?
A. $123$.
B. $133$.
C. $83$.
D. $183$.
::key C
$9\times12=108$, rồi $108-25=83$. Phương án B là lấy $108+25$, nhầm sang phép cộng.

::tf NB TH TH TH
Em xét biểu thức $A=60-12\times3+24:4$.
a) Phép nhân $12\times3$ và phép chia $24:4$ được làm trước phép trừ và phép cộng.
b) $A=48\times3+6$.
c) $A=30$.
d) $A$ lớn hơn $35$.
::key Đ S Đ S
a) Đúng: không có ngoặc thì nhân, chia làm trước. b) Sai: $48\times3+6=150$, vì đã trừ $60-12$ trước. c) Đúng: $60-36+6=30$. d) Sai: $30<35$.

::sa VD
Tính giá trị của biểu thức $(36+14)\times8-250$.
::key 150
$50\times8=400$, rồi $400-250=150$.

::sa VD
Kho có $12$ thùng gạo, mỗi thùng $45$ kg. Người ta bán $8$ thùng. Trong kho còn lại bao nhiêu ki-lô-gam gạo?
::key 180
Còn $12-8=4$ thùng, nên có $4\times45=180$ (kg).
:::
