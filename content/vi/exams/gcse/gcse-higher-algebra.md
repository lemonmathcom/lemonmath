---
title: "Mức Higher: hàm số, phép lặp và chứng minh đại số"
description: "GCSE Toán cấp Higher: hàm hợp, hàm ngược, phép lặp, chứng minh đại số, tiếp tuyến của đường tròn, biến đổi đồ thị, hình thang và dãy số bậc hai."
minutes: 50
---

:::goals
- Dùng kí hiệu hàm số, tìm hàm hợp như $fg(x)$ và hàm ngược $f^{-1}(x)$.
- Viết những chứng minh đại số rõ ràng về số chẵn, số lẻ và các số nguyên liên tiếp; tìm số hạng tổng quát của dãy số bậc hai.
- Dùng công thức lặp $x_{n+1}=g(x_n)$ để tìm nghiệm gần đúng của một phương trình.
- Viết phương trình tiếp tuyến của đường tròn $x^2+y^2=r^2$, mô tả các phép biến đổi đồ thị, ước lượng diện tích dưới đồ thị và hệ số góc của đường cong.
:::

Không có công thức nào trong những năm học phổ thông giải phương trình bậc ba $x^3-2x-7=0$ gọn gàng như công thức nghiệm giải phương trình bậc hai. Vậy mà nếu bắt đầu từ số $2$ rồi kiên nhẫn áp dụng đi áp dụng lại một quy tắc ngắn, các giá trị sẽ dần ổn định, từng chữ số một, quanh một số thoả mãn phương trình với độ chính xác bao nhiêu chữ số thập phân tuỳ ý. Sự lặp lại nhẫn nại ấy được gọi là **phép lặp**, và nó là một trong những ý tưởng được gom lại trong bài này cho các đề thi cấp Higher. Lúc đầu, mỗi ý tưởng đều có vẻ xa lạ, nhưng đằng sau mỗi ý tưởng là một cách làm ngắn và chắc chắn, mà bạn có thể học thật bình tĩnh rồi tin cậy được ngay cả khi thời gian trong phòng thi đang trôi nhanh.

Đại số là mảng nặng nhất ở cấp Higher, chiếm $30\%$ số điểm (tỉ trọng của Ofqual, đối chiếu ngày 21/12/2026 với [quy định của Ofqual cho GCSE Toán](https://assets.publishing.service.gov.uk/media/5a80549de5274a2e8ab4f874/GCSE_Subject_Level_Conditions_for_Mathematics_Feb_17.pdf)). Bài này xây trực tiếp trên bài [Đại số: biểu thức, phương trình và đồ thị](lesson:gcse-algebra). Nếu học theo chương trình Việt Nam, bạn sẽ thấy nhiều phần quen thuộc: ở lớp 10 bạn đã gặp [hàm số](lesson:functions) và [đường tròn trong mặt phẳng toạ độ](lesson:circles), còn ở lớp 11 là [dãy số](lesson:sequences-intro) và [đạo hàm](lesson:derivative-definition). Điều có thể mới với bạn là cách kí hiệu kiểu Anh, chẳng hạn $fg(x)$ cho hàm hợp, và thói quen viết một chứng minh thành vài dòng đại số điềm tĩnh thay vì một đoạn lập luận dài bằng lời.

## Hàm số: kí hiệu, hàm hợp và hàm ngược

Hàm số là một quy tắc nhận một đầu vào và cho đúng một đầu ra. Viết $f(x)=3x-2$ là đặt tên cho quy tắc ấy, để $f(4)$ chỉ đơn giản có nghĩa là "đầu ra khi đầu vào bằng $4$", tức là $3\cdot4-2=10$.

Hai hàm số có thể được nối tiếp nhau. Theo kí hiệu của GCSE, $fg(x)$ nghĩa là "làm $g$ trước, rồi mới làm $f$", tức là $f\big(g(x)\big)$. Thứ tự rất quan trọng, và lúc đầu nó thường có cảm giác ngược: hàm số viết gần $x$ nhất là hàm được áp dụng trước, đúng như trong cách viết $f\big(g(x)\big)$ quen thuộc ở Việt Nam.

**Hàm ngược** $f^{-1}$ hoàn tác những gì $f$ đã làm: nếu $f$ đưa $4$ thành $10$ thì $f^{-1}$ đưa $10$ trở về $4$. Để tìm hàm ngược, ta viết $y=f(x)$, biến đổi để biểu diễn $x$ theo $y$, rồi đổi tên các chữ trở lại.

:::example Hàm hợp và hàm ngược
Cho $f(x)=3x-2$ và $g(x)=x^2+1$.
a) Tìm $fg(x)$ ở dạng gọn nhất. [2 điểm]
b) Giải phương trình $fg(x)=28$. [2 điểm]
c) Tìm $f^{-1}(x)$. [2 điểm]

**Lời giải.** a) Ta áp dụng $g$ trước rồi đến $f$:
$$fg(x)=f\big(x^2+1\big)=3\left(x^2+1\right)-2=3x^2+1.$$

b) Từ câu a), ta có $3x^2+1=28$, nên $3x^2=27$ và $x^2=9$. Do đó $x=3$ hoặc $x=-3$.

c) Đặt $y=3x-2$. Biểu diễn $x$ theo $y$, ta có $y+2=3x$, nên $x=\dfrac{y+2}{3}$. Do đó
$$f^{-1}(x)=\frac{x+2}{3}.$$

**Kiểm tra.** $f(4)=10$ và $f^{-1}(10)=\dfrac{12}{3}=4$, nên hàm ngược quả thật hoàn tác được $f$.

Vậy a) $fg(x)=3x^2+1$; b) $x=\pm3$; c) $f^{-1}(x)=\dfrac{x+2}{3}$.
:::

Nhận xét. Theo thứ tự ngược lại, $gf(x)=(3x-2)^2+1=9x^2-12x+5$, một hàm số khác hẳn. Hàm hợp là một trong số ít chỗ trong đại số phổ thông mà đổi thứ tự là đổi luôn kết quả.

## Chứng minh bằng đại số

Dù thử bao nhiêu ví dụ đi nữa, ta cũng không bao giờ chứng minh được một điều *luôn luôn* đúng; các ví dụ chỉ cho thấy nó chưa sai lần nào mà thôi. Một **chứng minh đại số** dùng chữ để đại diện cho mọi số nguyên cùng một lúc. Những viên gạch cơ bản rất ngắn và đáng để học thuộc: với mọi số nguyên $n$,
- số chẵn viết được dưới dạng $2n$, số lẻ dưới dạng $2n+1$;
- các số nguyên liên tiếp là $n$, $n+1$, $n+2$, còn hai số lẻ liên tiếp là $2n+1$, $2n+3$;
- một bội của $8$ có dạng $8\cdot(\text{một số nguyên})$.

Chứng minh kết thúc khi biểu thức đã được viết đúng dạng mà đề bài yêu cầu, kèm theo một câu kết luận nói rõ điều đó.

:::example Hai số lẻ liên tiếp
Chứng minh rằng tổng bình phương của hai số lẻ liên tiếp bất kì luôn lớn hơn một bội của $8$ đúng $2$ đơn vị. [4 điểm]

**Lời giải.** Gọi $n$ là một số nguyên. Khi đó hai số lẻ liên tiếp viết được dưới dạng $2n+1$ và $2n+3$. Tổng bình phương của chúng là
$$\begin{aligned}(2n+1)^2+(2n+3)^2&=4n^2+4n+1+4n^2+12n+9\\&=8n^2+16n+10\\&=8\left(n^2+2n+1\right)+2.\end{aligned}$$

Vì $n$ là số nguyên nên $n^2+2n+1$ là số nguyên, do đó $8\left(n^2+2n+1\right)$ là một bội của $8$.

Vậy tổng bình phương của hai số lẻ liên tiếp luôn lớn hơn một bội của $8$ đúng $2$ đơn vị.
:::

**Nhìn lại.** Thử với $3$ và $5$: $9+25=34=32+2$, và $32$ là bội của $8$. Phép thử bằng số không phải là một phần của chứng minh, nhưng đó là một cách nhẹ nhàng để chắc rằng phần đại số không đi chệch hướng.

## Dãy số và phép lặp

### Dãy số bậc hai

Trong một dãy số bậc nhất, hiệu thứ nhất là hằng số. Trong một **dãy số bậc hai**, chính hiệu thứ hai mới là hằng số, và số hạng thứ $n$ có dạng $an^2+bn+c$. Vì riêng $an^2$ đã có hiệu thứ hai bằng $2a$, ta tìm $a$ bằng cách chia đôi hiệu thứ hai, trừ $an^2$ khỏi từng số hạng, và phần còn lại là một dãy bậc nhất mà ta đã biết cách xử lí.

:::example Số hạng tổng quát của dãy số bậc hai
Năm số hạng đầu của một dãy số bậc hai là
$$4,\quad 11,\quad 22,\quad 37,\quad 56.$$
a) Tìm biểu thức của số hạng thứ $n$. [3 điểm]
b) $211$ có phải là một số hạng của dãy không? Giải thích. [2 điểm]

**Lời giải.** a) Các hiệu thứ nhất là $7$, $11$, $15$, $19$ và các hiệu thứ hai đều bằng $4$. Một nửa của $4$ là $2$, nên dãy bắt đầu bằng $2n^2$.

Trừ $2n^2$, tức là $2$, $8$, $18$, $32$, $50$, khỏi các số hạng, ta được
$$2,\quad 3,\quad 4,\quad 5,\quad 6,$$
là dãy bậc nhất $n+1$. Do đó số hạng thứ $n$ là $2n^2+n+1$.

b) Ta giải phương trình $2n^2+n+1=211$, tức là $2n^2+n-210=0$. Phân tích thành nhân tử, ta được
$$(2n+21)(n-10)=0,$$
nên $n=10$ hoặc $n=-10{,}5$. Vì $n$ phải là số nguyên dương nên $n=10$.

Vậy a) số hạng thứ $n$ là $2n^2+n+1$; b) có, $211$ là số hạng thứ $10$.
:::

### Phép lặp

Có những phương trình mà các phương pháp bạn biết không giải được chính xác. Phép lặp tìm nghiệm gần đúng qua ba bước. Trước hết, chỉ ra rằng có một nghiệm nằm giữa hai giá trị bằng cách tìm một chỗ **đổi dấu**. Tiếp theo, biến đổi phương trình về dạng $x=g(x)$. Cuối cùng, dùng **công thức lặp** $x_{n+1}=g(x_n)$, bắt đầu từ một giá trị $x_0$ gần nghiệm, và lặp lại cho đến khi các giá trị ổn định.

:::example Tìm nghiệm gần đúng bằng phép lặp
a) Chứng tỏ rằng phương trình $x^3-2x-7=0$ có một nghiệm nằm giữa $x=2$ và $x=3$. [2 điểm]
b) Chứng tỏ rằng phương trình có thể biến đổi thành $x=\sqrt[3]{2x+7}$. [1 điểm]
c) Bắt đầu với $x_0=2$, dùng công thức lặp $x_{n+1}=\sqrt[3]{2x_n+7}$ để tìm $x_1$, $x_2$ và $x_3$. Làm tròn mỗi kết quả đến $4$ chữ số thập phân. [3 điểm]
d) Từ đó tìm nghiệm của phương trình, làm tròn đến $2$ chữ số thập phân, và chứng tỏ kết quả của bạn đúng. [2 điểm]

**Lời giải.** a) Khi $x=2$, $x^3-2x-7=8-4-7=-3$. Khi $x=3$, $x^3-2x-7=27-6-7=14$. Giá trị của biểu thức đổi dấu và biểu thức liên tục, nên có một nghiệm nằm giữa $2$ và $3$.

b) Cộng $2x+7$ vào hai vế, ta được $x^3=2x+7$. Lấy căn bậc ba hai vế, ta được $x=\sqrt[3]{2x+7}$.

c) Dùng công thức lặp và giữ nguyên giá trị đầy đủ trên máy tính ở mỗi bước, ta được
$$\begin{aligned}x_1&=\sqrt[3]{2\cdot2+7}=\sqrt[3]{11}=2{,}2240\ldots\\x_2&=\sqrt[3]{2\cdot2{,}2240\ldots+7}=2{,}2538\ldots\\x_3&=\sqrt[3]{2\cdot2{,}2538\ldots+7}=2{,}2577\ldots\end{aligned}$$

Vậy $x_1=2{,}2240$, $x_2=2{,}2538$, $x_3=2{,}2577$.

d) Các giá trị đang ổn định gần $2{,}26$. Để khẳng định, ta xét dấu của $x^3-2x-7$ ở hai đầu của khoảng làm tròn:
$$x=2{,}255:\ -0{,}043\ldots<0,\qquad x=2{,}265:\ 0{,}090\ldots>0.$$

Biểu thức đổi dấu giữa $2{,}255$ và $2{,}265$, nên nghiệm nằm trong khoảng này và làm tròn thành $2{,}26$.

Vậy nghiệm của phương trình là $x=2{,}26$, làm tròn đến $2$ chữ số thập phân.
:::

:::tip Phép lặp trên máy tính cầm tay
Nhập $2$ rồi bấm $=$. Sau đó nhập công thức với phím Ans, $\sqrt[3]{2\cdot\text{Ans}+7}$, rồi bấm $=$ liên tiếp. Mỗi lần bấm cho một giá trị tiếp theo, và không có sai số làm tròn nào len vào giữa chừng.
:::

## Đồ thị: đường tròn, phép biến đổi, diện tích và hệ số góc

### Đường tròn và tiếp tuyến

Đường tròn tâm $(0; 0)$, bán kính $r$ có phương trình $x^2+y^2=r^2$; đó chính là định lí Pythagore áp dụng cho mọi điểm $(x; y)$ trên đường tròn. **Tiếp tuyến** chạm đường tròn tại đúng một điểm và **vuông góc với bán kính** tại điểm đó. Vì vậy, muốn tìm tiếp tuyến tại điểm $P$, ta tìm hệ số góc của bán kính $OP$, lấy số nghịch đảo đổi dấu của nó, rồi dùng $y-y_1=m(x-x_1)$.

:::example Tiếp tuyến tại một điểm trên đường tròn
Điểm $P(4; -3)$ nằm trên đường tròn $x^2+y^2=25$. Viết phương trình tiếp tuyến của đường tròn tại $P$ dưới dạng $ax+by=c$. [4 điểm]

**Lời giải.** Hệ số góc của bán kính $OP$ là
$$\frac{-3-0}{4-0}=-\frac34.$$

Tiếp tuyến vuông góc với $OP$, nên hệ số góc của nó là số nghịch đảo đổi dấu, tức $\dfrac43$. Tiếp tuyến đi qua $P(4; -3)$, nên có phương trình
$$y+3=\frac43(x-4).$$

Nhân hai vế với $3$, ta được $3y+9=4x-16$, hay $4x-3y=25$.

**Kiểm tra.** $P$ nằm trên đường thẳng này vì $4\cdot4-3\cdot(-3)=16+9=25$.

Vậy tiếp tuyến tại $P$ là $4x-3y=25$.
:::

:::graph Đường tròn $x^2+y^2=25$ và tiếp tuyến tại $P(4; -3)$
alt: Đường tròn bán kính 5 tâm là gốc toạ độ, bán kính nối gốc toạ độ với P(4; -3), và một đường thẳng chạm đường tròn tại P, vuông góc với bán kính
x: -7..9
y: -9..7
plot: sqrt(25 - x^2)
plot: -sqrt(25 - x^2)
plot: (4x - 25)/3
segment: (0, 0) (4, -3)
point: (0, 0) "O" above-left
point: (4, -3) "P" right
:::

### Các phép biến đổi đồ thị

Khi đã biết đồ thị của $y=f(x)$, bạn có thể vẽ được nhiều đồ thị liên quan mà không cần tính thêm gì:

| Phương trình | Phép biến đổi đồ thị $y=f(x)$ |
|---|---|
| $y=f(x)+a$ | tịnh tiến theo vectơ $\begin{pmatrix}0\\a\end{pmatrix}$ (lên trên $a$ đơn vị) |
| $y=f(x+a)$ | tịnh tiến theo vectơ $\begin{pmatrix}-a\\0\end{pmatrix}$ (sang trái $a$ đơn vị khi $a>0$) |
| $y=-f(x)$ | đối xứng qua trục $Ox$ |
| $y=f(-x)$ | đối xứng qua trục $Oy$ |

Vì sao $f(x+3)$ lại đẩy đồ thị sang *trái*? Vì đồ thị mới đạt tới mỗi độ cao sớm hơn $3$ đơn vị: giá trị mà $f$ cho tại $x=2$ thì hàm mới đã cho ngay tại $x=-1$. Thay đổi ở bên ngoài dấu ngoặc tác động lên $y$ đúng như ta chờ đợi; còn thay đổi ở bên trong tác động lên $x$ theo hướng ngược lại.

:::example Theo dấu một điểm cực đại
Đường cong $y=f(x)$ có điểm cực đại $(2; 5)$. Viết toạ độ điểm cực trị của mỗi đường cong sau và cho biết đó là điểm cực đại hay cực tiểu.
a) $y=f(x+3)$ [1 điểm]
b) $y=f(x)-4$ [1 điểm]
c) $y=-f(x)$ [1 điểm]
d) $y=f(-x)$ [1 điểm]

**Lời giải.** a) Đồ thị dịch sang trái $3$ đơn vị, nên điểm cực đại là $(-1; 5)$.

b) Đồ thị dịch xuống dưới $4$ đơn vị, nên điểm cực đại là $(2; 1)$.

c) Phép đối xứng qua trục $Ox$ đổi dấu mọi tung độ và biến điểm cực đại thành điểm cực tiểu, tại $(2; -5)$.

d) Phép đối xứng qua trục $Oy$ đổi dấu mọi hoành độ, nên điểm cực đại là $(-2; 5)$.

Vậy a) cực đại $(-1; 5)$; b) cực đại $(2; 1)$; c) cực tiểu $(2; -5)$; d) cực đại $(-2; 5)$.
:::

:::graph Đường cong $y=f(x)$ (nét liền) và $y=f(x+3)$ (nét đứt), với $f(x)=5-(x-2)^2$
alt: Hai parabol úp xuống giống hệt nhau; parabol nét liền có điểm cao nhất (2; 5), parabol nét đứt là chính đường cong đó dịch sang trái 3 đơn vị, có điểm cao nhất (-1; 5)
x: -5..6
y: -3..7
shape: free
plot: 5 - (x - 2)^2
plot: 5 - (x + 1)^2 ; dashed
point: (2, 5) "(2; 5)" above-right
point: (-1, 5) "(-1; 5)" above-left
:::

### Diện tích dưới đồ thị và hệ số góc của đường cong

Trên đồ thị vận tốc – thời gian, diện tích phần nằm dưới đồ thị là quãng đường đi được, còn hệ số góc là gia tốc, như ta đã thấy trong bài [Tỉ số, tỉ lệ và tốc độ thay đổi](lesson:gcse-ratio-proportion). Khi đồ thị là một đường cong, đề GCSE yêu cầu **ước lượng**. Với diện tích, ta chia miền thành các dải thẳng đứng có cùng bề rộng và coi mỗi dải là một hình thang. Với hệ số góc tại một điểm, ta vẽ **tiếp tuyến** tại điểm đó rồi tính hệ số góc của đường thẳng ấy từ hai điểm trên nó, chọn hai điểm càng xa nhau càng tốt.

:::example Ước lượng quãng đường và gia tốc từ một đường cong
Vận tốc $v$ (m/s) của một ô tô đồ chơi sau $t$ giây được cho bởi $v=0{,}25t^2+1$ với $0\le t\le8$.
a) Dùng $4$ dải có cùng bề rộng để ước lượng quãng đường xe đi được trong $8$ giây đầu. [3 điểm]
b) Kết quả ở câu a) là ước lượng thừa hay ước lượng thiếu? Giải thích. [1 điểm]
c) Tiếp tuyến của đường cong tại $t=4$ đi qua $(2; 1)$ và $(8; 13)$. Dùng tiếp tuyến này để ước lượng gia tốc tại $t=4$. [2 điểm]

**Lời giải.** a) Mỗi dải có bề rộng $2$. Các giá trị của $v$ tại $t=0$, $2$, $4$, $6$, $8$ lần lượt là $1$, $2$, $5$, $10$, $17$. Cộng diện tích bốn hình thang, ta được
$$\begin{aligned}\frac12\cdot2\cdot\big[(1+2)+(2+5)+(5+10)+(10+17)\big]&=1\cdot52\\&=52\ \text{(m)}.\end{aligned}$$

b) Đường cong uốn cong lên trên, nên cạnh trên thẳng của mỗi hình thang nằm phía trên đường cong. Các hình thang chứa nhiều hơn một chút so với miền dưới đường cong, nên $52$ m là ước lượng thừa.

c) Hệ số góc của tiếp tuyến là
$$\frac{13-1}{8-2}=\frac{12}{6}=2.$$

Vậy a) khoảng $52$ m; b) ước lượng thừa; c) gia tốc tại $t=4$ khoảng $2$ m/s$^2$.
:::

:::graph Đường cong $v=0{,}25t^2+1$, bốn hình thang và tiếp tuyến tại $t=4$
alt: Đồ thị cong lên từ (0; 1) đến (8; 17); các dây cung thẳng nối các điểm tại t = 0, 2, 4, 6, 8 nằm ngay phía trên đường cong; một đường thẳng nét đứt chạm đường cong tại (4; 5) và đi qua (2; 1) và (8; 13)
x: -1..9
y: -4..18
shape: free
plot: 0.25x^2 + 1 ; 0..8
plot: 2x - 3 ; dashed
segment: (0, 1) (2, 2)
segment: (2, 2) (4, 5)
segment: (4, 5) (6, 10)
segment: (6, 10) (8, 17)
vline: 2 ; dashed
vline: 4 ; dashed
vline: 6 ; dashed
vline: 8 ; dashed
point: (4, 5) "(4; 5)" right
:::

Nhận xét. Với kiến thức lớp 12, bạn có thể kiểm tra chính xác cả hai đáp số: quãng đường thật là $\displaystyle\int_0^8\left(0{,}25t^2+1\right)dt\approx50{,}7$ m, nhỏ hơn $52$ m một chút đúng như dự đoán, còn đạo hàm $0{,}5t$ cho đúng bằng $2$ tại $t=4$. Các phương pháp của GCSE chính là những ý tưởng ấy, chỉ là được nhìn qua chiếc thước kẻ thay vì qua công thức.

:::warning Những cái bẫy thường gặp
- **Thứ tự trong $fg(x)$.** Áp dụng $g$ trước. Với $f(x)=3x-2$ và $g(x)=x^2+1$, ta có $fg(x)=3x^2+1$, nhưng $gf(x)=(3x-2)^2+1$.
- **Hàm ngược không phải số nghịch đảo.** $f^{-1}(x)$ hoàn tác $f$; nó không phải là $\dfrac1{f(x)}$.
- **Chứng minh bằng ví dụ.** Thử với $3$ và $5$ không phải là chứng minh. Hãy dùng $2n+1$ và $2n+3$, vì chúng bao quát mọi cặp số lẻ liên tiếp.
- **Một chữ cho hai số không liên quan.** "Hai số lẻ bất kì" phải viết là $2m+1$ và $2n+1$; viết $2n+1$ hai lần chỉ chứng minh được kết quả cho một số và chính nó.
- **Hướng dịch chuyển của $f(x+a)$.** $y=f(x+3)$ dịch đồ thị sang trái $3$ đơn vị, không phải sang phải.
- **Làm tròn khi lặp.** Giữ nguyên giá trị đầy đủ trên máy tính cho bước tiếp theo, chỉ làm tròn những giá trị bạn viết ra.
- **Hệ số góc của tiếp tuyến.** Đó là số nghịch đảo đổi dấu của hệ số góc bán kính, không phải cùng hệ số góc chỉ đổi dấu.

Những chỗ này làm vấp không ít bạn học giỏi, nên mỗi lần nhận ra một lỗi trong số đó là một lần bạn tiến gần hơn đến lời giải trọn vẹn.
:::

:::tip Những phép kiểm tra chỉ tốn vài giây
- Kiểm tra hàm ngược bằng một con số: $f^{-1}\big(f(4)\big)$ phải bằng $4$.
- Kiểm tra số hạng tổng quát bằng cách thay $n=1$ và $n=2$.
- Kiểm tra tiếp tuyến bằng cách thay toạ độ tiếp điểm vào phương trình vừa tìm.
- Trước khi tin một ước lượng bằng hình thang, hãy nhìn hình dạng đường cong: cong lên trên cho ước lượng thừa, cong xuống dưới cho ước lượng thiếu.
:::

:::terms
- kí hiệu hàm số, đầu vào, đầu ra | function notation, input, output
- hàm hợp | composite function
- hàm ngược | inverse function
- chứng minh bằng đại số | algebraic proof
- các số nguyên liên tiếp, các số lẻ liên tiếp | consecutive integers, consecutive odd numbers
- dãy số bậc hai, hiệu bậc hai | quadratic sequence, second difference
- phép lặp, công thức lặp | iteration, iterative formula
- đổi dấu | change of sign
- tiếp tuyến của đường tròn | tangent to a circle
- phép tịnh tiến, phép đối xứng | translation, reflection
- ước lượng bằng các hình thang (các dải) | trapezium (strip) estimate
- hệ số góc của đường cong (của tiếp tuyến) | gradient of a curve
:::

Hàm hợp, phép lặp và chứng minh đại số là những câu thường nằm cuối đề Higher. Bạn bình tĩnh viết rõ từng bước, vì điểm ở những câu này được chia nhỏ theo từng ý.

## Bài tập tương tự

:::exercise
Cho $f(x)=5-2x$ và $g(x)=x^2-3$.
a) Tính $gf(1)$.
b) Tìm $fg(x)$ ở dạng gọn nhất.
c) Tìm $f^{-1}(x)$.
d) Giải phương trình $f(x)=f^{-1}(x)$.

::hint
**Kiến thức:** $gf(x)$ nghĩa là áp dụng $f$ trước; để tìm hàm ngược, biểu diễn $x$ theo $y$ từ $y=f(x)$.

**Gợi ý các bước:**
1. a) Tính $f(1)$, rồi đưa kết quả vào $g$.
2. c) Biến đổi $y=5-2x$; d) cho hai biểu thức bằng nhau rồi giải.

::solution
a) Ta áp dụng $f$ trước: $f(1)=5-2=3$. Sau đó $g(3)=9-3=6$. Vậy $gf(1)=6$.

b) Ta áp dụng $g$ trước rồi đến $f$:
$$fg(x)=5-2\left(x^2-3\right)=5-2x^2+6=11-2x^2.$$

c) Đặt $y=5-2x$. Khi đó $2x=5-y$, nên $x=\dfrac{5-y}{2}$. Do đó $f^{-1}(x)=\dfrac{5-x}{2}$.

d) Ta giải phương trình $5-2x=\dfrac{5-x}{2}$. Nhân hai vế với $2$, ta được $10-4x=5-x$, nên $3x=5$ và $x=\dfrac53$.

Vậy a) $6$; b) $11-2x^2$; c) $f^{-1}(x)=\dfrac{5-x}{2}$; d) $x=\dfrac53$.

**Đáp số.** a) $6$; b) $11-2x^2$; c) $f^{-1}(x)=\dfrac{5-x}{2}$; d) $x=\dfrac53$.
:::

:::exercise
Chứng minh rằng $(n+5)^2-(n+1)^2$ là bội của $8$ với mọi số nguyên $n$.

::hint
**Kiến thức:** khai triển hai bình phương, rút gọn, rồi đặt thừa số $8$ ra ngoài.

**Gợi ý các bước:**
1. Khai triển: $(n+5)^2=n^2+10n+25$ và $(n+1)^2=n^2+2n+1$.
2. Trừ và viết kết quả dưới dạng $8\cdot(\ldots)$.

::solution
Gọi $n$ là một số nguyên. Khai triển các bình phương, ta có
$$\begin{aligned}(n+5)^2-(n+1)^2&=\left(n^2+10n+25\right)-\left(n^2+2n+1\right)\\&=8n+24\\&=8(n+3).\end{aligned}$$

Vì $n$ là số nguyên nên $n+3$ là số nguyên, do đó $8(n+3)$ là bội của $8$.

Vậy $(n+5)^2-(n+1)^2$ là bội của $8$ với mọi số nguyên $n$.

**Đáp số.** $(n+5)^2-(n+1)^2=8(n+3)$, là bội của $8$.
:::

:::exercise
Năm số hạng đầu của một dãy số bậc hai là $5$, $14$, $27$, $44$, $65$.
a) Tìm biểu thức của số hạng thứ $n$.
b) Số hạng thứ mấy của dãy bằng $152$?

::hint
**Kiến thức:** một nửa hiệu thứ hai là hệ số của $n^2$.

**Gợi ý các bước:**
1. Tìm các hiệu thứ hai ($4$), suy ra dãy bắt đầu bằng $2n^2$.
2. Trừ $2n^2$ để tìm phần bậc nhất; ở câu b) giải một phương trình bậc hai.

::solution
a) Các hiệu thứ nhất là $9$, $13$, $17$, $21$ và các hiệu thứ hai đều bằng $4$, nên dãy bắt đầu bằng $2n^2$.

Trừ $2n^2$, tức là $2$, $8$, $18$, $32$, $50$, khỏi các số hạng, ta được $3$, $6$, $9$, $12$, $15$, chính là $3n$. Do đó số hạng thứ $n$ là $2n^2+3n$.

b) Ta giải phương trình $2n^2+3n=152$, tức là $2n^2+3n-152=0$. Phân tích thành nhân tử, ta được
$$(2n+19)(n-8)=0,$$
nên $n=8$ hoặc $n=-9{,}5$. Vì $n$ là số nguyên dương nên $n=8$. Thử lại: $2\cdot64+24=152$.

Vậy $152$ là số hạng thứ $8$.

**Đáp số.** a) $2n^2+3n$; b) số hạng thứ $8$.
:::

:::exercise
a) Chứng tỏ rằng phương trình $x^3+x-3=0$ có một nghiệm nằm giữa $x=1$ và $x=2$.
b) Bắt đầu với $x_0=1$, dùng công thức lặp $x_{n+1}=\sqrt[3]{3-x_n}$ để tìm $x_1$, $x_2$ và $x_3$, mỗi kết quả làm tròn đến $4$ chữ số thập phân.
c) Nghiệm của phương trình là $1{,}21$ khi làm tròn đến $2$ chữ số thập phân. Chứng tỏ điều này đúng.

::hint
**Kiến thức:** sự đổi dấu cho biết có nghiệm; khi lặp, giữ nguyên giá trị đầy đủ trên máy tính.

**Gợi ý các bước:**
1. Thay $x=1$ và $x=2$ vào $x^3+x-3$.
2. Lặp bằng phím Ans; ở câu c) xét $x=1{,}205$ và $x=1{,}215$.

::solution
a) Khi $x=1$, $x^3+x-3=1+1-3=-1$. Khi $x=2$, $x^3+x-3=8+2-3=7$. Biểu thức đổi dấu, nên phương trình có một nghiệm nằm giữa $1$ và $2$.

b) Giữ nguyên giá trị đầy đủ trên máy tính, ta được
$$\begin{aligned}x_1&=\sqrt[3]{3-1}=\sqrt[3]{2}=1{,}2599\ldots\\x_2&=\sqrt[3]{3-1{,}2599\ldots}=1{,}2028\ldots\\x_3&=\sqrt[3]{3-1{,}2028\ldots}=1{,}2158\ldots\end{aligned}$$

Vậy $x_1=1{,}2599$, $x_2=1{,}2028$, $x_3=1{,}2158$.

c) Khi $x=1{,}205$, $x^3+x-3=-0{,}045\ldots<0$. Khi $x=1{,}215$, $x^3+x-3=0{,}0086\ldots>0$. Biểu thức đổi dấu, nên nghiệm nằm giữa $1{,}205$ và $1{,}215$.

Vậy nghiệm của phương trình là $1{,}21$ khi làm tròn đến $2$ chữ số thập phân.

**Đáp số.** a) $-1$ và $7$, đổi dấu; b) $1{,}2599$; $1{,}2028$; $1{,}2158$; c) đổi dấu giữa $1{,}205$ và $1{,}215$.
:::

:::exercise
Điểm $P(2; 6)$ nằm trên đường tròn $x^2+y^2=40$. Viết phương trình tiếp tuyến của đường tròn tại $P$ dưới dạng $ax+by=c$.

::hint
**Kiến thức:** tiếp tuyến vuông góc với bán kính $OP$.

**Gợi ý các bước:**
1. Hệ số góc của $OP$ là $3$, nên tiếp tuyến có hệ số góc $-\dfrac13$.
2. Dùng $y-6=-\dfrac13(x-2)$ rồi khử mẫu.

::solution
Trước hết, $P$ nằm trên đường tròn vì $2^2+6^2=4+36=40$.

Hệ số góc của bán kính $OP$ là $\dfrac{6-0}{2-0}=3$. Tiếp tuyến vuông góc với $OP$, nên hệ số góc của nó là $-\dfrac13$.

Tiếp tuyến đi qua $P(2; 6)$, nên có phương trình
$$y-6=-\frac13(x-2).$$

Nhân hai vế với $3$, ta được $3y-18=-x+2$, hay $x+3y=20$.

Kiểm tra: $2+3\cdot6=20$.

Vậy tiếp tuyến tại $P$ là $x+3y=20$.

**Đáp số.** $x+3y=20$.
:::

## Bài tập vận dụng

:::exercise
Nước chảy vào một bể chứa. Lưu lượng nước được đo sau mỗi $5$ phút:

| Thời gian (phút) | $0$ | $5$ | $10$ | $15$ | $20$ |
|---|---|---|---|---|---|
| Lưu lượng (lít/phút) | $0$ | $12$ | $18$ | $20$ | $14$ |

Dùng $4$ dải có cùng bề rộng để ước lượng lượng nước chảy vào bể trong $20$ phút đó.

::hint
**Kiến thức:** diện tích dưới đồ thị lưu lượng – thời gian là tổng lượng nước; mỗi dải là một hình thang.

**Gợi ý các bước:**
1. Mỗi dải rộng $5$ phút.
2. Cộng diện tích bốn hình thang $\dfrac12\cdot5\cdot(\text{trái}+\text{phải})$.

::solution
Diện tích dưới đồ thị lưu lượng theo thời gian cho biết lượng nước. Mỗi dải rộng $5$, nên tổng diện tích bốn hình thang là
$$\frac12\cdot5\cdot\big[(0+12)+(12+18)+(18+20)+(20+14)\big]=2{,}5\cdot114=285.$$

Vậy trong $20$ phút có khoảng $285$ lít nước chảy vào bể.

**Đáp số.** Khoảng $285$ lít.
:::

:::exercise
Minh đố cả lớp một trò chơi với con số: "Hãy nghĩ một số. Cộng thêm $3$ rồi bình phương kết quả. Trừ đi bình phương của số bạn nghĩ lúc đầu. Trừ tiếp $9$, rồi chia cho $6$. Bạn sẽ nhận lại đúng số ban đầu." Chứng minh rằng trò chơi luôn đúng.

::hint
**Kiến thức:** gọi số ban đầu là $n$ và viết từng bước bằng đại số.

**Gợi ý các bước:**
1. Viết $(n+3)^2-n^2-9$ rồi khai triển.
2. Chia cho $6$.

::solution
Gọi $n$ là số được nghĩ lúc đầu. Làm theo các bước, ta có
$$\begin{aligned}(n+3)^2-n^2-9&=n^2+6n+9-n^2-9\\&=6n.\end{aligned}$$

Chia cho $6$, ta được $\dfrac{6n}{6}=n$, chính là số ban đầu.

Vậy dù chọn số nào, trò chơi cũng luôn trả lại đúng số ban đầu.

**Đáp số.** $\dfrac{(n+3)^2-n^2-9}{6}=n$ với mọi số $n$.
:::

:::exercise
Hàm số $f(x)=1{,}8x+32$ đổi nhiệt độ $x$ độ C sang độ F.
a) Tính $f(25)$ và giải thích ý nghĩa.
b) Tìm $f^{-1}(x)$ và giải thích hàm ngược này làm gì.
c) Tìm nhiệt độ có cùng một giá trị trên cả hai thang đo.

::hint
**Kiến thức:** hàm ngược hoàn tác hàm ban đầu; "cùng một giá trị" nghĩa là $f(x)=x$.

**Gợi ý các bước:**
1. Thay $x=25$.
2. Biểu diễn $x$ theo $y$ từ $y=1{,}8x+32$; rồi giải $1{,}8x+32=x$.

::solution
a) $f(25)=1{,}8\cdot25+32=45+32=77$. Vậy $25$ °C là cùng một nhiệt độ với $77$ °F.

b) Đặt $y=1{,}8x+32$. Khi đó $1{,}8x=y-32$, nên $x=\dfrac{y-32}{1{,}8}$. Do đó
$$f^{-1}(x)=\frac{x-32}{1{,}8},$$
là hàm đổi nhiệt độ từ độ F sang độ C.

c) Ta giải phương trình $1{,}8x+32=x$. Khi đó $0{,}8x=-32$, nên $x=-40$.

Vậy $-40$ °C cũng chính là $-40$ °F.

**Đáp số.** a) $77$, tức $25$ °C $=77$ °F; b) $f^{-1}(x)=\dfrac{x-32}{1{,}8}$; c) $-40$ độ.
:::

:::exercise
a) Chứng tỏ rằng $x^2-6x+11=(x-3)^2+2$.
b) Từ đó, mô tả đầy đủ phép biến đổi duy nhất biến đồ thị $y=x^2$ thành đồ thị $y=x^2-6x+11$.

::hint
**Kiến thức:** nếu $f(x)=x^2$ thì $(x-3)^2+2=f(x-3)+2$.

**Gợi ý các bước:**
1. Khai triển $(x-3)^2+2$.
2. Gộp phép tịnh tiến theo phương ngang và phương thẳng đứng thành một vectơ.

::solution
a) Khai triển, ta có $(x-3)^2+2=x^2-6x+9+2=x^2-6x+11$, đúng như yêu cầu.

b) Đặt $f(x)=x^2$. Khi đó $y=x^2-6x+11=f(x-3)+2$.

Thay $x$ bởi $x-3$ dịch đồ thị sang phải $3$ đơn vị, còn cộng thêm $2$ dịch đồ thị lên trên $2$ đơn vị.

Vậy phép biến đổi là phép tịnh tiến theo vectơ $\begin{pmatrix}3\\2\end{pmatrix}$, biến đỉnh $(0; 0)$ thành $(3; 2)$.

**Đáp số.** a) chứng tỏ bằng khai triển; b) phép tịnh tiến theo vectơ $\begin{pmatrix}3\\2\end{pmatrix}$.
:::

:::exercise Thử thách
Tiếp tuyến của đường tròn $x^2+y^2=25$ tại điểm $P(3; 4)$ cắt trục hoành tại $A$ và cắt trục tung tại $B$. Tính diện tích chính xác của tam giác $OAB$, với $O$ là gốc toạ độ.

::hint
**Kiến thức:** tiếp tuyến vuông góc với $OP$; tam giác $OAB$ vuông tại $O$.

**Gợi ý các bước:**
1. Tìm tiếp tuyến: hệ số góc của $OP$ là $\dfrac43$, nên tiếp tuyến có hệ số góc $-\dfrac34$.
2. Tìm $A$ ($y=0$) và $B$ ($x=0$), rồi tính diện tích $=\dfrac12\cdot OA\cdot OB$.

::solution
Hệ số góc của $OP$ là $\dfrac43$, nên tiếp tuyến tại $P$ có hệ số góc $-\dfrac34$. Tiếp tuyến đi qua $P(3; 4)$, nên có phương trình
$$y-4=-\frac34(x-3).$$

Nhân hai vế với $4$, ta được $4y-16=-3x+9$, hay $3x+4y=25$.

Khi $y=0$ thì $x=\dfrac{25}{3}$, nên $A\left(\dfrac{25}{3}; 0\right)$. Khi $x=0$ thì $y=\dfrac{25}{4}$, nên $B\left(0; \dfrac{25}{4}\right)$.

Tam giác $OAB$ vuông tại $O$, nên diện tích của nó là
$$\frac12\cdot\frac{25}{3}\cdot\frac{25}{4}=\frac{625}{24}.$$

Vậy diện tích tam giác $OAB$ là $\dfrac{625}{24}$ đơn vị diện tích (khoảng $26{,}0$).

**Đáp số.** $\dfrac{625}{24}$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Cho $f(x)=2x+3$ và $g(x)=x^2$. Giá trị của $fg(3)$ là
A. $81$
B. $18$
C. $21$
D. $9$
::key C
Tính $g(3)=9$ trước, rồi $f(9)=21$. Phương án A là $gf(3)$, làm sai thứ tự; B là cộng $f(3)$ với $g(3)$.

::mc TH
Cho $f(x)=\dfrac{x-5}{4}$. Hàm ngược $f^{-1}(x)$ là
A. $4x+5$
B. $4x-5$
C. $\dfrac{x+5}{4}$
D. $\dfrac{4}{x-5}$
::key A
Từ $y=\dfrac{x-5}{4}$ ta có $4y=x-5$, nên $x=4y+5$. Phương án D là số nghịch đảo, không phải hàm ngược.

::mc TH
Đường cong $y=f(x)$ đi qua điểm $(3; 7)$. Điểm nào sau đây chắc chắn nằm trên đường cong $y=f(x-2)$?
A. $(1; 7)$
B. $(3; 5)$
C. $(3; 9)$
D. $(5; 7)$
::key D
$f(x-2)$ dịch đồ thị sang phải $2$ đơn vị. Phương án A dịch sai hướng; B và C dịch theo phương thẳng đứng.

::mc VD
Số hạng thứ $n$ của dãy $2$, $9$, $20$, $35$, … là
A. $7n-5$
B. $2n^2+n-1$
C. $n^2+4n-3$
D. $4n^2-5n+3$
::key B
Hiệu thứ hai bằng $4$, nên dãy bắt đầu bằng $2n^2$; phần còn lại $0$, $1$, $2$, $3$ là $n-1$. Các phương án A, C, D đúng với hai số hạng đầu nhưng sai ở số hạng thứ ba.

::tf NB NB TH VD
Cho đường tròn $x^2+y^2=20$ và điểm $P(2; 4)$. Xét tính đúng sai của các mệnh đề sau:
a) Bán kính của đường tròn bằng $20$.
b) Điểm $P$ nằm trên đường tròn.
c) Hệ số góc của bán kính $OP$ bằng $2$.
d) Tiếp tuyến của đường tròn tại $P$ có phương trình $x+2y=10$.
::key S Đ Đ Đ
a) Sai: bán kính là $\sqrt{20}=2\sqrt5$. b) Đúng: $4+16=20$. c) Đúng: $\dfrac42=2$. d) Đúng: tiếp tuyến có hệ số góc $-\dfrac12$, nên $y-4=-\dfrac12(x-2)$, tức $x+2y=10$.

::sa TH
Dùng công thức $x_{n+1}=\sqrt{2x_n+3}$ với $x_0=1$, tìm $x_2$ (làm tròn kết quả đến hàng phần mười).
::key 2,7
$x_1=\sqrt5=2{,}236\ldots$ và $x_2=\sqrt{2\cdot2{,}236\ldots+3}=2{,}733\ldots\approx2{,}7$.

::sa VD
Dùng $4$ dải có bề rộng $1$ để ước lượng diện tích dưới đường cong $y=x^2$ từ $x=0$ đến $x=4$.
::key 22
$\dfrac12\cdot1\cdot\big[(0+1)+(1+4)+(4+9)+(9+16)\big]=\dfrac12\cdot44=22$.
:::
