---
title: Quy luật của dãy số và dãy hình (mở rộng)
description: Em viết dãy số, dãy hình theo một quy luật, tìm ra những đặc điểm quy luật không nói tới, và so sánh hai dãy đặt cạnh nhau.
minutes: 25
---

:::goals
- Viết các số hạng của một dãy số hoặc một dãy hình theo quy luật cho trước.
- Nhận ra những đặc điểm của dãy mà quy luật không nói tới, và giải thích vì sao có chúng.
- Tìm một hình ở vị trí rất xa trong dãy hình lặp lại mà không cần vẽ hết.
- Đặt hai dãy cạnh nhau thành từng cặp và cho biết hai số trong mỗi cặp liên hệ với nhau thế nào.
:::

Hoa đang xâu một chiếc vòng tay: một hạt đỏ, hai hạt xanh, rồi lại một hạt đỏ, hai hạt xanh, cứ thế tiếp tục. Đang xâu dở, Hoa chợt tự hỏi hạt thứ $20$ sẽ có màu gì. Liệu Hoa có phải xâu đủ hai mươi hạt mới biết không, hay còn cách nào nhanh hơn?

Dãy có quy luật được dạy trong chương trình Toán của nhiều nước, chẳng hạn ở Mỹ. Học thêm phần này là một bước tiếp nối thú vị sau bài số chẵn, số lẻ. Mỗi dãy đều đi theo một quy luật. Khi đã hiểu kĩ quy luật, em đoán được số tiếp theo. Có khi, em còn đoán được cả những số ở rất xa phía sau.

## Cùng khám phá

Mình cùng xét quy luật "bắt đầu từ $1$, mỗi lần cộng thêm $3$". Làm theo quy luật đó, ta được:
$$1,\ 4,\ 7,\ 10,\ 13,\ 16,\ \ldots$$

Em nhìn kĩ các số này nhé: lẻ, chẵn, lẻ, chẵn, lẻ, chẵn. Quy luật chỉ nói "cộng thêm $3$", chẳng hề nhắc đến số chẵn hay số lẻ. Vậy sự xen kẽ ấy từ đâu mà có?

Em thử nghĩ xem phép cộng $3$ làm gì với một số. Số lẻ cộng số lẻ thì được số chẵn, chẳng hạn $1+3=4$. Số chẵn cộng số lẻ thì được số lẻ, chẳng hạn $4+3=7$. Vì $3$ là số lẻ, nên mỗi bước đều đổi số lẻ thành số chẵn, đổi số chẵn thành số lẻ. Bởi vậy, dãy này sẽ xen kẽ chẵn, lẻ mãi mãi.

:::definition Dãy có quy luật, quy luật, số hạng
Một **dãy có quy luật** là một hàng các số hoặc các hình được tạo ra theo một **quy luật**. Mỗi số hoặc mỗi hình trong dãy gọi là một **số hạng**. Quy luật cho biết dãy bắt đầu từ đâu và làm thế nào để có số hạng sau từ số hạng trước.
:::

Một đặc điểm như "lẻ, chẵn, lẻ, chẵn" vẫn nằm ẩn bên trong quy luật. Tìm ra những đặc điểm ấy và giải thích được chúng, đó mới là lúc một hàng số trở thành Toán học thật sự. Mỗi khi phát hiện một đặc điểm, em hãy tự hỏi: vì sao lại thế, và có phải lúc nào cũng thế không?

## Ví dụ

Trước hết, mình cùng viết một dãy số từ quy luật của nó, rồi tìm một đặc điểm ẩn.

:::example Viết một dãy số
Viết $6$ số hạng đầu tiên của dãy "bắt đầu từ $5$, mỗi lần cộng thêm $4$". Em có nhận xét gì về các số hạng?

**Lời giải.** Bắt đầu từ $5$, mỗi lần ta cộng thêm $4$:
$$5,\ 9,\ 13,\ 17,\ 21,\ 25.$$
Tất cả các số hạng đều là số lẻ. Đó là vì $5$ là số lẻ, mà cộng thêm số chẵn $4$ thì số lẻ vẫn là số lẻ.

Vậy $6$ số hạng đầu là $5$, $9$, $13$, $17$, $21$, $25$, và chúng đều là số lẻ.
:::

Một dãy hình có thể lặp lại, giống như chiếc vòng của Hoa. Ở đây, quy luật là một nhóm hình được dùng đi dùng lại.

:::diagram Dãy hình lặp lại: tam giác, vuông, tròn
alt: Sáu hình xếp thành hàng, đánh số từ 1 đến 6: hình tam giác, hình vuông, hình tròn, hình tam giác, hình vuông, hình tròn
point T0a -0.8,0 ""
point T0b 0.8,0 ""
point T0c 0.0,1.4 ""
polygon T0a T0b T0c
label 0.0,-0.55 "1"
point S1a 1.7,0 ""
point S1b 3.1,0 ""
point S1c 3.1,1.4 ""
point S1d 1.7,1.4 ""
polygon S1a S1b S1c S1d
label 2.4,-0.55 "2"
point C2 4.8,0.7 ""
circle C2 0.7
label 4.8,-0.55 "3"
point T3a 6.4,0 ""
point T3b 8.0,0 ""
point T3c 7.2,1.4 ""
polygon T3a T3b T3c
label 7.2,-0.55 "4"
point S4a 8.9,0 ""
point S4b 10.3,0 ""
point S4c 10.3,1.4 ""
point S4d 8.9,1.4 ""
polygon S4a S4b S4c S4d
label 9.6,-0.55 "5"
point C5 12.0,0.7 ""
circle C5 0.7
label 12.0,-0.55 "6"
:::

:::example Hình thứ $20$
Dãy hình trên lặp lại nhóm: hình tam giác, hình vuông, hình tròn. Hình thứ $20$ là hình gì?

**Lời giải.** Mỗi nhóm có $3$ hình. Ta chia $20$ cho $3$ để xem có bao nhiêu nhóm trọn vẹn:
$$20=3\times6+2.$$
Như vậy, $6$ nhóm đầu dùng hết $18$ hình, và hình thứ $20$ là hình thứ $2$ của nhóm tiếp theo. Hình thứ $2$ của mỗi nhóm là hình vuông.

Vậy hình thứ $20$ là hình vuông.
:::

Có những dãy hình không lặp lại mà lớn dần lên. Khi đó, ta đếm một thứ gì đó trong mỗi hình, và các số đếm được lập thành một dãy số.

:::diagram Dãy hình que diêm lớn dần
alt: Ba hình xếp bằng que diêm: hình 1 là một hình vuông, hình 2 là hai hình vuông liền nhau, hình 3 là ba hình vuông liền nhau
point P100 0,0 ""
point P101 0,1 ""
point P110 1,0 ""
point P111 1,1 ""
segment P100 P110
segment P101 P111
segment P100 P101
segment P110 P111
label 0.5,-0.5 "Hình 1"
point P200 2.5,0 ""
point P201 2.5,1 ""
point P210 3.5,0 ""
point P211 3.5,1 ""
point P220 4.5,0 ""
point P221 4.5,1 ""
segment P200 P210
segment P201 P211
segment P210 P220
segment P211 P221
segment P200 P201
segment P210 P211
segment P220 P221
label 3.5,-0.5 "Hình 2"
point P300 6.0,0 ""
point P301 6.0,1 ""
point P310 7.0,0 ""
point P311 7.0,1 ""
point P320 8.0,0 ""
point P321 8.0,1 ""
point P330 9.0,0 ""
point P331 9.0,1 ""
segment P300 P310
segment P301 P311
segment P310 P320
segment P311 P321
segment P320 P330
segment P321 P331
segment P300 P301
segment P310 P311
segment P320 P321
segment P330 P331
label 7.5,-0.5 "Hình 3"
:::

:::example Hình vuông xếp bằng que diêm
Hình 1 dùng $4$ que diêm, hình 2 dùng $7$ que, hình 3 dùng $10$ que. Hình 6 dùng bao nhiêu que diêm?

**Lời giải.** Mỗi hình vuông mới dùng chung một cạnh với hình vuông trước nó, nên chỉ cần thêm $3$ que. Quy luật là "bắt đầu từ $4$, mỗi lần cộng thêm $3$":
$$4,\ 7,\ 10,\ 13,\ 16,\ 19.$$
Vậy hình 6 dùng $19$ que diêm.

**Kiểm tra.** Hình 6 có $6$ hình vuông. Đếm $6$ cạnh trên, $6$ cạnh dưới và $7$ cạnh đứng, ta được $6+6+7=19$ que diêm.
:::

Hai quy luật cũng có thể chạy song song với nhau. Khi đó, ta đọc các số hạng theo từng cặp và tìm mối liên hệ giữa chúng.

:::example Hai bộ sưu tập nhãn dán
Mỗi ngày, An được thêm $3$ nhãn dán, còn Bình được thêm $6$ nhãn dán. Lúc đầu cả hai bạn đều có $0$ nhãn dán. Em hãy so sánh số nhãn dán của hai bạn trong $5$ ngày đầu.

**Lời giải.**

*Hiểu đề.* Số nhãn dán của An theo quy luật "bắt đầu từ $0$, cộng thêm $3$". Số nhãn dán của Bình theo quy luật "bắt đầu từ $0$, cộng thêm $6$". Ta so sánh hai số đó theo từng ngày.

*Tìm cách giải.* Viết cả hai dãy vào một bảng, mỗi ngày là một cặp số.

*Giải.*

| Ngày | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| An | $0$ | $3$ | $6$ | $9$ | $12$ | $15$ |
| Bình | $0$ | $6$ | $12$ | $18$ | $24$ | $30$ |

Các cặp số là $(0; 0)$, $(3; 6)$, $(6; 12)$, $(9; 18)$, $(12; 24)$, $(15; 30)$. Trong mỗi cặp, số của Bình gấp $2$ lần số của An.

*Nhìn lại.* Vì sao lúc nào cũng gấp đôi? Cả hai đều bắt đầu từ $0$, và mỗi ngày Bình được thêm $6$, gấp $2$ lần số $3$ mà An được thêm. Vì vậy, chừng nào quy luật còn tiếp tục, số nhãn dán của Bình vẫn luôn gấp đôi của An.

Vậy ngày nào số nhãn dán của Bình cũng gấp $2$ lần của An.
:::

:::warning Những lỗi em hay gặp
- **Nhầm thứ tự số hạng với giá trị số hạng.** **Dòng sai** "Trong dãy $5; 9; 13; \ldots$ số hạng thứ ba là $3$." **Vì sao?** "Thứ ba" chỉ cho biết vị trí trong dãy. **Sửa lại** số hạng thứ ba là $13$.
- **Cộng thừa một bước.** **Dòng sai** "bắt đầu từ $1$, cộng thêm $3$": số hạng thứ năm là $1+3\times5=16$. **Vì sao?** Từ số hạng thứ nhất đến số hạng thứ năm chỉ có $4$ bước. **Sửa lại** $1+3\times4=13$.
- **Số dư bằng $0$ trong dãy lặp lại.** Với nhóm tam giác, vuông, tròn, hình thứ $18$ có $18=3\times6$, tức là vừa hết một nhóm trọn vẹn: đó là hình tròn, không phải hình tam giác.
:::

## Thuật ngữ

:::terms
- dãy (số hoặc hình) có quy luật | pattern
- quy luật | rule
- số hạng | term
- dãy lặp lại | repeating pattern
- dãy tăng dần | growing pattern
- số lẻ | odd number
- số chẵn | even number
- cặp | pair
- đặc điểm | feature
- số dư | remainder
:::

## Tóm tắt

- Quy luật cho biết dãy bắt đầu từ đâu và cách tìm số hạng sau từ số hạng trước.
- Một dãy có thể có những đặc điểm mà quy luật không nói tới, như "lẻ, chẵn, lẻ, chẵn"; em luôn tìm lí do của chúng.
- Với dãy lặp lại, em chia số thứ tự cho số hình trong một nhóm; số dư cho biết đó là hình nào.
- Với dãy hình lớn dần, em đếm một thứ trong mỗi hình để được một dãy số.
- Hai dãy đặt cạnh nhau tạo thành các cặp; em tìm mối liên hệ, chẳng hạn "số sau gấp $2$ lần số trước".

Quay lại chiếc vòng của Hoa: nhóm đỏ, xanh, xanh có $3$ hạt, mà $20=3\times6+2$. Vậy hạt thứ $20$ là hạt thứ hai của một nhóm, tức là hạt xanh. Hiểu rõ quy luật, em nhìn được rất xa mà không cần làm từng bước một.

## Luyện tập

Em thử tự viết vài số hạng đầu trên giấy nháp trước nhé. Nhiều khi, chính lúc tự viết ra, em sẽ nhìn thấy quy luật.

:::exercise
Viết $6$ số hạng đầu tiên của dãy "bắt đầu từ $2$, mỗi lần cộng thêm $5$". Nêu một đặc điểm của các số hạng mà quy luật không nói tới.

::hint
**Kiến thức:** số chẵn cộng số lẻ được số lẻ; số lẻ cộng số lẻ được số chẵn.

**Gợi ý các bước:**
1. Bắt đầu từ $2$, cứ cộng thêm $5$.
2. Xem mỗi số hạng là số chẵn hay số lẻ.

::solution
Bắt đầu từ $2$, mỗi lần ta cộng thêm $5$:
$$2,\ 7,\ 12,\ 17,\ 22,\ 27.$$

Các số hạng lần lượt là chẵn, lẻ, chẵn, lẻ, cứ thế tiếp tục. Đó là vì $5$ là số lẻ, nên mỗi bước đều đổi số chẵn thành số lẻ và đổi số lẻ thành số chẵn.

Vậy $6$ số hạng đầu là $2$, $7$, $12$, $17$, $22$, $27$, và chúng xen kẽ chẵn, lẻ.

**Đáp số.** $2; 7; 12; 17; 22; 27$; chẵn, lẻ xen kẽ.
:::

:::exercise
Viết $6$ số hạng đầu tiên của dãy "bắt đầu từ $10$, mỗi lần cộng thêm $10$". Các số hạng có điểm gì chung?

::hint
**Kiến thức:** cộng thêm $10$ thì chữ số hàng chục thay đổi, còn chữ số hàng đơn vị giữ nguyên.

**Gợi ý các bước:**
1. Viết các số hạng.
2. Nhìn chữ số hàng đơn vị của mỗi số hạng.

::solution
Bắt đầu từ $10$, mỗi lần ta cộng thêm $10$:
$$10,\ 20,\ 30,\ 40,\ 50,\ 60.$$

Số hạng nào cũng có chữ số hàng đơn vị là $0$. Đó là vì $10$ tận cùng bằng $0$, mà cộng thêm $10$ thì chữ số hàng đơn vị không đổi. Do đó tất cả các số hạng đều là số chẵn.

Vậy $6$ số hạng đầu là $10$, $20$, $30$, $40$, $50$, $60$, và chúng đều tận cùng bằng $0$.

**Đáp số.** $10; 20; 30; 40; 50; 60$; đều tận cùng bằng $0$ (đều là số chẵn).
:::

:::exercise
Tìm quy luật của dãy $3; 7; 11; 15; \ldots$ rồi viết thêm hai số hạng tiếp theo.

::hint
**Kiến thức:** quy luật cho biết dãy bắt đầu từ đâu và mỗi lần cộng thêm bao nhiêu.

**Gợi ý các bước:**
1. Lấy mỗi số hạng trừ đi số hạng đứng trước nó.
2. Cứ cộng thêm số đó.

::solution
Ta tìm hiệu của hai số hạng liền nhau:
$$7-3=4,\quad 11-7=4,\quad 15-11=4.$$

Vậy quy luật là "bắt đầu từ $3$, mỗi lần cộng thêm $4$". Hai số hạng tiếp theo là:
$$15+4=19,\qquad 19+4=23.$$

Vậy quy luật là "bắt đầu từ $3$, cộng thêm $4$", và hai số hạng tiếp theo là $19$ và $23$.

**Đáp số.** Bắt đầu từ $3$, cộng thêm $4$; hai số hạng tiếp theo là $19$ và $23$.
:::

:::exercise
Một dãy hình lặp lại: ngôi sao, chấm tròn, chấm tròn, ngôi sao, chấm tròn, chấm tròn, cứ thế tiếp tục.
a) Hình thứ $14$ là hình gì?
b) Trong $12$ hình đầu tiên có bao nhiêu ngôi sao?

::hint
**Kiến thức:** nhóm ngôi sao, chấm tròn, chấm tròn có $3$ hình; số dư khi chia cho $3$ cho biết vị trí trong nhóm.

**Gợi ý các bước:**
1. Viết $14$ dưới dạng $3\times\ldots+\ldots$.
2. Đếm xem $12$ hình gồm bao nhiêu nhóm trọn vẹn.

::solution
Mỗi nhóm gồm ngôi sao, chấm tròn, chấm tròn, nên có $3$ hình.

a) Ta có $14=3\times4+2$. Bốn nhóm đầu dùng hết $12$ hình, nên hình thứ $14$ là hình thứ $2$ của nhóm tiếp theo, tức là chấm tròn.

b) Ta có $12=3\times4$, nên $12$ hình đầu tiên vừa đủ $4$ nhóm. Mỗi nhóm có $1$ ngôi sao, nên có $4$ ngôi sao.

Vậy hình thứ $14$ là chấm tròn, và trong $12$ hình đầu tiên có $4$ ngôi sao.

**Đáp số.** a) Chấm tròn; b) $4$ ngôi sao.
:::

:::exercise
Người ta xếp que diêm thành các hình tam giác nối liền nhau thành một hàng. Một hình tam giác dùng $3$ que, hai hình tam giác dùng $5$ que, ba hình tam giác dùng $7$ que. Hỏi $8$ hình tam giác dùng bao nhiêu que diêm?

::hint
**Kiến thức:** mỗi hình tam giác mới dùng chung một cạnh với hình đứng trước.

**Gợi ý các bước:**
1. Tìm xem mỗi lần cộng thêm bao nhiêu que.
2. Cứ cộng tiếp cho đến khi đủ $8$ hình tam giác.

::solution
Bài giải

Mỗi hình tam giác mới dùng chung một cạnh với hình tam giác trước nó, nên chỉ cần thêm $2$ que. Quy luật là "bắt đầu từ $3$, mỗi lần cộng thêm $2$":
$$3,\ 5,\ 7,\ 9,\ 11,\ 13,\ 15,\ 17$$

Số hạng thứ $8$ là $17$, nên $8$ hình tam giác dùng $17$ que diêm.

**Kiểm tra.** Từ $1$ hình đến $8$ hình có $7$ bước: $3+2\times7=17$.

Vậy $8$ hình tam giác dùng $17$ que diêm.

**Đáp số.** $17$ que diêm.
:::

:::exercise
Mỗi ngày, Hà đọc $2$ trang sách tiếng Anh, còn Minh đọc $8$ trang. Lúc đầu cả hai bạn đều chưa đọc trang nào.
a) Viết số trang mỗi bạn đã đọc từ ngày $0$ đến ngày $4$ thành các cặp (Hà; Minh).
b) Số trang của Minh liên hệ thế nào với số trang của Hà?

::hint
**Kiến thức:** viết cả hai dãy, rồi so sánh hai số trong mỗi cặp.

**Gợi ý các bước:**
1. Hà: bắt đầu từ $0$, cộng thêm $2$. Minh: bắt đầu từ $0$, cộng thêm $8$.
2. Lấy số của Minh chia cho số của Hà ở vài cặp.

::solution
a) Số trang của Hà theo quy luật "bắt đầu từ $0$, cộng thêm $2$": $0; 2; 4; 6; 8$. Số trang của Minh theo quy luật "bắt đầu từ $0$, cộng thêm $8$": $0; 8; 16; 24; 32$. Các cặp số là:
$$(0; 0),\ (2; 8),\ (4; 16),\ (6; 24),\ (8; 32).$$

b) Ta có $8=4\times2$, $16=4\times4$, $24=4\times6$ và $32=4\times8$. Điều này đúng vì cả hai bắt đầu từ $0$, và mỗi ngày Minh đọc $8$ trang, gấp $4$ lần $2$ trang của Hà.

Vậy trong mỗi cặp, số trang của Minh gấp $4$ lần số trang của Hà.

**Đáp số.** a) $(0; 0), (2; 8), (4; 16), (6; 24), (8; 32)$; b) số trang của Minh gấp $4$ lần của Hà.
:::

:::exercise
Em hãy nhớ lại bài [số chẵn, số lẻ](lesson:odd-and-even-numbers). Dãy "bắt đầu từ $1$, mỗi lần cộng thêm $2$" là $1; 3; 5; \ldots$
a) Tìm số hạng thứ $10$.
b) Số $50$ có phải là một số hạng của dãy không? Vì sao?

::hint
**Kiến thức:** số lẻ cộng thêm $2$ vẫn là số lẻ.

**Gợi ý các bước:**
1. Từ số hạng thứ nhất đến số hạng thứ $10$ có $9$ bước, mỗi bước cộng $2$.
2. Xem các số hạng là số chẵn hay số lẻ.

::solution
a) Từ số hạng thứ nhất đến số hạng thứ $10$ có $9$ bước, mỗi bước cộng thêm $2$. Số hạng thứ $10$ là:
$$1+2\times9=19.$$

b) Số hạng đầu $1$ là số lẻ, mà số lẻ cộng thêm $2$ vẫn là số lẻ. Do đó mọi số hạng của dãy đều là số lẻ. Số $50$ là số chẵn, nên không thể là số hạng của dãy.

Vậy số hạng thứ $10$ là $19$, và $50$ không phải là số hạng của dãy vì mọi số hạng đều lẻ.

**Đáp số.** a) $19$; b) không, vì mọi số hạng đều là số lẻ.
:::

:::exercise Thử thách
Dãy A: bắt đầu từ $1$, mỗi lần cộng thêm $3$. Dãy B: bắt đầu từ $2$, mỗi lần cộng thêm $6$.
a) Viết $4$ cặp số đầu tiên (A; B).
b) Tìm cặp số thứ $8$ và cho biết hai số trong mỗi cặp liên hệ với nhau thế nào.

::hint
**Kiến thức:** so sánh cả số bắt đầu lẫn số được cộng thêm mỗi lần.

**Gợi ý các bước:**
1. Viết $4$ số hạng của mỗi dãy rồi ghép thành cặp.
2. Để ý rằng $2=2\times1$ và $6=2\times3$.

::solution
Bài giải

a) Dãy A là $1; 4; 7; 10$, dãy B là $2; 8; 14; 20$. Bốn cặp số đầu tiên là:
$$(1; 2),\ (4; 8),\ (7; 14),\ (10; 20).$$

b) Từ số hạng thứ nhất đến số hạng thứ $8$ có $7$ bước. Số hạng thứ $8$ của dãy A là $1+3\times7=22$, của dãy B là $2+6\times7=44$. Vậy cặp số thứ $8$ là $(22; 44)$.

Trong mỗi cặp, số của dãy B gấp $2$ lần số của dãy A. Lí do là dãy B bắt đầu từ $2=2\times1$, và mỗi bước cộng thêm $6=2\times3$. Vì thế số của B luôn gấp đôi số của A.

Vậy cặp số thứ $8$ là $(22; 44)$, và trong mỗi cặp, số thứ hai gấp $2$ lần số thứ nhất.

**Đáp số.** a) $(1; 2), (4; 8), (7; 14), (10; 20)$; b) $(22; 44)$; số của B luôn gấp $2$ lần số của A.
:::

## Kiểm tra mini

:::quiz
::mc TH
Trong dãy "bắt đầu từ $4$, mỗi lần cộng thêm $5$", số hạng thứ tư là
A. $24$.
B. $19$.
C. $20$.
D. $14$.
::key B
Các số hạng là $4; 9; 14; 19$. Phương án A cộng $5$ bốn lần thay vì ba lần, C lấy $4\times5$.

::mc TH
Các số hạng của dãy "bắt đầu từ $1$, mỗi lần cộng thêm $3$"
A. đều là số lẻ.
B. đều là số chẵn.
C. lần lượt lẻ, chẵn xen kẽ.
D. đều chia hết cho $3$.
::key C
Cộng số lẻ $3$ thì số lẻ thành số chẵn, số chẵn thành số lẻ: $1; 4; 7; 10; \ldots$

::mc VD
Một dãy hình lặp lại nhóm: hình tam giác, hình vuông, hình tròn. Hình thứ $10$ là
A. hình vuông.
B. hình tròn.
C. hình chữ nhật.
D. hình tam giác.
::key D
$10=3\times3+1$, nên hình thứ $10$ là hình đầu tiên của một nhóm: hình tam giác.

::mc VD
Dãy A: bắt đầu từ $0$, cộng thêm $5$. Dãy B: bắt đầu từ $0$, cộng thêm $10$. Câu nào đúng với mọi cặp (A; B)?
A. Số của B gấp $2$ lần số của A.
B. Số của B bằng số của A cộng $5$.
C. Số của B bằng số của A cộng $10$.
D. Số của A gấp $2$ lần số của B.
::key A
Các cặp là $(0; 0), (5; 10), (10; 20), \ldots$, mỗi bước $10=2\times5$, nên số của B luôn gấp đôi số của A.

::tf NB TH VD VD
Em xét dãy "bắt đầu từ $6$, mỗi lần cộng thêm $4$".
a) Số hạng thứ ba là $18$.
b) Tất cả các số hạng đều là số chẵn.
c) $30$ là một số hạng của dãy.
d) Số hạng thứ năm là $22$.
::key S Đ Đ Đ
a) Sai: các số hạng là $6; 10; 14; 18; \ldots$, nên số hạng thứ ba là $14$. b) Đúng: $6$ là số chẵn, cộng thêm $4$ vẫn là số chẵn. c) Đúng: $6; 10; 14; 18; 22; 26; 30$. d) Đúng: $6+4\times4=22$.

::sa TH
Trong dãy "bắt đầu từ $7$, mỗi lần cộng thêm $6$", số hạng thứ năm là bao nhiêu?
::key 31
Từ số hạng thứ nhất đến số hạng thứ năm có $4$ bước: $7+6\times4=31$.

::sa VD
Một chú ếch ngồi trên hòn đá số $2$ giữa ao. Mỗi lần nhảy, chú tiến thêm $3$ hòn đá. Sau $6$ lần nhảy, chú ếch ở hòn đá số mấy?
::key 20
Các hòn đá chú ếch đứng lần lượt là $2; 5; 8; 11; 14; 17; 20$, hay $2+3\times6=20$.
:::
