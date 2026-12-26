---
title: Chia số có bốn chữ số cho số có một chữ số
description: Em học chia lần lượt từ trái sang phải số có bốn chữ số cho số có một chữ số, chia hết và chia có dư, rồi thử lại bằng phép nhân.
minutes: 20
---

:::goals
- Chia số có bốn chữ số cho số có một chữ số, ví dụ $1\,248:4$.
- Chia đúng khi gặp chữ số $0$ ở thương, ví dụ $6\,084:6$.
- Thực hiện phép chia có dư và nhận biết số dư luôn bé hơn số chia.
- Thử lại phép chia bằng phép nhân và giải bài toán có lời văn bằng phép chia.
:::

Giả sử một trường tiểu học mua $1\,248$ quyển vở để chia đều cho $4$ lớp. Em sẽ tính thế nào để biết mỗi lớp được bao nhiêu quyển?

Em nhìn chữ số hàng nghìn của $1\,248$ nhé. Nếu chưa đủ để chia cho mỗi lớp một nghìn quyển, em đổi nghìn ra trăm rồi gộp với số trăm đã có. Ta tiếp tục chia đến hàng đơn vị.

## Cùng khám phá

Em thử tách $1\,248$ thành $12$ trăm, $4$ chục và $8$ đơn vị. Mỗi phần này chia đều cho $4$ lớp được bao nhiêu?

- $12$ trăm : $4=3$ trăm.
- $4$ chục : $4=1$ chục.
- $8$ đơn vị : $4=2$ đơn vị.

Gộp lại: $3$ trăm $+$ $1$ chục $+$ $2$ đơn vị $=312$. Vậy $1\,248:4=312$.

![Chia 1 248 thành 4 phần bằng nhau. Mỗi phần có 3 trăm, 1 chục và 2 đơn vị, tức là 312.](/assets/img/lesson-figures/share-1248-by-four.svg)

Vì sao lại lấy $12$ trăm? Vì ở hàng nghìn chỉ có $1$ nghìn, mà $1$ không chia được cho $4$. Ta đổi $1$ nghìn thành $10$ trăm, cộng với $2$ trăm sẵn có, được $12$ trăm. Em viết gọn như sau:

- $12:4=3$, viết $3$. Ta có $3\times4=12$ và $12-12=0$.
- Hạ $4$, ta có $4:4=1$, viết $1$. Ta có $1\times4=4$ và $4-4=0$.
- Hạ $8$, ta có $8:4=2$, viết $2$.

Mỗi lớp nhận được $312$ quyển vở. Em nhân để thử lại nhé. Ta có $312\times4=1\,248$, đúng bằng số vở ban đầu.

## Chia số có bốn chữ số cho số có một chữ số

:::theorem Cách chia số có bốn chữ số cho số có một chữ số
Muốn chia số có bốn chữ số cho số có một chữ số, ta chia từ trái sang phải, mỗi lần chia một hàng:
1. Lấy chữ số đầu tiên chia cho số chia. Nếu chữ số đó bé hơn số chia thì lấy hai chữ số đầu.
2. Viết thương, nhân thương với số chia rồi trừ để tìm số dư.
3. Hạ chữ số tiếp theo xuống bên cạnh số dư, rồi chia tiếp.
4. Lặp lại cho đến hàng đơn vị. Số dư cuối cùng luôn bé hơn số chia.
:::

Nếu số dư cuối cùng bằng $0$ thì ta có phép chia hết. Nếu số dư khác $0$ thì ta có phép chia có dư, và ta viết "dư" sau thương. Khi thử lại, ta nhân thương với số chia rồi cộng số dư: kết quả phải bằng số bị chia.

Ta bắt đầu với phép chia mà chữ số nào cũng chia hết.

:::example Tính $4\,862:2$
**Lời giải.** Mỗi chữ số của số bị chia đều chia hết cho $2$:

$4:2=2$; $8:2=4$; $6:2=3$; $2:2=1$.

Vậy $4\,862:2=2\,431$.
:::

Bây giờ chữ số đầu bé hơn số chia, nên ta lấy hai chữ số đầu.

:::example Tính $3\,645:5$
**Lời giải.** Vì $3<5$ nên ta lấy $36$ để chia cho $5$:

$36:5=7$ (dư $1$), vì $7\times5=35$. Hạ $4$ được $14$; $14:5=2$ (dư $4$), vì $2\times5=10$. Hạ $5$ được $45$; $45:5=9$ (dư $0$).

Vậy $3\,645:5=729$.
:::

Tiếp theo, ta gặp chữ số $0$ ở số bị chia.

:::example Tính $5\,408:4$
**Lời giải.** Ta chia từng bước:

$5:4=1$ (dư $1$). Hạ $4$ được $14$; $14:4=3$ (dư $2$). Hạ $0$ được $20$; $20:4=5$ (dư $0$). Hạ $8$ được $8$; $8:4=2$.

Vậy $5\,408:4=1\,352$.
:::

Có khi chữ số $0$ xuất hiện ở thương. Em hãy cẩn thận để không bỏ sót.

:::example Tính $6\,084:6$
**Lời giải.** Ta chia từng bước:

$6:6=1$ (dư $0$). Hạ $0$ được $0$; $0:6=0$, viết $0$ vào thương. Hạ $8$ được $8$; $8:6=1$ (dư $2$). Hạ $4$ được $24$; $24:6=4$.

Vậy $6\,084:6=1\,014$.

**Kiểm tra.** $1\,014\times6=6\,084$. Đúng.
:::

Bây giờ là phép chia có dư.

:::example Tính $7\,589:8$
**Lời giải.** Vì $7<8$ nên ta lấy $75$ để chia cho $8$:

$75:8=9$ (dư $3$), vì $9\times8=72$. Hạ $8$ được $38$; $38:8=4$ (dư $6$), vì $4\times8=32$. Hạ $9$ được $69$; $69:8=8$ (dư $5$), vì $8\times8=64$.

Vậy $7\,589:8=948$ (dư $5$).

**Kiểm tra.** $948\times8=7\,584$ và $7\,584+5=7\,589$. Đúng, và số dư $5$ bé hơn số chia $8$.
:::

Cuối cùng là một bài toán mà số dư có ý nghĩa. Ta làm theo bốn bước: hiểu đề, tìm cách giải, giải, nhìn lại.

:::example Xếp truyện vào hộp
Một thư viện (số liệu giả định) có $4\,003$ quyển truyện. Người ta xếp vào các hộp, mỗi hộp $9$ quyển. Hỏi cần ít nhất bao nhiêu hộp để xếp hết số truyện?

**Hiểu đề.** Đề cho tổng số truyện và số truyện trong mỗi hộp. Đề hỏi số hộp ít nhất để xếp hết.

**Tìm cách giải.** Chia đều vào các hộp nên ta làm phép chia $4\,003:9$. Số dư cho biết còn thừa bao nhiêu quyển chưa vào hộp nào.

**Giải.**

Bài giải

Ta có $4\,003:9=444$ (dư $7$).

Vậy xếp được $444$ hộp đầy và còn thừa $7$ quyển, số quyển này cần thêm $1$ hộp nữa.

Số hộp ít nhất cần dùng là:
$$444+1=445\ \text{(hộp)}.$$
Đáp số: $445$ hộp.

**Nhìn lại.** Nếu chỉ lấy thương thì ta bỏ sót $7$ quyển truyện. Em thử lại: $444\times9=3\,996$ và $3\,996+7=4\,003$. Đúng. Em hãy nghĩ xem nếu số dư bằng $0$ thì cần bao nhiêu hộp: khi đó chỉ cần $444$ hộp.
:::

**Kết nối.** Phép chia là phép tính ngược của phép nhân: nếu $a:b=c$ thì $c\times b=a$. Em dùng điều này để thử lại phép chia và để tìm thừa số chưa biết.

:::warning Những lỗi em hay gặp
- **Bỏ sót chữ số $0$ ở thương.** **Dòng sai** $6\,084:6=114$. **Vì sao?** Sau khi hạ $0$, $0$ chia $6$ bằng $0$ nhưng em quên viết $0$ vào thương. **Sửa lại** $6\,084:6=1\,014$.
- **Số dư lớn hơn hoặc bằng số chia.** **Dòng sai** $7\,589:8=947$ (dư $13$). **Vì sao?** Số dư $13$ còn chia được cho $8$, nên em phải tăng thương lên. **Sửa lại** $7\,589:8=948$ (dư $5$).
- **Quên đơn vị trong bài toán có lời văn.** Sai: "Đáp số: $445$". Đúng: "Đáp số: $445$ hộp".
:::

## Thuật ngữ

:::terms
- phép chia | division
- số bị chia | dividend
- số chia | divisor
- thương | quotient
- số dư | remainder
- phép chia hết | exact division
- phép chia có dư | division with a remainder
- hạ chữ số | bring down the next digit
- phép nhân | multiplication
- thử lại | check
:::

## Tóm tắt

- Chia số có bốn chữ số cho số có một chữ số: chia **từ trái sang phải**, mỗi lần một hàng. Chữ số đầu bé hơn số chia thì lấy hai chữ số đầu.
- Sau mỗi lượt chia, em viết một chữ số của thương, nhân chữ số đó với số chia rồi trừ để tìm số dư. Tiếp đó, em hạ chữ số kế bên.
- Khi hạ chữ số $0$, nếu lượt chia này cho kết quả là $0$ thì em vẫn phải viết chữ số ấy vào thương.
- Số dư luôn bé hơn số chia. Thử lại: thương $\times$ số chia $+$ số dư $=$ số bị chia.

Chia số lớn chỉ là lặp lại từng bước nhỏ: chia, nhân, trừ rồi hạ. Em làm chậm và cẩn thận là sẽ ra đúng kết quả.

## Luyện tập

**Gợi ý cho bài đầu.** Chỉ nhìn hàng nghìn, em đã chia được cho bốn để mỗi phần có ít nhất một nghìn chưa?

:::exercise
Tính: $3\,628:4$.

::hint
**Kiến thức:** chia từ trái sang phải, mỗi lần một hàng.

**Gợi ý các bước:**
1. Chữ số đầu bé hơn số chia. Em lấy $36$ chia cho $4$ trước nhé.
2. Hạ lần lượt từng chữ số. Khi hạ chữ số hàng chục, em viết gì vào thương?

::solution
Ta chia $3\,628$ cho $4$ lần lượt từ trái sang phải.

Vì $3<4$ nên lấy $36$ chia $4$: $36:4=9$, viết $9$; $9\times4=36$, $36-36=0$, dư $0$.

Hạ $2$ được $2$; $2:4=0$, viết $0$; dư $2$.

Hạ $8$ được $28$; $28:4=7$, viết $7$; $7\times4=28$, dư $0$.

Thử lại: $907\times4=3\,628$. Đúng.

Vậy $3\,628:4=907$.

**Đáp số.** $907$.
:::

:::exercise
Tính: $8\,436:6$.

::hint
**Kiến thức:** chữ số đầu bé hơn số chia thì lấy hai chữ số đầu.

**Gợi ý các bước:**
1. Chữ số đầu đủ lớn để chia. Em lấy $8$ chia cho $6$ trước.
2. Hạ từng chữ số, nhớ viết $0$ vào thương khi cần.

::solution
Ta chia $8\,436$ cho $6$ lần lượt từ trái sang phải.

Lấy $8$ chia $6$: $8:6=1$, viết $1$; $1\times6=6$, $8-6=2$, dư $2$.

Hạ $4$ được $24$; $24:6=4$, viết $4$; $4\times6=24$, dư $0$.

Hạ $3$ được $3$; $3:6=0$, viết $0$; dư $3$.

Hạ $6$ được $36$; $36:6=6$, viết $6$; $6\times6=36$, dư $0$.

Thử lại: $1\,406\times6=8\,436$. Đúng.

Vậy $8\,436:6=1\,406$.

**Đáp số.** $1\,406$.
:::

:::exercise
Tính: $9\,125:5$.

::hint
**Kiến thức:** thử lại bằng phép nhân.

**Gợi ý các bước:**
1. Bắt đầu với $9$ chia cho $5$. Em còn dư bao nhiêu nghìn?
2. Hạ từng chữ số và chia tiếp. Đến cuối, em thử lại bằng phép nhân.

::solution
Ta chia $9\,125$ cho $5$ lần lượt từ trái sang phải.

Lấy $9$ chia $5$: $9:5=1$, viết $1$; $1\times5=5$, $9-5=4$, dư $4$.

Hạ $1$ được $41$; $41:5=8$, viết $8$; $8\times5=40$, $41-40=1$, dư $1$.

Hạ $2$ được $12$; $12:5=2$, viết $2$; $2\times5=10$, $12-10=2$, dư $2$.

Hạ $5$ được $25$; $25:5=5$, viết $5$; $5\times5=25$, dư $0$.

Thử lại: $1\,825\times5=9\,125$. Đúng.

Vậy $9\,125:5=1\,825$.

**Đáp số.** $1\,825$.
:::

:::exercise
Tính: $5\,237:7$.

::hint
**Kiến thức:** số dư luôn bé hơn số chia.

**Gợi ý các bước:**
1. Em cần lấy hai chữ số đầu để tính $52$ chia cho $7$.
2. Sau lượt chia cuối, em kiểm tra xem số dư có bé hơn số chia không.

::solution
Ta chia $5\,237$ cho $7$ lần lượt từ trái sang phải.

Vì $5<7$ nên lấy $52$ chia $7$: $52:7=7$, viết $7$; $7\times7=49$, $52-49=3$, dư $3$.

Hạ $3$ được $33$; $33:7=4$, viết $4$; $4\times7=28$, $33-28=5$, dư $5$.

Hạ $7$ được $57$; $57:7=8$, viết $8$; $8\times7=56$, $57-56=1$, dư $1$.

Thử lại: $748\times7=5\,236$ và $5\,236+1=5\,237$. Đúng.

Vậy $5\,237:7=748$ (dư $1$).

**Đáp số.** $748$ (dư $1$).
:::

:::exercise
Tìm $x$: $x\times6=4\,614$.

::hint
**Kiến thức:** thừa số chưa biết bằng tích chia cho thừa số đã biết.

**Gợi ý các bước:**
1. Để tìm thừa số chưa biết, em viết $x=4\,614:6$.
2. Chia rồi thử lại.

::solution
Trong phép nhân, thừa số chưa biết bằng tích chia cho thừa số đã biết. Từ $x\times6=4\,614$ ta có
$$x=4\,614:6.$$

Ta chia $4\,614$ cho $6$: lấy $46$ chia $6$ được $7$, dư $4$ (vì $7\times6=42$); hạ $1$ được $41$, $41:6=6$, dư $5$ (vì $6\times6=36$); hạ $4$ được $54$, $54:6=9$, dư $0$.

Do đó $x=769$.

Thử lại: $769\times6=4\,614$. Đúng.

Vậy $x=769$.

**Đáp số.** $x=769$.
:::

:::exercise
Một nhà máy nước (số liệu giả định) chia đều $3\,648$ lít nước vào $4$ bể. Hỏi mỗi bể có bao nhiêu lít nước?

::hint
**Kiến thức:** "chia đều" nghĩa là dùng phép chia.

**Gợi ý các bước:**
1. Các bể nhận lượng nước bằng nhau. Em biết tổng số lít nước và số bể chưa?
2. Làm thế nào? Lấy $3\,648$ chia cho $4$.
3. Thử lại: nhân kết quả với $4$.

::solution
Bài giải

Chia đều $3\,648$ lít nước vào $4$ bể nên mỗi bể có số lít nước là:
$$3\,648:4=912\ \text{(lít)}.$$

Kiểm tra: $912\times4=3\,648$.

Vậy mỗi bể có $912$ lít nước.

**Đáp số.** $912$ lít nước.
:::

:::exercise
Một cửa hàng bánh (số liệu giả định) có $2\,500$ chiếc bánh. Người ta xếp vào các hộp, mỗi hộp $6$ chiếc. Hỏi cần ít nhất bao nhiêu hộp để xếp hết số bánh?

::hint
**Kiến thức:** số dư cho biết còn thừa bao nhiêu chiếc bánh chưa vào hộp nào.

**Gợi ý các bước:**
1. Em tính $2\,500:6$. Thương cho biết số hộp đầy, còn số dư cho biết điều gì?
2. Bánh chưa xếp vào hộp đầy có cần thêm hộp không?

::solution
Bài giải

Muốn biết xếp được bao nhiêu hộp đầy, ta chia số bánh cho số bánh trong mỗi hộp. Ta có $2\,500:6=416$ (dư $4$), vì $416\times6=2\,496$ và $2\,500-2\,496=4$.

Xếp được $416$ hộp đầy, còn thừa $4$ chiếc bánh. Vì $4$ chiếc bánh này vẫn phải xếp vào hộp nên cần thêm $1$ hộp nữa. Số hộp ít nhất là:
$$416+1=417\ \text{(hộp)}.$$

Vậy cần ít nhất $417$ hộp để xếp hết số bánh.

**Đáp số.** $417$ hộp.
:::

:::exercise
Em hãy nhớ lại bài nhân số có bốn chữ số với số có một chữ số. Biết $1\,507\times3=4\,521$. Không đặt tính, hãy tìm $4\,521:3$ và $4\,521:1\,507$.

::hint
**Kiến thức:** nếu $a\times b=c$ thì $c:b=a$ và $c:a=b$.

**Gợi ý các bước:**
1. Em chỉ ra tích và hai thừa số trong phép nhân đã cho.
2. Lần lượt lấy tích chia cho từng thừa số. Em được hai phép chia nào?

::solution
Ta biết $1\,507\times3=4\,521$. Trong phép nhân, lấy tích chia cho một thừa số thì được thừa số còn lại.

Lấy tích chia cho thừa số $3$ thì được thừa số $1\,507$, nên $4\,521:3=1\,507$.

Lấy tích chia cho thừa số $1\,507$ thì được thừa số $3$, nên $4\,521:1\,507=3$.

Vậy $4\,521:3=1\,507$ và $4\,521:1\,507=3$.

**Đáp số.** $4\,521:3=1\,507$ và $4\,521:1\,507=3$.
:::

:::exercise
Lan tính $4\,208:4=152$. Em hãy dùng phép nhân để thử lại kết quả của Lan. Nếu sai, em hãy sửa lại.

::hint
**Kiến thức:** thương $\times$ số chia phải bằng số bị chia.

**Gợi ý các bước:**
1. Em kiểm tra thương của Lan bằng phép nhân $152\times4$.
2. Nếu tích khác $4\,208$, em chia lại và chú ý lượt chia ở hàng trăm.

::solution
Ta có $152\times4=608$, khác $4\,208$, nên kết quả của Lan sai. Chia lại: $4:4=1$; hạ $2$, $2:4=0$, viết $0$; hạ $0$ được $20$, $20:4=5$; hạ $8$ được $8$, $8:4=2$. Vậy $4\,208:4=1\,052$.

**Thử lại.** $1\,052\times4=4\,208$. Đúng.

**Đáp số.** Lan sai; kết quả đúng là $1\,052$.
:::

:::exercise Thử thách
Một số chia cho $6$ được thương là $724$ và dư $5$. Tìm số đó.

::hint
**Kiến thức:** số bị chia bằng thương nhân số chia, rồi cộng số dư.

**Gợi ý các bước:**
1. Muốn tìm số bị chia, trước hết em nhân thương với số chia, tức là tính $724\times6$.
2. Em còn phải cộng thêm số dư $5$ vào tích vừa tìm được.

::solution
Trong phép chia có dư, số bị chia bằng thương nhân với số chia rồi cộng với số dư. Số dư $5$ bé hơn số chia $6$ nên phép chia này hợp lí.

Ta có $724\times6=4\,344$. Số cần tìm là:
$$4\,344+5=4\,349.$$

Thử lại: $4\,349:6=724$ (dư $5$), vì $6\times724=4\,344$ và $4\,349-4\,344=5$. Đúng.

Vậy số cần tìm là $4\,349$.

**Đáp số.** $4\,349$.
:::

## Kiểm tra mini

:::quiz
::mc TH
Kết quả của $7\,248:6$ là
A. $128$.
B. $1\,280$.
C. $43\,488$.
D. $1\,208$.
::key D
$7:6=1$ (dư $1$); $12:6=2$; $4:6=0$ (dư $4$), viết $0$; $48:6=8$. Phương án A bỏ sót chữ số $0$, phương án B viết $0$ sai chỗ, phương án C là phép nhân.

::mc TH
Kết quả của $5\,000:8$ là
A. $625$.
B. $600$ (dư $200$).
C. $6\,250$.
D. $62$.
::key A
$50:8=6$ (dư $2$); $20:8=2$ (dư $4$); $40:8=5$. Phương án B có số dư lớn hơn số chia, phương án C thừa một chữ số $0$, phương án D thiếu một chữ số.

::mc TH
Người ta chia đều $3\,150$ quả trứng vào $9$ khay. Mỗi khay có
A. $35$ quả.
B. $350$ quả.
C. $28\,350$ quả.
D. $305$ quả.
::key B
$31:9=3$ (dư $4$); $45:9=5$; $0:9=0$. Vậy mỗi khay có $350$ quả. Phương án A bỏ sót chữ số $0$ cuối, phương án D viết $0$ sai chỗ, phương án C là phép nhân.

::mc VD
Kết quả của $9\,407:5$ là
A. $1\,880$ (dư $7$).
B. $1\,881$.
C. $1\,881$ (dư $2$).
D. $1\,882$.
::key C
$9\,407:5=1\,881$ (dư $2$), vì $1\,881\times5=9\,405$ và $9\,405+2=9\,407$. Phương án A có số dư lớn hơn số chia, phương án B bỏ số dư, phương án D làm tròn lên.

::tf TH TH TH TH
Em xét phép chia $7\,305:5$.
a) Thương có bốn chữ số.
b) $7\,305:5=1\,416$.
c) Đây là phép chia có dư.
d) $1\,461\times5=7\,305$.
::key Đ S S Đ
a) Đúng: $7\,305:5=1\,461$, thương có bốn chữ số. b) Sai: $1\,416\times5=7\,080$, không bằng $7\,305$. c) Sai: số dư cuối cùng bằng $0$ nên đây là phép chia hết. d) Đúng: $1\,461\times5=7\,305$.

::sa TH
Tính $8\,096:8$.
::key 1012
$8:8=1$; $0:8=0$, viết $0$; $9:8=1$ (dư $1$); $16:8=2$. Vậy $8\,096:8=1\,012$.

::sa VD
Tìm số dư của phép chia $6\,500:7$.
::key 4
$6\,500:7=928$ (dư $4$), vì $928\times7=6\,496$ và $6\,500-6\,496=4$.

::sa TH
Lan chia đều $2\,408$ hạt hướng dương vào $4$ gói để trồng. Hỏi mỗi gói có bao nhiêu hạt hướng dương?
::key 602
Chia từ trái sang phải: $2\,408:4=602$ (hạt). Mỗi gói có $602$ hạt hướng dương.
:::
