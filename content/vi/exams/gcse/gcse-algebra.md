---
title: "Đại số: biểu thức, phương trình và đồ thị"
description: "GCSE Toán cấp Higher: phân tích tam thức bậc hai, công thức nghiệm, đưa về bình phương đúng, hệ phương trình, bất phương trình và đồ thị đường thẳng."
minutes: 50
---

:::goals
- Khai triển tích các biểu thức trong ngoặc và phân tích tam thức bậc hai thành nhân tử, kể cả khi $a\ne1$.
- Giải phương trình bậc hai bằng phân tích thành nhân tử, bằng công thức nghiệm và bằng cách đưa về bình phương đúng.
- Giải hệ phương trình, kể cả hệ gồm một phương trình bậc nhất và một phương trình bậc hai.
- Giải bất phương trình và biểu diễn trên trục số, viết phương trình đường thẳng $y=mx+c$ và nhận dạng các đồ thị thường gặp.
:::

Có hai gói cước điện thoại: gói thứ nhất 15 bảng Anh mỗi tháng cộng 4 xu mỗi phút gọi, gói thứ hai 9 bảng Anh mỗi tháng cộng 10 xu mỗi phút. Gói nào rẻ hơn? Câu trả lời còn tuỳ vào việc bạn gọi nhiều hay ít, và đúng cái điểm mà câu trả lời đổi chiều ấy chính là nghiệm của một phương trình. Đại số, nói một cách giản dị, là công cụ giúp ta biến câu "còn tuỳ" mơ hồ thành một câu trả lời chính xác.

Ở cấp Higher của GCSE, đại số là mảng nội dung lớn nhất: Ofqual quy định nó chiếm $30\%$ số điểm, so với $20\%$ ở cấp Foundation (đối chiếu ngày 21/12/2026 với [quy định của Ofqual cho GCSE Toán](https://assets.publishing.service.gov.uk/media/5a80549de5274a2e8ab4f874/GCSE_Subject_Level_Conditions_for_Mathematics_Feb_17.pdf)). Phần lớn nội dung nối tiếp những gì bạn đã học ở lớp 8 và lớp 9: [phân tích đa thức thành nhân tử](lesson:factorising-polynomials), [giải hệ phương trình](lesson:solving-simultaneous-equations), [phương trình bậc hai](lesson:quadratic-equations) và [hệ số góc của đường thẳng](lesson:gradient-of-a-line). Các kĩ năng này nối vào nhau như những mắt xích: phân tích thành nhân tử giúp giải phương trình, phương trình cho ta giao điểm của các đồ thị, và đồ thị lại cho bạn nhìn thấy tận mắt điều mà đại số đang nói.

## Khai triển và phân tích thành nhân tử

Để **khai triển**, bạn nhân lần lượt từng hạng tử của ngoặc này với từng hạng tử của ngoặc kia, không bỏ sót hạng tử nào. Khi gặp ba ngoặc, hãy kiên nhẫn khai triển hai ngoặc trước, rồi mới nhân kết quả với ngoặc thứ ba.

Để **phân tích** $ax^2+bx+c$ khi $a\ne1$, tìm hai số có tích bằng $ac$ và tổng bằng $b$, dùng chúng tách hạng tử ở giữa, rồi nhóm từng cặp. Vì sao cách này lại đúng? Tách hạng tử giữa thực chất là viết biểu thức thành bốn hạng tử có nhân tử chung theo từng cặp, giống hệt những gì ta sẽ thấy khi khai triển ngược lại hai ngoặc.

Có hai dạng đặc biệt mà bạn nên nhận ra ngay từ cái nhìn đầu tiên: **hiệu hai bình phương** $a^2-b^2=(a+b)(a-b)$, và bình phương của một hiệu như $x^2-6x+9=(x-3)^2$.

:::example Ba ngoặc, và tam thức bậc hai với a ≠ 1
a) Khai triển và rút gọn $(x+2)(x-3)(2x+1)$. [3 điểm]
b) Phân tích $6x^2+x-12$ thành nhân tử. [2 điểm]

**Lời giải.** a) Khai triển hai ngoặc đầu, ta có $(x+2)(x-3)=x^2-x-6$.

Nhân với ngoặc thứ ba, ta được
$$\begin{aligned}(x^2-x-6)(2x+1)&=2x^3+x^2-2x^2-x-12x-6\\&=2x^3-x^2-13x-6.\end{aligned}$$

b) Ta có $ac=6\cdot(-12)=-72$. Hai số có tích $-72$ và tổng $1$ là $9$ và $-8$. Tách hạng tử giữa rồi nhóm từng cặp:
$$\begin{aligned}6x^2+9x-8x-12&=3x(2x+3)-4(2x+3)\\&=(2x+3)(3x-4).\end{aligned}$$

Vậy a) $2x^3-x^2-13x-6$; b) $(2x+3)(3x-4)$.
:::

**Kiểm tra.** Khai triển $(2x+3)(3x-4)$ được $6x^2-8x+9x-12=6x^2+x-12$. Việc kiểm tra phép phân tích bằng cách khai triển lại chỉ mất mười giây, nhưng thường bắt được những lỗi dấu rất dễ lọt.

## Phương trình bậc hai

Có ba cách giải, và người làm bài vững vàng là người biết chọn đúng cách cho từng tình huống:

| Cách giải | Dùng tốt nhất khi | Cho ta |
|---|---|---|
| phân tích thành nhân tử | tam thức phân tích được gọn | nghiệm chính xác |
| công thức nghiệm $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ | đề yêu cầu số thập phân | nghiệm với độ chính xác tuỳ ý |
| đưa về bình phương đúng $x^2+bx+c=\left(x+\dfrac b2\right)^2-\left(\dfrac b2\right)^2+c$ | đề yêu cầu nghiệm chứa căn hoặc toạ độ đỉnh | nghiệm và đỉnh |

Đưa về bình phương đúng không chỉ đơn thuần là một cách giải. Dạng $(x-p)^2+q$ còn cho ta ngay **đỉnh** $(p; q)$ của đồ thị $y=x^2+bx+c$: vì một bình phương không bao giờ âm, nên giá trị nhỏ nhất $q$ đạt được đúng khi $x=p$.

:::example Đưa về bình phương đúng
a) Viết $x^2-6x+2$ dưới dạng $(x-p)^2-q$. [2 điểm]
b) Từ đó giải phương trình $x^2-6x+2=0$, viết nghiệm dưới dạng căn thức. [2 điểm]
c) Viết toạ độ đỉnh của đồ thị $y=x^2-6x+2$. [1 điểm]

**Lời giải.** a) Một nửa của $-6$ là $-3$, và $(x-3)^2=x^2-6x+9$. Do đó
$$x^2-6x+2=(x-3)^2-9+2=(x-3)^2-7.$$

b) Theo câu a), phương trình trở thành $(x-3)^2=7$, nên $x-3=\pm\sqrt7$.

Suy ra $x=3+\sqrt7$ hoặc $x=3-\sqrt7$.

c) Giá trị nhỏ nhất của $(x-3)^2-7$ là $-7$, đạt khi $x=3$.

Vậy a) $(x-3)^2-7$; b) $x=3\pm\sqrt7$; c) đỉnh là $(3; -7)$.
:::

:::graph Đồ thị $y=x^2-6x+2$
alt: Parabol bề lõm quay lên, điểm thấp nhất tại (3; -7), cắt trục hoành gần 0,35 và 5,65, trục đối xứng x = 3 vẽ nét đứt
x: -1..7
y: -8..10
shape: free
plot: x^2 - 6x + 2
vline: 3 ; dashed
point: (3, -7) "(3; -7)" right
point: (0.354, 0) "3 − √7" above-left
point: (5.646, 0) "3 + √7" above-right
:::

Nhìn vào đồ thị, bạn sẽ thấy rõ ý nghĩa của câu b) và c): đường cong cắt trục hoành tại $3\pm\sqrt7$, khoảng $0{,}35$ và $5{,}65$, còn điểm thấp nhất nằm trên trục đối xứng $x=3$.

:::example Công thức nghiệm
Giải phương trình $2x^2-5x-4=0$. Làm tròn nghiệm đến $2$ chữ số thập phân. [3 điểm]

**Lời giải.** Ở đây $a=2$, $b=-5$, $c=-4$. Thay vào công thức nghiệm, ta được
$$x=\frac{5\pm\sqrt{(-5)^2-4\cdot2\cdot(-4)}}{2\cdot2}=\frac{5\pm\sqrt{57}}{4}.$$

Vì $\sqrt{57}\approx7{,}5498$ nên $x\approx\dfrac{12{,}5498}{4}\approx3{,}137$ hoặc $x\approx\dfrac{-2{,}5498}{4}\approx-0{,}637$.

Vậy $x=3{,}14$ hoặc $x=-0{,}64$ (làm tròn đến $2$ chữ số thập phân).
:::

## Hệ phương trình

Với hai phương trình bậc nhất, **phương pháp cộng đại số** thường đưa bạn đến đích nhanh nhất: làm cho hệ số của một ẩn bằng nhau rồi cộng hoặc trừ. Còn khi một trong hai phương trình là bậc hai, ta dùng **phương pháp thế**: rút một ẩn từ phương trình bậc nhất rồi thế vào phương trình bậc hai. Lúc ấy ta được một phương trình bậc hai một ẩn, nên có thể có hai nghiệm, và mỗi giá trị $x$ cần đi kèm một giá trị $y$ của riêng nó.

:::example Hệ hai phương trình bậc nhất
Giải hệ phương trình
$$3x+2y=16,\qquad 5x-3y=14.$$
[3 điểm]

**Lời giải.** Nhân phương trình thứ nhất với $3$ và phương trình thứ hai với $2$ để các hạng tử chứa $y$ thành $6y$ và $-6y$:
$$9x+6y=48,\qquad 10x-6y=28.$$

Cộng vế theo vế, ta được $19x=76$, nên $x=4$.

Thay $x=4$ vào $3x+2y=16$, ta được $12+2y=16$, nên $y=2$.

Thử lại ở phương trình thứ hai: $5\cdot4-3\cdot2=14$. Vậy hệ có nghiệm $(x; y)=(4; 2)$.
:::

:::example Đường thẳng và đường tròn
Giải hệ phương trình
$$x^2+y^2=25,\qquad y=x+1.$$
[5 điểm]

**Lời giải.** *Hiểu đề.* Phương trình thứ nhất là đường tròn tâm $(0; 0)$ bán kính $5$; phương trình thứ hai là một đường thẳng. Nghiệm của hệ là giao điểm của chúng.

*Tìm cách giải.* Thế $y=x+1$ vào phương trình đường tròn để được phương trình bậc hai ẩn $x$.

*Giải.* Thay vào, ta được
$$\begin{aligned}x^2+(x+1)^2&=25\\2x^2+2x+1&=25\\x^2+x-12&=0\\(x+4)(x-3)&=0.\end{aligned}$$

Suy ra $x=3$ hoặc $x=-4$. Dùng $y=x+1$: khi $x=3$ thì $y=4$; khi $x=-4$ thì $y=-3$.

*Nhìn lại.* Thử $(3; 4)$: $9+16=25$. Thử $(-4; -3)$: $16+9=25$. Cả hai điểm cũng nằm trên đường thẳng. Hình dưới xác nhận một cách trực quan rằng có hai giao điểm; còn nếu đường thẳng không cắt đường tròn, phương trình bậc hai sẽ vô nghiệm.

Vậy hệ có hai nghiệm $(x; y)=(3; 4)$ và $(x; y)=(-4; -3)$.
:::

:::graph Đường tròn $x^2+y^2=25$ và đường thẳng $y=x+1$
alt: Đường tròn bán kính 5 tâm ở gốc toạ độ và một đường thẳng cắt nó tại (3; 4) và (-4; -3)
x: -7..7
y: -6..6
plot: sqrt(25 - x^2)
plot: -sqrt(25 - x^2)
plot: x + 1
point: (3, 4) "(3; 4)" right
point: (-4, -3) "(-4; -3)" left
:::

## Bất phương trình và đồ thị

Giải bất phương trình cũng giống như giải phương trình, chỉ cần nhớ thêm một quy tắc nhỏ mà rất quan trọng: **nhân hoặc chia hai vế cho một số âm thì phải đổi chiều**. Ví dụ, từ $-2x<6$ ta được $x>-3$. Khi biểu diễn trên trục số, chấm tròn đặc nghĩa là đầu mút được lấy ($\le$ hoặc $\ge$), còn chấm tròn rỗng nghĩa là không lấy ($<$ hoặc $>$).

Đường thẳng có phương trình $y=mx+c$, trong đó $m$ là **hệ số góc** (lượng $y$ thay đổi khi $x$ tăng $1$) và $c$ là **tung độ gốc**. Đường thẳng đi qua hai điểm $(x_1; y_1)$ và $(x_2; y_2)$ có hệ số góc $m=\dfrac{y_2-y_1}{x_2-x_1}$.

:::example Bất phương trình kép
Giải bất phương trình $-7<2x+3\le9$ và liệt kê các giá trị nguyên của $x$ thoả mãn. [3 điểm]

**Lời giải.** Trừ cả ba vế cho $3$, rồi chia cả ba vế cho $2$ (số dương, nên giữ nguyên chiều):
$$-10<2x\le6,\qquad -5<x\le3.$$

Các số nguyên lớn hơn $-5$ và không vượt quá $3$ là $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$.

Vậy nghiệm của bất phương trình là $-5<x\le3$, và có $8$ giá trị nguyên.
:::

:::graph Nghiệm $-5<x\le3$ trên trục số
alt: Trục số có đoạn từ -5 đến 3, chấm rỗng tại -5 và chấm đặc tại 3
x: -7..5
y: -1..1
segment: (-5, 0) (3, 0)
open: (-5, 0) "-5" below
point: (3, 0) "3" below
:::

:::example Phương trình đường thẳng
Đường thẳng $L$ đi qua $A(1; 5)$ và $B(4; -1)$.
a) Viết phương trình của $L$ dưới dạng $y=mx+c$. [3 điểm]
b) Điểm $C(-2; 11)$ có nằm trên $L$ không? Giải thích. [1 điểm]

**Lời giải.** a) Hệ số góc là
$$m=\frac{-1-5}{4-1}=\frac{-6}{3}=-2.$$

Do đó $y=-2x+c$. Thay toạ độ $A(1; 5)$, ta được $5=-2+c$, nên $c=7$. Vậy $L$ có phương trình $y=-2x+7$.

b) Khi $x=-2$ thì $y=-2\cdot(-2)+7=11$, đúng bằng tung độ của $C$.

Vậy $L$ là $y=-2x+7$, và $C$ nằm trên $L$.
:::

Bên cạnh tính toán, GCSE còn yêu cầu bạn nhận dạng được hình dạng quen thuộc của các đồ thị: đường thẳng $y=mx+c$, hàm bậc hai (dạng chữ U hoặc chữ U úp ngược), hàm bậc ba như $y=x^3$ (dạng chữ S), hàm nghịch đảo $y=\dfrac kx$ (hai nhánh tách rời, không bao giờ chạm trục) và hàm mũ $y=k^x$ (đi qua $(0; 1)$ và tăng ngày càng nhanh).

:::graph Một đồ thị cần nhận dạng
alt: Đường cong hình chữ S đi qua gốc toạ độ, cắt trục hoành tại -2, 0 và 2, đi lên bên trái, đi xuống trong khoảng từ khoảng -1,15 đến 1,15, rồi lại đi lên
x: -3..3
y: -6..6
shape: free
plot: x^3 - 4x
point: (-2, 0) "-2" above-left
point: (2, 0) "2" below-right
:::

:::example Nhận dạng đồ thị
Đồ thị ở trên cắt trục hoành tại $-2$, $0$ và $2$. Phương trình nào dưới đây có thể là phương trình của nó?
A. $y=x^2-4$
B. $y=x^3-4x$
C. $y=\dfrac4x$
D. $y=2^x$

**Lời giải.** Đường cong có dạng chữ S của hàm bậc ba, nên không thể là hàm bậc hai (A), hàm nghịch đảo (C) hay hàm mũ (D).

Hơn nữa $x^3-4x=x(x-2)(x+2)$ bằng $0$ tại $x=-2$, $0$, $2$, khớp với đồ thị.

Vậy chọn đáp án **B**. Phương án A cũng đi qua $(\pm2; 0)$, nhưng đó là parabol hình chữ U đi qua $(0; -4)$.
:::

:::warning Những cái bẫy thường gặp
- **Chia bất phương trình cho số âm** mà quên đổi chiều: $-2x<6$ cho $x>-3$, không phải $x<-3$.
- **Đánh mất nghiệm.** Chia hai vế của $x^2=5x$ cho $x$ làm mất nghiệm $x=0$. Hãy phân tích: $x(x-5)=0$.
- **Dấu trong công thức nghiệm.** Với $b=-5$ thì $-b$ là $+5$ và $b^2$ là $+25$. Hãy viết đầy đủ phép thay số.
- **Đưa về bình phương đúng khi $a\ne1$.** Đặt nhân tử $a$ ra ngoài trước; $2x^2-12x$ bằng $2\left[(x-3)^2-9\right]$, không phải $(x-3)^2-9$.
- **Hệ một bậc nhất, một bậc hai.** Mỗi giá trị $x$ cần một giá trị $y$ riêng; viết nghiệm thành từng cặp.
- **Hệ số góc lộn ngược.** Đó là độ thay đổi của $y$ chia cho độ thay đổi của $x$, không phải ngược lại.
:::

:::tip Kiểm tra nhanh
- Sau khi phân tích, hãy khai triển lại kết quả, hoặc thay nghiệm vào phương trình ban đầu.
- Với hệ phương trình, hãy thử nghiệm vào phương trình mà bạn **không** dùng để tìm ẩn cuối cùng.
- Tổng hai nghiệm của $ax^2+bx+c=0$ là $-\dfrac ba$ (định lí Viète): với $2x^2-5x-4=0$ tổng là $2{,}5$, và đúng là $3{,}137+(-0{,}637)=2{,}5$.
- Ở bài có máy tính, nhiều máy tính giải trực tiếp được phương trình bậc hai và hệ hai phương trình bậc nhất: bạn cứ dùng chúng để kiểm tra, nhưng vẫn phải trình bày đầy đủ cách làm.
:::

:::terms
- khai triển / phân tích thành nhân tử | expand / factorise
- hiệu hai bình phương | difference of two squares
- công thức nghiệm của phương trình bậc hai | quadratic formula
- đưa về dạng bình phương đúng | completing the square
- đỉnh (điểm cực trị), trục đối xứng | turning point, line of symmetry
- hệ phương trình | simultaneous equations
- phương pháp cộng đại số / phương pháp thế | elimination / substitution
- bất phương trình, các giá trị nguyên | inequality, integer values
- hệ số góc, tung độ gốc | gradient, $y$-intercept
- đồ thị hàm bậc ba / hàm nghịch đảo / hàm mũ | cubic / reciprocal / exponential graph
:::

Ở mức Higher, đại số chiếm khoảng ba phần mười số điểm, nên mỗi giờ luyện ở đây đều rất đáng. Bạn viết đủ từng bước, vì giám khảo cho điểm phương pháp ngay cả khi đáp số sai.

## Bài tập tương tự

:::exercise
a) Phân tích $3x^2-10x-8$ thành nhân tử.
b) Từ đó giải phương trình $3x^2-10x-8=0$.

::hint
**Kiến thức:** tìm hai số có tích $ac=-24$ và tổng $b=-10$.

**Gợi ý các bước:**
1. Tìm hai số đó ($-12$ và $2$) và tách hạng tử giữa.
2. Nhóm từng cặp, rồi cho mỗi nhân tử bằng $0$.

::solution
a) Ta có $ac=3\cdot(-8)=-24$. Hai số có tích $-24$ và tổng $-10$ là $-12$ và $2$. Tách hạng tử giữa, ta được
$$3x^2-12x+2x-8=3x(x-4)+2(x-4)=(3x+2)(x-4).$$

b) Theo câu a), $(3x+2)(x-4)=0$, nên $3x+2=0$ hoặc $x-4=0$.

Vậy phương trình có hai nghiệm $x=-\dfrac23$ và $x=4$.

**Đáp số.** a) $(3x+2)(x-4)$; b) $x=-\dfrac23$ hoặc $x=4$.
:::

:::exercise
a) Viết $x^2+8x+5$ dưới dạng $(x+p)^2-q$.
b) Từ đó giải phương trình $x^2+8x+5=0$, viết nghiệm dưới dạng căn thức.
c) Viết toạ độ đỉnh của đồ thị $y=x^2+8x+5$.

::hint
**Kiến thức:** $(x+4)^2=x^2+8x+16$.

**Gợi ý các bước:**
1. Viết $x^2+8x=(x+4)^2-16$ rồi cộng $5$.
2. Giải $(x+4)^2=11$; đọc toạ độ đỉnh từ dạng bình phương đúng.

::solution
a) Một nửa của $8$ là $4$, và $(x+4)^2=x^2+8x+16$. Do đó
$$x^2+8x+5=(x+4)^2-16+5=(x+4)^2-11.$$

b) Phương trình trở thành $(x+4)^2=11$, nên $x+4=\pm\sqrt{11}$, tức là $x=-4\pm\sqrt{11}$.

c) Giá trị nhỏ nhất $-11$ đạt khi $x=-4$, nên đỉnh là $(-4; -11)$.

**Đáp số.** a) $(x+4)^2-11$; b) $x=-4\pm\sqrt{11}$; c) $(-4; -11)$.
:::

:::exercise
Giải phương trình $3x^2+2x-7=0$. Làm tròn nghiệm đến $2$ chữ số thập phân.

::hint
**Kiến thức:** $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ với $a=3$, $b=2$, $c=-7$.

**Gợi ý các bước:**
1. Tính $b^2-4ac=88$.
2. Tìm hai nghiệm, làm tròn ở bước cuối.

::solution
Ở đây $a=3$, $b=2$, $c=-7$, nên $b^2-4ac=4+84=88$. Thay vào công thức nghiệm, ta được
$$x=\frac{-2\pm\sqrt{88}}{6}.$$

Vì $\sqrt{88}\approx9{,}3808$ nên $x\approx\dfrac{7{,}3808}{6}\approx1{,}230$ hoặc $x\approx\dfrac{-11{,}3808}{6}\approx-1{,}897$.

Vậy $x=1{,}23$ hoặc $x=-1{,}90$ (làm tròn đến $2$ chữ số thập phân).

**Đáp số.** $x=1{,}23$ hoặc $x=-1{,}90$.
:::

:::exercise
Giải hệ phương trình $x^2+y^2=13$ và $y=2x-1$.

::hint
**Kiến thức:** phương pháp thế, đưa về phương trình bậc hai ẩn $x$.

**Gợi ý các bước:**
1. Thế $y=2x-1$ để được $5x^2-4x-12=0$.
2. Phân tích thành nhân tử, rồi tìm $y$ ứng với mỗi $x$.

::solution
Thế $y=2x-1$ vào $x^2+y^2=13$, ta được
$$\begin{aligned}x^2+(2x-1)^2&=13\\5x^2-4x+1&=13\\5x^2-4x-12&=0\\(5x+6)(x-2)&=0.\end{aligned}$$

Suy ra $x=2$ hoặc $x=-\dfrac65$.

Khi $x=2$ thì $y=2\cdot2-1=3$. Khi $x=-\dfrac65$ thì $y=-\dfrac{12}{5}-1=-\dfrac{17}{5}$.

Vậy hệ có hai nghiệm $(x; y)=(2; 3)$ và $(x; y)=\left(-\dfrac65; -\dfrac{17}{5}\right)$.

**Đáp số.** $(2; 3)$ và $\left(-\dfrac65; -\dfrac{17}{5}\right)$.
:::

:::exercise
Giải bất phương trình $-3\le4x+5<17$ và liệt kê các giá trị nguyên của $x$ thoả mãn.

::hint
**Kiến thức:** thực hiện cùng một phép tính với cả ba vế.

**Gợi ý các bước:**
1. Trừ mỗi vế cho $5$.
2. Chia mỗi vế cho $4$, rồi liệt kê các số nguyên.

::solution
Trừ cả ba vế cho $5$, ta được $-8\le4x<12$.

Chia cho $4$ (số dương, nên giữ nguyên chiều), ta được $-2\le x<3$.

Các số nguyên trong khoảng này là $-2$, $-1$, $0$, $1$, $2$.

Vậy nghiệm của bất phương trình là $-2\le x<3$, với các giá trị nguyên $-2$, $-1$, $0$, $1$, $2$.

**Đáp số.** $-2\le x<3$; các số nguyên $-2$, $-1$, $0$, $1$, $2$.
:::

## Bài tập vận dụng

:::exercise
Gói A có giá 15 bảng Anh mỗi tháng cộng $0{,}04$ bảng Anh mỗi phút gọi. Gói B có giá 9 bảng Anh mỗi tháng cộng $0{,}10$ bảng Anh mỗi phút.
a) Viết công thức tính chi phí hằng tháng $C$ (bảng Anh) của mỗi gói khi gọi $m$ phút.
b) Với bao nhiêu phút gọi thì hai gói có chi phí bằng nhau?
c) Dũng gọi khoảng $150$ phút mỗi tháng. Dũng nên chọn gói nào?

::hint
**Kiến thức:** mỗi gói là một đường thẳng $C=$ phí cố định $+$ đơn giá $\cdot m$.

**Gợi ý các bước:**
1. Viết hai công thức và cho chúng bằng nhau.
2. Tính chi phí của mỗi gói khi $m=150$.

::solution
a) Gói A: $C=15+0{,}04m$. Gói B: $C=9+0{,}10m$.

b) Hai gói có chi phí bằng nhau khi
$$15+0{,}04m=9+0{,}10m,\quad\text{nên}\quad 6=0{,}06m,\quad m=100.$$

c) Với $150$ phút, gói A tốn $15+0{,}04\cdot150=21$ bảng Anh, gói B tốn $9+0{,}10\cdot150=24$ bảng Anh.

Vậy hai gói bằng nhau khi gọi $100$ phút, và với $150$ phút thì gói A rẻ hơn 3 bảng Anh.

**Đáp số.** a) $C=15+0{,}04m$, $C=9+0{,}10m$; b) $100$ phút; c) gói A (21 bảng Anh so với 24 bảng Anh).
:::

:::exercise
Một khoảng sân lát gạch hình chữ nhật dài $(2x+1)$ mét và rộng $(x-1)$ mét. Diện tích sân là $20$ m$^2$.
a) Chứng tỏ rằng $2x^2-x-21=0$.
b) Tính chiều dài và chiều rộng của sân.

::hint
**Kiến thức:** diện tích $=$ chiều dài $\cdot$ chiều rộng; độ dài phải dương.

**Gợi ý các bước:**
1. Khai triển $(2x+1)(x-1)=20$ rồi chuyển vế.
2. Phân tích thành nhân tử, loại giá trị làm chiều rộng âm.

::solution
a) Diện tích sân là $(2x+1)(x-1)=2x^2-x-1$. Theo đề bài ta có $2x^2-x-1=20$, hay $2x^2-x-21=0$, đúng như yêu cầu.

b) Ta có $ac=-42$; hai số $-7$ và $6$ có tích $-42$ và tổng $-1$. Do đó
$$2x^2-7x+6x-21=x(2x-7)+3(2x-7)=(2x-7)(x+3)=0.$$

Suy ra $x=3{,}5$ hoặc $x=-3$. Chiều rộng $x-1$ phải dương nên $x=3{,}5$.

Khi đó chiều dài là $2\cdot3{,}5+1=8$ m và chiều rộng là $3{,}5-1=2{,}5$ m. Thử lại: $8\cdot2{,}5=20$.

**Đáp số.** Chiều dài $8$ m, chiều rộng $2{,}5$ m.
:::

:::exercise
Ở một bảo tàng, $3$ vé người lớn và $2$ vé trẻ em giá 48 bảng Anh; $2$ vé người lớn và $5$ vé trẻ em giá 54 bảng Anh. Tính giá một vé người lớn và một vé trẻ em.

::hint
**Kiến thức:** gọi $a$, $c$ là giá vé (bảng Anh); khử một ẩn.

**Gợi ý các bước:**
1. Viết $3a+2c=48$ và $2a+5c=54$.
2. Nhân để hệ số của $a$ bằng nhau, trừ vế theo vế, rồi thay ngược lại.

::solution
Gọi $a$ là giá một vé người lớn và $c$ là giá một vé trẻ em (bảng Anh, $a>0$, $c>0$). Theo đề bài ta có hệ
$$3a+2c=48,\qquad 2a+5c=54.$$

Nhân phương trình thứ nhất với $2$ và phương trình thứ hai với $3$, ta được $6a+4c=96$ và $6a+15c=162$.

Trừ vế theo vế, $11c=66$, nên $c=6$. Thay vào $3a+2c=48$, ta được $3a=36$, nên $a=12$.

Thử lại: $2\cdot12+5\cdot6=54$. Vậy vé người lớn giá 12 bảng Anh và vé trẻ em giá 6 bảng Anh.

**Đáp số.** Người lớn 12 bảng Anh, trẻ em 6 bảng Anh.
:::

:::exercise
Một quả bóng được ném thẳng lên. Độ cao của nó sau $t$ giây là $h=20t-5t^2$ mét. Quả bóng ở cao hơn $15$ mét trong bao lâu?

::hint
**Kiến thức:** bất phương trình bậc hai; phác hoạ đồ thị để biết cần lấy phần nào.

**Gợi ý các bước:**
1. Viết $20t-5t^2>15$ và đưa về $t^2-4t+3<0$.
2. Phân tích thành nhân tử, tìm nghiệm và lấy các giá trị nằm giữa hai nghiệm.

::solution
Ta cần $20t-5t^2>15$. Chuyển vế rồi chia cho $5$, ta được $5t^2-20t+15<0$, tức là
$$t^2-4t+3<0,\quad\text{hay}\quad (t-1)(t-3)<0.$$

Đồ thị $y=(t-1)(t-3)$ có dạng chữ U cắt trục tại $t=1$ và $t=3$, nên âm khi $t$ nằm giữa hai giá trị đó: $1<t<3$.

Vậy quả bóng ở cao hơn $15$ mét từ $t=1$ đến $t=3$, tức là trong $2$ giây.

**Đáp số.** $2$ giây (khi $1<t<3$).
:::

:::exercise Thử thách
Đường thẳng $y=3-x$ cắt đường cong $y=x^2-2x-3$ tại hai điểm $P$ và $Q$.
a) Tìm toạ độ của $P$ và $Q$.
b) Tính độ dài chính xác của đoạn $PQ$.

::hint
**Kiến thức:** cho hai biểu thức của $y$ bằng nhau; khoảng cách giữa hai điểm là $\sqrt{(\Delta x)^2+(\Delta y)^2}$.

**Gợi ý các bước:**
1. Giải $x^2-2x-3=3-x$.
2. Tìm $y$, rồi dùng định lí Pythagore để tính độ dài.

::solution
a) Hoành độ giao điểm thoả mãn
$$x^2-2x-3=3-x,\quad\text{hay}\quad x^2-x-6=0,\quad (x-3)(x+2)=0.$$

Suy ra $x=3$ hoặc $x=-2$. Dùng $y=3-x$: khi $x=3$ thì $y=0$; khi $x=-2$ thì $y=5$. Vậy $P(3; 0)$ và $Q(-2; 5)$.

b) Độ thay đổi của $x$ và $y$ lần lượt là $-5$ và $5$. Theo định lí Pythagore,
$$PQ=\sqrt{(-5)^2+5^2}=\sqrt{50}=5\sqrt2.$$

Vậy $P(3; 0)$, $Q(-2; 5)$ và $PQ=5\sqrt2$.

**Đáp số.** a) $(3; 0)$ và $(-2; 5)$; b) $5\sqrt2$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Phân tích $x^2-49$ thành nhân tử, ta được
A. $(x-7)^2$
B. $(x+7)(x-7)$
C. $(x-49)(x+1)$
D. $x(x-49)$
::key B
Hiệu hai bình phương: $x^2-7^2=(x+7)(x-7)$.

::mc TH
Hệ số góc của đường thẳng $2y=6x-5$ là
A. $6$
B. $-5$
C. $3$
D. $-2{,}5$
::key C
Chia hai vế cho $2$ được $y=3x-2{,}5$. Phương án A quên chia cho $2$; D là tung độ gốc.

::mc TH
Viết $x^2-8x+13$ dưới dạng bình phương đúng, ta được
A. $(x-4)^2+3$
B. $(x-8)^2-51$
C. $(x+4)^2-3$
D. $(x-4)^2-3$
::key D
$(x-4)^2=x^2-8x+16$, và $16-3=13$.

::mc VD
Nghiệm của phương trình $2x^2+3x-2=0$ là
A. $x=\dfrac12$ hoặc $x=-2$
B. $x=-\dfrac12$ hoặc $x=2$
C. $x=1$ hoặc $x=-2$
D. $x=2$ hoặc $x=-1$
::key A
$2x^2+3x-2=(2x-1)(x+2)$. Phương án B sai cả hai dấu.

::tf NB TH TH VD
Cho đường cong $y=x^2-2x-8$. Xét tính đúng sai của các mệnh đề sau:
a) Đường cong cắt trục tung tại $(0; 8)$.
b) Đường cong cắt trục hoành tại $x=4$ và $x=-2$.
c) Đỉnh của đường cong là $(1; -9)$.
d) $x^2-2x-8<0$ khi $-2<x<4$.
::key S Đ Đ Đ
a) Sai: khi $x=0$ thì $y=-8$. b) Đúng: $(x-4)(x+2)=0$. c) Đúng: $y=(x-1)^2-9$. d) Đúng: parabol hình chữ U nằm dưới trục hoành giữa hai nghiệm.

::sa TH
Tìm số nguyên $x$ lớn nhất thoả mãn $4x-7<2x+5$.
::key 5
$2x<12$, nên $x<6$; số nguyên lớn nhất là $5$.

::sa TH
Giải hệ phương trình $2x+y=11$ và $x-y=1$. Cho biết giá trị của $x$.
::key 4
Cộng vế theo vế được $3x=12$, nên $x=4$ (và $y=3$).
:::
