---
title: Đề ôn thi cuối kì Đại số tuyến tính
description: Đề luyện tự luận 120 phút gồm 11 câu, phủ đủ số phức, ma trận, hệ phương trình, không gian vectơ, ánh xạ tuyến tính, trị riêng và dạng toàn phương.
minutes: 120
type: exam
---

Đề này mô phỏng một bài thi cuối kì Đại số ở các trường kĩ thuật: toàn tự luận, $11$ câu, làm trong $120$ phút, không dùng tài liệu. Các câu đi theo thứ tự của học phần, từ số phức đến dạng toàn phương, xen kẽ câu tính toán và câu lập luận. Bạn hãy bấm giờ, làm trọn đề trên giấy như thi thật, rồi mới mở gợi ý và lời giải để tự chấm.

Với Đại số tuyến tính, phép tính sai một dấu có thể làm hỏng cả câu. Vì vậy, sau mỗi câu, bạn nên dành nửa phút để thử lại: nhân ma trận nghịch đảo với ma trận ban đầu, thay nghiệm vào hệ, nhân vectơ riêng với ma trận. Câu nào sai, bạn bấm vào đường dẫn "Ôn lại" ở cuối lời giải để quay về đúng bài.

## Phần 1. Số phức, ma trận và hệ phương trình

:::exercise
Tìm tất cả các số phức $z$ thoả mãn $z^3=8i$, và viết chúng ở dạng đại số.

::hint
**Kiến thức:** căn bậc $n$ của $r(\cos\varphi+i\sin\varphi)$ là $\sqrt[n]r\left(\cos\frac{\varphi+2k\pi}n+i\sin\frac{\varphi+2k\pi}n\right)$.

**Gợi ý các bước:**
1. Viết $8i$ ở dạng lượng giác.
2. Lấy $k=0,1,2$.

::solution
Ta có $8i=8\left(\cos\frac\pi2+i\sin\frac\pi2\right)$. Các căn bậc ba là
$$z_k=2\left(\cos\left(\frac\pi6+\frac{2k\pi}3\right)+i\sin\left(\frac\pi6+\frac{2k\pi}3\right)\right),\quad k=0,1,2.$$
Với $k=0$: $z_0=2\left(\frac{\sqrt3}2+\frac i2\right)=\sqrt3+i$. Với $k=1$ (góc $\frac{5\pi}6$): $z_1=-\sqrt3+i$. Với $k=2$ (góc $\frac{3\pi}2$): $z_2=-2i$.

Kiểm tra: $(-2i)^3=-8i^3=8i$.

**Đáp số.** $\sqrt3+i$, $-\sqrt3+i$, $-2i$. Ôn lại: [Số phức](lesson:uni-complex-numbers).
:::

:::exercise
Tìm ma trận $X$ thoả mãn $XA=B$, với $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ và $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$.

::hint
**Kiến thức:** nếu $A$ khả nghịch thì $XA=B\iff X=BA^{-1}$ (nhân $A^{-1}$ vào **bên phải**).

**Gợi ý các bước:**
1. Tính $A^{-1}$ bằng công thức cấp hai.
2. Nhân $BA^{-1}$ đúng thứ tự.

::solution
Ta có $\det A=4-6=-2\neq0$, nên
$$A^{-1}=-\frac12\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}.$$
Do đó
$$X=BA^{-1}=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}=\begin{pmatrix}-2&1\\-\frac52&\frac32\end{pmatrix}.$$
Kiểm tra: $XA=\begin{pmatrix}-2+3&-4+4\\-\frac52+\frac92&-5+6\end{pmatrix}=B$.

Lỗi hay gặp là viết $X=A^{-1}B$; vì phép nhân ma trận không giao hoán, kết quả ấy sai.

**Đáp số.** $X=\begin{pmatrix}-2&1\\-\frac52&\frac32\end{pmatrix}$. Ôn lại: [Ma trận nghịch đảo và hạng của ma trận](lesson:uni-inverse-rank).
:::

:::exercise
Tính định thức $D(x)=\begin{vmatrix}x&1&1\\1&x&1\\1&1&x\end{vmatrix}$ và tìm $x$ để $D(x)=0$.

::hint
**Kiến thức:** cộng các cột vào cột đầu không làm đổi định thức; rút thừa số chung của một cột.

**Gợi ý các bước:**
1. Cộng cột 2 và cột 3 vào cột 1, rút $x+2$ ra ngoài.
2. Trừ hàng 1 khỏi hai hàng còn lại để được ma trận tam giác.

::solution
Cộng hai cột sau vào cột đầu, mỗi phần tử cột đầu thành $x+2$:
$$D=(x+2)\begin{vmatrix}1&1&1\\1&x&1\\1&1&x\end{vmatrix}=(x+2)\begin{vmatrix}1&1&1\\0&x-1&0\\0&0&x-1\end{vmatrix}=(x+2)(x-1)^2.$$
Vậy $D(x)=0$ khi và chỉ khi $x=1$ hoặc $x=-2$.

**Đáp số.** $D(x)=(x+2)(x-1)^2$; $x=1$ hoặc $x=-2$. Ôn lại: [Định thức](lesson:uni-determinants).
:::

:::exercise
Tìm ma trận nghịch đảo của $A=\begin{pmatrix}1&0&2\\2&-1&3\\4&1&8\end{pmatrix}$ bằng phương pháp Gauss–Jordan.

::hint
**Kiến thức:** biến đổi sơ cấp trên hàng đưa $(A\mid I)$ về $(I\mid A^{-1})$.

**Gợi ý các bước:**
1. Khử cột đầu bằng $h_2-2h_1$ và $h_3-4h_1$.
2. Tiếp tục khử cột hai, cột ba, rồi khử ngược lên.

::solution
Ta biến đổi:
$$\left(\begin{array}{ccc|ccc}1&0&2&1&0&0\\2&-1&3&0&1&0\\4&1&8&0&0&1\end{array}\right)\xrightarrow[h_3-4h_1]{h_2-2h_1}\left(\begin{array}{ccc|ccc}1&0&2&1&0&0\\0&-1&-1&-2&1&0\\0&1&0&-4&0&1\end{array}\right).$$
Lấy $h_3+h_2$ được hàng $(0\ 0\ {-1}\mid-6\ 1\ 1)$, nhân $-1$ được $(0\ 0\ 1\mid6\ {-1}\ {-1})$. Tiếp theo, $h_2+h_3$ cho $(0\ {-1}\ 0\mid4\ 0\ {-1})$, nhân $-1$ được $(0\ 1\ 0\mid-4\ 0\ 1)$. Cuối cùng $h_1-2h_3$ cho $(1\ 0\ 0\mid-11\ 2\ 2)$.

Vậy
$$A^{-1}=\begin{pmatrix}-11&2&2\\-4&0&1\\6&-1&-1\end{pmatrix}.$$
Kiểm tra hàng đầu của $AA^{-1}$: $(1\cdot(-11)+2\cdot6;\ 1\cdot2+2\cdot(-1);\ 1\cdot2+2\cdot(-1))=(1;0;0)$.

**Đáp số.** $A^{-1}=\begin{pmatrix}-11&2&2\\-4&0&1\\6&-1&-1\end{pmatrix}$. Ôn lại: [Ma trận nghịch đảo và hạng của ma trận](lesson:uni-inverse-rank).
:::

:::exercise
Giải và biện luận theo $m$, $k$ hệ phương trình
$$\begin{cases}x+y+z=1\\2x+3y+z=3\\x+2y+mz=k.\end{cases}$$

::hint
**Kiến thức:** định lí Kronecker–Capelli; khi $\det A\neq0$ hệ có nghiệm duy nhất.

**Gợi ý các bước:**
1. Đưa ma trận mở rộng về dạng bậc thang.
2. Xét riêng $m\neq0$ và $m=0$.

::solution
Biến đổi ma trận mở rộng:
$$\left(\begin{array}{ccc|c}1&1&1&1\\2&3&1&3\\1&2&m&k\end{array}\right)\xrightarrow[h_3-h_1]{h_2-2h_1}\left(\begin{array}{ccc|c}1&1&1&1\\0&1&-1&1\\0&1&m-1&k-1\end{array}\right)\xrightarrow{h_3-h_2}\left(\begin{array}{ccc|c}1&1&1&1\\0&1&-1&1\\0&0&m&k-2\end{array}\right).$$

Nếu $m\neq0$: $r(A)=r(\overline{A})=3$, hệ có nghiệm duy nhất $z=\dfrac{k-2}m$, $y=1+z$, $x=1-y-z=-2z$.

Nếu $m=0$ và $k\neq2$: hàng cuối là $0=k-2\neq0$, hệ vô nghiệm.

Nếu $m=0$ và $k=2$: $r(A)=r(\overline{A})=2<3$, hệ có vô số nghiệm $(x;y;z)=(-2t;1+t;t)$, $t\in\mathbb{R}$.

**Đáp số.** $m\neq0$: nghiệm duy nhất $\left(-\frac{2(k-2)}m;1+\frac{k-2}m;\frac{k-2}m\right)$; $m=0$, $k\neq2$: vô nghiệm; $m=0$, $k=2$: vô số nghiệm $(-2t;1+t;t)$. Ôn lại: [Hệ phương trình tuyến tính](lesson:uni-linear-systems).
:::

## Phần 2. Không gian vectơ và ánh xạ tuyến tính

:::exercise
Cho $W=\{(x;y;z;t)\in\mathbb{R}^4: x+y-z=0,\ y+z-t=0\}$. Chứng minh $W$ là không gian con của $\mathbb{R}^4$, tìm một cơ sở và số chiều của $W$.

::hint
**Kiến thức:** tập nghiệm của hệ thuần nhất là không gian con, có số chiều $n-r$.

**Gợi ý các bước:**
1. Nhận ra $W$ là tập nghiệm của một hệ thuần nhất.
2. Chọn $y$, $z$ làm ẩn tự do, biểu diễn $x$, $t$ theo chúng.

::solution
$W$ là tập nghiệm của hệ thuần nhất $AX=0$ với $A=\begin{pmatrix}1&1&-1&0\\0&1&1&-1\end{pmatrix}$, nên là không gian con của $\mathbb{R}^4$. Thật vậy, $0\in W$, và nếu $AX=0$, $AY=0$ thì $A(X+Y)=0$, $A(kX)=0$.

Chọn $y$, $z$ tự do: $x=z-y$, $t=y+z$. Khi đó
$$(x;y;z;t)=y(-1;1;0;1)+z(1;0;1;1).$$
Hai vectơ $(-1;1;0;1)$ và $(1;0;1;1)$ sinh ra $W$ và không tỉ lệ, nên độc lập tuyến tính. Đúng với công thức: $\dim W=4-r(A)=4-2=2$.

**Đáp số.** Cơ sở $\{(-1;1;0;1),(1;0;1;1)\}$, $\dim W=2$. Ôn lại: [Cơ sở, số chiều và đổi toạ độ](lesson:uni-basis-dimension).
:::

:::exercise
Chứng minh $u_1=(1;1;0)$, $u_2=(0;1;1)$, $u_3=(1;0;1)$ là một cơ sở của $\mathbb{R}^3$, và tìm toạ độ của $v=(2;3;5)$ theo cơ sở này.

::hint
**Kiến thức:** ba vectơ trong $\mathbb{R}^3$ là cơ sở khi định thức của ma trận lập từ chúng khác $0$.

**Gợi ý các bước:**
1. Tính định thức của ma trận có các cột $u_1$, $u_2$, $u_3$.
2. Giải hệ $au_1+bu_2+cu_3=v$.

::solution
Ta có
$$\begin{vmatrix}1&0&1\\1&1&0\\0&1&1\end{vmatrix}=1(1-0)-0+1(1-0)=2\neq0,$$
nên $u_1$, $u_2$, $u_3$ độc lập tuyến tính, và ba vectơ độc lập trong không gian $3$ chiều là một cơ sở.

Giải $au_1+bu_2+cu_3=v$: $a+c=2$, $a+b=3$, $b+c=5$. Cộng ba phương trình được $a+b+c=5$, suy ra $a=5-5=0$, $b=5-2=3$, $c=5-3=2$.

Kiểm tra: $0\cdot u_1+3u_2+2u_3=(0;3;3)+(2;0;2)=(2;3;5)$.

**Đáp số.** Là cơ sở; toạ độ của $v$ là $(0;3;2)$. Ôn lại: [Cơ sở, số chiều và đổi toạ độ](lesson:uni-basis-dimension).
:::

:::exercise
Cho ánh xạ tuyến tính $f:\mathbb{R}^3\to\mathbb{R}^3$, $f(x;y;z)=(x+2y-z;\ y+z;\ x+y-2z)$. Tìm ma trận của $f$ theo cơ sở chính tắc, một cơ sở của $\operatorname{Ker}f$ và một cơ sở của $\operatorname{Im}f$.

::hint
**Kiến thức:** $\operatorname{Ker}f$ là nghiệm của $AX=0$; $\operatorname{Im}f$ sinh bởi các cột của $A$; $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=3$.

**Gợi ý các bước:**
1. Viết $A$ từ các hệ số.
2. Giải $AX=0$, rồi chọn các cột độc lập.

::solution
Ma trận của $f$ là
$$A=\begin{pmatrix}1&2&-1\\0&1&1\\1&1&-2\end{pmatrix}.$$
Giải $AX=0$: từ phương trình hai, $y=-z$; thay vào phương trình đầu, $x=-2y+z=3z$; phương trình ba: $3z-z-2z=0$, luôn đúng. Đặt $z=t$: $\operatorname{Ker}f=\{t(3;-1;1)\}$, $\dim\operatorname{Ker}f=1$.

Theo định lí số chiều, $\dim\operatorname{Im}f=3-1=2$. Hai cột đầu $(1;0;1)$ và $(2;1;1)$ không tỉ lệ, nên chúng là một cơ sở của $\operatorname{Im}f$.

**Đáp số.** $\operatorname{Ker}f$: cơ sở $\{(3;-1;1)\}$; $\operatorname{Im}f$: cơ sở $\{(1;0;1),(2;1;1)\}$. Ôn lại: [Ánh xạ tuyến tính](lesson:uni-linear-maps).
:::

## Phần 3. Trị riêng, không gian Euclid và dạng toàn phương

:::exercise
Chéo hoá ma trận $A=\begin{pmatrix}4&0&1\\2&3&2\\1&0&4\end{pmatrix}$, tức là tìm $P$ khả nghịch và $D$ chéo với $A=PDP^{-1}$.

::hint
**Kiến thức:** khai triển $\det(A-\lambda I)$ theo cột hai; với trị riêng bội, kiểm tra số chiều không gian riêng.

**Gợi ý các bước:**
1. Tìm trị riêng.
2. Tìm cơ sở của từng không gian riêng và kiểm tra có đủ $3$ vectơ.

::solution
Khai triển theo cột hai (chỉ có phần tử $3-\lambda$ khác $0$):
$$\det(A-\lambda I)=(3-\lambda)\begin{vmatrix}4-\lambda&1\\1&4-\lambda\end{vmatrix}=(3-\lambda)\left[(4-\lambda)^2-1\right]=(3-\lambda)^2(5-\lambda).$$
Trị riêng: $\lambda=3$ (bội $2$) và $\lambda=5$.

Với $\lambda=3$: $A-3I=\begin{pmatrix}1&0&1\\2&0&2\\1&0&1\end{pmatrix}$ hạng $1$, hệ chỉ còn $x+z=0$, không gian riêng $2$ chiều với cơ sở $(0;1;0)$, $(-1;0;1)$.

Với $\lambda=5$: $A-5I=\begin{pmatrix}-1&0&1\\2&-2&2\\1&0&-1\end{pmatrix}$, cho $z=x$ và $2x-2y+2x=0$, tức $y=2x$; vectơ riêng $(1;2;1)$.

Có đủ ba vectơ riêng độc lập, nên
$$P=\begin{pmatrix}0&-1&1\\1&0&2\\0&1&1\end{pmatrix},\qquad D=\begin{pmatrix}3&0&0\\0&3&0\\0&0&5\end{pmatrix}.$$
Kiểm tra: $\operatorname{tr}A=11=3+3+5$ và $\det P=2\neq0$.

**Đáp số.** $A=PDP^{-1}$ với $P$, $D$ như trên. Ôn lại: [Trị riêng, vectơ riêng và chéo hoá](lesson:uni-eigen).
:::

:::exercise Vận dụng
Một câu lạc bộ toán ghi số thành viên sau các tháng $1$, $2$, $3$, $4$ lần lượt là $2$, $3$, $5$, $6$ chục người. Tìm đường thẳng $y=c+mx$ khớp nhất với số liệu theo phương pháp bình phương tối thiểu, và dự đoán số thành viên ở tháng $5$.

::hint
**Kiến thức:** nghiệm bình phương tối thiểu của $Ax=b$ thoả mãn hệ chuẩn $A^TA\hat x=A^Tb$.

**Gợi ý các bước:**
1. Lập $A$ với cột toàn số $1$ và cột tháng, $b$ là cột số liệu.
2. Tính $A^TA$, $A^Tb$ rồi giải hệ $2\times2$.

::solution
Với $A=\begin{pmatrix}1&1\\1&2\\1&3\\1&4\end{pmatrix}$ và $b=(2;3;5;6)$, ta có
$$A^TA=\begin{pmatrix}4&10\\10&30\end{pmatrix},\qquad A^Tb=\begin{pmatrix}16\\47\end{pmatrix}.$$
Giải $4c+10m=16$, $10c+30m=47$: nhân phương trình đầu với $2{,}5$ được $10c+25m=40$, trừ đi được $5m=7$, nên $m=1{,}4$ và $c=\dfrac{16-14}4=0{,}5$.

Đường xu hướng là $y=0{,}5+1{,}4x$. Tháng $5$: $y=0{,}5+7=7{,}5$ chục, tức khoảng $75$ thành viên. Đây chỉ là dự báo theo xu hướng hiện tại, câu lạc bộ có thể tăng chậm lại khi đã đông.

**Đáp số.** $y=0{,}5+1{,}4x$; khoảng $75$ thành viên. Ôn lại: [Không gian Euclid, trực giao và bình phương tối thiểu](lesson:uni-euclidean-spaces).
:::

:::exercise
Đưa dạng toàn phương $q=2x^2+2y^2+2z^2+2xy+2yz+2zx$ về dạng chính tắc bằng một phép biến đổi trực giao, và cho biết $q$ có xác định dương không.

::hint
**Kiến thức:** cột của ma trận trực giao $Q$ là các vectơ riêng trực chuẩn; với trị riêng bội, dùng Gram–Schmidt trong không gian riêng.

**Gợi ý các bước:**
1. Viết ma trận $A$ của $q$ và nhận ra $A=I+J$.
2. Tìm trị riêng, vectơ riêng, rồi trực chuẩn hoá.

::solution
Ma trận của $q$ là $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$, có $\det(A-\lambda I)=-(\lambda-1)^2(\lambda-4)$; trị riêng $1$ (bội $2$) và $4$.

Với $\lambda=1$: không gian riêng là mặt phẳng $x+y+z=0$, cơ sở $(-1;1;0)$, $(-1;0;1)$. Gram–Schmidt: $e_1=\frac1{\sqrt2}(-1;1;0)$; $v_2=(-1;0;1)-\frac12(-1;1;0)=\left(-\frac12;-\frac12;1\right)$, chuẩn hoá được $e_2=\frac1{\sqrt6}(-1;-1;2)$.

Với $\lambda=4$: $e_3=\frac1{\sqrt3}(1;1;1)$.

Đặt $Q$ có các cột $e_1$, $e_2$, $e_3$ và $X=QY$, ta được
$$q=y_1^2+y_2^2+4y_3^2.$$
Mọi trị riêng đều dương nên $q$ xác định dương; kiểm tra lại bằng Sylvester: $D_1=2$, $D_2=3$, $D_3=4$ đều dương.

**Đáp số.** $q=y_1^2+y_2^2+4y_3^2$; xác định dương. Ôn lại: [Dạng toàn phương và ma trận đối xứng](lesson:uni-quadratic-forms).
:::

## Sau khi chấm

Đại số tuyến tính có nhiều câu lập luận, nên khi chấm bạn hãy đối chiếu từng câu chữ: đã nêu điều kiện của định lí chưa, đã kiểm tra số chiều không gian riêng chưa, đã thử lại nghiệm chưa. Những lỗi thiếu lập luận cần đọc lại phần định lí của bài tương ứng và [tờ công thức Đại số tuyến tính](lesson:uni-linear-algebra-formula-sheet). Sau vài ngày, hãy làm lại những câu đã sai mà không nhìn lời giải.
