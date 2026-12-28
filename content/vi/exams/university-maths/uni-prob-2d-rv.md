---
title: Biến ngẫu nhiên hai chiều
description: Bảng phân phối đồng thời, phân phối biên và có điều kiện, tính độc lập, hiệp phương sai, hệ số tương quan và ứng dụng đa dạng hoá đầu tư.
minutes: 55
---

:::goals
- Lập và đọc bảng phân phối đồng thời của hai biến ngẫu nhiên rời rạc, tìm phân phối biên và phân phối có điều kiện.
- Kiểm tra hai biến ngẫu nhiên có độc lập hay không.
- Tính hiệp phương sai, hệ số tương quan và hiểu ý nghĩa của chúng.
- Dùng công thức phương sai của tổng để thấy vì sao đa dạng hoá làm giảm rủi ro.
:::

Trong thực tế, ta hiếm khi chỉ quan tâm đến một đại lượng. Một bác sĩ xem cùng lúc huyết áp và cholesterol, một nhà đầu tư theo dõi giá của nhiều cổ phiếu, một trường đại học xét cả điểm thi lẫn điểm học bạ. Câu hỏi thú vị nhất thường là: hai đại lượng ấy có **liên quan** với nhau không, và liên quan đến mức nào?

Bài này mở rộng những gì bạn đã biết sang cặp biến ngẫu nhiên $(X;Y)$. Hai khái niệm mới quan trọng nhất là hiệp phương sai và hệ số tương quan, những con số đo xem $X$ và $Y$ có xu hướng cùng tăng, ngược chiều, hay không liên quan. Đây cũng là cơ sở của hồi quy tuyến tính, công cụ được dùng nhiều nhất trong phân tích dữ liệu.

:::note Bài này trong đề cương
Ứng với chương 3 (biến ngẫu nhiên nhiều chiều) của học phần Xác suất thống kê; ở MIT thuộc 18.05.
:::

## Bảng phân phối đồng thời

Với hai biến rời rạc $X$, $Y$, **bảng phân phối đồng thời** cho xác suất $p_{ij}=P(X=x_i,Y=y_j)$ của từng cặp giá trị. Tổng mọi ô bằng $1$.

Cộng theo hàng hay theo cột, ta được **phân phối biên**:
$$P(X=x_i)=\sum_jp_{ij},\qquad P(Y=y_j)=\sum_ip_{ij}.$$
**Phân phối có điều kiện** của $Y$ khi biết $X=x_i$ lấy hàng $i$ chia cho tổng hàng:
$$P(Y=y_j\mid X=x_i)=\frac{p_{ij}}{P(X=x_i)}.$$
Hai biến $X$, $Y$ **độc lập** khi và chỉ khi $p_{ij}=P(X=x_i)\,P(Y=y_j)$ với **mọi** $i$, $j$. Chỉ cần một ô sai là đủ kết luận chúng phụ thuộc.

:::example Đọc một bảng phân phối đồng thời
Một cửa hàng ghi nhận, với mỗi khách: $X=1$ nếu khách dùng thẻ thành viên, $X=0$ nếu không; $Y$ là số món mua ($1$, $2$ hoặc $3$). Bảng phân phối đồng thời:

| $X\backslash Y$ | $1$ | $2$ | $3$ |
|---|---|---|---|
| $0$ | $0{,}1$ | $0{,}2$ | $0{,}1$ |
| $1$ | $0{,}2$ | $0{,}3$ | $0{,}1$ |

Tìm phân phối biên của $X$ và $Y$, xét tính độc lập, và tìm phân phối của $Y$ khi biết khách dùng thẻ.

**Lời giải.** Cộng hàng: $P(X=0)=0{,}4$, $P(X=1)=0{,}6$. Cộng cột: $P(Y=1)=0{,}3$, $P(Y=2)=0{,}5$, $P(Y=3)=0{,}2$.

Ô đầu tiên: $P(X=0,Y=1)=0{,}1$, trong khi $P(X=0)P(Y=1)=0{,}4\cdot0{,}3=0{,}12$. Hai số khác nhau, nên $X$, $Y$ phụ thuộc.

Biết $X=1$: chia hàng hai cho $0{,}6$, được $P(Y=1\mid X=1)=\frac13$, $P(Y=2\mid X=1)=\frac12$, $P(Y=3\mid X=1)=\frac16$. Kì vọng có điều kiện $E(Y\mid X=1)=\frac13+1+\frac12\approx1{,}83$.

So với cả cửa hàng ($E(Y)=1{,}9$), khách dùng thẻ mua trung bình hơi ít món hơn. Thông tin kiểu này giúp cửa hàng đánh giá chương trình thành viên.
:::

## Hiệp phương sai và hệ số tương quan

**Hiệp phương sai** đo xu hướng cùng biến thiên của $X$ và $Y$:
$$\operatorname{cov}(X;Y)=E\big[(X-EX)(Y-EY)\big]=E(XY)-E(X)E(Y),$$
với $E(XY)=\sum_{i,j}x_iy_jp_{ij}$. Hiệp phương sai dương nghĩa là $X$ lớn thì $Y$ có xu hướng lớn; âm nghĩa là ngược chiều.

Hiệp phương sai phụ thuộc đơn vị đo, nên người ta chuẩn hoá thành **hệ số tương quan**:
$$\rho(X;Y)=\frac{\operatorname{cov}(X;Y)}{\sigma(X)\,\sigma(Y)},\qquad-1\leq\rho\leq1.$$
$|\rho|=1$ khi và chỉ khi $Y=aX+b$ (quan hệ tuyến tính hoàn toàn); $\rho$ gần $0$ nghĩa là quan hệ tuyến tính yếu.

Các tính chất quan trọng:
- Nếu $X$, $Y$ độc lập thì $E(XY)=E(X)E(Y)$, do đó $\operatorname{cov}=0$. Điều ngược lại **không** đúng: $\operatorname{cov}=0$ chỉ nói rằng không có quan hệ **tuyến tính**.
- $V(aX+bY)=a^2V(X)+b^2V(Y)+2ab\operatorname{cov}(X;Y)$.

:::example Tính hiệp phương sai và hệ số tương quan
Với bảng phân phối ở ví dụ cửa hàng, tính $\operatorname{cov}(X;Y)$ và $\rho(X;Y)$.

**Lời giải.** $E(X)=0{,}6$; $E(Y)=0{,}3+1+0{,}6=1{,}9$. Chỉ hàng $X=1$ đóng góp vào $E(XY)$:
$$E(XY)=1\cdot(1\cdot0{,}2+2\cdot0{,}3+3\cdot0{,}1)=1{,}1.$$
Do đó $\operatorname{cov}(X;Y)=1{,}1-0{,}6\cdot1{,}9=-0{,}04$.

$V(X)=0{,}6-0{,}36=0{,}24$; $E\left(Y^2\right)=0{,}3+2+1{,}8=4{,}1$, $V(Y)=4{,}1-3{,}61=0{,}49$. Vậy
$$\rho=\frac{-0{,}04}{\sqrt{0{,}24}\cdot0{,}7}\approx-0{,}117.$$
Tương quan âm nhưng rất yếu: việc dùng thẻ hầu như không cho biết khách sẽ mua nhiều hay ít.
:::

:::example Đa dạng hoá danh mục đầu tư
Hai cổ phiếu có lợi suất năm $X$, $Y$ với độ lệch chuẩn lần lượt $10\%$ và $20\%$, hệ số tương quan $-0{,}5$. Một nhà đầu tư chia đều vốn vào hai cổ phiếu. Tính độ lệch chuẩn lợi suất của danh mục.

**Lời giải.** Lợi suất danh mục là $R=0{,}5X+0{,}5Y$, và $\operatorname{cov}(X;Y)=\rho\,\sigma_X\sigma_Y=-0{,}5\cdot10\cdot20=-100$ (đơn vị $\%^2$). Do đó
$$V(R)=0{,}25\cdot100+0{,}25\cdot400+2\cdot0{,}25\cdot(-100)=25+100-50=75,$$
và $\sigma(R)=\sqrt{75}\approx8{,}7\%$.

Vậy danh mục có độ lệch chuẩn khoảng $8{,}7\%$, **thấp hơn** cả cổ phiếu ít rủi ro nhất. Đây là phép màu của đa dạng hoá: khi hai khoản đầu tư biến động ngược chiều, chúng bù trừ cho nhau. Ý tưởng này đã mang về giải Nobel Kinh tế năm $1990$ cho Harry Markowitz.
:::

## Biến ngẫu nhiên hai chiều liên tục

Với hai biến liên tục, bảng được thay bằng **hàm mật độ đồng thời** $f(x;y)\geq0$, với $\iint_{\mathbb R^2}f=1$ và
$$P\big((X;Y)\in D\big)=\iint_Df(x;y)\,dx\,dy.$$
Mật độ biên: $f_X(x)=\int f(x;y)\,dy$, $f_Y(y)=\int f(x;y)\,dx$. Hai biến độc lập khi và chỉ khi $f(x;y)=f_X(x)f_Y(y)$. Đây là chỗ tích phân kép của Giải tích 2 được dùng đến.

:::example Mật độ đồng thời trên hình vuông
$(X;Y)$ có mật độ $f(x;y)=k(x+y)$ trên hình vuông $[0;1]^2$. Tìm $k$, mật độ biên của $X$, và $P(X+Y<1)$.

**Lời giải.** $\int_0^1\int_0^1(x+y)\,dy\,dx=\int_0^1\left(x+\frac12\right)dx=1$, nên $k=1$.

Mật độ biên: $f_X(x)=\int_0^1(x+y)\,dy=x+\frac12$ trên $[0;1]$.

Miền $x+y<1$ là tam giác dưới đường chéo:
$$P(X+Y<1)=\int_0^1\int_0^{1-x}(x+y)\,dy\,dx=\int_0^1\left(\frac12-\frac{x^2}2\right)dx=\frac12-\frac16=\frac13.$$
Vậy $k=1$, $f_X(x)=x+\frac12$, $P(X+Y<1)=\frac13$. Hai biến không độc lập, vì $(x+y)$ không tách được thành tích một hàm của $x$ và một hàm của $y$.
:::

## Các dạng bài thường gặp trong đề thi

Câu biến ngẫu nhiên hai chiều trong đề thi hầu như luôn bắt đầu bằng một bảng phân phối đồng thời. Bạn hãy thêm một cột và một hàng "tổng" vào bảng ngay từ đầu: phân phối biên hiện ra sẵn, và mọi phép tính sau đều dựa vào đó.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tìm tham số trong bảng | bảng có ẩn, kèm một điều kiện | tổng mọi ô bằng $1$, cộng điều kiện đề cho |
| Phân phối biên, có điều kiện | "tìm phân phối của $X$", "khi biết $Y=\ldots$" | cộng hàng, cột; chia hàng cho tổng hàng |
| Xét độc lập | "$X$, $Y$ có độc lập không" | so sánh $p_{ij}$ với tích các xác suất biên; một ô sai là đủ |
| Hiệp phương sai, tương quan | "tính $\operatorname{cov}$, $\rho$" | $E(XY)-E(X)E(Y)$, chia cho $\sigma_X\sigma_Y$ |
| Phương sai của tổ hợp | $V(2X-Y)$, danh mục đầu tư | $a^2V(X)+b^2V(Y)+2ab\operatorname{cov}$ |
| Hai chiều liên tục | mật độ $f(x;y)$ | tích phân kép, cẩn thận vẽ miền |

:::example Tìm tham số và hiệp phương sai (đề thi)
$(X;Y)$ có bảng phân phối đồng thời

| $X\backslash Y$ | $-1$ | $1$ |
|---|---|---|
| $0$ | $0{,}1$ | $a$ |
| $1$ | $b$ | $0{,}3$ |

Biết $P(X=0)=0{,}4$. Tìm $a$, $b$, tính $\operatorname{cov}(X;Y)$ và cho biết $X$, $Y$ có độc lập không.

**Lời giải.** $P(X=0)=0{,}1+a=0{,}4$ nên $a=0{,}3$. Tổng các ô: $0{,}1+0{,}3+b+0{,}3=1$ nên $b=0{,}3$.

$E(X)=0{,}6$; $P(Y=-1)=0{,}4$, $P(Y=1)=0{,}6$, nên $E(Y)=0{,}2$. $E(XY)=1\cdot(-1)\cdot0{,}3+1\cdot1\cdot0{,}3=0$.

$\operatorname{cov}(X;Y)=0-0{,}6\cdot0{,}2=-0{,}12\neq0$, nên $X$, $Y$ phụ thuộc.

Vậy $a=b=0{,}3$, $\operatorname{cov}=-0{,}12$, hai biến không độc lập.
:::

:::example Hiệp phương sai bằng $0$ nhưng vẫn phụ thuộc (đề thi)
$X$ nhận các giá trị $-1$, $0$, $1$ với xác suất như nhau, và $Y=X^2$. Chứng tỏ $\operatorname{cov}(X;Y)=0$ nhưng $X$, $Y$ không độc lập.

**Lời giải.** $E(X)=0$ và $E(XY)=E\left(X^3\right)=\frac{-1+0+1}3=0$, nên $\operatorname{cov}(X;Y)=0-0\cdot E(Y)=0$.

Nhưng $P(X=0,Y=1)=0$, trong khi $P(X=0)P(Y=1)=\frac13\cdot\frac23=\frac29\neq0$. Vậy hai biến phụ thuộc; thực ra $Y$ được xác định hoàn toàn bởi $X$.

Ví dụ này là lời nhắc quan trọng nhất của bài: hệ số tương quan chỉ đo quan hệ **tuyến tính**. Hai đại lượng có thể gắn chặt với nhau theo một đường cong mà tương quan vẫn bằng $0$.
:::

## Thuật ngữ

:::terms
- bảng phân phối đồng thời | joint distribution table
- phân phối biên | marginal distribution
- phân phối có điều kiện | conditional distribution
- kì vọng có điều kiện | conditional expectation
- hiệp phương sai | covariance
- hệ số tương quan | correlation coefficient
- mật độ đồng thời | joint density
- đa dạng hoá | diversification
:::

## Tóm tắt

- Biên: cộng hàng, cột; có điều kiện: chia hàng (cột) cho tổng của nó.
- Độc lập: $p_{ij}=p_{i\cdot}\,p_{\cdot j}$ với mọi ô; liên tục: $f=f_Xf_Y$.
- $\operatorname{cov}=E(XY)-EX\,EY$; $\rho=\frac{\operatorname{cov}}{\sigma_X\sigma_Y}\in[-1;1]$; độc lập kéo theo $\operatorname{cov}=0$, ngược lại không.
- $V(aX+bY)=a^2V(X)+b^2V(Y)+2ab\operatorname{cov}(X;Y)$.

## Luyện tập

Với mỗi bảng phân phối đồng thời, bạn hãy viết thêm hàng và cột tổng trước khi làm gì khác. Thói quen này tiết kiệm thời gian và giúp tự kiểm tra tổng bằng $1$.

:::exercise
$(X;Y)$ có bảng: $P(0;0)=0{,}12$, $P(0;1)=0{,}28$, $P(1;0)=0{,}18$, $P(1;1)=0{,}42$. Tìm các phân phối biên và xét tính độc lập.

::hint
**Kiến thức:** độc lập khi mọi ô bằng tích hai xác suất biên.

**Gợi ý các bước:**
1. $P(X=0)=0{,}4$, $P(Y=0)=0{,}3$.
2. Kiểm tra cả bốn ô.

::solution
$P(X=0)=0{,}4$, $P(X=1)=0{,}6$; $P(Y=0)=0{,}3$, $P(Y=1)=0{,}7$. Các tích: $0{,}4\cdot0{,}3=0{,}12$, $0{,}4\cdot0{,}7=0{,}28$, $0{,}6\cdot0{,}3=0{,}18$, $0{,}6\cdot0{,}7=0{,}42$, khớp cả bốn ô. Vậy $X$, $Y$ độc lập.

**Đáp số.** Độc lập.
:::

:::exercise
Biết $V(X)=4$, $V(Y)=9$, $\operatorname{cov}(X;Y)=-2$. Tính $\rho(X;Y)$ và $V(2X-Y)$.

::hint
**Kiến thức:** $\rho=\frac{\operatorname{cov}}{\sigma_X\sigma_Y}$; phương sai của tổ hợp tuyến tính.

**Gợi ý các bước:**
1. $\sigma_X=2$, $\sigma_Y=3$.
2. $V(2X-Y)=4V(X)+V(Y)-4\operatorname{cov}$.

::solution
$\rho=\frac{-2}{6}=-\frac13$. $V(2X-Y)=16+9-4\cdot(-2)=33$.

**Đáp số.** $-\dfrac13$; $33$.
:::

:::exercise
$X$, $Y$ độc lập với $E(X)=1$, $V(X)=1$, $E(Y)=2$, $V(Y)=3$. Tính $E(XY)$, $V(X+Y)$ và $V(X-Y)$.

::hint
**Kiến thức:** độc lập thì $E(XY)=EX\,EY$ và $\operatorname{cov}=0$.

**Gợi ý các bước:**
1. $E(XY)=1\cdot2$.
2. Với $\operatorname{cov}=0$, $V(X\pm Y)=V(X)+V(Y)$.

::solution
$E(XY)=2$; $V(X+Y)=V(X-Y)=4$. Chú ý phương sai của hiệu cũng là **tổng** hai phương sai.

**Đáp số.** $2$; $4$; $4$.
:::

:::exercise
Với bảng ở ví dụ cửa hàng, tìm phân phối của $Y$ khi biết khách không dùng thẻ ($X=0$), và $E(Y\mid X=0)$.

::hint
**Kiến thức:** chia hàng $X=0$ cho $P(X=0)$.

**Gợi ý các bước:**
1. $P(X=0)=0{,}4$.
2. Chia $0{,}1$; $0{,}2$; $0{,}1$ cho $0{,}4$.

::solution
$P(Y=1\mid X=0)=0{,}25$, $P(Y=2\mid X=0)=0{,}5$, $P(Y=3\mid X=0)=0{,}25$. $E(Y\mid X=0)=0{,}25+1+0{,}75=2$.

**Đáp số.** $0{,}25$; $0{,}5$; $0{,}25$; $E=2$.
:::

:::exercise
$(X;Y)$ có mật độ $f(x;y)=6x$ trên miền $0<x<y<1$. Kiểm tra $f$ là hàm mật độ, tìm mật độ biên của $X$ và $E(X)$.

::hint
**Kiến thức:** vẽ miền tam giác; với $x$ cố định, $y$ chạy từ $x$ đến $1$.

**Gợi ý các bước:**
1. $\int_0^1\int_x^16x\,dy\,dx$.
2. $f_X(x)=\int_x^16x\,dy$.

::solution
$\int_0^1\int_x^16x\,dy\,dx=\int_0^16x(1-x)\,dx=3-2=1$. Mật độ biên $f_X(x)=6x(1-x)$ trên $(0;1)$, và $E(X)=\int_0^16x^2(1-x)\,dx=2-\frac32=\frac12$.

**Đáp số.** $f_X(x)=6x(1-x)$; $E(X)=\dfrac12$.
:::

:::exercise
$(X;Y)$ có mật độ $f(x;y)=e^{-x-y}$ với $x,y>0$. $X$, $Y$ có độc lập không? Tính $P(X+Y<1)$.

::hint
**Kiến thức:** $e^{-x-y}=e^{-x}e^{-y}$; tích phân kép trên tam giác.

**Gợi ý các bước:**
1. Tách mật độ thành tích.
2. $\int_0^1\int_0^{1-x}e^{-x-y}\,dy\,dx$.

::solution
$f=e^{-x}\cdot e^{-y}$, tích hai mật độ mũ, nên $X$, $Y$ độc lập. 
$$P(X+Y<1)=\int_0^1e^{-x}\left(1-e^{-(1-x)}\right)dx=\left(1-e^{-1}\right)-e^{-1}=1-2e^{-1}\approx0{,}264.$$

**Đáp số.** Độc lập; khoảng $0{,}264$.
:::

:::exercise
Cho $Y=-2X+3$ với $V(X)>0$. Tính $\rho(X;Y)$.

::hint
**Kiến thức:** $\operatorname{cov}(X;aX+b)=aV(X)$.

**Gợi ý các bước:**
1. $\operatorname{cov}=-2V(X)$, $\sigma_Y=2\sigma_X$.
2. Chia.

::solution
$\rho=\frac{-2V(X)}{\sigma_X\cdot2\sigma_X}=-1$. Quan hệ tuyến tính hoàn toàn và nghịch chiều cho $\rho=-1$.

**Đáp số.** $-1$.
:::

:::exercise
Ba bạn cùng góp vào một quỹ lớp. Số tiền mỗi bạn góp mỗi tháng là các biến ngẫu nhiên $X_1$, $X_2$, $X_3$ (nghìn đồng) với kì vọng $50$, $70$, $80$, có thể phụ thuộc nhau. Tính kì vọng tổng số tiền quỹ nhận mỗi tháng. Có cần biết thêm gì để tính phương sai của tổng không?

::hint
**Kiến thức:** $E$ của tổng bằng tổng các $E$, không cần độc lập; phương sai thì cần hiệp phương sai.

**Gợi ý các bước:**
1. Cộng ba kì vọng.
2. Viết công thức $V(X_1+X_2+X_3)$.

::solution
$E(X_1+X_2+X_3)=50+70+80=200$ nghìn đồng. Để tính phương sai cần cả ba phương sai và ba hiệp phương sai: $V=\sum V(X_i)+2\sum_{i<j}\operatorname{cov}(X_i;X_j)$.

**Đáp số.** $200$ nghìn đồng; cần thêm các phương sai và hiệp phương sai.
:::

:::exercise Vận dụng
Hai cổ phiếu có lợi suất độc lập (tương quan bằng $0$), với độ lệch chuẩn $10\%$ và $20\%$. Nhà đầu tư đặt tỉ lệ $w$ vốn vào cổ phiếu thứ nhất, $1-w$ vào cổ phiếu thứ hai. Tìm $w$ để rủi ro (độ lệch chuẩn) của danh mục nhỏ nhất, và rủi ro nhỏ nhất ấy.

::hint
**Kiến thức:** $V(w)=w^2\cdot100+(1-w)^2\cdot400$; tìm cực tiểu của hàm bậc hai.

**Gợi ý các bước:**
1. Đạo hàm $V'(w)=200w-800(1-w)$.
2. Giải $V'(w)=0$.

::solution
$V'(w)=0\iff1000w=800\iff w=0{,}8$. Khi đó $V=0{,}64\cdot100+0{,}04\cdot400=80$, $\sigma=\sqrt{80}\approx8{,}9\%$.

Dù cổ phiếu thứ hai rủi ro gấp đôi, thêm $20\%$ vốn vào nó vẫn làm danh mục **ít rủi ro hơn** việc dồn hết vào cổ phiếu thứ nhất ($10\%$).

**Đáp số.** $w=0{,}8$; độ lệch chuẩn khoảng $8{,}9\%$.
:::

:::exercise Thử thách
Chứng minh rằng $|\rho(X;Y)|\leq1$ với mọi hai biến ngẫu nhiên có phương sai dương.

::hint
**Kiến thức:** phương sai luôn không âm; một tam thức bậc hai không âm với mọi $t$ có biệt thức không dương.

**Gợi ý các bước:**
1. Xét $g(t)=V(Y-tX)=V(Y)-2t\operatorname{cov}(X;Y)+t^2V(X)\geq0$ với mọi $t$.
2. Biệt thức thu gọn $\leq0$.

::solution
$g(t)\geq0$ với mọi $t$, và $g$ là tam thức bậc hai với hệ số $t^2$ dương, nên biệt thức thu gọn không dương:
$$\operatorname{cov}(X;Y)^2-V(X)V(Y)\leq0\iff\rho^2\leq1.$$
Dấu bằng xảy ra khi có $t$ với $V(Y-tX)=0$, tức $Y-tX$ là hằng số: đúng là quan hệ tuyến tính hoàn toàn.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Nếu $X$, $Y$ độc lập thì
A. $\operatorname{cov}(X;Y)=1$.
B. $E(XY)=E(X)E(Y)$.
C. $V(X-Y)=V(X)-V(Y)$.
D. $\rho(X;Y)=-1$.
::key B
Độc lập kéo theo $E(XY)=E(X)E(Y)$, do đó hiệp phương sai bằng $0$.

::mc TH
Biết $E(X)=2$, $E(Y)=3$, $E(XY)=5$. Khi đó $\operatorname{cov}(X;Y)$ bằng
A. $-1$.
B. $1$.
C. $11$.
D. $0$.
::key A
$5-2\cdot3=-1$.

::mc TH
Biết $V(X)=1$, $V(Y)=4$, $\operatorname{cov}(X;Y)=1$. Khi đó $V(X+Y)$ bằng
A. $5$.
B. $6$.
C. $7$.
D. $3$.
::key C
$1+4+2\cdot1=7$.

::mc VD
Hệ số tương quan nào cho thấy quan hệ tuyến tính mạnh nhất?
A. $0{,}6$.
B. $-0{,}9$.
C. $0{,}1$.
D. $-0{,}3$.
::key B
Độ mạnh phụ thuộc $|\rho|$; dấu chỉ cho biết cùng chiều hay ngược chiều.

::tf NB TH TH VD
$(X;Y)$ có bảng: $P(0;0)=0{,}2$, $P(0;1)=0{,}3$, $P(1;0)=0{,}1$, $P(1;1)=0{,}4$. Xét tính đúng sai của các mệnh đề sau:
a) $P(X=1)=0{,}5$.
b) $E(XY)=0{,}4$.
c) $X$ và $Y$ độc lập.
d) $\operatorname{cov}(X;Y)>0$.
::key Đ Đ S Đ
a) Đúng: $0{,}1+0{,}4$. b) Đúng: chỉ ô $(1;1)$ đóng góp. c) Sai: $P(X=0)P(Y=0)=0{,}5\cdot0{,}3=0{,}15\neq0{,}2$. d) Đúng: $0{,}4-0{,}5\cdot0{,}7=0{,}05>0$.

::sa TH
Biết $\operatorname{cov}(X;Y)=3$, $\sigma_X=2$, $\sigma_Y=5$. Tính $\rho(X;Y)$.
::key 0,3
$\frac3{10}=0{,}3$.

::sa VD
$X$, $Y$ độc lập, $V(X)=2$, $V(Y)=3$. Tính $V(3X-2Y+1)$.
::key 30
$9\cdot2+4\cdot3=30$.
:::
