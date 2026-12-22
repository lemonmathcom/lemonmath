---
title: Biểu đồ cột
description: Em học cách đọc biểu đồ cột: đọc số liệu của từng cột, so sánh các cột, tìm cột cao nhất và thấp nhất, rồi tính tổng và hiệu.
minutes: 15
---

:::goals
- Biết các phần của biểu đồ cột: cột, trục ngang, trục dọc.
- Đọc được số liệu của từng cột, tìm cột cao nhất và thấp nhất.
- So sánh các cột bằng phép trừ, tính tổng và trung bình cộng từ biểu đồ.
:::

Thư viện lớp ghi lại số sách các bạn mượn mỗi ngày rồi vẽ biểu đồ cột. Em thử nhìn lướt qua xem ngày nào các bạn mượn nhiều sách nhất, ngày nào ít nhất nhé.

Khi đọc một dãy số liệu dài, em có thể phải dò từng số để tìm số lớn nhất. Nếu mỗi số được biểu diễn bằng một cột, em chỉ cần so sánh chiều cao các cột. Em thử xem nhé.

## Cùng khám phá

Em hãy quan sát biểu đồ số sách các bạn mượn từng ngày trong tuần.

:::diagram Số quyển sách mượn mỗi ngày trong tuần
alt: Biểu đồ cột có năm cột ứng với T2 đến T6, cao lần lượt 6, 10, 8, 12 và 4; trục dọc ghi các số 2, 4, đến 12
point P1 1,0 ""
point P2 2,0 ""
point P3 2,6 ""
point P4 1,6 ""
point P5 3,0 ""
point P6 4,0 ""
point P7 4,10 ""
point P8 3,10 ""
point P9 5,0 ""
point P10 6,0 ""
point P11 6,8 ""
point P12 5,8 ""
point P13 7,0 ""
point P14 8,0 ""
point P15 8,12 ""
point P16 7,12 ""
point P17 9,0 ""
point P18 10,0 ""
point P19 10,4 ""
point P20 9,4 ""
polygon P1 P2 P3 P4
polygon P5 P6 P7 P8
polygon P9 P10 P11 P12
polygon P13 P14 P15 P16
polygon P17 P18 P19 P20
grid
label 1.5,-0.8 "T2"
label 1.5,6.6 "6"
label 3.5,-0.8 "T3"
label 3.5,10.6 "10"
label 5.5,-0.8 "T4"
label 5.5,8.6 "8"
label 7.5,-0.8 "T5"
label 7.5,12.6 "12"
label 9.5,-0.8 "T6"
label 9.5,4.6 "4"
label 0.3,2 "2"
label 0.3,4 "4"
label 0.3,6 "6"
label 0.3,8 "8"
label 0.3,10 "10"
label 0.3,12 "12"
:::

- Nhìn dưới mỗi cột, em sẽ thấy tên một ngày trong tuần. T2 là Thứ Hai, T3 là Thứ Ba, và cứ thế.
- Số trên đỉnh cột cho biết số quyển sách đã mượn trong ngày. Chẳng hạn, cột Thứ Hai ghi $6$.
- Các số $2, 4, 6, \ldots, 12$ dọc mép trái cho em biết mỗi vạch ứng với bao nhiêu quyển sách.

Cột nào cao hơn thì số quyển sách nhiều hơn. Cột Thứ Năm cao nhất, ghi $12$. Cột Thứ Sáu thấp nhất, ghi $4$. Vậy Thứ Năm mượn nhiều nhất, Thứ Sáu ít nhất. Câu hỏi đầu bài đã có lời đáp, mà ta chỉ cần so độ cao các cột.

:::definition Biểu đồ cột
**Biểu đồ cột** dùng các cột có chiều rộng bằng nhau để biểu diễn số liệu. **Trục ngang** cho biết các đối tượng (ví dụ các ngày). **Trục dọc** cho biết số liệu. Cột càng cao thì số liệu càng lớn.
:::

Trước khi đọc số liệu, em xem tên biểu đồ và tên hai trục để biết các cột biểu diễn điều gì. Tiếp theo, em kiểm tra xem mỗi vạch chia ứng với bao nhiêu đơn vị rồi mới nhìn lên đỉnh cột. Vì sao cần kiểm tra? Hai biểu đồ có thể dùng những thang chia khác nhau.

## Ví dụ

Em hãy chọn một ngày rồi đọc số ghi trên đỉnh cột của ngày đó.

:::example Đọc biểu đồ
Dùng biểu đồ trên. Hỏi: a) Thứ Ba các bạn mượn bao nhiêu quyển? b) Ngày nào mượn nhiều nhất, bao nhiêu quyển? c) Ngày nào mượn ít nhất?

**Lời giải.** Ta nhìn số ghi trên đỉnh mỗi cột:

a) Cột Thứ Ba ghi $10$, nên các bạn mượn $10$ quyển.

b) Cột cao nhất là cột Thứ Năm, ghi $12$. Vậy Thứ Năm mượn nhiều nhất, $12$ quyển.

c) Cột thấp nhất là cột Thứ Sáu. Vậy Thứ Sáu mượn ít nhất, $4$ quyển.
:::

Đọc được từng cột rồi, ta có thể hỏi một cột hơn cột kia bao nhiêu. Câu hỏi "hơn bao nhiêu" luôn dùng phép trừ.

:::example So sánh hai cột
Thứ Năm các bạn mượn nhiều hơn Thứ Hai bao nhiêu quyển?

**Lời giải.** Thứ Năm mượn $12$ quyển, Thứ Hai mượn $6$ quyển. Muốn biết nhiều hơn bao nhiêu, ta lấy số lớn trừ số bé:
$$12-6=6\ \text{(quyển)}.$$
Vậy Thứ Năm mượn nhiều hơn Thứ Hai $6$ quyển.
:::

Ta cũng có thể gộp tất cả các cột lại. Cộng chúng thì được tổng, chia tổng cho số ngày thì được trung bình cộng.

:::example Cả tuần
Cả tuần các bạn mượn tất cả bao nhiêu quyển? Trung bình mỗi ngày mượn bao nhiêu quyển?

**Lời giải.** Cộng số quyển của cả năm ngày:
$$6+10+8+12+4=40\ \text{(quyển)}.$$
Trung bình mỗi ngày là tổng chia cho số ngày:
$$40:5=8\ \text{(quyển)}.$$
Vậy cả tuần mượn $40$ quyển, trung bình mỗi ngày $8$ quyển.
:::

Có khi đề không hỏi một cột mà hỏi những cột nào thoả một điều kiện. Khi đó ta xét lần lượt từng cột.

:::example Hơn $7$ quyển
Những ngày nào các bạn mượn nhiều hơn $7$ quyển?

**Lời giải.** Ta so sánh số trên đỉnh từng cột với $7$: Thứ Hai $6<7$; Thứ Ba $10>7$; Thứ Tư $8>7$; Thứ Năm $12>7$; Thứ Sáu $4<7$.

Vậy các ngày mượn nhiều hơn $7$ quyển là Thứ Ba, Thứ Tư và Thứ Năm.
:::

:::warning Những lỗi em hay gặp
- **Đọc nhầm cột.** **Dòng sai** nhìn cột Thứ Tư rồi đọc số của cột Thứ Ba. **Vì sao?** Mỗi cột ứng với đúng một ngày. **Sửa lại** Đọc số ngay trên đỉnh cột của ngày cần tìm.
- **Cộng thay vì trừ khi so sánh.** **Dòng sai** Thứ Năm hơn Thứ Hai là $12+6=18$ quyển. **Vì sao?** "hơn bao nhiêu" là hiệu của hai số. **Sửa lại** $12-6=6$.
- **Bỏ sót một cột khi tính tổng.** **Dòng sai** $6+10+8+12=36$. **Vì sao?** Quên cột Thứ Sáu. **Sửa lại** $6+10+8+12+4=40$.
Những lỗi này đều do làm vội. Em đọc chậm một nhịp và đếm lại các cột là tránh được.
:::

## Thuật ngữ

:::terms
- biểu đồ cột | bar chart
- cột | bar
- trục ngang | horizontal axis
- trục dọc | vertical axis
- vạch chia | scale mark
- so sánh | compare
- số liệu | data value
:::

## Tóm tắt

- Trên biểu đồ cột, cột càng cao thì giá trị mà cột ấy biểu diễn càng lớn.
- Em đọc tên các đối tượng trên trục ngang và các giá trị trên trục dọc.
- Nếu có số ghi trên đỉnh cột, em có thể đọc ngay giá trị đó.
- Muốn biết hai giá trị hơn kém nhau bao nhiêu, em lấy số lớn trừ số bé.
- Cộng các giá trị để tìm tổng. Muốn tìm số trung bình cộng, em chia tổng cho số cột.
Vậy ngày nào cột cao nhất thì mượn nhiều nhất, ngày nào cột thấp nhất thì mượn ít nhất. Em chỉ cần nhớ: muốn đọc biểu đồ cột, hãy nhìn đỉnh cột. Làm thêm vài bài luyện tập, em sẽ thấy quen ngay.

Biểu đồ cột cho em thấy ngay cột nào cao nhất và thấp nhất. Em nhớ đọc tên trục và đơn vị trước khi trả lời nhé.

## Luyện tập

Các bài dưới đây dùng biểu đồ trong bài học (số quyển sách mượn: T2 $6$, T3 $10$, T4 $8$, T5 $12$, T6 $4$) hoặc mô tả biểu đồ bằng lời. Em cứ thong thả, tự làm trước, rồi mới bấm xem lời giải để đối chiếu.

**Gợi ý cho bài đầu.** Cột thấp nhất ứng với ngày nào?

:::exercise
Ngày nào các bạn mượn ít nhất, và mượn bao nhiêu quyển?

::hint
**Kiến thức:** cột thấp nhất ứng với số liệu bé nhất.

**Gợi ý các bước:**
1. Em thấy cột nào thấp nhất?
2. Đọc số trên đỉnh cột.

::solution
Để biết ngày nào mượn ít nhất, ta tìm cột thấp nhất trong biểu đồ vì cột càng thấp thì số quyển mượn càng ít.

Cột thấp nhất là cột Thứ Sáu, ghi $4$.

Vậy ngày mượn ít nhất là Thứ Sáu, với $4$ quyển.

**Đáp số.** Thứ Sáu, $4$ quyển.
:::

:::exercise
Thứ Ba các bạn mượn nhiều hơn Thứ Sáu bao nhiêu quyển?

::hint
**Kiến thức:** hơn bao nhiêu thì lấy số lớn trừ số bé.

**Gợi ý các bước:**
1. Hai cột Thứ Ba và Thứ Sáu ghi những số nào?
2. Lấy số lớn trừ số bé.

::solution
Bài giải

Từ biểu đồ, Thứ Ba mượn $10$ quyển và Thứ Sáu mượn $4$ quyển. Muốn biết Thứ Ba mượn nhiều hơn Thứ Sáu bao nhiêu quyển, ta làm phép trừ.

Số quyển Thứ Ba mượn nhiều hơn Thứ Sáu là:
$$10-4=6\ \text{(quyển)}.$$

Vậy Thứ Ba mượn nhiều hơn Thứ Sáu $6$ quyển.

**Đáp số.** $6$ quyển.
:::

:::exercise
Em hãy nhớ lại bài trước: viết dãy số liệu của biểu đồ theo thứ tự các ngày từ Thứ Hai đến Thứ Sáu, rồi sắp xếp từ bé đến lớn.

::hint
**Kiến thức:** dãy số liệu viết theo thứ tự đề cho; sắp xếp phải viết đủ mọi số.

**Gợi ý các bước:**
1. Em đọc từ trái sang phải, mỗi cột ghi lại một số.
2. Sắp xếp các số từ bé đến lớn.

::solution
Ta đọc số liệu ở từng cột, theo thứ tự các ngày từ Thứ Hai đến Thứ Sáu. Dãy số liệu là $6, 10, 8, 12, 4$.

Để sắp xếp từ bé đến lớn, ta so sánh các số: số bé nhất là $4$, rồi đến $6$, $8$, $10$ và số lớn nhất là $12$. Ta có
$$4<6<8<10<12.$$

Vậy dãy số liệu theo thứ tự các ngày là $6, 10, 8, 12, 4$; sắp xếp từ bé đến lớn là $4, 6, 8, 10, 12$.

**Đáp số.** $6, 10, 8, 12, 4$; sắp xếp: $4, 6, 8, 10, 12$.
:::

:::exercise
Ngày nào các bạn mượn số quyển đúng gấp đôi ngày Thứ Sáu?

::hint
**Kiến thức:** gấp đôi nghĩa là nhân với $2$.

**Gợi ý các bước:**
1. Lấy số sách mượn vào Thứ Sáu nhân với $2$.
2. Tìm ngày có số quyển đó.

::solution
Thứ Sáu mượn $4$ quyển. Số quyển gấp đôi Thứ Sáu là:
$$4\times2=8\ \text{(quyển)}.$$

Ta tìm cột ghi $8$ trong biểu đồ. Đó là cột Thứ Tư.

Vậy ngày mượn số quyển đúng gấp đôi Thứ Sáu là Thứ Tư.

**Đáp số.** Thứ Tư.
:::

:::exercise
Biểu đồ cột cho số bạn thích môn thể thao: cột bóng đá cao $12$, cột bơi $8$, cột cầu lông $6$, cột cờ vua $4$. Muốn biết tổng số bạn được hỏi, ta làm phép tính gì? Vì sao? Tính kết quả.

![Biểu đồ cột số bạn thích bóng đá, bơi, cầu lông và cờ vua](/assets/img/g4/g4-bar-charts-01-vi.svg)

::hint
**Kiến thức:** mỗi cột là số bạn của một môn; mỗi bạn chỉ chọn một môn.

**Gợi ý các bước:**
1. Nếu mỗi bạn chỉ chọn một môn, em cần gộp hay so sánh các nhóm?
2. Cộng các số trên đỉnh cột.

::solution
Bài giải

Chiều cao mỗi cột cho biết số bạn thích môn thể thao đó. Muốn biết tổng số bạn được hỏi, ta gộp số bạn của cả bốn môn lại, tức là làm phép cộng.

Tổng số bạn được hỏi là:
$$12+8+6+4=30\ \text{(bạn)}.$$

Vậy ta làm phép cộng và có tất cả $30$ bạn được hỏi.

**Đáp số.** Phép cộng; $30$ bạn.
:::

:::exercise
Hà nói: "Thứ Năm mượn $12$ quyển, Thứ Sáu mượn $4$ quyển, nên Thứ Năm mượn nhiều hơn Thứ Sáu là $12+4=16$ quyển." Hà sai ở đâu? Hãy làm lại cho đúng.

::hint
**Kiến thức:** "nhiều hơn bao nhiêu" là hiệu của hai số.

**Gợi ý các bước:**
1. Hà đã tìm tổng hay tìm hiệu?
2. Làm lại bằng phép tính đúng.

::solution
Hà sai ở chỗ dùng phép cộng. Câu hỏi là "nhiều hơn bao nhiêu quyển", tức là so sánh hai số, nên phải dùng phép trừ lấy số lớn trừ đi số bé. Phép cộng $12+4=16$ chỉ cho biết cả hai ngày mượn tất cả bao nhiêu quyển.

Làm lại cho đúng: số quyển Thứ Năm mượn nhiều hơn Thứ Sáu là
$$12-4=8\ \text{(quyển)}.$$

Vậy Hà sai vì dùng phép cộng thay cho phép trừ; Thứ Năm mượn nhiều hơn Thứ Sáu $8$ quyển.

**Đáp số.** $8$ quyển.
:::

:::exercise
Biểu đồ cột cho số cây trồng của bốn lớp, mỗi vạch ứng với $5$ cây: lớp $4$A cao $5$ vạch, lớp $4$B cao $6$ vạch, lớp $4$C cao $4$ vạch, lớp $4$D cao $5$ vạch.
a) Mỗi lớp trồng bao nhiêu cây?
b) Lớp nhiều nhất trồng hơn lớp ít nhất bao nhiêu cây?
c) Trung bình mỗi lớp trồng bao nhiêu cây?

![Biểu đồ cột số cây trồng của các lớp 4A, 4B, 4C, 4D, mỗi vạch lưới ứng với 5 cây](/assets/img/g4/g4-bar-charts-02.svg)

::hint
**Kiến thức:** số cây bằng số vạch nhân $5$.

**Gợi ý các bước:**
1. Mỗi vạch ứng với $5$ cây. Mỗi lớp trồng bao nhiêu cây?
2. Lấy số lớn nhất trừ số bé nhất.
3. Cộng bốn số rồi chia cho $4$.

::solution
a) Mỗi vạch ứng với $5$ cây, nên số cây của mỗi lớp bằng số vạch nhân với $5$:
$$4\text{A}: 5\times5=25;\quad 4\text{B}: 6\times5=30;\quad 4\text{C}: 4\times5=20;\quad 4\text{D}: 5\times5=25\ \text{(cây)}.$$

b) Lớp trồng nhiều nhất là lớp $4$B với $30$ cây; lớp trồng ít nhất là lớp $4$C với $20$ cây. Số cây lớp nhiều nhất trồng hơn lớp ít nhất là:
$$30-20=10\ \text{(cây)}.$$

c) Trung bình mỗi lớp trồng được số cây bằng tổng số cây chia cho số lớp. Tổng số cây của bốn lớp là $25+30+20+25=100$ (cây). Do đó
$$(25+30+20+25):4=100:4=25\ \text{(cây)}.$$

Vậy các lớp $4$A, $4$B, $4$C, $4$D lần lượt trồng $25$, $30$, $20$, $25$ cây; lớp nhiều nhất trồng hơn lớp ít nhất $10$ cây; trung bình mỗi lớp trồng $25$ cây.

**Đáp số.** a) $25$, $30$, $20$, $25$ cây; b) $10$ cây; c) $25$ cây.
:::

:::exercise Thử thách
Biểu đồ có ba cột A, B, C. Cột C cao $5$. Cột B cao hơn cột C là $3$. Cột A cao hơn cột B là $4$. Hỏi chiều cao mỗi cột và tổng chiều cao ba cột.

::hint
**Kiến thức:** cao hơn bao nhiêu thì cộng thêm bấy nhiêu.

**Gợi ý các bước:**
1. Biết chiều cao cột C, em tìm chiều cao cột B thế nào?
2. Tìm cột A từ cột B.
3. Cộng chiều cao của cả ba cột.

::solution
Cột C cao $5$.

Cột B cao hơn cột C là $3$ nên chiều cao cột B là:
$$5+3=8.$$

Cột A cao hơn cột B là $4$ nên chiều cao cột A là:
$$8+4=12.$$

Tổng chiều cao ba cột là:
$$12+8+5=25.$$

*Kiểm tra.* $12-8=4$ và $8-5=3$. Đúng.

Vậy cột A cao $12$, cột B cao $8$, cột C cao $5$ và tổng chiều cao ba cột là $25$.

**Đáp số.** A cao $12$, B cao $8$, C cao $5$; tổng $25$.
:::

## Kiểm tra mini

Các câu dưới đây dùng biểu đồ số quyển sách mượn trong bài (T2 $6$, T3 $10$, T4 $8$, T5 $12$, T6 $4$). Em nhìn kĩ đỉnh từng cột trước khi chọn đáp án.

:::quiz
::mc NB
Cột cao nhất của biểu đồ cột ứng với
A. số liệu nhỏ nhất.
B. số liệu lớn nhất.
C. số liệu đầu tiên.
D. tổng các số liệu.
::key B
Cột càng cao thì số liệu càng lớn. Phương án C là lỗi chọn cột bên trái nhất.

::mc NB
Thứ Tư các bạn mượn bao nhiêu quyển sách?
A. $6$ quyển.
B. $10$ quyển.
C. $8$ quyển.
D. $12$ quyển.
::key C
Cột Thứ Tư ghi $8$. Phương án B là số của ngày Thứ Ba bên cạnh.

::mc TH
Thứ Năm mượn nhiều hơn Thứ Hai bao nhiêu quyển?
A. $18$ quyển.
B. $8$ quyển.
C. $12$ quyển.
D. $6$ quyển.
::key D
$12-6=6$. Phương án A là lấy $12+6$, nhầm sang phép cộng.

::mc TH
Cả tuần các bạn mượn tất cả bao nhiêu quyển?
A. $40$ quyển.
B. $8$ quyển.
C. $12$ quyển.
D. $36$ quyển.
::key A
$6+10+8+12+4=40$. Phương án D bỏ sót cột Thứ Sáu, B là trung bình mỗi ngày.

::tf NB NB TH TH
Em xét biểu đồ số quyển sách mượn.

<img src="/assets/question-bank-figures/bank-books.svg" alt="Số sách mượn từ thứ Hai đến thứ Sáu lần lượt là 6, 10, 8, 12 và 4 quyển" width="460">

a) Thứ Ba mượn $10$ quyển.
b) Thứ Sáu là ngày mượn ít nhất.
c) Có $3$ ngày mượn nhiều hơn $8$ quyển.
d) Bốn ngày từ Thứ Hai đến Thứ Năm mượn tất cả $36$ quyển.
::key Đ Đ S Đ
a) Đúng. b) Đúng: cột Thứ Sáu thấp nhất. c) Sai: chỉ Thứ Ba ($10$) và Thứ Năm ($12$) nhiều hơn $8$, tức $2$ ngày. d) Đúng: $6+10+8+12=36$.

::sa TH
Thứ Ba mượn nhiều hơn Thứ Sáu bao nhiêu quyển?
::key 6
$10-4=6$.

::sa VD
Trung bình mỗi ngày trong tuần các bạn mượn bao nhiêu quyển?
::key 8
$(6+10+8+12+4):5=40:5=8$.
:::
