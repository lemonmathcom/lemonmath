---
title: Dạng toàn phương và ma trận đối xứng
description: Ma trận của dạng toàn phương, chéo hoá trực giao ma trận đối xứng, đưa về dạng chính tắc, tiêu chuẩn Sylvester và nhận dạng đường bậc hai.
minutes: 60
---

:::goals
- Viết được ma trận đối xứng của một dạng toàn phương và ngược lại.
- Chéo hoá trực giao ma trận đối xứng để đưa dạng toàn phương về dạng chính tắc.
- Xét dấu dạng toàn phương bằng trị riêng hoặc bằng tiêu chuẩn Sylvester.
- Nhận dạng đường bậc hai có số hạng $xy$ và tìm giá trị lớn nhất, nhỏ nhất trên đường tròn đơn vị.
:::

Biểu thức $5x^2+4xy+2y^2$ trông rắc rối chủ yếu vì số hạng chéo $4xy$. Nếu ta xoay hệ trục toạ độ đến đúng một góc, số hạng ấy biến mất, và đường cong $5x^2+4xy+2y^2=6$ hiện rõ là một hình elip với các trục nghiêng. Góc xoay ấy không phải tìm bằng đoán mò: nó nằm sẵn trong các vectơ riêng của một ma trận đối xứng.

Bài cuối của phần Đại số tuyến tính gom lại gần như mọi thứ bạn đã học: ma trận, trị riêng, cơ sở trực chuẩn. Kết quả là một công cụ dùng rất rộng. Khi khảo sát cực trị hàm nhiều biến, bạn đã gặp nó dưới dạng ma trận đạo hàm cấp hai; trong cơ học, nó là năng lượng của một hệ lò xo; trong thống kê, nó là phương sai của một tổ hợp các biến.

:::note Bài này trong đề cương
Ứng với mục dạng toàn phương và chéo hoá trực giao trong chương 5 của học phần Đại số; ở MIT thuộc 18.06.
:::

## Dạng toàn phương và ma trận của nó

:::definition Dạng toàn phương
Một **dạng toàn phương** trên $\mathbb{R}^n$ là đa thức thuần nhất bậc hai theo $x_1,\dots,x_n$. Mỗi dạng toàn phương viết được duy nhất dưới dạng
$$q(x)=x^TAx,$$
với $A$ là ma trận **đối xứng** ($A^T=A$): phần tử $a_{ii}$ là hệ số của $x_i^2$, còn $a_{ij}=a_{ji}$ bằng **một nửa** hệ số của $x_ix_j$.
:::

Quy tắc "chia đôi hệ số chéo" là chỗ hay sai nhất. Chẳng hạn $q=3x^2+2xy+3y^2$ có ma trận $\begin{pmatrix}3&1\\1&3\end{pmatrix}$, không phải $\begin{pmatrix}3&2\\2&3\end{pmatrix}$. Bạn có thể kiểm tra bằng cách nhân $x^TAx$ trở lại.

:::example Viết ma trận của dạng toàn phương
Viết ma trận của $q(x;y;z)=x^2+2y^2-z^2+4xy-6yz$.

**Lời giải.** Các hệ số bình phương $1$, $2$, $-1$ nằm trên đường chéo. Hệ số của $xy$ là $4$ nên $a_{12}=a_{21}=2$; không có số hạng $xz$ nên $a_{13}=0$; hệ số của $yz$ là $-6$ nên $a_{23}=a_{32}=-3$. Vậy
$$A=\begin{pmatrix}1&2&0\\2&2&-3\\0&-3&-1\end{pmatrix}.$$
Kiểm tra: khai triển $x^TAx$ cho lại đúng $q$.
:::

## Chéo hoá trực giao và dạng chính tắc

:::theorem Định lí phổ cho ma trận đối xứng
Mọi ma trận đối xứng thực $A$ đều có các trị riêng thực, và các vectơ riêng ứng với những trị riêng khác nhau thì trực giao. Do đó tồn tại ma trận trực giao $Q$ và ma trận chéo $D$ với
$$A=QDQ^T.$$
Đổi biến $x=Qy$, dạng toàn phương trở thành **dạng chính tắc**
$$q=\lambda_1y_1^2+\lambda_2y_2^2+\dots+\lambda_ny_n^2.$$
:::

Cách làm: tìm trị riêng, tìm vectơ riêng, chuẩn hoá chúng (và trực chuẩn hoá bằng Gram–Schmidt bên trong mỗi không gian riêng nếu có trị riêng bội), rồi xếp thành các cột của $Q$. Vì $Q$ trực giao, phép đổi biến $x=Qy$ chỉ là một phép quay (có thể kèm đối xứng) hệ trục, nên nó giữ nguyên hình dạng và kích thước các đường cong.

:::example Đưa về dạng chính tắc
Đưa $q=3x^2+2xy+3y^2$ về dạng chính tắc bằng một phép đổi biến trực giao.

**Lời giải.** Ma trận là $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, có $\operatorname{tr}A=6$, $\det A=8$, nên trị riêng là $2$ và $4$.

Với $\lambda=2$: vectơ riêng $(1;-1)$, chuẩn hoá được $\frac1{\sqrt2}(1;-1)$. Với $\lambda=4$: vectơ riêng $(1;1)$, chuẩn hoá được $\frac1{\sqrt2}(1;1)$. Hai vectơ trực giao, đúng như định lí.

Đặt $Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ và $\begin{pmatrix}x\\y\end{pmatrix}=Q\begin{pmatrix}u\\v\end{pmatrix}$, tức $x=\frac{u+v}{\sqrt2}$, $y=\frac{-u+v}{\sqrt2}$. Khi đó
$$q=2u^2+4v^2.$$

Vậy dạng chính tắc là $2u^2+4v^2$. Thay ngược lại để kiểm tra: $2\cdot\frac{(x-y)^2}2+4\cdot\frac{(x+y)^2}2=3x^2+2xy+3y^2$.
:::

## Dấu của dạng toàn phương

:::definition Xác định dương, xác định âm
Dạng toàn phương $q$ (và ma trận đối xứng $A$ của nó) gọi là **xác định dương** nếu $q(x)>0$ với mọi $x\neq0$; **xác định âm** nếu $q(x)<0$ với mọi $x\neq0$; **không xác định** nếu $q$ nhận cả giá trị dương lẫn âm.
:::

:::theorem Hai cách xét dấu
1. Theo trị riêng: $q$ xác định dương khi và chỉ khi mọi trị riêng của $A$ dương; xác định âm khi và chỉ khi mọi trị riêng âm; không xác định khi có trị riêng dương và trị riêng âm.
2. **Tiêu chuẩn Sylvester:** gọi $D_k$ là định thức con chính cấp $k$ ở góc trên bên trái của $A$. Khi đó $q$ xác định dương khi và chỉ khi $D_1>0$, $D_2>0$, …, $D_n>0$; xác định âm khi và chỉ khi các $D_k$ đổi dấu bắt đầu từ $D_1<0$.
:::

Cách thứ nhất cho biết nhiều hơn, nhưng cách thứ hai không cần giải phương trình bậc cao, nên rất tiện với ma trận cấp $3$ trở lên. Đây cũng chính là lí do điều kiện cực tiểu của hàm hai biến có dạng $A>0$ và $AC-B^2>0$ mà bạn đã gặp: đó là tiêu chuẩn Sylvester cho ma trận đạo hàm cấp hai.

:::example Năng lượng của một hệ lò xo
Ba vật nặng nối thành chuỗi bằng bốn lò xo giống nhau giữa hai bức tường. Khi các vật lệch khỏi vị trí cân bằng lần lượt $x_1$, $x_2$, $x_3$, thế năng của hệ tỉ lệ với
$$E=x_1^2+(x_2-x_1)^2+(x_3-x_2)^2+x_3^2.$$
Chứng tỏ $E$ xác định dương, nghĩa là vị trí cân bằng là bền.

**Lời giải.** Khai triển được $E=2x_1^2+2x_2^2+2x_3^2-2x_1x_2-2x_2x_3$, có ma trận
$$B=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}.$$
Các định thức con chính:
$$D_1=2,\qquad D_2=4-1=3,\qquad D_3=\det B=2\cdot3-(-1)(-2)+0=4.$$
Cả ba đều dương, nên theo Sylvester, $E$ xác định dương.

Vậy mọi độ lệch khác $0$ đều làm thế năng tăng, và hệ luôn có xu hướng quay về vị trí cân bằng. Kết quả này cũng thấy được trực tiếp từ công thức, vì $E$ là tổng bốn bình phương chỉ cùng bằng $0$ khi $x_1=x_2=x_3=0$; nhưng với hệ lớn hơn, tiêu chuẩn Sylvester mới là cách kiểm tra thực tế.
:::

## Nhận dạng đường bậc hai và giá trị lớn nhất trên mặt cầu

Đường cong $q(x;y)=c$ với $c>0$ sau phép đổi biến trực giao có phương trình $\lambda_1u^2+\lambda_2v^2=c$. Nếu hai trị riêng cùng dương thì đó là **elip**, với các bán trục $\sqrt{c/\lambda_1}$ và $\sqrt{c/\lambda_2}$ nằm dọc theo các vectơ riêng; nếu hai trị riêng trái dấu thì đó là **hypebol**.

Một hệ quả nữa rất hữu ích: trên mặt cầu đơn vị $\|x\|=1$, dạng toàn phương đạt giá trị lớn nhất bằng **trị riêng lớn nhất** và giá trị nhỏ nhất bằng **trị riêng nhỏ nhất**, tại các vectơ riêng đơn vị tương ứng. Lí do: trong biến mới $q=\sum\lambda_iy_i^2$ với $\sum y_i^2=1$, nên $q$ nằm giữa $\lambda_{\min}$ và $\lambda_{\max}$.

:::example Nhận dạng một đường bậc hai
Nhận dạng đường cong $5x^2+4xy+2y^2=6$ và tìm các trục của nó.

**Lời giải.** Ma trận là $A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$, có $\operatorname{tr}A=7$, $\det A=6$, nên trị riêng là $1$ và $6$.

Với $\lambda=1$: $4x+2y=0$, vectơ riêng $(1;-2)$. Với $\lambda=6$: $-x+2y=0$, vectơ riêng $(2;1)$.

Trong hệ trục mới theo hai hướng ấy, phương trình trở thành
$$u^2+6v^2=6\iff\frac{u^2}6+\frac{v^2}1=1.$$

Vậy đường cong là một elip có bán trục lớn $\sqrt6$ dọc theo hướng $(1;-2)$ và bán trục bé $1$ dọc theo hướng $(2;1)$. Không cần vẽ, ta đã biết chính xác elip nằm nghiêng thế nào và to bao nhiêu.
:::

:::warning Những chỗ hay sai
- **Không chia đôi hệ số của $x_ix_j$** khi lập ma trận.
- **Quên chuẩn hoá vectơ riêng**, khi đó $Q$ không trực giao và phép đổi biến làm méo hình.
- **Dùng tiêu chuẩn Sylvester để kết luận "nửa xác định"** khi có $D_k=0$. Trường hợp ấy cần xét trị riêng.
- **Kết luận xác định âm khi mọi $D_k<0$.** Đúng phải là các $D_k$ đổi dấu: $D_1<0$, $D_2>0$, $D_3<0$, …
:::

## Các dạng bài thường gặp trong đề thi

Dạng toàn phương thường là câu cuối của đề Đại số tuyến tính. Có hai con đường đưa về dạng chính tắc: phép biến đổi trực giao (dùng trị riêng, giữ nguyên hình dạng hình học) và phương pháp Lagrange (tách bình phương, nhanh hơn nhưng làm méo hình). Đề thi thường chỉ rõ phải dùng cách nào, nên bạn hãy đọc kĩ yêu cầu.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Viết ma trận | "ma trận của $q$" | hệ số $x_i^2$ lên đường chéo; hệ số của $x_ix_j$ **chia đôi** cho hai vị trí đối xứng |
| Chính tắc bằng phép biến đổi trực giao | "phép đổi biến trực giao" | tìm trị riêng, vectơ riêng trực chuẩn; $q=\sum\lambda_iy_i^2$ |
| Chính tắc bằng Lagrange | "phương pháp Lagrange", "tách bình phương" | gom hết số hạng chứa $x_1$ vào một bình phương, lặp lại với biến tiếp theo |
| Không có số hạng bình phương | chỉ có $xy$, $yz$, $zx$ | đổi biến $x=u+v$, $y=u-v$ để tạo bình phương, rồi Lagrange |
| Xét dấu, tham số | "xác định dương", "tìm $m$" | tiêu chuẩn Sylvester: mọi định thức con chính góc trái trên đều dương |
| Nhận dạng đường, mặt bậc hai | phương trình $q(x)=c$ | đưa $q$ về chính tắc trực giao, đọc ra elip, hypebol, ... |

:::example Phương pháp Lagrange (đề thi)
Dùng phương pháp Lagrange, đưa $q=x^2+2y^2+3z^2+2xy+4yz$ về dạng chính tắc và xét dấu của $q$.

**Lời giải.** Gom các số hạng chứa $x$: $x^2+2xy=(x+y)^2-y^2$. Do đó
$$q=(x+y)^2+y^2+4yz+3z^2.$$
Gom tiếp các số hạng chứa $y$: $y^2+4yz=(y+2z)^2-4z^2$, nên
$$q=(x+y)^2+(y+2z)^2-z^2.$$
Đặt $u=x+y$, $v=y+2z$, $w=z$ (phép đổi biến khả nghịch, ma trận tam giác với đường chéo toàn $1$), ta được dạng chính tắc $q=u^2+v^2-w^2$.

Có cả hệ số dương và âm, nên $q$ không xác định dấu. Chẳng hạn, chọn $u=v=0$, $w=1$, tức $z=1$, $y=-2$, $x=2$, ta có $q(2;-2;1)=-1<0$, trong khi $q(1;0;0)=1>0$.
:::

:::example Dạng toàn phương không có số hạng bình phương (đề thi)
Đưa $q=2xy+2yz+2zx$ về dạng chính tắc.

**Lời giải.** Không có số hạng bình phương để bắt đầu, nên ta tạo ra chúng bằng phép đổi biến $x=u+v$, $y=u-v$, $z=z$:
$$q=2(u^2-v^2)+2(u-v)z+2(u+v)z=2u^2-2v^2+4uz.$$
Tách bình phương theo $u$: $2u^2+4uz=2(u+z)^2-2z^2$. Do đó
$$q=2(u+z)^2-2v^2-2z^2.$$
Vậy dạng chính tắc có một hệ số dương và hai hệ số âm. Kiểm tra bằng trị riêng: ma trận $\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ có các trị riêng $2$, $-1$, $-1$, cũng một dương và hai âm. Theo luật quán tính Sylvester, số hệ số dương và số hệ số âm không phụ thuộc vào cách đưa về chính tắc, dù bản thân các hệ số có thể khác nhau.
:::

## Thuật ngữ

:::terms
- dạng toàn phương | quadratic form
- ma trận đối xứng | symmetric matrix
- chéo hoá trực giao | orthogonal diagonalisation
- dạng chính tắc | canonical form
- xác định dương | positive definite
- xác định âm | negative definite
- không xác định | indefinite
- tiêu chuẩn Sylvester | Sylvester's criterion
:::

## Tóm tắt

- $q=x^TAx$, $A$ đối xứng, phần tử ngoài đường chéo bằng nửa hệ số chéo.
- Ma trận đối xứng chéo hoá trực giao được: $A=QDQ^T$.
- Đổi biến $x=Qy$: $q=\sum\lambda_iy_i^2$.
- Xác định dương khi mọi trị riêng dương, hoặc khi mọi $D_k>0$.
- Trên $\|x\|=1$: $\lambda_{\min}\leq q\leq\lambda_{\max}$.

## Luyện tập

Sau khi lập ma trận, hãy thử nhân $x^TAx$ trở lại với một vectơ đơn giản như $(1;1)$ và so với giá trị của $q$. Phép thử này bắt được ngay lỗi quên chia đôi.

:::exercise
Viết ma trận của $q=x^2-6xy+5y^2$ và tính $q(1;1)$ bằng cả hai cách.

::hint
**Cần nhớ:** phần tử ngoài đường chéo bằng nửa hệ số của $xy$.

**Các bước:**
1. Lập $A$.
2. Tính $q(1;1)$ trực tiếp và bằng $x^TAx$.

::solution
Ta có $A=\begin{pmatrix}1&-3\\-3&5\end{pmatrix}$. Trực tiếp: $q(1;1)=1-6+5=0$. Bằng ma trận: $A\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}-2\\2\end{pmatrix}$, nhân với $(1\ 1)$ được $-2+2=0$.

**Đáp số.** $A=\begin{pmatrix}1&-3\\-3&5\end{pmatrix}$; $q(1;1)=0$.
:::

:::exercise
Đưa $q=2x^2+2xy+2y^2$ về dạng chính tắc bằng một phép đổi biến trực giao.

::hint
**Cần nhớ:** cột của $Q$ là các vectơ riêng đã chuẩn hoá.

**Các bước:**
1. Tìm trị riêng của $\begin{pmatrix}2&1\\1&2\end{pmatrix}$.
2. Tìm vectơ riêng, chuẩn hoá, lập $Q$.

::solution
Ma trận có $\operatorname{tr}=4$, $\det=3$, nên trị riêng là $1$ và $3$. Vectơ riêng đơn vị: $\frac1{\sqrt2}(1;-1)$ với $\lambda=1$ và $\frac1{\sqrt2}(1;1)$ với $\lambda=3$.

Với $Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ và $x=Qy$, ta được $q=y_1^2+3y_2^2$.

**Đáp số.** $q=y_1^2+3y_2^2$ với $x=\frac{y_1+y_2}{\sqrt2}$, $y=\frac{-y_1+y_2}{\sqrt2}$.
:::

:::exercise
Xét dấu dạng toàn phương $q=x^2+4xy+y^2$, và chỉ ra một điểm tại đó $q<0$.

::hint
**Cần nhớ:** trị riêng trái dấu thì dạng không xác định.

**Các bước:**
1. Tìm trị riêng của $\begin{pmatrix}1&2\\2&1\end{pmatrix}$.
2. Thử với vectơ riêng ứng với trị riêng âm.

::solution
Ma trận có $\operatorname{tr}=2$, $\det=-3$, nên trị riêng là $3$ và $-1$, trái dấu. Vậy $q$ không xác định. Vectơ riêng ứng với $-1$ là $(1;-1)$, và $q(1;-1)=1-4+1=-2<0$; trong khi $q(1;1)=6>0$.

**Đáp số.** Không xác định; ví dụ $q(1;-1)=-2$.
:::

:::exercise
Tìm $m$ để dạng toàn phương $q=x^2+2y^2+mz^2+2xy+2yz$ xác định dương.

::hint
**Cần nhớ:** tiêu chuẩn Sylvester.

**Các bước:**
1. Lập ma trận $A$.
2. Tính $D_1$, $D_2$, $D_3$ và cho chúng dương.

::solution
Ma trận là $A=\begin{pmatrix}1&1&0\\1&2&1\\0&1&m\end{pmatrix}$. Ta có $D_1=1>0$, $D_2=2-1=1>0$ và
$$D_3=\det A=1(2m-1)-1(m-0)+0=m-1.$$
Vậy $q$ xác định dương khi và chỉ khi $m>1$.

**Đáp số.** $m>1$.
:::

:::exercise
Chứng minh rằng nếu $A$ đối xứng, $Av_1=\lambda_1v_1$, $Av_2=\lambda_2v_2$ với $\lambda_1\neq\lambda_2$, thì $v_1$ trực giao với $v_2$.

::hint
**Cần nhớ:** với $A$ đối xứng, $\langle Au,v\rangle=\langle u,Av\rangle$ vì $(Au)^Tv=u^TA^Tv=u^TAv$.

**Các bước:**
1. Tính $\langle Av_1,v_2\rangle$ theo hai cách.
2. Suy ra $(\lambda_1-\lambda_2)\langle v_1,v_2\rangle=0$.

::solution
Ta có $\langle Av_1,v_2\rangle=\lambda_1\langle v_1,v_2\rangle$. Mặt khác, vì $A$ đối xứng, $\langle Av_1,v_2\rangle=\langle v_1,Av_2\rangle=\lambda_2\langle v_1,v_2\rangle$. Trừ hai đẳng thức được $(\lambda_1-\lambda_2)\langle v_1,v_2\rangle=0$, và vì $\lambda_1\neq\lambda_2$ nên $\langle v_1,v_2\rangle=0$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Tìm giá trị lớn nhất và nhỏ nhất của $q=7x^2+4xy+4y^2$ trên đường tròn $x^2+y^2=1$, và các điểm đạt được.

::hint
**Cần nhớ:** trên đường tròn đơn vị, $\lambda_{\min}\leq q\leq\lambda_{\max}$, đạt tại vectơ riêng đơn vị.

**Các bước:**
1. Tìm trị riêng của $\begin{pmatrix}7&2\\2&4\end{pmatrix}$.
2. Tìm vectơ riêng đơn vị.

::solution
Ma trận có $\operatorname{tr}=11$, $\det=28-4=24$, nên trị riêng là $8$ và $3$.

Với $\lambda=8$: $-x+2y=0$, vectơ riêng đơn vị $\pm\frac1{\sqrt5}(2;1)$. Với $\lambda=3$: $4x+2y=0$, vectơ riêng đơn vị $\pm\frac1{\sqrt5}(1;-2)$.

Kiểm tra tại $\frac1{\sqrt5}(2;1)$: $q=\frac{28+8+4}5=8$.

**Đáp số.** Lớn nhất $8$ tại $\pm\frac1{\sqrt5}(2;1)$; nhỏ nhất $3$ tại $\pm\frac1{\sqrt5}(1;-2)$.
:::

:::exercise
Dùng phương pháp Lagrange, đưa $q=x^2+4xy+5y^2$ về dạng chính tắc và xét dấu.

::hint
**Kiến thức:** tách bình phương theo $x$.

**Các bước:**
1. Viết $x^2+4xy=(x+2y)^2-4y^2$.
2. Gom phần còn lại theo $y$.

::solution
$$q=(x+2y)^2-4y^2+5y^2=(x+2y)^2+y^2.$$
Với $u=x+2y$, $v=y$: $q=u^2+v^2$. Cả hai hệ số dương, nên $q$ xác định dương ($q=0$ chỉ khi $u=v=0$, tức $x=y=0$).

**Đáp số.** $q=u^2+v^2$, xác định dương.
:::

:::exercise
Tìm $m$ để $q=x^2+y^2+z^2+2mxy$ xác định dương.

::hint
**Kiến thức:** tiêu chuẩn Sylvester.

**Các bước:**
1. Viết ma trận của $q$ (hệ số $2m$ của $xy$ chia đôi).
2. Đòi hỏi ba định thức con chính góc trái trên đều dương.

::solution
Ma trận $A=\begin{pmatrix}1&m&0\\m&1&0\\0&0&1\end{pmatrix}$. Các định thức con chính: $\Delta_1=1>0$, $\Delta_2=1-m^2$, $\Delta_3=\det A=1-m^2$. Cần $1-m^2>0$.

**Đáp số.** $-1<m<1$.
:::

:::exercise Vận dụng
Đường bờ của một hồ nước nhân tạo được mô tả bởi phương trình $5x^2-6xy+5y^2=8$, với đơn vị trên mỗi trục là $10$ m. Nhận dạng hình dạng của hồ, tìm độ dài trục lớn, trục bé (theo mét) và diện tích mặt hồ.

::hint
**Cần nhớ:** elip $\frac{u^2}{a^2}+\frac{v^2}{b^2}=1$ có trục lớn $2a$, trục bé $2b$ và diện tích $\pi ab$.

**Các bước:**
1. Tìm trị riêng và vectơ riêng của $\begin{pmatrix}5&-3\\-3&5\end{pmatrix}$.
2. Viết phương trình trong hệ trục mới, rồi đổi đơn vị.

::solution
Ma trận có $\operatorname{tr}=10$, $\det=25-9=16$, nên trị riêng là $2$ và $8$, với vectơ riêng $(1;1)$ và $(1;-1)$.

Trong hệ trục mới, phương trình là $2u^2+8v^2=8$, tức $\frac{u^2}4+\frac{v^2}1=1$. Đó là elip có $a=2$, $b=1$ (đơn vị $10$ m), trục lớn nằm dọc đường $y=x$.

Trục lớn dài $2a=4$ đơn vị, tức $40$ m; trục bé dài $2b=2$ đơn vị, tức $20$ m. Diện tích là $\pi ab=2\pi$ đơn vị vuông, mỗi đơn vị vuông là $100$ m$^2$, nên khoảng $200\pi\approx628$ m$^2$.

Vậy hồ có dạng elip nằm chéo theo đường $y=x$, dài $40$ m, rộng $20$ m, diện tích khoảng $628$ m$^2$.

**Đáp số.** Elip; trục lớn $40$ m, trục bé $20$ m; diện tích $\approx628$ m$^2$.
:::

:::exercise Thử thách
Dùng định lí phổ, chứng minh: ma trận đối xứng $A$ xác định dương khi và chỉ khi mọi trị riêng của $A$ đều dương.

::hint
**Cần nhớ:** $A=QDQ^T$ với $Q$ trực giao, và $x\neq0$ khi và chỉ khi $y=Q^Tx\neq0$.

**Các bước:**
1. Viết $x^TAx=y^TDy=\sum\lambda_iy_i^2$.
2. Chứng minh hai chiều.

::solution
Viết $A=QDQ^T$ và đặt $y=Q^Tx$. Vì $Q$ khả nghịch, $x\neq0$ khi và chỉ khi $y\neq0$. Ta có
$$x^TAx=x^TQDQ^Tx=y^TDy=\lambda_1y_1^2+\dots+\lambda_ny_n^2.$$

Nếu mọi $\lambda_i>0$ thì với $y\neq0$, tổng trên là tổng các số không âm, có ít nhất một số hạng dương, nên $x^TAx>0$. Ngược lại, nếu $A$ xác định dương, lấy $x=v_i$ là vectơ riêng đơn vị ứng với $\lambda_i$: $v_i^TAv_i=\lambda_i\|v_i\|^2=\lambda_i$, phải dương.

Vậy hai điều kiện tương đương. Chứng minh này cho thấy dạng chính tắc là "tấm gương" phản chiếu trung thực mọi tính chất về dấu của dạng toàn phương.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Ma trận đối xứng của dạng toàn phương $q=x^2+6xy-2y^2$ là
A. $\begin{pmatrix}1&6\\6&-2\end{pmatrix}$.
B. $\begin{pmatrix}1&6\\0&-2\end{pmatrix}$.
C. $\begin{pmatrix}1&3\\3&-2\end{pmatrix}$.
D. $\begin{pmatrix}1&-3\\-3&-2\end{pmatrix}$.
::key C
Hệ số của $xy$ là $6$, chia đôi được $3$ ở hai vị trí đối xứng.

::mc TH
Ma trận đối xứng $A$ cấp $2$ có các trị riêng $3$ và $-1$. Dạng chính tắc của $q=x^TAx$ là
A. $3y_1^2+y_2^2$.
B. $2y_1^2$.
C. $-3y_1^2+y_2^2$.
D. $3y_1^2-y_2^2$.
::key D
Các hệ số của dạng chính tắc là các trị riêng.

::mc TH
Dạng toàn phương có ma trận $\begin{pmatrix}2&1\\1&m\end{pmatrix}$ xác định dương khi và chỉ khi
A. $m>0$.
B. $m>\frac12$.
C. $m>2$.
D. $m>1$.
::key B
$D_1=2>0$ và $D_2=2m-1>0$.

::mc VD
Giá trị lớn nhất của $q=3x^2+2xy+3y^2$ trên đường tròn $x^2+y^2=1$ là
A. $4$.
B. $3$.
C. $6$.
D. $8$.
::key A
Trị riêng của $\begin{pmatrix}3&1\\1&3\end{pmatrix}$ là $2$ và $4$; giá trị lớn nhất là trị riêng lớn nhất.

::tf NB TH TH VD
Cho $B=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ và $q=x^TBx$. Xét tính đúng sai của các mệnh đề:
a) $B$ là ma trận đối xứng.
b) Các định thức con chính của $B$ là $2$, $3$, $4$.
c) $q(1;1;1)=6$.
d) $B$ có một trị riêng âm.
::key Đ Đ S S
a) Đúng. b) Đúng. c) Sai: $q(1;1;1)=6-2-2=2$. d) Sai: $B$ xác định dương nên mọi trị riêng đều dương.

::sa TH
Tính giá trị của $q=x^2-6xy+5y^2$ tại $(2;1)$.
::key -3
$4-12+5=-3$.

::sa VD
Một chi tiết máy có mặt cắt là hình elip $2x^2+2xy+2y^2=3$ (đơn vị cm). Tính diện tích mặt cắt theo cm$^2$, làm tròn đến hàng phần trăm.
::key 5,44
Trị riêng $1$ và $3$ cho $\frac{u^2}3+v^2=1$, nên diện tích là $\pi\sqrt3\approx5{,}44$ cm$^2$.
:::
