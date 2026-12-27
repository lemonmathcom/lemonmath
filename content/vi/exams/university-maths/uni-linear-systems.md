---
title: Hệ phương trình tuyến tính
description: Viết hệ dưới dạng ma trận, giải bằng phương pháp Gauss, định lí Kronecker–Capelli về số nghiệm, quy tắc Cramer, biện luận theo tham số và hệ thuần nhất.
minutes: 55
---

:::goals
- Viết một hệ phương trình tuyến tính dưới dạng ma trận và lập ma trận mở rộng.
- Giải hệ bất kì bằng phương pháp khử Gauss, kể cả hệ vô số nghiệm, viết nghiệm theo tham số.
- Dùng định lí Kronecker–Capelli để biết hệ có nghiệm duy nhất, vô số nghiệm hay vô nghiệm.
- Dùng quy tắc Cramer cho hệ vuông, biện luận hệ theo tham số, và xét hệ thuần nhất.
:::

Một hệ phương trình tuyến tính là nhiều phương trình bậc nhất cùng lúc, như bài toán "vừa gà vừa chó" bạn đã giải từ tiểu học. Ở lớp 10, bạn giải hệ ba phương trình ba ẩn bằng cách thế hay cộng đại số. Nhưng trong kĩ thuật, kinh tế hay khoa học dữ liệu, các hệ có thể có hàng nghìn, hàng triệu ẩn, và ta cần một phương pháp có hệ thống, làm được bằng tay với hệ nhỏ và bằng máy với hệ lớn.

Phương pháp ấy là **phép khử Gauss**, mà bạn đã gặp ở bài ma trận. Bài này dùng nó để giải mọi hệ, và trả lời một câu hỏi sâu hơn: khi nào hệ có nghiệm, có bao nhiêu nghiệm. Câu trả lời gọn đến bất ngờ, chỉ cần so sánh hai con số gọi là hạng.

:::note Bài này trong đề cương
Ứng với mục hệ phương trình tuyến tính trong chương 2 của học phần Đại số; ở MIT thuộc 18.06.
:::

## Hệ phương trình dưới dạng ma trận

:::definition Hệ phương trình tuyến tính
Hệ $m$ phương trình, $n$ ẩn
$$\begin{cases}a_{11}x_1+a_{12}x_2+\dots+a_{1n}x_n=b_1\\\quad\vdots\\a_{m1}x_1+a_{m2}x_2+\dots+a_{mn}x_n=b_m\end{cases}$$
viết gọn là $AX=B$, với $A=(a_{ij})$ là **ma trận hệ số**, $X$ là cột ẩn và $B$ là cột vế phải. Ma trận $\overline{A}=\left(A\mid B\right)$, có thêm cột $B$, gọi là **ma trận mở rộng**. Hệ có $B=0$ gọi là **hệ thuần nhất**.
:::

Các phép biến đổi sơ cấp trên hàng của $\overline{A}$ tương ứng với đổi chỗ hai phương trình, nhân một phương trình với số khác $0$, và cộng vào một phương trình một bội của phương trình khác. Những phép này không làm thay đổi tập nghiệm. Vì thế, để giải hệ, ta đưa $\overline{A}$ về dạng bậc thang rồi giải ngược từ phương trình cuối lên.

## Phương pháp Gauss

:::example Hệ có nghiệm duy nhất
Giải hệ $\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$

**Lời giải.** Lập ma trận mở rộng và khử: $h_2-2h_1$, $h_3-h_1$, rồi đổi chỗ hai hàng cuối cho gọn:
$$\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right)\to\left(\begin{array}{ccc|c}1&1&1&6\\0&1&-2&-4\\0&-3&-1&-9\end{array}\right)\xrightarrow{h_3+3h_2}\left(\begin{array}{ccc|c}1&1&1&6\\0&1&-2&-4\\0&0&-7&-21\end{array}\right).$$

Giải ngược: từ hàng cuối, $-7z=-21$, nên $z=3$. Hàng hai cho $y=-4+2z=2$. Hàng đầu cho $x=6-y-z=1$.

Vậy hệ có nghiệm duy nhất $(x;y;z)=(1;2;3)$. Bạn có thể thay vào ba phương trình ban đầu để kiểm tra.
:::

:::example Hệ vô số nghiệm
Giải hệ $\begin{cases}x+2y-z=1\\2x+4y+z=5\\3x+6y=6\end{cases}$

**Lời giải.** Khử bằng $h_2-2h_1$, $h_3-3h_1$, rồi $h_3-h_2$:
$$\left(\begin{array}{ccc|c}1&2&-1&1\\2&4&1&5\\3&6&0&6\end{array}\right)\to\left(\begin{array}{ccc|c}1&2&-1&1\\0&0&3&3\\0&0&3&3\end{array}\right)\to\left(\begin{array}{ccc|c}1&2&-1&1\\0&0&3&3\\0&0&0&0\end{array}\right).$$

Hàng cuối là $0=0$, luôn đúng. Còn lại hai phương trình cho ba ẩn. Các phần tử dẫn đầu nằm ở cột của $x$ và $z$; ẩn còn lại, $y$, là **ẩn tự do**. Đặt $y=t$. Hàng hai cho $z=1$, hàng đầu cho $x=1-2t+z=2-2t$.

Vậy hệ có vô số nghiệm $(x;y;z)=(2-2t;t;1)$ với $t\in\mathbb{R}$. Về hình học, ba mặt phẳng cắt nhau theo một đường thẳng, vì phương trình thứ ba là tổng của hai phương trình đầu.
:::

## Định lí Kronecker–Capelli

Số hàng khác $0$ trong dạng bậc thang của một ma trận gọi là **hạng** của nó, kí hiệu $r(A)$. Bài sau sẽ học kĩ khái niệm này; ở đây ta chỉ cần cách đếm.

:::theorem Định lí Kronecker–Capelli
Hệ $AX=B$ với $n$ ẩn có nghiệm khi và chỉ khi $r(A)=r\left(\overline{A}\right)$. Khi đó:
- nếu $r(A)=n$, hệ có nghiệm duy nhất;
- nếu $r(A)<n$, hệ có vô số nghiệm, phụ thuộc $n-r(A)$ tham số.
:::

Nếu $r(A)<r\left(\overline{A}\right)$ thì dạng bậc thang có một hàng $\left(0\ \dots\ 0\mid c\right)$ với $c\neq0$, tức là phương trình vô lí $0=c$, và hệ vô nghiệm.

## Quy tắc Cramer và hệ thuần nhất

:::theorem Quy tắc Cramer
Nếu $A$ là ma trận vuông cấp $n$ với $D=\det A\neq0$ thì hệ $AX=B$ có nghiệm duy nhất
$$x_i=\frac{D_i}{D},\qquad i=1,\dots,n,$$
trong đó $D_i$ là định thức của ma trận có được khi thay cột $i$ của $A$ bằng cột $B$.
:::

Quy tắc Cramer đẹp về lí thuyết và tiện cho hệ $2\times2$, $3\times3$ hay hệ chứa tham số, nhưng với hệ lớn thì phép khử Gauss nhanh hơn rất nhiều. Với **hệ thuần nhất** $AX=0$, luôn có nghiệm tầm thường $X=0$; hệ có nghiệm không tầm thường khi và chỉ khi $r(A)<n$, và với $A$ vuông, điều này tương đương với $\det A=0$.

:::example Biện luận theo tham số
Biện luận theo $m$ số nghiệm của hệ $\begin{cases}mx+y=1\\x+my=1\end{cases}$

**Lời giải.** Ta có
$$D=\begin{vmatrix}m&1\\1&m\end{vmatrix}=m^2-1,\quad D_x=\begin{vmatrix}1&1\\1&m\end{vmatrix}=m-1,\quad D_y=\begin{vmatrix}m&1\\1&1\end{vmatrix}=m-1.$$

Nếu $m\neq\pm1$ thì $D\neq0$, hệ có nghiệm duy nhất $x=y=\dfrac{m-1}{m^2-1}=\dfrac{1}{m+1}$.

Nếu $m=1$, hai phương trình đều là $x+y=1$, hệ có vô số nghiệm $(t;1-t)$.

Nếu $m=-1$, hệ là $-x+y=1$ và $x-y=1$; cộng lại được $0=2$, vô lí, nên hệ vô nghiệm.

Vậy hệ có nghiệm duy nhất khi $m\neq\pm1$, vô số nghiệm khi $m=1$ và vô nghiệm khi $m=-1$. Chú ý: $D=0$ chưa đủ để phân biệt vô số nghiệm với vô nghiệm; phải xét riêng từng giá trị.
:::

:::example Cân bằng phương trình hoá học
Cân bằng phản ứng cháy của khí propan: $a\,\mathrm{C_3H_8}+b\,\mathrm{O_2}\to c\,\mathrm{CO_2}+d\,\mathrm{H_2O}$, với $a$, $b$, $c$, $d$ là các số nguyên dương nhỏ nhất.

**Lời giải.** Số nguyên tử mỗi nguyên tố ở hai vế phải bằng nhau:
$$\text{C}:\ 3a=c,\qquad\text{H}:\ 8a=2d,\qquad\text{O}:\ 2b=2c+d.$$
Đây là hệ thuần nhất ba phương trình, bốn ẩn, nên chắc chắn có nghiệm không tầm thường. Chọn $a$ làm tham số: $c=3a$, $d=4a$, và $2b=6a+4a=10a$, nên $b=5a$. Lấy $a=1$:
$$\mathrm{C_3H_8}+5\,\mathrm{O_2}\to3\,\mathrm{CO_2}+4\,\mathrm{H_2O}.$$

Vậy $(a;b;c;d)=(1;5;3;4)$. Mọi phản ứng hoá học đều cân bằng được bằng cách giải một hệ thuần nhất như thế, và nghiệm luôn có một tham số tỉ lệ.
:::

:::warning Những chỗ hay nhầm
- **Biến đổi cột của ma trận mở rộng** như biến đổi hàng. Đổi cột làm đổi thứ tự ẩn; còn cộng hai cột thì làm sai hệ.
- **Kết luận vô nghiệm khi $D=0$.** Định thức bằng $0$ có thể ứng với vô số nghiệm; phải khử Gauss để biết.
- **Quên ghi ẩn tự do** khi hệ vô số nghiệm, hoặc chọn ẩn tự do ở cột có phần tử dẫn đầu.
- **Dùng quy tắc Cramer cho hệ không vuông** hoặc khi $D=0$.
:::

## Các dạng bài thường gặp trong đề thi

Hệ phương trình tuyến tính có mặt trong hầu hết các đề Đại số tuyến tính, thường ở dạng "giải và biện luận". Chìa khoá là định lí Kronecker–Capelli: so sánh hạng của ma trận hệ số $A$ với hạng của ma trận mở rộng $\overline{A}$.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Giải hệ cụ thể | hệ số là số | khử Gauss trên $\overline{A}$ đến dạng bậc thang, rồi thế ngược |
| Hệ vô số nghiệm | số hàng khác $0$ ít hơn số ẩn | chọn ẩn tự do, viết nghiệm tổng quát dạng vectơ |
| Biện luận hệ vuông | hệ $n$ phương trình $n$ ẩn có tham số | tính $\det A$; khi $\det A\neq0$ có nghiệm duy nhất, các giá trị làm $\det A=0$ xét riêng |
| Biện luận hệ không vuông | số phương trình khác số ẩn | khử Gauss, so sánh $r(A)$ và $r(\overline{A})$ |
| Hệ thuần nhất | vế phải bằng $0$ | luôn có nghiệm $0$; có nghiệm khác $0$ khi và chỉ khi $r(A)<$ số ẩn |
| Bài toán thực tế | trộn, cân bằng, dòng chảy, đường cong qua các điểm | đặt ẩn, viết mỗi điều kiện thành một phương trình |

:::example Biện luận đủ ba trường hợp (đề thi)
Giải và biện luận theo $m$ hệ $\begin{cases}mx+y+z=1\\x+my+z=1\\x+y+mz=1\end{cases}$

**Lời giải.** Định thức của ma trận hệ số là
$$\det A=\begin{vmatrix}m&1&1\\1&m&1\\1&1&m\end{vmatrix}=(m-1)^2(m+2).$$
*Trường hợp $m\neq1$ và $m\neq-2$.* $\det A\neq0$, hệ có nghiệm duy nhất. Cộng ba phương trình được $(m+2)(x+y+z)=3$; lấy phương trình đầu trừ phương trình hai được $(m-1)(x-y)=0$, nên $x=y$, tương tự $y=z$. Vậy $x=y=z=\dfrac1{m+2}$.

*Trường hợp $m=1$.* Cả ba phương trình đều là $x+y+z=1$, nên $r(A)=r(\overline{A})=1<3$: hệ có vô số nghiệm $(x;y;z)=(1-s-t;\,s;\,t)$ với $s$, $t$ tuỳ ý.

*Trường hợp $m=-2$.* Cộng ba phương trình được $0=3$, vô lí, nên hệ vô nghiệm.

Vậy: hệ có nghiệm duy nhất khi $m\notin\{1;-2\}$, vô số nghiệm khi $m=1$, vô nghiệm khi $m=-2$. Cách nhìn ra mẹo "cộng ba phương trình" là để ý ma trận có tổng mỗi hàng như nhau.
:::

:::example Nghiệm tổng quát viết dưới dạng vectơ (đề thi)
Giải hệ $\begin{cases}x_1+2x_2-x_3+x_4=1\\2x_1+4x_2-x_3+3x_4=4\end{cases}$ và viết nghiệm tổng quát dưới dạng vectơ.

**Lời giải.** Lấy $h_2-2h_1$:
$$\left(\begin{array}{cccc|c}1&2&-1&1&1\\0&0&1&1&2\end{array}\right).$$
Hạng bằng $2$, có $4$ ẩn, nên có $2$ ẩn tự do. Chọn $x_2=s$, $x_4=t$. Từ hàng hai: $x_3=2-t$. Từ hàng một: $x_1=1-2s+x_3-t=3-2s-2t$.

Vậy nghiệm tổng quát là
$$\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}=\begin{pmatrix}3\\0\\2\\0\end{pmatrix}+s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}-2\\0\\-1\\1\end{pmatrix},\qquad s,t\in\mathbb R.$$
Cách viết này cho thấy một cấu trúc quan trọng: nghiệm tổng quát bằng một nghiệm riêng cộng với nghiệm tổng quát của hệ thuần nhất. Hai vectơ đi kèm $s$, $t$ là một cơ sở của không gian nghiệm, điều bạn sẽ học kĩ ở chương 3.
:::

## Thuật ngữ

:::terms
- hệ phương trình tuyến tính | system of linear equations
- ma trận hệ số | coefficient matrix
- ma trận mở rộng | augmented matrix
- phép khử Gauss | Gaussian elimination
- ẩn tự do | free variable
- hạng | rank
- quy tắc Cramer | Cramer's rule
- hệ thuần nhất | homogeneous system
:::

## Tóm tắt

- Hệ $AX=B$; đưa $\left(A\mid B\right)$ về bậc thang rồi giải ngược.
- Có nghiệm khi và chỉ khi $r(A)=r\left(\overline{A}\right)$; duy nhất khi bằng $n$, vô số khi nhỏ hơn $n$ (có $n-r$ ẩn tự do).
- Cramer: $\det A\neq0$ thì $x_i=\frac{D_i}{D}$.
- Hệ thuần nhất có nghiệm không tầm thường khi và chỉ khi $r(A)<n$; với $A$ vuông, khi và chỉ khi $\det A=0$.

## Luyện tập

Sau khi tìm được nghiệm, bạn hãy thay lại vào tất cả các phương trình ban đầu. Đây là bước kiểm tra rẻ nhất mà hiệu quả nhất.

:::exercise
Giải hệ $\begin{cases}2x+y-z=8\\-3x-y+2z=-11\\-2x+y+2z=-3\end{cases}$ bằng phương pháp Gauss.

::hint
**Kiến thức:** khử để có dạng bậc thang; có thể nhân hàng với số khác $0$ trước khi cộng.

**Gợi ý các bước:**
1. Thay hàng hai bằng $2h_2+3h_1$, hàng ba bằng $h_3+h_1$.
2. Khử tiếp ở cột thứ hai rồi giải ngược.

::solution
Thay $h_2$ bằng $2h_2+3h_1$ và $h_3$ bằng $h_3+h_1$:
$$\left(\begin{array}{ccc|c}2&1&-1&8\\-3&-1&2&-11\\-2&1&2&-3\end{array}\right)\to\left(\begin{array}{ccc|c}2&1&-1&8\\0&1&1&2\\0&2&1&5\end{array}\right)\xrightarrow{h_3-2h_2}\left(\begin{array}{ccc|c}2&1&-1&8\\0&1&1&2\\0&0&-1&1\end{array}\right).$$
Giải ngược: $z=-1$; $y=2-z=3$; $2x=8-y+z=4$, nên $x=2$.

**Đáp số.** $(x;y;z)=(2;3;-1)$.
:::

:::exercise
Giải hệ $\begin{cases}x_1+x_2-x_3+x_4=2\\2x_1+3x_2+x_3-x_4=5\\x_1+2x_2+2x_3-2x_4=3\end{cases}$

::hint
**Kiến thức:** hệ vô số nghiệm, số ẩn tự do bằng $n-r$.

**Gợi ý các bước:**
1. $h_2-2h_1$, $h_3-h_1$, rồi $h_3-h_2$.
2. Chọn $x_3$, $x_4$ làm ẩn tự do.

::solution
Khử:
$$\left(\begin{array}{cccc|c}1&1&-1&1&2\\2&3&1&-1&5\\1&2&2&-2&3\end{array}\right)\to\left(\begin{array}{cccc|c}1&1&-1&1&2\\0&1&3&-3&1\\0&1&3&-3&1\end{array}\right)\to\left(\begin{array}{cccc|c}1&1&-1&1&2\\0&1&3&-3&1\\0&0&0&0&0\end{array}\right).$$
Ta có $r(A)=r\left(\overline{A}\right)=2<4$, nên hệ có vô số nghiệm với $4-2=2$ ẩn tự do. Đặt $x_3=s$, $x_4=t$. Hàng hai cho $x_2=1-3s+3t$; hàng đầu cho $x_1=2-x_2+s-t=1+4s-4t$.

**Đáp số.** $(x_1;x_2;x_3;x_4)=(1+4s-4t;\ 1-3s+3t;\ s;\ t)$, $s,t\in\mathbb{R}$.
:::

:::exercise
Tìm $m$ để hệ $\begin{cases}x+y+z=1\\x+2y+3z=2\\x+3y+mz=4\end{cases}$ có nghiệm duy nhất, và tìm $m$ để hệ vô nghiệm.

::hint
**Kiến thức:** khử Gauss rồi xét hàng cuối.

**Gợi ý các bước:**
1. $h_2-h_1$, $h_3-h_1$, rồi $h_3-2h_2$.
2. Hàng cuối có dạng $\left(0\ 0\ m-5\mid1\right)$.

::solution
Khử:
$$\left(\begin{array}{ccc|c}1&1&1&1\\1&2&3&2\\1&3&m&4\end{array}\right)\to\left(\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&2&m-1&3\end{array}\right)\to\left(\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&0&m-5&1\end{array}\right).$$

Nếu $m\neq5$, $r(A)=r\left(\overline{A}\right)=3$, hệ có nghiệm duy nhất. Nếu $m=5$, hàng cuối là $0=1$, vô lí, hệ vô nghiệm.

**Đáp số.** Nghiệm duy nhất khi $m\neq5$; vô nghiệm khi $m=5$.
:::

:::exercise
Dùng quy tắc Cramer, giải hệ $\begin{cases}2x+3y=7\\3x-y=5\end{cases}$

::hint
**Kiến thức:** $x=\dfrac{D_x}{D}$, $y=\dfrac{D_y}{D}$.

**Gợi ý các bước:**
1. Tính $D$.
2. Thay cột tương ứng bằng cột vế phải để tính $D_x$, $D_y$.

::solution
Ta có $D=\begin{vmatrix}2&3\\3&-1\end{vmatrix}=-2-9=-11$, $D_x=\begin{vmatrix}7&3\\5&-1\end{vmatrix}=-7-15=-22$, $D_y=\begin{vmatrix}2&7\\3&5\end{vmatrix}=10-21=-11$. Do đó $x=\dfrac{-22}{-11}=2$ và $y=\dfrac{-11}{-11}=1$.

**Đáp số.** $(x;y)=(2;1)$.
:::

:::exercise
Tìm $m$ để hệ thuần nhất $\begin{cases}x+y+mz=0\\x+my+z=0\\mx+y+z=0\end{cases}$ có nghiệm không tầm thường.

::hint
**Kiến thức:** hệ thuần nhất vuông có nghiệm không tầm thường khi và chỉ khi $\det A=0$.

**Gợi ý các bước:**
1. Tính $\det A$ (cộng mọi cột vào cột $1$).
2. Giải $\det A=0$.

::solution
Cộng cột $2$ và cột $3$ vào cột $1$: mọi phần tử cột $1$ bằng $m+2$. Đặt ra ngoài rồi trừ hàng:
$$\det A=(m+2)\begin{vmatrix}1&1&m\\1&m&1\\1&1&1\end{vmatrix}=(m+2)\begin{vmatrix}1&1&m\\0&m-1&1-m\\0&0&1-m\end{vmatrix}=-(m+2)(m-1)^2.$$
Do đó $\det A=0$ khi $m=1$ hoặc $m=-2$.

**Đáp số.** $m=1$ hoặc $m=-2$.
:::

:::exercise
Tìm parabol $y=ax^2+bx+c$ đi qua ba điểm $(1;2)$, $(2;3)$, $(3;6)$.

::hint
**Kiến thức:** mỗi điểm cho một phương trình bậc nhất theo $a$, $b$, $c$.

**Gợi ý các bước:**
1. Lập hệ $a+b+c=2$, $4a+2b+c=3$, $9a+3b+c=6$.
2. Trừ liên tiếp các phương trình để khử $c$.

::solution
Ta có hệ $a+b+c=2$, $4a+2b+c=3$, $9a+3b+c=6$. Trừ phương trình đầu khỏi phương trình hai, phương trình hai khỏi phương trình ba:
$$3a+b=1,\qquad5a+b=3.$$
Trừ hai phương trình này: $2a=2$, nên $a=1$, $b=-2$, và $c=2-a-b=3$.

**Đáp số.** $y=x^2-2x+3$.
:::

:::exercise
Tìm $a$, $b$ để hệ $\begin{cases}x+2y=3\\2x+ay=b\end{cases}$ có vô số nghiệm.

::hint
**Kiến thức:** hệ vuông có nghiệm duy nhất khi $\det A\neq0$; khi $\det A=0$ phải so sánh hai phương trình.

**Các bước:**
1. Tính $\det A$ và tìm $a$ để nó bằng $0$.
2. Với $a$ đó, tìm $b$ để hai phương trình tương đương.

::solution
$\det A=a-4$. Nếu $a\neq4$, hệ có nghiệm duy nhất. Với $a=4$, phương trình hai là $2x+4y=b$, còn hai lần phương trình một là $2x+4y=6$. Hệ có vô số nghiệm khi $b=6$ (hai phương trình trùng nhau), và vô nghiệm khi $b\neq6$.

**Đáp số.** $a=4$, $b=6$.
:::

:::exercise
Tìm $m$ để hệ $\begin{cases}x+y=2\\x-y=0\\2x+y=m\end{cases}$ có nghiệm.

::hint
**Kiến thức:** hệ có nghiệm khi và chỉ khi $r(A)=r(\overline{A})$; với hệ nhỏ, có thể giải hai phương trình rồi thế vào phương trình còn lại.

**Các bước:**
1. Giải hai phương trình đầu.
2. Thay nghiệm vào phương trình ba.

::solution
Hai phương trình đầu cho $x=y=1$. Hệ có nghiệm khi và chỉ khi nghiệm này thoả phương trình ba: $2+1=m$. Với $m\neq3$, $r(A)=2$ nhưng $r(\overline{A})=3$, nên hệ vô nghiệm.

**Đáp số.** $m=3$.
:::

:::exercise Vận dụng
Một cửa hàng trộn ba loại hạt: hạt điều giá $400$ nghìn đồng/kg, hạnh nhân $300$ nghìn đồng/kg và óc chó $200$ nghìn đồng/kg, để được $10$ kg hỗn hợp có giá trung bình $280$ nghìn đồng/kg. Lượng óc chó gấp đôi lượng hạt điều. Mỗi loại cần bao nhiêu kilôgam?

::hint
**Kiến thức:** lập hệ ba phương trình bậc nhất.

**Gợi ý các bước:**
1. Gọi $x$, $y$, $z$ là khối lượng điều, hạnh nhân, óc chó.
2. Tổng khối lượng, tổng giá tiền và quan hệ $z=2x$.

::solution
Gọi $x$, $y$, $z$ (kg) lần lượt là lượng điều, hạnh nhân, óc chó. Ta có
$$\begin{cases}x+y+z=10\\400x+300y+200z=2800\\z=2x\end{cases}$$
Thay $z=2x$: phương trình đầu cho $y=10-3x$. Thay vào phương trình hai:
$$400x+300(10-3x)+400x=2800\iff-100x=-200\iff x=2.$$
Do đó $z=4$ và $y=4$.

Vậy cần $2$ kg hạt điều, $4$ kg hạnh nhân và $4$ kg óc chó. Kiểm tra: $800+1200+800=2800$ nghìn đồng cho $10$ kg.

**Đáp số.** $2$ kg điều, $4$ kg hạnh nhân, $4$ kg óc chó.
:::

:::exercise Thử thách
Chứng minh rằng một hệ thuần nhất có số ẩn nhiều hơn số phương trình luôn có nghiệm không tầm thường.

::hint
**Kiến thức:** hạng không vượt quá số hàng; định lí Kronecker–Capelli.

**Gợi ý các bước:**
1. Với $m$ phương trình, $n$ ẩn, $m<n$, chứng tỏ $r(A)\leq m$.
2. So sánh $r(A)$ với $n$.

::solution
Hệ thuần nhất luôn có nghiệm $X=0$, nên $r(A)=r\left(\overline{A}\right)$. Dạng bậc thang của $A$ có không quá $m$ hàng, nên $r(A)\leq m<n$.

Theo định lí Kronecker–Capelli, hệ có vô số nghiệm, phụ thuộc $n-r(A)\geq1$ tham số. Do đó có nghiệm khác $0$.

Vậy hệ luôn có nghiệm không tầm thường. Bài cân bằng phản ứng propan ở trên là một ví dụ: ba phương trình, bốn ẩn.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Hệ $AX=B$ có nghiệm khi và chỉ khi
A. $\det A\neq0$.
B. $r(A)=r\left(\overline{A}\right)$.
C. $r(A)=n$.
D. $B=0$.
::key B
Định lí Kronecker–Capelli. Phương án A chỉ đúng cho hệ vuông và là điều kiện có nghiệm duy nhất.

::mc TH
Nghiệm $x$ của hệ $\begin{cases}2x+y=5\\x-y=1\end{cases}$ là
A. $2$.
B. $1$.
C. $3$.
D. $\dfrac53$.
::key A
Cộng hai phương trình: $3x=6$, nên $x=2$.

::mc TH
Hệ thuần nhất $AX=0$ với $A$ vuông và $\det A\neq0$
A. vô nghiệm.
B. có vô số nghiệm.
C. có nghiệm khác $0$.
D. chỉ có nghiệm tầm thường.
::key D
Theo quy tắc Cramer, nghiệm duy nhất, và đó là $X=0$.

::mc VD
Một hệ ba ẩn có $r(A)=r\left(\overline{A}\right)=2$. Khi đó hệ
A. có nghiệm duy nhất.
B. vô nghiệm.
C. có vô số nghiệm, phụ thuộc một tham số.
D. có vô số nghiệm, phụ thuộc hai tham số.
::key C
Số tham số là $n-r=3-2=1$.

::tf NB TH TH VD
Xét hệ $\begin{cases}x+y=2\\2x+2y=m\end{cases}$. Xét tính đúng sai của các mệnh đề sau:
a) Với $m=4$, hệ có vô số nghiệm.
b) Với $m\neq4$, hệ vô nghiệm.
c) Định thức của ma trận hệ số bằng $0$.
d) Với $m=0$, hệ có nghiệm duy nhất.
::key Đ Đ Đ S
a), b), c) Đúng. d) Sai: với $m=0$ hệ vô nghiệm; hệ không bao giờ có nghiệm duy nhất vì định thức bằng $0$.

::sa TH
Giải hệ $\begin{cases}x+y+z=6\\y+z=5\\z=3\end{cases}$ rồi tính tích $xyz$.
::key 6
Giải ngược: $z=3$, $y=2$, $x=1$, nên $xyz=6$.

::sa VD
Bài toán cổ: "Vừa gà vừa chó, bó lại cho tròn, ba mươi sáu con, một trăm chân chẵn." Hỏi có bao nhiêu con chó?
::key 14
$x+y=36$ và $2x+4y=100$ cho $y=14$ chó và $x=22$ gà.
:::
