---
title: "Toán thuần túy: hàm bậc hai và hàm số"
description: "A-level Pure Mathematics: đưa về bình phương đúng, biệt thức, bất phương trình bậc hai, giao của đường thẳng và đường cong, hàm hợp và hàm ngược."
minutes: 45
---

:::goals
- Đưa tam thức bậc hai về dạng bình phương đúng, từ đó đọc ra đỉnh và tập giá trị.
- Dùng biệt thức để biết phương trình có bao nhiêu nghiệm thực.
- Giải bất phương trình bậc hai, xét xem một đường thẳng cắt, tiếp xúc hay không cắt một đường cong.
- Tìm hàm hợp, hàm ngược và nêu tập xác định của chúng.
:::

Ném một quả bóng lên rồi nhìn theo: nó bay lên, chậm dần rồi rơi xuống. Đường bay ấy là một parabol, và có hai câu hỏi tự nhiên bật ra: bóng lên cao nhất bao nhiêu, và nó ở trên một độ cao nào đó trong bao lâu? Hàm bậc hai trả lời được cả hai. Trong phần Pure Mathematics của A-level, hàm bậc hai có mặt ở khắp nơi: đứng riêng ở những câu đầu đề thi, và ẩn bên trong những câu dài hơn về đường cong, tiếp tuyến và hàm số. Khi bạn biết đưa một tam thức về đúng dạng trả lời được câu hỏi, nhiều bài khó chỉ còn là vài dòng biến đổi.

## Đưa về dạng bình phương đúng

:::theorem Dạng bình phương đúng
$$ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2+c-\frac{b^2}{4a}.$$
Nếu $a>0$, giá trị nhỏ nhất là $c-\dfrac{b^2}{4a}$, đạt tại $x=-\dfrac{b}{2a}$. Đỉnh của parabol là $\left(-\dfrac{b}{2a}, c-\dfrac{b^2}{4a}\right)$.
:::

Vì sao dạng này có ích? Một bình phương không bao giờ âm, nên $a(x-p)^2+q$ với $a>0$ nhỏ nhất đúng khi biểu thức trong ngoặc bằng $0$. Dạng này cho ta ngay đỉnh, tập giá trị và trục đối xứng.

:::example Đỉnh và tập giá trị
Cho $f(x)=2x^2-12x+23$, $x\in\mathbb{R}$.
a) Viết $f(x)$ dưới dạng $a(x+b)^2+c$. [3 marks]
b) Từ đó nêu toạ độ đỉnh và tập giá trị của $f$. [2 marks]

**Lời giải.** a) Đặt thừa số $2$ ra ngoài hai hạng tử đầu: $f(x)=2\left(x^2-6x\right)+23$.

Đưa biểu thức trong ngoặc về bình phương đúng: $x^2-6x=(x-3)^2-9$.

Suy ra $f(x)=2\left[(x-3)^2-9\right]+23=2(x-3)^2+5$.

b) Vì $2(x-3)^2\ge0$ nên giá trị nhỏ nhất của $f(x)$ là $5$, đạt tại $x=3$.

Vậy đỉnh là điểm cực tiểu $(3; 5)$ và tập giá trị là $f(x)\ge5$.
:::

:::graph Đồ thị $y=2x^2-12x+23$ và điểm cực tiểu
alt: Một parabol quay bề lõm lên trên, điểm thấp nhất là (3; 5), trục đối xứng x = 3 vẽ nét đứt
x: -1..7
y: -1..25
shape: free
plot: 2x^2 - 12x + 23
vline: 3 ; dashed
point: (3, 5) "(3; 5)" below-right
:::

## Biệt thức

Với phương trình $ax^2+bx+c=0$, số $b^2-4ac$ quyết định có bao nhiêu nghiệm thực:

| $b^2-4ac$ | nghiệm thực | đồ thị $y=ax^2+bx+c$ |
|---|---|---|
| $>0$ | hai nghiệm phân biệt | cắt trục hoành tại hai điểm |
| $=0$ | nghiệm kép | tiếp xúc với trục hoành |
| $<0$ | vô nghiệm | không cắt trục hoành |

Đề thi hay giấu một hằng số $k$ trong các hệ số. Khi đó biệt thức trở thành một phương trình hoặc bất phương trình ẩn $k$.

:::example Điều kiện của k
Tìm tập hợp các giá trị của $k$ để phương trình $x^2+kx+k+3=0$ có hai nghiệm thực phân biệt. [4 marks]

**Lời giải.** Ở đây $a=1$, $b=k$, $c=k+3$. Phương trình có hai nghiệm thực phân biệt khi $b^2-4ac>0$:
$$k^2-4(k+3)>0\iff k^2-4k-12>0\iff (k-6)(k+2)>0.$$

Các giá trị tới hạn là $k=-2$ và $k=6$. Vế trái là tam thức bậc hai ẩn $k$ có hệ số cao nhất dương, nên dương ở ngoài khoảng hai nghiệm.

Vậy $k<-2$ hoặc $k>6$.
:::

## Bất phương trình bậc hai, đường thẳng và đường cong

Để giải bất phương trình bậc hai, ta tìm các giá trị tới hạn rồi nghĩ đến đồ thị. Parabol quay bề lõm lên trên thì nằm dưới trục hoành ở giữa hai nghiệm và nằm trên trục hoành ở ngoài hai nghiệm. Một hình phác nhanh giúp bạn tránh lỗi hay gặp nhất: lấy nhầm phía.

Đường thẳng và đường cong gặp nhau tại những điểm mà hai phương trình bằng nhau. Thế phương trình đường thẳng vào đường cong, ta được một phương trình bậc hai, và biệt thức của nó cho biết đường thẳng cắt đường cong, là **tiếp tuyến** của đường cong, hay không cắt.

:::example Giải một bất phương trình
Giải bất phương trình $2x^2-5x-3<0$. [3 marks]

**Lời giải.** Phân tích thành nhân tử: $2x^2-5x-3=(2x+1)(x-3)$. Các giá trị tới hạn là $x=-\dfrac12$ và $x=3$.

Đồ thị $y=(2x+1)(x-3)$ là parabol quay bề lõm lên trên, nên nằm dưới trục hoành ở giữa hai nghiệm.

Vậy $-\dfrac12<x<3$.
:::

:::example Một tiếp tuyến
Đường thẳng $y=x+k$ là tiếp tuyến của đường cong $y=x^2-3x+5$. Tìm $k$ và toạ độ tiếp điểm. [5 marks]

**Lời giải.** Tại giao điểm ta có $x^2-3x+5=x+k$, tức là $x^2-4x+5-k=0$.

Đường thẳng là tiếp tuyến nên phương trình này có nghiệm kép: $(-4)^2-4\cdot1\cdot(5-k)=0$, suy ra $16-20+4k=0$, nên $k=1$.

Với $k=1$, phương trình là $x^2-4x+4=0$, tức là $(x-2)^2=0$, nên $x=2$ và $y=2+1=3$.

Vậy $k=1$ và tiếp điểm là $(2; 3)$.
:::

## Hàm hợp và hàm ngược

$fg(x)$ nghĩa là $f\big(g(x)\big)$: làm $g$ trước, rồi đến $f$. Thứ tự rất quan trọng, và thường $fg$ khác $gf$. Hàm ngược $f^{-1}$ "gỡ" lại việc $f$ đã làm. Nó chỉ tồn tại khi $f$ là đơn ánh, và tập xác định của $f^{-1}$ là tập giá trị của $f$. Đồ thị của $f^{-1}$ đối xứng với đồ thị của $f$ qua đường thẳng $y=x$.

Cách tìm $f^{-1}(x)$: viết $y=f(x)$, rút $x$ theo $y$, rồi đổi tên hai biến.

:::example Hàm hợp và hàm ngược
Cho các hàm số $f(x)=3x-1$, $x\in\mathbb{R}$, và $g(x)=\dfrac{2}{x+1}$, $x\ne-1$.
a) Tính $fg(1)$. [2 marks]
b) Tìm $f^{-1}(x)$. [2 marks]
c) Giải phương trình $gf(x)=\dfrac12$. [3 marks]

**Lời giải.** a) $g(1)=\dfrac{2}{1+1}=1$, nên $fg(1)=f(1)=3\cdot1-1=2$.

b) Đặt $y=3x-1$. Khi đó $x=\dfrac{y+1}{3}$, nên $f^{-1}(x)=\dfrac{x+1}{3}$.

c) $gf(x)=g(3x-1)=\dfrac{2}{3x-1+1}=\dfrac{2}{3x}$, với $x\ne0$. Giải $\dfrac{2}{3x}=\dfrac12$ ta được $3x=4$, nên $x=\dfrac43$.
:::

:::warning Những cái bẫy thường gặp
- **Quên thừa số $a$** khi đưa về bình phương đúng: $2x^2-12x+23$ không phải là $(x-3)^2+5$.
- **Lấy nhầm phía của bất phương trình.** Hãy phác parabol trước khi viết đáp số.
- **Chia cho một biểu thức chứa $k$** khi giải bất phương trình của biệt thức: hãy phân tích thành nhân tử, vì chia cho số âm thì phải đổi chiều.
- **Thứ tự trong hàm hợp.** $fg(x)$ nghĩa là làm $g$ trước.
- **Tập xác định của hàm ngược.** Đó là tập giá trị của hàm ban đầu, không mặc nhiên là "mọi số thực".
Lần đầu ai cũng vấp ít nhất một chỗ trong số này. Cứ quay lại với quả bóng lúc đầu: dạng bình phương đúng cho biết điểm cao nhất của nó, còn bất phương trình cho biết nó ở trên cao trong bao lâu.
:::

:::tip Kiểm tra bằng hình phác hoặc máy tính
Sau khi đưa về bình phương đúng, hãy nhẩm khai triển ngược lại: kết quả phải là tam thức ban đầu. Ở bài thi được dùng máy tính, vẽ đồ thị hàm số giúp xác nhận đỉnh và tập nghiệm của bất phương trình chỉ trong vài giây.
:::

:::terms
- đưa về bình phương đúng | completing the square
- đỉnh (điểm cực trị), trục đối xứng | turning point, line of symmetry
- biệt thức (delta) | discriminant
- nghiệm thực, nghiệm kép | real roots, repeated root
- bất phương trình bậc hai | quadratic inequality
- tiếp tuyến | tangent
- hàm hợp | composite function
- hàm ngược, đơn ánh | inverse function, one-one
- tập xác định, tập giá trị | domain, range
:::

Đưa về bình phương đúng cho bạn đỉnh, trục đối xứng và giá trị lớn nhất hay nhỏ nhất chỉ trong vài dòng. Với hàm hợp và hàm ngược, bạn để ý tập xác định để không bỏ sót điều kiện.

## Bài tập tương tự

:::exercise Giá trị nhỏ nhất từ dạng bình phương đúng
a) Viết $x^2+8x+10$ dưới dạng $(x+a)^2+b$. [2 marks]
b) Từ đó nêu giá trị nhỏ nhất của $x^2+8x+10$ và giá trị của $x$ tại đó. [2 marks]

::hint
**Kiến thức:** một nửa của $8$ là $4$, và $(x+4)^2=x^2+8x+16$.

**Các bước:**
1. Viết $x^2+8x=(x+4)^2-16$.
2. Cộng thêm $10$.

::solution
a) Ta có $x^2+8x=(x+4)^2-16$.

Suy ra $x^2+8x+10=(x+4)^2-16+10=(x+4)^2-6$.

b) Vì $(x+4)^2\ge0$ với mọi $x$ nên $(x+4)^2-6\ge-6$, dấu bằng xảy ra khi $x+4=0$, tức là $x=-4$.

Vậy giá trị nhỏ nhất là $-6$, đạt tại $x=-4$.

**Đáp số.** a) $(x+4)^2-6$; b) nhỏ nhất bằng $-6$ tại $x=-4$.
:::

:::exercise Nghiệm kép
Tìm các giá trị của $k$ để phương trình $2x^2+kx+8=0$ có nghiệm kép, và tìm nghiệm kép trong mỗi trường hợp. [5 marks]

::hint
**Kiến thức:** nghiệm kép nghĩa là $b^2-4ac=0$.

**Các bước:**
1. Giải $k^2-4\cdot2\cdot8=0$.
2. Thay từng giá trị của $k$ vào rồi phân tích thành nhân tử.

::solution
Ở đây $a=2$, $b=k$, $c=8$. Phương trình có nghiệm kép khi $b^2-4ac=0$:
$$k^2-4\cdot2\cdot8=0\iff k^2=64\iff k=8\ \text{hoặc}\ k=-8.$$

Nếu $k=8$: $2x^2+8x+8=2(x+2)^2=0$, nghiệm kép là $x=-2$.

Nếu $k=-8$: $2x^2-8x+8=2(x-2)^2=0$, nghiệm kép là $x=2$.

Vậy $k=8$ cho nghiệm kép $x=-2$, còn $k=-8$ cho nghiệm kép $x=2$.

**Đáp số.** $k=8$, nghiệm $-2$; $k=-8$, nghiệm $2$.
:::

:::exercise Một bất phương trình bậc hai
Giải bất phương trình $x^2-x-12\ge0$. [3 marks]

::hint
**Kiến thức:** $x^2-x-12=(x-4)(x+3)$.

**Các bước:**
1. Tìm các giá trị tới hạn.
2. Phác parabol và chọn phần nằm trên hoặc chạm trục hoành.

::solution
Phân tích thành nhân tử: $x^2-x-12=(x-4)(x+3)$. Các giá trị tới hạn là $x=-3$ và $x=4$.

Đồ thị $y=(x-4)(x+3)$ là parabol quay bề lõm lên trên, cắt trục hoành tại $x=-3$ và $x=4$. Nó nằm trên hoặc chạm trục hoành ở ngoài khoảng giữa hai nghiệm, kể cả tại hai nghiệm.

Vậy tập nghiệm là $x\le-3$ hoặc $x\ge4$.

**Đáp số.** $x\le-3$ hoặc $x\ge4$.
:::

:::exercise Đường thẳng tiếp xúc đường cong
Đường thẳng $y=2x+c$ là tiếp tuyến của đường cong $y=x^2+4x+7$. Tìm $c$ và toạ độ tiếp điểm. [5 marks]

::hint
**Kiến thức:** thế vào được $x^2+2x+7-c=0$; tiếp tuyến cho nghiệm kép.

::solution
Tại giao điểm ta có $x^2+4x+7=2x+c$, tức là
$$x^2+2x+7-c=0.$$

Đường thẳng là tiếp tuyến nên biệt thức bằng $0$:
$$2^2-4\cdot1\cdot(7-c)=0\iff4-28+4c=0\iff c=6.$$

Với $c=6$, phương trình trở thành $x^2+2x+1=0$, tức là $(x+1)^2=0$, nên $x=-1$.

Khi đó $y=2\cdot(-1)+6=4$. Kiểm tra trên đường cong: $(-1)^2+4\cdot(-1)+7=4$.

Vậy $c=6$ và tiếp điểm là $(-1; 4)$.

**Đáp số.** $c=6$; $(-1; 4)$.
:::

:::exercise fg và gf
Cho các hàm số xác định với mọi số thực $x$: $f(x)=2x+1$ và $g(x)=x^2$.
a) Tìm biểu thức của $fg(x)$ và $gf(x)$. [2 marks]
b) Giải phương trình $fg(x)=gf(x)$. [3 marks]
c) Tìm $f^{-1}(x)$. [2 marks]

::hint
**Kiến thức:** $fg(x)=f\big(x^2\big)$ và $gf(x)=(2x+1)^2$.

::solution
a) Ta có $fg(x)=f\big(x^2\big)=2x^2+1$ và $gf(x)=g(2x+1)=(2x+1)^2=4x^2+4x+1$.

b) Cho hai biểu thức bằng nhau:
$$2x^2+1=4x^2+4x+1\iff2x^2+4x=0\iff2x(x+2)=0.$$

Suy ra $x=0$ hoặc $x=-2$.

c) Đặt $y=2x+1$. Khi đó $x=\dfrac{y-1}{2}$, nên $f^{-1}(x)=\dfrac{x-1}{2}$, $x\in\mathbb{R}$.

Vậy $fg(x)=gf(x)$ khi $x=0$ hoặc $x=-2$, và $f^{-1}(x)=\dfrac{x-1}{2}$.

**Đáp số.** a) $2x^2+1$, $4x^2+4x+1$; b) $x=0$ hoặc $x=-2$; c) $\dfrac{x-1}{2}$.
:::

## Bài tập vận dụng

:::exercise Quả bóng trên không
Một quả bóng được ném lên. Độ cao của bóng (mét) sau $t$ giây được mô hình hoá bởi $h=2+12t-5t^2$.
a) Bằng cách đưa về bình phương đúng, tìm độ cao lớn nhất của bóng và thời điểm đạt được. [4 marks]
b) Tìm khoảng thời gian bóng ở độ cao hơn $6$ mét so với mặt đất. [4 marks]

::hint
**Kiến thức:** $h=-5\left(t^2-2{,}4t\right)+2$.

**Các bước:**
1. Đưa biểu thức trong ngoặc về bình phương đúng.
2. Ở câu b), giải $2+12t-5t^2>6$.

::solution
a) Ta có
$$h=-5\left(t^2-2{,}4t\right)+2=-5\left[(t-1{,}2)^2-1{,}44\right]+2=-5(t-1{,}2)^2+9{,}2.$$

Vì $-5(t-1{,}2)^2\le0$ nên giá trị lớn nhất của $h$ là $9{,}2$, đạt khi $t=1{,}2$.

b) Bóng cao hơn $6$ m khi $2+12t-5t^2>6$, tức là $5t^2-12t+4<0$.

Phân tích thành nhân tử: $5t^2-12t+4=(5t-2)(t-2)$, các giá trị tới hạn là $t=0{,}4$ và $t=2$. Tam thức có hệ số cao nhất dương nên âm ở giữa hai nghiệm, suy ra $0{,}4<t<2$.

Khoảng này dài $2-0{,}4=1{,}6$ giây.

Vậy độ cao lớn nhất là $9{,}2$ m sau $1{,}2$ giây, và bóng ở trên độ cao $6$ m trong $1{,}6$ giây.

**Đáp số.** a) $9{,}2$ m tại $t=1{,}2$ s; b) $1{,}6$ s.
:::

:::exercise Mảnh vườn đủ rộng
Một mảnh vườn hình chữ nhật có chu vi $26$ m và một cạnh dài $x$ m. Diện tích vườn phải ít nhất $40$ m². Tìm các giá trị có thể của $x$. [5 marks]

::hint
**Kiến thức:** cạnh còn lại dài $13-x$, nên diện tích là $x(13-x)$.

::solution
Gọi $x$ (m) là độ dài một cạnh, $0<x<13$. Chu vi là $26$ m nên cạnh kề với nó dài $13-x$ (m).

Điều kiện về diện tích là
$$x(13-x)\ge40\iff x^2-13x+40\le0\iff(x-5)(x-8)\le0.$$

Các giá trị tới hạn là $x=5$ và $x=8$; tam thức có hệ số cao nhất dương nên không dương ở giữa hai nghiệm: $5\le x\le8$. Các giá trị này thoả mãn $0<x<13$.

Vậy cạnh $x$ phải dài từ $5$ m đến $8$ m.

**Đáp số.** $5\le x\le8$.
:::

:::exercise Nơi hàm số gặp hàm ngược của nó
Cho hàm số $f(x)=(x-2)^2+1$ với $x\ge2$.
a) Nêu tập giá trị của $f$. [1 mark]
b) Tìm $f^{-1}(x)$ và nêu tập xác định của nó. [3 marks]
c) Giải phương trình $f(x)=f^{-1}(x)$. [4 marks]

::hint
**Kiến thức:** đồ thị của $f$ và $f^{-1}$ đối xứng qua $y=x$, nên ở đây chúng gặp nhau trên đường thẳng $y=x$.

**Các bước:**
1. Giải $(x-2)^2+1=x$.
2. Chỉ giữ nghiệm thoả mãn $x\ge2$.

::solution
a) Với $x\ge2$ ta có $(x-2)^2\ge0$, nên $f(x)\ge1$. Tập giá trị là $f(x)\ge1$.

b) Đặt $y=(x-2)^2+1$ với $x\ge2$. Khi đó $(x-2)^2=y-1$, và vì $x-2\ge0$ nên $x-2=\sqrt{y-1}$. Suy ra
$$f^{-1}(x)=2+\sqrt{x-1},$$
với tập xác định $x\ge1$ (là tập giá trị của $f$).

c) Hàm $f$ đồng biến trên tập xác định của nó, nên đồ thị của $f$ gặp đồ thị của $f^{-1}$ trên đường thẳng $y=x$. Giải $f(x)=x$:
$$(x-2)^2+1=x\iff x^2-5x+5=0\iff x=\frac{5\pm\sqrt5}{2}.$$

Ta thấy $\dfrac{5-\sqrt5}{2}\approx1{,}38<2$ nằm ngoài tập xác định, còn $\dfrac{5+\sqrt5}{2}\approx3{,}62\ge2$ thoả mãn.

Vậy phương trình có nghiệm duy nhất $x=\dfrac{5+\sqrt5}{2}$.

**Đáp số.** a) $f(x)\ge1$; b) $f^{-1}(x)=2+\sqrt{x-1}$, $x\ge1$; c) $x=\dfrac{5+\sqrt5}{2}$.
:::

:::exercise Giá bán tốt nhất
Một cửa hàng nhập mỗi chiếc ốp điện thoại với giá $6$ đô la. Nếu bán mỗi chiếc với giá $p$ đô la, cửa hàng dự kiến bán được $200-10p$ chiếc mỗi tuần.
a) Chứng minh rằng lợi nhuận mỗi tuần (đô la) là $P=-10p^2+260p-1200$. [2 marks]
b) Bằng cách đưa về bình phương đúng, tìm giá bán cho lợi nhuận lớn nhất và lợi nhuận lớn nhất đó. [4 marks]

::hint
**Kiến thức:** lợi nhuận $=$ (lãi mỗi chiếc) $\times$ (số chiếc bán được) $=(p-6)(200-10p)$.

::solution
a) Mỗi chiếc lãi $p-6$ đô la, và bán được $200-10p$ chiếc. Do đó
$$P=(p-6)(200-10p)=200p-10p^2-1200+60p=-10p^2+260p-1200.$$

b) Đưa về bình phương đúng:
$$P=-10\left(p^2-26p\right)-1200=-10\left[(p-13)^2-169\right]-1200=-10(p-13)^2+490.$$

Vì $-10(p-13)^2\le0$ nên giá trị lớn nhất của $P$ là $490$, đạt khi $p=13$. Với giá này cửa hàng bán được $200-130=70$ chiếc.

Vậy cửa hàng nên bán $13$ đô la mỗi chiếc, khi đó lợi nhuận lớn nhất mỗi tuần là $490$ đô la.

**Đáp số.** $13$ đô la; $490$ đô la.
:::

:::exercise Thử thách: đường thẳng không cắt đường cong
Tìm tập hợp các giá trị của $k$ để đường thẳng $y=kx-2$ không cắt đường cong $y=x^2+1$. [5 marks]

::hint
**Kiến thức:** thế vào được $x^2-kx+3=0$; "không cắt" nghĩa là vô nghiệm.

::solution
Tại giao điểm (nếu có) ta có $x^2+1=kx-2$, tức là
$$x^2-kx+3=0.$$

Đường thẳng không cắt đường cong khi phương trình này vô nghiệm, tức là biệt thức âm:
$$k^2-4\cdot1\cdot3<0\iff k^2<12\iff-2\sqrt3<k<2\sqrt3.$$

Vậy đường thẳng không cắt đường cong khi $-2\sqrt3<k<2\sqrt3$.

**Đáp số.** $-2\sqrt3<k<2\sqrt3$.
:::

:::quiz
::mc TH
Phương trình $3x^2-4x+2=0$ có bao nhiêu nghiệm thực?
A. $2$
B. $0$
C. $1$
D. vô số
::key B
$b^2-4ac=16-24=-8<0$, nên phương trình vô nghiệm.

::mc NB
Biểu thức nào bằng $x^2-6x+11$ với mọi $x$?
A. $(x-3)^2+2$
B. $(x+3)^2+2$
C. $(x-3)^2-2$
D. $(x-6)^2+11$
::key A
$(x-3)^2=x^2-6x+9$, và $9+2=11$.

::mc TH
Cho $f(x)=x+4$ và $g(x)=3x$. Tính $fg(2)$.
A. $18$
B. $9$
C. $10$
D. $24$
::key C
$g(2)=6$, rồi $f(6)=10$. Giá trị $18$ là $gf(2)$.

::mc TH
Tập nghiệm của bất phương trình $x^2<9$ là
A. $x<3$
B. $x>-3$
C. $x<-3$ hoặc $x>3$
D. $-3<x<3$
::key D
$x^2-9=(x-3)(x+3)<0$ ở giữa hai nghiệm.

::tf TH TH VD VD
Cho $f(x)=x^2-4x+7$. Xét tính đúng sai của các mệnh đề sau:
a) Giá trị nhỏ nhất của $f(x)$ là $3$.
b) Phương trình $f(x)=0$ có hai nghiệm thực phân biệt.
c) Đường thẳng $y=3$ là tiếp tuyến của đường cong $y=f(x)$.
d) Tập giá trị của $f$ là $f(x)\ge2$.
::key T F T F
$f(x)=(x-2)^2+3$. a) Đúng. b) Sai: $16-28<0$. c) Đúng: đường thẳng tiếp xúc tại điểm cực tiểu $(2; 3)$. d) Sai: tập giá trị là $f(x)\ge3$.

::sa VD
Tìm giá trị dương của $k$ để phương trình $x^2+kx+16=0$ có nghiệm kép.
::key 8
$k^2-64=0$ và $k>0$, nên $k=8$.

::sa TH
Cho $f(x)=5x-3$. Tính $f^{-1}(7)$.
::key 2
$f^{-1}(x)=\dfrac{x+3}{5}$, nên $f^{-1}(7)=2$.
:::
