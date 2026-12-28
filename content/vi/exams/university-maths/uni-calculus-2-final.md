---
title: Đề ôn thi cuối kì Giải tích 2
description: Đề luyện tự luận 120 phút gồm 12 câu, phủ đủ tiếp diện, độ cong, tích phân bội, Gamma và Beta, tích phân đường, Green, Gauss–Ostrogradsky và Stokes.
minutes: 120
type: exam
---

Đề này mô phỏng một bài thi cuối kì Giải tích 2 ở các trường kĩ thuật: toàn tự luận, $12$ câu, làm trong $120$ phút, không dùng tài liệu. Các câu đi theo thứ tự của học phần, từ ứng dụng hình học đến các công thức Green, Gauss–Ostrogradsky và Stokes. Bạn hãy bấm giờ, làm trọn đề trên giấy như thi thật, rồi mới mở gợi ý và lời giải để tự chấm.

Với Giải tích 2, phần lớn điểm bị mất không phải vì không biết công thức mà vì đặt cận sai, quên thừa số Jacobi hoặc lấy nhầm hướng. Vì vậy, với mỗi câu, bạn hãy vẽ miền hay vật thể trước khi viết bất kì tích phân nào. Câu nào sai, bạn bấm vào đường dẫn "Ôn lại" ở cuối lời giải để quay về đúng bài.

## Phần 1. Ứng dụng hình học

:::exercise
Viết phương trình tiếp diện và pháp tuyến của mặt $z=x^2+2y^2$ tại điểm $M(1;1;3)$.

::hint
**Kiến thức:** tiếp diện của $z=f(x,y)$: $z-z_0=f'_x(x-x_0)+f'_y(y-y_0)$; pháp tuyến có vectơ chỉ phương $\left(f'_x;f'_y;-1\right)$.

**Gợi ý các bước:**
1. $f'_x=2x=2$, $f'_y=4y=4$ tại $(1;1)$.
2. Viết tiếp diện, rồi pháp tuyến.

::solution
Tiếp diện: $z-3=2(x-1)+4(y-1)$, tức $2x+4y-z=3$. Pháp tuyến: $\dfrac{x-1}2=\dfrac{y-1}4=\dfrac{z-3}{-1}$.

**Đáp số.** $2x+4y-z=3$; $\frac{x-1}2=\frac{y-1}4=\frac{z-3}{-1}$. Ôn lại: [Ứng dụng hình học của phép tính vi phân](lesson:uni-calc2-geometry).
:::

:::exercise
Tính độ cong của đường cong $\vec r(t)=\left(t,t^2,t^3\right)$ tại điểm ứng với $t=0$.

::hint
**Kiến thức:** $k=\frac{\lvert\vec r\,'\times\vec r\,''\rvert}{\lvert\vec r\,'\rvert^3}$.

**Gợi ý các bước:**
1. $\vec r\,'(0)=(1;0;0)$, $\vec r\,''(0)=(0;2;0)$.
2. Tính tích có hướng.

::solution
$\vec r\,'(0)\times\vec r\,''(0)=(0;0;2)$, độ dài $2$; $\lvert\vec r\,'(0)\rvert=1$. Vậy $k=2$.

Tại gốc, đường cong gần như trùng với parabol $y=x^2$ nằm trong mặt phẳng $Oxy$, mà parabol ấy có độ cong $2$ tại đỉnh.

**Đáp số.** $k=2$. Ôn lại: [Ứng dụng hình học của phép tính vi phân](lesson:uni-calc2-geometry).
:::

## Phần 2. Tích phân bội và tích phân phụ thuộc tham số

:::exercise
Tính $\displaystyle\int_0^1dy\int_y^1e^{x^2}\,dx$.

::hint
**Kiến thức:** nguyên hàm của $e^{x^2}$ không sơ cấp, nên phải đổi thứ tự.

**Gợi ý các bước:**
1. Miền là tam giác $0\leq y\leq x\leq1$.
2. Mô tả lại: $0\leq x\leq1$, $0\leq y\leq x$.

::solution
$$\int_0^1dx\int_0^xe^{x^2}dy=\int_0^1xe^{x^2}dx=\frac{e-1}2.$$

**Đáp số.** $\frac{e-1}2$. Ôn lại: [Tích phân kép](lesson:uni-calc2-double-integrals).
:::

:::exercise
Tính $\displaystyle\iint_D\left(x^2+y^2\right)dx\,dy$ với $D:x^2+y^2\leq2x$.

::hint
**Kiến thức:** hình tròn đi qua gốc: $0\leq r\leq2\cos\varphi$, $-\frac\pi2\leq\varphi\leq\frac\pi2$.

**Gợi ý các bước:**
1. Hàm nhân $r$ thành $r^3$.
2. $\int_{-\pi/2}^{\pi/2}\cos^4\varphi\,d\varphi=\frac{3\pi}8$.

::solution
$$I=\int_{-\pi/2}^{\pi/2}d\varphi\int_0^{2\cos\varphi}r^3\,dr=\int_{-\pi/2}^{\pi/2}4\cos^4\varphi\,d\varphi=4\cdot\frac{3\pi}8=\frac{3\pi}2.$$

**Đáp số.** $\frac{3\pi}2$. Ôn lại: [Đổi biến trong tích phân kép và toạ độ cực](lesson:uni-calc2-polar).
:::

:::exercise
Tính $\displaystyle\iiint_Vz\,dx\,dy\,dz$, với $V$ là phần khối cầu $x^2+y^2+z^2\leq4$ nằm phía trên mặt nón $z=\sqrt{x^2+y^2}$.

::hint
**Kiến thức:** toạ độ cầu; mặt nón là $\theta=\frac\pi4$.

**Gợi ý các bước:**
1. $V$: $0\leq\rho\leq2$, $0\leq\theta\leq\frac\pi4$, $0\leq\varphi\leq2\pi$.
2. $z\cdot J=\rho^3\cos\theta\sin\theta$.

::solution
$$I=\int_0^{2\pi}d\varphi\int_0^{\pi/4}\cos\theta\sin\theta\,d\theta\int_0^2\rho^3\,d\rho=2\pi\cdot\frac14\cdot4=2\pi.$$

**Đáp số.** $2\pi$. Ôn lại: [Tích phân bội ba](lesson:uni-calc2-triple-integrals).
:::

:::exercise Vận dụng
Một bể nước có dạng nửa khối cầu bán kính $2$ m, miệng bể nằm ngang ở trên. Người ta đổ nước vào đến độ sâu $1$ m tính từ đáy. Tính thể tích nước trong bể.

::hint
**Kiến thức:** đặt tâm cầu tại gốc, đáy bể ở $z=-2$; nước chiếm phần $-2\leq z\leq-1$ của khối cầu. Thiết diện ở độ cao $z$ là hình tròn bán kính $\sqrt{4-z^2}$.

**Gợi ý các bước:**
1. $V=\int_{-2}^{-1}\pi\left(4-z^2\right)dz$.
2. Tính và đổi ra lít.

::solution
$$V=\pi\left[4z-\frac{z^3}3\right]_{-2}^{-1}=\pi\left(-\frac{11}3+\frac{16}3\right)=\frac{5\pi}3\approx5{,}24\text{ m}^3,$$
khoảng $5236$ lít. Bể đầy chứa $\frac{16\pi}3\approx16{,}76$ m³, nên mực nước bằng một nửa độ sâu nhưng thể tích chưa tới một phần ba bể, vì đáy bể hẹp.

**Đáp số.** $\frac{5\pi}3$ m³, khoảng $5236$ lít. Ôn lại: [Tích phân bội ba](lesson:uni-calc2-triple-integrals).
:::

:::exercise
Dùng hàm Gamma và Beta tính a) $\displaystyle\int_0^{\pi/2}\sin^5x\cos^3x\,dx$; b) $\displaystyle\int_0^{+\infty}x^6e^{-x^2}dx$.

::hint
**Kiến thức:** $\int_0^{\pi/2}\sin^{2p-1}\cos^{2q-1}=\frac12B(p,q)$; với $e^{-x^2}$, đặt $t=x^2$.

**Gợi ý các bước:**
1. a) $p=3$, $q=2$.
2. b) Tích phân thành $\frac12\Gamma\left(\frac72\right)$, với $\Gamma\left(\frac72\right)=\frac{15\sqrt\pi}8$.

::solution
a) $\frac12B(3;2)=\frac12\cdot\frac{2!\cdot1!}{4!}=\frac1{24}$.

b) Với $t=x^2$: $\int_0^{+\infty}x^6e^{-x^2}dx=\frac12\int_0^{+\infty}t^{5/2}e^{-t}dt=\frac12\Gamma\left(\frac72\right)=\frac{15\sqrt\pi}{16}$.

**Đáp số.** a) $\frac1{24}$; b) $\frac{15\sqrt\pi}{16}$. Ôn lại: [Tích phân phụ thuộc tham số](lesson:uni-calc2-parameter-integrals).
:::

## Phần 3. Tích phân đường, tích phân mặt và lí thuyết trường

:::exercise
Tính $\displaystyle\int_C(x+y)\,ds$, với $C$ là phần đường tròn $x^2+y^2=4$ trong góc phần tư thứ nhất.

::hint
**Kiến thức:** $x=2\cos t$, $y=2\sin t$, $ds=2\,dt$.

**Gợi ý các bước:**
1. $0\leq t\leq\frac\pi2$.
2. $\int_0^{\pi/2}(2\cos t+2\sin t)\cdot2\,dt$.

::solution
$I=4(1+1)=8$.

**Đáp số.** $8$. Ôn lại: [Tích phân đường loại một](lesson:uni-calc2-line-integral-1).
:::

:::exercise
Tính $\displaystyle\oint_C\left(x^2-y\right)dx+\left(x+y^2\right)dy$, với $C$ là elip $\dfrac{x^2}4+\dfrac{y^2}9=1$ đi theo hướng dương.

::hint
**Kiến thức:** công thức Green; diện tích elip là $\pi ab$.

**Gợi ý các bước:**
1. $Q'_x-P'_y=1-(-1)=2$.
2. Diện tích elip là $6\pi$.

::solution
$I=\iint_D2\,dx\,dy=2\cdot6\pi=12\pi$.

**Đáp số.** $12\pi$. Ôn lại: [Tích phân đường loại hai và công thức Green](lesson:uni-calc2-line-integral-2).
:::

:::exercise
Chứng minh biểu thức $\left(e^x\sin y+2x\right)dx+\left(e^x\cos y-1\right)dy$ là vi phân toàn phần, tìm hàm $u$ và tính tích phân của nó từ $O(0;0)$ đến $A(1;\pi)$.

::hint
**Kiến thức:** $P'_y=Q'_x$; $u=\int P\,dx+g(y)$.

**Gợi ý các bước:**
1. $P'_y=e^x\cos y=Q'_x$.
2. $u=e^x\sin y+x^2+g(y)$, rồi tìm $g$.

::solution
$P'_y=Q'_x=e^x\cos y$ trên cả mặt phẳng. Từ $u'_y=e^x\cos y+g'(y)=e^x\cos y-1$ được $g=-y$, nên $u=e^x\sin y+x^2-y$. Tích phân bằng $u(1;\pi)-u(0;0)=1-\pi$.

**Đáp số.** $u=e^x\sin y+x^2-y+C$; tích phân bằng $1-\pi$. Ôn lại: [Tích phân đường loại hai và công thức Green](lesson:uni-calc2-line-integral-2).
:::

:::exercise
Tính $\displaystyle\iint_Sx^3\,dy\,dz+y^3\,dz\,dx+z^3\,dx\,dy$, với $S$ là phía ngoài mặt cầu $x^2+y^2+z^2=1$.

::hint
**Kiến thức:** công thức Gauss–Ostrogradsky; toạ độ cầu.

**Gợi ý các bước:**
1. $\operatorname{div}\vec F=3\left(x^2+y^2+z^2\right)=3\rho^2$.
2. $\iiint3\rho^2\cdot\rho^2\sin\theta$.

::solution
$$I=3\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_0^1\rho^4\,d\rho=3\cdot4\pi\cdot\frac15=\frac{12\pi}5.$$

**Đáp số.** $\frac{12\pi}5$. Ôn lại: [Tích phân mặt, công thức Gauss–Ostrogradsky và Stokes](lesson:uni-calc2-surface-integrals).
:::

:::exercise
Tính $\displaystyle\oint_C(y-z)\,dx+(z-x)\,dy+(x-y)\,dz$, với $C$ là giao tuyến của mặt trụ $x^2+y^2=1$ và mặt phẳng $x+z=1$, đi ngược chiều kim đồng hồ khi nhìn từ phía dương trục $Oz$.

::hint
**Kiến thức:** công thức Stokes; chọn $S$ là phần mặt phẳng $x+z=1$ nằm trong mặt trụ.

**Gợi ý các bước:**
1. $\operatorname{rot}\vec F=(-2;-2;-2)$; pháp tuyến phía trên $\vec n=\frac1{\sqrt2}(1;0;1)$.
2. Diện tích $S$ bằng diện tích hình chiếu $\pi$ nhân $\sqrt2$.

::solution
$\operatorname{rot}\vec F\cdot\vec n=\frac{-2-2}{\sqrt2}=-2\sqrt2$, còn diện tích $S$ là $\pi\sqrt2$. Theo Stokes,
$$I=-2\sqrt2\cdot\pi\sqrt2=-4\pi.$$
Kiểm tra bằng tham số hoá $x=\cos t$, $y=\sin t$, $z=1-\cos t$ cũng cho $-4\pi$.

**Đáp số.** $-4\pi$. Ôn lại: [Tích phân mặt, công thức Gauss–Ostrogradsky và Stokes](lesson:uni-calc2-surface-integrals).
:::

:::exercise
Cho $u=x^3+y^3+z^3-3xyz$. Tính đạo hàm của $u$ tại $M(1;2;-1)$ theo hướng vectơ $\vec l=(1;2;2)$, và giá trị lớn nhất của đạo hàm theo hướng tại $M$.

::hint
**Kiến thức:** $\frac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\vec l_0$; giá trị lớn nhất là $\lvert\operatorname{grad}u\rvert$.

**Gợi ý các bước:**
1. $\operatorname{grad}u(M)=(9;15;-3)$.
2. $\vec l_0=\frac13(1;2;2)$.

::solution
$\frac{\partial u}{\partial\vec l}(M)=\frac{9+30-6}3=11$. Giá trị lớn nhất là $\sqrt{81+225+9}=3\sqrt{35}\approx17{,}7$.

**Đáp số.** $11$; $3\sqrt{35}$. Ôn lại: [Lí thuyết trường](lesson:uni-calc2-field-theory).
:::

## Sau khi chấm

Với Giải tích 2, khi chấm bạn hãy nhìn vào ba chỗ hay sai nhất: cận của tích phân (đã vẽ miền chưa), thừa số Jacobi ($r$, $\rho^2\sin\theta$, $\lvert J\rvert$) và hướng (hướng dương của đường cong, phía ngoài của mặt). Những lỗi về công thức cần đọc lại [tờ công thức Giải tích 2](lesson:uni-calculus-2-formula-sheet). Sau vài ngày, hãy làm lại những câu đã sai mà không nhìn lời giải.
