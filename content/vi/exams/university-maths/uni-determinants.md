---
title: Định thức
description: Định thức cấp n qua khai triển Laplace, các tính chất để tính nhanh, đưa về dạng tam giác, định thức Vandermonde, và ý nghĩa diện tích, thể tích của định thức.
minutes: 50
---

:::goals
- Tính định thức cấp hai, cấp ba và khai triển định thức cấp $n$ theo một hàng hay một cột.
- Dùng các tính chất của định thức để tính nhanh, đặc biệt là đưa về dạng tam giác.
- Tính các định thức có cấu trúc đặc biệt, như định thức Vandermonde và định thức cấp $n$ có quy luật.
- Hiểu ý nghĩa hình học: giá trị tuyệt đối của định thức là diện tích hay thể tích.
:::

Mỗi ma trận vuông được gắn với một con số gọi là **định thức**. Con số ấy trả lời nhiều câu hỏi cùng lúc: hệ phương trình có nghiệm duy nhất không, ma trận có nghịch đảo không, một phép biến đổi phóng to hay thu nhỏ diện tích bao nhiêu lần. Khi định thức bằng $0$, mọi thứ "suy biến": hệ hoặc vô nghiệm hoặc vô số nghiệm, ma trận không nghịch đảo được, và hình bị ép dẹt xuống một chiều thấp hơn.

Ở lớp 10, bạn đã gặp định thức cấp hai khi giải hệ hai phương trình hai ẩn. Năm nhất mở rộng nó lên cấp $n$ bất kì. Tính trực tiếp từ định nghĩa thì rất cồng kềnh, vì định thức cấp $n$ có $n!$ số hạng; bí quyết là dùng khéo các tính chất để biến ma trận thành dạng mà định thức đọc được ngay.

:::note Bài này trong đề cương
Ứng với mục định thức trong chương 2 của học phần Đại số; ở MIT thuộc 18.06.
:::

## Định thức cấp hai, cấp ba và cấp $n$

:::definition Định thức
Với ma trận cấp hai, $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$.

Với ma trận vuông cấp $n$, gọi $M_{ij}$ là định thức của ma trận cấp $n-1$ có được khi xoá hàng $i$ và cột $j$, và $A_{ij}=(-1)^{i+j}M_{ij}$ là **phần bù đại số** của $a_{ij}$. Định thức được tính bằng **khai triển Laplace** theo hàng $i$ bất kì:
$$\det A=a_{i1}A_{i1}+a_{i2}A_{i2}+\dots+a_{in}A_{in}.$$
Khai triển theo một cột cũng cho cùng kết quả.
:::

Dấu $(-1)^{i+j}$ xếp thành bàn cờ, bắt đầu bằng dấu cộng ở góc trên trái. Với cấp ba, còn có **quy tắc Sarrus**: lấy tổng ba tích theo đường chéo chính và hai đường song song với nó, trừ đi tổng ba tích theo đường chéo phụ và hai đường song song với nó. Quy tắc này chỉ dùng cho cấp ba, không mở rộng lên cấp bốn.

:::example Định thức cấp ba theo hai cách
Tính $\det A$ với $A=\begin{pmatrix}1&2&3\\4&5&6\\7&8&10\end{pmatrix}$.

**Lời giải.** Theo quy tắc Sarrus:
$$\det A=1\cdot5\cdot10+2\cdot6\cdot7+3\cdot4\cdot8-3\cdot5\cdot7-1\cdot6\cdot8-2\cdot4\cdot10=230-233=-3.$$

Kiểm tra bằng khai triển theo hàng $1$:
$$\det A=1\begin{vmatrix}5&6\\8&10\end{vmatrix}-2\begin{vmatrix}4&6\\7&10\end{vmatrix}+3\begin{vmatrix}4&5\\7&8\end{vmatrix}=1\cdot2-2\cdot(-2)+3\cdot(-3)=-3.$$

Vậy $\det A=-3$. Nếu phần tử cuối là $9$ thay vì $10$, định thức sẽ bằng $0$, vì khi đó hàng $3$ bằng hai lần hàng $2$ trừ hàng $1$.
:::

## Các tính chất của định thức

:::theorem Tính chất của định thức
Cho $A$ là ma trận vuông cấp $n$.
1. $\det A^T=\det A$; vì vậy mọi tính chất về hàng cũng đúng với cột.
2. Đổi chỗ hai hàng thì định thức đổi dấu.
3. Nhân một hàng với số $k$ thì định thức nhân với $k$; do đó $\det(kA)=k^n\det A$.
4. Cộng vào một hàng một bội của hàng khác thì định thức không đổi.
5. Ma trận có hai hàng bằng nhau, hay tỉ lệ, hay một hàng toàn số $0$ thì có định thức bằng $0$.
6. Định thức của ma trận tam giác bằng tích các phần tử trên đường chéo chính.
7. $\det(AB)=\det A\cdot\det B$.
:::

Tính chất 4 là then chốt: phép khử Gauss chỉ dùng đổi chỗ hàng (đổi dấu) và cộng bội hàng (không đổi), nên ta đưa được ma trận về dạng tam giác rồi nhân các phần tử chéo. Cách này cần cỡ $n^3$ phép tính thay vì $n!$, và là cách máy tính thực sự dùng.

:::example Đưa về dạng tam giác
Tính $D=\begin{vmatrix}1&1&1&1\\1&2&3&4\\1&3&6&10\\1&4&10&20\end{vmatrix}$.

**Lời giải.** Lấy hàng $2$, $3$, $4$ trừ hàng $1$:
$$D=\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&2&5&9\\0&3&9&19\end{vmatrix}.$$
Lấy hàng $3$ trừ hai lần hàng $2$, hàng $4$ trừ ba lần hàng $2$, rồi hàng $4$ trừ ba lần hàng $3$:
$$D=\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&0&1&3\\0&0&3&10\end{vmatrix}=\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&0&1&3\\0&0&0&1\end{vmatrix}.$$
Đây là ma trận tam giác, nên $D=1\cdot1\cdot1\cdot1=1$.

Vậy $D=1$. Các số trong ma trận lấy từ tam giác Pascal, và định thức của những ma trận Pascal như thế luôn bằng $1$, một sự thật đẹp đẽ.
:::

:::example Định thức Vandermonde cấp ba
Chứng minh $\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(b-a)(c-a)(c-b)$.

**Lời giải.** Lấy cột $2$ và cột $3$ trừ cột $1$ (định thức không đổi):
$$\begin{vmatrix}1&0&0\\a&b-a&c-a\\a^2&b^2-a^2&c^2-a^2\end{vmatrix}=\begin{vmatrix}b-a&c-a\\(b-a)(b+a)&(c-a)(c+a)\end{vmatrix},$$
khai triển theo hàng $1$. Đặt thừa số $b-a$ ở cột $1$ và $c-a$ ở cột $2$ ra ngoài:
$$(b-a)(c-a)\begin{vmatrix}1&1\\b+a&c+a\end{vmatrix}=(b-a)(c-a)(c-b).$$

Vậy đẳng thức được chứng minh. Hệ quả: định thức khác $0$ khi và chỉ khi $a$, $b$, $c$ đôi một khác nhau. Đây là lí do qua ba điểm có hoành độ khác nhau luôn có đúng một đồ thị hàm số $y=px^2+qx+r$.
:::

## Ý nghĩa hình học

Với hai vectơ $\vec u=(a;c)$ và $\vec v=(b;d)$ trong mặt phẳng, $\left|\begin{vmatrix}a&b\\c&d\end{vmatrix}\right|$ là diện tích hình bình hành tạo bởi hai vectơ. Trong không gian, giá trị tuyệt đối của định thức cấp ba lập từ ba vectơ là thể tích hình hộp tạo bởi chúng. Dấu của định thức cho biết hướng: dương nếu ba vectơ xếp theo quy tắc bàn tay phải.

Từ đó, diện tích tam giác có đỉnh $(x_1;y_1)$, $(x_2;y_2)$, $(x_3;y_3)$ là $\dfrac12\left|\begin{vmatrix}x_2-x_1&x_3-x_1\\y_2-y_1&y_3-y_1\end{vmatrix}\right|$. Cắt một đa giác thành các tam giác, ta được **công thức dây giày** cho đa giác có các đỉnh $(x_i;y_i)$ xếp theo thứ tự vòng quanh:
$$S=\frac12\left|\sum_{i=1}^n\left(x_iy_{i+1}-x_{i+1}y_i\right)\right|,\qquad(x_{n+1};y_{n+1})=(x_1;y_1).$$

:::example Đo diện tích một mảnh đất
Một mảnh đất hình tứ giác có bốn góc, theo thứ tự đi vòng, ở toạ độ $(0;0)$, $(40;0)$, $(50;30)$, $(10;40)$ (đơn vị mét) theo bản đồ địa chính. Tính diện tích mảnh đất.

**Lời giải.** Áp dụng công thức dây giày, tính từng số hạng $x_iy_{i+1}-x_{i+1}y_i$:
$$0\cdot0-40\cdot0=0,\qquad40\cdot30-50\cdot0=1200,$$
$$50\cdot40-10\cdot30=1700,\qquad10\cdot0-0\cdot40=0.$$
Do đó $S=\dfrac12|0+1200+1700+0|=1450$ m$^2$.

Vậy mảnh đất rộng $1450$ m$^2$. Phần mềm đo đạc tính diện tích thửa đất từ toạ độ các mốc theo đúng công thức này, chỉ khác là với hàng chục, hàng trăm đỉnh.
:::

:::warning Những chỗ hay nhầm
- **Quên dấu của phần bù đại số**: $A_{ij}=(-1)^{i+j}M_{ij}$, dấu xếp theo bàn cờ.
- **Viết $\det(kA)=k\det A$.** Đúng ra là $k^n\det A$, vì mỗi hàng đều nhân với $k$.
- **Viết $\det(A+B)=\det A+\det B$.** Không có tính chất này; chỉ có $\det(AB)=\det A\det B$.
- **Dùng quy tắc Sarrus cho định thức cấp bốn.** Quy tắc chỉ đúng với cấp ba.
:::

## Các dạng bài thường gặp trong đề thi

Câu định thức trong đề thi hiếm khi chỉ là "khai triển cho ra số". Người ra đề thường muốn bạn dùng tính chất để rút gọn, vì khai triển thẳng một định thức cấp $4$ có thể mất cả chục phút và rất dễ nhầm dấu.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Định thức bằng số | ma trận cấp $3$, $4$ với số cụ thể | tạo nhiều số $0$ trên một hàng hay cột bằng phép cộng hàng, rồi khai triển theo hàng hay cột đó |
| Chứng minh bằng $0$ | chứa chữ $a$, $b$, $c$; "không khai triển" | cộng các cột để tạo hai cột tỉ lệ, hoặc tạo một cột toàn $0$ |
| Đưa ra nhân tử | kết quả có dạng tích $(b-a)(c-a)\dots$ | trừ hàng để mỗi hàng có một nhân tử chung, rút ra ngoài |
| Tính chất của $\det$ | "biết $\det A$, tính $\det(\dots)$" | $\det(kA)=k^n\det A$, $\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det A^{-1}=\frac1{\det A}$ |
| Phương trình, tham số | "giải $D(x)=0$", "tìm $m$ để $\det\neq0$" | rút gọn thành tích rồi cho từng nhân tử bằng $0$ |
| Định thức cấp $n$ | ma trận có quy luật | đưa về tam giác, hoặc lập công thức truy hồi $D_n$ theo $D_{n-1}$ |

:::example Chứng minh bằng $0$ mà không khai triển (đề thi)
Chứng minh rằng với mọi $a$, $b$, $c$:
$$\begin{vmatrix}b+c&a&1\\c+a&b&1\\a+b&c&1\end{vmatrix}=0.$$

**Lời giải.** Cộng cột hai vào cột một (định thức không đổi):
$$\begin{vmatrix}a+b+c&a&1\\a+b+c&b&1\\a+b+c&c&1\end{vmatrix}=(a+b+c)\begin{vmatrix}1&a&1\\1&b&1\\1&c&1\end{vmatrix}.$$
Định thức sau có cột một và cột ba bằng nhau, nên bằng $0$.

Vậy định thức ban đầu bằng $0$ với mọi $a$, $b$, $c$. Mẹo nhận ra: khi thấy tổng các phần tử trên mỗi hàng giống nhau ở nhiều cột, hãy thử cộng các cột lại.
:::

:::example Dùng các tính chất của định thức (đề thi)
Cho $A$, $B$ là hai ma trận vuông cấp $3$ với $\det A=2$, $\det B=-3$. Tính $\det\left(2A^TB^2\right)$ và $\det\left(A^{-1}B\right)$.

**Lời giải.** Với ma trận cấp $3$, $\det(kM)=k^3\det M$. Do đó
$$\det\left(2A^TB^2\right)=2^3\det A^T\,(\det B)^2=8\cdot2\cdot9=144.$$
Vì $\det A\neq0$, $A$ khả nghịch và $\det A^{-1}=\frac1{\det A}=\frac12$, nên
$$\det\left(A^{-1}B\right)=\frac12\cdot(-3)=-\frac32.$$
Vậy hai định thức lần lượt bằng $144$ và $-\frac32$. Lỗi hay gặp nhất ở dạng này là viết $\det(2A)=2\det A$; số $2$ phải lên luỹ thừa bằng cấp của ma trận, vì nó nhân vào cả ba hàng.
:::

## Thuật ngữ

:::terms
- định thức | determinant
- phần bù đại số | cofactor
- định thức con | minor
- khai triển Laplace | Laplace expansion
- quy tắc Sarrus | rule of Sarrus
- ma trận tam giác | triangular matrix
- định thức Vandermonde | Vandermonde determinant
- công thức dây giày | shoelace formula
:::

## Tóm tắt

- $\det A=\sum_ja_{ij}A_{ij}$ (khai triển theo hàng $i$), với $A_{ij}=(-1)^{i+j}M_{ij}$.
- Đổi hai hàng: đổi dấu; nhân hàng với $k$: nhân $k$; cộng bội hàng: không đổi; $\det A^T=\det A$.
- Ma trận tam giác: tích đường chéo. Cách nhanh nhất là khử Gauss về tam giác.
- $\det(AB)=\det A\det B$, $\det(kA)=k^n\det A$.
- $|\det|$ là diện tích, thể tích; diện tích đa giác bằng công thức dây giày.

## Luyện tập

Trước khi tính, bạn hãy nhìn xem hàng hay cột nào có nhiều số $0$ nhất, hoặc có hai hàng nào gần giống nhau. Một phút quan sát tiết kiệm mười phút tính toán.

:::exercise
Tính $\begin{vmatrix}2&-1&3\\1&0&2\\4&1&-1\end{vmatrix}$.

::hint
**Kiến thức:** khai triển theo hàng có số $0$.

**Gợi ý các bước:**
1. Khai triển theo hàng $2$, dấu là $-$, $+$, $-$.
2. Số hạng ứng với số $0$ biến mất.

::solution
Khai triển theo hàng $2$ (dấu $-$, $+$, $-$):
$$D=-1\cdot\begin{vmatrix}-1&3\\1&-1\end{vmatrix}+0-2\cdot\begin{vmatrix}2&-1\\4&1\end{vmatrix}=-1\cdot(1-3)-2\cdot(2+4)=2-12=-10.$$

**Đáp số.** $-10$.
:::

:::exercise
Giải phương trình $\begin{vmatrix}x&1&1\\1&x&1\\1&1&x\end{vmatrix}=0$.

::hint
**Kiến thức:** cộng tất cả các cột vào cột $1$ để có nhân tử chung.

**Gợi ý các bước:**
1. Cột $1$ trở thành $x+2$ ở mọi hàng; đặt $x+2$ ra ngoài.
2. Trừ hàng để đưa về tam giác.

::solution
Cộng cột $2$ và cột $3$ vào cột $1$, rồi đặt $x+2$ ra ngoài:
$$D=(x+2)\begin{vmatrix}1&1&1\\1&x&1\\1&1&x\end{vmatrix}.$$
Lấy hàng $2$ và hàng $3$ trừ hàng $1$:
$$D=(x+2)\begin{vmatrix}1&1&1\\0&x-1&0\\0&0&x-1\end{vmatrix}=(x+2)(x-1)^2.$$
Do đó $D=0$ khi $x=-2$ hoặc $x=1$.

**Đáp số.** $x=1$ hoặc $x=-2$.
:::

:::exercise
Tính định thức cấp $n$ có các phần tử trên đường chéo chính bằng $a$ và mọi phần tử khác bằng $b$.

::hint
**Kiến thức:** cộng mọi cột vào cột đầu, rồi trừ hàng đầu khỏi các hàng khác.

**Gợi ý các bước:**
1. Mọi phần tử của cột $1$ trở thành $a+(n-1)b$.
2. Sau khi trừ hàng, ma trận thành tam giác với các phần tử chéo $1$, $a-b$, ..., $a-b$.

::solution
Cộng cột $2$, ..., cột $n$ vào cột $1$: mọi phần tử cột $1$ bằng $a+(n-1)b$. Đặt nhân tử này ra ngoài, cột $1$ thành toàn số $1$. Lấy các hàng $2$, ..., $n$ trừ hàng $1$: hàng $i$ có số $0$ ở cột $1$, có $a-b$ ở vị trí chéo và $0$ ở các vị trí khác. Ma trận trở thành tam giác trên với đường chéo $1$, $a-b$, ..., $a-b$.

Vậy định thức bằng $\left(a+(n-1)b\right)(a-b)^{n-1}$. Bài trước là trường hợp $a=x$, $b=1$, $n=3$.

**Đáp số.** $\left(a+(n-1)b\right)(a-b)^{n-1}$.
:::

:::exercise
Cho $A$ là ma trận vuông cấp $3$ với $\det A=5$. Tính $\det(2A)$, $\det\left(A^TA\right)$ và $\det(-A)$.

::hint
**Kiến thức:** $\det(kA)=k^n\det A$, $\det(AB)=\det A\det B$, $\det A^T=\det A$.

**Gợi ý các bước:**
1. Với $n=3$: $\det(2A)=2^3\det A$.
2. $\det\left(A^TA\right)=(\det A)^2$.

::solution
Ta có $\det(2A)=2^3\cdot5=40$, $\det\left(A^TA\right)=\det A^T\cdot\det A=5\cdot5=25$, và $\det(-A)=(-1)^3\cdot5=-5$.

**Đáp số.** $40$; $25$; $-5$.
:::

:::exercise
Ma trận $A$ gọi là **phản đối xứng** nếu $A^T=-A$. Chứng minh mọi ma trận phản đối xứng cấp lẻ đều có định thức bằng $0$.

::hint
**Kiến thức:** $\det A^T=\det A$ và $\det(-A)=(-1)^n\det A$.

**Gợi ý các bước:**
1. Lấy định thức hai vế của $A^T=-A$.
2. Dùng $n$ lẻ.

::solution
Lấy định thức hai vế của $A^T=-A$: $\det A^T=\det(-A)$, tức là $\det A=(-1)^n\det A$. Với $n$ lẻ, $(-1)^n=-1$, nên $\det A=-\det A$, do đó $\det A=0$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Tính $\begin{vmatrix}2&0&1&3\\1&1&0&2\\0&3&1&1\\1&0&2&1\end{vmatrix}$.

::hint
**Kiến thức:** đưa hàng có số $1$ ở đầu lên trên, khử cột $1$, rồi khai triển.

**Gợi ý các bước:**
1. Đổi chỗ hàng $1$ và hàng $2$ (định thức đổi dấu).
2. Khử cột $1$ rồi khai triển theo cột $1$ được một định thức cấp ba.

::solution
Đổi chỗ hàng $1$ và hàng $2$, định thức đổi dấu:
$$D=-\begin{vmatrix}1&1&0&2\\2&0&1&3\\0&3&1&1\\1&0&2&1\end{vmatrix}.$$
Lấy hàng $2$ trừ hai lần hàng $1$, hàng $4$ trừ hàng $1$, rồi khai triển theo cột $1$:
$$D=-\begin{vmatrix}-2&1&-1\\3&1&1\\-1&2&-1\end{vmatrix}.$$
Khai triển định thức cấp ba theo hàng $1$:
$$-2\cdot(-1-2)-1\cdot(-3+1)+(-1)\cdot(6+1)=6+2-7=1.$$
Do đó $D=-1$.

**Đáp số.** $-1$.
:::

:::exercise
Chứng minh $\begin{vmatrix}1&a&bc\\1&b&ca\\1&c&ab\end{vmatrix}=(b-a)(c-a)(c-b)$.

::hint
**Kiến thức:** trừ hàng để tạo số $0$; rút nhân tử chung của một hàng ra ngoài.

**Các bước:**
1. Làm $h_2-h_1$ và $h_3-h_1$.
2. Rút $(b-a)$ từ hàng hai và $(c-a)$ từ hàng ba, rồi khai triển theo cột một.

::solution
Sau $h_2\to h_2-h_1$, $h_3\to h_3-h_1$, hàng hai thành $(0;\,b-a;\,c(a-b))=(b-a)(0;\,1;\,-c)$ và hàng ba thành $(0;\,c-a;\,b(a-c))=(c-a)(0;\,1;\,-b)$. Do đó
$$D=(b-a)(c-a)\begin{vmatrix}1&a&bc\\0&1&-c\\0&1&-b\end{vmatrix}=(b-a)(c-a)\left(-b+c\right).$$

**Đáp số.** $D=(b-a)(c-a)(c-b)$.
:::

:::exercise
Cho $A$ là ma trận vuông cấp $4$ với $\det A=3$. Từ $A$, ta đổi chỗ hàng một và hàng hai, nhân hàng ba với $2$, rồi cộng $5$ lần hàng một vào hàng bốn, được ma trận $B$. Tính $\det B$.

::hint
**Kiến thức:** tác dụng của ba phép biến đổi sơ cấp lên định thức.

**Các bước:**
1. Đổi chỗ hai hàng: định thức đổi dấu.
2. Nhân một hàng với $k$: định thức nhân với $k$.
3. Cộng bội một hàng vào hàng khác: định thức không đổi.

::solution
Lần lượt: $3\to-3$ (đổi chỗ), $-3\to-6$ (nhân hàng ba với $2$), $-6\to-6$ (cộng bội hàng).

**Đáp số.** $\det B=-6$.
:::

:::exercise Vận dụng
Một khối đá hình tứ diện có các đỉnh tại $O(0;0;0)$, $A(2;0;0)$, $B(0;3;0)$, $C(1;1;4)$ (đơn vị mét). Thể tích tứ diện bằng $\dfrac16$ giá trị tuyệt đối của định thức lập từ ba vectơ $\overrightarrow{OA}$, $\overrightarrow{OB}$, $\overrightarrow{OC}$. Tính thể tích khối đá, và khối lượng của nó nếu mỗi mét khối đá nặng $2{,}5$ tấn.

::hint
**Kiến thức:** thể tích tứ diện bằng $\dfrac16$ thể tích hình hộp.

**Gợi ý các bước:**
1. Lập định thức với ba hàng là toạ độ ba vectơ.
2. Ma trận là tam giác dưới nếu xếp khéo.

::solution
Định thức lập từ ba vectơ là
$$\begin{vmatrix}2&0&0\\0&3&0\\1&1&4\end{vmatrix}=2\cdot3\cdot4=24,$$
vì ma trận là tam giác dưới. Thể tích tứ diện là $V=\dfrac{24}{6}=4$ m$^3$, và khối lượng là $4\cdot2{,}5=10$ tấn.

Vậy khối đá có thể tích $4$ m$^3$ và nặng khoảng $10$ tấn. Hình hộp tạo bởi ba vectơ có thể tích $24$ m$^3$, gấp sáu lần tứ diện, giống như hình chóp có thể tích bằng một phần ba lăng trụ cùng đáy.

**Đáp số.** $4$ m$^3$; $10$ tấn.
:::

:::exercise Thử thách
Gọi $D_n$ là định thức cấp $n$ có các phần tử trên đường chéo chính bằng $2$, các phần tử ngay trên và ngay dưới đường chéo bằng $1$, còn lại bằng $0$. Chứng minh $D_n=n+1$.

::hint
**Kiến thức:** khai triển theo hàng $1$ để có công thức truy hồi.

**Gợi ý các bước:**
1. Chứng minh $D_n=2D_{n-1}-D_{n-2}$.
2. Tính $D_1$, $D_2$ rồi quy nạp.

::solution
Khai triển $D_n$ theo hàng $1$, chỉ có hai phần tử khác $0$ là $2$ (vị trí $(1, 1)$) và $1$ (vị trí $(1, 2)$). Phần bù của phần tử $(1, 1)$ là $D_{n-1}$. Phần bù đại số của phần tử $(1, 2)$ là $-1$ nhân với một định thức có cột đầu chỉ có số $1$ ở trên cùng; khai triển nó theo cột ấy được $D_{n-2}$. Do đó
$$D_n=2D_{n-1}-D_{n-2}.$$

Ta có $D_1=2$ và $D_2=\begin{vmatrix}2&1\\1&2\end{vmatrix}=3$. Giả sử $D_{k-1}=k$ và $D_{k-2}=k-1$, khi đó $D_k=2k-(k-1)=k+1$. Theo quy nạp, $D_n=n+1$ với mọi $n$.

Vậy $D_n=n+1$. Ma trận này xuất hiện rất nhiều khi giải gần đúng phương trình vi phân, chẳng hạn mô phỏng dao động của một sợi dây.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
$\begin{vmatrix}a&b\\c&d\end{vmatrix}$ bằng
A. $ad-bc$.
B. $ab-cd$.
C. $ad+bc$.
D. $ac-bd$.
::key A
Tích đường chéo chính trừ tích đường chéo phụ.

::mc TH
Khi đổi chỗ hai hàng của một ma trận vuông, định thức
A. không đổi.
B. bằng $0$.
C. đổi dấu.
D. nhân đôi.
::key C
Đây là tính chất 2 của định thức.

::mc TH
Định thức của ma trận $\begin{pmatrix}2&5&7\\0&3&1\\0&0&-1\end{pmatrix}$ là
A. $6$.
B. $4$.
C. $-1$.
D. $-6$.
::key D
Ma trận tam giác: $2\cdot3\cdot(-1)=-6$.

::mc VD
Cho $A$ vuông cấp $3$ với $\det A=2$. Khi đó $\det(3A)$ bằng
A. $6$.
B. $54$.
C. $18$.
D. $8$.
::key B
$\det(3A)=3^3\cdot2=54$. Phương án A quên luỹ thừa bậc ba.

::tf NB TH TH VD
Cho $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Xét tính đúng sai của các mệnh đề sau:
a) $\det A=-2$.
b) $\det A^T=2$.
c) $\det\left(A^2\right)=4$.
d) $\det(2A)=-4$.
::key Đ S Đ S
a) Đúng: $4-6=-2$. b) Sai: $\det A^T=\det A=-2$. c) Đúng: $(-2)^2$. d) Sai: $2^2\cdot(-2)=-8$.

::sa TH
Tính $\begin{vmatrix}1&2&3\\0&4&5\\0&0&6\end{vmatrix}$.
::key 24
Ma trận tam giác: $1\cdot4\cdot6=24$.

::sa VD
Ba cây cọc của một chiếc lều được cắm ở các điểm $(0;0)$, $(6;0)$, $(2;5)$ (đơn vị mét). Tính diện tích tam giác mà ba cây cọc tạo thành, theo m$^2$.
::key 15
$S=\frac12\left|\begin{vmatrix}6&2\\0&5\end{vmatrix}\right|=\frac12\cdot30=15$.
:::
