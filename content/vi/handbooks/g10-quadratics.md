---
title: Hàm số bậc hai và tam thức bậc hai
slug: ham-so-bac-hai-lop-10
grade: 10
chapter: functions-quadratics
description: Tóm tắt lí thuyết hàm số, hàm số bậc hai, dấu tam thức bậc hai và phương trình chứa căn, kèm tám dạng toán có lời giải mẫu và bài luyện tập.
minutes: 150
---

:::goals
- Tìm tập xác định của hàm số, tính giá trị của hàm số cho bởi một hoặc nhiều công thức, chứng minh hàm số đồng biến, nghịch biến trên một khoảng.
- Tìm đỉnh, trục đối xứng, lập bảng biến thiên của hàm số bậc hai và tìm giá trị lớn nhất, nhỏ nhất.
- Lập công thức của hàm số bậc hai từ các dữ kiện cho trước.
- Xét dấu tam thức bậc hai, giải bất phương trình bậc hai và tìm tham số $m$ để tam thức luôn dương hoặc luôn âm.
- Giải hai dạng phương trình chứa căn quy về phương trình bậc hai và loại nghiệm ngoại lai.
- Giải bài toán thực tế về cổng hình parabol, độ cao của vật ném và lợi nhuận lớn nhất.
:::

Một cửa hàng giảm giá thì bán được nhiều hàng hơn, nhưng mỗi món lại lãi ít đi. Giảm bao nhiêu thì tổng tiền lãi nhiều nhất? Quả bóng đá lên cao rồi rơi xuống: lúc nào nó cao hơn mái nhà? Một chiếc xe tải có lọt qua cái cổng cong hay không? Nghe thì khác nhau, nhưng khi viết thành công thức, cả ba câu hỏi đều dẫn đến một biểu thức dạng $ax^2+bx+c$. Hiểu được hàm số bậc hai và dấu của tam thức bậc hai, bạn trả lời được những câu hỏi ấy bằng tính toán chắc chắn, không phải đoán.

Cẩm nang này gom cả chương vào một chỗ. Bạn đọc phần Kiến thức cần nhớ trước, chú ý những dòng giải thích "vì sao", vì hiểu lí do thì nhớ lâu hơn học thuộc. Sau đó đi qua từng dạng toán: đọc phương pháp, rồi theo dõi ví dụ mẫu thật chậm, nhất là cách trình bày. Cuối cùng là phần luyện tập: hãy tự làm ra giấy trước, chỉ mở gợi ý khi đã thật sự bí, và chỉ mở lời giải khi đã có đáp số của riêng mình.

## Kiến thức cần nhớ

### 1. Hàm số và đồ thị

:::definition Hàm số
Cho tập hợp khác rỗng $D\subset\mathbb{R}$. Nếu với mỗi giá trị $x\in D$ có **một và chỉ một** giá trị tương ứng $y\in\mathbb{R}$ thì ta có một **hàm số** $y=f(x)$.
- $x$ là biến số, $D$ là **tập xác định** của hàm số.
- **Tập giá trị** là $T=\{f(x)\mid x\in D\}$.
- **Đồ thị** của hàm số là tập hợp các điểm $M(x; f(x))$ trong mặt phẳng toạ độ, với $x\in D$.
:::

Khi hàm số cho bằng công thức mà không nói gì thêm, tập xác định là tập các giá trị $x$ làm cho công thức có nghĩa:

| Biểu thức | Điều kiện để có nghĩa |
|---|---|
| $\dfrac{A}{B}$ | $B\neq 0$ |
| $\sqrt{A}$ | $A\ge 0$ |
| $\dfrac{A}{\sqrt{B}}$ | $B>0$ |

:::definition Hàm số đồng biến, nghịch biến
Cho hàm số $y=f(x)$ xác định trên khoảng $K$.
- Hàm số **đồng biến** trên $K$ nếu với mọi $x_1, x_2\in K$, $x_1<x_2$ thì $f(x_1)<f(x_2)$.
- Hàm số **nghịch biến** trên $K$ nếu với mọi $x_1, x_2\in K$, $x_1<x_2$ thì $f(x_1)>f(x_2)$.
:::

Đồng biến nghĩa là $x$ tăng thì $y$ tăng: đồ thị đi lên từ trái sang phải. Để chứng minh, ta thường xét thương
$$T=\frac{f(x_2)-f(x_1)}{x_2-x_1}\qquad(x_1, x_2\in K,\ x_1\neq x_2).$$
Nếu $T>0$ với mọi $x_1\neq x_2$ thì tử và mẫu luôn cùng dấu, tức là $x$ lớn hơn thì $f(x)$ lớn hơn: hàm số đồng biến. Nếu $T<0$ thì hàm số nghịch biến.

### 2. Hàm số bậc hai

:::definition Hàm số bậc hai
**Hàm số bậc hai** là hàm số cho bởi công thức $y=ax^2+bx+c$ với $a\neq 0$. Tập xác định là $\mathbb{R}$, đồ thị là một **parabol**. Đặt $\Delta=b^2-4ac$.
- **Đỉnh** $I\left(-\dfrac{b}{2a}; -\dfrac{\Delta}{4a}\right)$.
- **Trục đối xứng** là đường thẳng $x=-\dfrac{b}{2a}$.
- $a>0$: bề lõm hướng lên, đỉnh là điểm thấp nhất. $a<0$: bề lõm hướng xuống, đỉnh là điểm cao nhất.
:::

Vì sao đỉnh nằm ở đó? Hoàn thành bình phương, ta được
$$ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a}.$$
Bình phương luôn không âm và chỉ bằng $0$ khi $x=-\dfrac{b}{2a}$. Vì thế khi $a>0$, $y$ nhỏ nhất tại đó; khi $a<0$, $y$ lớn nhất tại đó. Trong thực hành, bạn tính $x_I=-\dfrac{b}{2a}$ rồi thay vào hàm số để được $y_I$, thường nhanh hơn nhớ công thức $-\dfrac{\Delta}{4a}$.

Bảng biến thiên khi $a>0$:

| $x$ | $-\infty$ | | $-\dfrac{b}{2a}$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $+\infty$ | nghịch biến | $-\dfrac{\Delta}{4a}$ | đồng biến | $+\infty$ |

Bảng biến thiên khi $a<0$:

| $x$ | $-\infty$ | | $-\dfrac{b}{2a}$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $-\infty$ | đồng biến | $-\dfrac{\Delta}{4a}$ | nghịch biến | $-\infty$ |

Từ đó: khi $a>0$, hàm số có giá trị nhỏ nhất $-\dfrac{\Delta}{4a}$ tại $x=-\dfrac{b}{2a}$ và không có giá trị lớn nhất trên $\mathbb{R}$; khi $a<0$ thì ngược lại.

Trên một đoạn $[\alpha; \beta]$, giá trị lớn nhất và nhỏ nhất chỉ có thể đạt tại hai đầu mút $\alpha$, $\beta$ hoặc tại $x_I$ (nếu $x_I\in[\alpha; \beta]$). Ta tính các giá trị đó rồi so sánh.

Muốn vẽ parabol, ta xác định đỉnh, trục đối xứng, giao điểm với trục tung $(0; c)$, giao điểm với trục hoành (nếu có), lấy thêm vài điểm đối xứng nhau qua trục rồi nối thành đường cong trơn.

### 3. Dấu của tam thức bậc hai

:::definition Tam thức bậc hai
**Tam thức bậc hai** (đối với $x$) là biểu thức $f(x)=ax^2+bx+c$ với $a\neq 0$. Biệt thức $\Delta=b^2-4ac$. Khi $b=2b'$, có thể dùng $\Delta'=b'^2-ac$ (cùng dấu với $\Delta$).
:::

:::theorem Định lí về dấu của tam thức bậc hai
Cho $f(x)=ax^2+bx+c$ $(a\neq 0)$.
- Nếu $\Delta<0$ thì $f(x)$ cùng dấu với $a$ với mọi $x\in\mathbb{R}$.
- Nếu $\Delta=0$ thì $f(x)$ cùng dấu với $a$ với mọi $x\neq-\dfrac{b}{2a}$, và $f\left(-\dfrac{b}{2a}\right)=0$.
- Nếu $\Delta>0$, $f(x)$ có hai nghiệm $x_1<x_2$: $f(x)$ cùng dấu với $a$ khi $x<x_1$ hoặc $x>x_2$; trái dấu với $a$ khi $x_1<x<x_2$.
:::

Bảng xét dấu trường hợp $\Delta>0$ (dễ nhớ: "trong trái, ngoài cùng"):

| $x$ | $(-\infty; x_1)$ | $x_1$ | $(x_1; x_2)$ | $x_2$ | $(x_2; +\infty)$ |
|---|---|---|---|---|---|
| $f(x)$ | cùng dấu $a$ | $0$ | trái dấu $a$ | $0$ | cùng dấu $a$ |

Lí do: khi $\Delta>0$ ta viết được $f(x)=a(x-x_1)(x-x_2)$. Ở ngoài hai nghiệm, hai thừa số $x-x_1$, $x-x_2$ cùng dấu nên tích dương; ở giữa hai nghiệm, chúng trái dấu nên tích âm.

**Bất phương trình bậc hai** một ẩn có dạng $ax^2+bx+c<0$ (hoặc $>0$, $\le 0$, $\ge 0$) với $a\neq 0$. Giải nó nghĩa là tìm những $x$ làm tam thức có dấu cần tìm.

Hệ quả hay dùng nhất của định lí là điều kiện để tam thức không đổi dấu trên $\mathbb{R}$:

| Yêu cầu | Điều kiện (khi $a\neq 0$) |
|---|---|
| $f(x)>0$ với mọi $x$ | $a>0$ và $\Delta<0$ |
| $f(x)\ge 0$ với mọi $x$ | $a>0$ và $\Delta\le 0$ |
| $f(x)<0$ với mọi $x$ | $a<0$ và $\Delta<0$ |
| $f(x)\le 0$ với mọi $x$ | $a<0$ và $\Delta\le 0$ |

Nếu hệ số $a$ có chứa tham số, bạn phải xét riêng trường hợp $a=0$, vì khi đó biểu thức không còn là tam thức bậc hai.

### 4. Phương trình quy về phương trình bậc hai

:::theorem Hai dạng phương trình chứa căn
$$\sqrt{ax^2+bx+c}=\sqrt{dx^2+ex+f}\iff\begin{cases}dx^2+ex+f\ge 0\\ ax^2+bx+c=dx^2+ex+f\end{cases}$$
$$\sqrt{ax^2+bx+c}=dx+e\iff\begin{cases}dx+e\ge 0\\ ax^2+bx+c=(dx+e)^2\end{cases}$$
Cách làm: bình phương hai vế, giải phương trình bậc hai (hoặc bậc nhất) nhận được, rồi **thử lại** từng giá trị vào phương trình đã cho hoặc vào điều kiện.
:::

Vì sao phải thử lại? Từ $A=B$ suy ra $A^2=B^2$, nhưng từ $A^2=B^2$ chỉ suy ra $A=B$ hoặc $A=-B$. Bình phương có thể sinh thêm **nghiệm ngoại lai**. Ở dạng thứ nhất, chỉ cần một biểu thức dưới căn không âm, vì hai biểu thức bằng nhau. Ở dạng thứ hai, không cần viết $ax^2+bx+c\ge 0$, vì nó đã bằng một bình phương.

## Các dạng toán thường gặp

### Dạng 1. Tìm tập xác định, tính giá trị của hàm số

**Phương pháp.**
1. Liệt kê mọi điều kiện: mẫu khác $0$, biểu thức dưới căn không âm, căn ở mẫu thì dương.
2. Giải các điều kiện và lấy giao của chúng.
3. Với hàm số cho bởi nhiều công thức, xem $x$ thuộc khoảng nào rồi mới chọn công thức để tính.

:::example Tìm tập xác định
Tìm tập xác định của mỗi hàm số sau:

a) $y=\dfrac{x+2}{x^2+x-6}$;

b) $y=\sqrt{4-x}+\dfrac{1}{\sqrt{x+2}}$.

**Lời giải.**
a) Hàm số xác định khi $x^2+x-6\neq 0$.

Ta có $x^2+x-6=0\iff x=2$ hoặc $x=-3$.

Vậy tập xác định là $D=\mathbb{R}\setminus\{-3; 2\}$.

b) Hàm số xác định khi
$$\begin{cases}4-x\ge 0\\ x+2>0\end{cases}\iff\begin{cases}x\le 4\\ x>-2.\end{cases}$$
Vậy tập xác định là $D=(-2; 4]$.
:::

:::example Hàm số cho bởi hai công thức
Cho hàm số $f(x)=\begin{cases}x^2-1 & \text{nếu } x\le 2\\ 5-x & \text{nếu } x>2.\end{cases}$

a) Tính $f(-1)$, $f(2)$, $f(3)$.

b) Tìm $x$ để $f(x)=3$.

**Lời giải.**
a) Vì $-1\le 2$ và $2\le 2$ nên $f(-1)=(-1)^2-1=0$ và $f(2)=2^2-1=3$. Vì $3>2$ nên $f(3)=5-3=2$.

b) Xét $x\le 2$: $x^2-1=3\iff x^2=4\iff x=2$ hoặc $x=-2$; cả hai giá trị đều thoả mãn $x\le 2$.

Xét $x>2$: $5-x=3\iff x=2$, không thoả mãn $x>2$ nên loại.

Vậy $f(-1)=0$, $f(2)=3$, $f(3)=2$, và $f(x)=3$ khi $x=-2$ hoặc $x=2$.
:::

:::warning Quên đối chiếu điều kiện của từng công thức
Khi giải $f(x)=k$ với hàm số nhiều công thức, nghiệm tìm được từ công thức nào phải thuộc đúng khoảng của công thức đó. Ở ví dụ trên, giá trị $x=2$ tìm từ công thức $5-x$ bị loại, dù nó vẫn là nghiệm nhờ công thức kia.
:::

### Dạng 2. Xét tính đồng biến, nghịch biến của hàm số

**Phương pháp.**
1. Lấy $x_1, x_2$ tuỳ ý thuộc khoảng $K$, $x_1\neq x_2$.
2. Rút gọn thương $T=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.
3. Dùng điều kiện $x_1, x_2\in K$ để xét dấu $T$: $T>0$ thì đồng biến, $T<0$ thì nghịch biến.

:::example Chứng minh bằng định nghĩa
Chứng minh rằng:

a) Hàm số $y=-3x+5$ nghịch biến trên $\mathbb{R}$;

b) Hàm số $y=x^2+4x-1$ đồng biến trên khoảng $(-2; +\infty)$.

**Lời giải.**
a) Với $x_1\neq x_2$, ta có
$$T=\frac{(-3x_2+5)-(-3x_1+5)}{x_2-x_1}=\frac{-3(x_2-x_1)}{x_2-x_1}=-3<0.$$
Vậy hàm số nghịch biến trên $\mathbb{R}$.

b) Đặt $f(x)=x^2+4x-1$. Với $x_1, x_2\in(-2; +\infty)$, $x_1\neq x_2$, ta có
$$T=\frac{(x_2^2-x_1^2)+4(x_2-x_1)}{x_2-x_1}=x_2+x_1+4.$$
Vì $x_1>-2$ và $x_2>-2$ nên $x_1+x_2+4>0$, tức là $T>0$.

Vậy hàm số đồng biến trên khoảng $(-2; +\infty)$.
:::

### Dạng 3. Đỉnh, bảng biến thiên, giá trị lớn nhất và nhỏ nhất

**Phương pháp.**
1. Xác định $a$, $b$, $c$; tính $x_I=-\dfrac{b}{2a}$ rồi $y_I=f(x_I)$.
2. Dựa vào dấu của $a$ để lập bảng biến thiên.
3. Trên đoạn $[\alpha; \beta]$: tính $f(\alpha)$, $f(\beta)$ và $f(x_I)$ nếu $x_I\in[\alpha; \beta]$, rồi so sánh.

:::example Bảng biến thiên của một hàm số bậc hai
Cho hàm số $y=2x^2-12x+13$. Tìm toạ độ đỉnh, trục đối xứng, lập bảng biến thiên và tìm giá trị nhỏ nhất của hàm số.

**Lời giải.** Ta có $a=2$, $b=-12$, $c=13$.

Hoành độ đỉnh $x_I=-\dfrac{-12}{2\cdot 2}=3$, tung độ đỉnh $y_I=2\cdot 3^2-12\cdot 3+13=-5$. Đỉnh $I(3; -5)$, trục đối xứng là đường thẳng $x=3$.

Vì $a=2>0$ nên ta có bảng biến thiên:

| $x$ | $-\infty$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $+\infty$ | nghịch biến | $-5$ | đồng biến | $+\infty$ |

Vậy hàm số nghịch biến trên $(-\infty; 3)$, đồng biến trên $(3; +\infty)$ và có giá trị nhỏ nhất bằng $-5$ khi $x=3$.
:::

:::example Giá trị lớn nhất, nhỏ nhất trên một đoạn
Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y=-x^2+6x-4$ trên đoạn $[1; 4]$.

**Lời giải.** Ta có $a=-1<0$, $x_I=-\dfrac{6}{2\cdot(-1)}=3\in[1; 4]$. Hàm số đồng biến trên $(1; 3)$ và nghịch biến trên $(3; 4)$.

Tính giá trị tại đỉnh và hai đầu mút:
$$y(1)=1,\qquad y(3)=5,\qquad y(4)=4.$$

So sánh ba giá trị, ta thấy lớn nhất là $5$, nhỏ nhất là $1$.

Vậy trên đoạn $[1; 4]$, hàm số có giá trị lớn nhất bằng $5$ khi $x=3$ và giá trị nhỏ nhất bằng $1$ khi $x=1$.
:::

:::warning Nhầm giá trị tại đỉnh là giá trị nhỏ nhất trên đoạn
Khi $a<0$, đỉnh là điểm cao nhất, nên giá trị nhỏ nhất trên đoạn nằm ở một đầu mút. Còn khi $x_I$ nằm ngoài đoạn thì hàm số đơn điệu trên cả đoạn, và cả hai giá trị cần tìm đều ở hai đầu mút.
:::

### Dạng 4. Lập hàm số bậc hai từ dữ kiện

**Phương pháp.**
1. Dịch mỗi dữ kiện thành một phương trình ẩn $a$, $b$, $c$: đồ thị đi qua $M(x_0; y_0)$ cho $ax_0^2+bx_0+c=y_0$; trục đối xứng $x=x_0$ cho $-\dfrac{b}{2a}=x_0$; đỉnh $I(x_0; y_0)$ cho cả hai điều trên.
2. Giải hệ, nhớ kiểm tra $a\neq 0$.

:::example Tìm parabol
Tìm parabol $y=ax^2+bx+c$ trong mỗi trường hợp sau:

a) Parabol cắt trục tung tại điểm có tung độ $-5$ và có đỉnh $I(2; 3)$;

b) Parabol đi qua ba điểm $A(1; 2)$, $B(-1; 8)$, $C(2; 5)$.

**Lời giải.**
a) Parabol cắt trục tung tại $(0; -5)$ nên $c=-5$. Đỉnh có hoành độ $2$ nên $-\dfrac{b}{2a}=2$, suy ra $b=-4a$. Đỉnh $I(2; 3)$ thuộc parabol nên $4a+2b-5=3$. Thay $b=-4a$, ta được $4a-8a=8$, suy ra $a=-2$ và $b=8$.

Vậy parabol cần tìm là $y=-2x^2+8x-5$.

b) Thay toạ độ ba điểm vào công thức, ta có hệ
$$\begin{cases}a+b+c=2\\ a-b+c=8\\ 4a+2b+c=5.\end{cases}$$
Trừ phương trình thứ hai cho phương trình thứ nhất: $-2b=6$, suy ra $b=-3$. Khi đó $a+c=5$ và $4a+c=11$, suy ra $a=2$, $c=3$.

Vậy parabol cần tìm là $y=2x^2-3x+3$.
:::

### Dạng 5. Xét dấu tam thức bậc hai, giải bất phương trình bậc hai

**Phương pháp.**
1. Chuyển bất phương trình về dạng $f(x)>0$ (hoặc $<0$, $\ge 0$, $\le 0$).
2. Tính $\Delta$ (hoặc $\Delta'$), tìm nghiệm của $f(x)$ nếu có.
3. Áp dụng định lí về dấu, lập bảng xét dấu, chọn các khoảng có dấu cần tìm.
4. Dấu $\le$, $\ge$ thì lấy cả nghiệm của tam thức.

:::example Xét dấu tam thức
Xét dấu tam thức $f(x)=-3x^2+5x+2$.

**Lời giải.** Ta có $a=-3<0$ và $\Delta=5^2-4\cdot(-3)\cdot 2=49>0$. Tam thức có hai nghiệm
$$x_1=\frac{-5+7}{-6}=-\frac13,\qquad x_2=\frac{-5-7}{-6}=2.$$

Bảng xét dấu:

| $x$ | $\left(-\infty; -\frac13\right)$ | $-\frac13$ | $\left(-\frac13; 2\right)$ | $2$ | $(2; +\infty)$ |
|---|---|---|---|---|---|
| $f(x)$ | $-$ | $0$ | $+$ | $0$ | $-$ |

Vậy $f(x)>0$ khi $-\dfrac13<x<2$; $f(x)<0$ khi $x<-\dfrac13$ hoặc $x>2$; $f(x)=0$ khi $x=-\dfrac13$ hoặc $x=2$.
:::

:::example Giải bất phương trình bậc hai
Giải các bất phương trình sau:

a) $2x^2+x-6\ge 0$;

b) $x^2+2x+5<0$;

c) $9x^2-6x+1>0$.

**Lời giải.**
a) Tam thức $2x^2+x-6$ có $a=2>0$, $\Delta=1+48=49$, hai nghiệm $x=-2$ và $x=\dfrac32$. Tam thức không âm khi $x$ nằm ngoài khoảng hai nghiệm hoặc bằng nghiệm.

Vậy $S=(-\infty; -2]\cup\left[\dfrac32; +\infty\right)$.

b) Tam thức $x^2+2x+5$ có $\Delta'=1-5=-4<0$ và $a=1>0$, nên $x^2+2x+5>0$ với mọi $x$.

Vậy bất phương trình vô nghiệm, $S=\varnothing$.

c) Ta có $9x^2-6x+1=(3x-1)^2\ge 0$ với mọi $x$, và bằng $0$ chỉ khi $x=\dfrac13$.

Vậy $S=\mathbb{R}\setminus\left\{\dfrac13\right\}$.
:::

:::warning Học thuộc "trong trái, ngoài cùng" mà quên nhìn dấu của $a$
"Trái dấu với $a$" chỉ nghĩa là âm khi $a>0$. Khi $a<0$ như ở ví dụ xét dấu, phần giữa hai nghiệm lại mang dấu dương. Trước khi chọn khoảng, bạn luôn viết rõ $a$ dương hay âm.
:::

### Dạng 6. Tìm $m$ để tam thức luôn dương hoặc luôn âm

**Phương pháp.**
1. Nếu hệ số của $x^2$ chứa $m$, xét riêng giá trị $m$ làm hệ số đó bằng $0$ và kiểm tra trực tiếp.
2. Khi $a\neq 0$, dùng bảng điều kiện: luôn dương thì $a>0$, $\Delta<0$; luôn âm thì $a<0$, $\Delta<0$ (thêm dấu bằng cho $\Delta$ nếu yêu cầu là $\ge$, $\le$).
3. Giải hệ điều kiện theo $m$ và gộp các trường hợp.

:::example Hệ số $a$ không chứa tham số
Tìm $m$ để $x^2-2(m+1)x+m+7>0$ với mọi $x\in\mathbb{R}$.

**Lời giải.** Tam thức có $a=1>0$ và $\Delta'=(m+1)^2-(m+7)=m^2+m-6$.

Vì $a>0$ nên tam thức dương với mọi $x$ khi và chỉ khi $\Delta'<0$, tức là $m^2+m-6<0$.

Tam thức $m^2+m-6$ (ẩn $m$) có hai nghiệm $m=-3$, $m=2$ và hệ số của $m^2$ dương, nên $m^2+m-6<0\iff -3<m<2$.

Vậy $-3<m<2$.
:::

:::example Hệ số $a$ chứa tham số
Tìm $m$ để $mx^2-4x+m<0$ với mọi $x\in\mathbb{R}$.

**Lời giải.** Xét $m=0$: bất phương trình thành $-4x<0$, chỉ đúng khi $x>0$, không đúng với mọi $x$. Loại $m=0$.

Xét $m\neq 0$: vế trái là tam thức bậc hai với $a=m$, $\Delta'=4-m^2$. Tam thức âm với mọi $x$ khi và chỉ khi
$$\begin{cases}m<0\\ 4-m^2<0\end{cases}\iff\begin{cases}m<0\\ m<-2\ \text{hoặc}\ m>2\end{cases}\iff m<-2.$$

Vậy $m<-2$.
:::

:::warning Quên trường hợp $a=0$
Với $mx^2-4x+m$, nếu chỉ viết "$a<0$ và $\Delta'<0$" thì bạn đã ngầm cho $m\neq 0$. Ở bài này $m=0$ bị loại nên đáp số không đổi, nhưng có những bài $m$ làm $a=0$ lại thoả mãn, quên xét là mất nghiệm.
:::

### Dạng 7. Phương trình chứa căn quy về phương trình bậc hai

**Phương pháp.**
1. Bình phương hai vế để mất căn, đưa về phương trình bậc hai (hoặc bậc nhất).
2. Giải phương trình đó.
3. Thử lại: với dạng $\sqrt{f(x)}=\sqrt{g(x)}$, kiểm tra $g(x)\ge 0$ (hoặc $f(x)\ge 0$); với dạng $\sqrt{f(x)}=dx+e$, kiểm tra $dx+e\ge 0$.
4. Kết luận các giá trị thoả mãn.

:::example Dạng $\sqrt{f(x)}=\sqrt{g(x)}$
Giải phương trình $\sqrt{2x^2-5x+1}=\sqrt{x^2-x-2}$.

**Lời giải.** Bình phương hai vế, ta được
$$2x^2-5x+1=x^2-x-2\iff x^2-4x+3=0\iff x=1\ \text{hoặc}\ x=3.$$

Thử lại: với $x=1$, $x^2-x-2=-2<0$, căn không có nghĩa nên loại. Với $x=3$, $x^2-x-2=4\ge 0$, hai vế đều bằng $\sqrt4=2$ nên nhận.

Vậy phương trình có nghiệm $x=3$.
:::

:::example Dạng $\sqrt{f(x)}=dx+e$
Giải phương trình $\sqrt{2x^2-6x+1}=x-2$.

**Lời giải.** Bình phương hai vế, ta được
$$2x^2-6x+1=(x-2)^2\iff x^2-2x-3=0\iff x=-1\ \text{hoặc}\ x=3.$$

Thử lại điều kiện $x-2\ge 0$: với $x=-1$, vế phải bằng $-3<0$ nên loại; với $x=3$, vế trái $\sqrt{18-18+1}=1$, vế phải $3-2=1$ nên nhận.

Vậy phương trình có nghiệm $x=3$.
:::

:::warning Hai biểu thức dưới căn bằng nhau nhưng cùng âm
Ở ví dụ đầu, với $x=1$ cả hai biểu thức dưới căn đều bằng $-2$. Chúng "bằng nhau" nên giá trị này lọt qua phép bình phương, nhưng căn bậc hai của số âm không có nghĩa. Vì vậy bước thử lại không bao giờ được bỏ.
:::

### Dạng 8. Bài toán thực tế

**Phương pháp.**
1. Chọn ẩn (hoặc hệ trục toạ độ), ghi rõ đơn vị và điều kiện của ẩn.
2. Lập hàm số bậc hai mô tả đại lượng cần xét.
3. Dùng đỉnh để tìm giá trị lớn nhất, nhỏ nhất; dùng dấu tam thức để trả lời câu hỏi "khi nào lớn hơn, nhỏ hơn".
4. Đối chiếu điều kiện và trả lời bằng lời, có đơn vị.

:::example Xe tải qua cổng parabol
Một cổng có dạng parabol, khoảng cách giữa hai chân cổng là $8$ m và chiều cao của cổng (từ đỉnh xuống mặt đất) là $6$ m. Một xe tải rộng $4$ m, cao $4$ m đi vào chính giữa cổng. Hỏi xe có đi qua cổng được không?

**Lời giải.** Chọn hệ trục toạ độ có gốc $O$ là trung điểm đoạn nối hai chân cổng, trục hoành nằm trên mặt đất, trục tung đi qua đỉnh cổng (đơn vị: mét). Khi đó hai chân cổng là $(-4; 0)$, $(4; 0)$ và đỉnh là $(0; 6)$.

Parabol nhận trục tung làm trục đối xứng và đi qua $(\pm4; 0)$ nên có dạng $y=a(x^2-16)$. Đỉnh $(0; 6)$ cho $-16a=6$, suy ra $a=-\dfrac38$. Vậy $y=-\dfrac38x^2+6$.

Xe rộng $4$ m đi chính giữa nên hai mép thùng ở $x=\pm2$. Tại đó độ cao của cổng là
$$y=-\frac38\cdot 4+6=4{,}5\ \text{(m)}.$$

Vì $4{,}5>4$ nên thùng xe không chạm cổng.

Vậy xe tải đi qua cổng được.
:::

:::example Giảm giá bao nhiêu để lãi nhiều nhất
Một cửa hàng nhập áo với giá $80$ nghìn đồng một chiếc và bán với giá $120$ nghìn đồng thì mỗi tháng bán được $300$ chiếc. Khảo sát cho thấy cứ giảm giá bán $1$ nghìn đồng thì mỗi tháng bán thêm $25$ chiếc. Cửa hàng nên bán với giá bao nhiêu để lợi nhuận mỗi tháng lớn nhất? Tính lợi nhuận đó.

**Lời giải.** Gọi $x$ (nghìn đồng) là số tiền giảm giá, $0\le x\le 40$. Khi đó giá bán là $120-x$, mỗi chiếc lãi $40-x$ (nghìn đồng), và mỗi tháng bán được $300+25x$ chiếc.

Lợi nhuận mỗi tháng (nghìn đồng) là
$$P(x)=(40-x)(300+25x)=-25x^2+700x+12000.$$

Đây là hàm số bậc hai có $a=-25<0$, đạt giá trị lớn nhất tại $x=-\dfrac{700}{2\cdot(-25)}=14\in[0; 40]$, với
$$P(14)=26\cdot 650=16900.$$

Vậy cửa hàng nên bán với giá $106$ nghìn đồng một chiếc; khi đó lợi nhuận lớn nhất là $16900$ nghìn đồng, tức $16{,}9$ triệu đồng mỗi tháng.
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Tìm tập xác định của mỗi hàm số sau:

a) $y=\dfrac{3x}{x^2-9}$;

b) $y=\sqrt{-x^2+2x+8}$.

::hint
**Kiến thức:** mẫu khác $0$; biểu thức dưới căn không âm; định lí về dấu của tam thức bậc hai.

**Gợi ý các bước:**
1. Với a), tìm các giá trị làm mẫu bằng $0$ rồi bỏ đi.
2. Với b), giải bất phương trình $-x^2+2x+8\ge 0$.

::solution
a) Hàm số xác định khi $x^2-9\neq 0$, tức là $x\neq 3$ và $x\neq -3$. Vậy $D=\mathbb{R}\setminus\{-3; 3\}$.

b) Hàm số xác định khi $-x^2+2x+8\ge 0$. Tam thức $-x^2+2x+8$ có $a=-1<0$ và hai nghiệm $x=-2$, $x=4$, nên nó không âm khi $-2\le x\le 4$.

Vậy tập xác định là $D=[-2; 4]$.

**Đáp số.** a) $D=\mathbb{R}\setminus\{-3; 3\}$; b) $D=[-2; 4]$.
:::

:::exercise
Cho hàm số $y=-x^2-4x+5$.

a) Tìm toạ độ đỉnh, trục đối xứng và giao điểm của đồ thị với các trục toạ độ.

b) Lập bảng biến thiên và tìm giá trị lớn nhất của hàm số.

::hint
**Kiến thức:** đỉnh $x_I=-\dfrac{b}{2a}$, $y_I=f(x_I)$; với $a<0$, hàm số đồng biến rồi nghịch biến.

**Gợi ý các bước:**
1. Tính $x_I$, $y_I$.
2. Cho $x=0$ để tìm giao với trục tung, giải $y=0$ để tìm giao với trục hoành.
3. Lập bảng biến thiên theo dấu của $a$.

::solution
a) Ta có $a=-1$, $b=-4$, $c=5$, nên $x_I=-\dfrac{-4}{2\cdot(-1)}=-2$ và $y_I=-4+8+5=9$. Đỉnh $I(-2; 9)$, trục đối xứng $x=-2$.

Với $x=0$ thì $y=5$: đồ thị cắt trục tung tại $(0; 5)$. Giải $-x^2-4x+5=0$, ta được $x=1$ hoặc $x=-5$: đồ thị cắt trục hoành tại $(1; 0)$ và $(-5; 0)$.

b) Vì $a=-1<0$ nên ta có bảng biến thiên:

| $x$ | $-\infty$ | | $-2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $-\infty$ | đồng biến | $9$ | nghịch biến | $-\infty$ |

Vậy hàm số đồng biến trên $(-\infty; -2)$, nghịch biến trên $(-2; +\infty)$, có giá trị lớn nhất bằng $9$ khi $x=-2$.

**Đáp số.** a) $I(-2; 9)$, trục $x=-2$, cắt các trục tại $(0; 5)$, $(1; 0)$, $(-5; 0)$; b) giá trị lớn nhất bằng $9$ khi $x=-2$.
:::

:::exercise
Giải các bất phương trình sau:

a) $x^2-x-12<0$;

b) $-2x^2+3x-5\le 0$;

c) $4x^2+4x+1\le 0$.

::hint
**Kiến thức:** định lí về dấu của tam thức bậc hai.

**Gợi ý các bước:**
1. Tính $\Delta$ và tìm nghiệm (nếu có) của mỗi tam thức.
2. Xác định dấu của $a$, chọn phần có dấu cần tìm.

::solution
a) Tam thức $x^2-x-12$ có $a=1>0$ và hai nghiệm $x=-3$, $x=4$, nên nó âm khi $-3<x<4$. Vậy $S=(-3; 4)$.

b) Tam thức $-2x^2+3x-5$ có $\Delta=9-40=-31<0$ và $a=-2<0$, nên $-2x^2+3x-5<0$ với mọi $x$. Vậy $S=\mathbb{R}$.

c) Ta có $4x^2+4x+1=(2x+1)^2\ge 0$ với mọi $x$, nên bất phương trình chỉ đúng khi $(2x+1)^2=0$, tức là $x=-\dfrac12$. Vậy $S=\left\{-\dfrac12\right\}$.

**Đáp số.** a) $S=(-3; 4)$; b) $S=\mathbb{R}$; c) $S=\left\{-\dfrac12\right\}$.
:::

:::exercise
Giải phương trình $\sqrt{x^2+4x-5}=\sqrt{2x+3}$.

::hint
**Kiến thức:** $\sqrt{f(x)}=\sqrt{g(x)}\iff g(x)\ge 0$ và $f(x)=g(x)$.

**Gợi ý các bước:**
1. Bình phương hai vế, giải phương trình bậc hai.
2. Kiểm tra điều kiện $2x+3\ge 0$ với từng giá trị.

::solution
Bình phương hai vế, ta được
$$x^2+4x-5=2x+3\iff x^2+2x-8=0\iff x=2\ \text{hoặc}\ x=-4.$$

Thử lại: với $x=-4$, $2x+3=-5<0$ nên loại. Với $x=2$, $2x+3=7\ge 0$ và $x^2+4x-5=7$, hai vế đều bằng $\sqrt7$ nên nhận.

Vậy phương trình có nghiệm $x=2$.

**Đáp số.** $x=2$.
:::

### Mức vận dụng

:::exercise
Chứng minh rằng hàm số $y=\dfrac{4}{x-3}$ nghịch biến trên khoảng $(3; +\infty)$.

::hint
**Kiến thức:** hàm số nghịch biến trên $K$ khi $\dfrac{f(x_2)-f(x_1)}{x_2-x_1}<0$ với mọi $x_1\neq x_2$ thuộc $K$.

**Gợi ý các bước:**
1. Quy đồng $f(x_2)-f(x_1)$.
2. Rút gọn thương rồi xét dấu khi $x_1, x_2>3$.

::solution
Đặt $f(x)=\dfrac{4}{x-3}$. Với $x_1, x_2\in(3; +\infty)$, $x_1\neq x_2$, ta có
$$f(x_2)-f(x_1)=\frac{4}{x_2-3}-\frac{4}{x_1-3}=\frac{4(x_1-x_2)}{(x_1-3)(x_2-3)}.$$

Suy ra
$$T=\frac{f(x_2)-f(x_1)}{x_2-x_1}=\frac{-4}{(x_1-3)(x_2-3)}.$$

Vì $x_1>3$ và $x_2>3$ nên $(x_1-3)(x_2-3)>0$, do đó $T<0$.

Vậy hàm số nghịch biến trên khoảng $(3; +\infty)$.

**Đáp số.** Đã chứng minh: $T=\dfrac{-4}{(x_1-3)(x_2-3)}<0$.
:::

:::exercise
Tìm parabol $y=ax^2+bx+2$, biết parabol đi qua điểm $A(3; -4)$ và có trục đối xứng là đường thẳng $x=2$. Tìm toạ độ đỉnh của parabol đó.

::hint
**Kiến thức:** trục đối xứng $x=-\dfrac{b}{2a}$; điểm thuộc đồ thị thì toạ độ thoả mãn công thức.

**Gợi ý các bước:**
1. Từ trục đối xứng, biểu diễn $b$ theo $a$.
2. Thay toạ độ $A$ để tìm $a$, rồi $b$.
3. Tính tung độ đỉnh tại $x=2$.

::solution
Trục đối xứng $x=2$ nên $-\dfrac{b}{2a}=2$, suy ra $b=-4a$.

Parabol đi qua $A(3; -4)$ nên $9a+3b+2=-4$. Thay $b=-4a$, ta được $9a-12a=-6$, suy ra $a=2$ (thoả mãn $a\neq 0$) và $b=-8$.

Parabol là $y=2x^2-8x+2$. Tung độ đỉnh: $y(2)=8-16+2=-6$.

Vậy parabol cần tìm là $y=2x^2-8x+2$, có đỉnh $I(2; -6)$.

**Đáp số.** $y=2x^2-8x+2$; đỉnh $I(2; -6)$.
:::

:::exercise
Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y=2x^2+4x-1$ trên đoạn $[-3; 0]$.

::hint
**Kiến thức:** trên đoạn, giá trị lớn nhất, nhỏ nhất đạt tại đầu mút hoặc tại đỉnh (nếu đỉnh thuộc đoạn).

**Gợi ý các bước:**
1. Tìm $x_I$ và kiểm tra $x_I\in[-3; 0]$.
2. Tính $y(-3)$, $y(x_I)$, $y(0)$ rồi so sánh.

::solution
Ta có $a=2>0$ và $x_I=-\dfrac{4}{2\cdot 2}=-1\in[-3; 0]$. Hàm số nghịch biến trên $(-3; -1)$, đồng biến trên $(-1; 0)$.

Tính các giá trị:
$$y(-3)=18-12-1=5,\qquad y(-1)=2-4-1=-3,\qquad y(0)=-1.$$

So sánh, giá trị lớn nhất là $5$ và giá trị nhỏ nhất là $-3$.

Vậy trên đoạn $[-3; 0]$, hàm số có giá trị lớn nhất bằng $5$ khi $x=-3$, giá trị nhỏ nhất bằng $-3$ khi $x=-1$.

**Đáp số.** Lớn nhất $5$ (khi $x=-3$); nhỏ nhất $-3$ (khi $x=-1$).
:::

:::exercise
Tìm $m$ để bất phương trình $x^2-2mx+2m+3\ge 0$ nghiệm đúng với mọi $x\in\mathbb{R}$.

::hint
**Kiến thức:** $f(x)\ge 0$ với mọi $x$ $\iff$ $a>0$ và $\Delta'\le 0$.

**Gợi ý các bước:**
1. Tính $\Delta'$ theo $m$.
2. Giải bất phương trình bậc hai ẩn $m$: $\Delta'\le 0$.

::solution
Tam thức có $a=1>0$ và $\Delta'=m^2-(2m+3)=m^2-2m-3$.

Vì $a>0$ nên tam thức không âm với mọi $x$ khi và chỉ khi $\Delta'\le 0$, tức là $m^2-2m-3\le 0$.

Tam thức $m^2-2m-3$ có hai nghiệm $m=-1$, $m=3$ và hệ số của $m^2$ dương, nên $m^2-2m-3\le 0\iff -1\le m\le 3$.

Vậy $-1\le m\le 3$.

**Đáp số.** $m\in[-1; 3]$.
:::

:::exercise
Giải phương trình $\sqrt{-x^2+6x-7}=x-3$.

::hint
**Kiến thức:** $\sqrt{f(x)}=g(x)\iff g(x)\ge 0$ và $f(x)=[g(x)]^2$.

**Gợi ý các bước:**
1. Bình phương hai vế, rút gọn về phương trình bậc hai.
2. Giữ lại các giá trị thoả mãn $x-3\ge 0$.

::solution
Bình phương hai vế, ta được
$$-x^2+6x-7=(x-3)^2\iff -x^2+6x-7=x^2-6x+9\iff 2x^2-12x+16=0.$$

Chia hai vế cho $2$: $x^2-6x+8=0\iff x=2$ hoặc $x=4$.

Thử lại điều kiện $x-3\ge 0$: với $x=2$, vế phải bằng $-1<0$ nên loại. Với $x=4$, vế trái $\sqrt{-16+24-7}=1$, vế phải $4-3=1$ nên nhận.

Vậy phương trình có nghiệm $x=4$.

**Đáp số.** $x=4$.
:::

:::exercise
Một quả bóng được ném lên từ độ cao $1$ m. Độ cao của bóng (tính bằng mét) sau $t$ giây là $h(t)=-5t^2+15t+1$.

a) Tìm độ cao lớn nhất của quả bóng.

b) Trong khoảng thời gian nào quả bóng ở độ cao trên $11$ m?

::hint
**Kiến thức:** đỉnh của parabol; giải bất phương trình bậc hai.

**Gợi ý các bước:**
1. Với a), tính $t_I=-\dfrac{b}{2a}$ rồi $h(t_I)$.
2. Với b), giải $-5t^2+15t+1>11$, đưa về $t^2-3t+2<0$.

::solution
a) Hàm số $h(t)$ có $a=-5<0$, đạt giá trị lớn nhất tại $t=-\dfrac{15}{2\cdot(-5)}=1{,}5$, với
$$h(1{,}5)=-5\cdot 2{,}25+15\cdot 1{,}5+1=12{,}25.$$
Vậy độ cao lớn nhất của bóng là $12{,}25$ m, đạt được sau $1{,}5$ giây.

b) Ta giải
$$-5t^2+15t+1>11\iff -5t^2+15t-10>0\iff t^2-3t+2<0.$$

Tam thức $t^2-3t+2$ có hai nghiệm $t=1$, $t=2$ và hệ số của $t^2$ dương, nên nó âm khi $1<t<2$. Trong khoảng này $h(t)>11>0$, bóng vẫn đang bay.

Vậy quả bóng ở độ cao trên $11$ m trong khoảng thời gian từ $t=1$ đến $t=2$ giây, tức là $1<t<2$.

**Đáp số.** a) $12{,}25$ m (khi $t=1{,}5$); b) $1<t<2$.
:::

### Mức vận dụng cao

:::exercise
Tìm $m$ để bất phương trình $(m-1)x^2-2(m-1)x+3\le 0$ vô nghiệm.

::hint
**Kiến thức:** bất phương trình $f(x)\le 0$ vô nghiệm khi và chỉ khi $f(x)>0$ với mọi $x$.

**Gợi ý các bước:**
1. Chuyển yêu cầu thành: $(m-1)x^2-2(m-1)x+3>0$ với mọi $x$.
2. Xét $m=1$.
3. Xét $m\neq 1$: cần $m-1>0$ và $\Delta'<0$.

::solution
Đặt $f(x)=(m-1)x^2-2(m-1)x+3$. Bất phương trình $f(x)\le 0$ vô nghiệm khi và chỉ khi $f(x)>0$ với mọi $x\in\mathbb{R}$.

Xét $m=1$: $f(x)=3>0$ với mọi $x$, nên $m=1$ thoả mãn.

Xét $m\neq 1$: $f(x)$ là tam thức bậc hai với $a=m-1$ và
$$\Delta'=(m-1)^2-3(m-1)=(m-1)(m-4).$$
Ta cần
$$\begin{cases}m-1>0\\ (m-1)(m-4)<0\end{cases}\iff\begin{cases}m>1\\ 1<m<4\end{cases}\iff 1<m<4.$$

Gộp hai trường hợp, ta được $1\le m<4$.

Vậy bất phương trình vô nghiệm khi $1\le m<4$.

**Đáp số.** $m\in[1; 4)$.
:::

:::exercise
Một cổng có dạng parabol, hai chân cổng $A$, $B$ cách nhau $6$ m. Tại một điểm trên mặt đất nằm giữa $A$ và $B$, cách chân cổng $A$ đúng $1$ m, người ta đo được khoảng cách thẳng đứng từ mặt đất lên cổng là $2{,}5$ m.

a) Tính chiều cao của cổng.

b) Một xe chở hàng có thùng rộng $3$ m đi vào chính giữa cổng. Thùng xe phải thấp hơn bao nhiêu mét để xe đi qua mà không chạm cổng?

::hint
**Kiến thức:** parabol đối xứng qua trục tung và đi qua $(\pm3; 0)$ có dạng $y=a(x^2-9)$.

**Gợi ý các bước:**
1. Đặt gốc toạ độ tại trung điểm $AB$, trục hoành trên mặt đất.
2. Điểm cách $A$ đúng $1$ m có hoành độ $-2$; dùng nó để tìm $a$.
3. Chiều cao cổng là $y(0)$; với b), tính $y(1{,}5)$.

::solution
Chọn hệ trục toạ độ có gốc $O$ là trung điểm $AB$, trục hoành nằm trên mặt đất, trục tung đi qua đỉnh cổng (đơn vị: mét). Khi đó $A(-3; 0)$, $B(3; 0)$, và parabol có dạng $y=a(x^2-9)$.

a) Điểm trên mặt đất cách $A$ đúng $1$ m có hoành độ $-2$, nên cổng đi qua điểm $(-2; 2{,}5)$. Suy ra
$$a(4-9)=2{,}5\iff a=-\frac12.$$
Vậy $y=-\dfrac12(x^2-9)$. Chiều cao của cổng là $y(0)=\dfrac92=4{,}5$ (m).

b) Thùng xe rộng $3$ m đi chính giữa nên hai mép thùng ở $x=\pm1{,}5$. Tại đó độ cao của cổng là
$$y(1{,}5)=-\frac12(2{,}25-9)=3{,}375\ \text{(m)}.$$
Phía trong hai mép thùng ($|x|<1{,}5$) cổng còn cao hơn, nên chỉ cần thùng xe thấp hơn $3{,}375$ m.

Vậy cổng cao $4{,}5$ m, và thùng xe phải thấp hơn $3{,}375$ m.

**Đáp số.** a) $4{,}5$ m; b) thấp hơn $3{,}375$ m.
:::

## Lời nhắn cuối

Nếu chỉ được mang theo một điều từ chương này, bạn hãy nhớ: mọi thứ xoay quanh dấu của $a$ và vị trí của đỉnh. Dấu của $a$ cho biết parabol ngửa hay úp, nên quyết định cả bảng biến thiên lẫn bảng xét dấu; đỉnh cho biết giá trị lớn nhất hay nhỏ nhất. Thêm một thói quen nữa: bình phương xong thì luôn thử lại. Khi còn lấn cấn, bạn có thể xem lại bài [Hàm số](lesson:functions), [Hàm số bậc hai](lesson:quadratic-function), [Dấu của tam thức bậc hai](lesson:sign-of-quadratic) và [Phương trình quy về phương trình bậc hai](lesson:equations-reducible-quadratic). Rồi quay lại làm thêm một lượt những bài luyện tập mà lần đầu bạn phải mở gợi ý; làm lại chính bài mình từng vấp là cách luyện chắc tay nhất.
