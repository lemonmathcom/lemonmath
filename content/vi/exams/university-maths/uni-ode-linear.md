---
title: Phương trình tuyến tính cấp một, Bernoulli và phương trình vi phân toàn phần
description: Thừa số tích phân cho phương trình tuyến tính cấp một, phương trình Bernoulli, phương trình vi phân toàn phần, bài toán pha trộn và mạch điện.
minutes: 55
---

:::goals
- Giải phương trình tuyến tính cấp một bằng thừa số tích phân, và hiểu vì sao cách này luôn dùng được.
- Đưa phương trình Bernoulli về phương trình tuyến tính.
- Nhận ra phương trình vi phân toàn phần và tìm tích phân tổng quát của nó.
- Tìm thừa số tích phân chỉ phụ thuộc $x$ hoặc chỉ phụ thuộc $y$.
:::

Ở bài trước, mọi phương trình đều tách được biến. Nhưng một phương trình đơn giản như $y'+y=x$ lại không tách được: không có cách nào dồn $y$ sang một vế và $x$ sang vế kia. Dạng "đạo hàm cộng một bội của hàm bằng một hàm của $x$" xuất hiện khắp nơi, từ mạch điện, bể pha trộn đến giá cả điều chỉnh theo thị trường, nên nó xứng đáng có một cách giải riêng.

Cách giải ấy dựa trên một ý tưởng nhỏ mà đẹp: nhân cả hai vế với một hàm khéo chọn, vế trái sẽ trở thành đạo hàm của một tích. Cũng ý tưởng "làm cho vế trái thành một đạo hàm" sẽ dẫn bạn tới phương trình vi phân toàn phần ở nửa sau của bài.

:::note Bài này trong đề cương
Ứng với phần phương trình tuyến tính cấp một, Bernoulli và phương trình vi phân toàn phần trong Giải tích 3 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.03.
:::

## Phương trình tuyến tính cấp một

:::definition Phương trình tuyến tính cấp một
Phương trình **tuyến tính cấp một** có dạng
$$y'+p(x)y=q(x),$$
trong đó $p,q$ liên tục trên một khoảng. Nếu $q\equiv0$ thì phương trình gọi là **thuần nhất**.
:::

Nhân hai vế với $\mu(x)=e^{\int p(x)\,dx}$. Vì $\mu'=p\mu$, vế trái trở thành $\mu y'+\mu'y=(\mu y)'$. Phương trình thành $(\mu y)'=\mu q$, và chỉ còn việc lấy nguyên hàm.

:::theorem Công thức nghiệm
Với $\mu(x)=e^{\int p(x)\,dx}$ (gọi là **thừa số tích phân**), nghiệm tổng quát của $y'+p(x)y=q(x)$ là
$$y=\frac1{\mu(x)}\left(\int\mu(x)q(x)\,dx+C\right).$$
:::

Bạn không cần thuộc công thức cuối. Chỉ cần nhớ ba bước: tính $\mu$, viết $(\mu y)'=\mu q$, lấy nguyên hàm. Khi tính $\mu$, bạn lấy một nguyên hàm bất kì của $p$, không cần hằng số.

:::example Hai phương trình tuyến tính
a) Giải phương trình $y'+2y=e^{-x}$. b) Giải phương trình $y'-\dfrac yx=x^2$ với $x>0$.

**Lời giải.** a) $\mu=e^{2x}$. Ta có $\left(ye^{2x}\right)'=e^{x}$, nên $ye^{2x}=e^x+C$, tức
$$y=e^{-x}+Ce^{-2x}.$$
b) $p=-\frac1x$, $\mu=e^{-\ln x}=\frac1x$. Ta có $\left(\frac yx\right)'=x$, nên $\frac yx=\frac{x^2}2+C$, tức
$$y=\frac{x^3}2+Cx.$$
:::

:::example Bài toán Cauchy có hàm lượng giác
Giải bài toán $y'+y\tan x=\cos x$, $y(0)=1$, trên $\left(-\frac\pi2;\frac\pi2\right)$.

**Lời giải.** $\int\tan x\,dx=-\ln\cos x$, nên $\mu=\frac1{\cos x}$. Phương trình thành $\left(\frac y{\cos x}\right)'=1$, do đó $\frac y{\cos x}=x+C$, $y=(x+C)\cos x$. Từ $y(0)=1$ được $C=1$:
$$y=(x+1)\cos x.$$
:::

Nghiệm tổng quát luôn có dạng "một nghiệm riêng cộng $C$ nhân nghiệm của phương trình thuần nhất". Trong ví dụ a, $e^{-x}$ là một nghiệm riêng và $Ce^{-2x}$ là nghiệm tổng quát của $y'+2y=0$. Cấu trúc này sẽ trở lại nguyên vẹn ở phương trình cấp hai.

## Bài toán pha trộn

:::example Bể nước muối
Một bể chứa $100$ lít nước tinh khiết. Nước muối nồng độ $0{,}5$ kg/lít chảy vào bể với tốc độ $4$ lít/phút; hỗn hợp được khuấy đều và chảy ra cũng $4$ lít/phút. Tính lượng muối trong bể sau $25$ phút.

**Lời giải.** Gọi $Q(t)$ là lượng muối (kg). Muối vào $0{,}5\cdot4=2$ kg/phút; muối ra $4\cdot\frac Q{100}$ kg/phút. Vậy
$$Q'=2-0{,}04Q,\qquad Q(0)=0.$$
Với $\mu=e^{0{,}04t}$: $\left(Qe^{0{,}04t}\right)'=2e^{0{,}04t}$, nên $Qe^{0{,}04t}=50e^{0{,}04t}+C$. Từ $Q(0)=0$ được $C=-50$:
$$Q=50\left(1-e^{-0{,}04t}\right),\qquad Q(25)=50\left(1-e^{-1}\right)\approx31{,}6\text{ kg}.$$
Khi $t\to\infty$, $Q\to50$ kg, đúng bằng $100$ lít nhân $0{,}5$ kg/lít: bể dần có cùng nồng độ với nước chảy vào.
:::

:::graph Lượng muối $Q=50\left(1-e^{-0{,}04t}\right)$ tăng dần về mức cân bằng $50$ kg
alt: Đường cong đi lên từ gốc toạ độ, cong dần và tiến tới đường nằm ngang nét đứt Q = 50; điểm đánh dấu tại t = 25, Q xấp xỉ 31,6
x: -5..130
y: -5..60
plot: 50*(1-exp(-0.04*x)) ; 0..125
hline: 50 ; dashed
point: (25, 31.6) "t = 25"
:::

## Phương trình Bernoulli

:::definition Phương trình Bernoulli
Phương trình **Bernoulli** có dạng $y'+p(x)y=q(x)y^\alpha$ với $\alpha\neq0,\ \alpha\neq1$.
:::

Chia hai vế cho $y^\alpha$ rồi đặt $z=y^{1-\alpha}$. Khi đó $z'=(1-\alpha)y^{-\alpha}y'$, và phương trình trở thành phương trình tuyến tính theo $z$:
$$z'+(1-\alpha)p(x)z=(1-\alpha)q(x).$$
Với $\alpha>0$, $y=0$ cũng là một nghiệm; bạn ghi thêm nghiệm này vào đáp số.

:::example Một phương trình Bernoulli
Giải phương trình $y'+\dfrac yx=xy^2$ với $x>0$.

**Lời giải.** $\alpha=2$, đặt $z=y^{-1}$, $z'=-y^{-2}y'$. Chia hai vế cho $-y^2$:
$$z'-\frac zx=-x.$$
Với $\mu=\frac1x$: $\left(\frac zx\right)'=-1$, nên $z=-x^2+Cx$. Vậy
$$y=\frac1{Cx-x^2},$$
cùng nghiệm $y=0$.
:::

## Phương trình vi phân toàn phần

:::definition Phương trình vi phân toàn phần
Phương trình $M(x,y)\,dx+N(x,y)\,dy=0$ gọi là **phương trình vi phân toàn phần** nếu vế trái là vi phân toàn phần $dF$ của một hàm $F(x,y)$. Khi đó tích phân tổng quát là $F(x,y)=C$.
:::

:::theorem Điều kiện nhận biết
Nếu $M,N$ và các đạo hàm riêng cấp một liên tục trên một miền đơn liên, thì $M\,dx+N\,dy=0$ là phương trình vi phân toàn phần khi và chỉ khi
$$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}.$$
:::

Đây đúng là điều kiện để một trường véc-tơ phẳng có hàm thế, mà bạn đã gặp ở bài tích phân đường loại hai. Để tìm $F$, lấy nguyên hàm $M$ theo $x$ (coi $y$ là hằng), được $F=\int M\,dx+\varphi(y)$; rồi đạo hàm theo $y$ và cho bằng $N$ để tìm $\varphi$.

:::example Một phương trình vi phân toàn phần
Giải phương trình $(2xy+3)\,dx+\left(x^2+4y\right)dy=0$.

**Lời giải.** $M_y=2x=N_x$, nên phương trình là vi phân toàn phần. Lấy nguyên hàm theo $x$: $F=x^2y+3x+\varphi(y)$. Đạo hàm theo $y$: $F_y=x^2+\varphi'(y)=x^2+4y$, nên $\varphi=2y^2$. Tích phân tổng quát:
$$x^2y+3x+2y^2=C.$$
:::

## Thừa số tích phân

Khi $M_y\neq N_x$, đôi khi ta nhân phương trình với một hàm $\mu$ để biến nó thành vi phân toàn phần. Có hai trường hợp dễ:

- Nếu $\dfrac{M_y-N_x}{N}$ chỉ phụ thuộc $x$, gọi nó là $g(x)$, thì $\mu=e^{\int g(x)\,dx}$.
- Nếu $\dfrac{N_x-M_y}{M}$ chỉ phụ thuộc $y$, gọi nó là $h(y)$, thì $\mu=e^{\int h(y)\,dy}$.

:::example Thừa số tích phân theo $x$
Giải phương trình $\left(y+x^2\right)dx-x\,dy=0$.

**Lời giải.** $M_y=1$, $N_x=-1$, chưa là vi phân toàn phần. $\frac{M_y-N_x}N=\frac2{-x}$ chỉ phụ thuộc $x$, nên $\mu=e^{-2\ln\lvert x\rvert}=\frac1{x^2}$. Nhân vào:
$$\left(\frac y{x^2}+1\right)dx-\frac1x\,dy=0,$$
bây giờ $M_y=\frac1{x^2}=N_x$. Ta tìm được $F=-\frac yx+x$, nên $x-\frac yx=C$, tức $y=x^2-Cx$.

Thật ra phương trình này cũng là phương trình tuyến tính $y'-\frac yx=x$. Hai cách cho cùng một kết quả: thừa số tích phân của phương trình tuyến tính chính là một trường hợp riêng.
:::

## Các dạng bài thường gặp trong đề thi

Trong đề thi, câu phương trình cấp một thường cho một phương trình mà bạn phải tự nhận ra là tuyến tính, Bernoulli hay vi phân toàn phần. Bảng dưới giúp bạn nhận dạng nhanh.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tuyến tính | $y$ và $y'$ chỉ có bậc một, không nhân với nhau | $\mu=e^{\int p\,dx}$, $(\mu y)'=\mu q$ |
| Bernoulli | như tuyến tính nhưng vế phải có thêm $y^\alpha$ | đặt $z=y^{1-\alpha}$ |
| Vi phân toàn phần | dạng $M\,dx+N\,dy=0$ với $M_y=N_x$ | tìm $F$, đáp số $F=C$ |
| Cần thừa số tích phân | $M_y\neq N_x$ | thử $\frac{M_y-N_x}N$ theo $x$ hoặc $\frac{N_x-M_y}M$ theo $y$ |
| Tuyến tính theo $x$ | khó theo $y$ nhưng $\frac{dx}{dy}$ có dạng tuyến tính | coi $x$ là hàm của $y$ |

:::example Phương trình tuyến tính có $e^{x^2}$ (đề thi)
Giải phương trình $y'-2xy=xe^{x^2}$.

**Lời giải.** $\mu=e^{-x^2}$. Ta có $\left(ye^{-x^2}\right)'=x$, nên $ye^{-x^2}=\frac{x^2}2+C$:
$$y=\left(\frac{x^2}2+C\right)e^{x^2}.$$
:::

:::example Một phương trình Bernoulli (đề thi)
Giải phương trình $y'-y=xy^2$.

**Lời giải.** Đặt $z=y^{-1}$; chia hai vế cho $-y^2$: $z'+z=-x$. Với $\mu=e^x$: $\left(ze^x\right)'=-xe^x$, nên $ze^x=(1-x)e^x+C$, tức $z=1-x+Ce^{-x}$. Vậy
$$y=\frac1{1-x+Ce^{-x}},$$
cùng nghiệm $y=0$.
:::

## Thuật ngữ

:::terms
- phương trình tuyến tính cấp một | first-order linear equation
- phương trình thuần nhất | homogeneous linear equation
- thừa số tích phân | integrating factor
- phương trình Bernoulli | Bernoulli equation
- phương trình vi phân toàn phần | exact equation
- tích phân tổng quát | general integral, implicit general solution
- bài toán pha trộn | mixing problem
- trạng thái cân bằng | equilibrium
:::

## Tóm tắt

- $y'+p y=q$: $\mu=e^{\int p\,dx}$, $(\mu y)'=\mu q$.
- Nghiệm tổng quát = một nghiệm riêng + nghiệm tổng quát của phương trình thuần nhất.
- Bernoulli $y'+py=qy^\alpha$: đặt $z=y^{1-\alpha}$ được phương trình tuyến tính.
- $M\,dx+N\,dy=0$ là vi phân toàn phần khi $M_y=N_x$; đáp số $F(x,y)=C$.
- Thừa số tích phân: $\frac{M_y-N_x}N=g(x)$ cho $\mu(x)$, $\frac{N_x-M_y}M=h(y)$ cho $\mu(y)$.

## Luyện tập

Trước khi giải, bạn hãy viết ra hàm $p(x)$ và $q(x)$, hoặc tính thử $M_y$ và $N_x$. Hai dòng này cho bạn biết ngay phải đi đường nào.

:::exercise
Giải phương trình $y'+y=x$.

::hint
**Kiến thức:** phương trình tuyến tính, $\mu=e^x$.

**Gợi ý các bước:**
1. $\left(ye^x\right)'=xe^x$.
2. $\int xe^x\,dx=(x-1)e^x$.

::solution
$ye^x=(x-1)e^x+C$, nên $y=x-1+Ce^{-x}$.

**Đáp số.** $y=x-1+Ce^{-x}$.
:::

:::exercise
Giải bài toán $y'+2xy=2x$, $y(0)=3$.

::hint
**Kiến thức:** $\mu=e^{x^2}$.

**Gợi ý các bước:**
1. $\left(ye^{x^2}\right)'=2xe^{x^2}$.
2. Lấy nguyên hàm rồi thay điều kiện đầu.

::solution
$ye^{x^2}=e^{x^2}+C$, nên $y=1+Ce^{-x^2}$. Từ $y(0)=3$ được $C=2$.

Phương trình này cũng tách biến được: $y'=2x(1-y)$. Bạn thử giải lại bằng cách đó để thấy hai đường dẫn tới cùng một đáp số.

**Đáp số.** $y=1+2e^{-x^2}$.
:::

:::exercise
Giải phương trình $xy'+2y=x^2$ với $x>0$.

::hint
**Kiến thức:** chia cho $x$ để về dạng chuẩn $y'+\frac2xy=x$.

**Gợi ý các bước:**
1. $\mu=x^2$.
2. $\left(x^2y\right)'=x^3$.

::solution
$x^2y=\frac{x^4}4+C$, nên $y=\frac{x^2}4+\frac C{x^2}$.

**Đáp số.** $y=\frac{x^2}4+\frac C{x^2}$.
:::

:::exercise
Giải phương trình $y'+\dfrac yx=\sin x$ với $x>0$.

::hint
**Kiến thức:** $\mu=x$.

**Gợi ý các bước:**
1. $(xy)'=x\sin x$.
2. Lấy nguyên hàm từng phần.

::solution
$\int x\sin x\,dx=\sin x-x\cos x$. Vậy $xy=\sin x-x\cos x+C$, tức
$$y=\frac{\sin x}x-\cos x+\frac Cx.$$

**Đáp số.** $y=\frac{\sin x+C}x-\cos x$.
:::

:::exercise
Giải phương trình Bernoulli $y'+y=y^2e^x$.

::hint
**Kiến thức:** $\alpha=2$, đặt $z=y^{-1}$.

**Gợi ý các bước:**
1. Chia cho $-y^2$: $z'-z=-e^x$.
2. $\mu=e^{-x}$.

::solution
$\left(ze^{-x}\right)'=-1$, nên $ze^{-x}=C-x$, $z=(C-x)e^x$. Vậy $y=\frac{e^{-x}}{C-x}$, cùng nghiệm $y=0$.

**Đáp số.** $y=\frac{e^{-x}}{C-x}$ và $y=0$.
:::

:::exercise
Giải phương trình $\left(3x^2+y\cos x\right)dx+\left(\sin x-4y^3\right)dy=0$.

::hint
**Kiến thức:** kiểm tra $M_y=N_x$.

**Gợi ý các bước:**
1. $M_y=\cos x=N_x$.
2. $F=x^3+y\sin x+\varphi(y)$.

::solution
$F_y=\sin x+\varphi'(y)=\sin x-4y^3$, nên $\varphi=-y^4$. Tích phân tổng quát: $x^3+y\sin x-y^4=C$.

**Đáp số.** $x^3+y\sin x-y^4=C$.
:::

:::exercise
Giải bài toán $(2x+y)\,dx+(x+2y)\,dy=0$, $y(1)=1$.

::hint
**Kiến thức:** phương trình vi phân toàn phần.

**Gợi ý các bước:**
1. $M_y=1=N_x$.
2. Tìm $F$ rồi thay $x=1$, $y=1$.

::solution
$F=x^2+xy+y^2$. Tại $(1;1)$: $F=3$. Vậy nghiệm là đường $x^2+xy+y^2=3$ (nhánh đi qua $(1;1)$).

**Đáp số.** $x^2+xy+y^2=3$.
:::

:::exercise
Giải phương trình $y\,dx+\left(2x-ye^y\right)dy=0$ bằng thừa số tích phân chỉ phụ thuộc $y$.

::hint
**Kiến thức:** $\frac{N_x-M_y}M$ chỉ phụ thuộc $y$.

**Gợi ý các bước:**
1. $M_y=1$, $N_x=2$, $\frac{N_x-M_y}M=\frac1y$, nên $\mu=y$.
2. Giải phương trình $y^2\,dx+\left(2xy-y^2e^y\right)dy=0$.

::solution
Sau khi nhân $\mu=y$: $M_y=2y=N_x$. $F=xy^2+\varphi(y)$, $F_y=2xy+\varphi'=2xy-y^2e^y$, nên $\varphi=-\int y^2e^y\,dy=-\left(y^2-2y+2\right)e^y$.

**Đáp số.** $xy^2-\left(y^2-2y+2\right)e^y=C$.
:::

:::exercise Vận dụng
Một bể chứa $200$ lít nước có hoà tan $10$ kg muối. Nước tinh khiết chảy vào $5$ lít/phút, hỗn hợp khuấy đều chảy ra $5$ lít/phút. Sau bao lâu trong bể còn $5$ kg muối?

::hint
**Kiến thức:** lượng muối ra bằng tốc độ chảy ra nhân nồng độ.

**Gợi ý các bước:**
1. $Q'=-\frac{5Q}{200}=-\frac Q{40}$.
2. $Q=10e^{-t/40}$; giải $Q=5$.

::solution
$Q=10e^{-t/40}$, $Q=5$ khi $e^{-t/40}=\frac12$, tức $t=40\ln2\approx27{,}7$ phút.

**Đáp số.** Khoảng $27{,}7$ phút.
:::

:::exercise Thử thách
Phương trình Riccati $y'=y^2-\dfrac2{x^2}$ ($x>0$) không giải được bằng các cách ở trên. a) Tìm một nghiệm dạng $y_1=\frac ax$. b) Đặt $y=y_1+\frac1z$ và chứng minh $z$ thoả một phương trình tuyến tính; từ đó tìm nghiệm tổng quát.

::hint
**Kiến thức:** biết một nghiệm riêng của phương trình Riccati, phép đặt $y=y_1+\frac1z$ đưa nó về phương trình tuyến tính.

**Gợi ý các bước:**
1. Thay $y_1=\frac ax$: $a^2+a-2=0$.
2. Với $y_1=\frac1x$, khai triển rồi rút gọn để được $z'+\frac2xz=-1$.

::solution
a) $-\frac a{x^2}=\frac{a^2-2}{x^2}$, nên $a^2+a-2=0$, $a=1$ hoặc $a=-2$. Chọn $y_1=\frac1x$.

b) $y'=-\frac1{x^2}-\frac{z'}{z^2}$, còn $y^2-\frac2{x^2}=-\frac1{x^2}+\frac2{xz}+\frac1{z^2}$. So sánh: $-\frac{z'}{z^2}=\frac2{xz}+\frac1{z^2}$, tức $z'+\frac2xz=-1$. Với $\mu=x^2$: $\left(x^2z\right)'=-x^2$, nên $x^2z=K'-\frac{x^3}3$, $z=\frac{K-x^3}{3x^2}$ (với $K=3K'$). Vậy
$$y=\frac1x+\frac{3x^2}{K-x^3}.$$

**Đáp số.** $y=\frac1x+\frac{3x^2}{K-x^3}$ (và nghiệm $y=\frac1x$ ứng với $K\to\infty$).
:::

## Kiểm tra mini

:::quiz
::mc NB
Thừa số tích phân của phương trình $y'+3y=x$ là
A. $e^{3x}$.
B. $e^{-3x}$.
C. $3x$.
D. $e^{x}$.
::key A
$\mu=e^{\int3\,dx}=e^{3x}$.

::mc TH
Phương trình nào sau đây là phương trình tuyến tính cấp một?
A. $y'+y^2=x$.
B. $yy'=x$.
C. $y'=\sin y$.
D. $y'+xy=\sin x$.
::key D
$y$ và $y'$ chỉ có bậc một và không nhân với nhau.

::mc TH
Với phương trình Bernoulli $y'+py=qy^3$, phép đặt thích hợp là
A. $z=y^3$.
B. $z=y^{-2}$.
C. $z=y^2$.
D. $z=y^{-3}$.
::key B
$z=y^{1-\alpha}$ với $\alpha=3$.

::mc VD
Tích phân tổng quát của $2xy\,dx+\left(x^2+1\right)dy=0$ là
A. $x^2+y=C$.
B. $x^2y^2=C$.
C. $x^2y+y=C$.
D. $xy+y^2=C$.
::key C
$M_y=2x=N_x$; $F=x^2y+\varphi(y)$, $\varphi'=1$.

::tf NB TH TH VD
Cho bài toán $y'+y=2$, $y(0)=0$. Xét tính đúng sai của các mệnh đề sau:
a) Nghiệm là $y=2-2e^{-x}$.
b) $y(\ln2)=1$.
c) $y$ đồng biến trên $[0;+\infty)$.
d) $y\to0$ khi $x\to+\infty$.
::key Đ Đ Đ S
a) Đúng. b) Đúng: $2-2\cdot\frac12=1$. c) Đúng: $y'=2e^{-x}>0$. d) Sai: $y\to2$.

::sa TH
Cho $y'+2y=4$, $y(0)=0$. Tính giới hạn của $y(x)$ khi $x\to+\infty$.
::key 2
$y=2-2e^{-2x}\to2$.

::sa VD
Bể $100$ lít nước tinh khiết nhận nước muối $0{,}5$ kg/lít với tốc độ $4$ lít/phút và xả ra $4$ lít/phút. Tính lượng muối (kg) sau $25$ phút, làm tròn đến hàng phần mười.
::key 31,6
$Q=50\left(1-e^{-1}\right)\approx31{,}6$.
:::
