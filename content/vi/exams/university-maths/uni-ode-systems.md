---
title: Hệ phương trình vi phân tuyến tính
description: Hệ hai phương trình cấp một, phương pháp khử, phương pháp trị riêng cho hệ hệ số hằng, nghiệm phức, trị riêng bội và mô hình hai bể nối nhau.
minutes: 60
---

:::goals
- Viết hệ phương trình vi phân tuyến tính dưới dạng ma trận $\mathbf x'=A\mathbf x$, và đưa phương trình cấp hai về hệ cấp một.
- Giải hệ hai phương trình bằng phương pháp khử.
- Giải hệ hệ số hằng bằng trị riêng và véc-tơ riêng, kể cả khi trị riêng phức.
- Đọc dáng điệu nghiệm khi $t\to+\infty$ từ dấu của các trị riêng.
:::

Trong thực tế, các đại lượng hiếm khi thay đổi một mình. Lượng muối ở hai bể nối với nhau, số thỏ và số cáo trên một đồng cỏ, dòng điện ở hai nhánh của một mạch: mỗi đại lượng thay đổi theo chính nó và theo đại lượng kia. Khi đó ta có một **hệ phương trình vi phân**, trong đó các ẩn hàm ràng buộc lẫn nhau.

Bài này là nơi Đại số tuyến tính và Phương trình vi phân gặp nhau. Trị riêng và véc-tơ riêng, những khái niệm có lúc trông rất trừu tượng, hoá ra là chìa khoá để tách một hệ phức tạp thành những phương trình đơn giản, mỗi phương trình chỉ là một hàm mũ.

:::note Bài này trong đề cương
Ứng với phần hệ phương trình vi phân tuyến tính trong Giải tích 3 ở Đại học Bách khoa Hà Nội; ở MIT thuộc 18.03, phần hệ tuyến tính.
:::

## Hệ tuyến tính và dạng ma trận

:::definition Hệ tuyến tính cấp một hệ số hằng
Hệ hai phương trình
$$\begin{cases}x'=a_{11}x+a_{12}y+f_1(t)\\y'=a_{21}x+a_{22}y+f_2(t)\end{cases}$$
viết gọn là $\mathbf x'=A\mathbf x+\mathbf f(t)$, với $\mathbf x=\begin{pmatrix}x\\y\end{pmatrix}$ và $A=\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix}$. Khi $\mathbf f\equiv\mathbf0$, hệ gọi là **thuần nhất**.
:::

Mọi phương trình cấp hai đều đưa được về hệ cấp một. Với $y''+ay'+by=0$, đặt $x_1=y$, $x_2=y'$:
$$\begin{cases}x_1'=x_2\\x_2'=-bx_1-ax_2\end{cases}\qquad A=\begin{pmatrix}0&1\\-b&-a\end{pmatrix}.$$
Phương trình đặc trưng của ma trận này, $\lambda^2+a\lambda+b=0$, chính là phương trình đặc trưng của phương trình cấp hai. Hai lí thuyết là một.

## Phương pháp khử

Ý tưởng giống phép thế khi giải hệ phương trình đại số: từ một phương trình rút một ẩn, thay vào phương trình kia để được một phương trình cấp hai cho một ẩn duy nhất.

:::example Khử một ẩn
Giải hệ $x'=4x-y$, $y'=x+2y$.

**Lời giải.** Từ phương trình đầu: $y=4x-x'$, nên $y'=4x'-x''$. Thay vào phương trình thứ hai:
$$4x'-x''=x+2(4x-x')\iff x''-6x'+9x=0.$$
Phương trình đặc trưng có nghiệm kép $3$, nên $x=(C_1+C_2t)e^{3t}$. Khi đó
$$y=4x-x'=(C_1-C_2+C_2t)e^{3t}.$$
Bạn không cần lấy nguyên hàm lần nữa để tìm $y$: chỉ cần thay $x$ vào công thức rút ra ở bước đầu, nhờ đó không xuất hiện thêm hằng số thừa.
:::

## Phương pháp trị riêng

Thử nghiệm dạng $\mathbf x=\mathbf ve^{\lambda t}$ cho hệ thuần nhất $\mathbf x'=A\mathbf x$: thay vào được $\lambda\mathbf ve^{\lambda t}=A\mathbf ve^{\lambda t}$, tức $A\mathbf v=\lambda\mathbf v$. Vậy $\mathbf ve^{\lambda t}$ là nghiệm khi và chỉ khi $\lambda$ là **trị riêng** và $\mathbf v$ là **véc-tơ riêng** của $A$.

:::theorem Nghiệm của hệ khi $A$ có hai trị riêng thực phân biệt
Nếu $A$ có hai trị riêng thực phân biệt $\lambda_1,\lambda_2$ với véc-tơ riêng $\mathbf v_1,\mathbf v_2$, thì nghiệm tổng quát của $\mathbf x'=A\mathbf x$ là
$$\mathbf x=C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}.$$
:::

:::example Hai trị riêng thực
Giải bài toán $x'=x+2y$, $y'=2x+y$, $x(0)=2$, $y(0)=0$.

**Lời giải.** $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$, phương trình đặc trưng $(1-\lambda)^2-4=0$, nên $\lambda_1=3$, $\lambda_2=-1$. Véc-tơ riêng: với $\lambda=3$, $\mathbf v_1=\begin{pmatrix}1\\1\end{pmatrix}$; với $\lambda=-1$, $\mathbf v_2=\begin{pmatrix}1\\-1\end{pmatrix}$. Nghiệm tổng quát:
$$x=C_1e^{3t}+C_2e^{-t},\qquad y=C_1e^{3t}-C_2e^{-t}.$$
Điều kiện đầu: $C_1+C_2=2$, $C_1-C_2=0$, nên $C_1=C_2=1$. Vậy $x=e^{3t}+e^{-t}$, $y=e^{3t}-e^{-t}$.
:::

Khi trị riêng phức $\lambda=\alpha\pm i\beta$, ta lấy phần thực và phần ảo của nghiệm phức $\mathbf ve^{(\alpha+i\beta)t}$ làm hai nghiệm thực độc lập, giống hệt cách làm với phương trình cấp hai.

:::example Trị riêng phức
Giải hệ $x'=-x-2y$, $y'=2x-y$.

**Lời giải.** $\det(A-\lambda I)=(\lambda+1)^2+4=0$, nên $\lambda=-1\pm2i$. Với $\lambda=-1+2i$: $(A-\lambda I)\mathbf v=\mathbf0$ cho $-2i\,v_1-2v_2=0$, chọn $\mathbf v=\begin{pmatrix}1\\-i\end{pmatrix}$. Ta có
$$\mathbf ve^{(-1+2i)t}=e^{-t}\begin{pmatrix}\cos2t+i\sin2t\\\sin2t-i\cos2t\end{pmatrix}.$$
Phần thực và phần ảo cho nghiệm tổng quát
$$x=e^{-t}\left(C_1\cos2t+C_2\sin2t\right),\qquad y=e^{-t}\left(C_1\sin2t-C_2\cos2t\right).$$
Điểm $(x;y)$ vừa quay quanh gốc toạ độ, vừa tiến dần về gốc: quỹ đạo là đường xoắn ốc.
:::

## Dáng điệu nghiệm theo trị riêng

Khi $t\to+\infty$, dấu của trị riêng (hay phần thực của nó) cho biết nghiệm đi đâu, mà không cần giải hết:

| Trị riêng của $A$ | Dáng điệu quỹ đạo quanh gốc | Tính ổn định |
|---|---|---|
| hai số âm | mọi nghiệm tiến về gốc (nút hút) | ổn định |
| hai số dương | mọi nghiệm đi ra xa (nút đẩy) | không ổn định |
| trái dấu | đi vào theo một hướng, ra theo hướng kia (điểm yên ngựa) | không ổn định |
| phức, $\alpha<0$ | xoắn ốc vào gốc | ổn định |
| phức, $\alpha>0$ | xoắn ốc ra xa | không ổn định |
| thuần ảo, $\alpha=0$ | đường khép kín quanh gốc (tâm) | ổn định nhưng không tiến về gốc |

## Mô hình hai bể nối nhau

:::example Muối trong hai bể
Hai bể, mỗi bể chứa $50$ lít nước. Ban đầu bể A có $10$ kg muối, bể B là nước tinh khiết. Một máy bơm chuyển $10$ lít/phút từ A sang B, máy khác chuyển $10$ lít/phút từ B về A; nước trong mỗi bể luôn được khuấy đều. Tìm lượng muối $x(t)$, $y(t)$ trong hai bể.

**Lời giải.** Muối rời A với tốc độ $10\cdot\frac x{50}=0{,}2x$ và đến từ B với tốc độ $0{,}2y$:
$$x'=-0{,}2x+0{,}2y,\qquad y'=0{,}2x-0{,}2y.$$
Ma trận có trị riêng $0$ (véc-tơ riêng $(1;1)$) và $-0{,}4$ (véc-tơ riêng $(1;-1)$). Nghiệm $x=C_1+C_2e^{-0{,}4t}$, $y=C_1-C_2e^{-0{,}4t}$; từ $x(0)=10$, $y(0)=0$ được $C_1=C_2=5$:
$$x=5+5e^{-0{,}4t},\qquad y=5-5e^{-0{,}4t}.$$
Tổng $x+y=10$ không đổi, đúng như lượng muối được bảo toàn; về lâu dài mỗi bể có $5$ kg.
:::

:::graph Lượng muối trong hai bể: $x=5+5e^{-0{,}4t}$ giảm từ $10$, $y=5-5e^{-0{,}4t}$ tăng từ $0$, cùng tiến về $5$
alt: Hai đường cong đối xứng qua đường nằm ngang nét đứt ở mức 5: một đường đi xuống từ 10, một đường đi lên từ 0, cả hai tiến dần về 5
x: -0.5..13
y: -0.5..11
plot: 5+5*exp(-0.4*x) ; 0..12
plot: 5-5*exp(-0.4*x) ; 0..12
hline: 5 ; dashed
point: (0, 10) "x(0) = 10"
point: (0, 0) "y(0) = 0"
:::

## Các dạng bài thường gặp trong đề thi

Câu hệ phương trình vi phân trong đề thường cho hệ hai ẩn, hệ số hằng, và cho phép bạn chọn phương pháp. Phương pháp khử chắc tay hơn với hệ không thuần nhất; phương pháp trị riêng gọn hơn với hệ thuần nhất.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Hệ thuần nhất, trị riêng thực phân biệt | $\det(A-\lambda I)=0$ có hai nghiệm thực | $\mathbf x=C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}$ |
| Trị riêng phức | $\lambda=\alpha\pm i\beta$ | tách phần thực, phần ảo của $\mathbf ve^{\lambda t}$, hoặc khử |
| Trị riêng kép | $\lambda_1=\lambda_2$ | khử ẩn, được phương trình có nghiệm kép |
| Hệ không thuần nhất | có thêm $f_1(t)$, $f_2(t)$ | khử ẩn, giải phương trình cấp hai không thuần nhất |
| Bài toán Cauchy | cho $x(0)$, $y(0)$ | thay vào nghiệm tổng quát, giải hệ tìm $C_1,C_2$ |

:::example Hệ thuần nhất bằng trị riêng (đề thi)
Giải hệ $x'=2x+y$, $y'=3x+4y$.

**Lời giải.** $\det(A-\lambda I)=\lambda^2-6\lambda+5=0$, nên $\lambda_1=1$, $\lambda_2=5$. Với $\lambda=1$: $x+y=0$, $\mathbf v_1=(1;-1)$. Với $\lambda=5$: $-3x+y=0$, $\mathbf v_2=(1;3)$. Vậy
$$x=C_1e^t+C_2e^{5t},\qquad y=-C_1e^t+3C_2e^{5t}.$$
:::

:::example Hệ không thuần nhất bằng khử (đề thi)
Giải hệ $x'=y+t$, $y'=x$.

**Lời giải.** Đạo hàm phương trình đầu: $x''=y'+1=x+1$, tức $x''-x=1$. Nghiệm $x=C_1e^t+C_2e^{-t}-1$. Từ phương trình đầu, $y=x'-t$:
$$y=C_1e^t-C_2e^{-t}-t.$$
Kiểm tra: $y'=C_1e^t+C_2e^{-t}-1=x$.
:::

## Thuật ngữ

:::terms
- hệ phương trình vi phân | system of differential equations
- hệ tuyến tính thuần nhất | homogeneous linear system
- phương pháp khử | elimination method
- trị riêng | eigenvalue
- véc-tơ riêng | eigenvector
- mặt phẳng pha | phase plane
- điểm yên ngựa | saddle point
- nút, tâm, tiêu điểm xoắn ốc | node, centre, spiral point
- điểm cân bằng ổn định | stable equilibrium
:::

## Tóm tắt

- Hệ $\mathbf x'=A\mathbf x$; phương trình cấp hai đưa về hệ bằng cách đặt $x_1=y$, $x_2=y'$.
- Khử: rút một ẩn từ một phương trình, thay vào phương trình kia.
- Trị riêng thực phân biệt: $\mathbf x=C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}$.
- Trị riêng phức: lấy phần thực và phần ảo của $\mathbf ve^{\lambda t}$.
- Phần thực của mọi trị riêng âm thì mọi nghiệm tiến về $\mathbf0$.

## Luyện tập

Sau khi giải xong, bạn hãy thay nghiệm trở lại **cả hai** phương trình của hệ. Lỗi thường gặp nhất là nghiệm thoả phương trình này nhưng sai phương trình kia vì chọn nhầm véc-tơ riêng.

:::exercise
Giải hệ $x'=2x$, $y'=-y$.

::hint
**Kiến thức:** hệ tách rời, mỗi phương trình chỉ có một ẩn.

**Gợi ý các bước:**
1. Giải $x'=2x$.
2. Giải $y'=-y$.

::solution
$x=C_1e^{2t}$, $y=C_2e^{-t}$. Ma trận $A$ chéo, nên véc-tơ riêng là các trục toạ độ.

**Đáp số.** $x=C_1e^{2t}$, $y=C_2e^{-t}$.
:::

:::exercise
Giải hệ $x'=y$, $y'=4x$.

::hint
**Kiến thức:** phương pháp khử.

**Gợi ý các bước:**
1. $x''=y'=4x$.
2. $x=C_1e^{2t}+C_2e^{-2t}$, $y=x'$.

::solution
$y=x'=2C_1e^{2t}-2C_2e^{-2t}$.

**Đáp số.** $x=C_1e^{2t}+C_2e^{-2t}$, $y=2C_1e^{2t}-2C_2e^{-2t}$.
:::

:::exercise
Giải hệ $x'=3x-2y$, $y'=2x-2y$ bằng phương pháp trị riêng.

::hint
**Kiến thức:** $\det(A-\lambda I)=\lambda^2-\lambda-2$.

**Gợi ý các bước:**
1. $\lambda_1=2$, $\lambda_2=-1$.
2. Tìm véc-tơ riêng từ $(A-\lambda I)\mathbf v=\mathbf0$.

::solution
$\lambda=2$: $x-2y=0$, $\mathbf v_1=(2;1)$. $\lambda=-1$: $4x-2y=0$, $\mathbf v_2=(1;2)$.

**Đáp số.** $x=2C_1e^{2t}+C_2e^{-t}$, $y=C_1e^{2t}+2C_2e^{-t}$.
:::

:::exercise
Giải bài toán $x'=x+y$, $y'=4x+y$, $x(0)=1$, $y(0)=0$.

::hint
**Kiến thức:** $(1-\lambda)^2=4$.

**Gợi ý các bước:**
1. $\lambda=3$, $\mathbf v=(1;2)$; $\lambda=-1$, $\mathbf v=(1;-2)$.
2. $C_1+C_2=1$, $2C_1-2C_2=0$.

::solution
$C_1=C_2=\frac12$. Vậy $x=\frac{e^{3t}+e^{-t}}2$, $y=e^{3t}-e^{-t}$.

**Đáp số.** $x=\frac{e^{3t}+e^{-t}}2$, $y=e^{3t}-e^{-t}$.
:::

:::exercise
Giải hệ $x'=x-y$, $y'=x+y$.

::hint
**Kiến thức:** trị riêng phức $1\pm i$.

**Gợi ý các bước:**
1. Kiểm tra $x=e^t\cos t$, $y=e^t\sin t$ là một nghiệm.
2. Nghiệm thứ hai: $x=-e^t\sin t$, $y=e^t\cos t$.

::solution
Với $x=e^t\cos t$, $y=e^t\sin t$: $x'=e^t(\cos t-\sin t)=x-y$ và $y'=e^t(\sin t+\cos t)=x+y$. Tương tự với nghiệm thứ hai.

**Đáp số.** $x=e^t\left(C_1\cos t-C_2\sin t\right)$, $y=e^t\left(C_1\sin t+C_2\cos t\right)$.
:::

:::exercise
Giải hệ $x'=y$, $y'=-2x-3y$.

::hint
**Kiến thức:** khử: $x''+3x'+2x=0$.

**Gợi ý các bước:**
1. $r=-1$, $r=-2$.
2. $y=x'$.

::solution
$x=C_1e^{-t}+C_2e^{-2t}$, $y=-C_1e^{-t}-2C_2e^{-2t}$. Cả hai trị riêng âm nên mọi nghiệm tiến về $(0;0)$.

**Đáp số.** $x=C_1e^{-t}+C_2e^{-2t}$, $y=-C_1e^{-t}-2C_2e^{-2t}$.
:::

:::exercise
Giải bài toán $x'=y$, $y'=-x+1$, $x(0)=0$, $y(0)=0$.

::hint
**Kiến thức:** khử: $x''+x=1$.

**Gợi ý các bước:**
1. $x=C_1\cos t+C_2\sin t+1$.
2. $y=x'$, rồi thay điều kiện đầu.

::solution
$x(0)=C_1+1=0$, $y(0)=C_2=0$. Vậy $x=1-\cos t$, $y=\sin t$. Điểm $(x;y)$ chạy trên đường tròn tâm $(1;0)$ bán kính $1$.

**Đáp số.** $x=1-\cos t$, $y=\sin t$.
:::

:::exercise
Viết phương trình $y''+3y'+2y=0$ thành hệ cấp một và chứng minh trị riêng của ma trận hệ trùng với nghiệm của phương trình đặc trưng.

::hint
**Kiến thức:** đặt $x_1=y$, $x_2=y'$.

**Gợi ý các bước:**
1. $A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$.
2. Tính $\det(A-\lambda I)$.

::solution
$\det(A-\lambda I)=\lambda(\lambda+3)+2=\lambda^2+3\lambda+2$, đúng là đa thức đặc trưng $r^2+3r+2$ của phương trình. Trị riêng $-1$ và $-2$.

**Đáp số.** $A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$, trị riêng $-1$, $-2$.
:::

:::exercise Vận dụng
Trong mô hình hai bể ở trên ($x=5+5e^{-0{,}4t}$, $y=5-5e^{-0{,}4t}$), sau bao lâu bể B có $4$ kg muối?

::hint
**Kiến thức:** giải phương trình mũ.

**Gợi ý các bước:**
1. $5-5e^{-0{,}4t}=4$.
2. $e^{-0{,}4t}=\frac15$.

::solution
$t=\frac{\ln5}{0{,}4}\approx4{,}02$ phút.

**Đáp số.** Khoảng $4{,}02$ phút.
:::

:::exercise Thử thách
Giải hệ $x'=3x+y$, $y'=-x+y$. Vì sao ở đây không thể viết nghiệm tổng quát dưới dạng $C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}$?

::hint
**Kiến thức:** trị riêng kép chỉ có một véc-tơ riêng độc lập.

**Gợi ý các bước:**
1. $\det(A-\lambda I)=(\lambda-2)^2$.
2. Khử: $y=x'-3x$, được $x''-4x'+4x=0$.

::solution
Trị riêng kép $\lambda=2$; $(A-2I)\mathbf v=\mathbf0$ cho $x+y=0$, chỉ có một véc-tơ riêng độc lập $(1;-1)$. Không đủ hai véc-tơ riêng nên phải có thêm số hạng chứa $te^{2t}$.

Khử: $x=(C_1+C_2t)e^{2t}$, $y=x'-3x=(-C_1+C_2-C_2t)e^{2t}$.

**Đáp số.** $x=(C_1+C_2t)e^{2t}$, $y=(C_2-C_1-C_2t)e^{2t}$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Hàm $\mathbf x=\mathbf ve^{\lambda t}$ ($\mathbf v\neq\mathbf0$) là nghiệm của $\mathbf x'=A\mathbf x$ khi và chỉ khi
A. $\det A=\lambda$.
B. $\lambda$ là trị riêng và $\mathbf v$ là véc-tơ riêng tương ứng của $A$.
C. $A\mathbf v=\mathbf0$.
D. $\lambda=0$.
::key B
Thay vào: $\lambda\mathbf v=A\mathbf v$.

::mc TH
Các trị riêng của $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ là
A. $1$ và $2$.
B. $2$ và $-2$.
C. $3$ và $-1$.
D. $3$ và $1$.
::key C
$(1-\lambda)^2=4$.

::mc TH
Nếu ma trận hệ có trị riêng $-1\pm2i$ thì các quỹ đạo
A. là đường khép kín quanh gốc.
B. đi ra xa vô hạn.
C. là đường thẳng qua gốc.
D. xoắn ốc tiến về gốc.
::key D
Phần thực âm, phần ảo khác $0$.

::mc VD
Nghiệm của hệ $x'=y$, $y'=-9x$ có $x$ bằng
A. $C_1\cos3t+C_2\sin3t$.
B. $C_1e^{3t}+C_2e^{-3t}$.
C. $C_1\cos9t+C_2\sin9t$.
D. $(C_1+C_2t)e^{3t}$.
::key A
$x''=-9x$.

::tf NB TH TH VD
Cho hệ $x'=2x$, $y'=-3y$. Xét tính đúng sai của các mệnh đề sau:
a) Ma trận hệ có trị riêng $2$ và $-3$.
b) $x=C_1e^{2t}$.
c) $y\to0$ khi $t\to+\infty$.
d) Mọi nghiệm đều tiến về $(0;0)$ khi $t\to+\infty$.
::key Đ Đ Đ S
a), b), c) Đúng. d) Sai: với $C_1\neq0$, $x\to\infty$; gốc là điểm yên ngựa.

::sa TH
Tính tổng các trị riêng của ma trận $\begin{pmatrix}3&-2\\2&-2\end{pmatrix}$.
::key 1
Tổng trị riêng bằng vết: $3+(-2)=1$ (trị riêng $2$ và $-1$).

::sa VD
Hai bể có lượng muối $x=5+5e^{-0{,}4t}$, $y=5-5e^{-0{,}4t}$ (kg, $t$ tính bằng phút). Sau bao nhiêu phút bể B có $4$ kg muối? Làm tròn đến hàng phần trăm.
::key 4,02
$e^{-0{,}4t}=0{,}2$, $t=\frac{\ln5}{0{,}4}\approx4{,}02$.
:::
