---
title: Ma trận nghịch đảo và hạng của ma trận
description: Ma trận nghịch đảo, điều kiện khả nghịch, tìm nghịch đảo bằng phần bù đại số và bằng Gauss–Jordan, phương trình ma trận, hạng của ma trận và hạng theo tham số.
minutes: 55
---

:::goals
- Hiểu ma trận nghịch đảo, điều kiện khả nghịch và các tính chất của nó.
- Tìm ma trận nghịch đảo bằng ma trận phụ hợp và bằng phương pháp Gauss–Jordan.
- Giải phương trình ma trận dạng $AX=B$ và $XA=B$.
- Tính hạng của ma trận, kể cả ma trận chứa tham số, và hiểu ý nghĩa của hạng.
:::

Với số thực, chia cho $a$ là nhân với $a^{-1}=\dfrac1a$, và chỉ chia được khi $a\neq0$. Ma trận cũng có một phép "chia" như thế: nhân với **ma trận nghịch đảo**. Nhưng không phải ma trận khác $0$ nào cũng có nghịch đảo. Điều kiện để có, như bạn sẽ thấy, nằm ở định thức.

Bài này còn đưa vào một con số quan trọng không kém định thức là **hạng**. Nếu định thức chỉ cho biết ma trận vuông có "suy biến" hay không, thì hạng cho biết chính xác ma trận chứa bao nhiêu thông tin độc lập, với mọi ma trận, vuông hay chữ nhật. Hai khái niệm này đi cùng nhau: một ma trận vuông cấp $n$ khả nghịch khi và chỉ khi hạng của nó bằng $n$.

:::note Bài này trong đề cương
Ứng với các mục ma trận nghịch đảo và hạng của ma trận trong chương 2 của học phần Đại số; ở MIT thuộc 18.06.
:::

## Ma trận nghịch đảo

:::definition Ma trận nghịch đảo
Ma trận vuông $A$ cấp $n$ gọi là **khả nghịch** nếu tồn tại ma trận $B$ cấp $n$ sao cho $AB=BA=I_n$. Khi đó $B$ là duy nhất, gọi là **ma trận nghịch đảo** của $A$, kí hiệu $A^{-1}$.
:::

:::theorem Điều kiện khả nghịch và công thức
$A$ khả nghịch khi và chỉ khi $\det A\neq0$, và khi đó
$$A^{-1}=\frac{1}{\det A}\,C^T,$$
trong đó $C=(A_{ij})$ là ma trận các phần bù đại số; $C^T$ gọi là **ma trận phụ hợp** của $A$. Riêng với cấp hai:
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$
:::

Điều kiện cần dễ thấy: nếu $AA^{-1}=I$ thì $\det A\cdot\det A^{-1}=1$, nên $\det A\neq0$ và $\det A^{-1}=\dfrac{1}{\det A}$. Các tính chất khác: $(AB)^{-1}=B^{-1}A^{-1}$ (thứ tự đảo, giống cởi giày rồi mới cởi tất), $\left(A^T\right)^{-1}=\left(A^{-1}\right)^T$ và $\left(A^{-1}\right)^{-1}=A$.

:::example Nghịch đảo cấp hai và phương trình ma trận
Cho $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$ và $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$. Tìm $A^{-1}$ rồi giải phương trình $AX=B$.

**Lời giải.** Ta có $\det A=6-5=1$, nên
$$A^{-1}=\frac11\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}.$$
Kiểm tra: $AA^{-1}=\begin{pmatrix}6-5&-2+2\\15-15&-5+6\end{pmatrix}=I$.

Nhân bên trái hai vế của $AX=B$ với $A^{-1}$:
$$X=A^{-1}B=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}.$$

Vậy $X=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$. Lưu ý: với $XA=B$ thì phải nhân bên **phải**, $X=BA^{-1}$, và kết quả thường khác.
:::

## Phương pháp Gauss–Jordan

Với ma trận cấp ba trở lên, tính chín hay mười sáu phần bù đại số rất dễ nhầm. Cách gọn hơn là **Gauss–Jordan**: viết ma trận $\left(A\mid I\right)$ rồi dùng phép biến đổi sơ cấp trên hàng để biến nửa trái thành $I$. Khi ấy nửa phải chính là $A^{-1}$. Nếu giữa chừng nửa trái xuất hiện một hàng toàn số $0$, thì $A$ không khả nghịch.

:::example Nghịch đảo cấp ba bằng Gauss–Jordan
Tìm nghịch đảo của $A=\begin{pmatrix}1&2&0\\0&1&1\\1&0&1\end{pmatrix}$.

**Lời giải.** Bắt đầu từ $\left(A\mid I\right)$ và lấy $h_3-h_1$:
$$\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\1&0&1&0&0&1\end{array}\right)\to\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\0&-2&1&-1&0&1\end{array}\right).$$
Lấy $h_3+2h_2$, rồi chia hàng ba cho $3$:
$$\to\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\0&0&1&-\frac13&\frac23&\frac13\end{array}\right).$$
Khử ngược lên: $h_2-h_3$, rồi $h_1-2h_2$:
$$\to\left(\begin{array}{ccc|ccc}1&0&0&\frac13&-\frac23&\frac23\\0&1&0&\frac13&\frac13&-\frac13\\0&0&1&-\frac13&\frac23&\frac13\end{array}\right).$$

Vậy $A^{-1}=\dfrac13\begin{pmatrix}1&-2&2\\1&1&-1\\-1&2&1\end{pmatrix}$. Thừa số $\dfrac13$ ứng với $\det A=3$, đúng như công thức ma trận phụ hợp dự báo.
:::

## Hạng của ma trận

:::definition Hạng
**Hạng** của ma trận $A$, kí hiệu $r(A)$, là cấp cao nhất của các định thức con khác $0$ của $A$. Một cách tính tương đương: $r(A)$ bằng số hàng khác $0$ trong một dạng bậc thang bất kì của $A$.
:::

Các phép biến đổi sơ cấp không làm đổi hạng, nên cách tính thực tế là khử Gauss rồi đếm. Hạng không vượt quá số hàng và số cột; $r(A)=r\left(A^T\right)$; và với $A$ vuông cấp $n$, $r(A)=n$ khi và chỉ khi $\det A\neq0$. Ý nghĩa của hạng sẽ rõ hơn ở bài sau: nó là số hàng (hay số cột) độc lập tuyến tính tối đa.

:::example Hạng của ma trận chứa tham số
Tìm hạng của $A=\begin{pmatrix}1&1&1&2\\1&2&3&m\\2&3&4&5\end{pmatrix}$ theo $m$.

**Lời giải.** Lấy $h_2-h_1$ và $h_3-2h_1$, rồi $h_3-h_2$:
$$A\to\begin{pmatrix}1&1&1&2\\0&1&2&m-2\\0&1&2&1\end{pmatrix}\to\begin{pmatrix}1&1&1&2\\0&1&2&m-2\\0&0&0&3-m\end{pmatrix}.$$

Nếu $m\neq3$, có ba hàng khác $0$, nên $r(A)=3$. Nếu $m=3$, hàng cuối bằng $0$, nên $r(A)=2$.

Vậy $r(A)=3$ khi $m\neq3$ và $r(A)=2$ khi $m=3$. Khi $m=3$, hàng ba bằng tổng hai hàng đầu, nên nó không mang thông tin mới.
:::

## Một ứng dụng: mã hoá bằng ma trận

:::example Mã Hill đơn giản
Đánh số các chữ cái $A=1$, $B=2$, ..., $Z=26$ (bảng chữ cái tiếng Anh) và dấu cách bằng $0$. Một người mã hoá từng cặp chữ $(p_1;p_2)$ thành $(c_1;c_2)$ bằng phép nhân với $K=\begin{pmatrix}2&1\\1&1\end{pmatrix}$. Mã hoá từ "HI", rồi chỉ ra cách người nhận giải mã.

**Lời giải.** Ta có $H=8$, $I=9$. Mã hoá:
$$K\begin{pmatrix}8\\9\end{pmatrix}=\begin{pmatrix}2\cdot8+9\\8+9\end{pmatrix}=\begin{pmatrix}25\\17\end{pmatrix}.$$
Bản mã là $(25; 17)$.

Người nhận biết $K$, và $\det K=2-1=1\neq0$, nên $K$ khả nghịch với $K^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$. Giải mã:
$$K^{-1}\begin{pmatrix}25\\17\end{pmatrix}=\begin{pmatrix}25-17\\-25+34\end{pmatrix}=\begin{pmatrix}8\\9\end{pmatrix},$$
được lại "HI".

Vậy bản mã là $(25; 17)$, giải mã bằng $K^{-1}$. Ma trận mã hoá bắt buộc phải khả nghịch; nếu $\det K=0$, hai thông điệp khác nhau có thể cho cùng bản mã và không ai giải ngược được. Mật mã thật làm việc này theo đồng dư, khó phá hơn nhiều.
:::

:::warning Những chỗ hay nhầm
- **Quên chuyển vị** ma trận các phần bù đại số khi lập ma trận phụ hợp.
- **Viết $(AB)^{-1}=A^{-1}B^{-1}$.** Thứ tự phải đảo: $B^{-1}A^{-1}$.
- **Giải $XA=B$ thành $X=A^{-1}B$.** Đúng ra là $X=BA^{-1}$, vì phép nhân không giao hoán.
- **Dùng phép biến đổi cột trong Gauss–Jordan** lẫn với biến đổi hàng. Chỉ dùng biến đổi hàng trên $\left(A\mid I\right)$.
:::

## Các dạng bài thường gặp trong đề thi

Ma trận nghịch đảo và hạng thường đi chung một câu với định thức và hệ phương trình. Điều cần nhớ nhất là sợi dây nối chúng: với ma trận vuông $A$ cấp $n$, các điều sau tương đương với nhau: $A$ khả nghịch, $\det A\neq0$, $r(A)=n$, và hệ $AX=0$ chỉ có nghiệm $0$.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Nghịch đảo cấp $2$ | ma trận $2\times2$ | đổi chỗ hai phần tử chéo chính, đổi dấu hai phần tử còn lại, chia cho $\det A$ |
| Nghịch đảo cấp $3$ trở lên | ma trận số | Gauss–Jordan trên $(A\mid I)$; hoặc ma trận phụ hợp khi cấp $3$ |
| Có tham số | "tìm $m$ để $A$ khả nghịch" | giải $\det A\neq0$; nếu đề hỏi thêm $A^{-1}$, dùng ma trận phụ hợp để giữ $m$ |
| Phương trình ma trận | $AX=B$, $XA=B$, $AX=X+B$ | chuyển về dạng $MX=N$ rồi nhân $M^{-1}$ **đúng phía** |
| Hạng theo tham số | "tìm hạng theo $m$" | biến đổi về bậc thang, hoặc dùng định thức con lớn nhất khác $0$ |
| Đa thức triệt tiêu $A$ | biết $A^2+pA+qI=0$ với $q\neq0$ | viết $A(A+pI)=-qI$, suy ra $A^{-1}=-\frac1q(A+pI)$ |

:::example Nghịch đảo của ma trận chứa tham số (đề thi)
Cho $A=\begin{pmatrix}1&0&m\\0&1&0\\m&0&1\end{pmatrix}$. Tìm $m$ để $A$ khả nghịch và tìm $A^{-1}$ khi đó.

**Lời giải.** Khai triển theo hàng hai: $\det A=1\cdot\begin{vmatrix}1&m\\m&1\end{vmatrix}=1-m^2$. Vậy $A$ khả nghịch khi và chỉ khi $m\neq\pm1$.

Các phần bù đại số: $A_{11}=1$, $A_{13}=-m$, $A_{22}=1-m^2$, $A_{31}=-m$, $A_{33}=1$, còn lại bằng $0$. Ma trận đối xứng nên phụ hợp cũng đối xứng, và
$$A^{-1}=\frac1{1-m^2}\begin{pmatrix}1&0&-m\\0&1-m^2&0\\-m&0&1\end{pmatrix},\qquad m\neq\pm1.$$
Kiểm tra với $m=0$: $A=I$ và công thức cho $A^{-1}=I$, đúng. Ở dạng có tham số, ma trận phụ hợp thường gọn hơn Gauss–Jordan, vì bạn không phải chia cho biểu thức chứa $m$ giữa chừng.
:::

:::example Phương trình ma trận $AX=X+B$ (đề thi)
Cho $A=\begin{pmatrix}2&1\\3&3\end{pmatrix}$ và $B=\begin{pmatrix}1&2\\1&3\end{pmatrix}$. Tìm ma trận $X$ thoả mãn $AX=X+B$.

**Lời giải.** Chuyển vế: $AX-X=B$, tức $(A-I)X=B$. Chú ý phải viết $X=IX$ rồi mới đặt nhân tử chung; viết $(A-1)X$ là sai vì không có phép trừ ma trận cho một số.

Ta có $A-I=\begin{pmatrix}1&1\\3&2\end{pmatrix}$, $\det(A-I)=-1\neq0$, và $(A-I)^{-1}=\begin{pmatrix}-2&1\\3&-1\end{pmatrix}$. Nhân bên trái:
$$X=(A-I)^{-1}B=\begin{pmatrix}-2&1\\3&-1\end{pmatrix}\begin{pmatrix}1&2\\1&3\end{pmatrix}=\begin{pmatrix}-1&-1\\2&3\end{pmatrix}.$$
Vậy $X=\begin{pmatrix}-1&-1\\2&3\end{pmatrix}$. Bạn có thể thử lại: $AX=\begin{pmatrix}0&1\\3&6\end{pmatrix}$ và $X+B=\begin{pmatrix}0&1\\3&6\end{pmatrix}$, khớp nhau.
:::

## Thuật ngữ

:::terms
- ma trận nghịch đảo | inverse matrix
- khả nghịch | invertible
- ma trận suy biến | singular matrix
- ma trận phụ hợp | adjugate matrix
- phương pháp Gauss–Jordan | Gauss–Jordan method
- phương trình ma trận | matrix equation
- hạng | rank
- định thức con | minor
:::

## Tóm tắt

- $A$ khả nghịch khi và chỉ khi $\det A\neq0$; $A^{-1}=\frac{1}{\det A}C^T$; cấp hai: đổi chỗ đường chéo, đổi dấu đường chéo phụ.
- Gauss–Jordan: $\left(A\mid I\right)\to\left(I\mid A^{-1}\right)$.
- $(AB)^{-1}=B^{-1}A^{-1}$; $AX=B\Rightarrow X=A^{-1}B$; $XA=B\Rightarrow X=BA^{-1}$.
- Hạng là số hàng khác $0$ của dạng bậc thang; ma trận vuông cấp $n$ khả nghịch khi và chỉ khi hạng bằng $n$.

## Luyện tập

Sau khi tìm $A^{-1}$, bạn hãy nhân thử $AA^{-1}$, ít nhất là một hàng với một cột. Phép kiểm tra này chỉ mất một phút.

:::exercise
Dùng ma trận phụ hợp, tìm nghịch đảo của $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.

::hint
**Kiến thức:** $A^{-1}=\dfrac{1}{\det A}C^T$.

**Gợi ý các bước:**
1. Tính $\det A=4$.
2. Tính chín phần bù đại số; vì $A$ đối xứng nên $C$ cũng đối xứng.

::solution
Ta có $\det A=2(4-1)-1(2-1)+1(1-2)=6-1-1=4$. Các phần bù đại số: $A_{11}=A_{22}=A_{33}=4-1=3$; $A_{12}=-(2-1)=-1$, $A_{13}=1-2=-1$, $A_{23}=-(2-1)=-1$, và do đối xứng $A_{21}=A_{31}=A_{32}=-1$. Do đó
$$A^{-1}=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}.$$
Kiểm tra hàng một của $A$ nhân cột một: $\dfrac14(6-1-1)=1$.

**Đáp số.** $A^{-1}=\dfrac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$.
:::

:::exercise
Giải phương trình ma trận $XA=B$ với $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}5&6\\7&8\end{pmatrix}$.

::hint
**Kiến thức:** $X=BA^{-1}$.

**Gợi ý các bước:**
1. $A^{-1}=\dfrac{1}{-2}\begin{pmatrix}4&-2\\-3&1\end{pmatrix}$.
2. Nhân $B$ với $A^{-1}$ theo đúng thứ tự.

::solution
Ta có $\det A=4-6=-2$, nên $A^{-1}=\dfrac{1}{-2}\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\1{,}5&-0{,}5\end{pmatrix}$. Do đó
$$X=BA^{-1}=\begin{pmatrix}5&6\\7&8\end{pmatrix}\begin{pmatrix}-2&1\\1{,}5&-0{,}5\end{pmatrix}=\begin{pmatrix}-10+9&5-3\\-14+12&7-4\end{pmatrix}=\begin{pmatrix}-1&2\\-2&3\end{pmatrix}.$$
Kiểm tra: $XA=\begin{pmatrix}-1+6&-2+8\\-2+9&-4+12\end{pmatrix}=B$.

**Đáp số.** $X=\begin{pmatrix}-1&2\\-2&3\end{pmatrix}$.
:::

:::exercise
Tìm hạng của ma trận $\begin{pmatrix}1&2&-1&3&1\\2&4&1&0&3\\3&6&0&3&4\\1&2&2&-3&3\end{pmatrix}$.

::hint
**Kiến thức:** khử Gauss rồi đếm hàng khác $0$.

**Gợi ý các bước:**
1. Khử cột $1$ bằng hàng $1$.
2. Ba hàng còn lại có dạng giống nhau ở các cột giữa; trừ chúng cho nhau.

::solution
Lấy $h_2-2h_1$, $h_3-3h_1$, $h_4-h_1$:
$$\begin{pmatrix}1&2&-1&3&1\\0&0&3&-6&1\\0&0&3&-6&1\\0&0&3&-6&2\end{pmatrix}\to\begin{pmatrix}1&2&-1&3&1\\0&0&3&-6&1\\0&0&0&0&0\\0&0&0&0&1\end{pmatrix},$$
sau khi lấy $h_3-h_2$ và $h_4-h_2$. Đổi chỗ hai hàng cuối được dạng bậc thang với ba hàng khác $0$.

**Đáp số.** Hạng bằng $3$.
:::

:::exercise
Tìm $m$ để ma trận $A=\begin{pmatrix}1&1&1\\1&2&m\\1&4&m^2\end{pmatrix}$ khả nghịch.

::hint
**Kiến thức:** khả nghịch khi và chỉ khi $\det A\neq0$.

**Gợi ý các bước:**
1. Lấy $h_2-h_1$, $h_3-h_1$ rồi khai triển theo cột $1$.
2. Phân tích định thức thành nhân tử.

::solution
Lấy $h_2-h_1$, $h_3-h_1$ rồi khai triển theo cột $1$:
$$\det A=\begin{vmatrix}1&1&1\\0&1&m-1\\0&3&m^2-1\end{vmatrix}=(m^2-1)-3(m-1)=(m-1)(m+1-3)=(m-1)(m-2).$$
Do đó $A$ khả nghịch khi và chỉ khi $m\neq1$ và $m\neq2$.

**Đáp số.** $m\neq1$ và $m\neq2$.
:::

:::exercise
Cho ma trận vuông $A$ thoả mãn $A^2-3A+2I=0$. Chứng minh $A$ khả nghịch và tìm $A^{-1}$ theo $A$.

::hint
**Kiến thức:** tìm $B$ sao cho $AB=I$.

**Gợi ý các bước:**
1. Viết lại $A(3I-A)=2I$.
2. Chia cho $2$.

::solution
Từ $A^2-3A+2I=0$, ta có $3A-A^2=2I$, tức là $A(3I-A)=2I$. Đặt $B=\dfrac12(3I-A)$, khi đó $AB=I$, và tương tự $BA=I$ vì $A$ giao hoán với $3I-A$.

Vậy $A$ khả nghịch và $A^{-1}=\dfrac12(3I-A)$.

**Đáp số.** $A^{-1}=\dfrac{3I-A}{2}$.
:::

:::exercise
Chứng minh rằng nếu $A$ khả nghịch thì $A^T$ khả nghịch và $\left(A^T\right)^{-1}=\left(A^{-1}\right)^T$.

::hint
**Kiến thức:** $(AB)^T=B^TA^T$.

**Gợi ý các bước:**
1. Chuyển vị hai vế của $AA^{-1}=I$.
2. Làm tương tự với $A^{-1}A=I$.

::solution
Chuyển vị hai vế của $AA^{-1}=I$: $\left(A^{-1}\right)^TA^T=I^T=I$. Chuyển vị hai vế của $A^{-1}A=I$: $A^T\left(A^{-1}\right)^T=I$.

Vậy $\left(A^{-1}\right)^T$ là nghịch đảo của $A^T$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Tìm hạng của $A=\begin{pmatrix}1&m&1\\m&1&1\\1&1&m\end{pmatrix}$ theo $m$.

::hint
**Kiến thức:** ma trận vuông cấp $3$ có hạng $3$ khi và chỉ khi định thức khác $0$; khi định thức bằng $0$, xét riêng từng giá trị.

**Các bước:**
1. Tính $\det A$ và phân tích thành nhân tử.
2. Với mỗi giá trị làm $\det A=0$, tìm một định thức con cấp $2$ khác $0$ (nếu có).

::solution
Ta có $\det A=-(m-1)^2(m+2)$. Nếu $m\neq1$ và $m\neq-2$ thì $r(A)=3$.

Với $m=1$, cả ba hàng bằng $(1;1;1)$, nên $r(A)=1$.

Với $m=-2$, $\det A=0$ nhưng định thức con $\begin{vmatrix}1&-2\\-2&1\end{vmatrix}=-3\neq0$, nên $r(A)=2$.

**Đáp số.** $r(A)=3$ khi $m\notin\{1;-2\}$; $r(A)=1$ khi $m=1$; $r(A)=2$ khi $m=-2$.
:::

:::exercise
Dùng phương pháp Gauss–Jordan, tìm nghịch đảo của $A=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$.

::hint
**Kiến thức:** biến đổi $(A\mid I)$ về $(I\mid A^{-1})$ chỉ bằng phép biến đổi trên hàng.

**Các bước:**
1. Lấy $h_2-h_3$ để làm sạch cột ba ở hàng hai.
2. Lấy $h_1-h_2-h_3$ (dùng hàng hai mới) để làm sạch hàng một.

::solution
Từ $\left(A\mid I\right)$, lấy $h_2\to h_2-h_3$, rồi $h_1\to h_1-h_2-h_3$ (dùng hàng hai và ba mới):
$$\left(\begin{array}{ccc|ccc}1&0&0&1&-1&0\\0&1&0&0&1&-1\\0&0&1&0&0&1\end{array}\right).$$
Thử lại: $A\cdot A^{-1}=I$.

**Đáp số.** $A^{-1}=\begin{pmatrix}1&-1&0\\0&1&-1\\0&0&1\end{pmatrix}$.
:::

:::exercise Vận dụng
Một bạn nhận được bản mã gồm ba cặp số $(41;29)$, $(54;41)$, $(42;28)$, được mã hoá theo cách của ví dụ mã Hill nhưng với ma trận $K=\begin{pmatrix}3&1\\2&1\end{pmatrix}$. Hãy giải mã để tìm thông điệp.

::hint
**Kiến thức:** nhân từng cặp với $K^{-1}$; $A=1$, ..., $Z=26$, dấu cách $=0$.

**Gợi ý các bước:**
1. $\det K=1$, nên $K^{-1}=\begin{pmatrix}1&-1\\-2&3\end{pmatrix}$.
2. Nhân $K^{-1}$ với từng cặp và đổi số thành chữ.

::solution
Ta có $\det K=3-2=1$, nên $K^{-1}=\begin{pmatrix}1&-1\\-2&3\end{pmatrix}$. Giải mã từng cặp:
$$K^{-1}\begin{pmatrix}41\\29\end{pmatrix}=\begin{pmatrix}12\\5\end{pmatrix},\quad K^{-1}\begin{pmatrix}54\\41\end{pmatrix}=\begin{pmatrix}13\\15\end{pmatrix},\quad K^{-1}\begin{pmatrix}42\\28\end{pmatrix}=\begin{pmatrix}14\\0\end{pmatrix}.$$
Đổi số thành chữ: $12=L$, $5=E$, $13=M$, $15=O$, $14=N$, $0$ là dấu cách.

Vậy thông điệp là "LEMON". Bạn có thể kiểm tra bằng cách nhân $K$ với $(12;5)$ để thấy lại $(41;29)$.

**Đáp số.** LEMON.
:::

:::exercise Thử thách
Ma trận vuông $N$ gọi là **luỹ linh** nếu $N^k=0$ với một số nguyên dương $k$ nào đó. Chứng minh khi ấy $I-N$ khả nghịch và $(I-N)^{-1}=I+N+N^2+\dots+N^{k-1}$.

::hint
**Kiến thức:** nhân trực tiếp, giống công thức $1-x^k=(1-x)(1+x+\dots+x^{k-1})$.

**Gợi ý các bước:**
1. Tính $(I-N)\left(I+N+\dots+N^{k-1}\right)$.
2. Các số hạng triệt tiêu nhau, chỉ còn $I-N^k$.

::solution
Đặt $S=I+N+N^2+\dots+N^{k-1}$. Ta có
$$(I-N)S=\left(I+N+\dots+N^{k-1}\right)-\left(N+N^2+\dots+N^k\right)=I-N^k=I.$$
Tương tự $S(I-N)=I$, vì $N$ giao hoán với mọi luỹ thừa của chính nó.

Vậy $I-N$ khả nghịch và $(I-N)^{-1}=S$. Đây là "chuỗi cấp số nhân" $\dfrac{1}{1-x}=1+x+x^2+\dots$ phiên bản ma trận, nhưng dừng lại sau hữu hạn số hạng.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Ma trận vuông $A$ khả nghịch khi và chỉ khi
A. $A\neq0$.
B. $A$ đối xứng.
C. $\det A\neq0$.
D. $\det A=1$.
::key C
Đây là điều kiện khả nghịch. Phương án A sai, chẳng hạn $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ khác $0$ mà không khả nghịch.

::mc TH
Nghịch đảo của $\begin{pmatrix}2&1\\5&3\end{pmatrix}$ là
A. $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.
B. $\begin{pmatrix}3&1\\5&2\end{pmatrix}$.
C. $\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$.
D. $\begin{pmatrix}-3&1\\5&-2\end{pmatrix}$.
::key A
$\det=1$; đổi chỗ đường chéo chính và đổi dấu đường chéo phụ.

::mc TH
Với $A$, $B$ khả nghịch cùng cấp, $(AB)^{-1}$ bằng
A. $A^{-1}B^{-1}$.
B. $AB$.
C. $BA$.
D. $B^{-1}A^{-1}$.
::key D
Thứ tự đảo lại: $(AB)\left(B^{-1}A^{-1}\right)=I$.

::mc VD
Hạng của ma trận $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ là
A. $0$.
B. $1$.
C. $2$.
D. $4$.
::key B
Hàng hai gấp đôi hàng một, nên dạng bậc thang chỉ còn một hàng khác $0$.

::tf NB TH TH VD
Cho $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Xét tính đúng sai của các mệnh đề sau:
a) $r(A)=1$.
b) $A$ khả nghịch.
c) $A^{-1}=\begin{pmatrix}-2&1\\1{,}5&-0{,}5\end{pmatrix}$.
d) $\det\left(A^{-1}\right)=-0{,}5$.
::key S Đ Đ Đ
a) Sai: $\det A=-2\neq0$ nên $r(A)=2$. b) Đúng. c) Đúng. d) Đúng: $\frac{1}{-2}$.

::sa TH
Cho $A$ vuông với $\det A=4$. Tính $\det\left(A^{-1}\right)$.
::key 0,25
$\det\left(A^{-1}\right)=\frac{1}{\det A}=\frac14=0{,}25$.

::sa VD
Theo cách mã hoá trong ví dụ mã Hill với $K=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, cặp chữ "CA" (tức $(3;1)$) được mã hoá thành cặp số nào? Cho biết số thứ nhất.
::key 7
$K\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}7\\4\end{pmatrix}$, số thứ nhất là $7$.
:::
