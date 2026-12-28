---
title: Biến cố và xác suất
description: Phép thử và biến cố, các phép toán trên biến cố, định nghĩa cổ điển, thống kê và hình học của xác suất, công thức cộng và biến cố đối.
minutes: 50
---

:::goals
- Mô tả một phép thử, không gian mẫu và biểu diễn biến cố bằng các phép toán tổng, tích, đối.
- Tính xác suất theo định nghĩa cổ điển, dùng thành thạo tổ hợp, chỉnh hợp và hoán vị.
- Dùng xác suất hình học khi các kết quả có vô hạn khả năng như nhau.
- Áp dụng công thức cộng và mẹo "tính qua biến cố đối" để rút ngắn lời giải.
:::

Ở lớp 10, bạn đã làm quen với xác suất qua việc gieo xúc xắc và rút thẻ. Học phần Xác suất thống kê ở đại học đi tiếp từ đó, nhưng với một mục tiêu lớn hơn: xây dựng một ngôn ngữ chặt chẽ để nói về sự không chắc chắn, đủ mạnh để dùng trong kiểm tra chất lượng sản phẩm, bảo hiểm, y học hay trí tuệ nhân tạo. Bài đầu tiên này đặt nền móng cho cả học phần, nên bạn đừng ngại dành thời gian cho từng khái niệm.

Tin vui là phần lớn kĩ năng tính toán ở bài này bạn đã có sẵn từ phổ thông. Điều mới nằm ở cách nhìn: coi biến cố như một tập hợp, coi các phép toán trên biến cố như phép toán trên tập hợp. Khi đã quen cách nhìn ấy, những bài toán tưởng rối rắm sẽ trở nên gọn gàng đến bất ngờ.

:::note Bài này trong đề cương
Ứng với chương 1 (sự kiện ngẫu nhiên và phép tính xác suất) của học phần Xác suất thống kê; ở MIT thuộc 18.05.
:::

## Phép thử, biến cố và các phép toán

Một **phép thử** là một thí nghiệm hay một quan sát mà ta không biết trước kết quả, chẳng hạn gieo một con xúc xắc hay kiểm tra một sản phẩm. Tập hợp mọi kết quả có thể xảy ra gọi là **không gian mẫu**, kí hiệu $\Omega$. Mỗi tập con của $\Omega$ là một **biến cố**.

Có hai biến cố đặc biệt: biến cố **chắc chắn** $\Omega$ (luôn xảy ra) và biến cố **không thể** $\varnothing$ (không bao giờ xảy ra). Từ các biến cố đã có, ta tạo ra biến cố mới bằng ba phép toán:

- **Tổng** $A+B$ (hay $A\cup B$): xảy ra khi ít nhất một trong hai biến cố xảy ra.
- **Tích** $AB$ (hay $A\cap B$): xảy ra khi cả hai cùng xảy ra.
- **Biến cố đối** $\overline{A}$: xảy ra khi và chỉ khi $A$ không xảy ra.

Hai biến cố gọi là **xung khắc** nếu chúng không thể cùng xảy ra, tức $AB=\varnothing$. Một họ biến cố $A_1,\dots,A_n$ gọi là **hệ đầy đủ** nếu chúng đôi một xung khắc và tổng của chúng là $\Omega$, nghĩa là mỗi lần thử có đúng một biến cố trong họ xảy ra. Khái niệm này sẽ là chìa khoá của công thức Bayes ở bài sau.

Luật De Morgan mà bạn đã gặp ở bài tập hợp vẫn đúng ở đây: $\overline{A+B}=\overline{A}\,\overline{B}$ và $\overline{AB}=\overline{A}+\overline{B}$. Nói bằng lời: "không có cái nào xảy ra" là phủ định của "có ít nhất một cái xảy ra".

:::example Biểu diễn biến cố qua các phép toán
Một xạ thủ bắn ba phát vào bia. Gọi $A_i$ là biến cố "phát thứ $i$ trúng", $i=1,2,3$. Hãy biểu diễn các biến cố: $B$ "có ít nhất một phát trúng", $C$ "không phát nào trúng", $D$ "có đúng một phát trúng".

**Lời giải.** "Ít nhất một phát trúng" nghĩa là phát một trúng, hoặc phát hai trúng, hoặc phát ba trúng:
$$B=A_1+A_2+A_3.$$
"Không phát nào trúng" là cả ba phát đều trượt, cũng chính là biến cố đối của $B$:
$$C=\overline{A_1}\,\overline{A_2}\,\overline{A_3}=\overline{B}.$$
"Đúng một phát trúng" xảy ra theo ba cách xung khắc, tuỳ phát nào trúng:
$$D=A_1\overline{A_2}\,\overline{A_3}+\overline{A_1}A_2\overline{A_3}+\overline{A_1}\,\overline{A_2}A_3.$$
Vậy ta đã viết được ba biến cố qua $A_1$, $A_2$, $A_3$. Cách viết $D$ thành tổng các biến cố xung khắc sẽ rất có ích, vì xác suất của một tổng xung khắc bằng tổng các xác suất.
:::

## Ba cách định nghĩa xác suất

Xác suất của biến cố $A$, kí hiệu $P(A)$, là một con số trong $[0;1]$ đo khả năng $A$ xảy ra. Tuỳ tình huống, ta tính nó theo một trong ba cách.

**Định nghĩa cổ điển.** Nếu $\Omega$ có $n$ kết quả **đồng khả năng**, trong đó $m$ kết quả làm $A$ xảy ra, thì
$$P(A)=\frac{m}{n}=\frac{\text{số kết quả thuận lợi cho }A}{\text{số kết quả có thể}}.$$
Điều kiện "đồng khả năng" rất quan trọng. Khi gieo hai đồng xu, ba kết quả "hai sấp", "hai ngửa", "một sấp một ngửa" không đồng khả năng, vì kết quả cuối xảy ra theo hai cách.

**Định nghĩa thống kê.** Lặp lại phép thử $n$ lần, nếu $A$ xảy ra $m$ lần thì tần suất $\frac mn$ dần ổn định quanh một số khi $n$ lớn, và số ấy được lấy làm $P(A)$. Đây là cách các hãng bảo hiểm ước lượng xác suất tai nạn, hay cách bệnh viện ước lượng tỉ lệ biến chứng.

**Định nghĩa hình học.** Khi kết quả là một điểm rơi ngẫu nhiên vào miền $\Omega$ (đoạn thẳng, hình phẳng, khối không gian) và mọi vị trí như nhau, ta đo bằng độ dài, diện tích hay thể tích:
$$P(A)=\frac{\operatorname{độ\ đo}(A)}{\operatorname{độ\ đo}(\Omega)}.$$

Dù tính theo cách nào, xác suất luôn thoả ba tiên đề của Kolmogorov: $P(A)\geq0$; $P(\Omega)=1$; và nếu $A$, $B$ xung khắc thì $P(A+B)=P(A)+P(B)$. Mọi công thức trong học phần đều suy ra từ ba điều này.

:::example Xác suất cổ điển với tổ hợp
Một hộp có $10$ sản phẩm, trong đó $3$ phế phẩm. Lấy ngẫu nhiên $3$ sản phẩm. Tính xác suất để trong ba sản phẩm lấy ra có đúng một phế phẩm, và xác suất để có ít nhất một phế phẩm.

**Lời giải.** Mỗi cách lấy $3$ sản phẩm (không kể thứ tự) là một kết quả, và các kết quả đồng khả năng. Số kết quả có thể là $C_{10}^3=120$.

Đúng một phế phẩm: chọn $1$ trong $3$ phế phẩm và $2$ trong $7$ chính phẩm, có $C_3^1C_7^2=3\cdot21=63$ cách. Do đó
$$P(\text{đúng một phế phẩm})=\frac{63}{120}=\frac{21}{40}=0{,}525.$$
Ít nhất một phế phẩm: tính qua biến cố đối "không có phế phẩm nào", có $C_7^3=35$ cách:
$$P(\text{ít nhất một phế phẩm})=1-\frac{35}{120}=\frac{17}{24}\approx0{,}708.$$
Vậy hai xác suất lần lượt là $0{,}525$ và khoảng $0{,}708$. Hãy để ý: tính trực tiếp "ít nhất một" phải cộng ba trường hợp (một, hai, ba phế phẩm), còn đi qua biến cố đối chỉ cần một phép trừ.
:::

:::example Hai người hẹn gặp nhau
Hai bạn hẹn gặp nhau ở thư viện trong khoảng từ $12$ giờ đến $13$ giờ. Mỗi người đến vào một thời điểm ngẫu nhiên trong khoảng đó, và sẽ chờ người kia $15$ phút rồi đi. Tính xác suất để hai bạn gặp được nhau.

**Lời giải.** Gọi $x$, $y$ (phút, tính từ $12$ giờ) là thời điểm đến của hai bạn. Không gian mẫu là hình vuông $[0;60]\times[0;60]$, diện tích $3600$. Hai bạn gặp nhau khi $|x-y|\leq15$, tức điểm $(x;y)$ nằm trong dải giữa hai đường thẳng $y=x-15$ và $y=x+15$.

Phần không gặp gồm hai tam giác vuông cân ở hai góc, mỗi tam giác có cạnh góc vuông $45$, tổng diện tích $2\cdot\frac12\cdot45^2=2025$. Do đó
$$P=\frac{3600-2025}{3600}=1-\left(\frac{45}{60}\right)^2=\frac{7}{16}\approx0{,}44.$$
Vậy xác suất gặp nhau là $\frac7{16}$, chưa đến một nửa. Nếu muốn chắc gặp được với xác suất trên $0{,}75$, hai bạn phải chịu khó chờ lâu hơn: chờ $30$ phút cho xác suất $1-\frac14=\frac34$.
:::

:::graph Không gian mẫu là hình vuông, miền tô là các cặp thời điểm mà hai bạn gặp nhau
alt: Hình vuông cạnh 60 với dải tô màu nằm giữa hai đường thẳng y = x − 15 và y = x + 15; hai tam giác ở góc trên trái và góc dưới phải không tô là các trường hợp không gặp
x: -5..65
y: -5..65
plot: x+15 ; 0..45
plot: x-15 ; 15..60
fill: x+15 ; 0 ; 0..15
fill: x+15 ; x-15 ; 15..45
fill: 60 ; x-15 ; 45..60
segment: (0, 0) (60, 0)
segment: (60, 0) (60, 60)
segment: (60, 60) (0, 60)
segment: (0, 60) (0, 0)
:::

## Công thức cộng và biến cố đối

Với hai biến cố bất kì, phần chung $AB$ bị đếm hai lần khi cộng $P(A)$ với $P(B)$, nên phải trừ đi một lần:
$$P(A+B)=P(A)+P(B)-P(AB).$$
Với ba biến cố, công thức "bao hàm và loại trừ" là
$$P(A+B+C)=P(A)+P(B)+P(C)-P(AB)-P(BC)-P(CA)+P(ABC).$$
Khi các biến cố xung khắc, mọi tích đều là $\varnothing$ và công thức chỉ còn là tổng.

Hệ quả quan trọng nhất là công thức biến cố đối:
$$P\left(\overline{A}\right)=1-P(A).$$
Mỗi khi đề bài có cụm "ít nhất một", "có hai cái trùng nhau", "không phải tất cả", bạn hãy nghĩ ngay đến biến cố đối. Biến cố đối của "ít nhất một" là "không có cái nào", và cái sau thường dễ đếm hơn rất nhiều.

:::example Công thức cộng trong một lớp học
Một lớp có $50$ sinh viên, trong đó $20$ bạn giỏi tiếng Anh, $15$ bạn giỏi tiếng Pháp, và $8$ bạn giỏi cả hai thứ tiếng. Chọn ngẫu nhiên một sinh viên. Tính xác suất để bạn ấy giỏi ít nhất một ngoại ngữ, và xác suất để bạn ấy chỉ giỏi tiếng Anh.

**Lời giải.** Gọi $A$, $F$ là các biến cố "giỏi tiếng Anh", "giỏi tiếng Pháp". Ta có $P(A)=\frac{20}{50}$, $P(F)=\frac{15}{50}$, $P(AF)=\frac8{50}$. Theo công thức cộng,
$$P(A+F)=\frac{20+15-8}{50}=\frac{27}{50}=0{,}54.$$
"Chỉ giỏi tiếng Anh" là $A\overline{F}$, và $A=A\overline{F}+AF$ là tổng xung khắc, nên
$$P\left(A\overline{F}\right)=P(A)-P(AF)=\frac{20-8}{50}=0{,}24.$$
Vậy hai xác suất là $0{,}54$ và $0{,}24$. Sơ đồ Venn với hai hình tròn giao nhau giúp bạn kiểm tra nhanh: $12$ bạn chỉ giỏi tiếng Anh, $8$ bạn giỏi cả hai, $7$ bạn chỉ giỏi tiếng Pháp, và $23$ bạn còn lại.
:::

:::example Bài toán ngày sinh
Trong một nhóm $23$ người, xác suất để có ít nhất hai người trùng ngày sinh là bao nhiêu? Giả sử một năm có $365$ ngày và ngày sinh của mỗi người là ngẫu nhiên, đồng khả năng.

**Lời giải.** Biến cố đối là "$23$ người có $23$ ngày sinh khác nhau". Số cách gán ngày sinh là $365^{23}$; số cách gán đôi một khác nhau là $365\cdot364\cdots343$. Do đó
$$P(\text{có hai người trùng})=1-\frac{365\cdot364\cdots343}{365^{23}}\approx1-0{,}493=0{,}507.$$
Vậy chỉ cần $23$ người là khả năng có hai người trùng ngày sinh đã vượt một nửa. Kết quả này làm nhiều người ngạc nhiên, vì ta hay nghĩ đến "trùng với ngày sinh của mình" (rất hiếm), trong khi bài toán hỏi về **bất kì** cặp nào trong $253$ cặp có thể.
:::

## Các dạng bài thường gặp trong đề thi

Câu xác suất cổ điển gần như luôn là câu đầu của đề Xác suất thống kê. Phần lớn điểm nằm ở việc đếm đúng, nên trước khi tính, bạn hãy tự hỏi: các kết quả có đồng khả năng không, có kể thứ tự không, có hoàn lại không.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Biểu diễn biến cố | "biểu diễn qua $A_1,\dots,A_n$" | "ít nhất một" là tổng; "tất cả" là tích; "đúng $k$" là tổng các tích xung khắc |
| Lấy không hoàn lại, không thứ tự | "lấy ngẫu nhiên $k$ sản phẩm" | đếm bằng tổ hợp $C_n^k$ |
| Xếp chỗ, có thứ tự | "xếp hàng", "phân công", mã số | đếm bằng hoán vị, chỉnh hợp hoặc quy tắc nhân |
| "Ít nhất một", "có trùng" | cụm từ phủ định ẩn | tính qua biến cố đối |
| Xác suất hình học | thời điểm, vị trí ngẫu nhiên trên đoạn hay miền | vẽ miền $\Omega$ và miền thuận lợi, tính tỉ số độ dài, diện tích |
| Nhiều biến cố chồng nhau | "giỏi môn này hoặc môn kia" | công thức cộng, sơ đồ Venn |

:::example Xếp chỗ ngồi (đề thi)
Xếp ngẫu nhiên $5$ người $A$, $B$, $C$, $D$, $E$ vào một hàng ghế dài có $5$ chỗ. Tính xác suất để $A$ và $B$ ngồi cạnh nhau.

**Lời giải.** Số cách xếp là $5!=120$, đồng khả năng. Để đếm số cách $A$, $B$ cạnh nhau, ta "buộc" $A$, $B$ thành một khối: khối này cùng $C$, $D$, $E$ tạo thành $4$ đối tượng, xếp được $4!$ cách; trong khối, $A$ và $B$ đổi chỗ được $2$ cách. Vậy có $2\cdot4!=48$ cách thuận lợi, và
$$P=\frac{48}{120}=\frac25=0{,}4.$$
Có một cách nhìn khác ngắn hơn: chỉ quan tâm vị trí của $A$, $B$. Có $C_5^2=10$ cặp vị trí cho hai người, trong đó $4$ cặp liền kề, nên $P=\frac4{10}$. Hai cách cho cùng kết quả là dấu hiệu tốt.
:::

:::example Kiểm tra để nhận lô hàng (đề thi)
Một lô hàng có $100$ sản phẩm, trong đó $5$ phế phẩm. Người mua kiểm tra ngẫu nhiên $10$ sản phẩm và sẽ nhận lô nếu không thấy phế phẩm nào. Tính xác suất lô hàng được nhận.

**Lời giải.** Số cách chọn $10$ sản phẩm là $C_{100}^{10}$. Lô được nhận khi cả $10$ sản phẩm đều là chính phẩm, có $C_{95}^{10}$ cách. Do đó
$$P=\frac{C_{95}^{10}}{C_{100}^{10}}=\frac{95\cdot94\cdots86}{100\cdot99\cdots91}\approx0{,}584.$$
Vậy dù lô có $5\%$ phế phẩm, nó vẫn được nhận với xác suất gần $58\%$. Con số này cho thấy kiểm tra $10$ sản phẩm là quá ít để phát hiện một lô kém; các quy trình kiểm tra chất lượng thực tế được thiết kế chính bằng những phép tính như thế này.
:::

## Thuật ngữ

:::terms
- phép thử | random experiment
- không gian mẫu | sample space
- biến cố | event
- biến cố đối | complementary event
- xung khắc | mutually exclusive
- hệ đầy đủ | partition (complete system of events)
- đồng khả năng | equally likely
- xác suất hình học | geometric probability
- công thức cộng | addition rule
- bao hàm và loại trừ | inclusion–exclusion
:::

## Tóm tắt

- Biến cố là tập con của không gian mẫu; tổng, tích, đối tương ứng với hợp, giao, phần bù.
- Cổ điển: $P(A)=\frac mn$ khi các kết quả đồng khả năng; hình học: tỉ số độ dài, diện tích, thể tích.
- Công thức cộng: $P(A+B)=P(A)+P(B)-P(AB)$; xung khắc thì chỉ còn tổng.
- Biến cố đối: $P\left(\overline{A}\right)=1-P(A)$, dùng ngay khi gặp "ít nhất một".

## Luyện tập

Với mỗi bài, bạn hãy viết rõ không gian mẫu và kiểm tra các kết quả có đồng khả năng hay không trước khi đếm. Chỉ riêng thói quen này đã giúp tránh được phần lớn lỗi sai.

:::exercise
Ba sinh viên cùng thi một môn. Gọi $A_i$ là biến cố "sinh viên thứ $i$ thi đỗ". Biểu diễn các biến cố: "chỉ có sinh viên thứ nhất đỗ", "có đúng hai sinh viên đỗ", "có nhiều nhất một sinh viên đỗ".

::hint
**Kiến thức:** "và" là tích, "hoặc" (xung khắc) là tổng, "không" là biến cố đối.

**Gợi ý các bước:**
1. "Chỉ sinh viên một đỗ" nghĩa là một đỗ, hai trượt, ba trượt.
2. "Đúng hai" có ba khả năng tuỳ người trượt; "nhiều nhất một" là "không ai đỗ" hoặc "đúng một".

::solution
Chỉ sinh viên thứ nhất đỗ: $A_1\overline{A_2}\,\overline{A_3}$.

Đúng hai sinh viên đỗ: $A_1A_2\overline{A_3}+A_1\overline{A_2}A_3+\overline{A_1}A_2A_3$.

Nhiều nhất một sinh viên đỗ: $\overline{A_1}\,\overline{A_2}\,\overline{A_3}+A_1\overline{A_2}\,\overline{A_3}+\overline{A_1}A_2\overline{A_3}+\overline{A_1}\,\overline{A_2}A_3$. Có thể viết gọn hơn: đây là biến cố đối của "ít nhất hai đỗ", tức $\overline{A_1A_2+A_2A_3+A_3A_1}$.

**Đáp số.** Như trên.
:::

:::exercise
Gieo hai con xúc xắc cân đối. Tính xác suất để tổng số chấm bằng $8$, và xác suất để hai mặt có số chấm khác nhau.

::hint
**Kiến thức:** không gian mẫu gồm $36$ cặp có thứ tự, đồng khả năng.

**Gợi ý các bước:**
1. Liệt kê các cặp có tổng $8$.
2. Với "khác nhau", tính qua biến cố đối "hai mặt giống nhau".

::solution
Các cặp có tổng $8$: $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$, $(6;2)$, gồm $5$ cặp, nên $P=\frac5{36}$.

Hai mặt giống nhau có $6$ cặp, nên $P(\text{khác nhau})=1-\frac6{36}=\frac56$.

**Đáp số.** $\dfrac5{36}$ và $\dfrac56$.
:::

:::exercise
Một hộp có $6$ bi đỏ và $4$ bi xanh. Lấy ngẫu nhiên $3$ bi. Tính xác suất để được $2$ bi đỏ và $1$ bi xanh.

::hint
**Kiến thức:** lấy không hoàn lại, không kể thứ tự: dùng tổ hợp.

**Gợi ý các bước:**
1. Số kết quả có thể: $C_{10}^3$.
2. Số kết quả thuận lợi: $C_6^2\cdot C_4^1$.

::solution
$$P=\frac{C_6^2C_4^1}{C_{10}^3}=\frac{15\cdot4}{120}=\frac12.$$

**Đáp số.** $\dfrac12$.
:::

:::exercise
Một mã PIN gồm $4$ chữ số (mỗi chữ số từ $0$ đến $9$, được lặp lại). Chọn ngẫu nhiên một mã. Tính xác suất để bốn chữ số đôi một khác nhau.

::hint
**Kiến thức:** quy tắc nhân; có kể thứ tự.

**Gợi ý các bước:**
1. Số mã có thể: $10^4$.
2. Số mã có bốn chữ số khác nhau: chỉnh hợp $A_{10}^4$.

::solution
$$P=\frac{A_{10}^4}{10^4}=\frac{10\cdot9\cdot8\cdot7}{10000}=0{,}504.$$
Vậy gần một nửa số mã PIN có chữ số lặp lại.

**Đáp số.** $0{,}504$.
:::

:::exercise
Cho $P(A)=0{,}5$, $P(B)=0{,}4$ và $P(AB)=0{,}2$. Tính $P(A+B)$, $P\left(A\overline{B}\right)$ và $P\left(\overline{A}\,\overline{B}\right)$.

::hint
**Kiến thức:** công thức cộng; $A=A\overline{B}+AB$; luật De Morgan.

**Gợi ý các bước:**
1. Dùng công thức cộng cho $P(A+B)$.
2. $\overline{A}\,\overline{B}=\overline{A+B}$.

::solution
$P(A+B)=0{,}5+0{,}4-0{,}2=0{,}7$.

$P\left(A\overline{B}\right)=P(A)-P(AB)=0{,}3$.

$P\left(\overline{A}\,\overline{B}\right)=P\left(\overline{A+B}\right)=1-0{,}7=0{,}3$.

**Đáp số.** $0{,}7$; $0{,}3$; $0{,}3$.
:::

:::exercise
Chọn ngẫu nhiên một điểm trong hình vuông cạnh $2$. Tính xác suất để điểm đó cách tâm hình vuông một khoảng nhỏ hơn $1$.

::hint
**Kiến thức:** xác suất hình học là tỉ số diện tích.

**Gợi ý các bước:**
1. Miền thuận lợi là hình tròn bán kính $1$ nội tiếp hình vuông.
2. Chia diện tích hình tròn cho diện tích hình vuông.

::solution
Hình tròn tâm là tâm hình vuông, bán kính $1$, nằm trọn trong hình vuông. Do đó
$$P=\frac{\pi\cdot1^2}{2^2}=\frac\pi4\approx0{,}785.$$
Đây chính là ý tưởng của phương pháp Monte Carlo ước lượng $\pi$: rắc thật nhiều điểm ngẫu nhiên và đếm tỉ lệ điểm rơi vào hình tròn.

**Đáp số.** $\dfrac\pi4$.
:::

:::exercise
Bốn người bạn mỗi người mang một món quà, bỏ chung vào một túi rồi mỗi người rút ngẫu nhiên một món. Tính xác suất để không ai rút phải món quà của chính mình.

::hint
**Kiến thức:** có $4!$ cách rút đồng khả năng; đếm số hoán vị không có điểm cố định.

**Gợi ý các bước:**
1. Liệt kê theo người thứ nhất: người đó rút quà của người khác (ba khả năng).
2. Với mỗi khả năng, đếm cách cho ba người còn lại.

::solution
Giả sử người $1$ rút quà của người $2$ (hai trường hợp kia tương tự). Nếu người $2$ rút quà của người $1$, thì người $3$, $4$ phải đổi quà cho nhau: $1$ cách. Nếu người $2$ rút quà của người $3$ hoặc $4$, mỗi trường hợp còn đúng $1$ cách hợp lệ: $2$ cách. Vậy có $3$ cách cho mỗi lựa chọn của người $1$, tổng cộng $3\cdot3=9$ cách. Do đó
$$P=\frac9{24}=\frac38=0{,}375.$$
Khi số người rất lớn, xác suất này tiến tới $\frac1e\approx0{,}368$, một kết quả đẹp và bất ngờ.

**Đáp số.** $\dfrac38$.
:::

:::exercise
Chọn ngẫu nhiên hai số khác nhau từ $1$ đến $20$. Tính xác suất để tích của chúng là số chẵn.

::hint
**Kiến thức:** tích chẵn khi có ít nhất một thừa số chẵn; dùng biến cố đối.

**Gợi ý các bước:**
1. Biến cố đối: cả hai số đều lẻ.
2. Có $10$ số lẻ từ $1$ đến $20$.

::solution
$$P=1-\frac{C_{10}^2}{C_{20}^2}=1-\frac{45}{190}=\frac{145}{190}=\frac{29}{38}\approx0{,}763.$$

**Đáp số.** $\dfrac{29}{38}$.
:::

:::exercise Vận dụng
Xổ số Mega 6/45 yêu cầu người chơi chọn $6$ số khác nhau trong các số từ $1$ đến $45$; giải đặc biệt dành cho vé trùng cả $6$ số với kết quả quay. Tính xác suất trúng giải đặc biệt với một vé. Nếu mỗi tuần mua $3$ kì, mỗi kì một vé, thì trung bình bao nhiêu năm mới trúng một lần?

::hint
**Kiến thức:** số bộ $6$ số là $C_{45}^6$; chỉ một bộ trúng.

**Gợi ý các bước:**
1. Tính $C_{45}^6$.
2. Số vé mỗi năm là khoảng $3\cdot52=156$; chia để được số năm.

::solution
$C_{45}^6=8\,145\,060$, nên xác suất trúng với một vé là $\dfrac{1}{8\,145\,060}\approx1{,}2\cdot10^{-7}$.

Mỗi năm mua khoảng $156$ vé, nên trung bình cần $\frac{8\,145\,060}{156}\approx52\,200$ năm mới trúng một lần. Con số này cho thấy xổ số là trò giải trí, không phải cách để làm giàu.

**Đáp số.** $\dfrac{1}{8\,145\,060}$; khoảng $52$ nghìn năm.
:::

:::exercise Thử thách
Bẻ một que dài $1$ tại hai điểm chọn ngẫu nhiên (độc lập, đều trên que). Tính xác suất để ba đoạn nhận được là ba cạnh của một tam giác.

::hint
**Kiến thức:** xác suất hình học trên hình vuông $[0;1]^2$; ba đoạn tạo tam giác khi mỗi đoạn ngắn hơn $\frac12$.

**Gợi ý các bước:**
1. Gọi hai điểm bẻ là $x$, $y$; xét trường hợp $x<y$, ba đoạn là $x$, $y-x$, $1-y$.
2. Vẽ miền $x<\frac12$, $y-x<\frac12$, $y>\frac12$ trong tam giác $x<y$.

::solution
Không gian mẫu là hình vuông đơn vị. Xét nửa $x<y$ (diện tích $\frac12$). Điều kiện tam giác: $x<\frac12$, $y>\frac12$, $y-x<\frac12$. Miền này là tam giác với các đỉnh $\left(0;\frac12\right)$, $\left(\frac12;\frac12\right)$, $\left(\frac12;1\right)$, diện tích $\frac18$. Nửa $x>y$ cho kết quả đối xứng. Do đó
$$P=\frac{2\cdot\frac18}{1}=\frac14.$$

**Đáp số.** $\dfrac14$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Hai biến cố $A$, $B$ xung khắc khi
A. $A+B=\Omega$.
B. $AB=\varnothing$.
C. $P(A)=P(B)$.
D. $P(AB)=P(A)P(B)$.
::key B
Xung khắc nghĩa là không thể cùng xảy ra, tức tích của chúng là biến cố không thể.

::mc TH
Gieo một đồng xu cân đối ba lần. Xác suất để có ít nhất một lần ngửa là
A. $\dfrac12$.
B. $\dfrac38$.
C. $\dfrac78$.
D. $\dfrac34$.
::key C
Biến cố đối là "ba lần đều sấp", xác suất $\frac18$, nên đáp số là $1-\frac18=\frac78$.

::mc TH
Cho $P(A)=0{,}6$, $P(B)=0{,}5$, $P(A+B)=0{,}8$. Khi đó $P(AB)$ bằng
A. $0{,}3$.
B. $0{,}1$.
C. $0{,}2$.
D. $0{,}4$.
::key A
$P(AB)=P(A)+P(B)-P(A+B)=0{,}6+0{,}5-0{,}8=0{,}3$.

::mc VD
Một nhóm có $4$ nam và $3$ nữ. Chọn ngẫu nhiên $2$ người. Xác suất để chọn được $1$ nam và $1$ nữ là
A. $\dfrac{12}{49}$.
B. $\dfrac27$.
C. $\dfrac37$.
D. $\dfrac47$.
::key D
$\frac{C_4^1C_3^1}{C_7^2}=\frac{12}{21}=\frac47$.

::tf NB TH TH VD
Một hộp có $5$ thẻ đánh số $1$ đến $5$. Rút ngẫu nhiên $2$ thẻ. Xét tính đúng sai của các mệnh đề sau:
a) Không gian mẫu có $10$ kết quả đồng khả năng.
b) Xác suất tổng hai số là số chẵn bằng $\dfrac25$.
c) Xác suất rút được thẻ số $5$ bằng $\dfrac15$.
d) Xác suất hai số liên tiếp bằng $\dfrac25$.
::key Đ Đ S Đ
a) Đúng: $C_5^2=10$. b) Đúng: tổng chẵn khi hai số cùng tính chẵn lẻ, có $C_3^2+C_2^2=4$ cách, $P=\frac4{10}$. c) Sai: có $4$ cặp chứa thẻ $5$, $P=\frac4{10}=\frac25$. d) Đúng: có $4$ cặp liên tiếp.

::sa TH
Một lớp có $40$ sinh viên, trong đó $25$ bạn đã có bằng lái xe máy. Chọn ngẫu nhiên $2$ bạn. Tính xác suất để cả hai đều có bằng lái (làm tròn đến hàng phần trăm).
::key 0,38
$\frac{C_{25}^2}{C_{40}^2}=\frac{300}{780}\approx0{,}38$.

::sa VD
Chọn ngẫu nhiên một số thực $x$ trong đoạn $[0;3]$. Tính xác suất để $x^2-3x+2<0$ (làm tròn đến hàng phần trăm).
::key 0,33
$x^2-3x+2<0\iff1<x<2$, độ dài $1$, nên $P=\frac13\approx0{,}33$.
:::
