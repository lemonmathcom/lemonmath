---
title: Hàm số bậc hai
description: Tìm hiểu hàm số y=ax²+bx+c, parabol, đỉnh và trục đối xứng, bảng biến thiên, giá trị lớn nhất và nhỏ nhất, phép tịnh tiến và các ứng dụng thực tế.
minutes: 30
---

:::goals
- Nhận biết hàm số bậc hai, tìm đỉnh, trục đối xứng và chiều bề lõm của parabol.
- Vẽ phác đồ thị và lập bảng biến thiên.
- Tìm giá trị lớn nhất hoặc nhỏ nhất, và tìm công thức của hàm số từ dữ kiện cho trước.
- Dùng dạng $y=a(x-p)^2+q$ và giải các bài toán về vật ném, diện tích và lợi nhuận.
:::

:::guess
Bạn tung một quả bóng thẳng lên, độ cao sau $t$ giây là $h=-5t^2+20t$ (mét). Bóng lên cao nhất vào lúc nào: sau $1$ giây, $2$ giây hay $4$ giây?
::reveal
Sau $2$ giây, khi bóng ở độ cao $20$ m. Bóng chạm đất lại lúc $t=4$, và đỉnh nằm chính giữa, tại $t=-\dfrac{20}{2\cdot(-5)}=2$. Đồ thị của độ cao theo thời gian là một parabol, và đỉnh của parabol là điều đầu tiên bài này giúp bạn tìm.
:::

Một bác nông dân có $40$ m lưới để quây một chuồng gà hình chữ nhật sát bức tường thẳng. Cạnh dọc theo tường không cần lưới. Bác nên chọn chiều dài và chiều rộng thế nào để chuồng có diện tích lớn nhất?

Có thể bạn đang nghĩ đến một hình vuông. Nhưng nếu kéo dài cạnh dọc theo tường, bác chỉ cần thêm lưới cho cạnh đối diện. Điều này ảnh hưởng thế nào đến cách chia lưới? Ta sẽ dùng đồ thị hàm số bậc hai để kiểm tra dự đoán của mình.

## Hàm số $y=ax^2+bx+c$

Trước hết, bạn thử vài cách chia lưới. Nếu mỗi cạnh vuông góc với tường dài $x$ m thì phần lưới còn lại cho cạnh song song với tường dài $40-2x$ m. Diện tích chuồng là $S=x(40-2x)$. Ta có bảng sau:

| $x$ (m) | $5$ | $8$ | $10$ | $12$ | $15$ |
|---|---|---|---|---|---|
| $S$ (m²) | $150$ | $192$ | $200$ | $192$ | $150$ |

Diện tích tăng rồi giảm, và các giá trị **đối xứng** quanh $x=10$: $S(8)=S(12)$, $S(5)=S(15)$. Có vẻ $x=10$ cho diện tích lớn nhất. Nhưng "có vẻ" thì chưa đủ: biết đâu ở $x=9{,}5$ hay $x=10{,}3$ diện tích còn lớn hơn? Khai triển, $S=-2x^2+40x$: một biểu thức bậc hai theo $x$. Muốn chắc chắn, ta cần hiểu đồ thị của những hàm số như vậy trông ra sao.

:::definition Hàm số bậc hai
**Hàm số bậc hai** là hàm số có dạng
$$y=ax^2+bx+c,\qquad a\ne0.$$
Tập xác định là $\mathbb{R}$ và đồ thị là một **parabol**. Đặt $\Delta=b^2-4ac$.
- **Đỉnh** là $I\left(-\dfrac{b}{2a};\ -\dfrac{\Delta}{4a}\right)$.
- **Trục đối xứng** là đường thẳng đứng $x=-\dfrac{b}{2a}$.
- Nếu $a>0$, parabol có bề lõm **hướng lên** và đỉnh là điểm thấp nhất. Nếu $a<0$, bề lõm **hướng xuống** và đỉnh là điểm cao nhất.
:::

**Vì sao đỉnh nằm ở đó?** Công thức trông hơi rắc rối, nhưng nó đến từ một việc rất quen: hoàn thành bình phương.
$$ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a}.$$
Bình phương $\left(x+\frac{b}{2a}\right)^2$ không âm và bằng $0$ chỉ khi $x=-\frac{b}{2a}$. Nếu $a>0$ thì $y\ge-\frac{\Delta}{4a}$, dấu bằng tại $x=-\frac{b}{2a}$; nếu $a<0$ thì $y\le-\frac{\Delta}{4a}$. Hai giá trị $x$ cách đều $-\frac{b}{2a}$ cho cùng một $y$, nên đồ thị đối xứng qua đường thẳng $x=-\frac{b}{2a}$. Đó cũng là lí do bảng số chuồng gà ở trên đối xứng quanh $x=10$.

Dấu của $a$ cho biết parabol úp hay ngửa, còn độ lớn $|a|$ cho biết nó "hẹp" hay "rộng": $|a|$ càng lớn, hai nhánh càng dựng đứng. Bạn nhìn ba đồ thị dưới đây là thấy.

:::graph Các parabol $y=x^2$, $y=-x^2$ và $y=\frac12x^2$
alt: Ba parabol cùng đi qua gốc toạ độ: y=x^2 bề lõm hướng lên, y=-x^2 bề lõm hướng xuống và y=0,5x^2 rộng hơn, bề lõm hướng lên
x: -4..4
y: -5..5
plot: x^2
plot: -x^2
plot: 0.5*x^2
:::

Muốn thấy tận mắt từng hệ số làm gì với parabol, bạn hãy thử với hình dưới đây. Trên máy tính hay điện thoại, bấm **Mở hình tương tác** rồi kéo ba thanh trượt: $a$ đổi hướng và độ mở của hai nhánh, $c$ dời cả đồ thị lên xuống, còn đỉnh $I$ luôn chạy theo công thức $x_I=-\frac{b}{2a}$. Khi kéo $a$ về $0$, đồ thị không còn là parabol nữa mà thành đường thẳng $y=bx+c$, và đỉnh biến mất.

:::graph Kéo các thanh trượt $a$, $b$, $c$ để xem parabol $y=ax^2+bx+c$ thay đổi
alt: Parabol y=x^2-2x-3 bề lõm hướng lên, đỉnh I(1; -4); trên trang web có thanh trượt để đổi a, b, c và đỉnh I di chuyển theo
x: -5..5
y: -6..6
slider: a = 1 ; -3..3 ; 0.25
slider: b = -2 ; -6..6 ; 0.5
slider: c = -3 ; -5..5 ; 0.5
plot: a*x^2 + b*x + c
point: (-b/(2a), c - b^2/(4a)) "I" below
:::

## Vẽ phác parabol

Vẽ parabol không cần thật nhiều điểm. Chỉ vài điểm "đắt giá" là đủ, phần còn lại nhờ tính đối xứng. Để vẽ phác $y=ax^2+bx+c$: (1) tìm đỉnh; (2) vẽ trục đối xứng; (3) tìm giao điểm của đồ thị với các trục ($x=0$ cho $y=c$; $y=0$ cho các nghiệm, nếu có); (4) dùng tính đối xứng qua trục.

Ta cùng đi đủ bốn bước với một parabol có bề lõm hướng lên.

:::example Parabol có bề lõm hướng lên
Tìm đỉnh, trục đối xứng, giao điểm với các trục và vẽ phác $y=x^2-4x+3$.

**Lời giải.** Ta có $a=1>0$ nên bề lõm hướng lên. Tính $\Delta$ rồi toạ độ đỉnh:

$$\Delta=16-12=4,\qquad x_I=-\frac{-4}{2\cdot1}=2,\qquad y_I=-\frac{4}{4\cdot1}=-1.$$

Giao với trục tung: $x=0$ cho $y=3$. Giao với trục hoành: $x^2-4x+3=(x-1)(x-3)=0$ cho $x=1$ hoặc $x=3$.

Vậy đỉnh $I(2; -1)$, trục đối xứng $x=2$, đồ thị cắt trục tung tại $(0; 3)$ và trục hoành tại $(1; 0)$, $(3; 0)$. Hàm số có giá trị nhỏ nhất $-1$ tại $x=2$.

**Kiểm tra.** Hai giao điểm $1$ và $3$ cách đều trục $x=2$, đúng với tính đối xứng.
:::

:::graph $y=x^2-4x+3$
alt: Parabol bề lõm hướng lên có đỉnh (2; -1), cắt trục hoành tại 1 và 3, cắt trục tung tại 3, trục đối xứng x=2 vẽ nét đứt
x: -1..5
y: -2..6
plot: x^2 - 4x + 3
vline: 2 ; dashed
point: (2, -1) "I(2; -1)" below
point: (1, 0) "1" above-left
point: (3, 0) "3" above-right
point: (0, 3) "3" left
:::

### Bảng biến thiên

Đồ thị cho ta một bức tranh; bảng biến thiên tóm bức tranh ấy lại trong một dòng: hàm số đi xuống ở đâu, đi lên ở đâu, và "đáy" nằm ở mức nào. Với $y=x^2-4x+3$ ($a>0$):

| $x$ | $-\infty$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $+\infty$ | nghịch biến | $-1$ | đồng biến | $+\infty$ |

Với $a>0$: nghịch biến trên $\left(-\infty; -\frac{b}{2a}\right)$, đồng biến trên $\left(-\frac{b}{2a}; +\infty\right)$, giá trị nhỏ nhất là $-\frac{\Delta}{4a}$. Với $a<0$ thì ngược lại và $-\frac{\Delta}{4a}$ là giá trị lớn nhất.

Bây giờ thử lật ngược parabol lại. Khi $a<0$, đỉnh không còn là đáy nữa mà thành điểm cao nhất, và mọi chiều đi lên, đi xuống cũng đổi chỗ cho nhau.

:::example Parabol có bề lõm hướng xuống
Tìm đỉnh, các khoảng đồng biến, nghịch biến và giá trị lớn nhất của $y=-x^2+2x+3$.

**Lời giải.** Ta có $a=-1<0$ nên bề lõm hướng xuống và đỉnh là điểm cao nhất:

$$\Delta=4+12=16,\qquad x_I=-\frac{2}{2\cdot(-1)}=1,\qquad y_I=-\frac{16}{4\cdot(-1)}=4.$$

Đồ thị cắt trục tung tại $(0; 3)$; giải $-x^2+2x+3=0$ được $x=-1$ hoặc $x=3$.

Vậy đỉnh $I(1; 4)$; hàm số đồng biến trên $(-\infty; 1)$, nghịch biến trên $(1; +\infty)$, và có giá trị lớn nhất $4$ tại $x=1$.
:::

:::graph $y=-x^2+2x+3$
alt: Parabol bề lõm hướng xuống có đỉnh (1; 4), cắt trục hoành tại -1 và 3, cắt trục tung tại 3
x: -2..4
y: -2..6
plot: -x^2 + 2x + 3
vline: 1 ; dashed
point: (1, 4) "I(1; 4)" above
point: (-1, 0) "-1" below-left
point: (3, 0) "3" below-right
point: (0, 3) "3" left
:::

## Tìm công thức của hàm số

Đến giờ ta đi từ công thức ra đồ thị. Bài toán cũng có thể đi theo chiều ngược lại: biết parabol đi qua ba điểm, ta tìm lại công thức. Có ba ẩn $a$, $b$, $c$ nên cần ba điểm, mỗi điểm cho một phương trình.

:::example Parabol đi qua ba điểm
Tìm hàm số bậc hai có đồ thị đi qua $A(0; 5)$, $B(1; 2)$ và $C(3; 2)$.

**Lời giải.** Gọi $y=ax^2+bx+c$ và thay toạ độ từng điểm. Điểm $A$ cho ngay $c=5$; hai điểm còn lại cho:

$$\begin{cases}a+b+5=2\\9a+3b+5=2\end{cases}\iff\begin{cases}a+b=-3\\3a+b=-1.\end{cases}$$

Trừ vế theo vế: $2a=2$, nên $a=1$ và $b=-4$. Vậy hàm số là $y=x^2-4x+5$.

**Kiểm tra.** $B$ và $C$ có cùng tung độ $2$, nên trục đối xứng là $x=\frac{1+3}{2}=2$; đúng là $-\frac{b}{2a}=\frac{4}{2}=2$.
:::

## Phép tịnh tiến: $y=a(x-p)^2+q$

Nhớ lại phép hoàn thành bình phương ở phần đầu. Nó cho $ax^2+bx+c=a(x-p)^2+q$ với $p=-\frac{b}{2a}$ và $q=-\frac{\Delta}{4a}$. Vậy **đỉnh là $(p; q)$**. Đồ thị là parabol $y=ax^2$ được tịnh tiến sang phải $p$ đơn vị và lên trên $q$ đơn vị (sang trái hoặc xuống dưới nếu số đó âm). Nói cách khác, mọi parabol cùng hệ số $a$ đều giống hệt nhau về hình dáng; chúng chỉ khác nhau ở chỗ đặt đỉnh.

:::graph $y=2x^2$ tịnh tiến thành $y=2(x-1)^2+3$
alt: Parabol y=2x^2 vẽ nét đứt và chính parabol đó được tịnh tiến sang phải một đơn vị, lên trên ba đơn vị, có đỉnh (1; 3)
x: -3..4
y: -1..9
plot: 2x^2 ; dashed
plot: 2(x - 1)^2 + 3
point: (1, 3) "(1; 3)" below-right
:::

Để chắc là hai cách nhìn khớp nhau, ta khai triển: $2(x-1)^2+3=2x^2-4x+5$, và công thức đỉnh cho $x_I=\frac{4}{4}=1$, $y_I=2-4+5=3$: đúng là $(1; 3)$.

## Ứng dụng

Mỗi khi đề hỏi "cao nhất", "lớn nhất", "nhỏ nhất" mà đại lượng là một hàm bậc hai, bạn hãy nghĩ ngay đến đỉnh parabol. Ta bắt đầu với một quả bóng được ném lên: nó bay lên chậm dần, dừng một thoáng, rồi rơi xuống.

:::example Quả bóng được ném lên
Một quả bóng được ném lên cao. Độ cao của nó (mét) sau $t$ giây là $h(t)=-5t^2+20t+1{,}5$. Tìm độ cao lớn nhất và thời điểm quả bóng chạm đất (làm tròn đến $0{,}01$ giây).

**Lời giải.** Hệ số $a=-5<0$ nên $h$ lớn nhất tại đỉnh:

$$t_I=-\frac{20}{2\cdot(-5)}=2,\qquad h(2)=-20+40+1{,}5=21{,}5.$$

Quả bóng chạm đất khi $h=0$, tức $5t^2-20t-1{,}5=0$:

$$t=\frac{20\pm\sqrt{400+30}}{10}=\frac{20\pm\sqrt{430}}{10}.$$

Thời gian phải dương, nên ta giữ nghiệm $t=\frac{20+\sqrt{430}}{10}\approx4{,}07$. Vậy quả bóng cao nhất $21{,}5$ m sau $2$ giây và chạm đất sau khoảng $4{,}07$ giây.
:::

:::graph Độ cao của quả bóng
alt: Một parabol bề lõm hướng xuống bắt đầu ở độ cao 1,5 khi t=0, đạt 21,5 tại t=2 và trở về 0 vào khoảng t=4,07
x: 0..5
y: -2..24
plot: -5x^2 + 20x + 1.5 ; 0..4.07
point: (2, 21.5) "(2; 21,5)" above
:::

Giờ ta đã đủ đồ nghề để trả lời câu hỏi về chuồng gà ở đầu bài, và lần này thì chắc chắn, không còn "có vẻ" nữa.

:::example Diện tích lớn nhất
Bác nông dân có $40$ m lưới để quây chuồng hình chữ nhật, một cạnh dựa vào tường. Tìm kích thước cho diện tích lớn nhất.

**Lời giải.** Gọi hai cạnh vuông góc với tường dài $x$ m; cạnh còn lại dài $40-2x>0$, nên $0<x<20$. Diện tích là một hàm số bậc hai với $a=-2<0$:

$$S(x)=x(40-2x)=-2x^2+40x,\qquad x_I=-\frac{40}{2\cdot(-2)}=10,\qquad S(10)=200.$$

Giá trị $x=10$ thuộc khoảng $(0; 20)$, nên nó dùng được. Vậy chuồng nên rộng $10$ m (hai cạnh vuông góc với tường) và dài $20$ m (cạnh song song với tường); diện tích lớn nhất là $200$ m².

**Kiểm tra.** Kết quả khớp với bảng ở đầu bài: $S(10)=200$ lớn hơn $S(8)=S(12)=192$.
:::

:::warning Những sai lầm thường gặp
Những chỗ dưới đây không khó, nhưng lại rất dễ trượt khi bạn làm vội. Đọc chậm một lần ngay bây giờ, lần sau bạn sẽ nhận ra chúng từ xa.
- **Quên dấu trừ ở hoành độ đỉnh.** Sai: với $y=x^2-4x+3$, $x_I=\frac{b}{2a}=-2$. Đúng: $x_I=-\frac{b}{2a}=2$.
- **Nói "giá trị nhỏ nhất" khi $a<0$.** Với $y=-x^2+2x+3$, đỉnh cho giá trị **lớn nhất** $4$; hàm số không có giá trị nhỏ nhất. Hãy xem dấu của $a$ trước.
- **Quên điều kiện của biến trong bài toán thực tế.** Ở bài chuồng gà cần $0<x<20$; nếu hoành độ đỉnh nằm ngoài khoảng đó thì không dùng được đỉnh.
- **Sai dấu khi đọc dạng tịnh tiến.** Sai: $y=2(x-1)^2+3$ có đỉnh $(-1; 3)$. Đúng: đỉnh $(1; 3)$, vì $(x-1)^2=0$ khi $x=1$.
:::

## Thuật ngữ

:::terms
- hàm số bậc hai | quadratic function
- parabol | parabola
- đỉnh | vertex
- trục đối xứng | axis of symmetry
- biệt thức $\Delta$ (delta) | discriminant
- bảng biến thiên | table of variation
- giá trị nhỏ nhất | minimum value
- giá trị lớn nhất | maximum value
- phép tịnh tiến | translation
:::

## Tóm tắt

- $y=ax^2+bx+c$ ($a\ne0$): đồ thị là parabol, đỉnh $\left(-\frac{b}{2a}; -\frac{\Delta}{4a}\right)$, trục đối xứng $x=-\frac{b}{2a}$.
- $a>0$: bề lõm hướng lên, giá trị nhỏ nhất tại đỉnh. $a<0$: bề lõm hướng xuống, giá trị lớn nhất tại đỉnh.
- Vẽ phác: đỉnh, trục, giao điểm với hai trục, đối xứng; tóm tắt bằng bảng biến thiên.
- Biết ba điểm: thay toạ độ, giải hệ tìm $a$, $b$, $c$.
- $y=a(x-p)^2+q$ có đỉnh $(p; q)$: tịnh tiến $y=ax^2$.
- Bài toán thực tế: lập hàm số, tìm đỉnh, kiểm tra điều kiện của biến.

Chuồng rộng $10$ m và dài $20$ m cho diện tích lớn nhất. Chính đỉnh của parabol $S=-2x^2+40x$ giúp ta khẳng định điều mà bảng số mới chỉ gợi ý. Khi gặp một bài toán tìm giá trị lớn nhất hay nhỏ nhất, bạn thử xem có thể viết đại lượng cần tìm thành hàm bậc hai rồi xét đỉnh trên miền cho phép hay không.

## Luyện tập

**Gợi ý cho bài đầu.** Đường thẳng nào đi qua đỉnh và chia parabol thành hai phần đối xứng? Biết hoành độ đỉnh, bạn viết phương trình đường ấy thế nào?

:::exercise
Tìm đỉnh, trục đối xứng và các giao điểm với trục hoành của parabol $y=x^2-6x+5$.

::hint
**Kiến thức:** đỉnh có hoành độ $-\dfrac{b}{2a}$; giao với trục hoành là nghiệm của $y=0$.

**Gợi ý các bước:**
1. Tính $x_I$, rồi thay vào để được $y_I$.
2. Giải $x^2-6x+5=0$.

::solution
Parabol $y=x^2-6x+5$ có $a=1$, $b=-6$, $c=5$.

Hoành độ đỉnh là $x_I=-\dfrac{b}{2a}=-\dfrac{-6}{2\cdot1}=3$. Thay $x=3$ vào hàm số, ta được
$$y_I=3^2-6\cdot3+5=9-18+5=-4.$$

Suy ra đỉnh là $I(3; -4)$ và trục đối xứng là đường thẳng $x=3$.

Giao điểm với trục hoành: cho $y=0$, ta có phương trình $x^2-6x+5=0$. Phân tích thành nhân tử:
$$x^2-6x+5=(x-1)(x-5)=0.$$

Suy ra $x=1$ hoặc $x=5$.

Vậy parabol có đỉnh $I(3; -4)$, trục đối xứng $x=3$ và cắt trục hoành tại hai điểm $(1; 0)$, $(5; 0)$.

**Đáp số.** Đỉnh $(3; -4)$; trục $x=3$; giao với trục hoành tại $(1; 0)$ và $(5; 0)$.
:::

:::exercise
Tìm giá trị nhỏ nhất của $y=3x^2-12x+7$ và giá trị của $x$ tại đó.

::hint
**Kiến thức:** khi $a>0$, giá trị nhỏ nhất đạt tại đỉnh.

**Gợi ý các bước:**
1. Kiểm tra dấu của $a$.
2. Tính hoành độ đỉnh rồi giá trị tại đó.

::solution
Hàm số $y=3x^2-12x+7$ có $a=3$, $b=-12$, $c=7$. Vì $a=3>0$ nên parabol có bề lõm hướng lên, do đó hàm số đạt giá trị nhỏ nhất tại đỉnh.

Hoành độ đỉnh là $x_I=-\dfrac{b}{2a}=-\dfrac{-12}{2\cdot3}=2$.

Thay $x=2$ vào hàm số, ta được
$$y(2)=3\cdot2^2-12\cdot2+7=12-24+7=-5.$$

Vậy giá trị nhỏ nhất của hàm số là $-5$, đạt được tại $x=2$.

**Đáp số.** Giá trị nhỏ nhất là $-5$, tại $x=2$.
:::

:::exercise
Lập bảng biến thiên của $y=-x^2+4x$ và cho biết giá trị lớn nhất.

::hint
**Kiến thức:** khi $a<0$, hàm số đồng biến bên trái đỉnh, nghịch biến bên phải đỉnh.

**Gợi ý các bước:**
1. Tìm đỉnh.
2. Điền bảng: $-\infty$ ở hai đầu, giá trị đỉnh ở giữa.

::solution
Hàm số $y=-x^2+4x$ có $a=-1$, $b=4$, $c=0$. Vì $a=-1<0$ nên parabol có bề lõm hướng xuống: hàm số đồng biến ở bên trái đỉnh, nghịch biến ở bên phải đỉnh và đạt giá trị lớn nhất tại đỉnh.

Tìm toạ độ đỉnh: $x_I=-\dfrac{b}{2a}=-\dfrac{4}{2\cdot(-1)}=2$ và
$$y_I=-2^2+4\cdot2=-4+8=4.$$

Vì $a<0$ nên $y\to-\infty$ khi $x\to-\infty$ và khi $x\to+\infty$. Ta có bảng biến thiên:

| $x$ | $-\infty$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $-\infty$ | đồng biến | $4$ | nghịch biến | $-\infty$ |

Vậy hàm số đồng biến trên $(-\infty; 2)$, nghịch biến trên $(2; +\infty)$ và có giá trị lớn nhất là $4$ tại $x=2$.

**Đáp số.** Đồng biến trên $(-\infty; 2)$, nghịch biến trên $(2; +\infty)$; giá trị lớn nhất là $4$ tại $x=2$.
:::

:::exercise
Tìm hàm số bậc hai có đồ thị đi qua $A(0; 1)$, $B(1; 0)$ và $C(2; 3)$.

::hint
**Kiến thức:** điểm $(x_0; y_0)$ thuộc đồ thị khi $y_0=ax_0^2+bx_0+c$.

**Gợi ý các bước:**
1. Từ $A$ tìm $c$.
2. Thay $B$, $C$ để được hệ hai phương trình ẩn $a$, $b$.

::solution
Gọi hàm số bậc hai cần tìm là $y=ax^2+bx+c$ với $a\neq0$.

Đồ thị đi qua $A(0; 1)$ nên $a\cdot0^2+b\cdot0+c=1$, suy ra $c=1$.

Đồ thị đi qua $B(1; 0)$ nên $a+b+c=0$. Thay $c=1$, ta được $a+b=-1$.

Đồ thị đi qua $C(2; 3)$ nên $4a+2b+c=3$. Thay $c=1$, ta được $4a+2b=2$, tức là $2a+b=1$.

Ta có hệ phương trình
$$\begin{cases}a+b=-1\\2a+b=1.\end{cases}$$

Trừ vế theo vế phương trình thứ hai cho phương trình thứ nhất, ta được $a=2$. Thay vào $a+b=-1$, ta được $b=-3$. Giá trị $a=2\neq0$ thoả mãn.

Kiểm tra: $A$: $y(0)=1$; $B$: $y(1)=2-3+1=0$; $C$: $y(2)=8-6+1=3$.

Vậy hàm số cần tìm là $y=2x^2-3x+1$.

**Đáp số.** $y=2x^2-3x+1$.
:::

:::exercise
Cho hàm số $y=-2x^2+4x+1$. Mỗi khẳng định sau đúng hay sai?

a) Parabol có bề lõm hướng xuống.
b) Đỉnh của parabol là $(1; 3)$.
c) Hàm số đồng biến trên $(1; +\infty)$.
d) Đồ thị cắt trục tung tại $(0; 1)$.

::hint
**Kiến thức:** dấu của $a$ cho chiều bề lõm; khi $a<0$, hàm số nghịch biến bên phải đỉnh.

**Gợi ý các bước:**
1. Xem dấu của $a$ và tính đỉnh.
2. Thay $x=0$ để tìm giao điểm với trục tung.

::solution
Hàm số $y=-2x^2+4x+1$ có $a=-2$, $b=4$, $c=1$.

a) **Đúng.** Vì $a=-2<0$ nên parabol có bề lõm hướng xuống.

b) **Đúng.** Hoành độ đỉnh là $x_I=-\dfrac{4}{2\cdot(-2)}=1$, tung độ đỉnh là
$$y_I=-2\cdot1^2+4\cdot1+1=3.$$
Vậy đỉnh của parabol là $(1; 3)$.

c) **Sai.** Vì $a<0$ nên hàm số đồng biến trên $(-\infty; 1)$ và nghịch biến trên $(1; +\infty)$. Chẳng hạn $y(1)=3$ lớn hơn $y(2)=-2\cdot4+8+1=1$, tức là hàm số giảm khi $x$ tăng từ $1$ đến $2$.

d) **Đúng.** Đồ thị cắt trục tung khi $x=0$, khi đó $y=-2\cdot0^2+4\cdot0+1=1$. Giao điểm là $(0; 1)$.

Vậy các mệnh đề a), b), d) đúng; mệnh đề c) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Sai; d) Đúng.
:::

:::exercise
Một quả bóng được đá lên từ mặt đất, độ cao của nó là $h(t)=-5t^2+10t$ (mét) sau $t$ giây. Tìm độ cao lớn nhất và thời điểm quả bóng trở lại mặt đất.

::hint
**Kiến thức:** $a<0$ nên giá trị lớn nhất đạt tại đỉnh; quả bóng chạm đất khi $h(t)=0$ với $t>0$.

**Gợi ý các bước:**
1. Tính $t_I$ và $h(t_I)$.
2. Phân tích $h(t)$ thành nhân tử để giải $h(t)=0$.

::solution
Độ cao của quả bóng sau $t$ giây ($t\ge0$) là $h(t)=-5t^2+10t$ (mét).

Độ cao lớn nhất: vì $a=-5<0$ nên $h(t)$ đạt giá trị lớn nhất tại đỉnh. Ta có
$$t_I=-\frac{10}{2\cdot(-5)}=1,\qquad h(1)=-5\cdot1^2+10\cdot1=5.$$

Thời điểm quả bóng trở lại mặt đất: ta giải $h(t)=0$, tức là
$$-5t^2+10t=-5t(t-2)=0.$$

Suy ra $t=0$ hoặc $t=2$. Giá trị $t=0$ là lúc quả bóng được đá lên nên không phải lúc trở lại mặt đất; do đó $t=2$.

Vậy độ cao lớn nhất của quả bóng là $5$ m, đạt được lúc $t=1$ giây; quả bóng trở lại mặt đất lúc $t=2$ giây.

**Đáp số.** Cao nhất $5$ m (lúc $t=1$ giây); chạm đất lúc $t=2$ giây.
:::

:::exercise
Một cửa hàng nhập áo với giá $50$ nghìn đồng một chiếc. Nếu bán với giá $x$ nghìn đồng một chiếc ($50\le x\le150$) thì mỗi tháng bán được $300-2x$ chiếc. Cửa hàng nên bán với giá bao nhiêu nghìn đồng một chiếc để lợi nhuận mỗi tháng lớn nhất?

::hint
**Kiến thức:** lợi nhuận = (giá bán − giá nhập) × số lượng; hàm số bậc hai với $a<0$ lớn nhất tại đỉnh.

**Gợi ý các bước:**
1. Viết $P(x)=(x-50)(300-2x)$ và khai triển.
2. Tìm hoành độ đỉnh và kiểm tra nó thuộc $[50; 150]$.

::solution
Gọi $x$ (nghìn đồng) là giá bán một chiếc áo, $50\le x\le150$, và $P(x)$ (nghìn đồng) là lợi nhuận mỗi tháng.

Mỗi chiếc áo lãi $x-50$ nghìn đồng và mỗi tháng bán được $300-2x$ chiếc (với $x\le150$ thì $300-2x\ge0$). Do đó
$$\begin{aligned}P(x)&=(x-50)(300-2x)\\&=300x-2x^2-15\,000+100x\\&=-2x^2+400x-15\,000.\end{aligned}$$

Đây là hàm số bậc hai có $a=-2<0$ nên $P(x)$ đạt giá trị lớn nhất tại đỉnh, với
$$x_I=-\frac{400}{2\cdot(-2)}=100.$$

Giá trị $x=100$ thuộc đoạn $[50; 150]$ nên thoả mãn điều kiện.

Kiểm tra: với $x=100$, cửa hàng bán $300-2\cdot100=100$ chiếc, lãi $100-50=50$ nghìn đồng mỗi chiếc, nên $P(100)=100\cdot50=5000$ nghìn đồng.

Vậy cửa hàng nên bán với giá $100$ nghìn đồng một chiếc để lợi nhuận mỗi tháng lớn nhất, khi đó lợi nhuận là $5000$ nghìn đồng.

**Đáp số.** $100$.
:::

:::exercise
(Ôn lại tích vô hướng.) Parabol $y=x^2-4x+3$ cắt trục hoành tại $A(1; 0)$, $B(3; 0)$ và có đỉnh $I$. Chứng minh tam giác $IAB$ vuông cân tại $I$.

::hint
**Kiến thức:** hai vectơ vuông góc khi tích vô hướng bằng $0$; độ dài vectơ $(x; y)$ là $\sqrt{x^2+y^2}$.

**Gợi ý các bước:**
1. Tìm đỉnh $I$.
2. Tính $\overrightarrow{IA}\cdot\overrightarrow{IB}$, $IA$ và $IB$.

::solution
Parabol $y=x^2-4x+3$ có $a=1$, $b=-4$, $c=3$. Hoành độ đỉnh là $x_I=-\dfrac{-4}{2\cdot1}=2$, tung độ đỉnh là $y_I=2^2-4\cdot2+3=-1$. Suy ra $I(2; -1)$.

Với $A(1; 0)$, $B(3; 0)$, ta có
$$\overrightarrow{IA}=(1-2; 0-(-1))=(-1; 1),\qquad \overrightarrow{IB}=(3-2; 0-(-1))=(1; 1).$$

Tích vô hướng của hai vectơ là
$$\overrightarrow{IA}\cdot\overrightarrow{IB}=(-1)\cdot1+1\cdot1=0.$$

Suy ra $\overrightarrow{IA}\perp\overrightarrow{IB}$, tức là tam giác $IAB$ vuông tại $I$.

Độ dài hai cạnh góc vuông là
$$IA=\sqrt{(-1)^2+1^2}=\sqrt2,\qquad IB=\sqrt{1^2+1^2}=\sqrt2.$$

Do đó $IA=IB$.

Vậy tam giác $IAB$ vuông tại $I$ và có $IA=IB$, nên tam giác $IAB$ vuông cân tại $I$.

**Đáp số.** Tam giác $IAB$ vuông tại $I$ và $IA=IB=\sqrt2$, nên vuông cân tại $I$.
:::

:::exercise Thử thách
Một cổng có dạng parabol, chân cổng rộng $8$ m và đỉnh cổng cao $6$ m so với mặt đất. Một xe tải rộng $3$ m đi chính giữa cổng. Thùng xe cao tối đa bao nhiêu mét để đi qua được? (Làm tròn đến $0{,}01$ m.)

::hint
**Kiến thức:** chọn hệ trục với trục tung là trục đối xứng của cổng, trục hoành là mặt đất; parabol có dạng $y=ax^2+6$.

**Gợi ý các bước:**
1. Chân cổng là $(\pm4; 0)$; thay vào để tìm $a$.
2. Xe đi giữa nên hai mép thùng ở $x=\pm1{,}5$; tính $y$ tại đó.

::solution
Chọn hệ trục toạ độ $Oxy$ với gốc $O$ là trung điểm của đoạn chân cổng trên mặt đất, trục $Ox$ nằm trên mặt đất và trục $Oy$ đi qua đỉnh cổng (đơn vị: mét).

Chân cổng rộng $8$ m nên hai chân cổng có hoành độ $\pm4$; đỉnh cổng cao $6$ m nên đỉnh parabol là $(0; 6)$. Do đó parabol có dạng $y=ax^2+6$ và đi qua điểm $(4; 0)$.

Thay toạ độ $(4; 0)$ vào, ta được $0=16a+6$, suy ra $a=-\dfrac38$. Vậy cổng có phương trình
$$y=-\frac38x^2+6,\qquad -4\le x\le4.$$

Xe tải rộng $3$ m đi chính giữa cổng nên hai mép của thùng xe có hoành độ $x=\pm1{,}5$. Độ cao của cổng tại hai mép đó là
$$y(1{,}5)=-\frac38\cdot1{,}5^2+6=-\frac38\cdot2{,}25+6=6-0{,}84375=5{,}15625.$$

Vì parabol có bề lõm hướng xuống nên cổng thấp dần khi ra xa trục $Oy$; do đó trong phạm vi bề rộng của xe, chỗ cổng thấp nhất là hai mép. Thùng xe phải thấp hơn độ cao cổng tại hai mép, tức là thấp hơn $5{,}15625$ m.

Đây là giới hạn trên của chiều cao thùng xe nên ta làm tròn xuống đến $0{,}01$ m, được $5{,}15$ m (nếu làm tròn lên thành $5{,}16$ m thì thùng xe sẽ vượt quá giới hạn).

Vậy thùng xe phải cao thấp hơn $5{,}15625$ m, tức là tối đa khoảng $5{,}15$ m thì xe đi qua được cổng.

**Đáp số.** Thấp hơn $5{,}15625$ m, tức tối đa khoảng $5{,}15$ m.
:::

:::exercise Thử thách
Tìm $a$, $b$ biết parabol $y=ax^2+bx+2$ có đỉnh $I(2; -2)$.

::hint
**Kiến thức:** hoành độ đỉnh $-\dfrac{b}{2a}$; đỉnh thuộc đồ thị.

**Gợi ý các bước:**
1. Từ $-\dfrac{b}{2a}=2$ suy ra $b=-4a$.
2. Thay $x=2$, $y=-2$ vào hàm số và giải.

::solution
Parabol $y=ax^2+bx+2$ với $a\neq0$ có đỉnh $I(2; -2)$.

Hoành độ đỉnh bằng $2$ nên $-\dfrac{b}{2a}=2$, suy ra $b=-4a$.

Đỉnh $I(2; -2)$ thuộc đồ thị nên $a\cdot2^2+b\cdot2+2=-2$, tức là $4a+2b=-4$. Thay $b=-4a$, ta được
$$4a-8a=-4,\ \text{tức là}\ -4a=-4.$$

Suy ra $a=1$ (thoả mãn $a\neq0$) và $b=-4a=-4$.

Kiểm tra: với $a=1$, $b=-4$ thì $y=x^2-4x+2=(x-2)^2-2$ có đỉnh $(2; -2)$.

Vậy $a=1$ và $b=-4$.

**Đáp số.** $a=1$, $b=-4$.
:::

## Kiểm tra mini

:::warmup
? Đồ thị $y=x^2-4x+3$ quay bề lõm lên hay xuống?
= Lên trên, vì $a=1>0$.
? Hoành độ đỉnh của parabol $y=x^2-4x+3$ là bao nhiêu?
= $x=-\dfrac{b}{2a}=\dfrac{4}{2}=2$.
? Parabol $y=x^2-4x+3$ cắt trục tung tại điểm nào?
= Tại $(0;3)$: thay $x=0$ được $y=3$.
:::

:::quiz
::mc NB
Đỉnh của parabol $y=2x^2-8x+5$ là
A. $(2; -3)$.
B. $(-2; 29)$.
C. $(4; 5)$.
D. $(2; 3)$.
::key A
$x_I=-\dfrac{b}{2a}=\dfrac{8}{4}=2$ và $y_I=8-16+5=-3$. Quên dấu trừ trong $-\dfrac{b}{2a}$ thì ra $x=-2$ (phương án B).

::mc TH
Hàm số $y=-x^2+6x-1$ đồng biến trên khoảng nào?
A. $(3; +\infty)$.
B. $(-\infty; 3)$.
C. $(-\infty; -3)$.
D. $(-3; +\infty)$.
::key B
$a=-1<0$ và $x_I=3$, nên hàm số đồng biến bên trái đỉnh, tức trên $(-\infty; 3)$. Phương án A là khoảng nghịch biến, đúng cho trường hợp $a>0$.

::mc NB
Parabol nào sau đây có đỉnh $(-1; 4)$?
A. $y=2(x-1)^2+4$.
B. $y=2(x+1)^2+4$.
C. $y=2(x+1)^2-4$.
D. $y=2(x-4)^2-1$.
::key B
$y=a(x-p)^2+q$ có đỉnh $(p; q)$. Với $p=-1$, $q=4$ ta được $y=2(x+1)^2+4$; phương án A đọc nhầm dấu của $p$.

::mc TH
Giá trị lớn nhất của hàm số $y=-2x^2+4x+3$ là
A. $5$.
B. $3$.
C. $1$.
D. $-5$.
::key A
$a<0$ nên giá trị lớn nhất đạt tại đỉnh $x=1$: $y(1)=-2+4+3=5$. Phương án C là hoành độ đỉnh, phương án D sai dấu khi tính $-\dfrac{\Delta}{4a}$.

::tf NB NB TH TH
Cho hàm số $y=x^2-2x-3$.
a) Parabol có bề lõm hướng lên.
b) Trục đối xứng của parabol là đường thẳng $x=-1$.
c) Đồ thị cắt trục $Oy$ tại điểm $(0; 3)$.
d) Giá trị nhỏ nhất của hàm số là $-4$, đạt tại $x=1$.
::key Đ S S Đ
a) Đúng: $a=1>0$. b) Sai: $x=-\dfrac{b}{2a}=1$. c) Sai: $x=0$ cho $y=-3$, nên giao điểm là $(0; -3)$. d) Đúng: $y(1)=1-2-3=-4$.

::sa VD
Parabol $y=x^2+bx+c$ có đỉnh $I(3; -2)$. Tìm $c$.
::key 7
Từ $-\dfrac{b}{2}=3$ ta có $b=-6$. Đỉnh nằm trên đồ thị: $9-18+c=-2$, nên $c=7$.

::sa VD
Một quán bán nước với giá $p$ nghìn đồng một cốc ($10\le p\le 50$) thì mỗi ngày bán được $120-2p$ cốc. Doanh thu lớn nhất trong một ngày là bao nhiêu nghìn đồng?
::key 1800
Doanh thu $R(p)=p(120-2p)=-2p^2+120p$ có $a<0$, lớn nhất tại $p=\dfrac{120}{4}=30$ (thuộc $[10; 50]$). Khi đó $R(30)=30\cdot60=1800$ nghìn đồng.
:::

:::quiz Tìm lỗi sai
::mc TH
Xét $y=x^2-4x+1$.
Bước 1. $a=1$.
Bước 2. $b=-4$.
Bước 3. $c=1$.
Bước 4. $x_I=-4/2$.
Lời giải trên sai từ bước nào?
A. Bước 1.
B. Bước 2.
C. Bước 3.
D. Bước 4.
::key D
Kiểm tra lại bằng nhận xét $x_I=-b/(2a)$.

Bước 4 sai. Viết đúng là $x_I=4/2=2$.
:::

:::story
Bạn quay một đoạn phim ngắn về quả bóng đang bay. Nếu dừng phim đều đặn và chấm vị trí của bóng lên một tờ giấy trong, bạn sẽ nhận được một dãy chấm cong cong. Có cách nào hiểu đường cong ấy bằng cách nhìn riêng sang ngang rồi nhìn lên xuống không?

Galileo Galilei đã nghiên cứu chuyển động của vật được ném đi. Trong mô hình lí tưởng, bỏ qua sức cản không khí và coi gia tốc trọng trường không đổi, ta có thể tách chuyển động thành hai phần. Theo phương ngang, vật đi đều. Theo phương thẳng đứng, vận tốc thay đổi đều. Ghép chúng lại, ta thu được một parabol nếu vận tốc ngang khác không.

Thử cho một quả bóng tưởng tượng lăn ngang ra khỏi mép bàn. Ta chọn đơn vị sao cho sau khoảng thời gian đầu tiên, bóng đi ngang một ô và rơi xuống một ô. Sau hai khoảng thời gian như thế, bóng đi ngang hai ô nhưng đã rơi xuống bốn ô tính từ mép bàn. Sau ba khoảng, độ rơi là chín ô.

Đặt ba dấu chấm ấy lên giấy kẻ ô. Bạn thấy dãy số quen thuộc nào xuất hiện? Thử che từng chấm rồi nhờ bạn cùng bàn tìm lại vị trí của nó.

Đoạn phim thật có thể cho kết quả hơi khác vì còn có không khí và cách đặt máy. Khi học hàm số bậc hai, bạn đang có trong tay một mô hình để so sánh với những gì mắt mình nhìn thấy.

<small>Nguồn · [MacTutor](https://mathshistory.st-andrews.ac.uk/Strick/galileo.pdf#page=5) · [Rice University](https://galileo.library.rice.edu/lib/student_work/experiment96/trajectorybackground.html)</small>
:::
