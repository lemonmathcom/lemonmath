---
title: Đề ôn thi cuối kì Phương trình vi phân
description: Đề luyện tự luận 120 phút gồm 12 câu: phương trình cấp một các dạng, phương trình tuyến tính cấp hai, cộng hưởng, hệ phương trình và biến đổi Laplace.
minutes: 120
type: exam
---

Đề này mô phỏng một bài thi cuối kì Phương trình vi phân ở các trường kĩ thuật: toàn tự luận, $12$ câu, làm trong $120$ phút, không dùng tài liệu. Các câu đi theo thứ tự của học phần: phương trình cấp một, phương trình tuyến tính cấp hai, rồi hệ phương trình và phép biến đổi Laplace. Bạn hãy bấm giờ, làm trọn đề trên giấy như thi thật, rồi mới mở gợi ý và lời giải để tự chấm.

Với môn này, bước đầu tiên của mỗi câu luôn là **nhận dạng**. Trước khi viết bất kì phép biến đổi nào, bạn hãy ghi ra một dòng: "Đây là phương trình …". Câu nào sai, bạn bấm vào đường dẫn "Ôn lại" ở cuối lời giải để quay về đúng bài.

## Phần 1. Phương trình cấp một

:::exercise
Giải bài toán $\left(1+x^2\right)y'=xy$, $y(0)=2$.

::hint
**Kiến thức:** phương trình tách biến.

**Gợi ý các bước:**
1. $\frac{dy}y=\frac{x\,dx}{1+x^2}$.
2. Lấy tích phân hai vế, thay điều kiện đầu.

::solution
$\ln\lvert y\rvert=\frac12\ln\left(1+x^2\right)+C_1$, nên $y=C\sqrt{1+x^2}$. Từ $y(0)=2$ được $C=2$.

**Đáp số.** $y=2\sqrt{1+x^2}$. Ôn lại: [Phương trình vi phân cấp một tách biến và đẳng cấp](lesson:uni-ode-separable).
:::

:::exercise
Giải bài toán $xy'-y=x^2\cos x$, $y\left(\frac\pi2\right)=\frac\pi2$, với $x>0$.

::hint
**Kiến thức:** phương trình tuyến tính cấp một.

**Gợi ý các bước:**
1. Chia cho $x$: $y'-\frac yx=x\cos x$, $\mu=\frac1x$.
2. $\left(\frac yx\right)'=\cos x$.

::solution
$\frac yx=\sin x+C$, nên $y=x(\sin x+C)$. Thay $x=\frac\pi2$: $\frac\pi2(1+C)=\frac\pi2$, nên $C=0$.

**Đáp số.** $y=x\sin x$. Ôn lại: [Phương trình tuyến tính cấp một, Bernoulli và phương trình vi phân toàn phần](lesson:uni-ode-linear).
:::

:::exercise
Giải phương trình $\left(x^2+y^2\right)dx-2xy\,dy=0$.

::hint
**Kiến thức:** phương trình đẳng cấp.

**Gợi ý các bước:**
1. $y'=\frac{x^2+y^2}{2xy}$; đặt $y=ux$.
2. $xu'=\frac{1-u^2}{2u}$, tách biến.

::solution
$\frac{2u\,du}{1-u^2}=\frac{dx}x$, nên $-\ln\left\lvert1-u^2\right\rvert=\ln\lvert x\rvert+C_1$, tức $\left(1-u^2\right)x=C$. Thay $u=\frac yx$: $\frac{x^2-y^2}x=C$.

**Đáp số.** $x^2-y^2=Cx$. Ôn lại: [Phương trình vi phân cấp một tách biến và đẳng cấp](lesson:uni-ode-separable).
:::

:::exercise
Giải phương trình $\left(2x+y\cos(xy)\right)dx+\left(x\cos(xy)-2y\right)dy=0$.

::hint
**Kiến thức:** phương trình vi phân toàn phần.

**Gợi ý các bước:**
1. Kiểm tra $M_y=N_x=\cos(xy)-xy\sin(xy)$.
2. $F=x^2+\sin(xy)+\varphi(y)$.

::solution
$M_y=\cos(xy)-xy\sin(xy)=N_x$. Lấy nguyên hàm $M$ theo $x$: $F=x^2+\sin(xy)+\varphi(y)$. $F_y=x\cos(xy)+\varphi'(y)=x\cos(xy)-2y$, nên $\varphi=-y^2$.

**Đáp số.** $x^2+\sin(xy)-y^2=C$. Ôn lại: [Phương trình tuyến tính cấp một, Bernoulli và phương trình vi phân toàn phần](lesson:uni-ode-linear).
:::

## Phần 2. Phương trình tuyến tính cấp hai

:::exercise
Giải bài toán $y''+2y'-3y=0$, $y(0)=0$, $y'(0)=4$.

::hint
**Kiến thức:** phương trình đặc trưng hai nghiệm thực.

**Gợi ý các bước:**
1. $r^2+2r-3=0$: $r=1$, $r=-3$.
2. $C_1+C_2=0$, $C_1-3C_2=4$.

::solution
$y=C_1e^x+C_2e^{-3x}$; $C_2=-1$, $C_1=1$.

**Đáp số.** $y=e^x-e^{-3x}$. Ôn lại: [Phương trình tuyến tính cấp hai thuần nhất](lesson:uni-ode-second-order).
:::

:::exercise
Giải phương trình $y''-4y=8x^2$.

::hint
**Kiến thức:** vế phải đa thức, $0$ không là nghiệm đặc trưng.

**Gợi ý các bước:**
1. Nghiệm thuần nhất $C_1e^{2x}+C_2e^{-2x}$.
2. $y_p=Ax^2+Bx+C$.

::solution
$y_p''-4y_p=2A-4Ax^2-4Bx-4C=8x^2$, nên $A=-2$, $B=0$, $2A-4C=0$ tức $C=-1$.

**Đáp số.** $y=C_1e^{2x}+C_2e^{-2x}-2x^2-1$. Ôn lại: [Phương trình tuyến tính cấp hai không thuần nhất](lesson:uni-ode-nonhomogeneous).
:::

:::exercise
Giải phương trình $y''+y=4\sin x$.

::hint
**Kiến thức:** cộng hưởng, $i$ là nghiệm đặc trưng.

**Gợi ý các bước:**
1. $y_p=x(A\cos x+B\sin x)$.
2. $y_p''+y_p=-2A\sin x+2B\cos x$.

::solution
$-2A=4$, $2B=0$, nên $A=-2$, $B=0$.

**Đáp số.** $y=C_1\cos x+C_2\sin x-2x\cos x$. Ôn lại: [Phương trình tuyến tính cấp hai không thuần nhất](lesson:uni-ode-nonhomogeneous).
:::

:::exercise
Giải phương trình $y''-2y'+y=\dfrac{e^x}x$ với $x>0$.

::hint
**Kiến thức:** biến thiên hằng số, $y_1=e^x$, $y_2=xe^x$, $W=e^{2x}$.

**Gợi ý các bước:**
1. $C_1'=-\frac{y_2f}W$, $C_2'=\frac{y_1f}W$.
2. Lấy nguyên hàm.

::solution
$C_1'=-\frac{xe^x\cdot e^x/x}{e^{2x}}=-1$, $C_2'=\frac{e^x\cdot e^x/x}{e^{2x}}=\frac1x$. Vậy $C_1=-x$, $C_2=\ln x$, và $y_p=-xe^x+xe^x\ln x$. Số hạng $-xe^x$ đã nằm trong nghiệm thuần nhất.

**Đáp số.** $y=\left(C_1+C_2x+x\ln x\right)e^x$. Ôn lại: [Phương trình tuyến tính cấp hai không thuần nhất](lesson:uni-ode-nonhomogeneous).
:::

:::exercise Vận dụng
Một vật dao động theo $x''+2x'+5x=0$, với $x(0)=2$, $x'(0)=0$. Tìm $x(t)$, cho biết kiểu dao động và tính $x\left(\frac\pi2\right)$ (làm tròn đến hàng phần trăm).

::hint
**Kiến thức:** nghiệm phức $-1\pm2i$.

**Gợi ý các bước:**
1. $x=e^{-t}\left(C_1\cos2t+C_2\sin2t\right)$.
2. $C_1=2$; $x'(0)=-C_1+2C_2=0$.

::solution
$C_2=1$, nên $x=e^{-t}(2\cos2t+\sin2t)$: dao động tắt dần (cản yếu) với chu kì $\pi$. Tại $t=\frac\pi2$: $x=e^{-\pi/2}(2\cos\pi+\sin\pi)=-2e^{-\pi/2}\approx-0{,}42$.

**Đáp số.** $x=e^{-t}(2\cos2t+\sin2t)$, cản yếu, $x\left(\frac\pi2\right)\approx-0{,}42$. Ôn lại: [Phương trình tuyến tính cấp hai thuần nhất](lesson:uni-ode-second-order).
:::

## Phần 3. Hệ phương trình và phép biến đổi Laplace

:::exercise
Giải bài toán $x'=3x+4y$, $y'=4x-3y$, $x(0)=1$, $y(0)=3$.

::hint
**Kiến thức:** phương pháp trị riêng.

**Gợi ý các bước:**
1. $\det(A-\lambda I)=\lambda^2-25$: $\lambda=\pm5$.
2. Véc-tơ riêng $(2;1)$ cho $\lambda=5$ và $(1;-2)$ cho $\lambda=-5$.

::solution
$x=2C_1e^{5t}+C_2e^{-5t}$, $y=C_1e^{5t}-2C_2e^{-5t}$. Điều kiện đầu: $2C_1+C_2=1$, $C_1-2C_2=3$, nên $C_1=1$, $C_2=-1$.

**Đáp số.** $x=2e^{5t}-e^{-5t}$, $y=e^{5t}+2e^{-5t}$. Ôn lại: [Hệ phương trình vi phân tuyến tính](lesson:uni-ode-systems).
:::

:::exercise
Dùng phép biến đổi Laplace giải bài toán $y''+4y'+3y=e^{-2t}$, $y(0)=0$, $y'(0)=0$.

::hint
**Kiến thức:** $\mathcal L\{y''\}=s^2Y$ khi các điều kiện đầu bằng $0$.

**Gợi ý các bước:**
1. $\left(s^2+4s+3\right)Y=\frac1{s+2}$.
2. Tách $\frac1{(s+1)(s+2)(s+3)}$.

::solution
$Y=\frac{1/2}{s+1}-\frac1{s+2}+\frac{1/2}{s+3}$.

**Đáp số.** $y=\frac12e^{-t}-e^{-2t}+\frac12e^{-3t}$. Ôn lại: [Phép biến đổi Laplace và ứng dụng giải phương trình vi phân](lesson:uni-ode-laplace).
:::

:::exercise
Dùng phép biến đổi Laplace giải bài toán $y'+2y=u_1(t)$, $y(0)=1$, trong đó $u_1$ là hàm bậc thang bằng $0$ khi $t<1$ và bằng $1$ khi $t\geq1$.

::hint
**Kiến thức:** $\mathcal L\{u_1\}=\frac{e^{-s}}s$, dịch chuyển theo $t$.

**Gợi ý các bước:**
1. $(s+2)Y=1+\frac{e^{-s}}s$.
2. $\frac1{s(s+2)}=\frac12\left(\frac1s-\frac1{s+2}\right)$.

::solution
$Y=\frac1{s+2}+\frac12e^{-s}\left(\frac1s-\frac1{s+2}\right)$. Biến đổi ngược:
$$y=e^{-2t}+\frac12u_1(t)\left(1-e^{-2(t-1)}\right).$$
Khi $t<1$, $y=e^{-2t}$ giảm dần; từ $t=1$, nguồn được bật và $y$ dần tiến về $\frac12$.

**Đáp số.** $y=e^{-2t}+\frac12u_1(t)\left(1-e^{-2(t-1)}\right)$. Ôn lại: [Phép biến đổi Laplace và ứng dụng giải phương trình vi phân](lesson:uni-ode-laplace).
:::

## Sau khi chấm

Với Phương trình vi phân, khi chấm bạn hãy nhìn vào ba chỗ hay sai nhất: nhận dạng sai loại phương trình, quên nhân $x^s$ khi vế phải trùng nghiệm đặc trưng, và thay điều kiện đầu vào nghiệm chưa đầy đủ (thiếu nghiệm riêng). Những lỗi về công thức cần đọc lại [tờ công thức Phương trình vi phân](lesson:uni-ode-formula-sheet). Sau vài ngày, hãy làm lại những câu đã sai mà không nhìn lời giải.
