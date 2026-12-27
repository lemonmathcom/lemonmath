---
title: Cực trị của hàm nhiều biến
description: Điểm dừng, điều kiện đủ qua đạo hàm cấp hai, cực trị có điều kiện bằng nhân tử Lagrange, giá trị lớn nhất và nhỏ nhất trên miền đóng, bình phương tối thiểu.
minutes: 55
---

:::goals
- Tìm điểm dừng và phân loại chúng thành cực đại, cực tiểu hay điểm yên ngựa bằng các đạo hàm riêng cấp hai.
- Giải bài toán cực trị có điều kiện bằng phương pháp nhân tử Lagrange.
- Tìm giá trị lớn nhất, nhỏ nhất của hàm hai biến trên một miền đóng và bị chặn.
- Hiểu đường thẳng "khớp nhất" với dữ liệu, tức phương pháp bình phương tối thiểu, như một bài toán cực trị.
:::

Một công ti muốn làm thùng chứa có thể tích cho trước mà tốn ít vật liệu nhất. Một kĩ sư muốn đặt trạm phát sóng sao cho tổng khoảng cách tới các khu dân cư ngắn nhất. Một nhà khoa học có một loạt số liệu đo và muốn tìm đường thẳng gần chúng nhất. Ba câu hỏi rất khác nhau, nhưng đều là bài toán tìm giá trị nhỏ nhất của một hàm nhiều biến.

Với hàm một biến, ta đã biết tìm điểm có đạo hàm bằng $0$ rồi xét dấu. Hàm hai biến thêm một khả năng mới: **điểm yên ngựa**, nơi mặt đồ thị đi lên theo một hướng nhưng đi xuống theo hướng khác, giống chiếc yên ngựa hay đèo giữa hai ngọn núi. Bài này cho bạn công cụ để phân biệt các trường hợp, và một phương pháp tuyệt đẹp của Lagrange cho những bài toán có ràng buộc.

:::note Bài này trong đề cương
Ứng với mục cực trị của hàm nhiều biến trong chương hàm nhiều biến của học phần Giải tích I; ở MIT thuộc 18.02.
:::

## Điểm dừng và điều kiện cần

:::theorem Điều kiện cần
Nếu $f(x,y)$ đạt cực trị địa phương tại $M_0(x_0;y_0)$ và có các đạo hàm riêng tại đó thì
$$f'_x(x_0,y_0)=0\quad\text{và}\quad f'_y(x_0,y_0)=0.$$
Điểm thoả mãn hai đẳng thức này gọi là **điểm dừng**.
:::

Lí do: nếu $f$ đạt cực trị tại $M_0$ thì hàm một biến $x\mapsto f(x,y_0)$ cũng đạt cực trị tại $x_0$, nên đạo hàm của nó, chính là $f'_x$, bằng $0$. Tương tự cho $y$. Về hình học, mặt phẳng tiếp xúc tại điểm cực trị nằm ngang.

## Điều kiện đủ

:::theorem Phân loại điểm dừng
Cho $M_0$ là điểm dừng của $f$, các đạo hàm riêng cấp hai liên tục quanh $M_0$. Đặt
$$A=f''_{xx}(M_0),\quad B=f''_{xy}(M_0),\quad C=f''_{yy}(M_0),\quad\Delta=AC-B^2.$$
- $\Delta>0$ và $A>0$: $M_0$ là điểm cực tiểu.
- $\Delta>0$ và $A<0$: $M_0$ là điểm cực đại.
- $\Delta<0$: $M_0$ là **điểm yên ngựa**, không phải cực trị.
- $\Delta=0$: chưa kết luận được, phải xét trực tiếp.
:::

Quy tắc này đến từ khai triển Taylor bậc hai: gần $M_0$, $f(x_0+h,y_0+k)-f(M_0)\approx\dfrac12\left(Ah^2+2Bhk+Ck^2\right)$. Đây là một tam thức bậc hai theo $h$, $k$; nó luôn dương khi $A>0$ và biệt thức $B^2-AC<0$, luôn âm khi $A<0$ và $B^2-AC<0$, còn đổi dấu khi $B^2-AC>0$. Bạn sẽ gặp lại ý tưởng này ở bài dạng toàn phương trong Đại số tuyến tính.

:::example Một cực tiểu và một điểm yên ngựa
Tìm cực trị của $f(x,y)=x^3+y^3-3xy$.

**Lời giải.** Điểm dừng thoả mãn
$$f'_x=3x^2-3y=0,\qquad f'_y=3y^2-3x=0.$$
Từ phương trình đầu, $y=x^2$; thay vào phương trình sau: $x^4=x$, tức là $x(x^3-1)=0$. Do đó $x=0$ hoặc $x=1$, và ta có hai điểm dừng $(0;0)$, $(1;1)$.

Các đạo hàm cấp hai: $f''_{xx}=6x$, $f''_{xy}=-3$, $f''_{yy}=6y$.

Tại $(0;0)$: $A=0$, $B=-3$, $C=0$, $\Delta=-9<0$, nên đó là điểm yên ngựa.

Tại $(1;1)$: $A=6$, $B=-3$, $C=6$, $\Delta=36-9=27>0$ và $A>0$, nên đó là điểm cực tiểu, với $f(1,1)=1+1-3=-1$.

Vậy hàm đạt cực tiểu bằng $-1$ tại $(1;1)$ và không có cực đại. Giá trị $-1$ chỉ là cực tiểu địa phương: theo trục $Ox$, $f(x,0)=x^3\to-\infty$.
:::

## Cực trị có điều kiện và nhân tử Lagrange

Nhiều bài toán đòi tìm cực trị của $f(x,y)$ khi $x$, $y$ bị ràng buộc bởi một phương trình $g(x,y)=0$. Hình dung các đường đồng mức của $f$ và đường cong ràng buộc: tại điểm cực trị, đường đồng mức của $f$ phải **tiếp xúc** với đường ràng buộc, nếu không ta còn đi dọc ràng buộc để tăng hoặc giảm $f$ được. Hai đường tiếp xúc nghĩa là hai gradient cùng phương.

:::theorem Phương pháp nhân tử Lagrange
Nếu $f$ đạt cực trị tại $M_0$ với điều kiện $g(x,y)=0$, các hàm khả vi liên tục và $\nabla g(M_0)\neq\vec0$, thì tồn tại số $\lambda$ sao cho
$$\nabla f(M_0)=\lambda\nabla g(M_0).$$
Do đó điểm cực trị có điều kiện nằm trong các nghiệm của hệ $f'_x=\lambda g'_x$, $f'_y=\lambda g'_y$, $g=0$. Với ba biến và ràng buộc $g(x,y,z)=0$, làm tương tự với ba phương trình gradient.
:::

:::example Thùng chứa ít tốn vật liệu nhất
Một bể chứa hình hộp chữ nhật không nắp có thể tích $32$ m$^3$. Tìm kích thước để diện tích các mặt (đáy và bốn mặt bên) là nhỏ nhất.

**Lời giải.** Gọi $x$, $y$ là các cạnh đáy và $z$ là chiều cao (m). Cần tìm giá trị nhỏ nhất của $S=xy+2xz+2yz$ với điều kiện $xyz=32$, $x,y,z>0$. Theo phương pháp Lagrange:
$$y+2z=\lambda yz,\qquad x+2z=\lambda xz,\qquad 2x+2y=\lambda xy.$$
Nhân lần lượt ba phương trình với $x$, $y$, $z$, vế phải đều bằng $\lambda xyz$, nên
$$xy+2xz=xy+2yz=2xz+2yz.$$
Từ đẳng thức đầu, $2xz=2yz$, nên $x=y$. Từ đẳng thức sau, $xy=2xz$, nên $y=2z$. Thay vào $xyz=32$: $2z\cdot2z\cdot z=32$, nên $z=2$ và $x=y=4$.

Khi đó $S=16+16+16=48$ m$^2$. Vì $S$ tăng vô hạn khi một cạnh tiến tới $0$ hoặc ra vô cực, điểm duy nhất tìm được cho giá trị nhỏ nhất.

Vậy bể nên có đáy vuông cạnh $4$ m và cao $2$ m, tốn $48$ m$^2$ vật liệu. Chiều cao bằng nửa cạnh đáy, vì bể không có nắp nên "tiết kiệm" được ở phía trên.
:::

## Giá trị lớn nhất, nhỏ nhất trên miền đóng

Hàm liên tục trên một miền đóng và bị chặn luôn đạt giá trị lớn nhất và nhỏ nhất. Các giá trị ấy đạt được hoặc tại điểm dừng bên trong miền, hoặc trên biên. Cách làm gồm ba bước: tìm điểm dừng bên trong; tìm giá trị lớn nhất, nhỏ nhất trên biên (thường đưa về hàm một biến hoặc dùng Lagrange); so sánh tất cả các giá trị.

:::example Trên một hình tròn
Tìm giá trị lớn nhất và nhỏ nhất của $f(x,y)=x^2+y^2-2x$ trên hình tròn $D: x^2+y^2\leq4$.

**Lời giải.** Bên trong: $f'_x=2x-2=0$ và $f'_y=2y=0$ cho điểm dừng $(1;0)$, nằm trong $D$, với $f(1,0)=-1$.

Trên biên $x^2+y^2=4$: $f=4-2x$ với $x\in[-2;2]$. Hàm này lớn nhất tại $x=-2$, bằng $8$, và nhỏ nhất tại $x=2$, bằng $0$.

So sánh các giá trị $-1$, $8$ và $0$: giá trị nhỏ nhất là $-1$ tại $(1;0)$, giá trị lớn nhất là $8$ tại $(-2;0)$.

Vậy trên $D$, $\min f=-1$ và $\max f=8$. Viết $f=(x-1)^2+y^2-1$, ta thấy $f+1$ là bình phương khoảng cách tới điểm $(1;0)$, nên điểm xa $(1;0)$ nhất trên hình tròn cho giá trị lớn nhất, đúng là $(-2;0)$.
:::

:::warning Những chỗ hay nhầm
- **Coi mọi điểm dừng là cực trị.** Điểm yên ngựa ($\Delta<0$) cũng là điểm dừng.
- **Kết luận khi $\Delta=0$.** Trường hợp này phải xét trực tiếp, như với $x^3+y^2$ hay $x^4+y^2$ tại gốc.
- **Quên xét biên** khi tìm giá trị lớn nhất, nhỏ nhất trên miền đóng; giá trị cực đại thường nằm trên biên.
- **Nhầm cực trị địa phương với giá trị lớn nhất, nhỏ nhất.** Một cực tiểu địa phương có thể không phải giá trị nhỏ nhất trên toàn mặt phẳng.
:::

## Các dạng bài thường gặp trong đề thi

Cực trị hàm nhiều biến thường là câu cuối của phần Giải tích trong đề thi, và cũng là câu dễ mất điểm nhất vì thiếu sót một trường hợp. Hãy kiểm tra xem câu hỏi thuộc dạng nào trước khi bắt tay vào tính.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Cực trị tự do | "tìm cực trị của $f(x,y)$" | giải hệ điểm dừng (tìm **đủ** nghiệm), xét $\Delta=AC-B^2$ tại từng điểm |
| Trường hợp $\Delta=0$ | dấu hiệu cấp hai không kết luận | xét dấu $f(M)-f(M_0)$ dọc một vài đường đi qua $M_0$ |
| Cực trị có điều kiện | "với điều kiện $g(x,y)=0$" | rút một biến từ điều kiện rồi thế, hoặc dùng nhân tử Lagrange |
| Giá trị lớn nhất, nhỏ nhất trên miền đóng | "trên miền $D$" (tam giác, hình tròn, hình vuông) | so giá trị tại điểm dừng bên trong, trên từng cạnh của biên và tại các đỉnh |
| Bài toán tối ưu thực tế | "ít tốn nhất", "lớn nhất", có ràng buộc | đặt ẩn, viết hàm mục tiêu và ràng buộc, rồi dùng Lagrange |
| Bình phương tối thiểu | "đường thẳng khớp nhất với số liệu" | cực tiểu tổng bình phương sai lệch theo hai ẩn $a$, $b$ |

:::example Giá trị lớn nhất, nhỏ nhất trên một tam giác (đề thi)
Tìm giá trị lớn nhất và nhỏ nhất của $f(x,y)=x^2+y^2-x-y$ trên tam giác $D$ có các đỉnh $O(0;0)$, $A(2;0)$, $B(0;2)$.

**Lời giải.** *Bên trong.* Hệ $f'_x=2x-1=0$, $f'_y=2y-1=0$ cho điểm dừng $\left(\frac12;\frac12\right)$, nằm trong $D$, với $f=-\frac12$.

*Cạnh $OA$* ($y=0$, $0\le x\le2$): $f=x^2-x$, nhỏ nhất $-\frac14$ tại $x=\frac12$, lớn nhất $2$ tại $x=2$. *Cạnh $OB$* cho kết quả đối xứng.

*Cạnh $AB$* ($y=2-x$): $f=x^2+(2-x)^2-2=2(x-1)^2$, nhỏ nhất $0$ tại $(1;1)$, lớn nhất $2$ tại hai đỉnh $A$, $B$.

So sánh mọi giá trị ứng viên: $-\frac12$, $-\frac14$, $0$, $2$ và $f(O)=0$.

Vậy giá trị lớn nhất là $2$, đạt tại $A$ và $B$; giá trị nhỏ nhất là $-\frac12$, đạt tại $\left(\frac12;\frac12\right)$. Lỗi hay gặp là chỉ xét điểm dừng mà quên biên, trong khi giá trị lớn nhất ở đây nằm đúng trên biên.
:::

:::graph Miền tam giác $D$ cùng điểm dừng bên trong và hai đỉnh đạt giá trị lớn nhất
alt: Tam giác với ba đỉnh O(0; 0), A(2; 0) và B(0; 2); bên trong có điểm dừng (0,5; 0,5) nơi f nhỏ nhất, còn hai đỉnh A và B là nơi f lớn nhất
x: -0.5..2.5
y: -0.5..2.5
segment: (0, 0) (2, 0)
segment: (2, 0) (0, 2)
segment: (0, 2) (0, 0)
point: (0.5, 0.5) "min"
point: (2, 0) "A"
point: (0, 2) "B"
point: (0, 0) "O"
:::

:::example Điểm gần gốc nhất trên một mặt phẳng (đề thi)
Một chiếc máy bay không người lái đang ở gốc toạ độ cần bay thẳng tới mái nhà nằm trên mặt phẳng $x+2y+2z=9$ (đơn vị mét). Dùng nhân tử Lagrange, tìm điểm trên mái gần nó nhất và khoảng cách ngắn nhất.

**Lời giải.** Ta cực tiểu bình phương khoảng cách $f=x^2+y^2+z^2$ với điều kiện $g=x+2y+2z-9=0$. Hệ Lagrange $\nabla f=\lambda\nabla g$:
$$2x=\lambda,\qquad2y=2\lambda,\qquad2z=2\lambda,$$
nên $y=z=2x$. Thay vào điều kiện: $x+4x+4x=9$, tức $x=1$, $y=z=2$.

Điểm gần nhất là $(1;2;2)$, khoảng cách $\sqrt{1+4+4}=3$ m. Đúng với công thức khoảng cách từ điểm đến mặt phẳng ở lớp 12: $\dfrac{|0+0+0-9|}{\sqrt{1+4+4}}=3$. Phương pháp Lagrange tổng quát hơn: nó vẫn dùng được khi mái nhà là mặt cong.
:::

## Thuật ngữ

:::terms
- điểm dừng | stationary point
- điểm yên ngựa | saddle point
- cực trị có điều kiện | constrained extremum
- nhân tử Lagrange | Lagrange multiplier
- miền đóng và bị chặn | closed and bounded region
- biên | boundary
- phương pháp bình phương tối thiểu | method of least squares
:::

## Tóm tắt

- Điểm dừng: $f'_x=f'_y=0$.
- $\Delta=AC-B^2$: $\Delta>0$, $A>0$ cực tiểu; $\Delta>0$, $A<0$ cực đại; $\Delta<0$ yên ngựa; $\Delta=0$ xét riêng.
- Ràng buộc $g=0$: giải $\nabla f=\lambda\nabla g$ cùng $g=0$.
- Miền đóng: so sánh giá trị tại điểm dừng bên trong và giá trị lớn nhất, nhỏ nhất trên biên.

## Luyện tập

Sau khi tìm được điểm dừng, bạn hãy thay lại vào hệ phương trình để kiểm tra. Rất nhiều bài sai chỉ vì một nghiệm bị bỏ sót khi giải hệ.

:::exercise
Tìm cực trị của $f(x,y)=x^2+xy+y^2-3x-6y$.

::hint
**Kiến thức:** điểm dừng và dấu của $\Delta$.

**Gợi ý các bước:**
1. Giải $2x+y=3$, $x+2y=6$.
2. Tính $A$, $B$, $C$.

::solution
Điểm dừng thoả mãn $f'_x=2x+y-3=0$ và $f'_y=x+2y-6=0$. Giải hệ được $x=0$, $y=3$.

Ta có $A=2$, $B=1$, $C=2$, nên $\Delta=4-1=3>0$ và $A>0$. Do đó $(0;3)$ là điểm cực tiểu, với $f(0,3)=9-18=-9$.

**Đáp số.** Cực tiểu bằng $-9$ tại $(0;3)$.
:::

:::exercise
Tìm cực trị của $f(x,y)=x^4+y^4-4xy$.

::hint
**Kiến thức:** giải hệ $x^3=y$, $y^3=x$.

**Gợi ý các bước:**
1. Thay $y=x^3$ vào phương trình sau: $x^9=x$.
2. Xét $\Delta$ tại từng điểm dừng.

::solution
Điểm dừng thoả mãn $4x^3-4y=0$ và $4y^3-4x=0$, tức là $y=x^3$ và $x=y^3$. Do đó $x^9=x$, nên $x\in\{0;1;-1\}$, cho ba điểm dừng $(0;0)$, $(1;1)$, $(-1;-1)$.

Ta có $f''_{xx}=12x^2$, $f''_{xy}=-4$, $f''_{yy}=12y^2$.

Tại $(0;0)$: $\Delta=0-16<0$, điểm yên ngựa.

Tại $(1;1)$ và $(-1;-1)$: $A=12$, $C=12$, $\Delta=144-16=128>0$, $A>0$, nên là điểm cực tiểu, với $f=1+1-4=-2$.

**Đáp số.** Cực tiểu bằng $-2$ tại $(1;1)$ và $(-1;-1)$; $(0;0)$ là điểm yên ngựa.
:::

:::exercise
Cho $f(x,y)=x^3+y^2$. Chứng tỏ $(0;0)$ là điểm dừng với $\Delta=0$, rồi xét xem nó có phải điểm cực trị hay không.

::hint
**Kiến thức:** khi $\Delta=0$, xét dấu của $f(x,y)-f(0,0)$ trực tiếp.

**Gợi ý các bước:**
1. Tính các đạo hàm tại gốc.
2. Xét $f$ dọc trục $Ox$.

::solution
Ta có $f'_x=3x^2$ và $f'_y=2y$, cùng bằng $0$ tại $(0;0)$. Các đạo hàm cấp hai tại gốc: $A=6x=0$, $B=0$, $C=2$, nên $\Delta=0$, chưa kết luận được.

Xét trực tiếp: $f(0,0)=0$, còn dọc trục $Ox$, $f(x,0)=x^3$ dương khi $x>0$ và âm khi $x<0$. Vậy trong mọi lân cận của gốc, $f$ nhận cả giá trị lớn hơn và nhỏ hơn $f(0,0)$.

Do đó $(0;0)$ không phải điểm cực trị.

**Đáp số.** Không phải điểm cực trị.
:::

:::exercise
Dùng phương pháp Lagrange, tìm giá trị nhỏ nhất của $x^2+y^2$ với điều kiện $x+2y=5$.

::hint
**Kiến thức:** $\nabla f=\lambda\nabla g$ với $g=x+2y-5$.

**Gợi ý các bước:**
1. $2x=\lambda$, $2y=2\lambda$, suy ra $y=2x$.
2. Thay vào ràng buộc.

::solution
Hệ Lagrange: $2x=\lambda$, $2y=2\lambda$, $x+2y=5$. Hai phương trình đầu cho $y=2x$; thay vào ràng buộc: $5x=5$, nên $x=1$, $y=2$, và $x^2+y^2=5$.

Vì $x^2+y^2$ tăng vô hạn khi đi xa trên đường thẳng, giá trị tìm được là nhỏ nhất. Về hình học, đó là bình phương khoảng cách từ gốc toạ độ tới đường thẳng, bằng $\left(\dfrac{5}{\sqrt5}\right)^2=5$.

**Đáp số.** Giá trị nhỏ nhất bằng $5$, tại $(1;2)$.
:::

:::exercise
Tìm giá trị lớn nhất của $xyz$ với $x+y+z=12$ và $x,y,z>0$.

::hint
**Kiến thức:** nhân tử Lagrange với ba biến.

**Gợi ý các bước:**
1. $yz=xz=xy=\lambda$.
2. Suy ra $x=y=z$.

::solution
Hệ Lagrange: $yz=\lambda$, $xz=\lambda$, $xy=\lambda$, $x+y+z=12$. Từ $yz=xz$ và $z>0$ suy ra $x=y$; tương tự $y=z$. Do đó $x=y=z=4$ và $xyz=64$.

Trên tập $x+y+z=12$ với các biến dương, $xyz$ tiến về $0$ khi một biến tiến về $0$, nên điểm tìm được cho giá trị lớn nhất. Đây cũng là bất đẳng thức Cauchy cho ba số: $xyz\leq\left(\dfrac{x+y+z}{3}\right)^3$.

**Đáp số.** $64$.
:::

:::exercise
Tìm giá trị lớn nhất và nhỏ nhất của $f(x,y)=x^2-xy+y^2$ trên hình vuông $D: |x|\leq1,\ |y|\leq1$.

::hint
**Kiến thức:** điểm dừng bên trong và giá trị trên bốn cạnh.

**Gợi ý các bước:**
1. Điểm dừng bên trong là $(0;0)$.
2. Trên cạnh $x=1$: $g(y)=1-y+y^2$ với $y\in[-1;1]$; các cạnh khác làm tương tự nhờ tính đối xứng.

::solution
Bên trong: $f'_x=2x-y=0$, $f'_y=2y-x=0$ cho điểm dừng $(0;0)$, $f(0,0)=0$.

Trên cạnh $x=1$: $g(y)=y^2-y+1$, đạt nhỏ nhất $\dfrac34$ tại $y=\dfrac12$ và lớn nhất $3$ tại $y=-1$. Vì $f(x,y)=f(-x,-y)=f(y,x)$, ba cạnh còn lại cho cùng các giá trị.

So sánh $0$, $\dfrac34$ và $3$: giá trị nhỏ nhất là $0$ tại $(0;0)$, giá trị lớn nhất là $3$ tại $(1;-1)$ và $(-1;1)$.

**Đáp số.** $\min f=0$; $\max f=3$.
:::

:::exercise
Tìm cực trị của $f(x,y)=x^2y+y^2-4y$.

::hint
**Kiến thức:** điểm dừng thoả $f'_x=f'_y=0$; xét $\Delta=AC-B^2$.

**Các bước:**
1. Từ $f'_x=2xy=0$, xét hai trường hợp $x=0$ và $y=0$.
2. Tính $A$, $B$, $C$ tại từng điểm dừng.

::solution
Ta có $f'_x=2xy$, $f'_y=x^2+2y-4$. Nếu $x=0$ thì $y=2$; nếu $y=0$ thì $x=\pm2$. Ba điểm dừng: $(0;2)$, $(2;0)$, $(-2;0)$.

Đạo hàm cấp hai: $A=2y$, $B=2x$, $C=2$.

Tại $(0;2)$: $A=4$, $B=0$, $\Delta=8>0$, $A>0$, nên là cực tiểu, $f(0;2)=4-8=-4$.

Tại $(\pm2;0)$: $A=0$, $B=\pm4$, $\Delta=-16<0$, nên là điểm yên ngựa.

**Đáp số.** Cực tiểu $f=-4$ tại $(0;2)$; $(\pm2;0)$ là điểm yên ngựa.
:::

:::exercise
Dùng nhân tử Lagrange, tìm giá trị lớn nhất và nhỏ nhất của $f=xy$ trên đường tròn $x^2+y^2=8$.

::hint
**Kiến thức:** giải $\nabla f=\lambda\nabla g$ cùng với $g=0$; trên đường tròn (tập đóng, bị chặn) $f$ chắc chắn đạt giá trị lớn nhất và nhỏ nhất.

**Các bước:**
1. Lập hệ $y=2\lambda x$, $x=2\lambda y$, $x^2+y^2=8$.
2. Suy ra $y=\pm x$ và so sánh giá trị.

::solution
Từ $y=2\lambda x$ và $x=2\lambda y$ ta được $x^2=y^2$ (nhân chéo, chú ý $x$, $y$ không thể cùng bằng $0$), tức $y=\pm x$. Thay vào $x^2+y^2=8$: $x=\pm2$.

Bốn điểm: $(2;2)$, $(-2;-2)$ cho $f=4$; $(2;-2)$, $(-2;2)$ cho $f=-4$.

**Đáp số.** Lớn nhất $4$ tại $(2;2)$, $(-2;-2)$; nhỏ nhất $-4$ tại $(2;-2)$, $(-2;2)$.
:::

:::exercise Vận dụng
Một bạn đo được ba cặp số liệu $(x;y)$: $(1;2)$, $(2;3)$, $(3;5)$. Tìm đường thẳng $y=ax+b$ làm tổng bình phương sai lệch $S(a,b)=\displaystyle\sum_{i=1}^3\left(y_i-ax_i-b\right)^2$ nhỏ nhất.

::hint
**Kiến thức:** điểm dừng của $S(a,b)$ cho hệ phương trình chuẩn.

**Gợi ý các bước:**
1. $S'_a=0$ và $S'_b=0$ cho $a\sum x_i^2+b\sum x_i=\sum x_iy_i$ và $a\sum x_i+3b=\sum y_i$.
2. Tính các tổng rồi giải hệ.

::solution
Ta có $S'_a=-2\sum x_i\left(y_i-ax_i-b\right)$ và $S'_b=-2\sum\left(y_i-ax_i-b\right)$. Cho hai đạo hàm bằng $0$:
$$a\sum x_i^2+b\sum x_i=\sum x_iy_i,\qquad a\sum x_i+3b=\sum y_i.$$

Với số liệu đã cho: $\sum x_i=6$, $\sum y_i=10$, $\sum x_i^2=14$, $\sum x_iy_i=2+6+15=23$. Hệ trở thành
$$14a+6b=23,\qquad6a+3b=10.$$
Nhân phương trình sau với $2$ rồi trừ: $2a=3$, nên $a=1{,}5$ và $b=\dfrac{10-9}{3}=\dfrac13$.

$S$ là tổng các bình phương nên có $A=S''_{aa}=2\sum x_i^2=28>0$ và $\Delta=28\cdot6-12^2=24>0$; điểm dừng là cực tiểu.

Vậy đường thẳng khớp nhất là $y=1{,}5x+\dfrac13$. Đây chính là cách máy tính cầm tay và bảng tính vẽ "đường xu hướng".

**Đáp số.** $y=1{,}5x+\dfrac13$.
:::

:::exercise Thử thách
Chứng minh rằng trong các tam giác có cùng chu vi $2p$, tam giác đều có diện tích lớn nhất.

::hint
**Kiến thức:** công thức Heron $S=\sqrt{p(p-a)(p-b)(p-c)}$; kết quả của bài tìm giá trị lớn nhất của $xyz$.

**Gợi ý các bước:**
1. Đặt $x=p-a$, $y=p-b$, $z=p-c$; chứng tỏ $x,y,z>0$ và $x+y+z=p$.
2. Tìm giá trị lớn nhất của $xyz$.

::solution
Đặt $x=p-a$, $y=p-b$, $z=p-c$. Theo bất đẳng thức tam giác, $a<b+c$, nên $2a<a+b+c=2p$, tức là $x>0$; tương tự $y,z>0$. Ngoài ra $x+y+z=3p-2p=p$.

Theo công thức Heron, $S^2=p\cdot xyz$, nên $S$ lớn nhất khi $xyz$ lớn nhất với ràng buộc $x+y+z=p$. Làm như bài trước bằng phương pháp Lagrange, ta được $x=y=z=\dfrac p3$.

Khi đó $a=b=c=\dfrac{2p}{3}$, tức là tam giác đều, với diện tích lớn nhất $S=\sqrt{p\cdot\dfrac{p^3}{27}}=\dfrac{p^2}{3\sqrt3}$.

**Đáp số.** Đã chứng minh; diện tích lớn nhất là $\dfrac{p^2}{3\sqrt3}$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Điểm $M_0$ là điểm dừng của $f(x,y)$ khi
A. $f(M_0)=0$.
B. $f''_{xx}(M_0)=0$.
C. $f'_x(M_0)=f'_y(M_0)=0$.
D. $f'_x(M_0)=f'_y(M_0)$.
::key C
Điểm dừng là nơi cả hai đạo hàm riêng cấp một bằng $0$.

::mc TH
Với $f(x,y)=x^2-y^2$, điểm $(0;0)$ là
A. điểm yên ngựa.
B. điểm cực tiểu.
C. điểm cực đại.
D. không phải điểm dừng.
::key A
$A=2$, $B=0$, $C=-2$, nên $\Delta=-4<0$. Mặt $z=x^2-y^2$ chính là hình yên ngựa.

::mc TH
Điểm dừng của $f(x,y)=x^2+y^2-4x+2y$ là
A. $(4;-2)$.
B. $(-2;1)$.
C. $(2;1)$.
D. $(2;-1)$.
::key D
$2x-4=0$ và $2y+2=0$ cho $(2;-1)$.

::mc VD
Giá trị lớn nhất của $xy$ với $x+y=8$ và $x,y>0$ là
A. $8$.
B. $16$.
C. $32$.
D. $64$.
::key B
$x=y=4$ cho $xy=16$.

::tf NB TH TH VD
Cho $f(x,y)=x^2+3y^2$. Xét tính đúng sai của các mệnh đề sau:
a) $(0;0)$ là điểm dừng của $f$.
b) Tại $(0;0)$, $\Delta=AC-B^2=6$.
c) $(0;0)$ là điểm cực tiểu của $f$.
d) $f$ có giá trị lớn nhất trên $\mathbb{R}^2$.
::key Đ S Đ S
a) Đúng. b) Sai: $A=2$, $C=6$, $B=0$, nên $\Delta=12$. c) Đúng: $\Delta>0$, $A>0$. d) Sai: $f$ tăng vô hạn khi đi xa gốc.

::sa TH
Tìm giá trị nhỏ nhất của $f(x,y)=x^2+y^2-2x-4y+10$.
::key 5
$f=(x-1)^2+(y-2)^2+5$, nhỏ nhất bằng $5$ tại $(1;2)$.

::sa VD
Một hộp quà hình hộp chữ nhật được buộc nơ, và tổng chiều dài, chiều rộng, chiều cao của hộp là $30$ cm. Thể tích lớn nhất của hộp là bao nhiêu cm$^3$?
::key 1000
Giá trị lớn nhất của $xyz$ với $x+y+z=30$ đạt khi $x=y=z=10$, bằng $1000$ cm$^3$.
:::
