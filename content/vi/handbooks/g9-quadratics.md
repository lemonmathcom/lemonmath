---
title: "Hàm số y = ax², phương trình bậc hai và định lí Viète"
slug: ham-so-y-ax2-phuong-trinh-bac-hai-va-dinh-li-viete-lop-9
grade: 9
chapter: g9-quadratics
description: "Toán lớp 9 • Hàm số y = ax², phương trình bậc hai và định lí Viète. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Một chiếc điện thoại giá $5$ triệu đồng, sau hai lần giảm cùng một tỉ lệ chỉ còn $4{,}05$ triệu đồng. Mỗi lần cửa hàng đã giảm bao nhiêu phần trăm?

Mình chọn mở cẩm nang bằng một câu hỏi đời thường như thế, bởi đằng sau tấm biển giảm giá quen thuộc ngoài cửa hàng lại là một phương trình bậc hai đang lặng lẽ chờ bạn gọi tên. Trong những trang tiếp theo, chúng ta sẽ cùng đi một quãng khá dài nhưng rất đáng, từ hình dáng cong mềm của đồ thị hàm số y = ax² đến cách giải phương trình bậc hai, rồi dừng chân ở định lí Viète. Nếu có lúc thấy mình đi chậm, bạn cứ thong thả, vì hiểu chắc từng bước bao giờ cũng quý hơn đi thật nhanh.

## Kiến thức cần nhớ

:::definition Hàm số $y=ax^2$
Hàm số có dạng $y=ax^2$, trong đó $a$ là một số thực khác $0$, xác định với mọi số thực $x$. Số $a$ gọi là **hệ số** của hàm số.
:::

:::definition Phương trình bậc hai một ẩn
Phương trình bậc hai một ẩn (nói gọn là phương trình bậc hai) là phương trình có dạng
$$ax^2+bx+c=0,$$
trong đó $x$ là ẩn; $a$, $b$, $c$ là những số cho trước gọi là các **hệ số** và $a\neq0$.
:::

:::theorem Công thức nghiệm của phương trình bậc hai
Xét phương trình $ax^2+bx+c=0$ ($a\neq0$) và **biệt thức** $\Delta=b^2-4ac$.
- Nếu $\Delta>0$ thì phương trình có hai nghiệm phân biệt $x_1=\dfrac{-b+\sqrt\Delta}{2a}$, $x_2=\dfrac{-b-\sqrt\Delta}{2a}$.
- Nếu $\Delta=0$ thì phương trình có nghiệm kép $x_1=x_2=-\dfrac{b}{2a}$.
- Nếu $\Delta<0$ thì phương trình vô nghiệm.
:::

:::theorem Công thức nghiệm thu gọn
Xét phương trình $ax^2+bx+c=0$ ($a\neq0$) với $b=2b'$ và $\Delta'=b'^2-ac$.
- Nếu $\Delta'>0$ thì phương trình có hai nghiệm phân biệt $x_{1,2}=\dfrac{-b'\pm\sqrt{\Delta'}}{a}$.
- Nếu $\Delta'=0$ thì phương trình có nghiệm kép $x_1=x_2=-\dfrac{b'}{a}$.
- Nếu $\Delta'<0$ thì phương trình vô nghiệm.
:::

:::theorem Định lí Viète
Nếu $x_1$, $x_2$ là hai nghiệm của phương trình $ax^2+bx+c=0$ ($a\neq0$) thì
$$x_1+x_2=-\frac{b}{a},\qquad x_1x_2=\frac{c}{a}.$$
:::

:::theorem Nhẩm nghiệm
- Nếu $a+b+c=0$ thì phương trình $ax^2+bx+c=0$ có hai nghiệm $x_1=1$, $x_2=\dfrac ca$.
- Nếu $a-b+c=0$ thì phương trình có hai nghiệm $x_1=-1$, $x_2=-\dfrac ca$.
:::

:::theorem Tìm hai số biết tổng và tích
Nếu hai số có tổng bằng $S$ và tích bằng $P$ thì hai số đó là hai nghiệm của phương trình
$$x^2-Sx+P=0.$$
Điều kiện để có hai số đó là $S^2-4P\geq0$.
:::

:::definition Các bước giải bài toán bằng cách lập phương trình
**Bước 1.** Lập phương trình:
- Chọn ẩn số và đặt điều kiện thích hợp cho ẩn (kèm đơn vị);
- Biểu diễn các đại lượng chưa biết khác theo ẩn và các đại lượng đã biết;
- Lập phương trình biểu thị mối quan hệ giữa các đại lượng.

**Bước 2.** Giải phương trình.

**Bước 3.** Kiểm tra xem trong các nghiệm của phương trình, nghiệm nào thoả mãn điều kiện của ẩn, rồi kết luận.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Hàm số y = ax² (a ≠ 0)

Khi đứng trước một parabol, dù phải tự tay vẽ nó hay chỉ cần xem một điểm có nằm trên đường cong ấy không, bạn hãy nhớ rằng mọi câu trả lời đều bắt đầu từ một việc rất giản dị: thay toạ độ của điểm vào công thức rồi bình tĩnh so sánh hai vế.

:::example
Trong các điểm $A(1; 2)$, $B(-2; 8)$, $C(3; 18)$, $D(-1; -2)$, điểm nào thuộc đồ thị của hàm số $y=2x^2$?

**Kiến thức:** $M(x_0; y_0)$ thuộc đồ thị khi và chỉ khi $y_0=2x_0^2$.

**Gợi ý.** Tính $2x_0^2$ cho từng điểm và so sánh với $y_0$.

**Lời giải**

Trước khi tính, mình mong bạn nhìn bài này như một phép thử nho nhỏ dành cho từng điểm. Mỗi điểm chỉ được nhận vào đồ thị khi tung độ của nó khớp đúng với giá trị mà công thức trả về, nên việc của chúng ta chỉ là kiên nhẫn kiểm tra lần lượt, không bỏ sót điểm nào.

Điểm $M(x_0; y_0)$ thuộc đồ thị của hàm số $y=2x^2$ khi và chỉ khi $y_0=2x_0^2$. Ta kiểm tra lần lượt từng điểm:

- $A(1; 2)$: $2\cdot1^2=2$, bằng tung độ của $A$. Điểm $A$ thuộc đồ thị.
- $B(-2; 8)$: $2\cdot(-2)^2=8$, bằng tung độ của $B$. Điểm $B$ thuộc đồ thị.
- $C(3; 18)$: $2\cdot3^2=18$, bằng tung độ của $C$. Điểm $C$ thuộc đồ thị.
- $D(-1; -2)$: $2\cdot(-1)^2=2\neq-2$. Điểm $D$ không thuộc đồ thị.

Vậy các điểm $A$, $B$, $C$ thuộc đồ thị của hàm số $y=2x^2$; điểm $D$ không thuộc đồ thị.

**Đáp số.** $A$, $B$, $C$.
:::

### Dạng 2. Phương trình bậc hai một ẩn

Có một con số nhỏ mà mình luôn mong bạn tính đầu tiên mỗi khi gặp phương trình bậc hai, đó là biệt thức, bởi chỉ cần nhìn dấu của nó thôi, bạn đã biết trước phương trình có hai nghiệm, một nghiệm kép hay vô nghiệm. Nhờ vậy, bạn không phải loay hoay với những phép tính chẳng dẫn tới đâu.

:::example
Giải các phương trình sau:

a) $(x+1)(x-3)=2x-7$.

b) $x(x+2)=3(x+4)$.

**Kiến thức:** khai triển, chuyển vế để đưa về dạng $ax^2+bx+c=0$.

**Các bước gợi ý**
1. Khai triển hai vế, chuyển tất cả sang vế trái.
2. Giải phương trình bậc hai nhận được.

**Lời giải**

Cả hai phương trình đều chưa nằm sẵn ở dạng quen thuộc, nên việc đầu tiên, cũng là việc mình mong bạn làm thật cẩn thận, là khai triển rồi chuyển mọi hạng tử về một vế. Chỉ khi phương trình đã gọn gàng thì các hệ số mới hiện ra rõ ràng để ta tính biệt thức.

a) Khai triển vế trái, ta có $(x+1)(x-3)=x^2-2x-3$. Phương trình trở thành
$$x^2-2x-3=2x-7\iff x^2-4x+4=0.$$

Phương trình này có $a=1$, $b'=-2$, $c=4$, nên $\Delta'=(-2)^2-1\cdot4=0$.

Do đó phương trình có nghiệm kép $x_1=x_2=-\dfrac{b'}{a}=2$.

Vậy phương trình có nghiệm $x=2$.

b) Khai triển hai vế, ta có
$$x^2+2x=3x+12\iff x^2-x-12=0.$$

Phương trình này có $a=1$, $b=-1$, $c=-12$, nên
$$\Delta=(-1)^2-4\cdot1\cdot(-12)=1+48=49>0,\quad \sqrt\Delta=7.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\frac{1+7}{2}=4;\qquad x_2=\frac{1-7}{2}=-3.$$

Vậy phương trình có hai nghiệm $x=4$ và $x=-3$.

**Đáp số.** a) $x=2$; b) $x=4$, $x=-3$.
:::

### Dạng 3. Định lí Viète và ứng dụng

Định lí Viète luôn mang lại một cảm giác rất dễ chịu, giống như được ai đó chỉ cho một lối tắt giữa khu vườn quen: chưa cần tìm ra từng nghiệm, bạn đã biết tổng và tích của chúng, và từ hai con số ấy, nhiều biểu thức tưởng rối rắm bỗng trở nên hiền lành.

:::example
Gọi $x_1$, $x_2$ là hai nghiệm của phương trình $x^2-3x-5=0$. Không giải phương trình, tính:

a) $x_1^2+x_2^2$.

b) $\dfrac1{x_1}+\dfrac1{x_2}$.

c) $x_1^2x_2+x_1x_2^2$.

**Kiến thức:** $S=x_1+x_2$, $P=x_1x_2$; viết mỗi biểu thức theo $S$, $P$.

**Các bước gợi ý**
1. Kiểm tra phương trình có hai nghiệm, tính $S$, $P$.
2. Dùng $S^2-2P$, $\dfrac SP$ và $x_1x_2(x_1+x_2)=PS$.

**Lời giải**

Đề bài dặn không giải phương trình, và đó là lời nhắc khéo để bạn nghĩ ngay đến tổng và tích. Thay vì đi tìm hai nghiệm lẻ khó viết, ta chỉ cần biến đổi mỗi biểu thức sao cho nó còn lại toàn tổng và tích, rồi để định lí Viète làm nốt phần việc còn lại.

Phương trình $x^2-3x-5=0$ có $a=1$ và $c=-5$ trái dấu, nên có hai nghiệm phân biệt $x_1$, $x_2$. Theo định lí Viète,
$$S=x_1+x_2=3;\qquad P=x_1x_2=-5.$$

a) Ta có
$$x_1^2+x_2^2=\left(x_1+x_2\right)^2-2x_1x_2=S^2-2P=3^2-2\cdot(-5)=9+10=19.$$

b) Vì $P=-5\neq0$ nên $x_1\neq0$, $x_2\neq0$. Ta có
$$\frac1{x_1}+\frac1{x_2}=\frac{x_1+x_2}{x_1x_2}=\frac{S}{P}=\frac{3}{-5}=-\frac35.$$

c) Đặt nhân tử chung, ta có
$$x_1^2x_2+x_1x_2^2=x_1x_2\left(x_1+x_2\right)=PS=(-5)\cdot3=-15.$$

Vậy a) $x_1^2+x_2^2=19$; b) $\dfrac1{x_1}+\dfrac1{x_2}=-\dfrac35$; c) $x_1^2x_2+x_1x_2^2=-15$.
:::

### Dạng 4. Giải bài toán bằng cách lập phương trình

Khi một phương trình bậc hai được lập ra từ chuyện làm ăn, chuyện đi lại hay chuyện giảm giá ngoài đời, lời giải chỉ thật sự trọn vẹn lúc bạn đặt từng nghiệm trở lại hoàn cảnh của đề. Một con số âm có thể đúng trên giấy, mà vẫn không thể là số sản phẩm hay vận tốc có thật.

:::example
Theo kế hoạch, một tổ sản xuất phải làm $600$ sản phẩm, mỗi ngày làm một số sản phẩm như nhau. Nhờ cải tiến kĩ thuật, mỗi ngày tổ làm thêm được $10$ sản phẩm nên hoàn thành sớm hơn kế hoạch $2$ ngày. Theo kế hoạch, mỗi ngày tổ phải làm bao nhiêu sản phẩm?

**Kiến thức:** $\text{số ngày}=\dfrac{\text{tổng số sản phẩm}}{\text{năng suất}}$.

**Các bước gợi ý**
1. Gọi năng suất kế hoạch là $x$ (sản phẩm/ngày), $x\in\mathbb{N}^*$.
2. Lập phương trình $\dfrac{600}{x}-\dfrac{600}{x+10}=2$.

**Lời giải**

Ở bài này, điều mình mong bạn nắm được trước tiên là mối liên hệ giữa tổng số sản phẩm, năng suất mỗi ngày và số ngày làm việc. Khi đã thấy số ngày theo kế hoạch và số ngày thực tế chênh nhau đúng hai ngày, phương trình gần như tự hiện ra trước mắt bạn.

Gọi số sản phẩm mỗi ngày theo kế hoạch là $x$ ($x\in\mathbb{N}^*$). Theo đề bài ta có phương trình

$$\frac{600}{x}-\frac{600}{x+10}=2\Leftrightarrow6000=2x(x+10)\Leftrightarrow x^2+10x-3000=0.$$

Ta có $\Delta'=25+3000=3025$, $\sqrt{\Delta'}=55$, nên $x=-5+55=50$ (thoả mãn) hoặc $x=-60$ (loại).

Vậy theo kế hoạch, mỗi ngày tổ phải làm $50$ sản phẩm.
:::

## Những lỗi dễ mắc

Những chỗ vấp dưới đây không phải lỗi của riêng ai, bởi rất nhiều bạn chăm chỉ, thuộc công thức hẳn hoi, vẫn trượt chân đúng ở những chỗ này. Mỗi lỗi đều đi kèm lí do và cách sửa, để lần sau gặp lại, bạn nhận ra ngay và nhẹ nhàng đi tiếp, thay vì tự trách mình.

:::warning
**Bình phương cả hệ số.**

Với $y=-2x^2$, khi thay $x=-3$, nhiều bạn vội viết $y=(-2\cdot(-3))^2=36$, vì mắt cứ quen nhìn cả cụm số đứng trước như thể chúng cùng chung một chiếc ngoặc. Thật ra chỉ riêng $x$ được bình phương, còn hệ số vẫn đứng yên bên ngoài, nên kết quả đúng là $y=-2\cdot(-3)^2=-18$, một con số âm rất hợp với chiếc parabol đang úp xuống.
:::

:::warning
**Sai dấu của $b$.** Với $2x^2-5x+2=0$, có bạn viết $x=\dfrac{-5\pm3}{4}$, một lỗi rất thường gặp khi ta tính nhanh trong lúc vội. Công thức nghiệm đòi lấy số đối của hệ số ấy, tức là $-b=-(-5)=5$, nên hai nghiệm phải được tính từ $x=\dfrac{5\pm3}{4}$, và chỉ cần dừng lại một nhịp ở dấu trừ nhỏ bé ấy, bạn đã tránh được cả một bài sai.
:::

:::warning
**Quên kiểm tra $\Delta$.** Gặp $x^2-2x+5=0$, có bạn hào hứng dùng ngay $S=2$, $P=5$ rồi tính ra $x_1^2+x_2^2=4-10=-6$, mà không để ý rằng tổng của hai bình phương thì chẳng bao giờ âm được. Con số lạ ấy là một lời báo rất thật thà rằng $\Delta'=1-5<0$ và phương trình vô nghiệm, nên trước khi nhờ đến định lí Viète, bạn luôn kiểm tra $\Delta\geq0$ đã nhé.
:::

:::warning
**Không đối chiếu điều kiện.** Đi hết một bài toán dài, giải xong phương trình, có bạn thở phào rồi viết luôn "vận tốc là $30$ km/h hoặc $-40$ km/h", trong khi chẳng chiếc xe nào chạy với vận tốc âm cả. Bạn hãy giữ lại chút sức cho bước cuối cùng, loại nghiệm không thoả mãn điều kiện ($x>0$) rồi mới kết luận, vì đó là lúc bài toán trở về với đời thật.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần, mỗi mức một chút, như người leo dốc biết dừng lại lấy hơi. Có những bài sẽ khiến bạn loay hoay khá lâu trên giấy nháp, nhưng chính những phút loay hoay thật sự ấy mới làm cho lời giải xem sau đó sáng ra và ở lại trong đầu bạn lâu hơn hẳn.

**Tự kiểm tra.** Khi đã tìm được hai nghiệm, bạn thử tính nhanh tổng và tích của chúng rồi đặt cạnh các hệ số, trước lúc kiên nhẫn thay từng nghiệm vào phương trình. Hai kết quả ấy có khớp nhau như định lí Viète đã hứa hay không?

### Nhận biết

:::exercise Nhận biết
Cho hàm số $y=3x^2$. Tính giá trị của $y$ khi $x=-2$; $x=0$; $x=\dfrac13$; $x=\sqrt3$.

::hint
**Kiến thức:** thay giá trị của $x$ vào công thức, bình phương trước rồi nhân với $3$.

**Các bước gợi ý**
1. Tính $x^2$ cho từng giá trị.
2. Nhân kết quả với $3$.

::solution
Thay lần lượt từng giá trị của $x$ vào công thức $y=3x^2$, ta được:

- Với $x=-2$: $y=3\cdot(-2)^2=3\cdot4=12$.
- Với $x=0$: $y=3\cdot0^2=0$.
- Với $x=\dfrac13$: $y=3\cdot\left(\dfrac13\right)^2=3\cdot\dfrac19=\dfrac13$.
- Với $x=\sqrt3$: $y=3\cdot\left(\sqrt3\right)^2=3\cdot3=9$.

Vậy các giá trị của $y$ lần lượt là $12$; $0$; $\dfrac13$; $9$.
:::

:::exercise Nhận biết
Giải các phương trình sau:

a) $5x^2-20=0$.

b) $-2x^2+6x=0$.

::hint
**Kiến thức:** $b=0$ thì đưa về $x^2=k$; $c=0$ thì đặt nhân tử chung.

**Các bước gợi ý**
1. a) Chuyển vế, chia cho $5$.
2. b) Viết $-2x(x-3)=0$.

::solution
a) Ta có $5x^2-20=0$, suy ra $5x^2=20$, hay $x^2=4$.

Do đó $x=2$ hoặc $x=-2$.

Vậy phương trình có hai nghiệm $x=2$ và $x=-2$.

b) Đặt nhân tử chung, ta có
$$-2x^2+6x=0\iff -2x(x-3)=0.$$

Suy ra $-2x=0$ hoặc $x-3=0$, tức là $x=0$ hoặc $x=3$.

Vậy phương trình có hai nghiệm $x=0$ và $x=3$.

**Đáp số.** a) $x=2$, $x=-2$; b) $x=0$, $x=3$.
:::

### Thông hiểu

:::exercise Thông hiểu
Không giải phương trình, tính tổng và tích các nghiệm (nếu có) của mỗi phương trình sau:

a) $x^2-6x+2=0$.

b) $3x^2+5x-4=0$.

c) $x^2+x+1=0$.

::hint
**Kiến thức:** định lí Viète, chỉ dùng khi phương trình có nghiệm.

**Các bước gợi ý**
1. Kiểm tra $\Delta\geq0$ hoặc $a$, $c$ trái dấu.
2. Tính $-\dfrac ba$ và $\dfrac ca$.

::solution
Trước hết ta kiểm tra phương trình có nghiệm hay không, rồi mới áp dụng định lí Viète: nếu phương trình $ax^2+bx+c=0$ có hai nghiệm $x_1$, $x_2$ thì $x_1+x_2=-\dfrac ba$ và $x_1x_2=\dfrac ca$.

a) Phương trình $x^2-6x+2=0$ có $b'=-3$, $\Delta'=(-3)^2-1\cdot2=7>0$, nên có hai nghiệm phân biệt. Theo định lí Viète,
$$x_1+x_2=6;\qquad x_1x_2=2.$$

b) Phương trình $3x^2+5x-4=0$ có $a=3$ và $c=-4$ trái dấu, nên có hai nghiệm phân biệt. Theo định lí Viète,
$$x_1+x_2=-\frac53;\qquad x_1x_2=-\frac43.$$

c) Phương trình $x^2+x+1=0$ có $\Delta=1^2-4\cdot1\cdot1=-3<0$, nên vô nghiệm; không tính tổng và tích các nghiệm.

Vậy a) tổng bằng $6$, tích bằng $2$; b) tổng bằng $-\dfrac53$, tích bằng $-\dfrac43$; c) phương trình vô nghiệm.
:::

:::exercise Thông hiểu
Lập bảng giá trị và vẽ đồ thị của hàm số $y=-\dfrac12x^2$ với $x\in\{-4; -2; 0; 2; 4\}$. Nêu nhận xét về vị trí của đồ thị.

::hint
**Kiến thức:** $a<0$ thì parabol nằm phía dưới trục hoành, $O$ là điểm cao nhất.

**Các bước gợi ý**
1. Tính $y$ tại các giá trị của $x$.
2. Biểu diễn các điểm và nối bằng đường cong trơn.

::solution
Ta có bảng giá trị:

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $-8$ | $-2$ | $0$ | $-2$ | $-8$ |

Vậy đồ thị là parabol đỉnh $O$ đi qua các điểm trên, nằm phía dưới trục hoành và nhận $Oy$ làm trục đối xứng; $O$ là điểm cao nhất.

**Đáp số.** Parabol đỉnh $O$ qua các điểm trong bảng, nằm phía dưới trục hoành.
:::

:::exercise Thông hiểu
Tìm hai số tự nhiên chẵn liên tiếp có tích bằng $224$.

::hint
**Kiến thức:** hai số chẵn liên tiếp hơn kém nhau $2$.

**Các bước gợi ý**
1. Gọi số nhỏ là $x$, số lớn là $x+2$.
2. Giải $x(x+2)=224$.

::solution
Gọi số nhỏ là $x$ ($x$ là số tự nhiên chẵn). Ta có phương trình $x(x+2)=224\Leftrightarrow x^2+2x-224=0$. Ta có $\Delta'=1+224=225$, nên $x=-1+15=14$ (thoả mãn) hoặc $x=-1-15=-16$ (loại).

Vậy hai số cần tìm là $14$ và $16$.
:::

### Vận dụng

:::exercise Vận dụng
Giả sử giá bán một chiếc điện thoại sau hai lần giảm giá, mỗi lần giảm cùng một tỉ lệ phần trăm so với giá ngay trước đó, đã giảm từ $5$ triệu đồng xuống còn $4{,}05$ triệu đồng. Hỏi mỗi lần giá giảm bao nhiêu phần trăm?

::hint
**Kiến thức:** mỗi lần giảm $r$ thì giá được nhân với $1-r$.

**Các bước gợi ý**
1. Lập phương trình $5(1-r)^2=4{,}05$ với $0<r<1$.
2. Giải dạng $X^2=k$.

::solution

Sau mỗi lần giảm, giá mới bằng giá ngay trước đó nhân với cùng một hệ số. Hai lần giảm khiến hệ số ấy xuất hiện hai lần trong tích.

Gọi tỉ lệ giảm mỗi lần là $r$ ($0<r<1$). Theo đề bài ta có phương trình

$$5(1-r)^2=4{,}05\Leftrightarrow(1-r)^2=0{,}81\Leftrightarrow1-r=0{,}9\ \text{(vì }1-r>0).$$

Suy ra $r=0{,}1$.

Vậy mỗi lần giá giảm $10\%$.
:::

:::exercise Vận dụng
Giả sử một sân bóng rổ ngoài trời kèm khu khán đài hình chữ nhật có chu vi $120$ m và diện tích $875$ m². Tính chiều dài và chiều rộng của sân.

::hint
**Kiến thức:** hai cạnh có tổng $S=60$ và tích $P=875$.

**Các bước gợi ý**
1. Lập phương trình $x^2-60x+875=0$.
2. Giải bằng công thức nghiệm thu gọn.

::solution
Hai cạnh của sân là nghiệm của $x^2-60x+875=0$. Ta có $\Delta'=900-875=25$, nên $x=30\pm5$, tức $x=35$ hoặc $x=25$.

Vậy sân dài $35$ m và rộng $25$ m.
:::

:::exercise Vận dụng
a) Giải phương trình $2x^2-3x-5=0$.

b) Tìm toạ độ giao điểm của parabol $(P): y=x^2$ và đường thẳng $(d): y=x+2$.

c) Giải phương trình $x^2-2\sqrt2x-6=0$.

::hint
**Kiến thức:** công thức nghiệm; giao điểm của $(P)$ và $(d)$ có hoành độ là nghiệm của $x^2=x+2$.

**Các bước gợi ý**
1. a) Tính $\Delta$.
2. b) Giải $x^2-x-2=0$, rồi tính $y=x^2$.
3. c) Dùng $b'=-\sqrt2$.

::solution
a) Phương trình $2x^2-3x-5=0$ có $a=2$, $b=-3$, $c=-5$. Ta có
$$\Delta=(-3)^2-4\cdot2\cdot(-5)=9+40=49>0,\quad \sqrt\Delta=7.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\frac{3+7}{4}=\frac52;\qquad x_2=\frac{3-7}{4}=-1.$$

Vậy phương trình có hai nghiệm $x=\dfrac52$ và $x=-1$.

b) Hoành độ giao điểm của $(P)$ và $(d)$ là nghiệm của phương trình
$$x^2=x+2\iff x^2-x-2=0.$$

Ta có $\Delta=(-1)^2-4\cdot1\cdot(-2)=9$, $\sqrt\Delta=3$, nên $x_1=\dfrac{1+3}{2}=2$ và $x_2=\dfrac{1-3}{2}=-1$.

Với $x=2$ thì $y=2^2=4$; với $x=-1$ thì $y=(-1)^2=1$.

Vậy $(P)$ và $(d)$ cắt nhau tại hai điểm $(2; 4)$ và $(-1; 1)$.

c) Phương trình $x^2-2\sqrt2x-6=0$ có $a=1$, $b'=-\sqrt2$, $c=-6$. Ta có
$$\Delta'=\left(-\sqrt2\right)^2-1\cdot(-6)=2+6=8>0,\quad \sqrt{\Delta'}=2\sqrt2.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\sqrt2+2\sqrt2=3\sqrt2;\qquad x_2=\sqrt2-2\sqrt2=-\sqrt2.$$

Vậy phương trình có hai nghiệm $x=3\sqrt2$ và $x=-\sqrt2$.

**Đáp số.** a) $\dfrac52$; $-1$. b) $(2; 4)$, $(-1; 1)$. c) $3\sqrt2$; $-\sqrt2$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Trong môn Khoa học tự nhiên 9 (bài Động năng. Thế năng), động năng của vật có khối lượng $m$ (kg) chuyển động với vận tốc $v$ (m/s) là $W=\dfrac12mv^2$ (J). Giả sử một quả bóng có khối lượng $0{,}4$ kg, khi đó $W=0{,}2v^2$.

a) Tính động năng của quả bóng khi $v=10$ m/s.

b) Quả bóng có động năng $45$ J thì vận tốc của nó bằng bao nhiêu?

::hint
**Kiến thức:** $W=0{,}2v^2$ là hàm số dạng $y=ax^2$ với $a=0{,}2$; vận tốc $v>0$.

**Các bước gợi ý**
1. Thay $v=10$.
2. Giải $0{,}2v^2=45$.

::solution
a) Ta có $W=0{,}2\cdot10^2=20$ (J).

b) Ta có $0{,}2v^2=45\Leftrightarrow v^2=225$. Vì $v>0$ nên $v=15$.

Vậy động năng là $20$ J; vận tốc cần tìm là $15$ m/s.

**Nhận xét.** Vận tốc gấp $1{,}5$ lần thì động năng gấp $1{,}5^2=2{,}25$ lần; xe chạy nhanh gấp đôi thì động năng gấp bốn.

**Đáp số.** a) $20$ J; b) $15$ m/s.
:::

:::exercise Vận dụng cao
Parabol $y=x^2$ cắt $y=mx+4$ tại hai điểm có tổng tung độ bằng 17. Tìm $m>0$.
::hint
Dùng tổng và tích hai hoành độ.
::solution
Viète: $x_1+x_2=m,x_1x_2=-4$. Do đó $17=x_1^2+x_2^2=m^2+8$, suy ra $m=3$. Thay tọa độ hai điểm $(-1;1)$ và $(4;16)$ vào cả hai phương trình đều được đẳng thức đúng.
:::

## Học tiếp

Nếu đọc đến đây mà vẫn còn một bước nào đó khiến bạn lấn cấn, điều ấy hoàn toàn bình thường, và bạn có thể quay lại đúng phần đó trong các bài học gốc của Lemonmath để đọc chậm thêm một lần.

- [Hàm số y = ax² (a ≠ 0)](lesson:function-y-equals-ax2)
- [Phương trình bậc hai một ẩn](lesson:quadratic-equations)
- [Định lí Viète và ứng dụng](lesson:vietes-theorem)
- [Giải bài toán bằng cách lập phương trình](lesson:g9-equation-word-problems)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:g9-quadratics) là nơi để bạn nhẹ nhàng tự soi lại mình, không phải để chấm điểm mà để biết mình đã vững đến đâu. Còn nếu muốn đi chậm hơn một chút, bạn cứ chọn một mức luyện tập bên dưới, vì con đường nào tự mình bước đi cũng đều đáng quý.
