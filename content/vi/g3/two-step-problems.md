---
title: Bài toán giải bằng hai bước tính
description: Em học giải bài toán có lời văn bằng hai bước tính: tìm số cần biết trước, rồi dùng nó để tìm đáp số, và thử lại kết quả.
minutes: 20
---

:::goals
- Nhận biết khi nào một bài toán cần giải bằng hai bước tính.
- Biết tìm kết quả bước thứ nhất rồi dùng nó ở bước thứ hai.
- Giải bài toán có lời văn bằng hai bước tính với cộng, trừ, nhân, chia.
- Trình bày bài giải gọn gàng, có đáp số kèm đơn vị và biết thử lại.
:::

Mẹ mua $3$ túi gạo tẻ, mỗi túi nặng $5$ kg, và mua thêm $8$ kg gạo nếp. Hỏi tổng cộng mẹ mua bao nhiêu ki-lô-gam gạo?

Em đã biết mẹ mua bao nhiêu gạo nếp. Còn gạo tẻ thì sao? Em biết khối lượng của một túi. Trước khi cộng, em cần tìm khối lượng của tất cả các túi gạo tẻ.

## Cùng khám phá

Để tìm tổng số ki-lô-gam gạo mẹ mua, em thử làm theo hai bước sau:

- **Bước 1:** Số gạo tẻ mẹ mua là $5\times 3=15$ (kg).
- **Bước 2:** Cộng thêm gạo nếp, mẹ mua tất cả $15+8=23$ (kg).

Vậy mẹ mua tất cả $23$ kg gạo. Em có nhận ra kết quả ở bước $1$ không? Đó là số $15$ trong phép cộng ở bước $2$.

:::theorem Giải bài toán bằng hai bước tính
Muốn giải bài toán bằng hai bước tính:
1. Đọc kĩ đề, xác định đề cho biết gì và hỏi gì.
2. Tìm xem cần biết số nào trước, rồi làm bước thứ nhất để tìm số đó.
3. Dùng kết quả bước thứ nhất để làm bước thứ hai, tìm đáp số.
4. Viết đáp số kèm đơn vị và thử lại.
:::

Vì sao cần hai bước? Nếu em cộng ngay khối lượng một túi gạo tẻ với khối lượng gạo nếp thì còn thiếu những túi gạo tẻ khác. Vì vậy, em cần tính khối lượng tất cả các túi gạo tẻ trước.

## Ví dụ

Ta bắt đầu với bài toán dùng hai phép cộng và trừ.

:::example Cam trong cửa hàng
Cửa hàng có $25$ quả cam, mua thêm $18$ quả, rồi bán đi $30$ quả. Hỏi cửa hàng còn lại bao nhiêu quả cam?

**Lời giải.** Em cần biết số cam sau khi mua thêm trước.

Bài giải. Số quả cam sau khi mua thêm là:
$$25+18=43\ \text{(quả)}.$$
Số quả cam còn lại là:
$$43-30=13\ \text{(quả)}.$$
**Đáp số:** $13$ quả cam.
:::

Bây giờ là bài toán nhân rồi cộng.

:::example Hộp bút
Mỗi hộp có $8$ chiếc bút. Cô giáo có $4$ hộp bút xanh và $6$ chiếc bút đỏ lẻ. Hỏi cô có tất cả bao nhiêu chiếc bút?

**Lời giải.** Em cần biết số bút xanh trước.

Bài giải. Số chiếc bút xanh là:
$$8\times 4=32\ \text{(chiếc)}.$$
Số chiếc bút cô có tất cả là:
$$32+6=38\ \text{(chiếc)}.$$
**Đáp số:** $38$ chiếc bút.
:::

:::diagram Sơ đồ đoạn thẳng: $4$ hộp bút xanh, mỗi hộp $8$ chiếc, và $6$ chiếc bút đỏ
alt: Một đoạn gồm bốn phần bằng nhau, mỗi phần ghi 8 là một hộp bút xanh, và một phần ngắn hơn ghi 6 là số bút đỏ; dấu ngoặc dưới cả đoạn ghi dấu hỏi
point P1 0,0 ""
point P2 8,0 ""
point P3 8,0.8 ""
point P4 0,0.8 ""
polygon P1 P2 P3 P4
point P5 2,0 ""
point P6 2,0.8 ""
segment P5 P6
point P7 4,0 ""
point P8 4,0.8 ""
segment P7 P8
point P9 6,0 ""
point P10 6,0.8 ""
segment P9 P10
point P11 8,0 ""
point P12 9.5,0 ""
point P13 9.5,0.8 ""
point P14 8,0.8 ""
polygon P11 P12 P13 P14
label 1,0.4 "8"
label 3,0.4 "8"
label 5,0.4 "8"
label 7,0.4 "8"
label 8.75,0.4 "6"
point P15 0,1.2 ""
point P16 8,1.2 ""
segment P15 P16
point P17 0,1.2 ""
point P18 0,0.95 ""
segment P17 P18
point P19 8,1.2 ""
point P20 8,0.95 ""
segment P19 P20
label 4,1.7 "bút xanh: 4 hộp"
label 8.75,1.7 "đỏ"
point P21 0,-0.45 ""
point P22 9.5,-0.45 ""
segment P21 P22
point P23 0,-0.45 ""
point P24 0,-0.2 ""
segment P23 P24
point P25 9.5,-0.45 ""
point P26 9.5,-0.2 ""
segment P25 P26
label 4.75,-1 "? chiếc"
:::

Khi được vẽ thành sơ đồ, bài toán gần như tự chỉ cho em các bước. Bốn phần bằng nhau, mỗi phần $8$ chiếc, là số bút xanh, nên em tính $8\times 4=32$ trước, rồi sau đó mới cộng thêm phần ngắn là $6$ chiếc bút đỏ, được $32+6=38$ cho cả đoạn.

Có bài toán dùng phép chia ở bước thứ nhất.

:::example Chia vở
Cô giáo có $48$ quyển vở, chia đều cho $6$ bạn. Mỗi bạn đã dùng $3$ quyển. Hỏi mỗi bạn còn lại bao nhiêu quyển vở?

**Lời giải.** Em cần biết mỗi bạn được chia bao nhiêu quyển trước.

Bài giải. Số quyển vở mỗi bạn được chia là:
$$48:6=8\ \text{(quyển)}.$$
Số quyển vở mỗi bạn còn lại là:
$$8-3=5\ \text{(quyển)}.$$
**Đáp số:** $5$ quyển vở.
:::

Cũng có bài toán nhân rồi trừ.

:::example Chai nước
Một cửa hàng có $5$ thùng nước, mỗi thùng $12$ chai. Cửa hàng đã bán $37$ chai. Hỏi còn lại bao nhiêu chai nước?

**Lời giải.** Em cần biết tổng số chai ban đầu trước.

Bài giải. Số chai nước ban đầu là:
$$12\times 5=60\ \text{(chai)}.$$
Số chai nước còn lại là:
$$60-37=23\ \text{(chai)}.$$
**Đáp số:** $23$ chai nước.
:::

Bài toán sau khó hơn một chút, nên em làm theo bốn bước: hiểu đề, tìm cách giải, giải, nhìn lại.

:::example Gà và vịt
Nhà Lan nuôi $8$ con gà. Số vịt nhà Lan nuôi gấp $3$ lần số gà. Hỏi nhà Lan nuôi tất cả bao nhiêu con gà và vịt?

**Hiểu đề.** Nhà Lan có $8$ con gà, số vịt gấp $3$ lần số gà. Đề hỏi tổng số gà và vịt.

**Tìm cách giải.** Em chưa biết số vịt, nên bước thứ nhất là tìm số vịt bằng phép nhân. Bước thứ hai là cộng số gà với số vịt.

**Giải.** Số con vịt là:
$$8\times 3=24\ \text{(con)}.$$
Số con gà và vịt tất cả là:
$$8+24=32\ \text{(con)}.$$
**Đáp số:** $32$ con.

**Nhìn lại.** Số gà là $1$ phần, số vịt là $3$ phần, nên tất cả có $4$ phần bằng nhau, mỗi phần $8$ con: $8\times 4=32$. Kết quả trùng với cách trên. Em thử nghĩ xem vì sao hai cách ra cùng một số.

![Bài toán hai bước: gà và vịt. Nhà Lan có 8 con gà; số vịt gấp 3 lần số gà.](/assets/img/lemonmath80/vi/LM-016-g3-two-step-problems.svg)

:::

:::warning Những lỗi em hay gặp
- **Chỉ làm một bước.** **Dòng sai** mẹ mua $3$ túi gạo, mỗi túi $5$ kg, thêm $8$ kg gạo nếp: $5+8=13$ kg. **Vì sao?** Em quên rằng có $3$ túi. **Sửa lại** $5\times 3+8=23$ kg.
- **Không dùng kết quả của bước thứ nhất.** **Dòng sai** $48:6=8$, rồi $48-3=45$. **Vì sao?** Bước thứ hai phải dùng số $8$ vừa tìm được. **Sửa lại** $8-3=5$.
- **Ghi sai đơn vị ở bước thứ nhất.** **Dòng sai** "$12\times 5=60$ (thùng)". **Vì sao?** $60$ là số chai chứ không phải số thùng. **Sửa lại** "$12\times 5=60$ (chai)".
:::

**Kết nối.** Bài này dùng lại bốn phép tính em đã học, cùng các bài về gấp lên và giảm đi một số lần. Sau này em sẽ gặp những bài toán có nhiều bước hơn, và cách làm vẫn là tìm từng số cần biết trước.

## Thuật ngữ

:::terms
- bài toán có lời văn | word problem
- bài toán hai bước | two-step problem
- bước tính | step
- phép tính | calculation
- kết quả trung gian | intermediate result
- đáp số | answer
- thử lại | check
- sơ đồ đoạn thẳng | bar model
:::

## Tóm tắt

- Ở bước đầu, em tìm số còn thiếu. Ở bước sau, em dùng số vừa tìm để trả lời câu hỏi của bài toán.
- Trước khi tính, em hỏi: "Mình cần biết số nào trước?"
- Bước thứ hai phải dùng kết quả của bước thứ nhất.
- Em ghi đơn vị sau đáp số rồi đọc lại đề để xem kết quả có hợp lí không.

Bài toán hai bước cần em tìm một kết quả trung gian trước. Em đọc kĩ đề và tự hỏi bước đầu tiên cần tính gì nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Trước khi dùng dầu, người ta đã đổ thêm dầu vào thùng. Lượng dầu lúc ấy thay đổi thế nào?

:::exercise
Một thùng có $36$ lít dầu. Người ta đổ thêm $25$ lít, rồi dùng đi $40$ lít. Hỏi trong thùng còn lại bao nhiêu lít dầu?

::hint
**Kiến thức:** tìm số lít dầu sau khi đổ thêm trước.

**Gợi ý các bước:**
1. Sau khi đổ thêm, thùng có bao nhiêu lít dầu?
2. Từ lượng dầu vừa tìm được, em trừ đi lượng đã dùng.

::solution
Bài giải

Số lít dầu trong thùng sau khi đổ thêm là:
$$36+25=61\ \text{(lít)}$$

Số lít dầu còn lại trong thùng sau khi dùng đi $40$ lít là:
$$61-40=21\ \text{(lít)}$$

Vậy trong thùng còn lại $21$ lít dầu.

**Đáp số.** $21$ lít dầu.
:::

:::exercise
Cô giáo mua $4$ hộp bút, mỗi hộp $6$ chiếc, và mua thêm $5$ chiếc bút lẻ. Hỏi cô mua tất cả bao nhiêu chiếc bút?

::hint
**Kiến thức:** số bút trong các hộp tìm bằng phép nhân.

**Gợi ý các bước:**
1. Em dùng phép nhân nào để tính số bút trong $4$ hộp?
2. Cộng thêm những chiếc bút mua lẻ.

::solution
Bài giải

Số chiếc bút trong $4$ hộp là:
$$6\times 4=24\ \text{(chiếc)}$$

Số chiếc bút cô giáo mua tất cả (cả bút trong hộp và bút lẻ) là:
$$24+5=29\ \text{(chiếc)}$$

Vậy cô giáo mua tất cả $29$ chiếc bút.

**Đáp số.** $29$ chiếc bút.
:::

:::exercise
Có $36$ quả cam chia đều vào $4$ đĩa, rồi mỗi đĩa được thêm $2$ quả. Hỏi lúc này mỗi đĩa có bao nhiêu quả cam?

::hint
**Kiến thức:** số quả mỗi đĩa lúc đầu tìm bằng phép chia.

**Gợi ý các bước:**
1. Chia $36$ cho $4$ để biết lúc đầu mỗi đĩa có bao nhiêu quả.
2. Mỗi đĩa được thêm $2$ quả nữa.

::solution
Bài giải

Số quả cam mỗi đĩa lúc đầu là:
$$36:4=9\ \text{(quả)}$$

Số quả cam mỗi đĩa lúc này, sau khi thêm $2$ quả, là:
$$9+2=11\ \text{(quả)}$$

Vậy lúc này mỗi đĩa có $11$ quả cam.

**Đáp số.** $11$ quả cam.
:::

:::exercise
Vườn có $7$ hàng cây, mỗi hàng $8$ cây. Bác nông dân đã tưới $20$ cây. Hỏi còn bao nhiêu cây chưa được tưới?

::hint
**Kiến thức:** tìm tổng số cây trong vườn trước.

**Gợi ý các bước:**
1. Em tính số cây trong cả vườn bằng cách nhân số cây mỗi hàng với số hàng.
2. Bớt đi những cây đã được tưới.

::solution
Bài giải

Số cây trong vườn (có $7$ hàng, mỗi hàng $8$ cây) là:
$$8\times 7=56\ \text{(cây)}$$

Số cây chưa được tưới là:
$$56-20=36\ \text{(cây)}$$

Vậy còn $36$ cây chưa được tưới.

**Đáp số.** $36$ cây.
:::

:::exercise
Em nhớ lại bài giảm một số đi một số lần. Nam có $56$ viên bi. Số bi của Hoa bằng số bi của Nam giảm đi $7$ lần. Hỏi Hoa có ít hơn Nam bao nhiêu viên bi?

::hint
**Kiến thức:** giảm đi $7$ lần thì chia cho $7$.

**Gợi ý các bước:**
1. Em dùng phép chia nào để tìm số bi của Hoa?
2. Lấy số bi của Nam trừ đi số bi của Hoa.

::solution
Bài giải

Giảm một số đi $7$ lần nghĩa là lấy số đó chia cho $7$. Số viên bi của Hoa là:
$$56:7=8\ \text{(viên)}$$

Hoa có ít hơn Nam số viên bi là:
$$56-8=48\ \text{(viên)}$$

Vậy Hoa có ít hơn Nam $48$ viên bi.

**Đáp số.** $48$ viên bi.
:::

:::exercise
Có $38$ bạn đi tham quan bằng ô tô, mỗi xe chở nhiều nhất $7$ bạn. Hỏi cần ít nhất bao nhiêu xe để chở hết các bạn?

::hint
**Kiến thức:** nhớ lại phép chia có dư: số dư vẫn cần thêm một xe.

**Gợi ý các bước:**
1. Chia $38$ cho $7$. Em xếp đầy được bao nhiêu xe?
2. Các bạn chưa có chỗ cần thêm bao nhiêu xe?

::solution
Bài giải

Ta chia $38$ bạn cho $7$ bạn mỗi xe:
$$38:7=5\ \text{(dư }3\text{)}$$

Có $5$ xe chở đầy $7$ bạn và còn dư $3$ bạn chưa có chỗ. Vì mỗi xe chở nhiều nhất $7$ bạn nên $3$ bạn này cần thêm $1$ xe nữa.

Số xe cần ít nhất là:
$$5+1=6\ \text{(xe)}$$

Vậy cần ít nhất $6$ xe để chở hết các bạn.

**Đáp số.** $6$ xe.
:::

:::exercise
Một bao gạo có $50$ kg. Người bán đã bán $3$ túi, mỗi túi $8$ kg. Hỏi trong bao còn lại bao nhiêu ki-lô-gam gạo?

::hint
**Kiến thức:** tìm số gạo đã bán trước.

**Gợi ý các bước:**
1. Em nhân số ki-lô-gam gạo trong mỗi túi với số túi đã bán.
2. Lấy lượng gạo ban đầu trong bao trừ đi lượng vừa bán.

::solution
Bài giải

Số ki-lô-gam gạo đã bán ($3$ túi, mỗi túi $8$ kg) là:
$$8\times 3=24\ \text{(kg)}$$

Số ki-lô-gam gạo còn lại trong bao là:
$$50-24=26\ \text{(kg)}$$

Vậy trong bao còn lại $26$ ki-lô-gam gạo.

**Đáp số.** $26$ kg gạo.
:::

:::exercise Thử thách
Lan có $5$ túi kẹo, mỗi túi $6$ cái. Lan cho Mai $12$ cái, rồi chia đều số kẹo còn lại cho $3$ bạn khác. Hỏi mỗi bạn được bao nhiêu cái kẹo?

::hint
**Kiến thức:** bài này cần ba bước, nhưng cách làm vẫn là tìm từng số cần biết trước.

**Gợi ý các bước:**
1. Tính số kẹo trong tất cả các túi của Lan.
2. Trừ phần Mai nhận rồi chia đều số kẹo còn lại cho $3$ bạn.

::solution
Bài giải

Số cái kẹo Lan có ($5$ túi, mỗi túi $6$ cái) là:
$$6\times 5=30\ \text{(cái)}$$

Số cái kẹo còn lại sau khi Lan cho Mai $12$ cái là:
$$30-12=18\ \text{(cái)}$$

Số cái kẹo mỗi bạn được khi chia đều cho $3$ bạn là:
$$18:3=6\ \text{(cái)}$$

Vậy mỗi bạn được $6$ cái kẹo.

**Đáp số.** $6$ cái kẹo.
:::

## Kiểm tra mini

:::quiz
::mc VD
Mẹ mua $3$ túi gạo, mỗi túi $5$ kg, và $8$ kg gạo nếp. Mẹ mua tất cả
A. $23$ kg.
B. $16$ kg.
C. $13$ kg.
D. $120$ kg.
::key A
Số gạo trong $3$ túi là $5\times 3=15$ (kg), rồi $15+8=23$ (kg). B cộng cả $3+5+8$, C quên có $3$ túi, D nhân tất cả các số.

::mc VD
Cô có $48$ quyển vở chia đều cho $6$ bạn. Mỗi bạn đã dùng $3$ quyển. Mỗi bạn còn lại
A. $45$ quyển.
B. $5$ quyển.
C. $51$ quyển.
D. $8$ quyển.
::key B
Mỗi bạn được chia $48:6=8$ quyển, rồi $8-3=5$ quyển. A không chia trước, D dừng ở bước thứ nhất, C cộng thay vì trừ.

::mc VD
Một cửa hàng có $5$ thùng, mỗi thùng $12$ chai nước, và đã bán $37$ chai. Còn lại
A. $97$ chai.
B. $60$ chai.
C. $23$ chai.
D. $49$ chai.
::key C
Tổng số chai là $12\times 5=60$, rồi $60-37=23$. B dừng ở bước thứ nhất, A cộng thay vì trừ, D làm $12+37$.

::mc VD
Nhà Lan nuôi $8$ con gà. Số vịt gấp $3$ lần số gà. Nhà Lan nuôi tất cả
A. $24$ con.
B. $11$ con.
C. $16$ con.
D. $32$ con.
::key D
Số vịt là $8\times 3=24$ con, rồi $8+24=32$ con. A chỉ tính số vịt, B làm $8+3$, C lấy số vịt trừ số gà.

::tf NB TH TH VD
Em xét bài: Có $36$ quả cam chia đều vào $4$ đĩa, rồi mỗi đĩa được thêm $2$ quả. Hỏi lúc này mỗi đĩa có bao nhiêu quả?
a) Bước thứ nhất là $36:4=9$.
b) Bước thứ hai là $9-2=7$.
c) Mỗi đĩa có $38$ quả.
d) Đáp số là $11$ quả.
::key Đ S S Đ
a) Đúng: mỗi đĩa lúc đầu có $9$ quả. b) Sai: được thêm quả nên phải cộng, $9+2=11$. c) Sai: $38$ là kết quả khi cộng lầm $36+2$. d) Đúng: $9+2=11$ quả.

::sa VD
Một cửa hàng có $5$ thùng sữa, mỗi thùng $12$ hộp, và đã bán $25$ hộp. Còn lại bao nhiêu hộp sữa?
::key 35
$12\times 5=60$ (hộp), rồi $60-25=35$ (hộp).

::sa VD
Lan có $6$ túi kẹo, mỗi túi $4$ cái, và cho bạn $9$ cái. Lan còn lại bao nhiêu cái kẹo?
::key 15
$4\times 6=24$ (cái), rồi $24-9=15$ (cái).
:::
