---
title: "Xác suất có điều kiện"
slug: xac-suat-co-dieu-kien-lop-12
grade: 12
chapter: conditional-probability
description: "Toán lớp 12 • Xác suất có điều kiện. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Trong một bài toán giả định, $2\%$ dân số mắc bệnh. Xét nghiệm cho kết quả dương tính ở $90\%$ người mắc bệnh và $4\%$ người không mắc bệnh. Trong số những người dương tính, bao nhiêu phần trăm thực sự mắc bệnh?

Câu trả lời thường thấp hơn nhiều so với cảm giác ban đầu, và công thức Bayes sẽ cho thấy vì sao. Cẩm nang này đi từ xác suất có điều kiện đến công thức xác suất toàn phần và công thức Bayes.

## Kiến thức cần nhớ

:::definition Xác suất có điều kiện
Cho hai biến cố $A$ và $B$ với $P(B)>0$. Xác suất của $A$ **với điều kiện** $B$ đã xảy ra, kí hiệu $P(A\mid B)$, là
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$
Khi các kết quả đồng khả năng, ta có thể đếm: $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}$.
:::

:::theorem Công thức nhân xác suất
Với hai biến cố $A$, $B$ có xác suất dương:
$$P(A\cap B)=P(B)\cdot P(A\mid B)=P(A)\cdot P(B\mid A).$$
:::

:::theorem Công thức xác suất toàn phần
Cho hai biến cố $A$ và $B$ với $0<P(B)<1$. Khi đó
$$P(A)=P(B)\cdot P(A\mid B)+P(\overline{B})\cdot P(A\mid\overline{B}).$$
Tổng quát, nếu $B_1, B_2, \dots, B_n$ đôi một xung khắc, có xác suất dương và hợp của chúng là toàn bộ không gian mẫu (ta nói chúng tạo thành một **hệ biến cố đầy đủ**), thì
$$P(A)=P(B_1)P(A\mid B_1)+P(B_2)P(A\mid B_2)+\dots+P(B_n)P(A\mid B_n).$$
:::

:::theorem Công thức Bayes
Cho hai biến cố $A$, $B$ với $P(A)>0$ và $0<P(B)<1$. Khi đó
$$P(B\mid A)=\frac{P(B)\cdot P(A\mid B)}{P(A)}=\frac{P(B)\cdot P(A\mid B)}{P(B)\cdot P(A\mid B)+P(\overline B)\cdot P(A\mid\overline B)}.$$
Với hệ biến cố đầy đủ $B_1, \dots, B_n$: $P(B_i\mid A)=\dfrac{P(B_i)\cdot P(A\mid B_i)}{P(A)}$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Xác suất có điều kiện

Bạn dùng dạng này khi một thông tin mới làm thay đổi khả năng xảy ra của biến cố đang xét.

:::example
Một hộp có $4$ viên bi trắng và $6$ viên bi đen. Lấy lần lượt hai viên không hoàn lại. Tính xác suất cả hai viên đều đen, và xác suất viên thứ hai trắng biết viên thứ nhất đen.

**Kiến thức:** công thức nhân $P(A\cap B)=P(A)\cdot P(B\mid A)$; sau lần lấy đầu, hộp còn $9$ viên.

**Các bước gợi ý**
1. $P(\text{đen lần 1})=\dfrac{6}{10}$, $P(\text{đen lần 2}\mid\text{đen lần 1})=\dfrac59$.
2. Nếu lần đầu đen thì còn $4$ trắng trong $9$ viên.

**Lời giải**

Gọi $A_1$ là biến cố "viên thứ nhất đen", $A_2$ là biến cố "viên thứ hai đen", $T_2$ là biến cố "viên thứ hai trắng".

Xác suất cả hai viên đều đen. Ban đầu hộp có $10$ viên, trong đó $6$ viên đen, nên $P(A_1)=\dfrac{6}{10}$. Sau khi lấy một viên đen (không hoàn lại), hộp còn $9$ viên, trong đó $5$ viên đen, nên $P(A_2\mid A_1)=\dfrac59$. Theo công thức nhân xác suất,
$$P(A_1\cap A_2)=P(A_1)\cdot P(A_2\mid A_1)=\frac{6}{10}\cdot\frac59=\frac{30}{90}=\frac13.$$

Xác suất viên thứ hai trắng biết viên thứ nhất đen. Sau khi lấy một viên đen, hộp còn $9$ viên, trong đó $4$ viên trắng, nên
$$P(T_2\mid A_1)=\frac49.$$

Vậy xác suất cả hai viên đều đen bằng $\dfrac13$, và xác suất viên thứ hai trắng biết viên thứ nhất đen bằng $\dfrac49$.
:::

### Dạng 2. Công thức xác suất toàn phần và công thức Bayes

Khi kết quả có thể đến từ nhiều nguồn, công thức toàn phần gom chúng lại và công thức Bayes giúp lần ngược về nguồn.

:::example
Hộp I có $4$ bi đỏ, $6$ bi xanh; hộp II có $7$ bi đỏ, $3$ bi xanh. Gieo một con xúc xắc: nếu được mặt $1$ hoặc $2$ chấm thì chọn hộp I, ngược lại chọn hộp II; rồi lấy ngẫu nhiên một viên bi từ hộp đã chọn. Tính xác suất lấy được bi đỏ và xác suất bi đỏ đó từ hộp I.

**Kiến thức:** $P(\text{hộp I})=\dfrac26=\dfrac13$.

**Các bước gợi ý**
1. $P(\text{đỏ})=\dfrac13\cdot\dfrac4{10}+\dfrac23\cdot\dfrac7{10}$.
2. Dùng công thức Bayes.

**Lời giải**

Gọi $B$ là biến cố "Chọn hộp I" và $A$ là biến cố "Lấy được bi đỏ".

Hộp I được chọn khi xúc xắc ra mặt $1$ hoặc $2$ chấm, nên $P(B)=\dfrac26=\dfrac13$ và $P\left(\overline B\right)=\dfrac23$.

Hộp I có $4$ bi đỏ trong $10$ bi, nên $P(A\mid B)=\dfrac{4}{10}$; hộp II có $7$ bi đỏ trong $10$ bi, nên $P\left(A\mid\overline B\right)=\dfrac{7}{10}$.

Theo công thức xác suất toàn phần,
$$P(A)=\frac13\cdot\frac{4}{10}+\frac23\cdot\frac{7}{10}=\frac{4}{30}+\frac{14}{30}=\frac{18}{30}=\frac35.$$

Theo công thức Bayes,
$$P(B\mid A)=\frac{P(B)P(A\mid B)}{P(A)}=\frac{\frac{4}{30}}{\frac{18}{30}}=\frac{4}{18}=\frac29.$$

Vậy xác suất lấy được bi đỏ là $\dfrac35$, và xác suất bi đỏ đó từ hộp I là $\dfrac29$.
:::

### Dạng 3. Lấy bi không hoàn lại

Lấy bi không hoàn lại là ví dụ quen thuộc, vì lần rút đầu làm thay đổi hộp bi cho lần sau.

:::example
Một hộp có $5$ viên bi đỏ và $3$ viên bi xanh. Lấy lần lượt hai viên, không hoàn lại. Tính xác suất cả hai viên đều đỏ, và xác suất viên thứ hai đỏ biết viên thứ nhất xanh.

**Lời giải**

Gọi $D_1$, $D_2$: "viên thứ nhất, thứ hai màu đỏ". Lần đầu có $5$ đỏ trong $8$ viên. Nếu lần đầu đã lấy một viên đỏ thì còn $4$ đỏ trong $7$ viên:

$$P(D_1\cap D_2)=P(D_1)\cdot P(D_2\mid D_1)=\frac58\cdot\frac47=\frac{20}{56}=\frac{5}{14}.$$

Nếu lần đầu lấy viên xanh thì hộp còn $5$ đỏ, $2$ xanh, nên $P(D_2\mid \overline{D_1})=\dfrac57$.
:::

### Dạng 4. Hai máy cùng sản xuất

Bài hai máy sản xuất cho thấy cách lần ngược từ một sản phẩm lỗi về nơi nó được làm ra.

:::example
Một xưởng có hai máy cùng làm một loại sản phẩm. Máy I làm $60\%$ số sản phẩm, với tỉ lệ lỗi $2\%$; máy II làm $40\%$, với tỉ lệ lỗi $5\%$. Lấy ngẫu nhiên một sản phẩm của xưởng. Tính xác suất sản phẩm đó bị lỗi.

**Lời giải**

Gọi $B$: "sản phẩm do máy I làm", $A$: "sản phẩm bị lỗi". Đề cho $P(B)=0{,}6$, $P(A\mid B)=0{,}02$, $P(\overline B)=0{,}4$, $P(A\mid\overline B)=0{,}05$. Cộng hai đường đi dẫn đến "lỗi":

$$P(A)=0{,}6\cdot0{,}02+0{,}4\cdot0{,}05=0{,}012+0{,}02=0{,}032.$$

Vậy xác suất sản phẩm bị lỗi là $0{,}032$, tức $3{,}2\%$.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Nhầm $P(A\mid B)$ với $P(B\mid A)$.** Trong một ví dụ giả định, có $45$ trong số $50$ người bệnh nhận kết quả dương tính và tổng cộng có $140$ người dương tính.

**Dễ nhầm.** "xét nghiệm đúng với $90\%$ người bệnh, nên người dương tính có $90\%$ khả năng mắc bệnh".

**Vì sao?** Đó là $P(\text{dương}\mid\text{bệnh})$, không phải $P(\text{bệnh}\mid\text{dương})$.

**Sửa lại.** $P(\text{bệnh}\mid\text{dương})=\dfrac{45}{140}\approx0{,}32$.
:::

:::warning
**Chia cho cả không gian mẫu.**

**Dễ nhầm.** Khi gieo hai xúc xắc cân đối, gọi $B$ là biến cố tổng bằng $6$ và $A$ là biến cố xúc xắc đầu tiên ra số chẵn. Nếu tính trên cả $36$ kết quả, bạn sẽ ghi sai $P(A\mid B)=\dfrac{2}{36}$.

**Vì sao?** Khi đã biết $B$ xảy ra thì chỉ còn $5$ kết quả.

**Sửa lại.** $\dfrac25$.
:::

:::warning
**Thiếu một nhánh.** Dễ chỉ nhìn máy I thôi. Sai: ở ví dụ hai máy, $P(\text{lỗi})=0{,}6\cdot0{,}02=0{,}012$. Lí do sai: sản phẩm lỗi còn có thể đến từ máy II. Đúng: cộng cả hai nhánh, được $0{,}032$.
:::

:::warning
**Chia nhầm mẫu số.** Sai: $P(A\mid B)=\dfrac{P(A\cap B)}{P(A)}$. Lí do sai: điều kiện là $B$, nên chia cho $P(B)$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Đọc điều kiện sau dấu gạch đứng trước. Khi đã biết điều kiện ấy xảy ra, những trường hợp nào còn được tính trong mẫu số?

### Nhận biết

:::exercise Nhận biết
Gieo một con xúc xắc cân đối. Biết xuất hiện mặt lẻ, tính xác suất số chấm không vượt quá $3$.

::hint
**Kiến thức:** $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}$ khi các kết quả đồng khả năng.

**Các bước gợi ý**
1. Liệt kê $B=\{1; 3; 5\}$.
2. Đếm các phần tử của $B$ không vượt quá $3$.

::solution
Gọi $A$ là biến cố "số chấm không vượt quá $3$" và $B$ là biến cố "xuất hiện mặt lẻ". Cần tính $P(A\mid B)$.

Không gian mẫu là $\Omega=\{1; 2; 3; 4; 5; 6\}$ gồm $6$ kết quả đồng khả năng. Ta có $B=\{1; 3; 5\}$ nên $n(B)=3$.

Các kết quả thuận lợi cho cả $A$ và $B$ là $A\cap B=\{1; 3\}$, nên $n(A\cap B)=2$.

Áp dụng công thức $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}$, ta được
$$P(A\mid B)=\frac23.$$

Vậy xác suất số chấm không vượt quá $3$, biết xuất hiện mặt lẻ, bằng $\dfrac23$.
:::

:::exercise Nhận biết
Cho $P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\cap B)=0{,}2$. Tính $P(A\mid B)$, $P(B\mid A)$ và cho biết $A$, $B$ có độc lập không.

::hint
**Kiến thức:** định nghĩa xác suất có điều kiện; độc lập khi $P(A\mid B)=P(A)$.

**Các bước gợi ý**
1. Chia $P(A\cap B)$ cho $P(B)$, rồi cho $P(A)$.
2. So sánh $P(A\mid B)$ với $P(A)$.

::solution
Áp dụng công thức xác suất có điều kiện $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ và $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, ta có
$$P(A\mid B)=\frac{0{,}2}{0{,}4}=0{,}5,\qquad P(B\mid A)=\frac{0{,}2}{0{,}5}=0{,}4.$$

Xét tính độc lập. Ta có $P(A\mid B)=0{,}5=P(A)$. Ngoài ra $P(A)\cdot P(B)=0{,}5\cdot0{,}4=0{,}2=P(A\cap B)$.

Vậy $P(A\mid B)=0{,}5$, $P(B\mid A)=0{,}4$ và hai biến cố $A$, $B$ độc lập.
:::

### Thông hiểu

:::exercise Thông hiểu
Một lớp có $40$ học sinh: $20$ nam, trong đó $14$ bạn thích môn Toán; $20$ nữ, trong đó $10$ bạn thích môn Toán. Chọn ngẫu nhiên một học sinh. Tính xác suất bạn đó thích Toán biết đó là bạn nữ, và xác suất bạn đó là nam biết bạn thích Toán.

::hint
**Kiến thức:** lập bảng hai chiều; điều kiện nằm ở hàng nào (cột nào) thì chỉ đọc hàng (cột) đó.

**Các bước gợi ý**
1. Số bạn thích Toán: $14+10=24$.
2. Tính $\dfrac{10}{20}$ và $\dfrac{14}{24}$.

::solution
Gọi $A$ là biến cố "học sinh được chọn thích Toán", $N$ là biến cố "học sinh được chọn là nữ", $M$ là biến cố "học sinh được chọn là nam".

Số học sinh thích Toán là $14+10=24$. Ta có
$$P(N)=\frac{20}{40},\qquad P(A)=\frac{24}{40},\qquad P(A\cap N)=\frac{10}{40},\qquad P(A\cap M)=\frac{14}{40}.$$

Xác suất bạn đó thích Toán biết đó là bạn nữ:
$$P(A\mid N)=\frac{P(A\cap N)}{P(N)}=\frac{10/40}{20/40}=\frac{10}{20}=\frac12.$$

Xác suất bạn đó là nam biết bạn thích Toán:
$$P(M\mid A)=\frac{P(A\cap M)}{P(A)}=\frac{14/40}{24/40}=\frac{14}{24}=\frac7{12}.$$

Vậy xác suất bạn đó thích Toán biết là bạn nữ bằng $\dfrac12$, và xác suất bạn đó là nam biết bạn thích Toán bằng $\dfrac7{12}$.
:::

:::exercise Thông hiểu
Một trường có hai cơ sở: $70\%$ học sinh học ở cơ sở 1, $30\%$ ở cơ sở 2. Tỉ lệ học sinh đi xe đạp đến trường ở hai cơ sở lần lượt là $20\%$ và $50\%$. Chọn ngẫu nhiên một học sinh của trường. Tính xác suất học sinh đó đi xe đạp. Nếu học sinh đó đi xe đạp, xác suất bạn ấy học ở cơ sở 2 là bao nhiêu?

::hint
**Kiến thức:** hai cơ sở là hai trường hợp đối nhau.

**Các bước gợi ý**
1. Cộng hai đường đi dẫn đến "đi xe đạp".
2. Chia đường đi qua cơ sở 2 cho tổng.

::solution
Gọi $B$ là biến cố "Học sinh được chọn học ở cơ sở 2" và $A$ là biến cố "Học sinh được chọn đi xe đạp". Theo đề bài,
$$P(B)=0{,}3;\quad P\left(\overline B\right)=0{,}7;\quad P(A\mid B)=0{,}5;\quad P\left(A\mid\overline B\right)=0{,}2.$$

Theo công thức xác suất toàn phần,
$$P(A)=P\left(\overline B\right)P\left(A\mid\overline B\right)+P(B)P(A\mid B)=0{,}7\cdot0{,}2+0{,}3\cdot0{,}5=0{,}14+0{,}15=0{,}29.$$

Theo công thức Bayes,
$$P(B\mid A)=\frac{P(B)P(A\mid B)}{P(A)}=\frac{0{,}15}{0{,}29}=\frac{15}{29}\approx0{,}517.$$

Vậy xác suất học sinh đi xe đạp là $0{,}29$; nếu học sinh đi xe đạp thì xác suất bạn ấy học ở cơ sở 2 là $\dfrac{15}{29}\approx0{,}517$.
:::

:::exercise Thông hiểu
Cho $P(B)=0{,}3$, $P(A\mid B)=0{,}6$ và $P(A\mid\overline B)=0{,}2$. Tính $P(A)$ và $P(B\mid A)$.

::hint
**Kiến thức:** công thức xác suất toàn phần và công thức Bayes.

**Các bước gợi ý**
1. $P(\overline B)=0{,}7$.
2. Tính $P(A)$, rồi chia $0{,}3\cdot0{,}6$ cho $P(A)$.

::solution
Ta có $P\left(\overline B\right)=1-P(B)=1-0{,}3=0{,}7$.

Theo công thức xác suất toàn phần,
$$P(A)=P(B)\cdot P(A\mid B)+P\left(\overline B\right)\cdot P\left(A\mid\overline B\right)=0{,}3\cdot0{,}6+0{,}7\cdot0{,}2=0{,}18+0{,}14=0{,}32.$$

Theo công thức Bayes,
$$P(B\mid A)=\frac{P(B)\cdot P(A\mid B)}{P(A)}=\frac{0{,}18}{0{,}32}=\frac{9}{16}=0{,}5625.$$

Vậy $P(A)=0{,}32$ và $P(B\mid A)=0{,}5625$.
:::

### Vận dụng

:::exercise Vận dụng
Một hộp có $10$ tấm thẻ đánh số từ $1$ đến $10$. Rút ngẫu nhiên một thẻ. Gọi $A$: "số trên thẻ chẵn", $B$: "số trên thẻ lớn hơn hoặc bằng $7$". Mỗi khẳng định sau đúng hay sai?

a) $P(B)=0{,}4$.

b) $P(A\mid B)=\dfrac12$.

c) $P(B\mid A)=\dfrac25$.

d) $A$ và $B$ không độc lập.

::hint
**Kiến thức:** $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}$; độc lập khi $P(A\mid B)=P(A)$.

**Các bước gợi ý**
1. Liệt kê $B=\{7; 8; 9; 10\}$ và $A\cap B=\{8; 10\}$.
2. So sánh $P(A\mid B)$ với $P(A)=\dfrac12$.

::solution
Không gian mẫu $\Omega=\{1; 2; \dots; 10\}$ gồm $10$ kết quả đồng khả năng. Ta có $A=\{2; 4; 6; 8; 10\}$ nên $n(A)=5$ và $P(A)=\dfrac5{10}=\dfrac12$. Ta có $B=\{7; 8; 9; 10\}$ nên $n(B)=4$. Giao của hai biến cố là $A\cap B=\{8; 10\}$ nên $n(A\cap B)=2$.

a) **Đúng.** Ta có $P(B)=\dfrac{n(B)}{n(\Omega)}=\dfrac4{10}=0{,}4$.

b) **Đúng.** Ta có $P(A\mid B)=\dfrac{n(A\cap B)}{n(B)}=\dfrac24=\dfrac12$.

c) **Đúng.** Trong $5$ phần tử của $A$ có $2$ phần tử là $8$ và $10$ thuộc $B$, nên $P(B\mid A)=\dfrac{n(A\cap B)}{n(A)}=\dfrac25$.

d) **Sai.** Ta có $P(A\mid B)=\dfrac12=P(A)$. Ngoài ra $P(A)\cdot P(B)=\dfrac12\cdot0{,}4=0{,}2=\dfrac2{10}=P(A\cap B)$. Do đó $A$ và $B$ độc lập, nên khẳng định "$A$ và $B$ không độc lập" là sai.

Vậy các mệnh đề a), b), c) đúng; mệnh đề d) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Đúng; d) Sai.
:::

:::exercise Vận dụng
Xác suất trời mưa vào một buổi sáng là $0{,}25$. Nếu trời mưa, xe buýt đến trễ với xác suất $0{,}6$; nếu không mưa, xe đến trễ với xác suất $0{,}2$. Mỗi khẳng định sau đúng hay sai?

a) Xác suất xe buýt đến trễ là $0{,}3$.

b) Xác suất xe đến trễ khi trời không mưa là $0{,}8$.

c) Biết xe đến trễ, xác suất trời mưa là $0{,}5$.

d) Biết xe không đến trễ, xác suất trời mưa nhỏ hơn $0{,}25$.

::hint
**Kiến thức:** công thức xác suất toàn phần và công thức Bayes; $P(\text{không trễ}\mid\text{mưa})=1-0{,}6$.

**Các bước gợi ý**
1. Tính $P(\text{trễ})$.
2. Áp dụng công thức Bayes cho "trễ" và cho "không trễ".

::solution
Gọi $M$ là biến cố "Trời mưa" và $T$ là biến cố "Xe buýt đến trễ". Theo đề bài,
$$P(M)=0{,}25;\quad P\left(\overline M\right)=0{,}75;\quad P(T\mid M)=0{,}6;\quad P\left(T\mid\overline M\right)=0{,}2.$$

a) **Đúng.** Theo công thức xác suất toàn phần,
$$P(T)=0{,}25\cdot0{,}6+0{,}75\cdot0{,}2=0{,}15+0{,}15=0{,}3.$$

b) **Sai.** Đề bài cho $P\left(T\mid\overline M\right)=0{,}2$. Số $0{,}8=1-0{,}2$ là xác suất xe **không** đến trễ khi trời không mưa.

c) **Đúng.** Theo công thức Bayes,
$$P(M\mid T)=\frac{P(M)P(T\mid M)}{P(T)}=\frac{0{,}15}{0{,}3}=0{,}5.$$

d) **Đúng.** Ta có $P\left(\overline T\right)=1-0{,}3=0{,}7$ và $P\left(\overline T\mid M\right)=1-0{,}6=0{,}4$. Theo công thức Bayes,
$$P\left(M\mid\overline T\right)=\frac{P(M)P\left(\overline T\mid M\right)}{P\left(\overline T\right)}=\frac{0{,}25\cdot0{,}4}{0{,}7}=\frac17\approx0{,}143<0{,}25.$$

Vậy các khẳng định a), c), d) đúng; khẳng định b) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Đúng.
:::

:::exercise Vận dụng
Gieo một đồng xu cân đối ba lần. Gọi $A$: "lần đầu xuất hiện mặt ngửa", $B$: "có ít nhất hai lần xuất hiện mặt ngửa". Tính $P(A\mid B)$, $P(B\mid A)$ và cho biết $A$, $B$ có độc lập không.

::hint
**Kiến thức:** liệt kê $8$ kết quả đồng khả năng; độc lập khi $P(A\mid B)=P(A)$.

**Các bước gợi ý**
1. Viết $B$ (kí hiệu N là ngửa, S là sấp): NNS, NSN, SNN, NNN.
2. Đếm $A\cap B$, rồi chia cho $n(B)$ và cho $n(A)=4$.

::solution
Kí hiệu N là mặt ngửa, S là mặt sấp. Không gian mẫu gồm $2^3=8$ kết quả đồng khả năng.

Biến cố $A$ "lần đầu xuất hiện mặt ngửa": $A=\{\text{NNN}; \text{NNS}; \text{NSN}; \text{NSS}\}$, nên $P(A)=\dfrac48=\dfrac12$.

Biến cố $B$ "có ít nhất hai lần xuất hiện mặt ngửa": $B=\{\text{NNN}; \text{NNS}; \text{NSN}; \text{SNN}\}$, nên $P(B)=\dfrac48=\dfrac12$.

Giao của hai biến cố là $A\cap B=\{\text{NNS}; \text{NSN}; \text{NNN}\}$ có $3$ phần tử, nên $P(A\cap B)=\dfrac38$.

Áp dụng công thức xác suất có điều kiện,
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}=\frac{3/8}{4/8}=\frac34,\qquad P(B\mid A)=\frac{P(A\cap B)}{P(A)}=\frac{3/8}{4/8}=\frac34.$$

Xét tính độc lập. Ta có $P(A)=\dfrac12\neq\dfrac34=P(A\mid B)$ (hay $P(A)\cdot P(B)=\dfrac14\neq\dfrac38=P(A\cap B)$), nên $A$ và $B$ không độc lập: biết lần đầu ngửa thì dễ có ít nhất hai mặt ngửa hơn.

Vậy $P(A\mid B)=\dfrac34$, $P(B\mid A)=\dfrac34$ và hai biến cố $A$, $B$ không độc lập.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Trong một mô hình giả định, một bệnh có ở $2\%$ dân số. Xét nghiệm dương tính với $90\%$ người bệnh và dương tính nhầm với $4\%$ người không bệnh.

a) Một người có kết quả dương tính. Tính xác suất người đó mắc bệnh.
b) Người đó làm lại xét nghiệm và vẫn dương tính (hai lần xét nghiệm độc lập với nhau ở mỗi người). Tính lại xác suất người đó mắc bệnh.

::hint
**Kiến thức:** công thức Bayes; với hai lần độc lập, xác suất hai lần dương tính là $0{,}9^2$ nếu bệnh và $0{,}04^2$ nếu không bệnh.

**Các bước gợi ý**
1. a) Tử số $0{,}02\cdot0{,}9$; mẫu số cộng thêm $0{,}98\cdot0{,}04$.
2. b) Thay $0{,}9$ bằng $0{,}81$ và $0{,}04$ bằng $0{,}0016$.

::solution

Nhóm có kết quả dương tính gồm cả người mắc bệnh lẫn người không mắc bệnh. Cần tính xác suất của cả hai nhánh trước khi lập tỉ số.

Gọi $B$ là biến cố "Người đó mắc bệnh". Ta có $P(B)=0{,}02$ và $P\left(\overline B\right)=0{,}98$.

a) Gọi $D$ là biến cố "Xét nghiệm dương tính". Ta có $P(D\mid B)=0{,}9$ và $P\left(D\mid\overline B\right)=0{,}04$.

Theo công thức xác suất toàn phần,
$$P(D)=0{,}02\cdot0{,}9+0{,}98\cdot0{,}04=0{,}018+0{,}0392=0{,}0572.$$

Theo công thức Bayes,
$$P(B\mid D)=\frac{0{,}018}{0{,}0572}\approx0{,}315.$$

Vậy xác suất người đó mắc bệnh khoảng $0{,}315$.

b) Gọi $D_2$ là biến cố "Cả hai lần xét nghiệm đều dương tính". Vì hai lần xét nghiệm độc lập với nhau ở mỗi người nên
$$P(D_2\mid B)=0{,}9^2=0{,}81;\qquad P\left(D_2\mid\overline B\right)=0{,}04^2=0{,}0016.$$

Theo công thức Bayes,
$$P(B\mid D_2)=\frac{0{,}02\cdot0{,}81}{0{,}02\cdot0{,}81+0{,}98\cdot0{,}0016}=\frac{0{,}0162}{0{,}017768}\approx0{,}912.$$

Vậy sau hai lần dương tính, xác suất người đó mắc bệnh khoảng $0{,}912$.

**Đáp số.** a) $\approx0{,}315$; b) $\approx0{,}912$.
:::

:::exercise Vận dụng cao
Lớp 40 bạn có 24 bạn chơi bóng đá, 18 bạn chơi bóng rổ, 10 chơi cả hai. Chọn ngẫu nhiên một bạn. Gọi $D$ và $R$ lần lượt là các biến cố bạn đó chơi bóng đá và chơi bóng rổ. Tính $P(R|D)$ và $P(D|R)$.
::hint
Mẫu số là số bạn thuộc nhóm sau dấu điều kiện.
::solution
$P(R|D)=10/24=5/12$; $P(D|R)=10/18=5/9$. Kiểm tra hợp có $24+18-10=32\le40$ bạn.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Xác suất có điều kiện](lesson:conditional-probability-intro)
- [Công thức xác suất toàn phần và công thức Bayes](lesson:total-probability-bayes)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:conditional-probability) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
