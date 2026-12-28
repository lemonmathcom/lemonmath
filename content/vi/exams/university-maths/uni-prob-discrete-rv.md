---
title: Biến ngẫu nhiên rời rạc
description: Biến ngẫu nhiên, bảng phân phối xác suất, hàm phân phối, kì vọng, phương sai, độ lệch chuẩn và mốt, cùng ý nghĩa của chúng trong ra quyết định.
minutes: 50
---

:::goals
- Hiểu biến ngẫu nhiên là cách gán một con số cho mỗi kết quả của phép thử.
- Lập bảng phân phối và hàm phân phối của một biến ngẫu nhiên rời rạc.
- Tính và giải thích kì vọng, phương sai, độ lệch chuẩn, mốt.
- Dùng kì vọng và phương sai để so sánh các phương án có rủi ro.
:::

Ở hai bài trước, ta tính xác suất của từng biến cố riêng lẻ. Nhưng trong thực tế, điều ta quan tâm thường là một **con số**: số phế phẩm trong lô hàng, số khách vào cửa hàng mỗi giờ, số tiền lãi của một khoản đầu tư. Con số ấy thay đổi ngẫu nhiên từ lần này sang lần khác, và ta gọi nó là biến ngẫu nhiên.

Bài này giới thiệu hai đại lượng quan trọng nhất của cả học phần. **Kì vọng** cho biết giá trị trung bình về lâu dài, còn **phương sai** đo mức độ phân tán quanh giá trị ấy. Hai con số này là ngôn ngữ chung của bảo hiểm, tài chính và quản lí rủi ro: một khoản đầu tư tốt cần kì vọng cao, nhưng cũng cần phương sai đủ nhỏ để bạn ngủ ngon.

:::note Bài này trong đề cương
Ứng với phần biến ngẫu nhiên rời rạc ở chương 2 của học phần Xác suất thống kê; ở MIT thuộc 18.05.
:::

## Biến ngẫu nhiên và bảng phân phối

Một **biến ngẫu nhiên** $X$ là một quy tắc gán cho mỗi kết quả của phép thử một số thực. $X$ gọi là **rời rạc** nếu tập giá trị của nó hữu hạn hoặc đếm được, như $\{0;1;2;\dots\}$.

Biến ngẫu nhiên rời rạc được mô tả đầy đủ bằng **bảng phân phối xác suất**: liệt kê các giá trị $x_i$ và xác suất $p_i=P(X=x_i)$ tương ứng. Các xác suất này luôn thoả
$$p_i\geq0,\qquad\sum_ip_i=1.$$
Điều kiện tổng bằng $1$ rất hữu ích để kiểm tra lời giải, và để tìm tham số chưa biết trong bảng.

**Hàm phân phối** của $X$ là $F(x)=P(X<x)$. Với biến rời rạc, $F$ là một hàm bậc thang: không đổi giữa các giá trị, và nhảy lên một bậc bằng $p_i$ tại mỗi $x_i$. Nhờ $F$, ta tính xác suất rơi vào một khoảng: $P(a\leq X<b)=F(b)-F(a)$.

:::note Về quy ước $F(x)=P(X<x)$
Nhiều giáo trình Việt Nam định nghĩa $F(x)=P(X<x)$, còn nhiều sách nước ngoài dùng $F(x)=P(X\leq x)$. Với biến liên tục hai cách cho cùng kết quả; với biến rời rạc, chúng chỉ khác nhau tại các điểm nhảy. Bạn hãy dùng đúng quy ước của trường mình.
:::

:::example Số phế phẩm lấy ra
Một hộp có $10$ sản phẩm, trong đó $3$ phế phẩm. Lấy ngẫu nhiên $3$ sản phẩm. Gọi $X$ là số phế phẩm lấy được. Lập bảng phân phối của $X$, rồi tính $P(X\geq2)$.

**Lời giải.** $X$ nhận các giá trị $0$, $1$, $2$, $3$. Có $C_{10}^3=120$ cách lấy, và
$$P(X=k)=\frac{C_3^kC_7^{3-k}}{120}.$$
Ta được $P(X=0)=\frac{35}{120}$, $P(X=1)=\frac{63}{120}$, $P(X=2)=\frac{21}{120}$, $P(X=3)=\frac1{120}$:

| $X$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $P$ | $\frac{35}{120}$ | $\frac{63}{120}$ | $\frac{21}{120}$ | $\frac1{120}$ |

Kiểm tra: $35+63+21+1=120$, đúng. Do đó $P(X\geq2)=\frac{21+1}{120}=\frac{11}{60}\approx0{,}183$.
:::

:::graph Hàm phân phối $F(x)=P(X<x)$ của số phế phẩm là một hàm bậc thang, nhảy tại $0$, $1$, $2$, $3$
alt: Hàm bậc thang bằng 0 khi x nhỏ hơn hoặc bằng 0, bằng khoảng 0,29 trên đoạn từ 0 đến 1, khoảng 0,82 từ 1 đến 2, khoảng 0,99 từ 2 đến 3 và bằng 1 khi x lớn hơn 3
x: -1..4.5
y: -0.1..1.15
segment: (-1, 0) (0, 0)
segment: (0, 0.2917) (1, 0.2917)
segment: (1, 0.8167) (2, 0.8167)
segment: (2, 0.9917) (3, 0.9917)
segment: (3, 1) (4.5, 1)
point: (0, 0.2917) ""
point: (1, 0.8167) ""
point: (2, 0.9917) ""
point: (3, 1) ""
:::

## Kì vọng: giá trị trung bình về lâu dài

**Kì vọng** của $X$ là
$$E(X)=\sum_ix_ip_i.$$
Ý nghĩa: nếu lặp lại phép thử rất nhiều lần, trung bình cộng các giá trị quan sát được sẽ gần $E(X)$. Kì vọng không nhất thiết là một giá trị mà $X$ nhận được: số con trung bình của một gia đình có thể là $1{,}8$.

Kì vọng có các tính chất tuyến tính rất tiện:
$$E(C)=C,\qquad E(aX+b)=aE(X)+b,\qquad E(X+Y)=E(X)+E(Y).$$
Tính chất cuối đúng với **mọi** $X$, $Y$, kể cả khi chúng phụ thuộc nhau. Ngoài ra, với một hàm $g$, ta có $E\big(g(X)\big)=\sum_ig(x_i)p_i$.

:::example Trò chơi xúc xắc có lợi cho ai
Ở một hội chợ, mỗi lượt chơi tốn $10$ nghìn đồng. Người chơi gieo hai con xúc xắc: nếu tổng bằng $7$ thì nhận $40$ nghìn đồng, nếu được hai mặt sáu thì nhận $100$ nghìn đồng, còn lại không nhận gì. Về lâu dài, người chơi lời hay lỗ trung bình bao nhiêu mỗi lượt?

**Lời giải.** Gọi $X$ là số tiền nhận (nghìn đồng). $P(\text{tổng }7)=\frac6{36}=\frac16$, $P(\text{hai mặt sáu})=\frac1{36}$, hai biến cố xung khắc. Do đó
$$E(X)=40\cdot\frac16+100\cdot\frac1{36}+0\approx6{,}67+2{,}78=9{,}44.$$
Lợi nhuận mỗi lượt là $X-10$, nên $E(X-10)=E(X)-10\approx-0{,}56$ nghìn đồng.

Vậy trung bình người chơi lỗ khoảng $560$ đồng mỗi lượt. Con số nhỏ, nhưng sau $1000$ lượt chơi của khách, người tổ chức thu về khoảng $560$ nghìn đồng. Mọi trò may rủi của nhà cái đều được thiết kế để kì vọng của người chơi âm.
:::

## Phương sai, độ lệch chuẩn và mốt

Kì vọng chưa đủ để mô tả một biến ngẫu nhiên: hai khoản đầu tư cùng lãi trung bình $8\%$ có thể rất khác nhau về rủi ro. **Phương sai** đo độ phân tán quanh kì vọng:
$$V(X)=E\big[(X-E X)^2\big]=E\left(X^2\right)-\big(E(X)\big)^2.$$
Công thức thứ hai tiện hơn khi tính tay. **Độ lệch chuẩn** $\sigma(X)=\sqrt{V(X)}$ có cùng đơn vị với $X$, nên dễ giải thích hơn.

Các tính chất cần nhớ:
$$V(C)=0,\qquad V(aX+b)=a^2V(X),\qquad V(X+Y)=V(X)+V(Y)\ \text{nếu }X,Y\text{ độc lập}.$$
Chú ý: cộng thêm một hằng số không làm thay đổi phương sai (cả phân phối chỉ dịch chuyển), và nhân với $a$ làm phương sai nhân với $a^2$, kể cả khi $a$ âm.

**Mốt** của $X$ là giá trị có xác suất lớn nhất, tức giá trị "hay xảy ra nhất". Ở ví dụ số phế phẩm, mốt là $1$.

:::example Kì vọng và phương sai của số phế phẩm
Với biến $X$ ở ví dụ số phế phẩm lấy ra, tính $E(X)$, $V(X)$ và $\sigma(X)$.

**Lời giải.**
$$E(X)=0\cdot\frac{35}{120}+1\cdot\frac{63}{120}+2\cdot\frac{21}{120}+3\cdot\frac1{120}=\frac{108}{120}=0{,}9.$$
$$E\left(X^2\right)=1\cdot\frac{63}{120}+4\cdot\frac{21}{120}+9\cdot\frac1{120}=\frac{156}{120}=1{,}3.$$
Do đó $V(X)=1{,}3-0{,}81=0{,}49$ và $\sigma(X)=0{,}7$.

Vậy trung bình mỗi lần lấy được $0{,}9$ phế phẩm, với độ lệch chuẩn $0{,}7$. Kết quả $E(X)=0{,}9$ cũng có thể đoán trước: mỗi sản phẩm lấy ra là phế phẩm với xác suất $\frac3{10}$, lấy $3$ sản phẩm nên trung bình $3\cdot\frac3{10}=0{,}9$, nhờ tính chất cộng của kì vọng.
:::

## Các dạng bài thường gặp trong đề thi

Câu biến ngẫu nhiên rời rạc thường đi theo một mẫu quen thuộc: lập bảng phân phối, rồi tính kì vọng, phương sai, hàm phân phối. Bảng phân phối đúng là chìa khoá, nên bạn hãy luôn kiểm tra tổng các xác suất bằng $1$.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Lập bảng phân phối | "gọi $X$ là số...", "lập bảng phân phối" | liệt kê mọi giá trị có thể, tính từng xác suất bằng các công thức ở chương 1 |
| Tìm tham số | bảng có ẩn $a$ | dùng $\sum p_i=1$, và điều kiện $p_i\geq0$ |
| Hàm phân phối | "tìm $F(x)$" | cộng dồn xác suất, viết theo từng khoảng, chú ý quy ước $P(X<x)$ |
| Kì vọng, phương sai của hàm | $E(aX+b)$, $V(2X-3)$ | dùng tính chất, không cần lập bảng mới |
| Bắn hay thử cho đến khi thành công | "cho đến khi", "hết đạn thì thôi" | $X=k$ nghĩa là $k-1$ lần đầu thất bại, lần thứ $k$ thành công (trừ giá trị cuối) |
| Ra quyết định | "nên chọn phương án nào", "nên nhập bao nhiêu" | so sánh kì vọng lợi nhuận; nếu bằng nhau, chọn phương sai nhỏ hơn |

:::example Tìm tham số trong bảng phân phối (đề thi)
Biến ngẫu nhiên $X$ có bảng phân phối

| $X$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|
| $P$ | $0{,}1$ | $a$ | $0{,}3$ | $2a$ |

Tìm $a$, rồi tính $E(X)$, $V(X)$ và $P(X\geq1)$.

**Lời giải.** Tổng xác suất bằng $1$: $0{,}1+a+0{,}3+2a=1$, nên $a=0{,}2$.

$E(X)=-0{,}1+0+0{,}3+2\cdot0{,}4=1$. $E\left(X^2\right)=0{,}1+0+0{,}3+4\cdot0{,}4=2$. Do đó $V(X)=2-1^2=1$.

$P(X\geq1)=0{,}3+0{,}4=0{,}7$.

Vậy $a=0{,}2$, $E(X)=1$, $V(X)=1$ và $P(X\geq1)=0{,}7$.
:::

:::example Bắn cho đến khi trúng (đề thi)
Một xạ thủ có $4$ viên đạn, bắn lần lượt cho đến khi trúng mục tiêu hoặc hết đạn. Xác suất trúng mỗi lần là $0{,}8$, độc lập. Gọi $X$ là số viên đạn đã dùng. Lập bảng phân phối và tính $E(X)$.

**Lời giải.** $X=k$ với $k\leq3$ khi $k-1$ viên đầu trượt và viên thứ $k$ trúng. Riêng $X=4$ khi ba viên đầu đều trượt (viên thứ tư trúng hay trượt cũng đã dùng):
$$P(X=1)=0{,}8,\quad P(X=2)=0{,}2\cdot0{,}8=0{,}16,\quad P(X=3)=0{,}2^2\cdot0{,}8=0{,}032,\quad P(X=4)=0{,}2^3=0{,}008.$$
Kiểm tra tổng: $0{,}8+0{,}16+0{,}032+0{,}008=1$. Do đó
$$E(X)=0{,}8+0{,}32+0{,}096+0{,}032=1{,}248.$$
Vậy trung bình xạ thủ dùng khoảng $1{,}25$ viên. Lỗi hay gặp nhất ở dạng này là viết $P(X=4)=0{,}2^3\cdot0{,}8$, quên rằng viên cuối được bắn bất kể trúng hay trượt.
:::

## Thuật ngữ

:::terms
- biến ngẫu nhiên | random variable
- rời rạc | discrete
- bảng phân phối xác suất | probability distribution table
- hàm phân phối | cumulative distribution function
- kì vọng | expected value (mean)
- phương sai | variance
- độ lệch chuẩn | standard deviation
- mốt | mode
- giá trị trung bình về lâu dài | long-run average
:::

## Tóm tắt

- Bảng phân phối: các giá trị $x_i$ với xác suất $p_i\geq0$, $\sum p_i=1$; hàm phân phối $F(x)=P(X<x)$ là hàm bậc thang.
- $E(X)=\sum x_ip_i$; $E(aX+b)=aE(X)+b$; $E(X+Y)=E(X)+E(Y)$.
- $V(X)=E\left(X^2\right)-(EX)^2$; $V(aX+b)=a^2V(X)$; $\sigma=\sqrt V$.
- Ra quyết định: kì vọng cao hơn là tốt hơn; khi ngang nhau, phương sai nhỏ hơn là ít rủi ro hơn.

## Luyện tập

Sau khi lập bảng phân phối, bạn hãy cộng các xác suất để chắc chắn được $1$ trước khi tính tiếp. Đây là cách tự kiểm tra rẻ nhất và hiệu quả nhất.

:::exercise
Tung một đồng xu cân đối $3$ lần. Gọi $X$ là số lần ngửa. Lập bảng phân phối của $X$, tính $E(X)$ và $V(X)$.

::hint
**Kiến thức:** công thức Bernoulli với $n=3$, $p=\frac12$.

**Gợi ý các bước:**
1. $P(X=k)=C_3^k\left(\frac12\right)^3$.
2. Tính $E(X)$ và $E\left(X^2\right)$.

::solution
$P(X=0)=\frac18$, $P(X=1)=\frac38$, $P(X=2)=\frac38$, $P(X=3)=\frac18$.

$E(X)=\frac{0+3+6+3}8=1{,}5$; $E\left(X^2\right)=\frac{0+3+12+9}8=3$; $V(X)=3-2{,}25=0{,}75$.

**Đáp số.** $E(X)=1{,}5$; $V(X)=0{,}75$.
:::

:::exercise
Biến ngẫu nhiên $X$ nhận các giá trị $1$, $2$, $3$, $4$ với $P(X=k)=ak$. Tìm $a$ và $E(X)$.

::hint
**Kiến thức:** tổng các xác suất bằng $1$.

**Gợi ý các bước:**
1. $a(1+2+3+4)=1$.
2. $E(X)=\sum k\cdot ak$.

::solution
$10a=1$ nên $a=0{,}1$. $E(X)=0{,}1(1+4+9+16)=3$.

**Đáp số.** $a=0{,}1$; $E(X)=3$.
:::

:::exercise
Biết $E(X)=2$ và $V(X)=1{,}5$. Tính $E(2X-3)$, $V(2X-3)$ và $E\left(X^2\right)$.

::hint
**Kiến thức:** tính chất tuyến tính của kì vọng; $V(aX+b)=a^2V(X)$; $V=E\left(X^2\right)-(EX)^2$.

**Gợi ý các bước:**
1. Áp dụng trực tiếp các tính chất.
2. Suy ra $E\left(X^2\right)=V+(EX)^2$.

::solution
$E(2X-3)=2\cdot2-3=1$; $V(2X-3)=4\cdot1{,}5=6$; $E\left(X^2\right)=1{,}5+4=5{,}5$.

**Đáp số.** $1$; $6$; $5{,}5$.
:::

:::exercise
$X$ có bảng phân phối: $P(X=0)=0{,}3$, $P(X=1)=0{,}5$, $P(X=2)=0{,}2$. Viết hàm phân phối $F(x)=P(X<x)$ và tính $P(0{,}5<X\leq2)$.

::hint
**Kiến thức:** $F$ cộng dồn các xác suất của những giá trị nhỏ hơn $x$.

**Gợi ý các bước:**
1. Xét các khoảng $x\leq0$, $0<x\leq1$, $1<x\leq2$, $x>2$.
2. $P(0{,}5<X\leq2)=P(X=1)+P(X=2)$.

::solution
$$F(x)=\begin{cases}0,&x\leq0\\0{,}3,&0<x\leq1\\0{,}8,&1<x\leq2\\1,&x>2\end{cases}$$
$P(0{,}5<X\leq2)=0{,}5+0{,}2=0{,}7$.

**Đáp số.** Như trên; $0{,}7$.
:::

:::exercise
Một hộp có $5$ sản phẩm, trong đó $2$ bị lỗi. Lấy lần lượt từng sản phẩm, không hoàn lại, cho đến khi gặp một sản phẩm tốt. Gọi $X$ là số lần lấy. Lập bảng phân phối và tính $E(X)$.

::hint
**Kiến thức:** công thức nhân với xác suất có điều kiện.

**Gợi ý các bước:**
1. $X$ chỉ nhận $1$, $2$, $3$ vì chỉ có $2$ sản phẩm lỗi.
2. $X=2$: lần đầu lỗi, lần hai tốt.

::solution
$P(X=1)=\frac35$; $P(X=2)=\frac25\cdot\frac34=\frac3{10}$; $P(X=3)=\frac25\cdot\frac14\cdot1=\frac1{10}$. Tổng bằng $1$.

$E(X)=0{,}6+0{,}6+0{,}3=1{,}5$.

**Đáp số.** $E(X)=1{,}5$.
:::

:::exercise
Hai dự án đầu tư có lợi nhuận (triệu đồng) như sau. Dự án $A$: lãi $20$ với xác suất $0{,}6$, lỗ $10$ với xác suất $0{,}4$. Dự án $B$: lãi $10$ với xác suất $0{,}9$, lỗ $5$ với xác suất $0{,}1$. So sánh hai dự án theo kì vọng và độ lệch chuẩn.

::hint
**Kiến thức:** kì vọng đo lợi nhuận trung bình, độ lệch chuẩn đo rủi ro.

**Gợi ý các bước:**
1. Tính $E$ và $E\left(X^2\right)$ cho từng dự án.
2. So sánh.

::solution
Dự án $A$: $E=12-4=8$; $E\left(X^2\right)=240+40=280$; $V=280-64=216$; $\sigma\approx14{,}7$.

Dự án $B$: $E=9-0{,}5=8{,}5$; $E\left(X^2\right)=90+2{,}5=92{,}5$; $V=92{,}5-72{,}25=20{,}25$; $\sigma=4{,}5$.

Dự án $B$ vừa có lợi nhuận trung bình cao hơn, vừa ít rủi ro hơn hẳn, nên tốt hơn theo cả hai tiêu chí.

**Đáp số.** Chọn dự án $B$.
:::

:::exercise
Gọi $X$ nhận giá trị $1$ nếu một biến cố $A$ xảy ra và $0$ nếu không, với $P(A)=p$. Tính $E(X)$ và $V(X)$. Với $p$ bằng bao nhiêu thì $V(X)$ lớn nhất?

::hint
**Kiến thức:** $X^2=X$ khi $X$ chỉ nhận $0$ và $1$.

**Gợi ý các bước:**
1. $E(X)=p$, $E\left(X^2\right)=p$.
2. Tìm giá trị lớn nhất của $p(1-p)$.

::solution
$E(X)=p$ và $V(X)=p-p^2=p(1-p)$. Hàm $p(1-p)$ đạt lớn nhất bằng $\frac14$ tại $p=\frac12$. Nói nôm na: một biến cố "năm ăn năm thua" là khó đoán nhất.

**Đáp số.** $E=p$, $V=p(1-p)$, lớn nhất khi $p=\dfrac12$.
:::

:::exercise
Một công ty bảo hiểm bán hợp đồng một năm với phí $1$ triệu đồng. Nếu người mua gặp tai nạn trong năm (xác suất $0{,}002$), công ty trả $300$ triệu đồng. Tính lợi nhuận kì vọng của công ty trên mỗi hợp đồng.

::hint
**Kiến thức:** lợi nhuận là biến ngẫu nhiên hai giá trị.

**Gợi ý các bước:**
1. Lợi nhuận là $1$ nếu không tai nạn, $1-300$ nếu có.
2. Tính kì vọng.

::solution
$E=1\cdot0{,}998+(1-300)\cdot0{,}002=1-300\cdot0{,}002=0{,}4$ triệu đồng. Công ty lãi trung bình $400$ nghìn đồng mỗi hợp đồng; với hàng chục nghìn hợp đồng, khoản lãi ấy rất ổn định, dù từng hợp đồng riêng lẻ là một ván cược.

**Đáp số.** $0{,}4$ triệu đồng.
:::

:::exercise Vận dụng
Một người bán báo mỗi sáng nhập báo với giá $5$ nghìn đồng một tờ và bán $8$ nghìn đồng một tờ; báo không bán hết bị bỏ. Số tờ khách mua mỗi ngày (tính theo trăm tờ) là $1$, $2$ hoặc $3$ với xác suất lần lượt $0{,}3$; $0{,}5$; $0{,}2$. Người ấy nên nhập $1$, $2$ hay $3$ trăm tờ mỗi ngày để lợi nhuận kì vọng lớn nhất?

::hint
**Kiến thức:** với mỗi mức nhập $q$, lợi nhuận là $8\min(q;D)-5q$ (trăm nghìn đồng), với $D$ là nhu cầu.

**Gợi ý các bước:**
1. Lập bảng lợi nhuận theo $D$ cho từng $q$.
2. Tính kì vọng và so sánh.

::solution
Đơn vị: trăm nghìn đồng.

$q=1$: luôn bán hết, lợi nhuận $3$, kì vọng $3$.

$q=2$: nếu $D=1$, lợi nhuận $8-10=-2$; nếu $D\geq2$, lợi nhuận $16-10=6$. Kì vọng $0{,}3\cdot(-2)+0{,}7\cdot6=3{,}6$.

$q=3$: lợi nhuận $-7$, $1$, $9$ khi $D=1,2,3$. Kì vọng $-2{,}1+0{,}5+1{,}8=0{,}2$.

Nhập $2$ trăm tờ cho lợi nhuận kì vọng lớn nhất, $360$ nghìn đồng mỗi ngày. Đây là phiên bản nhỏ của "bài toán người bán báo", một mô hình kinh điển trong quản lí hàng tồn kho.

**Đáp số.** Nhập $2$ trăm tờ.
:::

:::exercise Thử thách
Tung một đồng xu cân đối cho đến khi được mặt ngửa thì dừng. Gọi $X$ là số lần tung. Tính $E(X)$.

::hint
**Kiến thức:** $P(X=k)=\left(\frac12\right)^k$; tổng $\sum_{k\geq1}kx^{k-1}=\frac1{(1-x)^2}$ với $|x|<1$.

**Gợi ý các bước:**
1. Viết $E(X)=\sum_{k\geq1}k\left(\frac12\right)^k$.
2. Dùng công thức tổng với $x=\frac12$.

::solution
$P(X=k)=\left(\frac12\right)^{k-1}\cdot\frac12=\left(\frac12\right)^k$. Do đó
$$E(X)=\sum_{k=1}^\infty k\left(\frac12\right)^k=\frac12\sum_{k=1}^\infty k\left(\frac12\right)^{k-1}=\frac12\cdot\frac{1}{\left(1-\frac12\right)^2}=2.$$
Trung bình cần $2$ lần tung. Tổng quát, nếu mỗi lần thành công với xác suất $p$ thì trung bình cần $\frac1p$ lần, một kết quả rất dễ nhớ.

**Đáp số.** $E(X)=2$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với biến ngẫu nhiên rời rạc, tổng các xác suất trong bảng phân phối bằng
A. $0$.
B. $1$.
C. $E(X)$.
D. tuỳ từng biến.
::key B
Các giá trị của $X$ tạo thành một hệ đầy đủ, nên tổng xác suất bằng $1$.

::mc TH
Biết $V(X)=4$. Khi đó $V(-3X+5)$ bằng
A. $-7$.
B. $12$.
C. $36$.
D. $41$.
::key C
$V(aX+b)=a^2V(X)=9\cdot4=36$; hằng số $5$ không ảnh hưởng.

::mc TH
$X$ nhận các giá trị $0$, $1$, $2$ với xác suất $0{,}2$; $0{,}5$; $0{,}3$. Khi đó $E(X)$ bằng
A. $1{,}1$.
B. $1$.
C. $0{,}5$.
D. $1{,}3$.
::key A
$0+0{,}5+0{,}6=1{,}1$.

::mc VD
Với $X$ như câu trên, $V(X)$ bằng
A. $0{,}39$.
B. $0{,}49$.
C. $1{,}7$.
D. $0{,}59$.
::key B
$E\left(X^2\right)=0{,}5+1{,}2=1{,}7$; $V=1{,}7-1{,}21=0{,}49$.

::tf NB TH TH VD
Một vòng quay may mắn cho phần thưởng $X$ (nghìn đồng): $0$ với xác suất $0{,}7$; $20$ với xác suất $0{,}25$; $100$ với xác suất $0{,}05$. Mỗi lượt quay tốn $12$ nghìn đồng. Xét tính đúng sai của các mệnh đề sau:
a) Mốt của $X$ là $0$.
b) $E(X)=10$.
c) Về lâu dài, người chơi lời trung bình mỗi lượt.
d) $P(X>0)=0{,}3$.
::key Đ Đ S Đ
a) Đúng: $0$ có xác suất lớn nhất. b) Đúng: $5+5=10$. c) Sai: $E(X)-12=-2<0$, người chơi lỗ trung bình $2$ nghìn đồng mỗi lượt. d) Đúng: $0{,}25+0{,}05$.

::sa TH
$X$ nhận các giá trị $1$, $2$, $3$ với xác suất $0{,}5$; $0{,}3$; $0{,}2$. Tính $E\left(X^2\right)$.
::key 3,5
$0{,}5+1{,}2+1{,}8=3{,}5$.

::sa VD
Một hộp có $4$ bi đỏ và $2$ bi xanh. Lấy ngẫu nhiên $2$ bi. Gọi $X$ là số bi xanh lấy được. Tính $E(X)$ (làm tròn đến hàng phần trăm).
::key 0,67
Mỗi bi lấy ra là bi xanh với xác suất $\frac26$, nên $E(X)=2\cdot\frac13\approx0{,}67$. Hoặc tính từ bảng: $P(X=1)=\frac8{15}$, $P(X=2)=\frac1{15}$, $E=\frac{10}{15}$.
:::
