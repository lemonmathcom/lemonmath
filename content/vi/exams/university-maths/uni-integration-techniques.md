---
title: Các kĩ thuật tính tích phân bất định
description: Bảng nguyên hàm mở rộng, đổi biến và từng phần (kể cả kiểu vòng lặp), phân thức hữu tỉ, hàm lượng giác và hàm chứa căn bậc hai.
minutes: 55
---

:::goals
- Dùng được bảng nguyên hàm mở rộng, có các hàm cho ra $\arctan$, $\arcsin$ và $\ln\left|x+\sqrt{x^2+k}\right|$.
- Chọn đúng cách đổi biến hay từng phần, kể cả tích phân từng phần "vòng lặp" và công thức truy hồi.
- Tách một phân thức hữu tỉ thành tổng các phân thức đơn giản rồi lấy nguyên hàm từng phần.
- Xử lí tích phân của hàm lượng giác và hàm chứa $\sqrt{a^2-x^2}$, $\sqrt{x^2+bx+c}$.
:::

Lấy đạo hàm là một việc "máy móc": có quy tắc cho mọi phép toán, cứ áp vào là ra. Tìm nguyên hàm thì khác hẳn. Nó giống giải một câu đố: bạn nhìn biểu thức, đoán nó là đạo hàm của cái gì, và nhiều khi phải biến đổi khéo trước khi nhận ra. Có những hàm rất đơn giản như $e^{-x^2}$ mà nguyên hàm không viết được bằng các hàm sơ cấp.

Tin tốt là các đề thi Giải tích I chỉ xoay quanh vài dạng, và mỗi dạng có một cách làm chuẩn. Bài này sắp xếp chúng thành một bộ đồ nghề: bảng cơ bản, hai kĩ thuật chủ lực là đổi biến và từng phần, rồi ba lớp hàm có thuật toán riêng là phân thức hữu tỉ, hàm lượng giác và hàm chứa căn. Khi gặp một tích phân lạ, câu hỏi đầu tiên luôn là: nó thuộc dạng nào?

:::note Bài này trong đề cương
Ứng với mục tích phân bất định trong chương tích phân của học phần Giải tích I; ở MIT thuộc 18.01.
:::

## Bảng nguyên hàm mở rộng

Ngoài các nguyên hàm của lớp 12, bạn cần thêm những dòng dưới đây, với $a>0$. Mỗi dòng có thể kiểm tra bằng cách lấy đạo hàm vế phải.

| Hàm số | Nguyên hàm | Hàm số | Nguyên hàm |
|---|---|---|---|
| $\dfrac{1}{x^2+a^2}$ | $\dfrac1a\arctan\dfrac xa$ | $\dfrac{1}{\sqrt{a^2-x^2}}$ | $\arcsin\dfrac xa$ |
| $\dfrac{1}{x^2-a^2}$ | $\dfrac{1}{2a}\ln\left|\dfrac{x-a}{x+a}\right|$ | $\dfrac{1}{\sqrt{x^2+k}}$ | $\ln\left|x+\sqrt{x^2+k}\right|$ |

Tất cả đều cộng thêm hằng số $C$. Hai dòng bên phải đặc biệt hay gặp khi tích phân có căn ở mẫu.

## Đổi biến và tích phân từng phần

:::theorem Hai công thức chủ lực
- **Đổi biến.** Nếu $\displaystyle\int f(u)\,du=F(u)+C$ và $u=u(x)$ khả vi thì $\displaystyle\int f\left(u(x)\right)u'(x)\,dx=F\left(u(x)\right)+C$.
- **Từng phần.** $\displaystyle\int u\,dv=uv-\int v\,du$.
:::

Với từng phần, chọn $u$ là phần trở nên đơn giản hơn khi lấy đạo hàm. Một thứ tự ưu tiên dễ nhớ cho $u$ là: logarit, hàm lượng giác ngược, đa thức, hàm lượng giác, hàm mũ. Có những tích phân mà sau hai lần từng phần, tích phân ban đầu xuất hiện lại; khi ấy ta giải một phương trình để tìm nó.

:::example Từng phần với $\arctan$ và từng phần vòng lặp
Tính $\displaystyle\int\arctan x\,dx$ và $\displaystyle I=\int e^x\sin x\,dx$.

**Lời giải.** Với tích phân đầu, đặt $u=\arctan x$, $dv=dx$, nên $du=\dfrac{dx}{1+x^2}$, $v=x$. Ta có
$$\int\arctan x\,dx=x\arctan x-\int\frac{x}{1+x^2}\,dx=x\arctan x-\frac12\ln(1+x^2)+C.$$

Với $I$, đặt $u=\sin x$, $dv=e^xdx$: $I=e^x\sin x-\displaystyle\int e^x\cos x\,dx$. Làm từng phần lần nữa với $u=\cos x$, $dv=e^xdx$:
$$\int e^x\cos x\,dx=e^x\cos x+\int e^x\sin x\,dx=e^x\cos x+I.$$
Thay lại: $I=e^x\sin x-e^x\cos x-I$, nên $2I=e^x(\sin x-\cos x)$.

Vậy $\displaystyle\int\arctan x\,dx=x\arctan x-\frac12\ln(1+x^2)+C$ và $I=\dfrac{e^x(\sin x-\cos x)}{2}+C$.
:::

## Tích phân phân thức hữu tỉ

Mọi phân thức hữu tỉ $\dfrac{P(x)}{Q(x)}$ đều lấy nguyên hàm được theo ba bước.

1. Nếu bậc của $P$ không nhỏ hơn bậc của $Q$, chia đa thức để tách phần nguyên.
2. Phân tích $Q$ thành tích các thừa số bậc nhất $(x-a)^k$ và bậc hai vô nghiệm $(x^2+px+q)^m$.
3. Viết phân thức thành tổng các phân thức đơn giản $\dfrac{A}{(x-a)^j}$ và $\dfrac{Bx+C}{(x^2+px+q)^j}$, tìm hệ số, rồi lấy nguyên hàm từng phân thức.

Với mẫu bậc hai vô nghiệm, hãy đưa về dạng $(x+\alpha)^2+\beta^2$ để dùng nguyên hàm của $\dfrac{1}{u^2+\beta^2}$.

:::example Hai dạng phân thức cơ bản
Tính $\displaystyle\int\frac{x+3}{x^2-3x+2}\,dx$ và $\displaystyle\int\frac{dx}{x^2+2x+5}$.

**Lời giải.** Ta có $x^2-3x+2=(x-1)(x-2)$. Viết $\dfrac{x+3}{(x-1)(x-2)}=\dfrac{A}{x-1}+\dfrac{B}{x-2}$. Nhân hai vế với $(x-1)(x-2)$ được $x+3=A(x-2)+B(x-1)$. Thay $x=1$: $4=-A$, nên $A=-4$. Thay $x=2$: $5=B$. Do đó
$$\int\frac{x+3}{x^2-3x+2}\,dx=\int\left(\frac{-4}{x-1}+\frac{5}{x-2}\right)dx=-4\ln|x-1|+5\ln|x-2|+C.$$

Với tích phân thứ hai, mẫu vô nghiệm vì biệt thức âm. Ta viết $x^2+2x+5=(x+1)^2+2^2$, đặt $u=x+1$:
$$\int\frac{dx}{(x+1)^2+4}=\frac12\arctan\frac{x+1}{2}+C.$$

Vậy hai nguyên hàm lần lượt là $-4\ln|x-1|+5\ln|x-2|+C$ và $\dfrac12\arctan\dfrac{x+1}{2}+C$.
:::

:::example Tin đồn lan nhanh đến đâu
Trong một cộng đồng, tỉ lệ $P$ người đã nghe một tin thay đổi theo mô hình $\dfrac{dP}{dt}=kP(1-P)$, với $t$ tính bằng ngày và $k=0{,}5$. Hỏi mất bao nhiêu ngày để tỉ lệ ấy tăng từ $10\%$ lên $90\%$? Làm tròn đến hàng phần mười.

**Lời giải.** Tách biến, ta có $dt=\dfrac{1}{k}\cdot\dfrac{dP}{P(1-P)}$. Phân thức tách được: $\dfrac{1}{P(1-P)}=\dfrac1P+\dfrac{1}{1-P}$, nên
$$\int\frac{dP}{P(1-P)}=\ln P-\ln(1-P)+C=\ln\frac{P}{1-P}+C\qquad(0<P<1).$$

Thời gian cần tìm là
$$t=\frac1k\left[\ln\frac{P}{1-P}\right]_{0{,}1}^{0{,}9}=\frac{1}{0{,}5}\left(\ln9-\ln\frac19\right)=2\ln81\approx8{,}8.$$

Vậy mất khoảng $8{,}8$ ngày. Điều thú vị là quãng từ $10\%$ đến $50\%$ và từ $50\%$ đến $90\%$ dài bằng nhau, mỗi quãng $2\ln9\approx4{,}4$ ngày, vì đường cong đối xứng quanh mốc $50\%$.
:::

## Hàm lượng giác và hàm chứa căn

Với $\displaystyle\int\sin^mx\cos^nx\,dx$: nếu một trong hai số mũ lẻ, tách ra một thừa số rồi đổi biến (mũ của $\sin$ lẻ thì đặt $t=\cos x$, mũ của $\cos$ lẻ thì đặt $t=\sin x$); nếu cả hai chẵn, hạ bậc bằng $\sin^2x=\frac{1-\cos2x}{2}$, $\cos^2x=\frac{1+\cos2x}{2}$. Với hàm hữu tỉ bất kì của $\sin x$ và $\cos x$, phép đặt $t=\tan\dfrac x2$ luôn đưa về phân thức hữu tỉ, vì $\sin x=\dfrac{2t}{1+t^2}$, $\cos x=\dfrac{1-t^2}{1+t^2}$, $dx=\dfrac{2\,dt}{1+t^2}$.

Với hàm chứa căn, đổi biến lượng giác giúp khử căn: $\sqrt{a^2-x^2}$ thì đặt $x=a\sin t$; $\sqrt{a^2+x^2}$ thì đặt $x=a\tan t$. Với $\sqrt{x^2+bx+c}$, hãy đưa biểu thức dưới căn về tổng hoặc hiệu hai bình phương trước.

:::example Một mũ lẻ và một căn
Tính $\displaystyle\int\sin^3x\,dx$ và $\displaystyle\int\sqrt{1-x^2}\,dx$.

**Lời giải.** Với tích phân đầu, tách $\sin^3x=(1-\cos^2x)\sin x$ và đặt $t=\cos x$, $dt=-\sin x\,dx$:
$$\int\sin^3x\,dx=-\int(1-t^2)\,dt=-t+\frac{t^3}{3}+C=-\cos x+\frac{\cos^3x}{3}+C.$$

Với tích phân thứ hai, đặt $x=\sin t$ với $t\in\left[-\frac\pi2;\frac\pi2\right]$, khi đó $\sqrt{1-x^2}=\cos t\geq0$ và $dx=\cos t\,dt$:
$$\int\sqrt{1-x^2}\,dx=\int\cos^2t\,dt=\int\frac{1+\cos2t}{2}\,dt=\frac t2+\frac{\sin2t}{4}+C.$$
Đổi lại biến: $t=\arcsin x$ và $\sin2t=2\sin t\cos t=2x\sqrt{1-x^2}$.

Vậy $\displaystyle\int\sin^3x\,dx=-\cos x+\frac{\cos^3x}{3}+C$ và $\displaystyle\int\sqrt{1-x^2}\,dx=\frac12\left(x\sqrt{1-x^2}+\arcsin x\right)+C$. Tích phân thứ hai chính là "diện tích dưới nửa đường tròn", sẽ gặp lại ở bài sau.
:::

:::warning Những chỗ hay nhầm
- **Quên giá trị tuyệt đối** trong $\displaystyle\int\frac{dx}{x}=\ln|x|+C$.
- **Đổi biến mà không đổi $dx$.** Đặt $t=\cos x$ thì phải thay $dx$ bằng $-\dfrac{dt}{\sin x}$, không giữ nguyên $dx$.
- **Tách phân thức khi bậc tử chưa nhỏ hơn bậc mẫu.** Phải chia đa thức trước.
- **Thiếu số hạng khi mẫu có nghiệm bội.** Với $(x-a)^2$ phải có cả $\dfrac{A}{x-a}$ và $\dfrac{B}{(x-a)^2}$.
:::

## Các dạng bài thường gặp trong đề thi

Câu tích phân bất định trong đề thi gần như luôn thuộc một dạng có "chìa khoá" riêng. Việc khó nhất không phải là tính toán, mà là nhìn ra dạng ngay từ đầu.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Có sẵn đạo hàm của biểu thức trong | $f(u(x))\,u'(x)$ | đổi biến $t=u(x)$ |
| Tích đa thức với $e^x$, $\sin x$, $\ln x$, $\arctan x$ | hai loại hàm khác nhau nhân với nhau | từng phần; chọn $u$ là hàm "đơn giản đi khi đạo hàm" |
| $e^{ax}\sin bx$, $e^{ax}\cos bx$ | từng phần quay lại tích phân ban đầu | từng phần hai lần rồi giải phương trình theo $I$ |
| Phân thức hữu tỉ | $\dfrac{P(x)}{Q(x)}$ | chia đa thức nếu cần, tách thành phân thức đơn giản |
| Lượng giác | $\sin^mx\cos^nx$ hoặc hữu tỉ theo $\sin x$, $\cos x$ | mũ lẻ: tách một thừa số; mũ chẵn: hạ bậc; tổng quát: $t=\tan\frac x2$ |
| Căn của tam thức | $\sqrt{a^2-x^2}$, $\sqrt{x^2+px+q}$ | đưa về bình phương đúng, rồi đổi biến lượng giác hoặc dùng bảng |

:::example Đổi biến tổng quát $t=\tan\frac x2$ (đề thi)
Tính $\displaystyle\int\frac{dx}{1+\sin x+\cos x}$.

**Lời giải.** Đặt $t=\tan\dfrac x2$. Khi đó
$$\sin x=\frac{2t}{1+t^2},\qquad\cos x=\frac{1-t^2}{1+t^2},\qquad dx=\frac{2\,dt}{1+t^2}.$$
Mẫu số trở thành $1+\dfrac{2t+1-t^2}{1+t^2}=\dfrac{2+2t}{1+t^2}$, nên
$$\int\frac{dx}{1+\sin x+\cos x}=\int\frac{1+t^2}{2(1+t)}\cdot\frac{2\,dt}{1+t^2}=\int\frac{dt}{1+t}=\ln|1+t|+C.$$

Vậy $\displaystyle\int\frac{dx}{1+\sin x+\cos x}=\ln\left|1+\tan\frac x2\right|+C$. Phép đặt này luôn đưa một hàm hữu tỉ theo $\sin x$, $\cos x$ về một phân thức hữu tỉ theo $t$, nên nó là "phương án cuối cùng" chắc chắn dùng được.
:::

:::example Căn $\sqrt{a^2-x^2}$ và diện tích hình tròn (đề thi)
Tính $\displaystyle\int\sqrt{4-x^2}\,dx$, rồi suy ra diện tích hình tròn bán kính $2$.

**Lời giải.** Đặt $x=2\sin t$ với $t\in\left[-\frac\pi2;\frac\pi2\right]$, khi đó $\sqrt{4-x^2}=2\cos t$ và $dx=2\cos t\,dt$:
$$\int\sqrt{4-x^2}\,dx=\int4\cos^2t\,dt=\int2(1+\cos2t)\,dt=2t+\sin2t+C.$$
Đổi lại biến: $t=\arcsin\dfrac x2$ và $\sin2t=2\sin t\cos t=2\cdot\dfrac x2\cdot\dfrac{\sqrt{4-x^2}}2=\dfrac{x\sqrt{4-x^2}}2$. Do đó
$$\int\sqrt{4-x^2}\,dx=\frac x2\sqrt{4-x^2}+2\arcsin\frac x2+C.$$

Nửa trên của đường tròn $x^2+y^2=4$ là đồ thị $y=\sqrt{4-x^2}$, nên diện tích hình tròn là
$$2\int_{-2}^2\sqrt{4-x^2}\,dx=2\left[2\cdot\frac\pi2-2\cdot\left(-\frac\pi2\right)\right]=4\pi,$$
đúng với công thức $\pi r^2$ quen thuộc.
:::

## Thuật ngữ

:::terms
- nguyên hàm | antiderivative
- tích phân bất định | indefinite integral
- đổi biến | substitution
- tích phân từng phần | integration by parts
- phân thức hữu tỉ | rational function
- phân thức đơn giản | partial fraction
- công thức truy hồi | reduction formula
- đổi biến lượng giác | trigonometric substitution
:::

## Tóm tắt

- Bảng mở rộng: $\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa$, $\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa$, $\int\frac{dx}{\sqrt{x^2+k}}=\ln\left|x+\sqrt{x^2+k}\right|$.
- Từng phần $\int u\,dv=uv-\int v\,du$; chọn $u$ là phần đơn giản đi khi đạo hàm.
- Phân thức hữu tỉ: chia đa thức, phân tích mẫu, tách thành phân thức đơn giản.
- $\sin^mx\cos^nx$: mũ lẻ thì tách và đổi biến, cả hai chẵn thì hạ bậc; $t=\tan\frac x2$ dùng được cho mọi hàm hữu tỉ của $\sin$, $\cos$.
- Căn $\sqrt{a^2-x^2}$: đặt $x=a\sin t$.

## Luyện tập

Sau mỗi bài, bạn lấy đạo hàm kết quả để kiểm tra. Đây là việc ít ai làm nhưng bắt được hầu hết các lỗi dấu.

:::exercise
Tính $\displaystyle\int\frac{dx}{x^2+4x+13}$.

::hint
**Kiến thức:** đưa mẫu về dạng $(x+\alpha)^2+\beta^2$.

**Gợi ý các bước:**
1. $x^2+4x+13=(x+2)^2+9$.
2. Dùng $\displaystyle\int\frac{du}{u^2+a^2}=\frac1a\arctan\frac ua$.

::solution
Ta có $x^2+4x+13=(x+2)^2+3^2$. Đặt $u=x+2$, $du=dx$:
$$\int\frac{dx}{(x+2)^2+9}=\frac13\arctan\frac{x+2}{3}+C.$$

**Đáp số.** $\dfrac13\arctan\dfrac{x+2}{3}+C$.
:::

:::exercise
Tính $\displaystyle\int x\ln x\,dx$.

::hint
**Kiến thức:** từng phần với $u=\ln x$.

**Gợi ý các bước:**
1. $u=\ln x$, $dv=x\,dx$.
2. $du=\dfrac{dx}{x}$, $v=\dfrac{x^2}{2}$.

::solution
Đặt $u=\ln x$, $dv=x\,dx$, nên $du=\dfrac{dx}{x}$ và $v=\dfrac{x^2}{2}$. Ta có
$$\int x\ln x\,dx=\frac{x^2}{2}\ln x-\int\frac{x^2}{2}\cdot\frac1x\,dx=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C.$$

**Đáp số.** $\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}+C$.
:::

:::exercise
Tính $\displaystyle\int e^{2x}\cos x\,dx$.

::hint
**Kiến thức:** từng phần hai lần, tích phân ban đầu xuất hiện lại.

**Gợi ý các bước:**
1. Đặt $J=\displaystyle\int e^{2x}\cos x\,dx$, lấy $u=\cos x$, $dv=e^{2x}dx$.
2. Làm từng phần lần nữa rồi giải phương trình theo $J$.

::solution
Đặt $J=\displaystyle\int e^{2x}\cos x\,dx$. Với $u=\cos x$, $dv=e^{2x}dx$, ta có $v=\dfrac{e^{2x}}{2}$:
$$J=\frac{e^{2x}\cos x}{2}+\frac12\int e^{2x}\sin x\,dx.$$
Với tích phân mới, lấy $u=\sin x$, $dv=e^{2x}dx$:
$$\int e^{2x}\sin x\,dx=\frac{e^{2x}\sin x}{2}-\frac12J.$$
Thay vào: $J=\dfrac{e^{2x}\cos x}{2}+\dfrac{e^{2x}\sin x}{4}-\dfrac14J$, nên $\dfrac54J=\dfrac{e^{2x}(2\cos x+\sin x)}{4}$.

Vậy $J=\dfrac{e^{2x}(2\cos x+\sin x)}{5}+C$.

**Đáp số.** $\dfrac{e^{2x}(2\cos x+\sin x)}{5}+C$.
:::

:::exercise
Tính $\displaystyle\int\frac{2x+1}{x^2(x+1)}\,dx$.

::hint
**Kiến thức:** tách phân thức khi mẫu có nghiệm bội.

**Gợi ý các bước:**
1. Viết $\dfrac{2x+1}{x^2(x+1)}=\dfrac Ax+\dfrac{B}{x^2}+\dfrac{C}{x+1}$.
2. Thay $x=0$, $x=-1$, rồi so hệ số của $x^2$.

::solution
Viết $\dfrac{2x+1}{x^2(x+1)}=\dfrac Ax+\dfrac{B}{x^2}+\dfrac{C}{x+1}$, tức là $2x+1=Ax(x+1)+B(x+1)+Cx^2$.

Thay $x=0$: $B=1$. Thay $x=-1$: $-1=C$. So hệ số của $x^2$: $0=A+C$, nên $A=1$. Do đó
$$\int\frac{2x+1}{x^2(x+1)}\,dx=\int\left(\frac1x+\frac{1}{x^2}-\frac{1}{x+1}\right)dx=\ln|x|-\frac1x-\ln|x+1|+C.$$

**Đáp số.** $\ln\left|\dfrac{x}{x+1}\right|-\dfrac1x+C$.
:::

:::exercise
Tính $\displaystyle\int\sin^2x\cos^3x\,dx$.

::hint
**Kiến thức:** mũ của $\cos$ lẻ thì đặt $t=\sin x$.

**Gợi ý các bước:**
1. Tách $\cos^3x=(1-\sin^2x)\cos x$.
2. Đặt $t=\sin x$, $dt=\cos x\,dx$.

::solution
Tách $\cos^3x=(1-\sin^2x)\cos x$ và đặt $t=\sin x$, $dt=\cos x\,dx$:
$$\int\sin^2x\cos^3x\,dx=\int t^2(1-t^2)\,dt=\frac{t^3}{3}-\frac{t^5}{5}+C=\frac{\sin^3x}{3}-\frac{\sin^5x}{5}+C.$$

**Đáp số.** $\dfrac{\sin^3x}{3}-\dfrac{\sin^5x}{5}+C$.
:::

:::exercise
Tính $\displaystyle\int\frac{dx}{\sqrt{x^2+2x+5}}$.

::hint
**Kiến thức:** $\displaystyle\int\frac{du}{\sqrt{u^2+k}}=\ln\left|u+\sqrt{u^2+k}\right|+C$.

**Gợi ý các bước:**
1. $x^2+2x+5=(x+1)^2+4$.
2. Đặt $u=x+1$.

::solution
Ta có $x^2+2x+5=(x+1)^2+4$. Đặt $u=x+1$, $du=dx$:
$$\int\frac{du}{\sqrt{u^2+4}}=\ln\left(u+\sqrt{u^2+4}\right)+C=\ln\left(x+1+\sqrt{x^2+2x+5}\right)+C.$$
Biểu thức trong $\ln$ luôn dương nên bỏ được dấu giá trị tuyệt đối.

**Đáp số.** $\ln\left(x+1+\sqrt{x^2+2x+5}\right)+C$.
:::

:::exercise
Tính $\displaystyle\int x^2e^x\,dx$.

::hint
**Kiến thức:** từng phần với $u$ là đa thức; mỗi lần từng phần, bậc của đa thức giảm $1$.

**Các bước:**
1. Từng phần với $u=x^2$, $dv=e^x\,dx$.
2. Từng phần lần nữa cho $\int xe^x\,dx$.

::solution
Từng phần lần thứ nhất: $\displaystyle\int x^2e^x\,dx=x^2e^x-2\int xe^x\,dx$.

Từng phần lần thứ hai: $\displaystyle\int xe^x\,dx=xe^x-\int e^x\,dx=xe^x-e^x+C$.

Gộp lại: $\displaystyle\int x^2e^x\,dx=x^2e^x-2xe^x+2e^x+C=e^x\left(x^2-2x+2\right)+C$. Kiểm tra bằng cách đạo hàm: $e^x(x^2-2x+2)+e^x(2x-2)=x^2e^x$.

**Đáp số.** $e^x\left(x^2-2x+2\right)+C$.
:::

:::exercise
Tính $\displaystyle\int\frac{dx}{x(x^2+1)}$.

::hint
**Kiến thức:** tách $\dfrac1{x(x^2+1)}=\dfrac Ax+\dfrac{Bx+C}{x^2+1}$.

**Các bước:**
1. Tìm $A$, $B$, $C$.
2. Tích phân từng phân thức.

::solution
Từ $1=A(x^2+1)+(Bx+C)x$: thay $x=0$ được $A=1$; so hệ số $x^2$: $A+B=0$, nên $B=-1$; so hệ số $x$: $C=0$. Do đó
$$\int\frac{dx}{x(x^2+1)}=\int\frac{dx}x-\int\frac{x\,dx}{x^2+1}=\ln|x|-\frac12\ln(x^2+1)+C.$$

**Đáp số.** $\ln|x|-\dfrac12\ln(x^2+1)+C$.
:::

:::exercise Vận dụng
Một sản phẩm mới bán ra với tốc độ $s'(t)=50t\,e^{-0{,}1t}$ chiếc mỗi tuần, $t$ là số tuần kể từ khi ra mắt, và $s(0)=0$. Tìm tổng số sản phẩm đã bán $s(t)$, và cho biết con số ấy tiến tới bao nhiêu khi thời gian kéo dài mãi.

::hint
**Kiến thức:** từng phần với $u=t$, $dv=e^{-0{,}1t}dt$; giới hạn $te^{-0{,}1t}\to0$.

**Gợi ý các bước:**
1. Tính $\displaystyle\int te^{-0{,}1t}dt$.
2. Dùng $s(0)=0$ để tìm hằng số, rồi cho $t\to+\infty$.

::solution
Với $u=t$, $dv=e^{-0{,}1t}dt$, ta có $v=-10e^{-0{,}1t}$:
$$\int te^{-0{,}1t}\,dt=-10te^{-0{,}1t}+10\int e^{-0{,}1t}\,dt=-10te^{-0{,}1t}-100e^{-0{,}1t}+C.$$
Do đó $s(t)=50\left(-10t-100\right)e^{-0{,}1t}+C=-500(t+10)e^{-0{,}1t}+C$.

Từ $s(0)=-5000+C=0$, ta có $C=5000$, nên
$$s(t)=5000-500(t+10)e^{-0{,}1t}.$$

Khi $t\to+\infty$, hàm mũ lấn át đa thức nên $(t+10)e^{-0{,}1t}\to0$ và $s(t)\to5000$.

Vậy tổng số bán ra dần tới $5000$ chiếc. Sau $20$ tuần, con số ấy là khoảng $2970$ chiếc, chưa tới $60\%$ mức trần.

**Đáp số.** $s(t)=5000-500(t+10)e^{-0{,}1t}$; tiến tới $5000$ chiếc.
:::

:::exercise Thử thách
Đặt $I_n=\displaystyle\int\sin^nx\,dx$ với $n\geq2$. Chứng minh công thức truy hồi
$$I_n=-\frac{\sin^{n-1}x\cos x}{n}+\frac{n-1}{n}I_{n-2},$$
rồi dùng nó để tính lại $I_3$.

::hint
**Kiến thức:** từng phần với $u=\sin^{n-1}x$, $dv=\sin x\,dx$; $\cos^2x=1-\sin^2x$.

**Gợi ý các bước:**
1. Từng phần một lần, rồi thay $\cos^2x=1-\sin^2x$.
2. Chuyển $I_n$ về một vế.

::solution
Đặt $u=\sin^{n-1}x$, $dv=\sin x\,dx$, nên $du=(n-1)\sin^{n-2}x\cos x\,dx$ và $v=-\cos x$. Ta có
$$I_n=-\sin^{n-1}x\cos x+(n-1)\int\sin^{n-2}x\cos^2x\,dx.$$
Thay $\cos^2x=1-\sin^2x$: tích phân cuối bằng $I_{n-2}-I_n$. Do đó
$$I_n=-\sin^{n-1}x\cos x+(n-1)I_{n-2}-(n-1)I_n,$$
và chuyển vế được $nI_n=-\sin^{n-1}x\cos x+(n-1)I_{n-2}$, chính là công thức cần chứng minh.

Với $n=3$, dùng $I_1=-\cos x+C$:
$$I_3=-\frac{\sin^2x\cos x}{3}-\frac23\cos x+C.$$
Thay $\sin^2x=1-\cos^2x$, ta được $I_3=-\cos x+\dfrac{\cos^3x}{3}+C$, khớp với kết quả trong bài.

**Đáp số.** Đã chứng minh; $I_3=-\cos x+\dfrac{\cos^3x}{3}+C$.
:::

## Kiểm tra mini

:::quiz
::mc NB
$\displaystyle\int\frac{dx}{1+x^2}$ bằng
A. $\ln(1+x^2)+C$.
B. $\arcsin x+C$.
C. $\arctan x+C$.
D. $\dfrac{1}{2x}\ln(1+x^2)+C$.
::key C
$(\arctan x)'=\frac{1}{1+x^2}$. Phương án A có đạo hàm $\frac{2x}{1+x^2}$.

::mc TH
$\displaystyle\int xe^x\,dx$ bằng
A. $(x-1)e^x+C$.
B. $xe^x+C$.
C. $\dfrac{x^2}{2}e^x+C$.
D. $(x+1)e^x+C$.
::key A
Từng phần: $xe^x-\int e^xdx=(x-1)e^x+C$. Phương án D có đạo hàm $(x+2)e^x$.

::mc TH
$\displaystyle\int\frac{dx}{x^2-1}$ bằng
A. $\arctan x+C$.
B. $\ln|x^2-1|+C$.
C. $\dfrac12\ln\left|\dfrac{x+1}{x-1}\right|+C$.
D. $\dfrac12\ln\left|\dfrac{x-1}{x+1}\right|+C$.
::key D
$\frac{1}{x^2-1}=\frac12\left(\frac{1}{x-1}-\frac{1}{x+1}\right)$. Phương án C ngược dấu.

::mc VD
$\displaystyle\int\ln x\,dx$ bằng
A. $\dfrac1x+C$.
B. $x\ln x-x+C$.
C. $x\ln x+C$.
D. $\dfrac{\ln^2x}{2}+C$.
::key B
Từng phần với $u=\ln x$, $dv=dx$: $x\ln x-\int x\cdot\frac1x\,dx=x\ln x-x+C$.

::tf NB TH TH VD
Xét $\displaystyle\int\frac{dx}{x(x+1)}$ với $x>0$. Xét tính đúng sai của các mệnh đề sau:
a) Tích phân bằng $\ln|x(x+1)|+C$.
b) $\dfrac{1}{x(x+1)}=\dfrac1x-\dfrac{1}{x+1}$.
c) $F(x)=\ln\dfrac{x}{x+1}$ là một nguyên hàm.
d) $F(x)=\ln\dfrac{x}{x+1}$ nghịch biến trên $(0;+\infty)$.
::key S Đ Đ S
a) Sai: đó là nguyên hàm của $\frac{2x+1}{x(x+1)}$. b) Đúng. c) Đúng: suy ra từ b). d) Sai: $F'(x)=\frac{1}{x(x+1)}>0$, nên $F$ đồng biến.

::sa TH
Cho $F$ là nguyên hàm của $f(x)=2xe^{x^2}$ thoả mãn $F(0)=1$. Tính $F(1)$ (làm tròn đến hàng phần trăm).
::key 2,72
Đặt $u=x^2$: $F(x)=e^{x^2}+C$, $F(0)=1$ nên $C=0$, và $F(1)=e\approx2{,}72$.

::sa VD
Một quả bóng được ném thẳng lên từ độ cao $1{,}5$ m với vận tốc $v(t)=20-10t$ (m/s). Biết độ cao $h(t)$ là nguyên hàm của $v(t)$, hỏi quả bóng lên cao nhất bao nhiêu mét?
::key 21,5
$h(t)=1{,}5+20t-5t^2$. $h'(t)=0$ khi $t=2$, và $h(2)=1{,}5+40-20=21{,}5$ m.
:::
