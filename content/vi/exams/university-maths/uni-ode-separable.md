---
title: Phương trình vi phân cấp một tách biến và đẳng cấp
description: Khái niệm phương trình vi phân, nghiệm và bài toán Cauchy, phương trình tách biến, phương trình đẳng cấp, các mô hình tăng trưởng, làm nguội và logistic.
minutes: 55
---

:::goals
- Hiểu phương trình vi phân, cấp, nghiệm tổng quát, nghiệm riêng và bài toán Cauchy.
- Giải phương trình tách biến và các phương trình đưa được về tách biến.
- Nhận ra và giải phương trình đẳng cấp bằng phép đặt $y=ux$.
- Lập và giải các mô hình quen thuộc: tăng trưởng mũ, làm nguội Newton, logistic.
:::

Rất nhiều định luật của tự nhiên không cho ta biết một đại lượng bằng bao nhiêu, mà cho biết nó **thay đổi nhanh đến đâu**. Cốc cà phê nguội nhanh khi còn nóng và chậm dần khi gần bằng nhiệt độ phòng. Một đàn vi khuẩn sinh sôi càng nhanh khi càng đông. Những phát biểu như vậy là **phương trình vi phân**: phương trình chứa hàm cần tìm cùng các đạo hàm của nó.

Học phần Phương trình vi phân dạy bạn cách đi ngược từ tốc độ thay đổi về chính đại lượng ấy. Bài đầu tiên bắt đầu từ dạng đơn giản và hay gặp nhất: phương trình cấp một mà ta tách được hai biến sang hai vế. Chỉ với một phép tách và hai phép lấy nguyên hàm, bạn đã giải được những bài toán làm nguội, phân rã phóng xạ và tăng trưởng dân số.

:::note Bài này trong đề cương
Ứng với phần phương trình vi phân cấp một của học phần Giải tích 3 (chuỗi và phương trình vi phân) ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.03.
:::

## Khái niệm cơ bản

:::definition Phương trình vi phân và nghiệm
**Phương trình vi phân thường** là phương trình liên hệ biến độc lập $x$, hàm cần tìm $y(x)$ và các đạo hàm $y',y'',\dots$ của nó. **Cấp** của phương trình là cấp cao nhất của đạo hàm có mặt. Một hàm $y=\varphi(x)$ là **nghiệm** nếu thay vào phương trình ta được một đồng nhất thức.
:::

Phương trình cấp một thường có **nghiệm tổng quát** chứa một hằng số tuỳ ý $C$, tức một họ vô số đường cong. Thêm một **điều kiện ban đầu** $y(x_0)=y_0$ sẽ chọn ra đúng một đường trong họ, gọi là **nghiệm riêng**. Bài toán tìm nghiệm thoả điều kiện ban đầu gọi là **bài toán Cauchy**.

:::theorem Tồn tại và duy nhất nghiệm
Xét bài toán $y'=f(x,y)$, $y(x_0)=y_0$. Nếu $f$ và $f'_y$ liên tục trong một hình chữ nhật chứa $(x_0;y_0)$ thì bài toán có đúng một nghiệm trên một khoảng nào đó chứa $x_0$.
:::

## Phương trình tách biến

Phương trình có dạng $y'=f(x)g(y)$, hay $M(x)\,dx+N(y)\,dy=0$, gọi là **phương trình tách biến**: ta dồn mọi thứ chứa $y$ sang một vế, mọi thứ chứa $x$ sang vế kia, rồi lấy tích phân hai vế:
$$\frac{dy}{g(y)}=f(x)\,dx\iff\int\frac{dy}{g(y)}=\int f(x)\,dx+C.$$
Khi chia cho $g(y)$, bạn nhớ kiểm tra riêng các nghiệm $y=y^*$ với $g(y^*)=0$: chúng là nghiệm hằng và có thể bị mất trong phép chia.

:::example Hai phương trình tách biến
a) Giải bài toán $y'=xy$, $y(0)=2$. b) Giải bài toán $\left(1+x^2\right)y'=1+y^2$, $y(0)=1$.

**Lời giải.** a) Với $y\neq0$: $\frac{dy}y=x\,dx$, nên $\ln\lvert y\rvert=\frac{x^2}2+C_1$, tức $y=Ce^{x^2/2}$ (hằng số $C$ bao gồm cả nghiệm $y=0$). Từ $y(0)=2$ được $C=2$, vậy $y=2e^{x^2/2}$.

b) $\frac{dy}{1+y^2}=\frac{dx}{1+x^2}$, nên $\arctan y=\arctan x+C$. Từ $y(0)=1$ được $C=\frac\pi4$. Do đó
$$y=\tan\left(\arctan x+\frac\pi4\right)=\frac{1+x}{1-x}\quad(x<1).$$
Ở bước cuối ta dùng công thức cộng $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.
:::

:::example Định luật làm nguội Newton
Theo định luật làm nguội Newton, tốc độ thay đổi nhiệt độ $T$ của một vật tỉ lệ với chênh lệch giữa $T$ và nhiệt độ môi trường: $T'=-k(T-T_m)$. Một cốc cà phê $90$ °C đặt trong phòng $25$ °C, sau $5$ phút còn $70$ °C. Sau bao lâu cà phê còn $50$ °C?

**Lời giải.** Tách biến: $\frac{dT}{T-25}=-k\,dt$, nên $T=25+65e^{-kt}$. Từ $T(5)=70$: $65e^{-5k}=45$, tức $k=\frac15\ln\frac{65}{45}\approx0{,}0735$. Cần $65e^{-kt}=25$:
$$t=\frac1k\ln\frac{65}{25}\approx\frac{0{,}956}{0{,}0735}\approx13\text{ phút}.$$
Để ý: $5$ phút đầu nhiệt độ giảm $20$ độ, nhưng $8$ phút tiếp theo chỉ giảm thêm $20$ độ nữa, vì chênh lệch với phòng đã nhỏ hơn.
:::

## Phương trình đưa về tách biến

Phương trình $y'=f(ax+by+c)$ đưa về tách biến bằng phép đặt $u=ax+by+c$, vì khi đó $u'=a+bf(u)$ chỉ còn chứa $u$.

:::example Đặt ẩn phụ $u=x+y$
Giải phương trình $y'=(x+y)^2$.

**Lời giải.** Đặt $u=x+y$, ta có $u'=1+y'=1+u^2$. Tách biến: $\frac{du}{1+u^2}=dx$, nên $\arctan u=x+C$. Vậy $x+y=\tan(x+C)$, tức
$$y=\tan(x+C)-x.$$
:::

## Phương trình đẳng cấp

Phương trình $y'=f\left(\frac yx\right)$ gọi là **phương trình đẳng cấp**: vế phải chỉ phụ thuộc tỉ số $\frac yx$. Dấu hiệu nhận ra là khi thay $x$ bởi $tx$ và $y$ bởi $ty$, vế phải không đổi. Phép đặt $y=ux$ cho $y'=u+xu'$, và phương trình trở thành
$$xu'=f(u)-u,$$
một phương trình tách biến theo $u$ và $x$.

:::example Một phương trình đẳng cấp
Giải phương trình $y'=\dfrac{x^2+y^2}{xy}$.

**Lời giải.** Chia tử và mẫu cho $x^2$: $y'=\frac{1+u^2}u$ với $u=\frac yx$. Thay $y'=u+xu'$:
$$u+xu'=\frac1u+u\iff xu'=\frac1u\iff u\,du=\frac{dx}x.$$
Lấy tích phân: $\frac{u^2}2=\ln\lvert x\rvert+C$. Trở về $y$:
$$y^2=2x^2\left(\ln\lvert x\rvert+C\right).$$
:::

## Mô hình logistic

Tăng trưởng mũ $P'=rP$ cho $P=P_0e^{rt}$, tăng mãi không giới hạn. Thực tế, môi trường chỉ nuôi được tối đa $K$ cá thể, nên tốc độ tăng chậm lại khi $P$ gần $K$. **Mô hình logistic** $P'=rP\left(1-\frac PK\right)$ có nghiệm
$$P(t)=\frac{K}{1+Ae^{-rt}},\qquad A=\frac{K-P_0}{P_0}.$$

:::example Một quần thể có giới hạn
Một khu bảo tồn nuôi được tối đa $1000$ con nai. Ban đầu có $100$ con, hệ số tăng trưởng $r=0{,}5$ mỗi năm. Sau bao lâu đàn nai đạt $500$ con?

**Lời giải.** $A=\frac{1000-100}{100}=9$, nên $P=\frac{1000}{1+9e^{-0{,}5t}}$. Cần $1+9e^{-0{,}5t}=2$, tức $e^{-0{,}5t}=\frac19$:
$$t=2\ln9\approx4{,}39\text{ năm}.$$
Đây cũng là lúc đàn nai tăng nhanh nhất: đồ thị logistic đổi chiều uốn tại $P=\frac K2$.
:::

:::graph Đường cong logistic $P=\dfrac{1000}{1+9e^{-0{,}5t}}$: tăng gần như theo hàm mũ lúc đầu, chậm dần và tiến về sức chứa $K=1000$
alt: Đường cong hình chữ S bắt đầu từ 100, đi lên nhanh nhất quanh t = 4,4 và tiến dần tới đường nằm ngang nét đứt P = 1000
x: -1..16
y: -50..1100
plot: 1000/(1+9*exp(-0.5*x)) ; 0..15
hline: 1000 ; dashed
point: (4.39, 500) "P = 500"
:::

## Các dạng bài thường gặp trong đề thi

Câu phương trình vi phân cấp một thường là câu đầu tiên của phần phương trình vi phân, khoảng $1$ điểm. Việc đầu tiên là nhận dạng: phương trình thuộc loại nào quyết định toàn bộ cách giải.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tách biến | $y'=f(x)g(y)$ | dồn $y$ một vế, $x$ một vế, lấy tích phân; kiểm tra nghiệm $g(y)=0$ |
| Đưa về tách biến | $y'=f(ax+by+c)$ | đặt $u=ax+by+c$ |
| Đẳng cấp | vế phải không đổi khi thay $(x,y)$ bởi $(tx,ty)$ | đặt $y=ux$, $y'=u+xu'$ |
| Bài toán Cauchy | cho thêm $y(x_0)=y_0$ | tìm nghiệm tổng quát, rồi thay để tìm $C$ |
| Mô hình | "tốc độ tỉ lệ với…", làm nguội, phân rã, dân số | lập phương trình, giải, dùng dữ kiện tìm hằng số |

:::example Bài toán Cauchy với hàm mũ (đề thi)
Giải bài toán $y'=e^{x-y}$, $y(0)=1$.

**Lời giải.** $y'=e^xe^{-y}$, tách biến: $e^y\,dy=e^x\,dx$, nên $e^y=e^x+C$. Từ $y(0)=1$: $e=1+C$, $C=e-1$. Vậy
$$y=\ln\left(e^x+e-1\right).$$
:::

:::example Phương trình đẳng cấp có điều kiện đầu (đề thi)
Giải bài toán $xy'=y+xe^{y/x}$, $y(1)=0$, với $x>0$.

**Lời giải.** Chia cho $x$: $y'=\frac yx+e^{y/x}$, phương trình đẳng cấp. Đặt $y=ux$: $u+xu'=u+e^u$, tức $e^{-u}du=\frac{dx}x$. Lấy tích phân: $-e^{-u}=\ln x+C$. Từ $y(1)=0$ ($u=0$ khi $x=1$): $C=-1$. Do đó $e^{-y/x}=1-\ln x$, và
$$y=-x\ln\left(1-\ln x\right),\qquad0<x<e.$$
:::

## Thuật ngữ

:::terms
- phương trình vi phân thường | ordinary differential equation
- cấp của phương trình | order of an equation
- nghiệm tổng quát | general solution
- nghiệm riêng | particular solution
- điều kiện ban đầu | initial condition
- bài toán Cauchy | initial value problem
- phương trình tách biến | separable equation
- phương trình đẳng cấp | homogeneous equation
- mô hình logistic | logistic model
- định luật làm nguội Newton | Newton's law of cooling
:::

## Tóm tắt

- Nghiệm tổng quát chứa hằng số $C$; điều kiện ban đầu chọn ra nghiệm riêng.
- Tách biến: $\int\frac{dy}{g(y)}=\int f(x)\,dx+C$; đừng quên nghiệm hằng $g(y)=0$.
- $y'=f(ax+by+c)$: đặt $u=ax+by+c$.
- Đẳng cấp $y'=f\left(\frac yx\right)$: đặt $y=ux$, được $xu'=f(u)-u$.
- Làm nguội: $T=T_m+(T_0-T_m)e^{-kt}$; logistic: $P=\frac{K}{1+Ae^{-rt}}$.

## Luyện tập

Với mỗi bài, dòng đầu tiên bạn nên viết là tên dạng phương trình. Nhận dạng đúng là đã đi được nửa đường.

:::exercise
Giải bài toán $y'=2xy^2$, $y(0)=1$.

::hint
**Kiến thức:** phương trình tách biến.

**Gợi ý các bước:**
1. $\frac{dy}{y^2}=2x\,dx$.
2. Lấy tích phân, thay điều kiện đầu.

::solution
$-\frac1y=x^2+C$. Từ $y(0)=1$: $C=-1$. Vậy $y=\frac1{1-x^2}$, xác định trên $(-1;1)$.

Nghiệm "nổ" khi $x\to1$, dù vế phải của phương trình rất trơn: nghiệm của phương trình vi phân có thể chỉ tồn tại trên một khoảng hữu hạn.

**Đáp số.** $y=\frac1{1-x^2}$.
:::

:::exercise
Giải bài toán $y'=y\cos x$, $y(0)=1$.

::hint
**Kiến thức:** tách biến: $\frac{dy}y=\cos x\,dx$.

**Gợi ý các bước:**
1. $\ln\lvert y\rvert=\sin x+C$.
2. Thay $y(0)=1$.

::solution
$y=Ce^{\sin x}$, từ $y(0)=1$ được $C=1$. Vậy $y=e^{\sin x}$.

**Đáp số.** $y=e^{\sin x}$.
:::

:::exercise
Giải bài toán $xy'=2y$, $y(1)=3$.

::hint
**Kiến thức:** tách biến: $\frac{dy}y=\frac{2\,dx}x$.

**Gợi ý các bước:**
1. $\ln\lvert y\rvert=2\ln\lvert x\rvert+C$.
2. $y=Cx^2$.

::solution
$y=Cx^2$, từ $y(1)=3$ được $C=3$. Vậy $y=3x^2$.

**Đáp số.** $y=3x^2$.
:::

:::exercise
Giải phương trình $y'=\dfrac{x+y}x$.

::hint
**Kiến thức:** phương trình đẳng cấp, $y'=1+\frac yx$.

**Gợi ý các bước:**
1. Đặt $y=ux$: $u+xu'=1+u$.
2. $xu'=1$.

::solution
$u'=\frac1x$, nên $u=\ln\lvert x\rvert+C$, và $y=x\left(\ln\lvert x\rvert+C\right)$.

**Đáp số.** $y=x\left(\ln\lvert x\rvert+C\right)$.
:::

:::exercise
Giải phương trình $y'=\dfrac yx+\tan\dfrac yx$.

::hint
**Kiến thức:** phương trình đẳng cấp.

**Gợi ý các bước:**
1. Đặt $y=ux$: $xu'=\tan u$.
2. $\cot u\,du=\frac{dx}x$.

::solution
$\ln\lvert\sin u\rvert=\ln\lvert x\rvert+C_1$, tức $\sin u=Cx$. Vậy $\sin\frac yx=Cx$.

**Đáp số.** $\sin\frac yx=Cx$.
:::

:::exercise
Giải phương trình $y'=(x+y+1)^2$.

::hint
**Kiến thức:** đặt $u=x+y+1$.

**Gợi ý các bước:**
1. $u'=1+u^2$.
2. $\arctan u=x+C$.

::solution
$x+y+1=\tan(x+C)$, nên $y=\tan(x+C)-x-1$.

**Đáp số.** $y=\tan(x+C)-x-1$.
:::

:::exercise
Lượng carbon-14 trong một mẫu vật giảm theo $N'=-\lambda N$, với chu kì bán rã $5730$ năm. Một mẫu gỗ cổ chỉ còn $30\%$ lượng carbon-14 so với gỗ tươi. Ước tính tuổi của mẫu gỗ.

::hint
**Kiến thức:** $N=N_0e^{-\lambda t}$, $\lambda=\frac{\ln2}{5730}$.

**Gợi ý các bước:**
1. Giải $e^{-\lambda t}=0{,}3$.
2. $t=\frac{\ln(1/0{,}3)}{\lambda}$.

::solution
$t=5730\cdot\frac{\ln(10/3)}{\ln2}\approx5730\cdot\frac{1{,}204}{0{,}693}\approx9950$ năm.

**Đáp số.** Khoảng $9950$ năm.
:::

:::exercise
Một đàn vi khuẩn tăng với tốc độ tỉ lệ với số lượng hiện có, và cứ $3$ giờ lại gấp đôi. Sau bao lâu số vi khuẩn gấp $10$ lần ban đầu?

::hint
**Kiến thức:** $N=N_0e^{rt}$, với $e^{3r}=2$.

**Gợi ý các bước:**
1. $r=\frac{\ln2}3$.
2. Giải $e^{rt}=10$.

::solution
$t=\frac{\ln10}r=3\cdot\frac{\ln10}{\ln2}\approx9{,}97$ giờ, gần $10$ giờ.

**Đáp số.** Khoảng $10$ giờ.
:::

:::exercise Vận dụng
Theo định luật Torricelli, mực nước $h$ (m) trong một bể có lỗ thủng ở đáy giảm theo $h'=-k\sqrt h$. Ban đầu nước cao $4$ m; sau $10$ phút còn $1$ m. Sau bao lâu kể từ đầu bể cạn hết?

::hint
**Kiến thức:** tách biến: $\frac{dh}{\sqrt h}=-k\,dt$.

**Gợi ý các bước:**
1. $2\sqrt h=2\sqrt{h_0}-kt$.
2. Tìm $k$ từ dữ kiện, rồi giải $h=0$.

::solution
$2\sqrt h=4-kt$. Tại $t=10$: $2=4-10k$, nên $k=0{,}2$. Bể cạn khi $4-0{,}2t=0$, tức $t=20$ phút.

Để ý: nửa thời gian đầu nước rút $3$ m, nửa sau chỉ rút $1$ m, vì nước chảy ra yếu dần khi mực nước thấp.

**Đáp số.** $20$ phút.
:::

:::exercise Thử thách
Chứng minh bài toán $y'=\sqrt[3]y$, $y(0)=0$ có ít nhất hai nghiệm khác nhau trên $[0;+\infty)$. Điều này có mâu thuẫn với định lí tồn tại và duy nhất không?

::hint
**Kiến thức:** điều kiện của định lí đòi hỏi $f'_y$ liên tục.

**Gợi ý các bước:**
1. Kiểm tra $y=0$ là nghiệm.
2. Tách biến tìm nghiệm khác: $y^{-1/3}dy=dx$.

::solution
$y\equiv0$ hiển nhiên là nghiệm. Với $y>0$: $\frac32y^{2/3}=x+C$; với $C=0$ được $y=\left(\frac{2x}3\right)^{3/2}$, cũng thoả $y(0)=0$. Kiểm tra: $y'=\left(\frac{2x}3\right)^{1/2}=\sqrt[3]{y}$.

Không mâu thuẫn: $f(x,y)=\sqrt[3]y$ liên tục nhưng $f'_y=\frac1{3\sqrt[3]{y^2}}$ không liên tục (không xác định) tại $y=0$, nên định lí không áp dụng được. Ví dụ này cho thấy vì sao điều kiện về đạo hàm không thể bỏ đi.

**Đáp số.** Hai nghiệm $y=0$ và $y=\left(\frac{2x}3\right)^{3/2}$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Cấp của phương trình $y''+\left(y'\right)^3=x$ là
A. $1$.
B. $2$.
C. $3$.
D. $5$.
::key B
Cấp là cấp cao nhất của đạo hàm, ở đây là $y''$.

::mc TH
Nghiệm tổng quát của $y'=3y$ là
A. $y=3x+C$.
B. $y=e^{3x}+C$.
C. $y=Cx^3$.
D. $y=Ce^{3x}$.
::key D
Tách biến: $\ln\lvert y\rvert=3x+C_1$.

::mc TH
Để giải phương trình đẳng cấp, ta dùng phép đặt
A. $y=ux$.
B. $y=u+x$.
C. $y=e^u$.
D. $u=x^2+y^2$.
::key A
Khi đó $y'=u+xu'$ và phương trình trở thành tách biến.

::mc VD
Nghiệm của bài toán $y'=y^2$, $y(0)=1$ là
A. $y=e^x$.
B. $y=1+x$.
C. $y=\frac1{1-x}$.
D. $y=\frac1{1+x}$.
::key C
$-\frac1y=x+C$, với $C=-1$.

::tf NB TH TH VD
Cho bài toán $y'=-2y$, $y(0)=5$. Xét tính đúng sai của các mệnh đề sau:
a) Nghiệm là $y=5e^{-2x}$.
b) $y(1)\approx0{,}68$.
c) $y\to0$ khi $x\to+\infty$.
d) $y$ giảm còn một nửa giá trị ban đầu tại $x=\ln2$.
::key Đ Đ Đ S
a) Đúng. b) Đúng: $5e^{-2}\approx0{,}677$. c) Đúng. d) Sai: $e^{-2x}=\frac12$ khi $x=\frac{\ln2}2$.

::sa TH
Cho $y'=2x$, $y(0)=1$. Tính $y(2)$.
::key 5
$y=x^2+1$, $y(2)=5$.

::sa VD
Một vật có nhiệt độ ban đầu $90$ °C, đặt trong môi trường $20$ °C, nguội theo $T'=-0{,}1(T-20)$ ($t$ tính bằng phút). Tính nhiệt độ của vật sau $10$ phút (làm tròn đến hàng phần mười).
::key 45,8
$T=20+70e^{-1}\approx45{,}8$.
:::
