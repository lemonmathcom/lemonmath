---
title: Tìm số trung bình cộng
description: Em học cách tìm số trung bình cộng của nhiều số bằng cách lấy tổng chia cho số các số hạng, và dùng nó để giải bài toán chia đều.
minutes: 15
---

:::goals
- Hiểu số trung bình cộng là số chia đều cho tất cả các số.
- Tìm số trung bình cộng của hai, ba, bốn số bằng cách lấy tổng chia cho số các số hạng.
- Giải bài toán có lời văn về số trung bình cộng, kể cả tìm một số còn thiếu.
:::

Nam có $6$ viên bi, Lan có $8$ viên, còn Hà có $10$ viên. Nếu ba bạn gom hết bi lại rồi chia đều, em đoán mỗi bạn sẽ có bao nhiêu viên?

Muốn chia đều, trước hết em cần biết ba bạn có tất cả bao nhiêu viên bi. Em thử nghĩ xem mình sẽ dùng phép tính nào trước, phép tính nào sau nhé.

## Cùng khám phá

Em nhìn số bi của từng bạn. Ai có thể chuyển bớt bi cho ai để ba bạn có số bi bằng nhau?

- Hà có $10$ viên, Nam có $6$ viên. Hà cho Nam $2$ viên.
- Bây giờ Hà có $8$ viên, Nam có $8$ viên, Lan vẫn có $8$ viên.
Chỉ sau một lần chuyển, cả ba bạn đã có số bi bằng nhau.

Mỗi bạn có $8$ viên bi. Ta gọi $8$ là **số trung bình cộng** của $6$, $8$ và $10$. Trong câu chuyện này, số trung bình cộng cho biết mỗi bạn nhận được bao nhiêu viên bi khi chia đều.

Nếu có nhiều bạn, em có thể tính mà không cần chuyển từng viên. Cả nhóm có $6+8+10=24$ viên bi. Chia đều cho $3$ bạn, mỗi bạn nhận $24:3=8$ viên. Kết quả có giống lúc em chuyển bi không?

:::graph Trên trục số: ba số 6, 8, 10 và số trung bình cộng 8 nằm ở giữa
alt: Trục số từ 0 đến 14, đánh dấu các điểm 6, 8 và 10; đoạn từ 6 đến 10 có điểm 8 ở giữa
x: 0..14
y: -1..1
segment: (6, 0) (10, 0)
point: (6, 0) "6" below
point: (8, 0) "8" above
point: (10, 0) "10" below
:::

:::theorem Cách tìm số trung bình cộng
Muốn tìm số trung bình cộng của nhiều số, em làm hai bước:
1. Tính tổng của tất cả các số.
2. Chia tổng đó cho số các số hạng.
:::

Vì sao cách này đúng? Vì cộng lại là gom tất cả vào một đống, còn chia là đưa cho mỗi số một phần bằng nhau của đống ấy. Đó chính là chia đều, đúng như lúc nãy ta chuyển bi.

## Ví dụ

Ta thử với ba số nhỏ trước.

:::example Tính số trung bình cộng của $4$, $6$ và $8$
**Lời giải.** Có $3$ số, nên ta lấy tổng chia cho $3$:
$$(4+6+8):3=18:3=6.$$
Vậy số trung bình cộng của $4$, $6$ và $8$ là $6$.

![Trung bình cộng là chia đều. Giữ nguyên tổng 18 khối khi chuyển từ cột cao sang cột thấp.](/assets/img/lemonmath80/vi/LM-021-g4-finding-the-mean.svg)

:::

Lần này có bốn số. Khi đã cộng xong, em cần chia tổng cho bao nhiêu? Vì sao?

:::example Tính số trung bình cộng của $12$, $15$, $9$ và $16$
**Lời giải.** Có $4$ số, nên ta lấy tổng chia cho $4$:
$$(12+15+9+16):4=52:4=13.$$
Vậy số trung bình cộng là $13$.
:::

Cách này dùng được cả ngoài đời. Ta thử với chuyện các tổ đi trồng cây.

:::example Trồng cây
Bốn tổ trồng được số cây lần lượt là $7$, $9$, $5$ và $7$ cây. Hỏi trung bình mỗi tổ trồng được bao nhiêu cây?

**Lời giải.** "Trung bình mỗi tổ" nghĩa là chia đều cho $4$ tổ. Tổng số cây của cả bốn tổ, rồi chia cho $4$:
$$(7+9+5+7):4=28:4=7\ \text{(cây)}.$$
Vậy trung bình mỗi tổ trồng được $7$ cây.
:::

Nếu đã biết số trung bình cộng mà còn thiếu một số, em hãy làm ngược lại. Tìm tổng của tất cả các số rồi trừ đi tổng các số đã biết.

:::example Tìm số còn thiếu
Trung bình cộng của ba số là $9$. Hai trong ba số là $7$ và $12$. Tìm số thứ ba.

**Lời giải.** Ba số chia đều cho ra $9$, nên tổng ba số là $9\times3=27$. Hai số đã biết có tổng $7+12=19$. Số thứ ba bằng:
$$27-19=8.$$
Vậy số thứ ba là $8$.

**Kiểm tra.** $(7+12+8):3=27:3=9$. Đúng.
:::

:::diagram Sơ đồ đoạn thẳng: ba số có trung bình cộng là $9$
alt: Hai đoạn dài bằng nhau: đoạn trên gồm ba phần bằng nhau, mỗi phần ghi 9; đoạn dưới chia thành các phần ghi 7, 12 và dấu hỏi
point P1 0,1.6 ""
point P2 9,1.6 ""
point P3 9,2.4 ""
point P4 0,2.4 ""
polygon P1 P2 P3 P4
point P5 3,1.6 ""
point P6 3,2.4 ""
segment P5 P6
point P7 6,1.6 ""
point P8 6,2.4 ""
segment P7 P8
label 1.5,2 "9"
label 4.5,2 "9"
label 7.5,2 "9"
point P9 0,0 ""
point P10 2.333,0 ""
point P11 2.333,0.8 ""
point P12 0,0.8 ""
polygon P9 P10 P11 P12
point P13 2.333,0 ""
point P14 6.333,0 ""
point P15 6.333,0.8 ""
point P16 2.333,0.8 ""
polygon P13 P14 P15 P16
point P17 6.333,0 ""
point P18 9,0 ""
point P19 9,0.8 ""
point P20 6.333,0.8 ""
polygon P17 P18 P19 P20
label 1.167,0.4 "7"
label 4.333,0.4 "12"
label 7.667,0.4 "?"
label -2.1,2 "trung bình"
label -2.1,0.4 "ba số"
point P21 9,0 ""
point P22 9,2.4 ""
segment P21 P22 dashed
point P23 0,-0.45 ""
point P24 9,-0.45 ""
segment P23 P24
point P25 0,-0.45 ""
point P26 0,-0.2 ""
segment P25 P26
point P27 9,-0.45 ""
point P28 9,-0.2 ""
segment P27 P28
label 4.5,-1 "cùng tổng"
:::

Hai đoạn dài bằng nhau, vì ba số có trung bình cộng là $9$ thì có tổng bằng tổng của ba số $9$. Khi đã biết cả đoạn là $9\times3=27$, phần còn thiếu chính là phần còn lại sau khi em bớt đi $7$ và $12$.

:::warning Những lỗi em hay gặp
- **Quên chia.** **Dòng sai** số trung bình cộng của $6$, $8$, $10$ là $24$. **Vì sao?** $24$ mới chỉ là tổng, ta còn phải chia đều. **Sửa lại** $24:3=8$.
- **Chia sai số lần.** **Dòng sai** $(4+6+8):2=9$. **Vì sao?** Có $3$ số, nên phải chia cho $3$. **Sửa lại** $18:3=6$.
- **Quên đơn vị trong bài có lời văn.** Sai: "Đáp số: $7$". Đúng: "Đáp số: $7$ cây".
:::

## Thuật ngữ

:::terms
- số trung bình cộng | mean (average)
- tổng | sum (total)
- số hạng | value
- chia đều | share equally
- phép chia | division
- trục số | number line
- số còn thiếu | missing number
- sơ đồ đoạn thẳng | bar model
:::

## Tóm tắt

- Muốn tìm số trung bình cộng, em chia tổng thành các phần bằng nhau, mỗi số hạng ứng với một phần. Giá trị mỗi phần là số trung bình cộng.
- Em cộng các số rồi chia tổng cho số các số hạng.
- Ví dụ: $(4+6+8):3=18:3=6$.
- Biết số trung bình cộng và số các số hạng thì tổng bằng số trung bình cộng nhân số các số hạng.
- Bài toán có lời văn: nhớ ghi đơn vị.
Quay lại câu hỏi về bi của Nam, Lan và Hà: gộp lại rồi chia đều, ta biết ngay mỗi bạn có bao nhiêu viên. Em chỉ cần nhớ: cộng trước, chia sau. Giờ em thử sức với phần luyện tập nhé.

Số trung bình cộng cho biết các số "chia đều" thì mỗi phần được bao nhiêu. Em cộng tất cả lại rồi chia cho số các số hạng nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Em đếm xem có bao nhiêu số hạng. Tổng cần chia thành bao nhiêu phần bằng nhau?

:::exercise
Tìm số trung bình cộng của $5$, $7$ và $9$.

::hint
**Kiến thức:** số trung bình cộng bằng tổng chia cho số các số hạng.

**Gợi ý các bước:**
1. Tính tổng ba số.
2. Vì sao em chia tổng cho $3$?

::solution
Muốn tìm số trung bình cộng của nhiều số, ta tính tổng các số đó rồi chia cho số các số hạng.

Tổng của ba số $5$, $7$ và $9$ là $5+7+9=21$. Có $3$ số nên ta chia tổng cho $3$:
$$(5+7+9):3=21:3=7.$$

Vậy số trung bình cộng của $5$, $7$ và $9$ là $7$.

**Đáp số.** $7$.
:::

:::exercise
Tìm số trung bình cộng của $10$, $20$, $30$ và $40$.

::hint
**Kiến thức:** có bao nhiêu số thì chia tổng cho bấy nhiêu.

**Gợi ý các bước:**
1. Tính tổng bốn số.
2. Lần này có bốn số, em chia tổng cho $4$.

::solution
Muốn tìm số trung bình cộng của nhiều số, ta tính tổng các số đó rồi chia cho số các số hạng.

Tổng của bốn số $10$, $20$, $30$ và $40$ là $10+20+30+40=100$. Có $4$ số nên ta chia tổng cho $4$:
$$(10+20+30+40):4=100:4=25.$$

Vậy số trung bình cộng của $10$, $20$, $30$ và $40$ là $25$.

**Đáp số.** $25$.
:::

:::exercise
Em hãy nhớ lại bài chia cho số có hai chữ số: tính $156:12$. Từ đó cho biết trung bình cộng của $12$ số có tổng bằng $156$ là bao nhiêu.

::hint
**Kiến thức:** số trung bình cộng bằng tổng chia cho số các số hạng.

**Gợi ý các bước:**
1. Tính $156:12$ rồi kiểm tra bằng phép nhân $12\times13$.
2. $12$ số có tổng $156$ thì trung bình cộng là $156:12$.

::solution
Tính $156:12$. Ta nhẩm: $12\times13=156$, nên
$$156:12=13.$$

*Thử lại.* $13\times12=156$. Đúng.

Muốn tìm số trung bình cộng của $12$ số, ta lấy tổng của $12$ số đó chia cho $12$. Tổng của $12$ số đã cho là $156$, nên số trung bình cộng của chúng là $156:12=13$.

Vậy $156:12=13$ và trung bình cộng của $12$ số có tổng bằng $156$ là $13$.

**Đáp số.** $13$.
:::

:::exercise
Ba số có tổng bằng $45$. Tìm số trung bình cộng của ba số đó.

::hint
**Kiến thức:** đề đã cho tổng, em chỉ cần chia cho số các số hạng.

**Gợi ý các bước:**
1. Có bao nhiêu số?
2. Chia $45$ cho số các số hạng.

::solution
Muốn tìm số trung bình cộng của ba số, ta lấy tổng của ba số đó chia cho $3$.

Tổng của ba số là $45$, nên số trung bình cộng của ba số đó là:
$$45:3=15.$$

Vậy số trung bình cộng của ba số đó là $15$.

**Đáp số.** $15$.
:::

:::exercise
Hai bạn gộp $20$ viên bi và $36$ viên bi rồi chia đều cho nhau. Mỗi bạn được bao nhiêu viên bi? Vì sao phải chia cho $2$?

::hint
**Kiến thức:** chia đều cho bao nhiêu bạn thì chia tổng cho số bạn đó.

**Gợi ý các bước:**
1. Có bao nhiêu bạn cùng chia bi?
2. Tính tổng số bi, rồi chia cho số bạn.

::solution
Bài giải

Tổng số bi của hai bạn là:
$$20+36=56\ \text{(viên)}$$

Chia đều số bi đó cho hai bạn nghĩa là mỗi bạn được số bi bằng nhau. Vì có $2$ bạn nên ta phải chia tổng số bi cho $2$.

Mỗi bạn được số viên bi là:
$$56:2=28\ \text{(viên)}$$

Vậy mỗi bạn được $28$ viên bi; ta phải chia cho $2$ vì có $2$ bạn chia đều số bi.

**Đáp số.** $28$ viên bi.
:::

:::exercise
Mai làm bài: "Số trung bình cộng của $4$, $8$, $6$, $10$: tổng là $28$, chia cho $3$ không hết nên không có số trung bình cộng." Bạn Mai sai ở đâu? Hãy làm lại cho đúng.

::hint
**Kiến thức:** chia tổng cho số các số hạng.

**Gợi ý các bước:**
1. Mai đã đếm đủ các số hạng chưa?
2. Chia tổng cho số đó.

::solution
Muốn tìm số trung bình cộng của nhiều số, ta lấy tổng các số đó chia cho số các số hạng.

Ở đây có $4$ số là $4$, $8$, $6$ và $10$, không phải $3$ số. Mai đã chia tổng cho $3$ nên chia sai; ta phải chia tổng cho $4$.

Làm lại cho đúng:
$$(4+8+6+10):4=28:4=7.$$

Vậy Mai sai ở chỗ chia tổng cho $3$ thay vì chia cho $4$; số trung bình cộng đúng của $4$, $8$, $6$, $10$ là $7$.

**Đáp số.** $7$.
:::

:::exercise
Nhiệt độ lúc trưa trong năm ngày liền: Thứ Hai $22$ độ, Thứ Ba $24$ độ, Thứ Tư $25$ độ, Thứ Năm $23$ độ, Thứ Sáu $26$ độ.
a) Tìm nhiệt độ trung bình của năm ngày.
b) Những ngày nào có nhiệt độ cao hơn mức trung bình?

::hint
**Kiến thức:** nhiệt độ trung bình là số trung bình cộng của năm số.

**Gợi ý các bước:**
1. Tính tổng, chia cho $5$.
2. So sánh nhiệt độ từng ngày với nhiệt độ trung bình.

::solution
Bài giải

a) Tổng nhiệt độ của năm ngày là:
$$22+24+25+23+26=120\ \text{(độ)}$$

Nhiệt độ trung bình của năm ngày là:
$$120:5=24\ \text{(độ)}$$

b) Ta so sánh nhiệt độ của từng ngày với mức trung bình $24$ độ:

- Thứ Hai: $22<24$;
- Thứ Ba: $24=24$;
- Thứ Tư: $25>24$;
- Thứ Năm: $23<24$;
- Thứ Sáu: $26>24$.

Các ngày có nhiệt độ lớn hơn $24$ độ là Thứ Tư ($25$ độ) và Thứ Sáu ($26$ độ). Thứ Ba có nhiệt độ bằng mức trung bình nên không cao hơn.

Vậy nhiệt độ trung bình của năm ngày là $24$ độ; các ngày có nhiệt độ cao hơn mức trung bình là Thứ Tư và Thứ Sáu.

**Đáp số.** a) $24$ độ; b) Thứ Tư và Thứ Sáu.
:::

:::exercise Thử thách
Trung bình cộng của bốn số là $15$. Ba trong bốn số là $12$, $18$ và $20$. Tìm số thứ tư.

::hint
**Kiến thức:** tổng bằng số trung bình cộng nhân số các số hạng.

**Gợi ý các bước:**
1. Tính tổng bốn số: $15\times4$.
2. Trừ đi tổng ba số đã biết để tìm số còn thiếu.

::solution
Bài giải

Số trung bình cộng của bốn số bằng tổng của bốn số đó chia cho $4$, nên tổng của bốn số bằng số trung bình cộng nhân với $4$.

Tổng của bốn số là:
$$15\times4=60$$

Tổng của ba số đã biết là:
$$12+18+20=50$$

Số thứ tư là:
$$60-50=10$$

*Kiểm tra.* $(12+18+20+10):4=60:4=15$. Đúng.

Vậy số thứ tư là $10$.

**Đáp số.** $10$.
:::

## Kiểm tra mini

:::quiz
::mc TH
Số trung bình cộng của $6$, $8$ và $10$ là
A. $24$.
B. $12$.
C. $8$.
D. $6$.
::key C
$(6+8+10):3=24:3=8$. Phương án A là quên chia, B là chia cho $2$.

::mc NB
Cách đúng để tìm số trung bình cộng của $5$, $7$, $9$ và $11$ là
A. $(5+7+9+11):3$.
B. $(5+7+9+11):4$.
C. $5+7+9+11$.
D. $(5+11):4$.
::key B
Có $4$ số nên chia tổng cho $4$. Phương án A chia sai số lần, C quên chia.

::mc TH
Trung bình cộng của ba số là $9$. Tổng ba số đó là
A. $3$.
B. $12$.
C. $27$.
D. $9$.
::key C
Tổng bằng $9\times3=27$. Phương án B là lấy $9+3$ nhầm với phép nhân.

::mc VD
Ba ngày cửa hàng bán $18$, $24$, $21$ hộp bánh. Trung bình mỗi ngày bán bao nhiêu hộp?
A. $63$ hộp.
B. $21$ hộp.
C. $7$ hộp.
D. $24$ hộp.
::key B
$(18+24+21):3=63:3=21$. Phương án A là quên chia, C là chia thêm một lần nữa.

::tf NB TH NB TH
Em xét ba số $4$, $6$, $8$.
a) Tổng ba số là $18$.
b) Số trung bình cộng là $6$.
c) Số trung bình cộng bằng tổng chia cho $2$.
d) Ba số $6$, $6$, $6$ có cùng số trung bình cộng với ba số trên.
::key Đ Đ S Đ
a) Đúng: $4+6+8=18$. b) Đúng: $18:3=6$. c) Sai: phải chia cho $3$. d) Đúng: $(6+6+6):3=6$.

::sa TH
Tìm số trung bình cộng của $12$, $14$, $16$ và $18$.
::key 15
$(12+14+16+18):4=60:4=15$.

::sa TH
Trung bình cộng của $5$ số là $8$. Tổng của $5$ số đó là bao nhiêu?
::key 40
Tổng bằng $8\times5=40$.

::sa TH
Giờ ra chơi, Khoa tâng cầu bốn lượt, được lần lượt $14$, $18$, $15$ và $21$ lần. Hỏi trung bình mỗi lượt Khoa tâng được bao nhiêu lần?
::key 17
Trung bình mỗi lượt Khoa tâng được $(14+18+15+21):4=68:4=17$ (lần).
:::
