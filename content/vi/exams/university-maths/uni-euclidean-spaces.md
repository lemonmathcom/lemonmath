---
title: Không gian Euclid, trực giao và bình phương tối thiểu
description: Tích vô hướng, độ dài và góc, cơ sở trực chuẩn, quá trình Gram–Schmidt, hình chiếu trực giao và phương pháp bình phương tối thiểu.
minutes: 60
---

:::goals
- Hiểu tích vô hướng tổng quát và dùng nó để đo độ dài, góc, khoảng cách, kể cả giữa các hàm số.
- Tìm toạ độ theo một cơ sở trực chuẩn chỉ bằng tích vô hướng.
- Trực chuẩn hoá một hệ vectơ bằng quá trình Gram–Schmidt.
- Tìm hình chiếu trực giao và giải bài toán bình phương tối thiểu bằng hệ phương trình chuẩn.
:::

Ở các bài trước, không gian vectơ chỉ có phép cộng và phép nhân với số. Ta chưa nói được vectơ nào dài hơn, hai vectơ có vuông góc không, hay điểm nào gần nhất. Bài này thêm vào đúng một công cụ, **tích vô hướng**, và cùng lúc mọi khái niệm hình học quen thuộc từ lớp 10 trở lại, nhưng giờ áp dụng được cho cả không gian nhiều chiều và cho các hàm số.

Phần thưởng lớn nhất ở cuối bài là phương pháp **bình phương tối thiểu**. Khi số liệu đo đạc không nằm thẳng hàng, ta không giải được hệ phương trình một cách chính xác, nhưng vẫn tìm được đáp án "gần nhất". Đó chính là hình chiếu trực giao, và nó là nền móng của việc vẽ đường xu hướng trong bảng tính, của thống kê hồi quy và của nhiều thuật toán học máy.

:::note Bài này trong đề cương
Ứng với các mục không gian Euclid, cơ sở trực chuẩn và Gram–Schmidt trong chương 5 của học phần Đại số; ở MIT thuộc 18.06.
:::

## Tích vô hướng, độ dài và góc

:::definition Tích vô hướng
Một **tích vô hướng** trên không gian vectơ thực $V$ là quy tắc gán mỗi cặp $u,v$ với một số $\langle u,v\rangle$, thoả mãn với mọi $u,v,w\in V$ và mọi số $k$:
- $\langle u,v\rangle=\langle v,u\rangle$;
- $\langle u+w,v\rangle=\langle u,v\rangle+\langle w,v\rangle$ và $\langle ku,v\rangle=k\langle u,v\rangle$;
- $\langle u,u\rangle\geq0$, dấu bằng chỉ khi $u=0$.

Không gian vectơ có tích vô hướng gọi là **không gian Euclid**. Độ dài (chuẩn) của $u$ là $\|u\|=\sqrt{\langle u,u\rangle}$.
:::

Hai ví dụ chính. Trên $\mathbb{R}^n$, tích vô hướng thông thường là $\langle x,y\rangle=x_1y_1+\dots+x_ny_n$. Trên không gian các đa thức hoặc hàm liên tục trên $[a;b]$, ta dùng $\langle f,g\rangle=\int_a^bf(x)g(x)\,dx$.

:::theorem Bất đẳng thức Cauchy–Schwarz
Với mọi $u,v$ trong không gian Euclid,
$$|\langle u,v\rangle|\leq\|u\|\,\|v\|,$$
dấu bằng khi và chỉ khi $u$, $v$ tỉ lệ. Nhờ đó ta định nghĩa được **góc** $\theta\in[0;\pi]$ giữa hai vectơ khác $0$ bởi $\cos\theta=\dfrac{\langle u,v\rangle}{\|u\|\,\|v\|}$. Hai vectơ **trực giao** nếu $\langle u,v\rangle=0$.
:::

:::example Góc giữa hai hàm số
Trên không gian đa thức với tích vô hướng $\langle p,q\rangle=\int_0^1p(x)q(x)\,dx$, tìm góc giữa $p=1$ và $q=x$.

**Lời giải.** Ta có
$$\langle1,x\rangle=\int_0^1x\,dx=\frac12,\qquad\|1\|^2=\int_0^11\,dx=1,\qquad\|x\|^2=\int_0^1x^2\,dx=\frac13.$$
Do đó
$$\cos\theta=\frac{1/2}{1\cdot\frac1{\sqrt3}}=\frac{\sqrt3}2,\qquad\theta=\frac\pi6.$$

Vậy góc giữa hai hàm $1$ và $x$ là $30^\circ$. Nghe có vẻ lạ khi nói "góc giữa hai hàm số", nhưng chính ý tưởng này giúp các kĩ sư tách một tín hiệu âm thanh thành các thành phần dao động vuông góc với nhau.
:::

## Hệ trực giao và cơ sở trực chuẩn

:::theorem Hệ trực giao
Một hệ các vectơ khác $0$, đôi một trực giao, luôn độc lập tuyến tính. Nếu $\{e_1,\dots,e_n\}$ là **cơ sở trực chuẩn** (đôi một trực giao và mỗi vectơ có độ dài $1$) thì với mọi $v$,
$$v=\langle v,e_1\rangle e_1+\dots+\langle v,e_n\rangle e_n.$$
:::

Như vậy, với cơ sở trực chuẩn, tìm toạ độ không cần giải hệ phương trình: mỗi toạ độ chỉ là một tích vô hướng. Ma trận vuông $Q$ có các cột lập thành cơ sở trực chuẩn của $\mathbb{R}^n$ gọi là **ma trận trực giao**. Nó thoả mãn $Q^TQ=I$, tức là $Q^{-1}=Q^T$, và giữ nguyên độ dài: $\|Qx\|=\|x\|$. Các phép quay và phép đối xứng đều có ma trận trực giao.

:::example Toạ độ theo cơ sở trực chuẩn
Cho $e_1=\frac1{\sqrt2}(1;1)$ và $e_2=\frac1{\sqrt2}(1;-1)$. Kiểm tra đây là cơ sở trực chuẩn của $\mathbb{R}^2$ và tìm toạ độ của $v=(5;1)$.

**Lời giải.** Ta có $\langle e_1,e_2\rangle=\frac12(1-1)=0$ và $\|e_1\|^2=\|e_2\|^2=\frac12(1+1)=1$, nên $\{e_1,e_2\}$ là cơ sở trực chuẩn.

Toạ độ của $v$ là
$$\langle v,e_1\rangle=\frac{5+1}{\sqrt2}=3\sqrt2,\qquad\langle v,e_2\rangle=\frac{5-1}{\sqrt2}=2\sqrt2.$$
Kiểm tra: $3\sqrt2\,e_1+2\sqrt2\,e_2=(3;3)+(2;-2)=(5;1)$.

Vậy toạ độ của $v$ là $(3\sqrt2;2\sqrt2)$, tìm được chỉ bằng hai phép nhân vô hướng.
:::

## Quá trình Gram–Schmidt

:::theorem Trực chuẩn hoá Gram–Schmidt
Từ một hệ độc lập tuyến tính $u_1,\dots,u_k$, ta lập lần lượt
$$v_1=u_1,\qquad v_j=u_j-\sum_{i<j}\frac{\langle u_j,v_i\rangle}{\langle v_i,v_i\rangle}v_i,$$
rồi đặt $e_j=\dfrac{v_j}{\|v_j\|}$. Hệ $e_1,\dots,e_k$ trực chuẩn và sinh ra cùng không gian con với $u_1,\dots,u_k$.
:::

Ý tưởng rất trực quan: ở mỗi bước, ta lấy vectơ mới rồi "gọt" đi phần hình chiếu của nó lên các hướng đã có, chỉ giữ lại phần vuông góc. Mẹo tính tay: có thể nhân $v_j$ với một số dương để bỏ mẫu số trước khi chuẩn hoá, vì điều đó không đổi hướng.

:::example Gram–Schmidt trong không gian ba chiều
Trực chuẩn hoá hệ $u_1=(1;1;0)$, $u_2=(1;0;1)$, $u_3=(0;1;1)$.

**Lời giải.** Bước 1: $v_1=(1;1;0)$, $\|v_1\|^2=2$.

Bước 2: $\langle u_2,v_1\rangle=1$, nên
$$v_2=(1;0;1)-\frac12(1;1;0)=\left(\tfrac12;-\tfrac12;1\right).$$
Nhân với $2$ để gọn, lấy $v_2=(1;-1;2)$, $\|v_2\|^2=6$.

Bước 3: $\langle u_3,v_1\rangle=1$, $\langle u_3,v_2\rangle=-1+2=1$, nên
$$v_3=(0;1;1)-\frac12(1;1;0)-\frac16(1;-1;2)=\left(-\tfrac23;\tfrac23;\tfrac23\right).$$
Lấy $v_3=(-1;1;1)$, $\|v_3\|^2=3$. Kiểm tra: $\langle v_1,v_3\rangle=0$, $\langle v_2,v_3\rangle=-1-1+2=0$.

Vậy cơ sở trực chuẩn là
$$e_1=\tfrac1{\sqrt2}(1;1;0),\quad e_2=\tfrac1{\sqrt6}(1;-1;2),\quad e_3=\tfrac1{\sqrt3}(-1;1;1).$$
:::

## Hình chiếu trực giao và bình phương tối thiểu

:::theorem Hình chiếu trực giao
Cho $W$ là không gian con hữu hạn chiều của không gian Euclid $V$. Mỗi $b\in V$ viết được duy nhất dưới dạng $b=p+(b-p)$ với $p\in W$ và $b-p$ trực giao với mọi vectơ của $W$. Vectơ $p$ gọi là **hình chiếu trực giao** của $b$ lên $W$, và nó là vectơ của $W$ **gần $b$ nhất**: $\|b-p\|\leq\|b-w\|$ với mọi $w\in W$.

Nếu $W$ có cơ sở trực chuẩn $e_1,\dots,e_k$ thì $p=\sum\langle b,e_i\rangle e_i$. Nếu $W$ là không gian cột của ma trận $A$ (các cột độc lập) thì $p=A\hat x$, với $\hat x$ là nghiệm của **hệ phương trình chuẩn**
$$A^TA\,\hat x=A^Tb.$$
:::

Khi hệ $Ax=b$ vô nghiệm, vì có nhiều phương trình hơn ẩn và số liệu có sai số, nghiệm $\hat x$ của hệ chuẩn làm cho tổng bình phương sai lệch $\|Ax-b\|^2$ nhỏ nhất. Đó là **nghiệm bình phương tối thiểu**.

:::example Đường xu hướng của quầy nước chanh
Một quầy nước chanh mới mở bán được lần lượt $1$, $3$, $4$, $4$ trăm cốc trong các tuần $0$, $1$, $2$, $3$. Tìm đường thẳng $y=c+mx$ khớp nhất với số liệu theo nghĩa bình phương tối thiểu, và dự đoán số cốc bán ở tuần $4$.

**Lời giải.** Nếu mọi điểm nằm trên đường thẳng, ta có hệ $Ax=b$ với
$$A=\begin{pmatrix}1&0\\1&1\\1&2\\1&3\end{pmatrix},\quad x=\begin{pmatrix}c\\m\end{pmatrix},\quad b=\begin{pmatrix}1\\3\\4\\4\end{pmatrix}.$$
Hệ này vô nghiệm. Ta lập hệ chuẩn:
$$A^TA=\begin{pmatrix}4&6\\6&14\end{pmatrix},\qquad A^Tb=\begin{pmatrix}12\\23\end{pmatrix}.$$
Giải $4c+6m=12$, $6c+14m=23$: từ phương trình đầu $c=3-1{,}5m$, thay vào được $18+5m=23$, nên $m=1$ và $c=1{,}5$.

Vậy đường xu hướng là $y=1{,}5+x$, và dự đoán tuần $4$ bán khoảng $5{,}5$ trăm cốc. Dự đoán ra ngoài khoảng số liệu chỉ nên xem là tham khảo, vì số liệu mới cho thấy doanh số đang chững lại ở tuần $3$.
:::

:::warning Những chỗ hay sai
- **Quên chuẩn hoá** sau Gram–Schmidt: hệ $v_j$ chỉ trực giao, chưa trực chuẩn.
- **Trừ hình chiếu lên các $u_i$ ban đầu** thay vì lên các $v_i$ đã trực giao hoá.
- **Viết $Q^{-1}=Q$** cho mọi ma trận trực giao. Đúng phải là $Q^{-1}=Q^T$.
- **Giải $Ax=b$ trực tiếp** khi hệ vô nghiệm. Hãy chuyển sang hệ chuẩn $A^TA\hat x=A^Tb$.
:::

## Các dạng bài thường gặp trong đề thi

Không gian Euclid mang hình học quen thuộc của lớp 10, lớp 12 (độ dài, góc, vuông góc, hình chiếu) vào mọi không gian vectơ. Các câu hỏi trong đề thi phần lớn xoay quanh tích vô hướng và phép chiếu, nên hai công thức cần thuộc lòng là $\cos\varphi=\dfrac{\langle u,v\rangle}{\|u\|\|v\|}$ và hình chiếu lên $\operatorname{span}\{e\}$ bằng $\dfrac{\langle b,e\rangle}{\langle e,e\rangle}e$.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Kiểm tra tích vô hướng | "chứng minh $\langle\cdot,\cdot\rangle$ là tích vô hướng" | kiểm tra đối xứng, tuyến tính, và $\langle u,u\rangle>0$ với $u\neq0$ (thường bằng cách tách bình phương) |
| Độ dài, góc, trực giao | tích vô hướng cho bằng tích phân hay công thức lạ | áp dụng đúng định nghĩa đã cho, không dùng tích vô hướng thông thường |
| Gram–Schmidt | "trực chuẩn hoá" | trừ dần hình chiếu lên các vectơ đã có, rồi chia cho độ dài |
| Phần bù trực giao | "tìm $W^\perp$" | giải hệ $\langle x,w_i\rangle=0$ với $w_i$ sinh ra $W$ |
| Hình chiếu, khoảng cách | "hình chiếu của $b$ lên $W$", "khoảng cách từ $b$ đến $W$" | cần cơ sở **trực giao** của $W$; khoảng cách là $\|b-\operatorname{proj}_Wb\|$ |
| Bình phương tối thiểu | "đường thẳng khớp nhất" | giải hệ chuẩn $A^TA\hat x=A^Tb$ |

:::example Phần bù trực giao trong $\mathbb R^4$ (đề thi)
Cho $W=\operatorname{span}\{(1;1;0;1),(1;0;1;1)\}\subset\mathbb R^4$. Tìm một cơ sở và số chiều của $W^\perp$.

**Lời giải.** Vectơ $x=(x_1;x_2;x_3;x_4)$ thuộc $W^\perp$ khi và chỉ khi nó trực giao với cả hai vectơ sinh:
$$\begin{cases}x_1+x_2+x_4=0\\x_1+x_3+x_4=0\end{cases}$$
Chọn $x_1=a$, $x_4=b$ tự do, ta có $x_2=x_3=-a-b$. Vậy
$$x=a(1;-1;-1;0)+b(0;-1;-1;1).$$
Hai vectơ này độc lập, nên $\dim W^\perp=2$ với cơ sở $\{(1;-1;-1;0),(0;-1;-1;1)\}$. Kiểm tra: $\dim W+\dim W^\perp=2+2=4$, đúng bằng số chiều của $\mathbb R^4$.
:::

:::example Hình chiếu lên một mặt phẳng và khoảng cách (đề thi)
Cho $u_1=(1;0;1)$, $u_2=(1;1;-1)$ và $b=(2;1;4)$. Tìm hình chiếu trực giao của $b$ lên $W=\operatorname{span}\{u_1,u_2\}$ và khoảng cách từ $b$ đến $W$.

**Lời giải.** Trước hết, $\langle u_1,u_2\rangle=1+0-1=0$, nên $\{u_1,u_2\}$ là cơ sở trực giao của $W$ và ta được dùng công thức chiếu từng phần:
$$\operatorname{proj}_Wb=\frac{\langle b,u_1\rangle}{\|u_1\|^2}u_1+\frac{\langle b,u_2\rangle}{\|u_2\|^2}u_2=\frac62u_1+\frac{-1}3u_2=\left(\frac83;-\frac13;\frac{10}3\right).$$
Phần còn lại $b-\operatorname{proj}_Wb=\left(-\frac23;\frac43;\frac23\right)$ trực giao với cả $u_1$ và $u_2$ (bạn có thể kiểm tra), và độ dài của nó là khoảng cách:
$$d(b,W)=\frac13\sqrt{4+16+4}=\frac{2\sqrt6}3.$$
Lưu ý quan trọng: công thức cộng từng hình chiếu chỉ đúng khi cơ sở trực giao. Nếu đề cho hai vectơ không trực giao, hãy làm Gram–Schmidt trước.
:::

## Thuật ngữ

:::terms
- tích vô hướng | inner product
- chuẩn | norm
- không gian Euclid | Euclidean space
- trực giao | orthogonal
- cơ sở trực chuẩn | orthonormal basis
- ma trận trực giao | orthogonal matrix
- hình chiếu trực giao | orthogonal projection
- bình phương tối thiểu | least squares
:::

## Tóm tắt

- $\|u\|=\sqrt{\langle u,u\rangle}$, $\cos\theta=\frac{\langle u,v\rangle}{\|u\|\|v\|}$, nhờ Cauchy–Schwarz.
- Với cơ sở trực chuẩn, toạ độ thứ $i$ của $v$ là $\langle v,e_i\rangle$.
- Gram–Schmidt: trừ đi hình chiếu lên các hướng đã có, rồi chuẩn hoá.
- $Q$ trực giao: $Q^TQ=I$, giữ nguyên độ dài.
- Nghiệm bình phương tối thiểu: $A^TA\hat x=A^Tb$; $A\hat x$ là hình chiếu của $b$.

## Luyện tập

Sau mỗi bước Gram–Schmidt, hãy kiểm tra vectơ mới có trực giao với các vectơ trước không. Một phép nhân vô hướng bằng $0$ là bằng chứng rõ nhất rằng bạn đang đi đúng.

:::exercise
Tìm $m$ để $u=(1;m;2)$ trực giao với $v=(3;1;-2)$, rồi tính $\|u\|$ và $\|v\|$ với $m$ vừa tìm.

::hint
**Cần nhớ:** trực giao nghĩa là $\langle u,v\rangle=0$.

**Các bước:**
1. Tính $\langle u,v\rangle$ theo $m$.
2. Giải phương trình rồi tính độ dài.

::solution
Ta có $\langle u,v\rangle=3+m-4=m-1$, bằng $0$ khi $m=1$. Khi đó $u=(1;1;2)$, $\|u\|=\sqrt{1+1+4}=\sqrt6$, và $\|v\|=\sqrt{9+1+4}=\sqrt{14}$.

**Đáp số.** $m=1$; $\|u\|=\sqrt6$, $\|v\|=\sqrt{14}$.
:::

:::exercise
Chứng minh định lí Pythagore trong không gian Euclid: $\|u+v\|^2=\|u\|^2+\|v\|^2$ khi và chỉ khi $\langle u,v\rangle=0$.

::hint
**Cần nhớ:** $\|w\|^2=\langle w,w\rangle$ và tính chất tuyến tính của tích vô hướng.

**Các bước:**
1. Khai triển $\langle u+v,u+v\rangle$.
2. So sánh với $\|u\|^2+\|v\|^2$.

::solution
Ta có $\|u+v\|^2=\langle u+v,u+v\rangle=\|u\|^2+2\langle u,v\rangle+\|v\|^2$. Vậy $\|u+v\|^2=\|u\|^2+\|v\|^2$ khi và chỉ khi $2\langle u,v\rangle=0$, tức $\langle u,v\rangle=0$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Tìm một cơ sở trực chuẩn của không gian con $W$ của $\mathbb{R}^3$ sinh bởi $u_1=(1;0;1)$ và $u_2=(1;1;1)$.

::hint
**Cần nhớ:** quá trình Gram–Schmidt.

**Các bước:**
1. $v_1=u_1$.
2. $v_2=u_2-\frac{\langle u_2,v_1\rangle}{\langle v_1,v_1\rangle}v_1$, rồi chuẩn hoá cả hai.

::solution
Ta có $v_1=(1;0;1)$, $\|v_1\|^2=2$. Vì $\langle u_2,v_1\rangle=2$ nên
$$v_2=(1;1;1)-\frac22(1;0;1)=(0;1;0).$$
Chuẩn hoá: $e_1=\frac1{\sqrt2}(1;0;1)$, $e_2=(0;1;0)$.

**Đáp số.** $e_1=\frac1{\sqrt2}(1;0;1)$, $e_2=(0;1;0)$.
:::

:::exercise
Cho $Q=\dfrac13\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}$. Chứng tỏ $Q$ là ma trận trực giao và tìm $Q^{-1}$.

::hint
**Cần nhớ:** $Q$ trực giao khi các cột trực chuẩn, khi đó $Q^{-1}=Q^T$.

**Các bước:**
1. Kiểm tra tích vô hướng giữa các cột và độ dài mỗi cột.
2. Viết $Q^T$.

::solution
Các cột (chưa nhân $\frac13$) là $(1;2;2)$, $(2;1;-2)$, $(2;-2;1)$. Tích vô hướng đôi một: $2+2-4=0$, $2-4+2=0$, $4-2-2=0$. Mỗi cột có độ dài $\sqrt9=3$, nhân với $\frac13$ được độ dài $1$. Vậy các cột trực chuẩn, $Q$ là ma trận trực giao.

Do đó $Q^{-1}=Q^T=\dfrac13\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}$, tức chính là $Q$, vì $Q$ đối xứng.

**Đáp số.** $Q$ trực giao; $Q^{-1}=Q^T=Q$.
:::

:::exercise
Tìm hình chiếu trực giao của $b=(2;3;4)$ lên đường thẳng sinh bởi $a=(1;1;1)$, và khoảng cách từ $b$ đến đường thẳng đó.

::hint
**Cần nhớ:** hình chiếu lên đường thẳng sinh bởi $a$ là $\frac{\langle b,a\rangle}{\langle a,a\rangle}a$.

**Các bước:**
1. Tính $\langle b,a\rangle$ và $\langle a,a\rangle$.
2. Khoảng cách là $\|b-p\|$.

::solution
Ta có $\langle b,a\rangle=9$, $\langle a,a\rangle=3$, nên $p=3(1;1;1)=(3;3;3)$. Khi đó $b-p=(-1;0;1)$, trực giao với $a$, và khoảng cách là $\|b-p\|=\sqrt2$.

**Đáp số.** $p=(3;3;3)$; khoảng cách $\sqrt2$.
:::

:::exercise
Với tích vô hướng $\langle p,q\rangle=\int_{-1}^1p(x)q(x)\,dx$ trên $P_2$, áp dụng Gram–Schmidt cho hệ $1$, $x$, $x^2$ (chưa cần chuẩn hoá).

::hint
**Cần nhớ:** tích phân của hàm lẻ trên $[-1;1]$ bằng $0$.

**Các bước:**
1. Kiểm tra $\langle1,x\rangle=0$.
2. Tính $\langle x^2,1\rangle$, $\langle1,1\rangle$, $\langle x^2,x\rangle$.

::solution
Ta có $v_1=1$. Vì $\langle x,1\rangle=\int_{-1}^1x\,dx=0$ nên $v_2=x$.

Tiếp theo, $\langle x^2,1\rangle=\frac23$, $\langle1,1\rangle=2$, $\langle x^2,x\rangle=0$. Do đó
$$v_3=x^2-\frac{2/3}{2}\cdot1-0\cdot x=x^2-\frac13.$$

Ba đa thức $1$, $x$, $x^2-\frac13$ đôi một trực giao. Chúng là các đa thức Legendre đầu tiên (sai khác hằng số), được dùng nhiều trong vật lí và trong tính gần đúng tích phân.

**Đáp số.** $1$, $x$, $x^2-\frac13$.
:::

:::exercise
Tìm các vectơ đơn vị trực giao với cả $u=(1;2;2)$ và $v=(2;1;-2)$.

::hint
**Kiến thức:** trong $\mathbb R^3$, tích có hướng $u\times v$ trực giao với cả $u$ và $v$.

**Các bước:**
1. Tính $u\times v$.
2. Chia cho độ dài, nhớ lấy cả hai hướng.

::solution
$$u\times v=\left(2\cdot(-2)-2\cdot1;\ 2\cdot2-1\cdot(-2);\ 1\cdot1-2\cdot2\right)=(-6;6;-3)=-3(2;-2;1).$$
Vectơ $(2;-2;1)$ có độ dài $3$. Không gian các vectơ trực giao với $u$, $v$ có số chiều $1$, nên có đúng hai vectơ đơn vị.

**Đáp số.** $\pm\dfrac13(2;-2;1)$.
:::

:::exercise
Chứng minh công thức $\langle u,v\rangle=2u_1v_1+u_1v_2+u_2v_1+u_2v_2$ xác định một tích vô hướng trên $\mathbb R^2$.

::hint
**Kiến thức:** ba tiên đề của tích vô hướng; tách bình phương để chứng minh tính xác định dương.

**Các bước:**
1. Kiểm tra đối xứng và tuyến tính theo $u$.
2. Viết $\langle u,u\rangle$ thành tổng các bình phương.

::solution
Đổi vai trò $u$ và $v$ không làm thay đổi biểu thức, nên có tính đối xứng. Biểu thức là bậc nhất theo $u_1$, $u_2$, nên tuyến tính theo $u$. Cuối cùng,
$$\langle u,u\rangle=2u_1^2+2u_1u_2+u_2^2=u_1^2+(u_1+u_2)^2\geq0,$$
và bằng $0$ khi và chỉ khi $u_1=0$ và $u_1+u_2=0$, tức $u=0$.

**Đáp số.** Đã chứng minh.
:::

:::exercise Vận dụng
Treo lần lượt các vật nặng $1$, $2$, $3$ N vào một lò xo, bạn đo được độ dãn $2{,}1$; $3{,}9$; $6{,}0$ cm. Theo định luật Hooke, độ dãn tỉ lệ với lực: $y=kx$. Tìm $k$ theo phương pháp bình phương tối thiểu (làm tròn đến hàng phần trăm).

::hint
**Cần nhớ:** với một ẩn, hệ chuẩn là $(a^Ta)\hat k=a^Tb$, với $a$ là cột lực, $b$ là cột độ dãn.

**Các bước:**
1. Tính $a^Ta=1+4+9$.
2. Tính $a^Tb$ rồi chia.

::solution
Với $a=(1;2;3)$ và $b=(2{,}1;3{,}9;6{,}0)$, ta có $a^Ta=14$ và
$$a^Tb=2{,}1+7{,}8+18=27{,}9.$$
Do đó $\hat k=\frac{27{,}9}{14}\approx1{,}99$.

Vậy lò xo dãn khoảng $1{,}99$ cm cho mỗi niutơn. Về hình học, $\hat k\,a$ là hình chiếu của vectơ số đo $b$ lên đường thẳng sinh bởi $a$, nên đó là cách "khớp" số liệu tốt nhất.

**Đáp số.** $k\approx1{,}99$ cm/N.
:::

:::exercise Thử thách
Chứng minh bất đẳng thức Cauchy–Schwarz $|\langle u,v\rangle|\leq\|u\|\,\|v\|$.

::hint
**Cần nhớ:** $\langle u+tv,u+tv\rangle\geq0$ với mọi số thực $t$.

**Các bước:**
1. Xét riêng trường hợp $v=0$.
2. Với $v\neq0$, khai triển thành tam thức bậc hai theo $t$ và dùng điều kiện $\Delta\leq0$.

::solution
Nếu $v=0$ thì hai vế đều bằng $0$. Giả sử $v\neq0$. Với mọi $t$,
$$0\leq\langle u+tv,u+tv\rangle=\|v\|^2t^2+2\langle u,v\rangle t+\|u\|^2.$$
Tam thức bậc hai theo $t$ có hệ số $\|v\|^2>0$ và không âm với mọi $t$, nên biệt thức thu gọn không dương:
$$\langle u,v\rangle^2-\|u\|^2\|v\|^2\leq0.$$
Lấy căn hai vế được $|\langle u,v\rangle|\leq\|u\|\,\|v\|$.

Dấu bằng xảy ra khi tam thức có nghiệm $t_0$, tức $u+t_0v=0$, nghĩa là $u$ và $v$ tỉ lệ. Chứng minh này chỉ dùng các tính chất của tích vô hướng, nên đúng cho cả vectơ lẫn hàm số.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Tích vô hướng thông thường của $(1;2;3)$ và $(2;0;-1)$ bằng
A. $5$.
B. $-1$.
C. $1$.
D. $0$.
::key B
$2+0-3=-1$.

::mc TH
Độ dài của vectơ $(2;-1;2)$ là
A. $5$.
B. $\sqrt5$.
C. $9$.
D. $3$.
::key D
$\sqrt{4+1+4}=3$.

::mc TH
Vectơ nào sau đây trực giao với $(1;1;1)$?
A. $(1;-2;1)$.
B. $(1;1;0)$.
C. $(2;1;1)$.
D. $(1;0;0)$.
::key A
$1-2+1=0$.

::mc VD
Cho $Q$ là ma trận trực giao cấp $3$ và $\|x\|=5$. Khi đó $\|Qx\|$ bằng
A. $25$.
B. $15$.
C. $5$.
D. $\sqrt5$.
::key C
Ma trận trực giao giữ nguyên độ dài.

::tf NB TH TH VD
Cho $e_1=\frac1{\sqrt2}(1;1)$, $e_2=\frac1{\sqrt2}(1;-1)$. Xét tính đúng sai của các mệnh đề:
a) $e_1$ trực giao với $e_2$.
b) $\|e_1+e_2\|=2$.
c) Toạ độ của $(3;1)$ theo cơ sở $\{e_1,e_2\}$ là $(2\sqrt2;\sqrt2)$.
d) Ma trận có các cột $e_1$, $e_2$ có ma trận nghịch đảo là chính nó.
::key Đ S Đ Đ
a) Đúng. b) Sai: $\|e_1+e_2\|=\sqrt2$ theo định lí Pythagore. c) Đúng: $\frac{3+1}{\sqrt2}=2\sqrt2$, $\frac{3-1}{\sqrt2}=\sqrt2$. d) Đúng: ma trận trực giao và đối xứng.

::sa TH
Với tích vô hướng $\langle p,q\rangle=\int_0^1p(x)q(x)\,dx$, tính $\langle x,x^2\rangle$.
::key 0,25
$\int_0^1x^3\,dx=\frac14$.

::sa VD
Chiều cao một cây non ở các tuần $1$, $2$, $3$ là $4$, $6$, $7$ cm. Tìm hệ số góc của đường thẳng bình phương tối thiểu $y=c+mx$, tức tốc độ lớn trung bình, tính bằng cm mỗi tuần.
::key 1,5
Hệ chuẩn cho $m=\frac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}=\frac32$.
:::
