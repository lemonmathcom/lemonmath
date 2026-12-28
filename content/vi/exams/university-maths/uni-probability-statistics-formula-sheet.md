---
title: Xác suất thống kê, tờ công thức ôn thi
description: Các công thức cần thuộc của Xác suất thống kê trên một trang: xác suất, biến ngẫu nhiên, các phân phối, định lí giới hạn, ước lượng và kiểm định.
minutes: 15
type: pack
---

Trang này gom các công thức quan trọng nhất của học phần Xác suất thống kê, theo đúng thứ tự các bài trong khoá. Phần lớn đề thi cuối kì cho phép mang bảng giá trị phân phối chuẩn và Student, nhưng không cho mang công thức, nên những gì dưới đây là thứ bạn cần thuộc.

Khi ôn, hãy để ý cột "khi nào dùng" ở bảng phân phối và bảng kiểm định: nhận ra đúng dạng bài quan trọng không kém việc nhớ công thức. Cuối trang có bảng các giá trị tới hạn hay gặp để bạn đối chiếu nhanh.

## Biến cố và xác suất

- $P(A+B)=P(A)+P(B)-P(AB)$; $P\left(\overline A\right)=1-P(A)$.
- Cổ điển: $P(A)=\dfrac{\text{số kết cục thuận lợi}}{\text{số kết cục đồng khả năng}}$; hình học: tỉ số độ đo (độ dài, diện tích).
- "Ít nhất một": $P=1-P(\text{không có cái nào})$.

## Xác suất có điều kiện và Bayes

- $P(A\mid B)=\dfrac{P(AB)}{P(B)}$; $P(AB)=P(B)P(A\mid B)$.
- $A$, $B$ độc lập khi và chỉ khi $P(AB)=P(A)P(B)$.
- Xác suất đầy đủ: $P(A)=\sum P(H_i)P(A\mid H_i)$ với $\{H_i\}$ là hệ đầy đủ.
- Bayes: $P(H_k\mid A)=\dfrac{P(H_k)P(A\mid H_k)}{P(A)}$.
- Bernoulli: $n$ phép thử độc lập, $P(\text{đúng }k\text{ lần})=C_n^kp^kq^{n-k}$.

## Biến ngẫu nhiên

| | Rời rạc | Liên tục |
|---|---|---|
| Phân phối | $p_i=P(X=x_i)$, $\sum p_i=1$ | $f(x)\geq0$, $\int_{-\infty}^{+\infty}f=1$ |
| Hàm phân phối | $F(x)=\sum_{x_i<x}p_i$ | $F(x)=\int_{-\infty}^xf(t)\,dt$, $F'=f$ |
| Kì vọng | $E(X)=\sum x_ip_i$ | $E(X)=\int xf(x)\,dx$ |
| $E\left(X^2\right)$ | $\sum x_i^2p_i$ | $\int x^2f(x)\,dx$ |

- $V(X)=E\left(X^2\right)-[E(X)]^2$, $\sigma=\sqrt{V(X)}$.
- $E(aX+b)=aE(X)+b$, $V(aX+b)=a^2V(X)$.
- $X$, $Y$ độc lập: $E(XY)=E(X)E(Y)$, $V(X\pm Y)=V(X)+V(Y)$.
- Liên tục: $P(a<X<b)=\int_a^bf=F(b)-F(a)$; trung vị $m$: $F(m)=\frac12$.

## Các phân phối thường gặp

| Phân phối | $P(X=k)$ hoặc $f(x)$ | $E(X)$ | $V(X)$ | Khi nào dùng |
|---|---|---|---|---|
| Nhị thức $B(n;p)$ | $C_n^kp^kq^{n-k}$ | $np$ | $npq$ | $n$ lần thử độc lập, cùng $p$ |
| Poisson $P(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ | số lần xảy ra trong một khoảng |
| Siêu bội | $\frac{C_M^kC_{N-M}^{n-k}}{C_N^n}$ | $n\frac MN$ | | lấy không hoàn lại |
| Đều $U(a;b)$ | $\frac1{b-a}$ | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ | "ngẫu nhiên trong khoảng" |
| Mũ $E(\lambda)$ | $\lambda e^{-\lambda x}$, $x>0$ | $\frac1\lambda$ | $\frac1{\lambda^2}$ | thời gian chờ, tuổi thọ |
| Chuẩn $N\left(\mu;\sigma^2\right)$ | $\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ | sai số, chiều cao, điểm số |

- Chuẩn hoá: $P(a<X<b)=\Phi\left(\frac{b-\mu}\sigma\right)-\Phi\left(\frac{a-\mu}\sigma\right)$; $\Phi(-z)=1-\Phi(z)$.
- Quy tắc $3\sigma$: $P(\lvert X-\mu\rvert<3\sigma)\approx0{,}997$.
- Xấp xỉ: $B(n;p)\approx N(np;npq)$ khi $np\geq5$, $nq\geq5$, có hiệu chỉnh liên tục $\pm0{,}5$; $B(n;p)\approx P(np)$ khi $n$ lớn, $p$ nhỏ.

## Biến ngẫu nhiên hai chiều

- Biên: $P(X=x_i)=\sum_jp_{ij}$. Độc lập khi $p_{ij}=P(X=x_i)P(Y=y_j)$ với mọi $i$, $j$.
- $\operatorname{cov}(X,Y)=E(XY)-E(X)E(Y)$; $\rho=\dfrac{\operatorname{cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1;1]$.
- $V(X+Y)=V(X)+V(Y)+2\operatorname{cov}(X,Y)$.

## Luật số lớn và định lí giới hạn trung tâm

- Chebyshev: $P(\lvert X-\mu\rvert\geq\varepsilon)\leq\dfrac{\sigma^2}{\varepsilon^2}$.
- Trung bình mẫu: $E\left(\overline X\right)=\mu$, $V\left(\overline X\right)=\dfrac{\sigma^2}n$.
- Định lí giới hạn trung tâm: với $n$ lớn, $\overline X\approx N\left(\mu;\frac{\sigma^2}n\right)$, tổng $S_n\approx N\left(n\mu;n\sigma^2\right)$.

## Ước lượng

- $\overline x=\frac1n\sum n_ix_i$, $s^2=\frac{n}{n-1}\left(\overline{x^2}-\overline x^2\right)$.
- Khoảng tin cậy cho trung bình, độ tin cậy $1-\alpha$:
  biết $\sigma$ hoặc $n\geq30$: $\overline x\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$; chưa biết $\sigma$, $n<30$, tổng thể chuẩn: $\overline x\pm t_{\alpha/2}(n-1)\dfrac{s}{\sqrt n}$.
- Khoảng tin cậy cho tỉ lệ: $f\pm z_{\alpha/2}\sqrt{\dfrac{f(1-f)}n}$.
- Cỡ mẫu để sai số không quá $\varepsilon$: $n\geq\left(\dfrac{z_{\alpha/2}\sigma}{\varepsilon}\right)^2$.

## Kiểm định giả thuyết

| Kiểm định | Giá trị kiểm định | Khi nào dùng |
|---|---|---|
| Trung bình, mẫu lớn | $z=\frac{\overline x-\mu_0}{s/\sqrt n}$ | $n\geq30$ hoặc biết $\sigma$ |
| Trung bình, mẫu nhỏ | $t=\frac{\overline x-\mu_0}{s/\sqrt n}$, $n-1$ bậc tự do | $n<30$, tổng thể chuẩn |
| Tỉ lệ | $z=\frac{f-p_0}{\sqrt{p_0q_0/n}}$ | mẫu lớn |
| Hai trung bình | $z=\frac{\overline x_1-\overline x_2}{\sqrt{s_1^2/n_1+s_2^2/n_2}}$ | hai mẫu lớn |
| Hai tỉ lệ | $z=\frac{f_1-f_2}{\sqrt{\bar f(1-\bar f)(1/n_1+1/n_2)}}$ | $\bar f=\frac{m_1+m_2}{n_1+n_2}$ |

- Hai phía: bác bỏ $H_0$ khi $\lvert z\rvert>z_{\alpha/2}$. Một phía: $z>z_\alpha$ hoặc $z<-z_\alpha$.
- p-giá trị $<\alpha$ thì bác bỏ. Không bác bỏ nghĩa là "chưa đủ cơ sở", không phải "chấp nhận".

## Giá trị tới hạn hay dùng

| Mức | $z_{\alpha/2}$ (hai phía) | $z_\alpha$ (một phía) |
|---|---|---|
| $\alpha=0{,}10$ | $1{,}645$ | $1{,}28$ |
| $\alpha=0{,}05$ | $1{,}96$ | $1{,}645$ |
| $\alpha=0{,}01$ | $2{,}576$ | $2{,}33$ |

Giá trị $\Phi$ hay gặp: $\Phi(1)=0{,}8413$, $\Phi(1{,}5)=0{,}9332$, $\Phi(2)=0{,}9772$, $\Phi(2{,}5)=0{,}9938$, $\Phi(3)=0{,}9987$.

## Tự kiểm tra nhanh

:::quiz
::mc NB
Với $X\sim B(10;0{,}3)$, phương sai $V(X)$ bằng
A. $3$.
B. $0{,}3$.
C. $2{,}1$.
D. $9$.
::key C
$npq=10\cdot0{,}3\cdot0{,}7=2{,}1$.

::mc TH
Ba máy sản xuất $50\%$, $30\%$, $20\%$ sản phẩm, với tỉ lệ phế phẩm $2\%$, $3\%$, $5\%$. Xác suất một sản phẩm lấy ngẫu nhiên là phế phẩm bằng
A. $0{,}100$.
B. $0{,}029$.
C. $0{,}033$.
D. $0{,}050$.
::key B
$0{,}01+0{,}009+0{,}01=0{,}029$.

::mc TH
Khoảng tin cậy $95\%$ cho trung bình với $n=36$, $\overline x=50$, $s=6$ là
A. $(48{,}04;51{,}96)$.
B. $(49;51)$.
C. $(44;56)$.
D. $(48{,}36;51{,}64)$.
::key A
Sai số $1{,}96\cdot\frac6{\sqrt{36}}=1{,}96$.

::sa TH
Biến ngẫu nhiên $X$ có $E(X)=2$, $E\left(X^2\right)=5$. Tính $V(2X+1)$.
::key 4
$V(X)=5-4=1$, $V(2X+1)=4V(X)=4$.

::sa VD
Kiểm định hai phía cho $z=2$. Tính p-giá trị (làm tròn đến hàng phần trăm), biết $\Phi(2)=0{,}9772$.
::key 0,05
$2(1-0{,}9772)=0{,}0456\approx0{,}05$.
:::
