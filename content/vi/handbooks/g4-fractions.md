---
title: "Phân số và các phép tính với phân số"
slug: phan-so-lop-4
grade: 4
chapter: g4-fractions
chapters: [g4-fractions, g4-add-subtract-fractions, g4-multiply-divide-fractions]
description: "Toán lớp 4: hiểu, rút gọn, so sánh phân số; cộng, trừ, nhân, chia phân số và tìm phân số của một số, kèm 10 bài có lời giải."
---

## Mở đầu

Hôm sinh nhật Lan, mẹ cắt chiếc bánh tròn thành $8$ phần bằng nhau. Lan vốn rất mê bánh nên vui vẻ ăn liền $3$ phần, tức là ăn $\dfrac38$ chiếc bánh. Bạn Nam thì bảo chỉ muốn ăn "một phần tư cái bánh thôi", nên Nam ăn $\dfrac14$ chiếc bánh. Vậy ai ăn nhiều bánh hơn, Lan hay Nam? Và trên đĩa còn lại bao nhiêu phần của chiếc bánh để dành cho bố?

Phân số sinh ra chính là để trả lời những câu hỏi như thế: nhờ phân số, ta nói được thật chính xác về các phần của một cái toàn thể, dù đó là chiếc bánh, sợi dây, một lớp học hay một giờ đồng hồ. Trong cuốn cẩm nang này, ta sẽ đi từng bước nhẹ nhàng, từ ý nghĩa của phân số, qua rút gọn và so sánh, đến bốn phép tính, để khi đọc đến cuối, câu hỏi về chiếc bánh sẽ trở nên dễ dàng như trở bàn tay.

:::tip Gửi bố mẹ
Phân số trước hết được hiểu bằng đôi tay, rồi mới đến trang giấy. Bố mẹ hãy cùng con gấp một tờ giấy thành hai phần, bốn phần, tám phần bằng nhau, cắt một chiếc bánh pizza hay một quả cam thành các phần đều nhau, và hỏi con những câu như "Một phần ba lớn hơn hay bé hơn một phần tư?". Hãy để con tự giải thích bằng lời của mình; lời giải thích ấy quý hơn nhiều so với việc làm nhanh.
:::

## Kiến thức cần nhớ

:::definition Phân số
Chia một cái toàn thể thành $b$ phần bằng nhau rồi lấy $a$ phần: phần lấy đi được viết là **phân số** $\dfrac{a}{b}$. Số $a$ viết trên gạch ngang là **tử số**, số $b$ viết dưới gạch ngang là **mẫu số**; mẫu số luôn khác $0$.
:::

:::theorem Phân số và phép chia số tự nhiên
Thương của phép chia một số tự nhiên cho một số tự nhiên khác $0$ có thể viết thành một phân số: $a:b=\dfrac{a}{b}$. Mọi số tự nhiên đều viết được thành phân số có mẫu số là $1$, chẳng hạn $6=\dfrac61$.
:::

:::theorem Tính chất cơ bản của phân số
Nếu nhân, hoặc chia, cả tử số và mẫu số của một phân số với cùng một số tự nhiên khác $0$ thì được một phân số bằng phân số đã cho.
:::

:::definition Phân số tối giản
Phân số mà tử số và mẫu số không cùng chia hết cho số tự nhiên nào lớn hơn $1$ gọi là **phân số tối giản**. Muốn rút gọn phân số, ta chia cả tử số và mẫu số cho cùng một số cho đến khi được phân số tối giản.
:::

:::theorem Quy đồng mẫu số hai phân số
Nhân cả tử số và mẫu số của phân số này với mẫu số của phân số kia. Nếu mẫu số của phân số này chia hết cho mẫu số của phân số kia thì ta chỉ cần đổi một phân số.
:::

:::theorem So sánh phân số
- Cùng mẫu số: phân số nào có tử số lớn hơn thì lớn hơn.
- Cùng tử số: phân số nào có mẫu số bé hơn thì lớn hơn.
- Khác mẫu số: quy đồng mẫu số rồi so sánh các tử số.
:::

:::theorem Cộng, trừ phân số
Cùng mẫu số thì cộng (hoặc trừ) các tử số và giữ nguyên mẫu số:
$$\dfrac{a}{c}+\dfrac{b}{c}=\dfrac{a+b}{c},\qquad \dfrac{a}{c}-\dfrac{b}{c}=\dfrac{a-b}{c}.$$
Khác mẫu số thì quy đồng mẫu số trước. Rút gọn kết quả nếu có thể.
:::

:::theorem Nhân, chia phân số
$$\dfrac{a}{b}\times\dfrac{c}{d}=\dfrac{a\times c}{b\times d},\qquad \dfrac{a}{b}:\dfrac{c}{d}=\dfrac{a}{b}\times\dfrac{d}{c}.$$
Muốn chia, ta nhân với **phân số đảo ngược** của phân số thứ hai (đổi chỗ tử số và mẫu số của nó).
:::

:::theorem Tìm phân số của một số
Muốn tìm $\dfrac{a}{b}$ của số $n$, ta lấy $n$ chia cho $b$ rồi nhân với $a$: $\ n:b\times a=n\times\dfrac{a}{b}$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Rút gọn và quy đồng mẫu số

:::example
a) Rút gọn phân số $\dfrac{18}{24}$.

b) Quy đồng mẫu số hai phân số $\dfrac23$ và $\dfrac{5}{12}$.

c) Quy đồng mẫu số hai phân số $\dfrac34$ và $\dfrac25$.

**Kiến thức:** tính chất cơ bản của phân số: nhân hoặc chia cả tử số và mẫu số với cùng một số thì phân số không đổi.

**Các bước gợi ý**
1. Ở câu a), tìm một số mà cả $18$ và $24$ đều chia hết.
2. Ở câu b) và c), xem mẫu số này có chia hết cho mẫu số kia không.

**Lời giải**

a) Cả $18$ và $24$ đều chia hết cho $6$, nên
$$\dfrac{18}{24}=\dfrac{18:6}{24:6}=\dfrac34.$$
Hai số $3$ và $4$ không cùng chia hết cho số nào lớn hơn $1$, nên $\dfrac34$ là phân số tối giản.

b) Vì $12$ chia hết cho $3$ và $12:3=4$ nên ta chỉ đổi phân số thứ nhất:
$$\dfrac23=\dfrac{2\times4}{3\times4}=\dfrac{8}{12},\qquad \text{giữ nguyên }\dfrac{5}{12}.$$

c) Không mẫu số nào chia hết cho mẫu số kia, nên ta nhân mỗi phân số với mẫu số của phân số còn lại:
$$\dfrac34=\dfrac{3\times5}{4\times5}=\dfrac{15}{20},\qquad \dfrac25=\dfrac{2\times4}{5\times4}=\dfrac{8}{20}.$$

Vậy a) $\dfrac34$; b) $\dfrac{8}{12}$ và $\dfrac{5}{12}$; c) $\dfrac{15}{20}$ và $\dfrac{8}{20}$.
:::

### Dạng 2. So sánh phân số

:::example
So sánh:

a) $\dfrac59$ và $\dfrac79$;

b) $\dfrac35$ và $\dfrac38$;

c) $\dfrac23$ và $\dfrac34$.

**Kiến thức:** trước tiên hãy xem hai phân số có gì chung: cùng mẫu số, cùng tử số, hay không có gì chung.

**Các bước gợi ý**
1. Cùng mẫu số thì so sánh tử số; cùng tử số thì so sánh mẫu số.
2. Nếu không, quy đồng mẫu số.

**Lời giải**

a) Hai phân số có cùng mẫu số $9$ và $5<7$, nên $\dfrac59<\dfrac79$.

b) Hai phân số có cùng tử số $3$. Vì $5<8$ nên mỗi phần năm lớn hơn mỗi phần tám, do đó $\dfrac35>\dfrac38$.

c) Quy đồng mẫu số với mẫu số chung $12$:
$$\dfrac23=\dfrac{8}{12},\qquad \dfrac34=\dfrac{9}{12}.$$
Vì $8<9$ nên $\dfrac23<\dfrac34$.

Vậy a) $\dfrac59<\dfrac79$; b) $\dfrac35>\dfrac38$; c) $\dfrac23<\dfrac34$.
:::

### Dạng 3. Cộng, trừ phân số

:::example
Tính:

a) $\dfrac37+\dfrac27$;

b) $\dfrac14+\dfrac58$;

c) $\dfrac56-\dfrac13$;

d) $1-\dfrac25$.

**Kiến thức:** ta chỉ cộng, trừ được những phần có cùng kích thước, nên các mẫu số phải giống nhau.

**Các bước gợi ý**
1. Nếu khác mẫu số thì quy đồng mẫu số.
2. Cộng hoặc trừ các tử số, giữ nguyên mẫu số, rồi rút gọn.

**Lời giải**

a) Cùng mẫu số:
$$\dfrac37+\dfrac27=\dfrac{3+2}{7}=\dfrac57.$$

b) Vì $8$ chia hết cho $4$ nên ta viết $\dfrac14=\dfrac28$:
$$\dfrac14+\dfrac58=\dfrac28+\dfrac58=\dfrac78.$$

c) Vì $6$ chia hết cho $3$ nên ta viết $\dfrac13=\dfrac26$:
$$\dfrac56-\dfrac13=\dfrac56-\dfrac26=\dfrac36=\dfrac12.$$

d) Ta viết $1=\dfrac55$:
$$1-\dfrac25=\dfrac55-\dfrac25=\dfrac35.$$

Vậy kết quả lần lượt là $\dfrac57$; $\dfrac78$; $\dfrac12$; $\dfrac35$.
:::

### Dạng 4. Nhân, chia phân số và tìm phân số của một số

Ở câu c), em nên vẽ sợi dây thành một đoạn, chia đoạn đó thành $4$ phần bằng nhau rồi tô màu $3$ phần đã dùng.

:::diagram Sợi dây dài 28 m chia thành 4 phần bằng nhau, đã dùng 3 phần
alt: Một đoạn dài chia thành 4 phần bằng nhau, mỗi phần ghi 7 m; 3 phần đầu được tô màu và ghi đã dùng, phần cuối ghi còn lại; cả đoạn ghi 28 m
point A 0,0 ""
point B 8,0 ""
point C 8,1 ""
point D 0,1 ""
point E 6,0 ""
point F 6,1 ""
point G 2,0 ""
point H 2,1 ""
point I 4,0 ""
point J 4,1 ""
polygon A B C D
polygon A E F D
segment G H
segment I J
label 1,0.5 "7 m"
label 3,0.5 "7 m"
label 5,0.5 "7 m"
label 7,0.5 "7 m"
label 4,1.5 "28 m"
label 3,-0.5 "đã dùng"
label 7,-0.5 "còn lại"
:::

:::example
a) Tính $\dfrac23\times\dfrac45$.

b) Tính $\dfrac34:\dfrac38$.

c) Một sợi dây dài $28$ m. Mai dùng $\dfrac34$ sợi dây để làm dây nhảy. Hỏi Mai đã dùng bao nhiêu mét dây?

**Kiến thức:** nhân tử số với tử số, mẫu số với mẫu số; muốn chia thì nhân với phân số đảo ngược; $\dfrac34$ của $28$ là $28:4\times3$.

**Các bước gợi ý**
1. Ở câu b), đổi chỗ tử số và mẫu số của phân số thứ hai.
2. Ở câu c), tìm một phần tư sợi dây trước.

**Lời giải**

a) Ta nhân các tử số với nhau và các mẫu số với nhau:
$$\dfrac23\times\dfrac45=\dfrac{2\times4}{3\times5}=\dfrac{8}{15}.$$

b) Phân số đảo ngược của $\dfrac38$ là $\dfrac83$, nên
$$\dfrac34:\dfrac38=\dfrac34\times\dfrac83=\dfrac{24}{12}=2.$$
Nghĩa là $\dfrac38$ nằm vừa đúng hai lần trong $\dfrac34$, điều này đúng vì $\dfrac34=\dfrac68$.

c) Một phần tư sợi dây dài $28:4=7$ (m). Số mét dây Mai đã dùng là:
$$28:4\times3=7\times3=21\ \text{(m)}.$$

Vậy a) $\dfrac{8}{15}$; b) $2$; c) Mai đã dùng $21$ m dây.
:::

## Những lỗi dễ mắc

Những chỗ dưới đây rất dễ nhầm nếu em làm vội. Em đọc từng lỗi và thử tự sửa trước nhé.

:::warning
**Cộng cả các mẫu số với nhau.**

**Dễ nhầm.** $\dfrac14+\dfrac24=\dfrac38$.

**Vì sao?** Kết quả $\dfrac38$ còn bé hơn $\dfrac24$, dù ta vừa cộng thêm vào. Mẫu số cho biết kích thước của mỗi phần, và kích thước ấy không thay đổi khi ta gộp các phần lại.

**Sửa lại.** Giữ nguyên mẫu số, cộng các tử số: $\dfrac14+\dfrac24=\dfrac34$.
:::

:::warning
**Nghĩ rằng mẫu số lớn hơn thì phân số lớn hơn.**

**Dễ nhầm.** $\dfrac13<\dfrac15$ "vì $3<5$".

**Vì sao?** Cắt chiếc bánh thành $5$ phần bằng nhau thì mỗi phần bé hơn so với khi cắt thành $3$ phần bằng nhau.

**Sửa lại.** Cùng tử số thì phân số nào có mẫu số bé hơn sẽ lớn hơn: $\dfrac13>\dfrac15$.
:::

:::warning
**Chỉ chia tử số khi rút gọn.**

**Dễ nhầm.** $\dfrac68=\dfrac38$.

**Vì sao?** Tính chất cơ bản của phân số chỉ đúng khi ta làm cùng một việc với tử số **và** mẫu số.

**Sửa lại.** Chia cả hai cho $2$: $\dfrac68=\dfrac{6:2}{8:2}=\dfrac34$.
:::

:::warning
**Đảo ngược nhầm phân số khi chia.**

**Dễ nhầm.** $\dfrac34:\dfrac38=\dfrac43\times\dfrac38=\dfrac{12}{24}=\dfrac12$.

**Vì sao?** Ta nhân phân số thứ nhất với phân số đảo ngược của phân số **thứ hai**; phân số thứ nhất giữ nguyên.

**Sửa lại.** $\dfrac34:\dfrac38=\dfrac34\times\dfrac83=2$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây khó dần. Em thử tự làm trên giấy nháp trước, rồi mới mở lời giải ra so nhé.

**Tự kiểm tra.** Trước khi tính, em hãy hình dung các phân số như những miếng bánh. Kết quả lớn hơn hay bé hơn $1$? Lớn hơn hay bé hơn $\dfrac12$? Một hình dung nhanh như thế thường báo cho em biết khi có chỗ nào đó chưa ổn.

### Nhận biết

:::exercise Nhận biết
Một thanh sô-cô-la có $12$ miếng bằng nhau. Minh ăn $5$ miếng.

a) Viết phân số chỉ phần thanh sô-cô-la Minh đã ăn và cho biết cách đọc.

b) Viết phân số chỉ phần thanh sô-cô-la còn lại.

::hint
**Kiến thức:** mẫu số là số phần bằng nhau của cả thanh; tử số là số phần đang nói tới.

**Các bước gợi ý**
1. Cả thanh có bao nhiêu miếng bằng nhau?
2. Đã ăn bao nhiêu miếng, còn lại bao nhiêu miếng?

::solution
a) Thanh sô-cô-la có $12$ miếng bằng nhau, Minh ăn $5$ miếng, nên Minh đã ăn $\dfrac{5}{12}$ thanh sô-cô-la. Phân số này đọc là "năm phần mười hai".

b) Số miếng còn lại là $12-5=7$, nên phần còn lại là $\dfrac{7}{12}$ thanh sô-cô-la, đọc là "bảy phần mười hai".

Vậy Minh đã ăn $\dfrac{5}{12}$ thanh sô-cô-la, còn lại $\dfrac{7}{12}$ thanh.

**Đáp số.** a) $\dfrac{5}{12}$; b) $\dfrac{7}{12}$.
:::

:::exercise Nhận biết
a) Viết thương của mỗi phép chia dưới dạng phân số: $3:7$; $9:4$.

b) Viết số tự nhiên $6$ dưới dạng phân số.

c) Trong các phân số ở câu a), phân số nào lớn hơn $1$?

::hint
**Kiến thức:** $a:b=\dfrac{a}{b}$; số tự nhiên là phân số có mẫu số $1$; phân số lớn hơn $1$ khi tử số lớn hơn mẫu số.

**Các bước gợi ý**
1. Số bị chia là tử số, số chia là mẫu số.
2. So sánh tử số với mẫu số.

::solution
a) $3:7=\dfrac37$ và $9:4=\dfrac94$.

b) $6=\dfrac61$.

c) Phân số $\dfrac94$ có tử số $9$ lớn hơn mẫu số $4$, nên $\dfrac94>1$. Phân số $\dfrac37$ có tử số bé hơn mẫu số, nên $\dfrac37<1$.

Vậy phân số lớn hơn $1$ là $\dfrac94$.

**Đáp số.** a) $\dfrac37$; $\dfrac94$; b) $\dfrac61$; c) $\dfrac94$.
:::

### Thông hiểu

:::exercise Thông hiểu
Rút gọn các phân số sau thành phân số tối giản:

a) $\dfrac{15}{25}$;

b) $\dfrac{36}{48}$;

c) $\dfrac{14}{35}$.

::hint
**Kiến thức:** chia cả tử số và mẫu số cho cùng một số, càng nhiều lần càng tốt.

**Các bước gợi ý**
1. Tìm một số mà cả tử số và mẫu số đều chia hết (thử $2$, $3$, $5$, $7$).
2. Dừng lại khi không còn số nào lớn hơn $1$ chia hết cả hai.

::solution
a) Cả $15$ và $25$ đều chia hết cho $5$:
$$\dfrac{15}{25}=\dfrac{15:5}{25:5}=\dfrac35.$$

b) Cả $36$ và $48$ đều chia hết cho $12$:
$$\dfrac{36}{48}=\dfrac{36:12}{48:12}=\dfrac34.$$

c) Cả $14$ và $35$ đều chia hết cho $7$:
$$\dfrac{14}{35}=\dfrac{14:7}{35:7}=\dfrac25.$$

Vậy các phân số tối giản lần lượt là $\dfrac35$; $\dfrac34$; $\dfrac25$.

**Đáp số.** a) $\dfrac35$; b) $\dfrac34$; c) $\dfrac25$.
:::

:::exercise Thông hiểu
Sắp xếp các phân số $\dfrac56$; $\dfrac23$; $\dfrac{7}{12}$ theo thứ tự từ bé đến lớn.

::hint
**Kiến thức:** số $12$ chia hết cho cả $6$ và $3$, nên có thể chọn $12$ làm mẫu số chung.

**Các bước gợi ý**
1. Viết mọi phân số về mẫu số $12$.
2. So sánh các tử số.

::solution
Quy đồng mẫu số với mẫu số chung $12$:
$$\dfrac56=\dfrac{5\times2}{6\times2}=\dfrac{10}{12},\qquad \dfrac23=\dfrac{2\times4}{3\times4}=\dfrac{8}{12},\qquad \dfrac{7}{12}.$$

Vì $7<8<10$ nên $\dfrac{7}{12}<\dfrac{8}{12}<\dfrac{10}{12}$.

Vậy thứ tự từ bé đến lớn là $\dfrac{7}{12}<\dfrac23<\dfrac56$.

**Đáp số.** $\dfrac{7}{12}$; $\dfrac23$; $\dfrac56$.
:::

:::exercise Thông hiểu
Tính:

a) $\dfrac35+\dfrac{1}{10}$;

b) $\dfrac78-\dfrac12$;

c) $\dfrac27\times3$;

d) $\dfrac49:2$.

::hint
**Kiến thức:** cộng, trừ cần quy đồng mẫu số; nhân với số tự nhiên thì nhân tử số; chia cho $2$ là nhân với $\dfrac12$.

**Các bước gợi ý**
1. Ở câu a) và b), mẫu số này chia hết cho mẫu số kia.
2. Ở câu c) và d), dùng quy tắc với số tự nhiên.

::solution
a) Ta viết $\dfrac35=\dfrac{6}{10}$:
$$\dfrac35+\dfrac{1}{10}=\dfrac{6}{10}+\dfrac{1}{10}=\dfrac{7}{10}.$$

b) Ta viết $\dfrac12=\dfrac48$:
$$\dfrac78-\dfrac12=\dfrac78-\dfrac48=\dfrac38.$$

c) Ta nhân tử số với $3$:
$$\dfrac27\times3=\dfrac{2\times3}{7}=\dfrac67.$$

d) Chia cho $2$ là nhân với $\dfrac12$:
$$\dfrac49:2=\dfrac49\times\dfrac12=\dfrac{4}{18}=\dfrac29.$$

Vậy kết quả lần lượt là $\dfrac{7}{10}$; $\dfrac38$; $\dfrac67$; $\dfrac29$.

**Đáp số.** a) $\dfrac{7}{10}$; b) $\dfrac38$; c) $\dfrac67$; d) $\dfrac29$.
:::

### Vận dụng

:::exercise Vận dụng
Một chiếc bánh được cắt thành $8$ phần bằng nhau. Lan ăn $\dfrac38$ chiếc bánh, Nam ăn $\dfrac14$ chiếc bánh.

a) Bạn nào ăn nhiều bánh hơn?

b) Còn lại bao nhiêu phần của chiếc bánh?

::hint
**Kiến thức:** viết hai phân số về cùng mẫu số $8$ rồi so sánh; cả chiếc bánh là $1=\dfrac88$.

**Các bước gợi ý**
1. Viết $\dfrac14$ thành phân số có mẫu số $8$.
2. Lấy $1$ trừ đi phần hai bạn đã ăn.

::solution
Bài giải

a) Ta viết $\dfrac14=\dfrac{1\times2}{4\times2}=\dfrac28$. Vì $3>2$ nên $\dfrac38>\dfrac28$, do đó Lan ăn nhiều bánh hơn Nam.

b) Phần bánh hai bạn đã ăn là:
$$\dfrac38+\dfrac28=\dfrac58\ \text{(chiếc bánh)}.$$

Phần bánh còn lại là:
$$1-\dfrac58=\dfrac88-\dfrac58=\dfrac38\ \text{(chiếc bánh)}.$$

Vậy Lan ăn nhiều hơn, và còn lại $\dfrac38$ chiếc bánh.

**Đáp số.** a) Lan; b) $\dfrac38$ chiếc bánh.
:::

:::exercise Vận dụng
Lớp 4C có $32$ học sinh, trong đó $\dfrac38$ số học sinh tham gia câu lạc bộ bơi. Hỏi lớp 4C có bao nhiêu học sinh tham gia câu lạc bộ bơi và bao nhiêu học sinh không tham gia?

::hint
**Kiến thức:** $\dfrac38$ của $32$ là $32:8\times3$.

**Các bước gợi ý**
1. Tìm một phần tám số học sinh của lớp.
2. Nhân với $3$, rồi lấy $32$ trừ đi.

::solution
Bài giải

Số học sinh tham gia câu lạc bộ bơi là:
$$32:8\times3=4\times3=12\ \text{(học sinh)}.$$

Số học sinh không tham gia là:
$$32-12=20\ \text{(học sinh)}.$$

Vậy có $12$ học sinh tham gia câu lạc bộ bơi và $20$ học sinh không tham gia.

**Đáp số.** $12$ học sinh tham gia; $20$ học sinh không tham gia.
:::

:::exercise Vận dụng
Một tấm bìa hình chữ nhật có chiều dài $\dfrac45$ m, chiều rộng $\dfrac12$ m. Tính diện tích và chu vi của tấm bìa.

::hint
**Kiến thức:** diện tích hình chữ nhật $=$ chiều dài $\times$ chiều rộng; chu vi $=($chiều dài $+$ chiều rộng$)\times2$.

**Các bước gợi ý**
1. Nhân hai phân số để tính diện tích.
2. Quy đồng rồi cộng hai phân số, sau đó nhân với $2$.

::solution
Bài giải

Diện tích tấm bìa là:
$$\dfrac45\times\dfrac12=\dfrac{4}{10}=\dfrac25\ \text{(m}^2\text{)}.$$

Tổng chiều dài và chiều rộng là:
$$\dfrac45+\dfrac12=\dfrac{8}{10}+\dfrac{5}{10}=\dfrac{13}{10}\ \text{(m)}.$$

Chu vi tấm bìa là:
$$\dfrac{13}{10}\times2=\dfrac{26}{10}=\dfrac{13}{5}\ \text{(m)}.$$

Vậy diện tích tấm bìa là $\dfrac25$ m², chu vi là $\dfrac{13}{5}$ m.

**Đáp số.** Diện tích $\dfrac25$ m²; chu vi $\dfrac{13}{5}$ m.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Một đội công nhân sửa một con đường. Ngày thứ nhất đội sửa được $\dfrac27$ con đường, ngày thứ hai sửa được $\dfrac{3}{14}$ con đường.

a) Còn lại bao nhiêu phần con đường chưa sửa?

b) Con đường dài $840$ m. Hỏi còn bao nhiêu mét đường chưa sửa?

::hint
**Kiến thức:** cộng phần đường sửa được trong hai ngày, lấy cả con đường là $1$ trừ đi, rồi tìm phân số đó của $840$ m.

**Các bước gợi ý**
1. Viết $\dfrac27$ thành phân số có mẫu số $14$.
2. Tìm phần còn lại, rồi tìm phân số đó của $840$.

::solution
Bài giải

a) Phần đường sửa được trong hai ngày là:
$$\dfrac27+\dfrac{3}{14}=\dfrac{4}{14}+\dfrac{3}{14}=\dfrac{7}{14}=\dfrac12\ \text{(con đường)}.$$

Phần đường còn lại chưa sửa là:
$$1-\dfrac12=\dfrac12\ \text{(con đường)}.$$

b) Số mét đường còn lại chưa sửa là:
$$840:2\times1=420\ \text{(m)}.$$

Vậy còn lại một nửa con đường, tức là $420$ m, chưa sửa.

**Đáp số.** a) $\dfrac12$ con đường; b) $420$ m.
:::

:::exercise Vận dụng cao
Một sợi ruy băng dài $\dfrac34$ m được cắt thành các đoạn, mỗi đoạn dài $\dfrac18$ m. Hỏi cắt được bao nhiêu đoạn?

::hint
**Kiến thức:** "có bao nhiêu đoạn $\dfrac18$ m trong $\dfrac34$ m" là một phép chia: $\dfrac34:\dfrac18$.

**Các bước gợi ý**
1. Nhân với phân số đảo ngược của $\dfrac18$.
2. Thử lại bằng cách viết $\dfrac34$ theo phần tám.

::solution
Số đoạn ruy băng cắt được là:
$$\dfrac34:\dfrac18=\dfrac34\times\dfrac81=\dfrac{24}{4}=6\ \text{(đoạn)}.$$

Thử lại: $\dfrac34=\dfrac68$, đúng bằng $6$ đoạn, mỗi đoạn $\dfrac18$ m.

Vậy cắt được $6$ đoạn ruy băng.

**Đáp số.** $6$ đoạn.
:::

## Học tiếp

Nếu một bước nào đó em thấy còn chông chênh, điều ấy hoàn toàn bình thường khi học phân số: em hãy mở bài học của bước đó, cầm bút làm thử ví dụ đầu tiên, rồi quay lại đây.

- [Khái niệm phân số](lesson:what-is-a-fraction)
- [Phân số và phép chia số tự nhiên](lesson:fractions-and-division)
- [Tính chất cơ bản của phân số](lesson:basic-property-of-fractions)
- [Rút gọn phân số. Quy đồng mẫu số các phân số](lesson:simplifying-fractions)
- [So sánh phân số](lesson:g4-comparing-fractions)
- [Phép cộng phân số. Phép trừ phân số](lesson:g4-adding-fractions)
- [Phép nhân phân số. Phép chia phân số](lesson:multiplying-fractions)
- [Tìm phân số của một số](lesson:fraction-of-an-amount)

Khi em tự làm được các ví dụ, mình cùng thử [bài kiểm tra ôn chương](review:g4-fractions) nhé. Chưa chắc chỗ nào, em cứ chọn một mức luyện tập bên dưới.
