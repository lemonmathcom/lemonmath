---
title: Các phân phối xác suất thường gặp
description: Phân phối nhị thức, Poisson, siêu bội, đều, mũ và chuẩn; chuẩn hoá và tra bảng, quy tắc 3 sigma, xấp xỉ nhị thức bằng Poisson và bằng phân phối chuẩn.
minutes: 60
---

:::goals
- Nhận ra phân phối nhị thức, Poisson, siêu bội, đều, mũ và chuẩn từ cách mô tả một tình huống.
- Nhớ và dùng được kì vọng, phương sai của từng phân phối mà không cần tính lại.
- Chuẩn hoá biến chuẩn và tra hàm phân phối chuẩn tắc $\Phi$ để tính xác suất, tìm phân vị.
- Biết khi nào xấp xỉ nhị thức bằng Poisson, khi nào bằng phân phối chuẩn.
:::

Hai bài trước dạy bạn cách làm việc với một biến ngẫu nhiên bất kì. Tin vui là trong thực tế, phần lớn các biến ngẫu nhiên ta gặp chỉ thuộc vài "họ" quen thuộc. Số phế phẩm trong một lô hàng gần như luôn là nhị thức, số cuộc gọi đến tổng đài trong một phút thường là Poisson, còn chiều cao, cân nặng, sai số đo đạc hay điểm thi thì xấp xỉ chuẩn.

Nhận ra đúng họ phân phối là một nửa lời giải: khi đã biết $X$ có phân phối nào, kì vọng, phương sai và mọi xác suất đều có sẵn công thức. Bài này là "bộ sưu tập" bạn sẽ dùng suốt phần còn lại của học phần, đặc biệt là phân phối chuẩn, nền móng của toàn bộ phần thống kê.

:::note Bài này trong đề cương
Ứng với phần các phân phối xác suất thông dụng ở chương 2 của học phần Xác suất thống kê; ở MIT thuộc 18.05.
:::

## Phân phối nhị thức, Poisson và siêu bội

**Phân phối nhị thức** $B(n;p)$: $X$ là số lần thành công trong $n$ phép thử Bernoulli độc lập, mỗi lần thành công với xác suất $p$.
$$P(X=k)=C_n^kp^kq^{n-k},\qquad E(X)=np,\qquad V(X)=npq,\qquad q=1-p.$$

**Phân phối Poisson** $\mathcal P(\lambda)$: $X$ là số lần một sự kiện hiếm xảy ra trong một khoảng thời gian hay không gian cố định, khi trung bình xảy ra $\lambda$ lần. Ví dụ: số cuộc gọi trong một phút, số lỗi in trên một trang, số tai nạn ở một ngã tư trong một tháng.
$$P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!},\quad k=0,1,2,\dots,\qquad E(X)=V(X)=\lambda.$$
Khi $n$ lớn, $p$ nhỏ (thường $n\geq50$, $np\leq5$), $B(n;p)$ xấp xỉ tốt bởi $\mathcal P(np)$.

**Phân phối siêu bội**: lấy không hoàn lại $n$ phần tử từ một tập $N$ phần tử, trong đó có $M$ phần tử "đặc biệt"; $X$ là số phần tử đặc biệt lấy được.
$$P(X=k)=\frac{C_M^kC_{N-M}^{n-k}}{C_N^n},\qquad E(X)=n\frac MN.$$
Ví dụ số phế phẩm ở bài biến ngẫu nhiên rời rạc chính là siêu bội. Khi $N$ rất lớn so với $n$, lấy có hoàn lại hay không gần như như nhau, và siêu bội xấp xỉ nhị thức $B\left(n;\frac MN\right)$.

:::example Phân phối nhị thức trong kiểm tra chất lượng
Một máy sản xuất sản phẩm với tỉ lệ phế phẩm $5\%$, các sản phẩm độc lập với nhau. Lấy $20$ sản phẩm. Tính xác suất có nhiều nhất một phế phẩm, và kì vọng, phương sai của số phế phẩm.

**Lời giải.** Số phế phẩm $X\sim B(20;0{,}05)$. Do đó
$$P(X\leq1)=0{,}95^{20}+20\cdot0{,}05\cdot0{,}95^{19}\approx0{,}358+0{,}377=0{,}736.$$
$E(X)=20\cdot0{,}05=1$ và $V(X)=20\cdot0{,}05\cdot0{,}95=0{,}95$.

Vậy khoảng $73{,}6\%$ số lần lấy mẫu có nhiều nhất một phế phẩm, và trung bình mỗi mẫu có $1$ phế phẩm.
:::

:::example Cuộc gọi đến tổng đài
Một tổng đài nhận trung bình $3$ cuộc gọi mỗi phút. Giả sử số cuộc gọi có phân phối Poisson. Tính xác suất trong một phút không có cuộc gọi nào, và xác suất có ít nhất $2$ cuộc gọi.

**Lời giải.** $X\sim\mathcal P(3)$. Ta có $P(X=0)=e^{-3}\approx0{,}050$. Biến cố đối của "ít nhất hai" là "không hoặc một":
$$P(X\geq2)=1-e^{-3}\left(1+3\right)=1-4e^{-3}\approx0{,}801.$$
Vậy chỉ khoảng $5\%$ số phút tổng đài rảnh hoàn toàn, còn khoảng $80\%$ số phút có từ hai cuộc gọi trở lên. Những con số này giúp nhà quản lí quyết định cần bao nhiêu nhân viên trực.
:::

## Phân phối đều và phân phối mũ

**Phân phối đều** $U(a;b)$: mọi điểm trong $[a;b]$ có khả năng như nhau, $f(x)=\frac1{b-a}$ trên $[a;b]$.
$$E(X)=\frac{a+b}2,\qquad V(X)=\frac{(b-a)^2}{12}.$$

**Phân phối mũ** $\operatorname{Exp}(\lambda)$: thời gian chờ đến khi một sự kiện xảy ra, khi sự kiện đến "ngẫu nhiên đều đặn" với tốc độ $\lambda$ lần trên một đơn vị thời gian. Hàm mật độ $f(x)=\lambda e^{-\lambda x}$ với $x\geq0$.
$$P(X>x)=e^{-\lambda x},\qquad E(X)=\frac1\lambda,\qquad V(X)=\frac1{\lambda^2}.$$
Phân phối mũ có tính **không nhớ**: $P(X>s+t\mid X>s)=P(X>t)$. Một bóng đèn có tuổi thọ phân phối mũ mà đã dùng $1000$ giờ thì "tốt như mới". Phân phối mũ và Poisson là hai mặt của cùng một hiện tượng: nếu số cuộc gọi mỗi phút là $\mathcal P(\lambda)$ thì thời gian giữa hai cuộc gọi là $\operatorname{Exp}(\lambda)$.

## Phân phối chuẩn

**Phân phối chuẩn** $N\left(\mu;\sigma^2\right)$ có hàm mật độ hình chuông
$$f(x)=\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}},\qquad E(X)=\mu,\qquad V(X)=\sigma^2.$$
Đồ thị đối xứng qua $x=\mu$, và $\sigma$ càng lớn thì chuông càng thấp và rộng. Phân phối chuẩn xuất hiện ở khắp nơi vì một lí do sâu sắc mà bạn sẽ học ở bài định lí giới hạn trung tâm: tổng của nhiều yếu tố ngẫu nhiên nhỏ, độc lập luôn xấp xỉ chuẩn.

Tích phân của $f$ không tính được bằng hàm sơ cấp, nên ta **chuẩn hoá** rồi tra bảng. Nếu $X\sim N\left(\mu;\sigma^2\right)$ thì $Z=\frac{X-\mu}\sigma\sim N(0;1)$, và
$$P(a<X<b)=\Phi\left(\frac{b-\mu}\sigma\right)-\Phi\left(\frac{a-\mu}\sigma\right),$$
với $\Phi(z)=P(Z<z)$ là hàm phân phối chuẩn tắc. Nhờ đối xứng, $\Phi(-z)=1-\Phi(z)$. Một số giá trị hay dùng:

| $z$ | $0{,}5$ | $1$ | $1{,}28$ | $1{,}5$ | $1{,}645$ | $1{,}96$ | $2$ | $2{,}58$ | $3$ |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi(z)$ | $0{,}6915$ | $0{,}8413$ | $0{,}90$ | $0{,}9332$ | $0{,}95$ | $0{,}975$ | $0{,}9772$ | $0{,}995$ | $0{,}9987$ |

:::note Hàm Laplace trong giáo trình Việt Nam
Nhiều giáo trình Việt Nam dùng hàm Laplace $\Phi_0(z)=\int_0^z\frac1{\sqrt{2\pi}}e^{-t^2/2}dt=\Phi(z)-0{,}5$, là hàm lẻ. Khi đó $P(a<X<b)=\Phi_0\left(\frac{b-\mu}\sigma\right)-\Phi_0\left(\frac{a-\mu}\sigma\right)$, cùng một kết quả. Bạn hãy dùng đúng loại bảng mà trường mình phát trong phòng thi.
:::

**Quy tắc $3\sigma$**: $P(|X-\mu|<\sigma)\approx0{,}683$, $P(|X-\mu|<2\sigma)\approx0{,}954$, $P(|X-\mu|<3\sigma)\approx0{,}997$. Gần như mọi giá trị của biến chuẩn nằm trong khoảng $\mu\pm3\sigma$.

:::graph Mật độ chuẩn tắc: khoảng $(-1;1)$ chứa khoảng $68\%$ xác suất, khoảng $(-2;2)$ chứa khoảng $95\%$
alt: Đường cong hình chuông đối xứng qua trục tung, cao nhất bằng khoảng 0,4 tại 0; phần diện tích dưới đường cong từ −1 đến 1 được tô màu
x: -3.5..3.5
y: -0.02..0.45
plot: exp(-x^2/2)/sqrt(2*3.14159) ; -3.5..3.5
fill: exp(-x^2/2)/sqrt(2*3.14159) ; 0 ; -1..1
vline: -2 ; dashed
vline: 2 ; dashed
:::

:::example Điểm thi có phân phối chuẩn
Điểm thi cuối kì của một học phần có phân phối xấp xỉ $N\left(6{,}5;1{,}5^2\right)$. Tính tỉ lệ sinh viên đạt trên $8$ điểm, tỉ lệ đạt từ $5$ đến $8$ điểm, và mức điểm tối thiểu để lọt vào nhóm $10\%$ cao nhất.

**Lời giải.** Chuẩn hoá: $8$ ứng với $z=\frac{8-6{,}5}{1{,}5}=1$, còn $5$ ứng với $z=-1$.

$P(X>8)=1-\Phi(1)=1-0{,}8413=0{,}1587$.

$P(5<X<8)=\Phi(1)-\Phi(-1)=2\Phi(1)-1\approx0{,}683$.

Nhóm $10\%$ cao nhất: cần $x$ với $P(X<x)=0{,}9$, tức $\frac{x-6{,}5}{1{,}5}=1{,}28$, nên $x\approx6{,}5+1{,}92=8{,}42$.

Vậy khoảng $15{,}9\%$ sinh viên đạt trên $8$, khoảng $68\%$ đạt từ $5$ đến $8$, và cần khoảng $8{,}4$ điểm để vào nhóm $10\%$ cao nhất.
:::

## Xấp xỉ nhị thức bằng phân phối chuẩn

Khi $n$ lớn và $p$ không quá gần $0$ hay $1$ (thường $np\geq5$ và $nq\geq5$), $B(n;p)$ xấp xỉ $N(np;npq)$. Vì biến nhị thức chỉ nhận giá trị nguyên, xấp xỉ chính xác hơn nếu dùng **hiệu chỉnh liên tục**: mở rộng mỗi đầu khoảng thêm $0{,}5$.
$$P(k_1\leq X\leq k_2)\approx\Phi\left(\frac{k_2+0{,}5-np}{\sqrt{npq}}\right)-\Phi\left(\frac{k_1-0{,}5-np}{\sqrt{npq}}\right).$$

:::example Gieo $400$ hạt giống
Tỉ lệ nảy mầm của một loại hạt là $80\%$. Gieo $400$ hạt. Tính xấp xỉ xác suất số hạt nảy mầm từ $310$ đến $330$.

**Lời giải.** $X\sim B(400;0{,}8)$ có $np=320$, $npq=64$, $\sigma=8$. Với hiệu chỉnh liên tục,
$$P(310\leq X\leq330)\approx\Phi\left(\frac{330{,}5-320}8\right)-\Phi\left(\frac{309{,}5-320}8\right)=2\Phi(1{,}31)-1\approx0{,}81.$$
Vậy xác suất khoảng $0{,}81$. Tính chính xác bằng máy cho $0{,}8109$, rất sát. Nếu bỏ hiệu chỉnh, ta được $2\Phi(1{,}25)-1\approx0{,}79$, kém chính xác hơn một chút. Nhiều giáo trình bỏ qua hiệu chỉnh; bạn hãy theo cách mà giảng viên của mình hướng dẫn.
:::

## Các dạng bài thường gặp trong đề thi

Gần như mọi đề Xác suất thống kê đều có một câu về phân phối chuẩn, và một câu về nhị thức hoặc Poisson. Bước quyết định là nhận ra phân phối từ lời văn, vì sau đó mọi thứ chỉ là thay số vào công thức.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Nhị thức | $n$ lần độc lập, cùng xác suất $p$, đếm số lần thành công | $C_n^kp^kq^{n-k}$; $E=np$, $V=npq$ |
| Poisson | "trung bình $\lambda$ lần mỗi phút, mỗi trang", sự kiện hiếm | $e^{-\lambda}\frac{\lambda^k}{k!}$; $E=V=\lambda$ |
| Siêu bội | lấy không hoàn lại từ tập nhỏ | tổ hợp; $E=n\frac MN$ |
| Mũ, đều | thời gian chờ, tuổi thọ, "ngẫu nhiên trong khoảng" | $P(X>x)=e^{-\lambda x}$; độ dài tỉ lệ |
| Chuẩn: tính xác suất | "có phân phối chuẩn với trung bình..., độ lệch chuẩn..." | chuẩn hoá, tra $\Phi$ |
| Chuẩn: tìm tham số hay ngưỡng | "tìm $\mu$, $\sigma$", "mức điểm để lọt top" | đặt $\frac{x-\mu}\sigma=z$ tra ngược bảng, giải phương trình |

:::example Thời gian chờ xe buýt (đề thi)
Xe buýt đến bến cứ $15$ phút một chuyến. Một người đến bến vào một thời điểm ngẫu nhiên. Tính xác suất người đó phải chờ quá $10$ phút, kì vọng và phương sai của thời gian chờ.

**Lời giải.** Thời gian chờ $X\sim U(0;15)$. Do đó $P(X>10)=\frac{15-10}{15}=\frac13$.

$E(X)=\frac{0+15}2=7{,}5$ phút và $V(X)=\frac{15^2}{12}=18{,}75$, nên $\sigma\approx4{,}33$ phút.

Vậy xác suất chờ quá $10$ phút là $\frac13$, và trung bình phải chờ $7{,}5$ phút.
:::

:::example Tìm tham số của phân phối chuẩn (đề thi)
Chiều dài một loại chi tiết máy có phân phối chuẩn. Biết $15{,}87\%$ số chi tiết dài hơn $52$ mm và $2{,}28\%$ số chi tiết ngắn hơn $46$ mm. Tìm chiều dài trung bình $\mu$ và độ lệch chuẩn $\sigma$.

**Lời giải.** $P(X>52)=0{,}1587$ nghĩa là $\Phi\left(\frac{52-\mu}\sigma\right)=0{,}8413$, tra bảng được $\frac{52-\mu}\sigma=1$.

$P(X<46)=0{,}0228$ nghĩa là $\Phi\left(\frac{46-\mu}\sigma\right)=0{,}0228=1-0{,}9772$, nên $\frac{46-\mu}\sigma=-2$.

Ta có hệ $\mu+\sigma=52$, $\mu-2\sigma=46$. Trừ vế: $3\sigma=6$, nên $\sigma=2$ và $\mu=50$.

Vậy chiều dài trung bình là $50$ mm, độ lệch chuẩn $2$ mm. Mẹo: những tỉ lệ "đẹp" như $15{,}87\%$ hay $2{,}28\%$ là dấu hiệu đề bài dùng đúng các mốc $\pm1\sigma$, $\pm2\sigma$.
:::

## Thuật ngữ

:::terms
- phân phối nhị thức | binomial distribution
- phân phối Poisson | Poisson distribution
- phân phối siêu bội | hypergeometric distribution
- phân phối đều | uniform distribution
- phân phối mũ | exponential distribution
- tính không nhớ | memoryless property
- phân phối chuẩn | normal distribution
- chuẩn hoá | standardisation
- quy tắc ba sigma | three-sigma rule
- hiệu chỉnh liên tục | continuity correction
:::

## Tóm tắt

- $B(n;p)$: $E=np$, $V=npq$. $\mathcal P(\lambda)$: $E=V=\lambda$; xấp xỉ nhị thức khi $n$ lớn, $p$ nhỏ.
- $U(a;b)$: $E=\frac{a+b}2$, $V=\frac{(b-a)^2}{12}$. $\operatorname{Exp}(\lambda)$: $E=\frac1\lambda$, $P(X>x)=e^{-\lambda x}$, không nhớ.
- $N\left(\mu;\sigma^2\right)$: chuẩn hoá $Z=\frac{X-\mu}\sigma$, tra $\Phi$; $\mu\pm3\sigma$ chứa khoảng $99{,}7\%$.
- $B(n;p)\approx N(np;npq)$ khi $np$, $nq\geq5$, nên dùng hiệu chỉnh liên tục.

## Luyện tập

Trước mỗi bài, bạn hãy viết ra một dòng "$X$ có phân phối ... với tham số ...". Dòng này buộc bạn nhận diện đúng mô hình, và cũng là điều giảng viên muốn thấy trong bài thi.

:::exercise
$X\sim B(5;0{,}3)$. Tính $P(X=2)$, $E(X)$ và $V(X)$.

::hint
**Kiến thức:** công thức nhị thức; $E=np$, $V=npq$.

**Gợi ý các bước:**
1. $P(X=2)=C_5^2(0{,}3)^2(0{,}7)^3$.
2. Thay số vào các công thức.

::solution
$P(X=2)=10\cdot0{,}09\cdot0{,}343=0{,}3087$. $E(X)=1{,}5$, $V(X)=5\cdot0{,}3\cdot0{,}7=1{,}05$.

**Đáp số.** $0{,}3087$; $1{,}5$; $1{,}05$.
:::

:::exercise
Một cuốn sách trung bình có $2$ lỗi in trên mỗi trang, số lỗi có phân phối Poisson. Tính xác suất một trang không có lỗi, và xác suất một trang có nhiều nhất $2$ lỗi.

::hint
**Kiến thức:** $\mathcal P(2)$: $P(X=k)=e^{-2}\frac{2^k}{k!}$.

**Gợi ý các bước:**
1. $P(X=0)=e^{-2}$.
2. Cộng $k=0,1,2$.

::solution
$P(X=0)=e^{-2}\approx0{,}135$. $P(X\leq2)=e^{-2}(1+2+2)=5e^{-2}\approx0{,}677$.

**Đáp số.** Khoảng $0{,}135$ và $0{,}677$.
:::

:::exercise
Một loại thuốc gây phản ứng phụ ở $0{,}2\%$ người dùng. Có $1000$ người dùng thuốc. Dùng xấp xỉ Poisson, tính xác suất có ít nhất $3$ người bị phản ứng phụ.

::hint
**Kiến thức:** $B(1000;0{,}002)\approx\mathcal P(2)$.

**Gợi ý các bước:**
1. $\lambda=np=2$.
2. $P(X\geq3)=1-P(X\leq2)$.

::solution
$P(X\geq3)\approx1-5e^{-2}\approx0{,}323$.

**Đáp số.** Khoảng $0{,}323$.
:::

:::exercise
Tuổi thọ (năm) của một loại linh kiện có phân phối mũ với kì vọng $5$ năm. Tính xác suất một linh kiện dùng được hơn $5$ năm, và xác suất nó hỏng trong năm đầu.

::hint
**Kiến thức:** $E=\frac1\lambda$ nên $\lambda=0{,}2$; $P(X>x)=e^{-0{,}2x}$.

**Gợi ý các bước:**
1. $P(X>5)=e^{-1}$.
2. $P(X<1)=1-e^{-0{,}2}$.

::solution
$P(X>5)=e^{-1}\approx0{,}368$. $P(X<1)=1-e^{-0{,}2}\approx0{,}181$. Chú ý: chưa đến $37\%$ linh kiện vượt qua tuổi thọ trung bình.

**Đáp số.** Khoảng $0{,}368$ và $0{,}181$.
:::

:::exercise
Chỉ số IQ có phân phối $N\left(100;15^2\right)$. Tính tỉ lệ người có IQ trên $130$, và tỉ lệ người có IQ từ $85$ đến $115$.

::hint
**Kiến thức:** chuẩn hoá $z=\frac{x-100}{15}$.

**Gợi ý các bước:**
1. $130$ ứng với $z=2$.
2. $85$, $115$ ứng với $z=\pm1$.

::solution
$P(X>130)=1-\Phi(2)\approx0{,}023$. $P(85<X<115)=2\Phi(1)-1\approx0{,}683$.

**Đáp số.** Khoảng $2{,}3\%$ và $68{,}3\%$.
:::

:::exercise
$X\sim N\left(50;4^2\right)$. Tìm số $a$ sao cho $P(X<a)=0{,}95$.

::hint
**Kiến thức:** $\Phi(1{,}645)=0{,}95$.

**Gợi ý các bước:**
1. Đặt $\frac{a-50}4=1{,}645$.
2. Giải tìm $a$.

::solution
$a=50+1{,}645\cdot4=56{,}58$.

**Đáp số.** $a\approx56{,}58$.
:::

:::exercise
Một máy đóng gói gạo vào túi có khối lượng ghi $5$ kg. Khối lượng thực có phân phối chuẩn với trung bình $5$ kg và độ lệch chuẩn $0{,}02$ kg. Theo quy tắc $3\sigma$, khối lượng các túi gần như chắc chắn nằm trong khoảng nào? Tính tỉ lệ túi nặng dưới $4{,}96$ kg.

::hint
**Kiến thức:** $\mu\pm3\sigma$ chứa khoảng $99{,}7\%$ giá trị; chuẩn hoá.

**Gợi ý các bước:**
1. Tính $5\pm3\cdot0{,}02$.
2. $4{,}96$ ứng với $z=-2$.

::solution
Gần như mọi túi nặng từ $4{,}94$ đến $5{,}06$ kg. Tỉ lệ túi dưới $4{,}96$ kg là $\Phi(-2)=1-0{,}9772\approx0{,}023$.

**Đáp số.** $[4{,}94;5{,}06]$ kg; khoảng $2{,}3\%$.
:::

:::exercise
Một hộp có $20$ sản phẩm, trong đó $4$ phế phẩm. Lấy ngẫu nhiên $3$ sản phẩm. Gọi $X$ là số phế phẩm lấy được. Tính $E(X)$ và $P(X=0)$.

::hint
**Kiến thức:** $X$ có phân phối siêu bội với $N=20$, $M=4$, $n=3$.

**Gợi ý các bước:**
1. $E(X)=n\frac MN$.
2. $P(X=0)=\frac{C_{16}^3}{C_{20}^3}$.

::solution
$E(X)=3\cdot\frac4{20}=0{,}6$. $P(X=0)=\frac{560}{1140}\approx0{,}491$.

**Đáp số.** $0{,}6$; khoảng $0{,}491$.
:::

:::exercise Vận dụng
Một hãng hàng không bán $220$ vé cho một chuyến bay có $200$ chỗ, vì biết mỗi khách đặt vé chỉ đến làm thủ tục với xác suất $0{,}9$, độc lập với nhau. Dùng xấp xỉ chuẩn có hiệu chỉnh liên tục, tính xác suất có khách đến mà không còn chỗ.

::hint
**Kiến thức:** số khách đến $X\sim B(220;0{,}9)$; quá tải khi $X\geq201$.

**Gợi ý các bước:**
1. $np=198$, $npq=19{,}8$, $\sigma\approx4{,}45$.
2. $P(X\geq201)\approx1-\Phi\left(\frac{200{,}5-198}{4{,}45}\right)$.

::solution
$$P(X\geq201)\approx1-\Phi\left(\frac{2{,}5}{4{,}45}\right)=1-\Phi(0{,}56)\approx1-0{,}712=0{,}288.$$
Tính chính xác bằng máy cho khoảng $0{,}294$. Gần $30\%$ số chuyến sẽ có khách không có chỗ: bán $220$ vé là quá mạo hiểm. Các hãng thật sự dùng chính phép tính này để chọn số vé bán vượt sao cho rủi ro ở mức chấp nhận được.

**Đáp số.** Khoảng $0{,}29$.
:::

:::exercise Thử thách
Chứng minh rằng nếu $X\sim\mathcal P(\lambda)$ thì $E(X)=\lambda$ và $V(X)=\lambda$.

::hint
**Kiến thức:** khai triển $e^\lambda=\sum_{k\geq0}\frac{\lambda^k}{k!}$; tính $E\big(X(X-1)\big)$ cho gọn.

**Gợi ý các bước:**
1. $E(X)=\sum_{k\geq1}k\,e^{-\lambda}\frac{\lambda^k}{k!}=\lambda e^{-\lambda}\sum_{k\geq1}\frac{\lambda^{k-1}}{(k-1)!}$.
2. Tương tự $E\big(X(X-1)\big)=\lambda^2$, rồi $V=E\big(X(X-1)\big)+E(X)-(EX)^2$.

::solution
$$E(X)=\lambda e^{-\lambda}\sum_{k\geq1}\frac{\lambda^{k-1}}{(k-1)!}=\lambda e^{-\lambda}e^\lambda=\lambda.$$
$$E\big(X(X-1)\big)=\lambda^2e^{-\lambda}\sum_{k\geq2}\frac{\lambda^{k-2}}{(k-2)!}=\lambda^2.$$
Do đó $V(X)=E\left(X^2\right)-(EX)^2=\lambda^2+\lambda-\lambda^2=\lambda$.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Nếu $X\sim B(10;0{,}4)$ thì $E(X)$ bằng
A. $2{,}4$.
B. $4$.
C. $0{,}4$.
D. $6$.
::key B
$E=np=10\cdot0{,}4=4$.

::mc TH
Nếu $X\sim\mathcal P(4)$ thì $V(X)$ bằng
A. $2$.
B. $16$.
C. $4$.
D. $\dfrac14$.
::key C
Với Poisson, phương sai bằng kì vọng, đều bằng $\lambda=4$.

::mc TH
$X\sim N\left(20;5^2\right)$. Xác suất $P(X>30)$ bằng
A. $1-\Phi(2)$.
B. $\Phi(2)$.
C. $1-\Phi(10)$.
D. $\Phi(6)$.
::key A
$z=\frac{30-20}5=2$, nên $P(X>30)=1-\Phi(2)$.

::mc VD
Thời gian chờ $X$ (phút) có phân phối mũ với kì vọng $2$ phút. $P(X>4)$ bằng
A. $e^{-8}$.
B. $e^{-2}$.
C. $e^{-0{,}5}$.
D. $1-e^{-2}$.
::key B
$\lambda=\frac12$, $P(X>4)=e^{-4/2}=e^{-2}$.

::tf NB TH TH VD
Chiều cao nam sinh viên có phân phối $N\left(168;6^2\right)$ (cm). Xét tính đúng sai của các mệnh đề sau:
a) Chiều cao trung bình là $168$ cm.
b) Khoảng $68\%$ nam sinh viên cao từ $162$ đến $174$ cm.
c) $P(X>180)=\Phi(2)$.
d) Tỉ lệ nam sinh viên cao trên $180$ cm nhỏ hơn $3\%$.
::key Đ Đ S Đ
a) Đúng. b) Đúng: đó là $\mu\pm\sigma$. c) Sai: $P(X>180)=1-\Phi(2)$. d) Đúng: $1-\Phi(2)\approx0{,}023$.

::sa TH
$X\sim B(10;0{,}3)$. Tính phương sai $V(X)$.
::key 2,1
$V(X)=npq=10\cdot0{,}3\cdot0{,}7=2{,}1$.

::sa VD
$X\sim N\left(10;2^2\right)$. Tính $P(8<X<14)$ (làm tròn đến hàng phần trăm), biết $\Phi(1)=0{,}8413$, $\Phi(2)=0{,}9772$.
::key 0,82
$\Phi(2)-\Phi(-1)=0{,}9772-0{,}1587=0{,}8185\approx0{,}82$.
:::
