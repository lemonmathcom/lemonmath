---
title: Ma trận và các phép toán
description: Ma trận, phép cộng, phép nhân và vì sao nhân ma trận không giao hoán, chuyển vị và các ma trận đặc biệt, luỹ thừa ma trận, biến đổi sơ cấp và dạng bậc thang.
minutes: 50
---

:::goals
- Thực hiện thành thạo phép cộng, nhân với số, nhân hai ma trận và chuyển vị.
- Hiểu vì sao $AB$ thường khác $BA$, và các tính chất của phép nhân ma trận.
- Tính luỹ thừa của ma trận bằng quy nạp, nhận ra các ma trận đặc biệt.
- Dùng phép biến đổi sơ cấp trên hàng để đưa ma trận về dạng bậc thang.
:::

Một bảng tính Excel, một bức ảnh kĩ thuật số, bảng điểm của cả lớp, hay bảng xác suất trời nắng mưa ngày mai: tất cả đều là những bảng số xếp theo hàng và cột. Toán học gọi chúng là **ma trận**, và Đại số tuyến tính là môn học cách làm việc với những bảng số ấy như với những con số thông thường: cộng, nhân, và cả "chia" nữa.

Điều bất ngờ đầu tiên của môn học này là phép nhân ma trận không giống phép nhân số. Nó được định nghĩa theo một quy tắc "hàng nhân cột" trông lạ lùng, và kết quả phụ thuộc thứ tự: $AB$ thường khác $BA$. Bài này giải thích quy tắc ấy từ đâu ra, và vì sao chính nó làm cho ma trận hữu ích đến vậy, từ đồ hoạ máy tính đến dự báo thời tiết.

:::note Bài này trong đề cương
Ứng với mục ma trận trong chương 2 của học phần Đại số; ở MIT là phần đầu của 18.06.
:::

## Ma trận và các phép toán cơ bản

:::definition Ma trận
Một **ma trận cỡ $m\times n$** là một bảng số gồm $m$ hàng và $n$ cột, kí hiệu $A=(a_{ij})_{m\times n}$, trong đó $a_{ij}$ là phần tử ở hàng $i$, cột $j$. Ma trận có $m=n$ gọi là **ma trận vuông cấp $n$**.
:::

Hai ma trận cùng cỡ được cộng bằng cách cộng các phần tử cùng vị trí; nhân một số $k$ với ma trận là nhân $k$ với từng phần tử. **Ma trận chuyển vị** $A^T$ có được bằng cách đổi hàng thành cột: phần tử hàng $i$, cột $j$ của $A^T$ là $a_{ji}$.

:::definition Phép nhân ma trận
Cho $A$ cỡ $m\times n$ và $B$ cỡ $n\times p$. Tích $C=AB$ là ma trận cỡ $m\times p$ với
$$c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}=\sum_{k=1}^na_{ik}b_{kj}.$$
Nói gọn: phần tử $c_{ij}$ là tích vô hướng của **hàng $i$** của $A$ với **cột $j$** của $B$. Tích chỉ xác định khi số cột của $A$ bằng số hàng của $B$.
:::

Quy tắc "hàng nhân cột" không phải ngẫu nhiên. Nó được chọn để phép nhân ma trận ứng với việc **thực hiện liên tiếp** hai phép biến đổi tuyến tính, điều bạn sẽ thấy rõ ở bài ánh xạ tuyến tính. Thực hiện hai việc theo thứ tự khác nhau thường cho kết quả khác nhau, như mặc áo rồi khoác áo khoác khác hẳn khoác áo khoác rồi mặc áo.

:::example Nhân ma trận không giao hoán
Cho $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ và $B=\begin{pmatrix}1&0\\3&1\end{pmatrix}$. Tính $AB$ và $BA$.

**Lời giải.** Phần tử hàng $1$, cột $1$ của $AB$ là hàng $1$ của $A$ nhân cột $1$ của $B$: $1\cdot1+2\cdot3=7$. Làm tương tự cho các phần tử khác:
$$AB=\begin{pmatrix}1\cdot1+2\cdot3&1\cdot0+2\cdot1\\0\cdot1+1\cdot3&0\cdot0+1\cdot1\end{pmatrix}=\begin{pmatrix}7&2\\3&1\end{pmatrix},$$
$$BA=\begin{pmatrix}1\cdot1+0\cdot0&1\cdot2+0\cdot1\\3\cdot1+1\cdot0&3\cdot2+1\cdot1\end{pmatrix}=\begin{pmatrix}1&2\\3&7\end{pmatrix}.$$

Vậy $AB\neq BA$. Hai ma trận "đơn giản" như thế đã đủ cho thấy phép nhân ma trận không có tính giao hoán.
:::

## Tính chất của phép nhân và các ma trận đặc biệt

Phép nhân ma trận có tính kết hợp $(AB)C=A(BC)$, tính phân phối $A(B+C)=AB+AC$, và $(AB)^T=B^TA^T$ (thứ tự đảo lại). Nhưng nó **không** có tính giao hoán, và cũng không có luật giản ước: $AB=0$ không kéo theo $A=0$ hay $B=0$. Chẳng hạn $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.

Một số ma trận vuông có tên riêng:
- **Ma trận đơn vị** $I_n$: các phần tử trên đường chéo chính bằng $1$, còn lại bằng $0$; $AI=IA=A$.
- **Ma trận chéo**: mọi phần tử ngoài đường chéo chính bằng $0$.
- **Ma trận tam giác trên** (dưới): mọi phần tử dưới (trên) đường chéo chính bằng $0$.
- **Ma trận đối xứng**: $A^T=A$, tức là $a_{ij}=a_{ji}$.

Tổng các phần tử trên đường chéo chính gọi là **vết** của ma trận, kí hiệu $\operatorname{tr}A$. Một tính chất đáng nhớ: $\operatorname{tr}(AB)=\operatorname{tr}(BA)$, dù $AB$ và $BA$ có thể khác nhau.

:::example Luỹ thừa của một ma trận
Cho $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Tìm $A^n$ với $n$ nguyên dương.

**Lời giải.** Tính thử: $A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $A^3=A^2A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$. Ta dự đoán $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ và chứng minh bằng quy nạp.

Với $n=1$, công thức đúng. Giả sử nó đúng với $n=k$. Khi đó
$$A^{k+1}=A^kA=\begin{pmatrix}1&k\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&k+1\\0&1\end{pmatrix},$$
nên công thức đúng với $n=k+1$.

Vậy $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ với mọi $n\geq1$. Về hình học, $A$ là phép "trượt" ngang mặt phẳng, và làm $n$ lần liên tiếp thì trượt $n$ lần.
:::

## Phép biến đổi sơ cấp và ma trận bậc thang

:::definition Phép biến đổi sơ cấp và dạng bậc thang
Ba **phép biến đổi sơ cấp trên hàng** là: đổi chỗ hai hàng; nhân một hàng với một số khác $0$; cộng vào một hàng một bội của hàng khác.

Một ma trận có **dạng bậc thang** nếu các hàng toàn số $0$ (nếu có) nằm dưới cùng, và phần tử khác $0$ đầu tiên của mỗi hàng (gọi là **phần tử dẫn đầu**) nằm bên phải phần tử dẫn đầu của hàng trên.
:::

Mọi ma trận đều đưa được về dạng bậc thang bằng các phép biến đổi sơ cấp, theo một quy trình gọi là **phép khử Gauss**: dùng hàng đầu khử các phần tử dưới phần tử dẫn đầu của nó, rồi lặp lại với phần ma trận còn lại. Đây là thuật toán quan trọng nhất của Đại số tuyến tính; các bài sau dùng nó để tính định thức, giải hệ phương trình, tìm hạng và ma trận nghịch đảo.

:::example Đưa về dạng bậc thang
Đưa ma trận $A=\begin{pmatrix}1&2&1\\2&4&3\\3&6&5\end{pmatrix}$ về dạng bậc thang và đếm số hàng khác $0$.

**Lời giải.** Lấy hàng $2$ trừ hai lần hàng $1$, hàng $3$ trừ ba lần hàng $1$ (viết gọn $h_2-2h_1$, $h_3-3h_1$):
$$A\to\begin{pmatrix}1&2&1\\0&0&1\\0&0&2\end{pmatrix}\xrightarrow{h_3-2h_2}\begin{pmatrix}1&2&1\\0&0&1\\0&0&0\end{pmatrix}.$$

Ma trận cuối có dạng bậc thang, với phần tử dẫn đầu ở cột $1$ và cột $3$.

Vậy dạng bậc thang có $2$ hàng khác $0$. Con số này gọi là **hạng** của ma trận, và nó cho biết thực chất ma trận "chứa" bao nhiêu thông tin độc lập; ta sẽ học kĩ ở bài hạng.
:::

## Ma trận trong một bài toán dự báo

:::example Dự báo thời tiết bằng ma trận
Ở một thành phố, nếu hôm nay nắng thì ngày mai nắng với xác suất $0{,}8$; nếu hôm nay mưa thì ngày mai nắng với xác suất $0{,}4$. Hôm nay trời nắng. Tính xác suất ngày mai và ngày kia trời nắng.

**Lời giải.** Lập **ma trận chuyển** $P$, hàng là trạng thái hôm nay, cột là trạng thái ngày mai (thứ tự nắng, mưa):
$$P=\begin{pmatrix}0{,}8&0{,}2\\0{,}4&0{,}6\end{pmatrix}.$$
Trạng thái hôm nay là vectơ hàng $s_0=\begin{pmatrix}1&0\end{pmatrix}$. Phân bố xác suất ngày mai là
$$s_1=s_0P=\begin{pmatrix}0{,}8&0{,}2\end{pmatrix}.$$
Phân bố ngày kia là
$$s_2=s_1P=\begin{pmatrix}0{,}8\cdot0{,}8+0{,}2\cdot0{,}4&0{,}8\cdot0{,}2+0{,}2\cdot0{,}6\end{pmatrix}=\begin{pmatrix}0{,}72&0{,}28\end{pmatrix}.$$

Vậy xác suất ngày mai nắng là $0{,}8$, ngày kia nắng là $0{,}72$. Tổng quát, sau $n$ ngày ta có $s_n=s_0P^n$: luỹ thừa ma trận dự báo được tương lai. Mô hình này gọi là xích Markov, dùng rộng rãi trong kinh tế, sinh học và cả thuật toán xếp hạng trang web.
:::

:::warning Những chỗ hay nhầm
- **Nhân ma trận theo từng phần tử** như phép cộng. Phép nhân là "hàng nhân cột".
- **Viết $(AB)^T=A^TB^T$.** Đúng ra thứ tự phải đảo: $(AB)^T=B^TA^T$.
- **Khai triển $(A+B)^2=A^2+2AB+B^2$.** Điều này chỉ đúng khi $AB=BA$; nói chung $(A+B)^2=A^2+AB+BA+B^2$.
- **Nhân hai ma trận không cùng cỡ phù hợp.** Luôn kiểm tra số cột của ma trận trước bằng số hàng của ma trận sau.
:::

## Các dạng bài thường gặp trong đề thi

Câu về ma trận thường là câu "lấy điểm" đầu đề, nhưng cũng dễ sai vì một phép nhân nhầm. Nhận ra đúng dạng giúp bạn chọn cách tính ngắn nhất, nhờ đó ít bước hơn và ít chỗ sai hơn.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tính $A^n$ | "tìm $A^n$", "tính $A^{2026}$" | tính vài luỹ thừa đầu, đoán rồi quy nạp; hoặc tách $A=I+N$ với $N^k=0$ |
| Đa thức ma trận | "tính $f(A)$" với $f$ là đa thức | thay $x$ bằng $A$, hằng số $c$ thành $cI$ |
| Rút gọn luỹ thừa bậc cao | biết $A^2=pA+qI$ | hạ bậc dần: $A^3=pA^2+qA=\dots$ |
| Ma trận giao hoán | "tìm $X$ sao cho $AX=XA$" | đặt các phần tử của $X$ là ẩn, so sánh từng vị trí |
| Bậc thang có tham số | ma trận chứa $m$ | biến đổi hàng, tránh chia cho biểu thức chứa $m$; xét riêng giá trị làm nó bằng $0$ |
| Chứng minh tổng quát | "không tồn tại", "với mọi $A$" | dùng vết $\operatorname{tr}$, chuyển vị, hoặc so sánh kích thước |

:::example Luỹ thừa của ma trận dạng $I+N$ (đề thi)
Cho $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$. Tìm $A^n$ với $n$ nguyên dương.

**Lời giải.** Viết $A=I+N$ với $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. Ta có $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ và $N^3=0$.

Vì $I$ giao hoán với mọi ma trận, ta được dùng công thức nhị thức Newton:
$$A^n=(I+N)^n=I+nN+\frac{n(n-1)}2N^2,$$
các số hạng từ $N^3$ trở đi đều bằng $0$. Do đó
$$A^n=\begin{pmatrix}1&n&\frac{n(n-1)}2\\0&1&n\\0&0&1\end{pmatrix}.$$
Với $n=5$, góc trên bên phải bằng $10$, và bạn có thể nhân trực tiếp để kiểm tra lại. Chú ý: công thức nhị thức chỉ đúng khi hai ma trận giao hoán, và ở đây điều đó đúng vì một trong hai là $I$.
:::

:::example Hạ bậc nhờ một đa thức triệt tiêu ma trận (đề thi)
Cho $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$. Tính $A^2-5A+6I$, rồi dùng kết quả để biểu diễn $A^3$ qua $A$ và $I$.

**Lời giải.** Ta có $A^2=\begin{pmatrix}4&5\\0&9\end{pmatrix}$, nên
$$A^2-5A+6I=\begin{pmatrix}4-10+6&5-5\\0&9-15+6\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}.$$
Vậy $A^2=5A-6I$. Nhân hai vế với $A$:
$$A^3=5A^2-6A=5(5A-6I)-6A=19A-30I=\begin{pmatrix}8&19\\0&27\end{pmatrix}.$$
Kết quả khớp với phép nhân trực tiếp $A^2\cdot A$. Đi xa hơn, ta có thể chứng minh $A^n=\begin{pmatrix}2^n&3^n-2^n\\0&3^n\end{pmatrix}$; các số $2$ và $3$ ở đây chính là nghiệm của $x^2-5x+6$, và bạn sẽ gặp lại chúng dưới tên "giá trị riêng" ở cuối chương 4.
:::

## Thuật ngữ

:::terms
- ma trận | matrix
- ma trận vuông | square matrix
- ma trận chuyển vị | transpose
- ma trận đơn vị | identity matrix
- ma trận đối xứng | symmetric matrix
- vết | trace
- phép biến đổi sơ cấp | elementary row operation
- dạng bậc thang | row echelon form
:::

## Tóm tắt

- $AB$ xác định khi số cột của $A$ bằng số hàng của $B$; $c_{ij}$ = hàng $i$ của $A$ nhân cột $j$ của $B$.
- Kết hợp và phân phối, nhưng không giao hoán; $(AB)^T=B^TA^T$; $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.
- Luỹ thừa ma trận: tính vài lần đầu, dự đoán, chứng minh bằng quy nạp.
- Ba phép biến đổi sơ cấp trên hàng đưa mọi ma trận về dạng bậc thang.

## Luyện tập

Với mỗi phép nhân, bạn hãy viết cỡ của hai ma trận trước để biết tích có xác định không và có cỡ bao nhiêu.

:::exercise
Cho $A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$. Tính $AA^T$ và nhận xét về kết quả.

::hint
**Kiến thức:** chuyển vị và phép nhân ma trận.

**Gợi ý các bước:**
1. $A^T$ có cỡ $3\times2$, nên $AA^T$ có cỡ $2\times2$.
2. Mỗi phần tử là tích vô hướng của hai hàng của $A$.

::solution
Ta có $A^T=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$. Phần tử $(i,j)$ của $AA^T$ là tích vô hướng của hàng $i$ và hàng $j$ của $A$:
$$AA^T=\begin{pmatrix}1+4+9&4+10+18\\4+10+18&16+25+36\end{pmatrix}=\begin{pmatrix}14&32\\32&77\end{pmatrix}.$$

Kết quả là ma trận đối xứng. Điều này luôn đúng, vì $\left(AA^T\right)^T=\left(A^T\right)^TA^T=AA^T$.

**Đáp số.** $AA^T=\begin{pmatrix}14&32\\32&77\end{pmatrix}$, là ma trận đối xứng.
:::

:::exercise
Cho $A=\begin{pmatrix}a&1\\0&a\end{pmatrix}$. Chứng minh $A^n=\begin{pmatrix}a^n&na^{n-1}\\0&a^n\end{pmatrix}$ với mọi $n\geq1$.

::hint
**Kiến thức:** quy nạp toán học.

**Gợi ý các bước:**
1. Kiểm tra với $n=1$.
2. Nhân $A^k$ với $A$ và rút gọn.

::solution
Với $n=1$, vế phải bằng $\begin{pmatrix}a&1\\0&a\end{pmatrix}=A$. Giả sử công thức đúng với $n=k$. Khi đó
$$A^{k+1}=\begin{pmatrix}a^k&ka^{k-1}\\0&a^k\end{pmatrix}\begin{pmatrix}a&1\\0&a\end{pmatrix}=\begin{pmatrix}a^{k+1}&a^k+ka^k\\0&a^{k+1}\end{pmatrix}=\begin{pmatrix}a^{k+1}&(k+1)a^k\\0&a^{k+1}\end{pmatrix}.$$
Vậy công thức đúng với $n=k+1$, và theo quy nạp, đúng với mọi $n\geq1$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Cho $A$, $B$ là hai ma trận đối xứng cùng cấp. Chứng minh $AB$ đối xứng khi và chỉ khi $AB=BA$.

::hint
**Kiến thức:** $(AB)^T=B^TA^T$.

**Gợi ý các bước:**
1. Tính $(AB)^T$ khi $A^T=A$, $B^T=B$.
2. So sánh với $AB$.

::solution
Vì $A^T=A$ và $B^T=B$, ta có $(AB)^T=B^TA^T=BA$.

Do đó $AB$ đối xứng, tức là $(AB)^T=AB$, khi và chỉ khi $BA=AB$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Đưa ma trận $\begin{pmatrix}1&-1&2&1\\2&-1&5&4\\1&0&3&3\end{pmatrix}$ về dạng bậc thang và cho biết số hàng khác $0$.

::hint
**Kiến thức:** phép khử Gauss.

**Gợi ý các bước:**
1. $h_2-2h_1$, $h_3-h_1$.
2. Khử tiếp ở cột thứ hai.

::solution
Thực hiện $h_2-2h_1$ và $h_3-h_1$:
$$\begin{pmatrix}1&-1&2&1\\0&1&1&2\\0&1&1&2\end{pmatrix}\xrightarrow{h_3-h_2}\begin{pmatrix}1&-1&2&1\\0&1&1&2\\0&0&0&0\end{pmatrix}.$$

Vậy dạng bậc thang có $2$ hàng khác $0$. Hàng thứ ba ban đầu bằng tổng của hàng thứ hai trừ hàng thứ nhất, nên nó không mang thông tin mới.

**Đáp số.** $2$ hàng khác $0$.
:::

:::exercise
Tìm mọi ma trận $X$ cấp $2$ giao hoán với $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, tức là $AX=XA$.

::hint
**Kiến thức:** đặt $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ và so sánh từng phần tử.

**Gợi ý các bước:**
1. Tính $AX$ và $XA$.
2. Cho các phần tử tương ứng bằng nhau.

::solution
Đặt $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Ta có
$$AX=\begin{pmatrix}a+c&b+d\\c&d\end{pmatrix},\qquad XA=\begin{pmatrix}a&a+b\\c&c+d\end{pmatrix}.$$
So sánh: $a+c=a$ cho $c=0$; $b+d=a+b$ cho $d=a$; hai phần tử còn lại tự thoả mãn.

Vậy $X=\begin{pmatrix}a&b\\0&a\end{pmatrix}$ với $a$, $b$ tuỳ ý.

**Đáp số.** $X=\begin{pmatrix}a&b\\0&a\end{pmatrix}$, $a,b\in\mathbb{R}$.
:::

:::exercise
Cho $A=\begin{pmatrix}2&-1\\1&0\end{pmatrix}$ và $B=\begin{pmatrix}1&3\\-2&1\end{pmatrix}$. Tính $2A-3B$ và $AB$.

::hint
**Kiến thức:** phép cộng, nhân với số và nhân ma trận.

**Gợi ý các bước:**
1. Tính từng phần tử của $2A-3B$.
2. Tính $AB$ theo quy tắc hàng nhân cột.

::solution
Ta có
$$2A-3B=\begin{pmatrix}4&-2\\2&0\end{pmatrix}-\begin{pmatrix}3&9\\-6&3\end{pmatrix}=\begin{pmatrix}1&-11\\8&-3\end{pmatrix},$$
$$AB=\begin{pmatrix}2\cdot1+(-1)(-2)&2\cdot3+(-1)\cdot1\\1\cdot1+0\cdot(-2)&1\cdot3+0\cdot1\end{pmatrix}=\begin{pmatrix}4&5\\1&3\end{pmatrix}.$$

**Đáp số.** $2A-3B=\begin{pmatrix}1&-11\\8&-3\end{pmatrix}$, $AB=\begin{pmatrix}4&5\\1&3\end{pmatrix}$.
:::

:::exercise
Cho $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$. Chứng minh $A^n=2^{n-1}A$ với mọi $n\geq1$, rồi tính $A^{10}$.

::hint
**Kiến thức:** quy nạp theo $n$; nhân một ma trận với một số.

**Các bước:**
1. Tính $A^2$ và so với $A$.
2. Giả sử $A^k=2^{k-1}A$, tính $A^{k+1}=A^kA$.

::solution
Ta có $A^2=\begin{pmatrix}2&2\\2&2\end{pmatrix}=2A$. Công thức đúng với $n=1$. Nếu $A^k=2^{k-1}A$ thì
$$A^{k+1}=A^kA=2^{k-1}A^2=2^{k-1}\cdot2A=2^kA,$$
nên công thức đúng với $n=k+1$. Do đó $A^{10}=2^9A=512A$.

**Đáp số.** $A^{10}=\begin{pmatrix}512&512\\512&512\end{pmatrix}$.
:::

:::exercise
Đưa ma trận $A=\begin{pmatrix}1&2&1\\2&4&m\\3&6&3\end{pmatrix}$ về dạng bậc thang và cho biết số hàng khác $0$ theo $m$.

::hint
**Kiến thức:** phép biến đổi sơ cấp trên hàng; xét riêng giá trị của tham số làm một phần tử bằng $0$.

**Các bước:**
1. Khử cột đầu bằng $h_2-2h_1$ và $h_3-3h_1$.
2. Xét hai trường hợp $m=2$ và $m\neq2$.

::solution
Sau $h_2\to h_2-2h_1$ và $h_3\to h_3-3h_1$:
$$A\to\begin{pmatrix}1&2&1\\0&0&m-2\\0&0&0\end{pmatrix}.$$
Đây đã là dạng bậc thang. Nếu $m\neq2$, hàng hai khác $0$, nên có $2$ hàng khác $0$. Nếu $m=2$, chỉ còn hàng đầu.

**Đáp số.** Có $2$ hàng khác $0$ khi $m\neq2$, và $1$ hàng khi $m=2$.
:::

:::exercise Vận dụng
Một tiệm bánh làm bánh mì và bánh ngọt. Mỗi chiếc bánh mì cần $0{,}2$ kg bột và $0{,}1$ kg đường; mỗi chiếc bánh ngọt cần $0{,}3$ kg bột và $0{,}05$ kg đường. Ba ngày tới, tiệm nhận đơn lần lượt $100$ bánh mì và $50$ bánh ngọt, $80$ bánh mì và $70$ bánh ngọt, $120$ bánh mì và $40$ bánh ngọt. Dùng phép nhân ma trận, tính lượng bột và đường cần cho từng ngày và cho cả ba ngày.

::hint
**Kiến thức:** ma trận đơn hàng (ngày × loại bánh) nhân ma trận định mức (loại bánh × nguyên liệu).

**Gợi ý các bước:**
1. $Q=\begin{pmatrix}100&50\\80&70\\120&40\end{pmatrix}$, $R=\begin{pmatrix}0{,}2&0{,}1\\0{,}3&0{,}05\end{pmatrix}$.
2. Tính $QR$ rồi cộng theo cột.

::solution
Đặt $Q$ là ma trận đơn hàng (hàng là ngày, cột là loại bánh) và $R$ là ma trận định mức (hàng là loại bánh, cột là bột, đường). Ta có
$$QR=\begin{pmatrix}100\cdot0{,}2+50\cdot0{,}3&100\cdot0{,}1+50\cdot0{,}05\\80\cdot0{,}2+70\cdot0{,}3&80\cdot0{,}1+70\cdot0{,}05\\120\cdot0{,}2+40\cdot0{,}3&120\cdot0{,}1+40\cdot0{,}05\end{pmatrix}=\begin{pmatrix}35&12{,}5\\37&11{,}5\\36&14\end{pmatrix}.$$
Cộng theo cột: tổng bột là $35+37+36=108$ kg, tổng đường là $12{,}5+11{,}5+14=38$ kg.

Vậy ba ngày cần lần lượt $35$, $37$, $36$ kg bột và $12{,}5$; $11{,}5$; $14$ kg đường, tổng cộng $108$ kg bột và $38$ kg đường. Khi tiệm có hàng chục loại bánh và nguyên liệu, phép nhân ma trận trên bảng tính làm việc này trong tích tắc.

**Đáp số.** Từng ngày: $(35; 12{,}5)$, $(37; 11{,}5)$, $(36; 14)$ kg; tổng $108$ kg bột, $38$ kg đường.
:::

:::exercise Thử thách
Chứng minh không tồn tại hai ma trận vuông $A$, $B$ cấp $n$ thoả mãn $AB-BA=I_n$.

::hint
**Kiến thức:** vết của ma trận và $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.

**Gợi ý các bước:**
1. Chứng minh $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ bằng cách viết ra tổng.
2. Lấy vết hai vế của đẳng thức.

::solution
Trước hết, $\operatorname{tr}(AB)=\displaystyle\sum_{i=1}^n\sum_{k=1}^na_{ik}b_{ki}$ và $\operatorname{tr}(BA)=\displaystyle\sum_{k=1}^n\sum_{i=1}^nb_{ki}a_{ik}$. Hai tổng gồm cùng các số hạng, nên bằng nhau.

Giả sử có $A$, $B$ với $AB-BA=I_n$. Lấy vết hai vế, vế trái bằng $\operatorname{tr}(AB)-\operatorname{tr}(BA)=0$, còn vế phải bằng $\operatorname{tr}I_n=n\geq1$. Mâu thuẫn.

Vậy không tồn tại hai ma trận như thế. Điều thú vị là trong cơ học lượng tử, người ta cần một đẳng thức gần giống như vậy, và lời giải là dùng các toán tử trên không gian vô hạn chiều.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Nếu $A$ có cỡ $2\times3$ và $B$ có cỡ $3\times4$ thì $AB$ có cỡ
A. $3\times3$.
B. $2\times3$.
C. $4\times2$.
D. $2\times4$.
::key D
Tích có số hàng của $A$ và số cột của $B$.

::mc TH
Với $A$, $B$ là các ma trận mà $AB$ xác định, $(AB)^T$ bằng
A. $A^TB^T$.
B. $B^TA^T$.
C. $AB$.
D. $BA$.
::key B
Chuyển vị của tích bằng tích các chuyển vị theo thứ tự ngược lại.

::mc TH
Cho $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Ma trận $A^3$ là
A. $\begin{pmatrix}1&3\\0&1\end{pmatrix}$.
B. $\begin{pmatrix}1&1\\0&1\end{pmatrix}$.
C. $\begin{pmatrix}3&3\\0&3\end{pmatrix}$.
D. $\begin{pmatrix}1&3\\3&1\end{pmatrix}$.
::key A
Theo công thức $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.

::mc VD
Với mọi ma trận vuông $A$, $B$ cùng cấp, mệnh đề nào sau đây luôn đúng?
A. $AB=BA$.
B. $(A+B)^2=A^2+2AB+B^2$.
C. $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.
D. $AB=0$ kéo theo $A=0$ hoặc $B=0$.
::key C
Ba phương án còn lại đều sai với những ma trận đã gặp trong bài.

::tf NB TH TH VD
Cho $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Xét tính đúng sai của các mệnh đề sau:
a) $A$ là ma trận đối xứng.
b) $A^T=\begin{pmatrix}1&3\\2&4\end{pmatrix}$.
c) $A^2=\begin{pmatrix}7&10\\15&22\end{pmatrix}$.
d) $\operatorname{tr}A=4$.
::key S Đ Đ S
a) Sai: $a_{12}=2\neq3=a_{21}$. b) Đúng. c) Đúng. d) Sai: $\operatorname{tr}A=1+4=5$.

::sa TH
Cho $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ và $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Tìm phần tử ở hàng $2$, cột $1$ của $AB$.
::key 4
Hàng $2$ của $A$ nhân cột $1$ của $B$: $3\cdot0+4\cdot1=4$.

::sa VD
Với mô hình thời tiết trong bài (hôm nay nắng, ma trận chuyển $P=\begin{pmatrix}0{,}8&0{,}2\\0{,}4&0{,}6\end{pmatrix}$), xác suất trời nắng sau ba ngày là bao nhiêu? Làm tròn đến hàng phần trăm.
::key 0,69
$s_3=s_2P$ với $s_2=\begin{pmatrix}0{,}72&0{,}28\end{pmatrix}$: $0{,}72\cdot0{,}8+0{,}28\cdot0{,}4=0{,}688\approx0{,}69$.
:::
