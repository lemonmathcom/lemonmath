---
title: Trị riêng, vectơ riêng và chéo hoá
description: Trị riêng và vectơ riêng, đa thức đặc trưng, điều kiện chéo hoá, tính luỹ thừa ma trận và trạng thái ổn định của một quá trình Markov.
minutes: 60
---

:::goals
- Hiểu trị riêng và vectơ riêng như những hướng mà ma trận chỉ kéo dãn, không làm lệch.
- Tìm trị riêng bằng đa thức đặc trưng và tìm các vectơ riêng tương ứng.
- Biết khi nào một ma trận chéo hoá được và viết được $A=PDP^{-1}$.
- Dùng chéo hoá để tính $A^n$ và tìm trạng thái ổn định của một quá trình lặp.
:::

Hầu hết các vectơ đều bị một ma trận vừa kéo dãn vừa làm lệch hướng. Thế nhưng thường có vài hướng đặc biệt, ở đó ma trận chỉ nhân vectơ với một số, như thể nó đang co giãn dọc theo một trục cố định. Những hướng ấy là **vectơ riêng**, và hệ số co giãn là **trị riêng**. Biết chúng, bạn hiểu ma trận ở mức sâu nhất: nó làm gì, theo hướng nào, mạnh đến đâu.

Đây là bài được dùng nhiều nhất của Đại số tuyến tính trong các ngành khác. Thứ hạng trang web của công cụ tìm kiếm, dao động của cây cầu, xu hướng dài hạn của thời tiết hay thị phần đều quy về việc tìm trị riêng. Ở bài này, bạn sẽ thấy một phép tính tưởng như rất nặng là $A^{100}$ trở nên nhẹ nhàng khi đã chéo hoá được $A$.

:::note Bài này trong đề cương
Ứng với mục trị riêng, vectơ riêng và chéo hoá ở cuối chương 4 của học phần Đại số; ở MIT thuộc 18.06.
:::

## Trị riêng và vectơ riêng

:::definition Trị riêng, vectơ riêng
Cho $A$ là ma trận vuông cấp $n$. Số $\lambda$ gọi là **trị riêng** của $A$ nếu có vectơ $v\neq0$ sao cho
$$Av=\lambda v.$$
Khi đó $v$ gọi là **vectơ riêng** ứng với $\lambda$. Tập các vectơ riêng ứng với $\lambda$ cùng vectơ $0$ là **không gian riêng** $E_\lambda$, chính là không gian nghiệm của hệ $(A-\lambda I)X=0$.
:::

Điều kiện $v\neq0$ rất quan trọng, vì $A0=\lambda0$ đúng với mọi $\lambda$. Về hình học, $Av$ nằm trên cùng đường thẳng với $v$: nếu $\lambda>1$ thì $v$ được kéo dài, nếu $0<\lambda<1$ thì bị co lại, nếu $\lambda<0$ thì bị lật ngược, và nếu $\lambda=0$ thì bị ép về gốc. Một vectơ riêng nhân với số khác $0$ vẫn là vectơ riêng, nên ta thường chỉ cần một vectơ đại diện cho mỗi hướng.

## Đa thức đặc trưng

:::theorem Phương trình đặc trưng
Số $\lambda$ là trị riêng của $A$ khi và chỉ khi
$$\det(A-\lambda I)=0.$$
Vế trái là một đa thức bậc $n$ theo $\lambda$, gọi là **đa thức đặc trưng** của $A$. Với ma trận cấp $2$, đa thức đặc trưng là $\lambda^2-(\operatorname{tr}A)\lambda+\det A$, trong đó $\operatorname{tr}A$ là tổng các phần tử trên đường chéo chính.
:::

Lí do: hệ $(A-\lambda I)X=0$ có nghiệm khác $0$ đúng khi ma trận hệ số suy biến. Từ đó có quy trình hai bước: giải phương trình đặc trưng để được các trị riêng, rồi với mỗi trị riêng giải hệ thuần nhất để được vectơ riêng. Hai hệ quả tiện kiểm tra: tổng các trị riêng (kể cả bội) bằng $\operatorname{tr}A$, tích của chúng bằng $\det A$. Với ma trận tam giác, các trị riêng chính là các phần tử trên đường chéo.

:::example Tìm trị riêng và vectơ riêng
Tìm trị riêng và vectơ riêng của $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$.

**Lời giải.** Ta có $\operatorname{tr}A=7$, $\det A=12-2=10$, nên phương trình đặc trưng là
$$\lambda^2-7\lambda+10=0\iff\lambda=2\ \text{hoặc}\ \lambda=5.$$

Với $\lambda=2$: $A-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}$, hệ cho $2x+y=0$. Chọn $x=1$ được $v_1=(1;-2)$.

Với $\lambda=5$: $A-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}$, hệ cho $x=y$. Chọn $v_2=(1;1)$.

Kiểm tra: $Av_1=(4-2;2-6)=(2;-4)=2v_1$ và $Av_2=(5;5)=5v_2$. Tổng hai trị riêng $2+5=7=\operatorname{tr}A$, tích $10=\det A$.

Vậy $A$ có trị riêng $2$ với vectơ riêng $(1;-2)$, và trị riêng $5$ với vectơ riêng $(1;1)$.
:::

## Chéo hoá ma trận

:::theorem Điều kiện chéo hoá
Ma trận vuông $A$ cấp $n$ **chéo hoá được**, tức là tồn tại ma trận khả nghịch $P$ và ma trận chéo $D$ với
$$A=PDP^{-1},$$
khi và chỉ khi $A$ có $n$ vectơ riêng độc lập tuyến tính. Khi đó các cột của $P$ là các vectơ riêng ấy, và đường chéo của $D$ là các trị riêng tương ứng, theo đúng thứ tự.
:::

Hai trường hợp hay gặp. Nếu $A$ có $n$ trị riêng phân biệt thì $A$ chéo hoá được, vì vectơ riêng ứng với các trị riêng khác nhau luôn độc lập tuyến tính. Nếu có trị riêng bội $k$ thì cần không gian riêng của nó có đúng $k$ chiều; thiếu một chiều thôi là $A$ không chéo hoá được. Mọi ma trận đối xứng thực đều chéo hoá được, điều bài sau sẽ làm rõ.

:::example Ma trận có trị riêng bội vẫn chéo hoá được
Chéo hoá $B=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.

**Lời giải.** Ta có $B=I+J$ với $J$ là ma trận toàn số $1$. Tính trực tiếp,
$$\det(B-\lambda I)=-(\lambda-1)^2(\lambda-4),$$
nên $B$ có trị riêng $\lambda=1$ (bội $2$) và $\lambda=4$.

Với $\lambda=1$: $B-I=J$, hệ chỉ còn một phương trình $x+y+z=0$, không gian nghiệm có $2$ chiều với cơ sở $(-1;1;0)$, $(-1;0;1)$.

Với $\lambda=4$: $B-4I=\begin{pmatrix}-2&1&1\\1&-2&1\\1&1&-2\end{pmatrix}$, nghiệm là $x=y=z$, vectơ riêng $(1;1;1)$.

Ba vectơ riêng độc lập tuyến tính, nên
$$P=\begin{pmatrix}-1&-1&1\\1&0&1\\0&1&1\end{pmatrix},\qquad D=\begin{pmatrix}1&0&0\\0&1&0\\0&0&4\end{pmatrix},\qquad B=PDP^{-1}.$$
Kiểm tra: tổng trị riêng $1+1+4=6=\operatorname{tr}B$.

Vậy $B$ chéo hoá được dù có trị riêng bội, vì không gian riêng ứng với trị riêng bội $2$ có đủ $2$ chiều.
:::

:::example Ma trận không chéo hoá được
Chứng tỏ $C=\begin{pmatrix}2&1&0\\0&3&1\\0&0&2\end{pmatrix}$ không chéo hoá được.

**Lời giải.** $C$ là ma trận tam giác trên nên trị riêng là các phần tử chéo: $\lambda=2$ (bội $2$) và $\lambda=3$.

Với $\lambda=2$: $C-2I=\begin{pmatrix}0&1&0\\0&1&1\\0&0&0\end{pmatrix}$ có hạng $2$, nên không gian riêng $E_2$ chỉ có $3-2=1$ chiều, sinh bởi $(1;0;0)$.

Tổng số chiều các không gian riêng là $1+1=2<3$, nên không tìm được $3$ vectơ riêng độc lập tuyến tính.

Vậy $C$ không chéo hoá được. Trị riêng bội $2$ nhưng chỉ có một hướng riêng, đó là dấu hiệu cần kiểm tra mỗi khi gặp nghiệm bội.
:::

## Luỹ thừa ma trận và quá trình lặp

Khi $A=PDP^{-1}$, các thừa số $P^{-1}P$ ở giữa triệt tiêu nhau:
$$A^n=PD^nP^{-1},\qquad D^n=\operatorname{diag}(\lambda_1^n,\dots,\lambda_n^n).$$
Như vậy thay vì nhân $A$ với chính nó $n$ lần, ta chỉ cần nâng các trị riêng lên luỹ thừa $n$. Điều này còn cho thấy dáng điệu dài hạn: thành phần ứng với trị riêng có trị tuyệt đối lớn nhất sẽ lấn át các thành phần còn lại.

:::example Công thức luỹ thừa
Với $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ ở ví dụ đầu, tìm $A^n$.

**Lời giải.** Từ các vectơ riêng $(1;-2)$ và $(1;1)$, ta lấy
$$P=\begin{pmatrix}1&1\\-2&1\end{pmatrix},\quad D=\begin{pmatrix}2&0\\0&5\end{pmatrix},\quad P^{-1}=\frac13\begin{pmatrix}1&-1\\2&1\end{pmatrix}.$$
Khi đó
$$A^n=PD^nP^{-1}=\frac13\begin{pmatrix}2^n+2\cdot5^n&5^n-2^n\\2\cdot5^n-2\cdot2^n&2\cdot2^n+5^n\end{pmatrix}.$$
Kiểm tra với $n=1$: phần tử góc trên trái là $\frac13(2+10)=4$, đúng.

Vậy $A^n$ có công thức trên. Với $n$ lớn, $A^n\approx\frac{5^n}{3}\begin{pmatrix}2&1\\2&1\end{pmatrix}$, mọi cột đều gần cùng hướng với vectơ riêng $(1;1)$ của trị riêng lớn nhất.
:::

:::example Thời tiết dài hạn
Ở một vùng, nếu hôm nay nắng thì ngày mai nắng với xác suất $0{,}8$, mưa với xác suất $0{,}2$; nếu hôm nay mưa thì ngày mai nắng với xác suất $0{,}4$, mưa với xác suất $0{,}6$. Về lâu dài, khoảng bao nhiêu phần ngày là ngày nắng?

**Lời giải.** Gọi $x_k=(s_k;r_k)$ là xác suất nắng và mưa ở ngày thứ $k$. Khi đó $x_{k+1}=Mx_k$ với
$$M=\begin{pmatrix}0{,}8&0{,}4\\0{,}2&0{,}6\end{pmatrix}.$$
Ta có $\operatorname{tr}M=1{,}4$, $\det M=0{,}48-0{,}08=0{,}4$, nên trị riêng là nghiệm của $\lambda^2-1{,}4\lambda+0{,}4=0$, tức $\lambda=1$ và $\lambda=0{,}4$.

Với $\lambda=1$: hệ $(M-I)X=0$ cho $-0{,}2s+0{,}4r=0$, tức $s=2r$, vectơ riêng $(2;1)$. Chuẩn hoá để tổng bằng $1$ được $\left(\frac23;\frac13\right)$.

Vì $0{,}4^k\to0$, thành phần ứng với trị riêng $0{,}4$ tắt dần, và $x_k$ tiến về $\left(\frac23;\frac13\right)$ bất kể ngày đầu nắng hay mưa.

Vậy về lâu dài khoảng $\frac23$ số ngày là ngày nắng. Cách làm này, tìm vectơ riêng ứng với trị riêng $1$, cũng là ý tưởng cốt lõi của thuật toán xếp hạng trang web mà công cụ tìm kiếm từng dùng.
:::

:::warning Những chỗ hay sai
- **Nhận $v=0$ làm vectơ riêng.** Vectơ riêng luôn phải khác $0$.
- **Xếp sai thứ tự giữa $P$ và $D$.** Cột thứ $j$ của $P$ phải ứng với phần tử thứ $j$ trên đường chéo của $D$.
- **Kết luận chéo hoá được chỉ vì đã tìm ra trị riêng.** Khi có trị riêng bội, phải kiểm tra số chiều của không gian riêng.
- **Viết $A^n=P^nD^nP^{-n}$.** Đúng phải là $A^n=PD^nP^{-1}$.
:::

## Các dạng bài thường gặp trong đề thi

Trị riêng và chéo hoá gần như luôn có mặt trong đề cuối kì Đại số tuyến tính, thường là câu nhiều điểm nhất. Cần nhớ một nguyên tắc: $A$ cấp $n$ chéo hoá được khi và chỉ khi tổng số chiều các không gian riêng bằng $n$, tức là mỗi trị riêng bội $k$ phải có đủ $k$ vectơ riêng độc lập.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tìm trị riêng, vectơ riêng | ma trận số | giải $\det(A-\lambda I)=0$, rồi với mỗi $\lambda$ giải $(A-\lambda I)x=0$ |
| Chéo hoá | "chéo hoá $A$", "tìm $P$ để $P^{-1}AP$ chéo" | $P$ có các cột là vectơ riêng, $D$ có các trị riêng theo đúng thứ tự cột |
| Có tham số | "tìm $m$ để $A$ chéo hoá được" | với trị riêng bội $k$, đòi hỏi $r(A-\lambda I)=n-k$ |
| Tính $A^n$ | luỹ thừa bậc cao | $A^n=PD^nP^{-1}$ |
| Trị riêng của biểu thức theo $A$ | "biết trị riêng của $A$, tính $\det(\dots)$" | trị riêng của $f(A)$ là $f(\lambda)$; $\det A$ bằng tích, $\operatorname{tr}A$ bằng tổng các trị riêng |
| Chứng minh tính chất | "$A^2=A$", "$A$ khả nghịch" | lấy $Ax=\lambda x$, $x\neq0$, rồi tác động thêm $A$ vào hai vế |

:::example Tìm tham số để ma trận chéo hoá được (đề thi)
Cho $A=\begin{pmatrix}1&0&0\\m&1&0\\1&0&2\end{pmatrix}$. Tìm $m$ để $A$ chéo hoá được, và chéo hoá $A$ với $m$ đó.

**Lời giải.** $A$ là ma trận tam giác dưới, nên các trị riêng là các phần tử chéo: $\lambda=1$ (bội $2$) và $\lambda=2$ (bội $1$).

Với $\lambda=1$:
$$A-I=\begin{pmatrix}0&0&0\\m&0&0\\1&0&1\end{pmatrix}.$$
Nếu $m\neq0$, hai hàng cuối độc lập nên $r(A-I)=2$, không gian riêng có số chiều $3-2=1<2$: $A$ không chéo hoá được. Nếu $m=0$, $r(A-I)=1$, không gian riêng có số chiều $2$, đủ.

Với $m=0$: không gian riêng của $\lambda=1$ sinh bởi $(0;1;0)$ và $(-1;0;1)$; của $\lambda=2$ sinh bởi $(0;0;1)$. Do đó
$$P=\begin{pmatrix}0&-1&0\\1&0&0\\0&1&1\end{pmatrix},\qquad P^{-1}AP=\begin{pmatrix}1&0&0\\0&1&0\\0&0&2\end{pmatrix}.$$
Vậy $A$ chéo hoá được khi và chỉ khi $m=0$. Bài học: khi có trị riêng bội, đừng vội kết luận; hãy đếm số chiều không gian riêng.
:::

:::example Trị riêng của một biểu thức theo $A$ (đề thi)
Ma trận $A$ cấp $3$ có các trị riêng $1$, $2$, $-1$. Tính $\det\left(A^2+A+I\right)$ và $\operatorname{tr}\left(A^{-1}\right)$.

**Lời giải.** Nếu $Ax=\lambda x$ thì $(A^2+A+I)x=(\lambda^2+\lambda+1)x$, nên trị riêng của $A^2+A+I$ là $\lambda^2+\lambda+1$, tức $3$, $7$, $1$. Định thức bằng tích các trị riêng:
$$\det\left(A^2+A+I\right)=3\cdot7\cdot1=21.$$
$A$ không có trị riêng $0$ nên khả nghịch, và trị riêng của $A^{-1}$ là $1$, $\frac12$, $-1$. Vết bằng tổng các trị riêng:
$$\operatorname{tr}\left(A^{-1}\right)=1+\frac12-1=\frac12.$$
Vậy hai đại lượng lần lượt bằng $21$ và $\frac12$, mà không cần biết các phần tử của $A$. Đây là sức mạnh của trị riêng: chúng tóm tắt những gì "không phụ thuộc cơ sở" của một ma trận.
:::

## Thuật ngữ

:::terms
- trị riêng | eigenvalue
- vectơ riêng | eigenvector
- không gian riêng | eigenspace
- đa thức đặc trưng | characteristic polynomial
- vết của ma trận | trace
- chéo hoá | diagonalisation
- ma trận chéo | diagonal matrix
- trạng thái ổn định | steady state
:::

## Tóm tắt

- $Av=\lambda v$ với $v\neq0$; trị riêng là nghiệm của $\det(A-\lambda I)=0$.
- Vectơ riêng ứng với $\lambda$: nghiệm khác $0$ của $(A-\lambda I)X=0$.
- Tổng trị riêng bằng $\operatorname{tr}A$, tích bằng $\det A$.
- Chéo hoá được khi có $n$ vectơ riêng độc lập; $A=PDP^{-1}$.
- $A^n=PD^nP^{-1}$; trị riêng lớn nhất quyết định dáng điệu dài hạn.

## Luyện tập

Sau khi tìm được một vectơ riêng, hãy nhân thử với ma trận để kiểm tra. Phép thử này chỉ mất vài giây mà bắt được gần hết các lỗi tính toán.

:::exercise
Tìm trị riêng và vectơ riêng của $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$.

::hint
**Cần nhớ:** phương trình đặc trưng của ma trận cấp $2$ là $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.

**Các bước:**
1. Tính $\operatorname{tr}A$ và $\det A$.
2. Với mỗi trị riêng, giải hệ $(A-\lambda I)X=0$.

::solution
Ta có $\operatorname{tr}A=2$, $\det A=1-4=-3$, nên $\lambda^2-2\lambda-3=0$, tức $\lambda=3$ hoặc $\lambda=-1$.

Với $\lambda=3$: $-2x+2y=0$, vectơ riêng $(1;1)$. Với $\lambda=-1$: $2x+2y=0$, vectơ riêng $(1;-1)$.

**Đáp số.** $\lambda=3$ với $(1;1)$; $\lambda=-1$ với $(1;-1)$.
:::

:::exercise
Ma trận $A$ cấp $2$ có $\operatorname{tr}A=7$ và $\det A=10$. Tìm các trị riêng của $A$, và cho biết $A$ có chéo hoá được không.

::hint
**Cần nhớ:** tổng trị riêng bằng vết, tích bằng định thức.

**Các bước:**
1. Lập phương trình $\lambda^2-7\lambda+10=0$.
2. Xét xem hai trị riêng có phân biệt không.

::solution
Các trị riêng là nghiệm của $\lambda^2-7\lambda+10=0$, tức $\lambda=2$ và $\lambda=5$. Hai trị riêng phân biệt nên $A$ có hai vectơ riêng độc lập tuyến tính, do đó $A$ chéo hoá được.

**Đáp số.** $2$ và $5$; chéo hoá được.
:::

:::exercise
Chéo hoá $E=\begin{pmatrix}3&1\\0&2\end{pmatrix}$ và tìm $E^n$.

::hint
**Cần nhớ:** ma trận tam giác có trị riêng là các phần tử chéo; $E^n=PD^nP^{-1}$.

**Các bước:**
1. Tìm vectơ riêng ứng với $\lambda=3$ và $\lambda=2$.
2. Lập $P$, $D$, $P^{-1}$ rồi nhân.

::solution
Trị riêng là $3$ và $2$. Với $\lambda=3$: $E-3I=\begin{pmatrix}0&1\\0&-1\end{pmatrix}$ cho $y=0$, vectơ riêng $(1;0)$. Với $\lambda=2$: $E-2I=\begin{pmatrix}1&1\\0&0\end{pmatrix}$ cho $x=-y$, vectơ riêng $(-1;1)$.

Lấy $P=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&2\end{pmatrix}$, $P^{-1}=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Khi đó
$$E^n=PD^nP^{-1}=\begin{pmatrix}3^n&3^n-2^n\\0&2^n\end{pmatrix}.$$
Kiểm tra với $n=1$: được đúng $E$.

**Đáp số.** $E=PDP^{-1}$ như trên; $E^n=\begin{pmatrix}3^n&3^n-2^n\\0&2^n\end{pmatrix}$.
:::

:::exercise
Tìm trị riêng của $T=\begin{pmatrix}1&4&7\\0&2&5\\0&0&3\end{pmatrix}$ và cho biết $T$ có chéo hoá được không, không cần tìm vectơ riêng.

::hint
**Cần nhớ:** ma trận tam giác có trị riêng nằm trên đường chéo; $n$ trị riêng phân biệt thì chéo hoá được.

**Các bước:**
1. Đọc các phần tử chéo.
2. So sánh chúng với nhau.

::solution
$T$ là ma trận tam giác trên, nên $\det(T-\lambda I)=(1-\lambda)(2-\lambda)(3-\lambda)$ và các trị riêng là $1$, $2$, $3$. Ba trị riêng phân biệt nên $T$ có ba vectơ riêng độc lập tuyến tính, do đó chéo hoá được.

**Đáp số.** Trị riêng $1$, $2$, $3$; chéo hoá được.
:::

:::exercise
Chứng minh rằng nếu $A$ khả nghịch và $\lambda$ là trị riêng của $A$ thì $\lambda\neq0$ và $\frac1\lambda$ là trị riêng của $A^{-1}$.

::hint
**Cần nhớ:** định nghĩa $Av=\lambda v$ với $v\neq0$.

**Các bước:**
1. Giả sử $\lambda=0$ và tìm mâu thuẫn.
2. Nhân hai vế của $Av=\lambda v$ với $A^{-1}$.

::solution
Nếu $\lambda=0$ thì $Av=0$ với $v\neq0$, trái với việc $A$ khả nghịch (khi đó hệ $AX=0$ chỉ có nghiệm $0$). Vậy $\lambda\neq0$.

Nhân hai vế của $Av=\lambda v$ với $A^{-1}$ được $v=\lambda A^{-1}v$, tức $A^{-1}v=\frac1\lambda v$ với $v\neq0$. Vậy $\frac1\lambda$ là trị riêng của $A^{-1}$, với cùng vectơ riêng $v$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Cho $A=\begin{pmatrix}3&1\\0&3\end{pmatrix}$. Tìm trị riêng, không gian riêng, và giải thích vì sao $A$ không chéo hoá được.

::hint
**Cần nhớ:** chéo hoá được khi và chỉ khi có đủ $n$ vectơ riêng độc lập tuyến tính.

**Các bước:**
1. Đọc trị riêng từ đường chéo.
2. Tìm hạng của $A-3I$ để biết số chiều của không gian riêng.

::solution
$A$ là ma trận tam giác nên có một trị riêng $\lambda=3$ (bội $2$). Ta có $A-3I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ hạng $1$, hệ cho $y=0$, nên $E_3$ sinh bởi $(1;0)$ và có $1$ chiều.

Cần $2$ vectơ riêng độc lập nhưng chỉ có một hướng riêng, nên $A$ không chéo hoá được. Về hình học, $A$ là một phép "trượt" kết hợp với vị tự, chỉ giữ nguyên hướng của trục hoành.

**Đáp số.** $\lambda=3$; $E_3$ sinh bởi $(1;0)$; không chéo hoá được vì thiếu một vectơ riêng độc lập.
:::

:::exercise
Tìm trị riêng và vectơ riêng của $A=\begin{pmatrix}0&1\\-2&3\end{pmatrix}$.

::hint
**Kiến thức:** phương trình đặc trưng của ma trận cấp $2$ là $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.

**Các bước:**
1. Tính $\operatorname{tr}A$ và $\det A$, giải phương trình đặc trưng.
2. Với mỗi trị riêng, giải $(A-\lambda I)x=0$.

::solution
$\operatorname{tr}A=3$, $\det A=2$, nên $\lambda^2-3\lambda+2=0$, cho $\lambda_1=1$, $\lambda_2=2$.

Với $\lambda=1$: $A-I=\begin{pmatrix}-1&1\\-2&2\end{pmatrix}$, cho $x=y$, vectơ riêng $(1;1)$.

Với $\lambda=2$: $A-2I=\begin{pmatrix}-2&1\\-2&1\end{pmatrix}$, cho $y=2x$, vectơ riêng $(1;2)$.

**Đáp số.** $\lambda=1$ với vectơ riêng $t(1;1)$; $\lambda=2$ với vectơ riêng $t(1;2)$, $t\neq0$.
:::

:::exercise
Ma trận vuông $A$ thoả mãn $A^2=A$ (gọi là ma trận luỹ đẳng). Chứng minh mọi trị riêng của $A$ bằng $0$ hoặc $1$.

::hint
**Kiến thức:** nếu $Ax=\lambda x$ thì $A^2x=\lambda^2x$; vectơ riêng khác $0$.

**Các bước:**
1. Lấy vectơ riêng $x\neq0$ ứng với $\lambda$, tính $A^2x$ theo hai cách.
2. So sánh để được $(\lambda^2-\lambda)x=0$.

::solution
Giả sử $Ax=\lambda x$ với $x\neq0$. Một mặt $A^2x=A(\lambda x)=\lambda^2x$. Mặt khác $A^2x=Ax=\lambda x$. Do đó $(\lambda^2-\lambda)x=0$, và vì $x\neq0$ nên $\lambda^2-\lambda=0$, tức $\lambda\in\{0;1\}$. Ví dụ quen thuộc là phép chiếu vuông góc lên một mặt phẳng: vectơ trên mặt phẳng giữ nguyên ($\lambda=1$), vectơ pháp tuyến bị biến thành $0$ ($\lambda=0$).

**Đáp số.** Đã chứng minh.
:::

:::exercise Vận dụng
Một thành phố có hai mạng di động A và B. Mỗi tháng, $10\%$ khách của A chuyển sang B, còn $30\%$ khách của B chuyển sang A; số khách còn lại giữ nguyên mạng. Về lâu dài, mạng A chiếm bao nhiêu phần trăm số khách?

::hint
**Cần nhớ:** trạng thái ổn định là vectơ riêng ứng với trị riêng $1$, chuẩn hoá để tổng bằng $1$.

**Các bước:**
1. Lập ma trận chuyển $M$ có các cột cộng lại bằng $1$.
2. Giải $(M-I)X=0$.

::solution
Gọi $(a;b)$ là tỉ lệ khách của A và B. Ta có
$$M=\begin{pmatrix}0{,}9&0{,}3\\0{,}1&0{,}7\end{pmatrix}.$$
Hệ $(M-I)X=0$ cho $-0{,}1a+0{,}3b=0$, tức $a=3b$, vectơ riêng $(3;1)$. Chuẩn hoá được $\left(\frac34;\frac14\right)$.

Trị riêng còn lại là $\operatorname{tr}M-1=0{,}6$, có trị tuyệt đối nhỏ hơn $1$, nên mọi phân bố ban đầu đều tiến về trạng thái ổn định này.

Vậy về lâu dài mạng A chiếm $75\%$ số khách. Đáng chú ý, kết quả không phụ thuộc vào thị phần ban đầu, chỉ phụ thuộc vào tỉ lệ chuyển mạng.

**Đáp số.** $75\%$.
:::

:::exercise Thử thách
Dãy Fibonacci $F_0=0$, $F_1=1$, $F_{n+1}=F_n+F_{n-1}$ thoả mãn $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=Q^n\begin{pmatrix}1\\0\end{pmatrix}$ với $Q=\begin{pmatrix}1&1\\1&0\end{pmatrix}$. Dùng trị riêng của $Q$ để chứng minh $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$, với $\varphi=\frac{1+\sqrt5}2$, $\psi=\frac{1-\sqrt5}2$.

::hint
**Cần nhớ:** nếu $v$ là vectơ riêng ứng với $\lambda$ thì $Q^nv=\lambda^nv$.

**Các bước:**
1. Chứng tỏ $\varphi$, $\psi$ là trị riêng của $Q$ với vectơ riêng $(\varphi;1)$, $(\psi;1)$.
2. Viết $(1;0)$ thành tổ hợp của hai vectơ riêng rồi áp dụng $Q^n$.

::solution
Phương trình đặc trưng là $\lambda^2-\lambda-1=0$, có nghiệm $\varphi$ và $\psi$. Vì $\varphi^2=\varphi+1$ nên $Q(\varphi;1)=(\varphi+1;\varphi)=\varphi(\varphi;1)$; tương tự với $\psi$.

Do $\varphi-\psi=\sqrt5$, ta có $(1;0)=\frac1{\sqrt5}\left[(\varphi;1)-(\psi;1)\right]$. Áp dụng $Q^n$:
$$Q^n\begin{pmatrix}1\\0\end{pmatrix}=\frac1{\sqrt5}\left[\varphi^n\begin{pmatrix}\varphi\\1\end{pmatrix}-\psi^n\begin{pmatrix}\psi\\1\end{pmatrix}\right].$$
So sánh thành phần thứ hai được $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$.

Vì $|\psi|<1$ nên $\psi^n\to0$, và $\frac{F_{n+1}}{F_n}\to\varphi\approx1{,}618$, tỉ số vàng. Đây là ví dụ đẹp về việc trị riêng lớn nhất quyết định dáng điệu dài hạn.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Trị riêng của $\begin{pmatrix}2&0\\0&5\end{pmatrix}$ là
A. $0$ và $7$.
B. $2$ và $5$.
C. $10$ và $1$.
D. chỉ có $7$.
::key B
Ma trận chéo có trị riêng là các phần tử trên đường chéo.

::mc TH
Ma trận $A$ cấp $2$ có $\operatorname{tr}A=5$, $\det A=6$. Các trị riêng của $A$ là
A. $1$ và $6$.
B. $-2$ và $-3$.
C. $5$ và $6$.
D. $2$ và $3$.
::key D
Nghiệm của $\lambda^2-5\lambda+6=0$.

::mc TH
Vectơ $(1;-1)$ là vectơ riêng của $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ ứng với trị riêng
A. $-1$.
B. $1$.
C. $3$.
D. $0$.
::key A
$A(1;-1)=(-1;1)=-1\cdot(1;-1)$.

::mc VD
Ma trận $A$ cấp $3$ có các trị riêng $1$, $2$, $3$. Khi đó $\det A^2$ bằng
A. $6$.
B. $12$.
C. $36$.
D. $14$.
::key C
$\det A=1\cdot2\cdot3=6$, nên $\det A^2=36$.

::tf NB TH TH VD
Cho $A=\begin{pmatrix}3&1\\0&3\end{pmatrix}$. Xét tính đúng sai của các mệnh đề:
a) $A$ có hai trị riêng phân biệt.
b) $(1;0)$ là vectơ riêng của $A$.
c) $A$ chéo hoá được.
d) $\det A=9$.
::key S Đ S Đ
a) Sai: chỉ có $\lambda=3$ (bội $2$). b) Đúng: $A(1;0)=(3;0)$. c) Sai: không gian riêng chỉ có $1$ chiều. d) Đúng.

::sa TH
Tìm trị riêng lớn nhất của $\begin{pmatrix}5&2\\2&2\end{pmatrix}$.
::key 6
$\lambda^2-7\lambda+6=0$ cho $\lambda=1$ hoặc $\lambda=6$.

::sa VD
Một hệ thống xe đạp công cộng có $500$ xe ở hai trạm A và B. Mỗi ngày, $20\%$ số xe ở A được trả về B, còn $30\%$ số xe ở B được trả về A. Về lâu dài, trạm A có khoảng bao nhiêu xe?
::key 300
Vectơ riêng ứng với trị riêng $1$ của $\begin{pmatrix}0{,}8&0{,}3\\0{,}2&0{,}7\end{pmatrix}$ là $(3;2)$, nên A có $\frac35\cdot500=300$ xe.
:::
