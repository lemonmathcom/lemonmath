---
title: "Thống kê: phân bố nhị thức và phân bố chuẩn"
description: "A-level Statistics: xác suất nhị thức, kì vọng và phương sai, phân bố chuẩn, chuẩn hoá, tìm kì vọng hoặc độ lệch chuẩn chưa biết."
minutes: 45
---

:::goals
- Nhận ra khi nào dùng được mô hình nhị thức và tính xác suất nhị thức.
- Dùng kì vọng $np$ và phương sai $np(1-p)$ của phân bố nhị thức.
- Chuẩn hoá một biến chuẩn và tính xác suất bằng $Z=\dfrac{X-\mu}{\sigma}$.
- Đi ngược từ một xác suất để tìm một giá trị, một kì vọng hay một độ lệch chuẩn.
:::

Gói hạt giống ghi rằng 85% số hạt sẽ nảy mầm. Bạn gieo mười hai hạt. Liệu có ít nhất mười hạt mọc lên không? Một nhà máy đóng túi bột mì 500 g, nhưng không có cái máy nào hoàn hảo. Bao nhiêu túi nhẹ hơn mức cần có? Câu hỏi thứ nhất là đếm số lần thành công; câu thứ hai là đo một đại lượng thay đổi liên tục. Đó là hai phân bố mà phần Statistics của A-level dựa vào nhiều nhất: phân bố nhị thức và phân bố chuẩn. Gần như đề thống kê nào cũng có câu hỏi về chúng, và chúng hay đi cùng nhau, chẳng hạn khi một xác suất của phân bố chuẩn trở thành số $p$ của một mô hình nhị thức.

## Phân bố nhị thức

:::theorem Mô hình nhị thức
Nếu có $n$ phép thử độc lập, mỗi phép thử có cùng xác suất thành công $p$, và $X$ là số lần thành công, thì $X\sim\mathrm{B}(n, p)$ và
$$\mathrm{P}(X=r)=\binom{n}{r}p^r(1-p)^{n-r},\quad r=0, 1, \ldots, n.$$
Kì vọng là $\mathrm{E}(X)=np$ và phương sai là $\mathrm{Var}(X)=np(1-p)$.
:::

Công thức này từ đâu ra? Một thứ tự cụ thể gồm $r$ lần thành công và $n-r$ lần thất bại có xác suất $p^r(1-p)^{n-r}$, và có $\binom{n}{r}$ thứ tự như vậy. Khi đề hỏi "nêu một giả thiết", câu trả lời nằm ở chính mô hình này: các phép thử phải độc lập và $p$ phải không đổi.

:::example Đúng bằng và không quá
Biến ngẫu nhiên $X$ có phân bố $\mathrm{B}(10; 0{,}3)$. Tính, làm tròn đến 4 chữ số thập phân:
a) $\mathrm{P}(X=3)$; [2 marks]
b) $\mathrm{P}(X\le2)$. [3 marks]

**Lời giải.** a) $\mathrm{P}(X=3)=\binom{10}{3}(0{,}3)^3(0{,}7)^7=120\cdot0{,}027\cdot0{,}0823543\approx0{,}2668$.

b) $\mathrm{P}(X\le2)=\mathrm{P}(X=0)+\mathrm{P}(X=1)+\mathrm{P}(X=2)$.

Ta có $\mathrm{P}(X=0)=0{,}7^{10}\approx0{,}0282$, $\mathrm{P}(X=1)=10\cdot0{,}3\cdot0{,}7^9\approx0{,}1211$ và $\mathrm{P}(X=2)=45\cdot0{,}3^2\cdot0{,}7^8\approx0{,}2335$.

Vậy $\mathrm{P}(X\le2)\approx0{,}3828$ (hàm tích luỹ trên máy tính cũng cho $0{,}3828$).
:::

:::example Từ kì vọng và phương sai tìm lại n và p
Biến ngẫu nhiên $X\sim\mathrm{B}(n, p)$ có kì vọng $6$ và phương sai $4{,}2$. Tìm $n$ và $p$. [3 marks]

**Lời giải.** Ta có $np=6$ và $np(1-p)=4{,}2$.

Chia phương trình thứ hai cho phương trình thứ nhất: $1-p=\dfrac{4{,}2}{6}=0{,}7$, nên $p=0{,}3$.

Suy ra $n=\dfrac{6}{0{,}3}=20$.

Vậy $n=20$ và $p=0{,}3$.
:::

## Phân bố chuẩn

Chiều cao, khối lượng hay thời gian phản xạ không đến theo từng số nguyên. Chúng trải ra quanh một tâm theo hình quả chuông, và ta mô hình hoá chúng bởi $X\sim\mathrm{N}\left(\mu, \sigma^2\right)$. Để ý rằng số thứ hai là **phương sai**: $\mathrm{N}(20, 4)$ có độ lệch chuẩn bằng $2$, không phải $4$.

Mọi phân bố chuẩn đều là phân bố chuẩn tắc $Z\sim\mathrm{N}(0, 1)$ được kéo giãn và tịnh tiến, nên ta có thể đưa mọi câu hỏi về $Z$:
$$Z=\frac{X-\mu}{\sigma},\qquad \mathrm{P}(X<a)=\Phi\left(\frac{a-\mu}{\sigma}\right).$$
Đường cong đối xứng qua $\mu$, nên $\Phi(-z)=1-\Phi(z)$.

:::example Chiều cao học sinh
Chiều cao (cm) của học sinh một trường được mô hình hoá bởi $X\sim\mathrm{N}\left(165, 8^2\right)$. Tính:
a) xác suất một học sinh cao hơn $175$ cm; [3 marks]
b) xác suất chiều cao của một học sinh nằm giữa $155$ cm và $175$ cm. [2 marks]

**Lời giải.** a) Chuẩn hoá: $z=\dfrac{175-165}{8}=1{,}25$. Khi đó $\mathrm{P}(X>175)=1-\Phi(1{,}25)=1-0{,}8944=0{,}1056$.

b) Với $155$ cm, $z=\dfrac{155-165}{8}=-1{,}25$. Theo tính đối xứng,
$$\mathrm{P}(155<X<175)=\Phi(1{,}25)-\Phi(-1{,}25)=0{,}8944-0{,}1056=0{,}7887$$
(làm tròn đến 4 chữ số thập phân, dùng giá trị chưa làm tròn).

Vậy khoảng $10{,}6\%$ học sinh cao hơn $175$ cm và khoảng $78{,}9\%$ học sinh cao từ $155$ cm đến $175$ cm.
:::

:::graph Đường cong của $\mathrm{N}\left(165, 8^2\right)$: phần tô màu là $\mathrm{P}(X>175)$
alt: Một đường cong hình quả chuông có tâm tại 165, phần bên phải 175 được tô màu
x: 135..195
y: 0..0.06
shape: free
plot: 0.0499*e^(-((x-165)^2)/128)
fill: 0.0499*e^(-((x-165)^2)/128) ; 0 ; 175..195
vline: 165 ; dashed
label: (180, 0.02) "P(X > 175)"
:::

## Đi ngược từ xác suất

Có khi đề cho sẵn xác suất và thiếu một thứ khác. Khi đó ta tra ngược: tìm $z$ sao cho $\Phi(z)$ bằng xác suất đã cho, rồi giải $\dfrac{a-\mu}{\sigma}=z$ để tìm đại lượng chưa biết. Hai đại lượng chưa biết thì cần hai phương trình như vậy.

:::example Độ lệch chuẩn chưa biết
Biến ngẫu nhiên $X\sim\mathrm{N}\left(50, \sigma^2\right)$ và $\mathrm{P}(X<56)=0{,}9$. Tìm $\sigma$. [4 marks]

**Lời giải.** $\Phi(z)=0{,}9$ cho $z=1{,}2816$.

Do đó $\dfrac{56-50}{\sigma}=1{,}2816$, suy ra $\sigma=\dfrac{6}{1{,}2816}\approx4{,}68$.

Vậy $\sigma\approx4{,}68$.
:::

:::warning Những cái bẫy thường gặp
- **Phương sai hay độ lệch chuẩn?** $\mathrm{N}(20, 4)$ nghĩa là $\sigma=2$.
- **"Ít nhất" trong phân bố nhị thức.** $\mathrm{P}(X\ge3)=1-\mathrm{P}(X\le2)$, không phải $1-\mathrm{P}(X\le3)$.
- **Lấy nhầm phía.** Hãy vẽ quả chuông và tô phần cần tính trước khi lấy $1$ trừ đi.
- **Dấu của $z$.** Giá trị nhỏ hơn kì vọng cho $z$ âm; với $\mathrm{P}(X<a)=0{,}1$ thì $z=-1{,}2816$.
- **Làm tròn quá sớm.** Giữ $z$ đến 4 chữ số thập phân và chỉ làm tròn kết quả cuối.
Nếu bạn mắc một trong những lỗi này, bạn không hề đơn độc đâu. Quay lại với hạt giống và túi bột: một bên là đếm, một bên là đo, và điều đó cho bạn biết nên dùng phân bố nào.
:::

:::tip Để máy tính làm phần số, nhưng hãy viết phần thiết lập
Phần lớn máy tính dùng ở A-level có sẵn chức năng tính xác suất nhị thức và chuẩn. Cứ dùng, nhưng hãy viết phân bố và xác suất cần tìm, chẳng hạn $X\sim\mathrm{B}(12; 0{,}85)$, $\mathrm{P}(X\ge10)$, trước khi ghi con số. Điểm phương pháp nằm ở phần thiết lập, nên lỡ bấm sai một phím bạn chỉ mất điểm đáp số.
:::

:::terms
- phân bố nhị thức | binomial distribution
- phép thử, thành công, độc lập | trial, success, independent
- kì vọng, phương sai, độ lệch chuẩn | mean, variance, standard deviation
- xác suất tích luỹ | cumulative probability
- phân bố chuẩn | normal distribution
- chuẩn hoá, phân bố chuẩn tắc | standardise, standard normal
- tra ngược bảng phân bố chuẩn | inverse normal
- mô hình, giả thiết | model, assumption
:::

Chọn đúng phân bố là bước quyết định trong mỗi bài thống kê. Bạn viết rõ phân bố và các tham số trước khi bấm máy, như vậy giám khảo thấy được cách nghĩ của bạn.

## Bài tập tương tự

:::exercise Một xác suất nhị thức
Biến ngẫu nhiên $X\sim\mathrm{B}(8; 0{,}25)$. Tính, làm tròn đến 4 chữ số thập phân:
a) $\mathrm{P}(X=2)$; [2 marks]
b) $\mathrm{P}(X\ge1)$. [2 marks]

::hint
**Kiến thức:** $\mathrm{P}(X\ge1)=1-\mathrm{P}(X=0)$.

::solution
a) $\mathrm{P}(X=2)=\dbinom{8}{2}(0{,}25)^2(0{,}75)^6=28\cdot0{,}0625\cdot0{,}1779785\ldots\approx0{,}3115$.

b) $\mathrm{P}(X=0)=0{,}75^8\approx0{,}1001$, nên
$$\mathrm{P}(X\ge1)=1-0{,}75^8\approx0{,}8999.$$

Vậy $\mathrm{P}(X=2)\approx0{,}3115$ và $\mathrm{P}(X\ge1)\approx0{,}8999$.

**Đáp số.** a) $0{,}3115$; b) $0{,}8999$.
:::

:::exercise Tìm n từ kì vọng
Biến ngẫu nhiên $X\sim\mathrm{B}(n; 0{,}4)$ có kì vọng $8$. Tìm $n$, phương sai và độ lệch chuẩn của $X$. [3 marks]

::hint
**Kiến thức:** $np=8$, rồi $\mathrm{Var}(X)=np(1-p)$.

::solution
Từ $np=8$ với $p=0{,}4$ ta có $n=\dfrac{8}{0{,}4}=20$.

Phương sai là $np(1-p)=20\cdot0{,}4\cdot0{,}6=4{,}8$.

Độ lệch chuẩn là $\sqrt{4{,}8}\approx2{,}19$.

Vậy $n=20$, $\mathrm{Var}(X)=4{,}8$ và độ lệch chuẩn khoảng $2{,}19$.

**Đáp số.** $n=20$; $4{,}8$; $2{,}19$.
:::

:::exercise Hai xác suất của phân bố chuẩn
Biến ngẫu nhiên $X\sim\mathrm{N}\left(30, 4^2\right)$. Tính:
a) $\mathrm{P}(X<35)$; [2 marks]
b) $\mathrm{P}(26<X<35)$. [3 marks]

::hint
**Kiến thức:** các giá trị $z$ là $\dfrac{35-30}{4}=1{,}25$ và $\dfrac{26-30}{4}=-1$.

::solution
a) $z=\dfrac{35-30}{4}=1{,}25$, nên $\mathrm{P}(X<35)=\Phi(1{,}25)=0{,}8944$.

b) Với $26$: $z=\dfrac{26-30}{4}=-1$, và $\Phi(-1)=1-\Phi(1)=1-0{,}8413=0{,}1587$. Suy ra
$$\mathrm{P}(26<X<35)=0{,}8944-0{,}1587=0{,}7357.$$

Vậy $\mathrm{P}(X<35)=0{,}8944$ và $\mathrm{P}(26<X<35)=0{,}7357$.

**Đáp số.** a) $0{,}8944$; b) $0{,}7357$.
:::

:::exercise Kì vọng chưa biết
Biến ngẫu nhiên $X\sim\mathrm{N}\left(\mu, 5^2\right)$ và $\mathrm{P}(X>80)=0{,}0228$. Tìm $\mu$. [4 marks]

::hint
**Kiến thức:** $\Phi(z)=1-0{,}0228=0{,}9772$ cho $z\approx2{,}000$.

::solution
Ta có $\mathrm{P}(X<80)=1-0{,}0228=0{,}9772$, nên $\Phi\left(\dfrac{80-\mu}{5}\right)=0{,}9772$.

Tra ngược bảng phân bố chuẩn: $\dfrac{80-\mu}{5}=1{,}9991\approx2{,}00$.

Suy ra $80-\mu=5\cdot1{,}9991\approx10{,}0$, nên $\mu\approx70{,}0$.

Vậy kì vọng là $\mu\approx70$.

**Đáp số.** $\mu\approx70$.
:::

:::exercise Nhóm 5% cao nhất
Điểm một bài kiểm tra được mô hình hoá bởi $X\sim\mathrm{N}\left(100, 15^2\right)$. Tìm điểm số $a$ sao cho chỉ $5\%$ thí sinh có điểm cao hơn $a$. [3 marks]

::hint
**Kiến thức:** $\mathrm{P}(X<a)=0{,}95$ cho $z=1{,}6449$.

::solution
Ta cần $\mathrm{P}(X>a)=0{,}05$, tức là $\mathrm{P}(X<a)=0{,}95$.

Tra ngược bảng phân bố chuẩn: $\dfrac{a-100}{15}=1{,}6449$.

Suy ra $a=100+15\cdot1{,}6449\approx124{,}7$.

Vậy chỉ $5\%$ thí sinh có điểm cao hơn khoảng $124{,}7$.

**Đáp số.** $a\approx124{,}7$.
:::

## Bài tập vận dụng

:::exercise Khay hạt giống
Gói hạt giống ghi rằng mỗi hạt nảy mầm với xác suất $0{,}85$, độc lập với các hạt khác. Người ta gieo mười hai hạt.
a) Nêu một phân bố phù hợp cho số hạt nảy mầm. [1 mark]
b) Tính xác suất có ít nhất $10$ hạt nảy mầm. [4 marks]

::hint
**Kiến thức:** $\mathrm{P}(X\ge10)=\mathrm{P}(X=10)+\mathrm{P}(X=11)+\mathrm{P}(X=12)$.

::solution
a) Gọi $X$ là số hạt nảy mầm. Các hạt nảy mầm độc lập, mỗi hạt với xác suất $0{,}85$, nên $X\sim\mathrm{B}(12; 0{,}85)$.

b) Ta có
- $\mathrm{P}(X=10)=\dbinom{12}{10}(0{,}85)^{10}(0{,}15)^2\approx0{,}2924$;
- $\mathrm{P}(X=11)=\dbinom{12}{11}(0{,}85)^{11}(0{,}15)\approx0{,}3012$;
- $\mathrm{P}(X=12)=(0{,}85)^{12}\approx0{,}1422$.

Cộng lại, $\mathrm{P}(X\ge10)\approx0{,}7358$ (hàm tích luỹ trên máy tính cũng cho $0{,}7358$).

Vậy xác suất có ít nhất $10$ hạt nảy mầm khoảng $0{,}736$.

**Đáp số.** a) $\mathrm{B}(12; 0{,}85)$; b) $0{,}7358$.
:::

:::exercise Đoán mò khi làm bài
Một bài kiểm tra có $20$ câu trắc nghiệm, mỗi câu $4$ phương án và chỉ một phương án đúng. Một học sinh chọn ngẫu nhiên đáp án cho mọi câu.
a) Tìm số câu đúng kì vọng. [1 mark]
b) Tính xác suất học sinh đó đúng ít nhất $8$ câu. [3 marks]

::hint
**Kiến thức:** $X\sim\mathrm{B}(20; 0{,}25)$ và $\mathrm{P}(X\ge8)=1-\mathrm{P}(X\le7)$.

::solution
Gọi $X$ là số câu trả lời đúng. Mỗi lần đoán đúng với xác suất $\dfrac14$, độc lập với nhau, nên $X\sim\mathrm{B}(20; 0{,}25)$.

a) $\mathrm{E}(X)=np=20\cdot0{,}25=5$.

b) Theo hàm tích luỹ, $\mathrm{P}(X\le7)\approx0{,}8982$. Suy ra
$$\mathrm{P}(X\ge8)=1-\mathrm{P}(X\le7)\approx1-0{,}8982=0{,}1018.$$

Vậy một học sinh đoán mò có thể kì vọng đúng $5$ câu, và xác suất đúng từ $8$ câu trở lên khoảng $0{,}102$.

**Đáp số.** a) $5$; b) $0{,}1018$.
:::

:::exercise Những túi bột mì
Khối lượng bột (gam) trong một túi được mô hình hoá bởi $\mathrm{N}\left(500, \sigma^2\right)$. Người ta thấy $2{,}5\%$ số túi có ít hơn $490$ g.
a) Tìm $\sigma$. [3 marks]
b) Tìm tỉ lệ số túi chứa nhiều hơn $505$ g. [3 marks]

::hint
**Kiến thức:** $\Phi(z)=0{,}025$ cho $z=-1{,}96$.

::solution
Gọi $X$ (g) là khối lượng bột trong một túi, $X\sim\mathrm{N}\left(500, \sigma^2\right)$.

a) $\mathrm{P}(X<490)=0{,}025$, nên $\dfrac{490-500}{\sigma}=-1{,}96$. Suy ra $\sigma=\dfrac{10}{1{,}96}\approx5{,}10$ g.

b) $z=\dfrac{505-500}{5{,}102}\approx0{,}98$, nên
$$\mathrm{P}(X>505)=1-\Phi(0{,}98)\approx1-0{,}8365=0{,}1635.$$

Vậy $\sigma\approx5{,}10$ g, và khoảng $16{,}4\%$ số túi chứa nhiều hơn $505$ g.

**Đáp số.** a) $\sigma\approx5{,}10$ g; b) $0{,}1635$.
:::

:::exercise Những thanh kim loại đạt chuẩn
Chiều dài (cm) của một thanh kim loại được mô hình hoá bởi $\mathrm{N}\left(12; 0{,}3^2\right)$. Một thanh đạt chuẩn nếu dài từ $11{,}5$ cm đến $12{,}5$ cm.
a) Tính xác suất một thanh đạt chuẩn. [3 marks]
b) Một hộp có $10$ thanh, độc lập với nhau. Tính xác suất mọi thanh trong hộp đều đạt chuẩn. [2 marks]

::hint
**Kiến thức:** $z=\pm\dfrac{0{,}5}{0{,}3}=\pm1{,}6667$; sau đó dùng $\mathrm{B}(10, p)$ với $\mathrm{P}(X=10)=p^{10}$.

::solution
Gọi $L$ (cm) là chiều dài một thanh, $L\sim\mathrm{N}\left(12; 0{,}3^2\right)$.

a) Hai giới hạn cho $z=\dfrac{12{,}5-12}{0{,}3}=1{,}6667$ và $z=-1{,}6667$. Suy ra
$$p=\mathrm{P}(11{,}5<L<12{,}5)=2\Phi(1{,}6667)-1\approx0{,}9044.$$

b) Số thanh đạt chuẩn trong hộp là $X\sim\mathrm{B}(10; 0{,}9044)$, nên
$$\mathrm{P}(X=10)=0{,}9044^{10}\approx0{,}366.$$

Vậy một thanh đạt chuẩn với xác suất khoảng $0{,}904$, và cả mười thanh trong hộp đều đạt chuẩn với xác suất khoảng $0{,}366$.

**Đáp số.** a) $0{,}9044$; b) $0{,}366$.
:::

:::exercise Thử thách: hai đại lượng chưa biết
Biến ngẫu nhiên $X\sim\mathrm{N}\left(\mu, \sigma^2\right)$ thoả mãn $\mathrm{P}(X<20)=0{,}1$ và $\mathrm{P}(X>40)=0{,}2$. Tìm $\mu$ và $\sigma$. [6 marks]

::hint
**Kiến thức:** $\Phi^{-1}(0{,}1)=-1{,}2816$ và $\Phi^{-1}(0{,}8)=0{,}8416$.

**Các bước:**
1. Viết $\dfrac{20-\mu}{\sigma}=-1{,}2816$ và $\dfrac{40-\mu}{\sigma}=0{,}8416$.
2. Trừ hai phương trình để tìm $\sigma$, rồi tìm $\mu$.

::solution
Từ $\mathrm{P}(X<20)=0{,}1$: $\dfrac{20-\mu}{\sigma}=-1{,}2816$, tức là $20-\mu=-1{,}2816\sigma$.

Từ $\mathrm{P}(X>40)=0{,}2$ ta có $\mathrm{P}(X<40)=0{,}8$: $\dfrac{40-\mu}{\sigma}=0{,}8416$, tức là $40-\mu=0{,}8416\sigma$.

Trừ phương trình thứ nhất khỏi phương trình thứ hai: $20=2{,}1232\sigma$, nên $\sigma\approx9{,}42$.

Khi đó $\mu=20+1{,}2816\sigma\approx20+1{,}2816\cdot9{,}420\approx32{,}1$.

Vậy $\mu\approx32{,}1$ và $\sigma\approx9{,}42$.

**Đáp số.** $\mu\approx32{,}1$; $\sigma\approx9{,}42$.
:::

:::quiz
::mc TH
Biến ngẫu nhiên $X\sim\mathrm{B}(5; 0{,}5)$. Tính $\mathrm{P}(X=5)$.
A. $0{,}5$
B. $0{,}15625$
C. $0{,}03125$
D. $0{,}3125$
::key C
$\mathrm{P}(X=5)=0{,}5^5=\dfrac{1}{32}=0{,}03125$.

::mc NB
Biến ngẫu nhiên $X\sim\mathrm{B}(30; 0{,}2)$. $\mathrm{Var}(X)$ bằng
A. $6$
B. $2{,}19$
C. $0{,}16$
D. $4{,}8$
::key D
$np(1-p)=30\cdot0{,}2\cdot0{,}8=4{,}8$.

::mc VD
Biến ngẫu nhiên $X\sim\mathrm{N}(20, 4)$. Tính $\mathrm{P}(X>24)$.
A. $0{,}0228$
B. $0{,}1587$
C. $0{,}9772$
D. $0{,}3085$
::key A
Phương sai là $4$ nên $\sigma=2$ và $z=\dfrac{24-20}{2}=2$; $1-\Phi(2)=0{,}0228$.

::mc NB
Điều kiện nào cần có để dùng mô hình nhị thức $\mathrm{B}(n, p)$?
A. Các phép thử phụ thuộc nhau.
B. Mỗi phép thử có cùng xác suất thành công.
C. Số phép thử không cố định.
D. Mỗi phép thử có nhiều hơn hai kết quả.
::key B
Mô hình nhị thức cần một số cố định các phép thử độc lập, mỗi phép thử có cùng xác suất thành công.

::tf NB TH TH VD
Biến ngẫu nhiên $X\sim\mathrm{N}\left(50, 10^2\right)$. Xét tính đúng sai của các mệnh đề sau:
a) $\mathrm{P}(X<50)=0{,}5$.
b) $\mathrm{P}(40<X<60)\approx0{,}683$.
c) $\mathrm{P}(X>70)=\mathrm{P}(Z>2)$.
d) $\mathrm{P}(X>60)=0{,}3413$.
::key T T T F
a) Đúng do tính đối xứng. b) Đúng: $\Phi(1)-\Phi(-1)\approx0{,}683$. c) Đúng: $\dfrac{70-50}{10}=2$. d) Sai: $\mathrm{P}(X>60)=1-\Phi(1)\approx0{,}1587$.

::sa NB
Biến ngẫu nhiên $X\sim\mathrm{B}(12; 0{,}5)$. Tính $\mathrm{E}(X)$.
::key 6
$np=12\cdot0{,}5=6$.

::sa TH
Với $X\sim\mathrm{N}\left(40, 5^2\right)$, tìm giá trị $z$ ứng với $x=52$.
::key 2,4
$z=\dfrac{52-40}{5}=2{,}4$.
:::
