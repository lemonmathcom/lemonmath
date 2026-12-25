---
title: Hệ bất phương trình bậc nhất hai ẩn
description: Tìm miền nghiệm của hệ bất phương trình như giao của các nửa mặt phẳng, xác định các đỉnh và dùng chúng để tìm giá trị lớn nhất, nhỏ nhất.
minutes: 30
---

:::goals
- Kiểm tra một cặp số có là nghiệm của hệ bất phương trình bậc nhất hai ẩn hay không.
- Biểu diễn miền nghiệm của hệ là giao của các nửa mặt phẳng và tìm các đỉnh của miền đa giác.
- Tìm giá trị lớn nhất, nhỏ nhất của $ax+by$ trên miền đa giác bằng cách so sánh giá trị tại các đỉnh.
- Giải một bài toán sản xuất hoặc khẩu phần ăn đơn giản với hai ẩn.
:::

:::guess
Một xưởng làm hai loại hàng. Loại A lãi $3$ triệu đồng, cần $2$ giờ máy; loại B lãi $2$ triệu đồng, cần $1$ giờ máy. Mỗi ngày có $10$ giờ máy và nguyên liệu đủ cho tổng cộng $8$ sản phẩm. Lãi nhiều nhất khi làm toàn loại A, toàn loại B, hay mỗi loại một ít?
::reveal
Mỗi loại một ít: $2$ sản phẩm A và $6$ sản phẩm B cho lãi $3\cdot 2+2\cdot 6=18$ triệu đồng, nhiều hơn làm toàn A ($5$ sản phẩm, $15$ triệu đồng) hay toàn B ($8$ sản phẩm, $16$ triệu đồng). Lời giải tốt nhất nằm ở một "góc" của miền nghiệm, và bài này chỉ cho bạn cách tìm góc đó.
:::

Câu lạc bộ thủ công của trường làm vòng tay và dây chuyền để bán gây quỹ. Mỗi ngày câu lạc bộ có $10$ đơn vị hạt cườm và $8$ giờ công. Một vòng tay cần $2$ đơn vị hạt cườm và $1$ giờ công; một dây chuyền cần $1$ đơn vị hạt cườm và $2$ giờ công. Mỗi vòng tay lãi $30$ nghìn đồng, mỗi dây chuyền lãi $40$ nghìn đồng. Nên làm bao nhiêu chiếc mỗi loại để lãi nhiều nhất?

Làm thêm vòng tay thì nhanh hết hạt cườm, còn làm thêm dây chuyền thì nhanh hết giờ công. Bạn cần tính đến **cả hai** giới hạn **cùng một lúc**. Ta sẽ viết mỗi giới hạn thành một bất phương trình rồi tìm những phương án thoả mãn cả hệ. Trong số đó, phương án nào cho lãi cao nhất?

## Hệ bất phương trình và miền nghiệm

### Thử vài phương án

Trước khi học quy tắc nào, ta cứ thử như một người trong câu lạc bộ sẽ làm. Gọi $x$ là số vòng tay, $y$ là số dây chuyền làm trong một ngày. Hạt cườm dùng hết $2x+y$ đơn vị, giờ công dùng hết $x+2y$ giờ. Thử vài phương án xem sao:

| Phương án $(x; y)$ | Hạt cườm $2x+y\le 10$? | Giờ công $x+2y\le 8$? | Làm được? |
|---|---|---|---|
| $(4; 2)$ | $10$: có | $8$: có | có |
| $(5; 1)$ | $11$: không | $7$: có | không |
| $(2; 3)$ | $7$: có | $8$: có | có |
| $(3; 3)$ | $9$: có | $9$: không | không |

Vì sao bảng trên loại hai phương án $(5; 1)$ và $(3; 3)$? Phương án đầu đủ giờ công nhưng thiếu hạt cườm. Phương án sau đủ hạt cườm nhưng thiếu giờ công. Muốn thực hiện được, phương án phải thoả mãn **tất cả** các điều kiện của hệ.

:::definition Hệ bất phương trình bậc nhất hai ẩn
**Hệ bất phương trình bậc nhất hai ẩn** gồm hai hay nhiều bất phương trình bậc nhất với cùng hai ẩn $x, y$.

Một **nghiệm** của hệ là cặp số $(x_0; y_0)$ thoả mãn **mọi** bất phương trình của hệ. Tập hợp các điểm có toạ độ là nghiệm của hệ là **miền nghiệm** của hệ.
:::

Bạn đã biết mỗi bất phương trình cho một nửa mặt phẳng (xem lại bài [Bất phương trình bậc nhất hai ẩn](lesson:linear-inequality-two-variables) nếu cần). Một điểm thuộc miền nghiệm của hệ khi nó nằm trong **mọi** nửa mặt phẳng ấy, không sót cái nào. Nói gọn lại: miền nghiệm của hệ là **giao** của các miền nghiệm của từng bất phương trình.

Phần chung ấy thường có dạng một đa giác. Các góc của nó gọi là **đỉnh**; mỗi đỉnh là chỗ hai đường thẳng biên cắt nhau. Lát nữa ta sẽ thấy các đỉnh quan trọng thế nào. Còn bây giờ, ta tập việc nhỏ nhất trước: kiểm tra một cặp số có là nghiệm hay không.

:::example Kiểm tra nghiệm của hệ
Cặp nào trong $(2; 1)$, $(4; 1)$, $(0; 5)$, $(2; 3)$ là nghiệm của hệ
$$\begin{cases} x-y\le 2\\ x+2y\le 8 \end{cases}?$$

**Lời giải.** Ta thay từng cặp vào cả hai bất phương trình; chỉ cần một bất phương trình sai là cặp đó bị loại:

$$\begin{aligned} (2; 1)&:\ 2-1=1\le 2,\quad 2+2=4\le 8 &&\text{(cả hai đúng)},\\ (4; 1)&:\ 4-1=3\le 2 &&\text{(sai)},\\ (0; 5)&:\ 0-5=-5\le 2,\quad 0+10=10\le 8 &&\text{(bất phương trình thứ hai sai)},\\ (2; 3)&:\ 2-3=-1\le 2,\quad 2+6=8\le 8 &&\text{(cả hai đúng)}. \end{aligned}$$

Vậy $(2; 1)$ và $(2; 3)$ là nghiệm của hệ; $(4; 1)$ và $(0; 5)$ không là nghiệm.
:::

Kiểm tra từng điểm thì được, nhưng miền nghiệm có vô số điểm. Muốn thấy hết, ta vẽ nó ra. Ví dụ sau có bốn bất phương trình, ta xử lí lần lượt từng cái.

:::example Vẽ miền nghiệm và tìm các đỉnh
Biểu diễn miền nghiệm của hệ
$$\begin{cases} x\ge 0\\ y\ge 0\\ x+y\le 4\\ x\le 3 \end{cases}$$
và tìm các đỉnh của nó.

**Lời giải.** Ta xác định từng nửa mặt phẳng rồi lấy phần chung.
- $x\ge 0$: bên phải trục tung; $y\ge 0$: phía trên trục hoành.
- $x+y\le 4$: thử $O$ được $0\le 4$ đúng, nên lấy phía chứa $O$ của đường thẳng $x+y=4$.
- $x\le 3$: bên trái đường thẳng đứng $x=3$.

Các đỉnh là giao điểm của từng cặp đường biên kề nhau:

$$\begin{aligned} x=0,\ y=0 &\Rightarrow (0; 0),\\ y=0,\ x=3 &\Rightarrow (3; 0),\\ x=3,\ x+y=4 &\Rightarrow y=1,\ \text{được } (3; 1),\\ x=0,\ x+y=4 &\Rightarrow y=4,\ \text{được } (0; 4). \end{aligned}$$

Vậy miền nghiệm là tứ giác có các đỉnh $(0; 0)$, $(3; 0)$, $(3; 1)$, $(0; 4)$, kể cả các cạnh.
:::

:::graph Miền nghiệm của hệ ở Ví dụ 2
drag: system
alt: Một tứ giác được tô màu có các đỉnh (0; 0), (3; 0), (3; 1) và (0; 4)
x: -1..6
y: -1..6
region: x >= 0
region: y >= 0
region: x + y <= 4
region: x <= 3
point: (0, 0) "(0; 0)" below-left
point: (3, 0) "(3; 0)" below-right
point: (3, 1) "(3; 1)" right
point: (0, 4) "(0; 4)" left
:::

Ở ví dụ trên, các đỉnh gần như đọc ngay được trên hình vì nhiều đường biên nằm dọc hoặc ngang. Khi hai đường biên đều xiên thì nhìn hình khó đoán chính xác, nên ta giải một hệ hai phương trình cho chắc.

:::example Đỉnh là nghiệm của hệ hai phương trình
Tìm các đỉnh của miền nghiệm của hệ
$$\begin{cases} x+y\le 5\\ x-y\ge -1\\ y\ge 1 \end{cases}$$

**Lời giải.** Miền nghiệm là một tam giác, mỗi đỉnh là giao của hai trong ba đường biên. Thay $y=1$ vào hai đường còn lại:

$$x+1=5\Rightarrow x=4,\qquad x-1=-1\Rightarrow x=0.$$

Ta được hai đỉnh $(4; 1)$ và $(0; 1)$. Đỉnh thứ ba là giao của $x+y=5$ và $x-y=-1$. Cộng vế theo vế:

$$2x=4\Rightarrow x=2,\qquad y=5-2=3.$$

Vậy miền nghiệm là tam giác có các đỉnh $(0; 1)$, $(4; 1)$, $(2; 3)$.

**Kiểm tra.** Đỉnh $(2; 3)$ thoả mãn bất phương trình còn lại: $y=3\ge 1$, đúng.
:::

:::graph Miền nghiệm của hệ ở Ví dụ 3
alt: Một tam giác được tô màu có các đỉnh (0; 1), (4; 1) và (2; 3)
x: -2..6
y: -1..5
region: x + y <= 5
region: x - y >= -1
region: y >= 1
point: (0, 1) "(0; 1)" below-left
point: (4, 1) "(4; 1)" below-right
point: (2, 3) "(2; 3)" above
:::

:::warning Những lỗi thường gặp
Ba chỗ dưới đây nhiều bạn hay vấp, nhất là khi làm vội.
- **Sai:** tô riêng từng bất phương trình rồi lấy mọi chỗ có tô màu. **Vì sao sai:** làm thế là lấy *hợp*, không phải giao; điểm $(0; 5)$ ở Ví dụ 1 thoả mãn bất phương trình thứ nhất nhưng không là nghiệm của hệ. **Đúng:** chỉ lấy phần chung (*giao*) của tất cả các nửa mặt phẳng.
- **Sai:** quên các điều kiện $x\ge 0$, $y\ge 0$ trong bài toán thực tế. **Vì sao sai:** chẳng ai làm ra được $-2$ chiếc vòng tay. **Đúng:** luôn thêm các điều kiện tự nhiên của ẩn, dù đề không viết ra.
- **Sai:** coi mọi giao điểm của hai đường biên là đỉnh. **Vì sao sai:** ở Ví dụ 2, đường $x+y=4$ cắt trục hoành tại $(4; 0)$, nhưng $4\le 3$ sai nên $(4; 0)$ nằm ngoài miền. **Đúng:** tìm được giao điểm rồi thì thử lại nó vào mọi bất phương trình còn lại.
:::

## Tối ưu trên miền đa giác

Giờ ta quay lại câu lạc bộ thủ công. Tiền lãi là $F=30x+40y$ (nghìn đồng). Tại $(2; 3)$ lãi $180$, tại $(4; 2)$ lãi $200$. Nhưng miền nghiệm có vô số điểm, thử hết là không thể. Vậy làm sao biết điểm nào cho $F$ lớn nhất?

**Vì sao chỉ cần xét các đỉnh?** Bạn hình dung thế này. Với mỗi số $k$, các điểm có $30x+40y=k$ nằm trên một đường thẳng, và khi $k$ thay đổi, các đường thẳng ấy luôn song song với nhau. Tăng $k$ giống như đẩy một cây thước trượt dần về một phía. Đẩy mãi, chỗ cuối cùng cây thước còn chạm vào đa giác chính là một đỉnh (hoặc cả một cạnh; khi đó hai đỉnh của cạnh cho cùng một giá trị). Vì thế ta không cần thử vô số điểm, chỉ cần thử vài đỉnh.

:::theorem Quy tắc đỉnh
Nếu miền nghiệm của một hệ bất phương trình bậc nhất hai ẩn là một đa giác thì biểu thức $F=ax+by$ đạt giá trị lớn nhất và giá trị nhỏ nhất trên miền đó tại các **đỉnh** của đa giác.
:::

Cách làm vì thế gọn gàng: (1) tìm các đỉnh, (2) tính $F$ tại từng đỉnh, (3) so sánh. Bài toán của câu lạc bộ có khá nhiều dữ kiện, nên ta đi chậm theo bốn bước để không bỏ sót.

:::example Nên làm bao nhiêu chiếc mỗi loại?
Giải bài toán câu lạc bộ thủ công ở đầu bài.

**Lời giải.**

*Hiểu đề.* Ẩn là số vòng tay $x$ và số dây chuyền $y$ mỗi ngày. Giới hạn: hạt cườm $10$ đơn vị, giờ công $8$ giờ. Cần lãi $F=30x+40y$ lớn nhất.

*Tìm cách giải.* Lập hệ, tìm các đỉnh của miền nghiệm, rồi tính $F$ tại từng đỉnh.

*Giải.* Hệ điều kiện là
$$\begin{cases} 2x+y\le 10\\ x+2y\le 8\\ x\ge 0,\ y\ge 0. \end{cases}$$
Ba đỉnh nằm trên các trục: $(0; 0)$, $(5; 0)$ (thay $y=0$ vào $2x+y=10$), $(0; 4)$ (thay $x=0$ vào $x+2y=8$). Đỉnh thứ tư là giao của hai đường xiên. Từ $2x+y=10$ ta có $y=10-2x$; thế vào phương trình kia:
$$x+2(10-2x)=8\iff -3x=-12\iff x=4,\qquad y=10-8=2.$$
Giá trị của $F$ tại các đỉnh:
$$F(0; 0)=0,\quad F(5; 0)=150,\quad F(0; 4)=160,\quad F(4; 2)=120+80=200.$$

*Nhìn lại.* Đỉnh $(4; 2)$ dùng vừa hết cả hạt cườm ($8+2=10$) lẫn giờ công ($4+4=8$), hợp lí với một phương án tốt nhất.

Vậy mỗi ngày câu lạc bộ nên làm $4$ vòng tay và $2$ dây chuyền, lãi lớn nhất $200$ nghìn đồng.
:::

:::graph Miền nghiệm của bài toán câu lạc bộ
alt: Một tứ giác được tô màu có các đỉnh (0; 0), (5; 0), (4; 2) và (0; 4)
x: -1..7
y: -1..6
region: 2x + y <= 10
region: x + 2y <= 8
region: x >= 0
region: y >= 0
point: (0, 0) "(0; 0)" below-left
point: (5, 0) "(5; 0)" below
point: (4, 2) "(4; 2)" above-right
point: (0, 4) "(0; 4)" left
:::

Quy tắc đỉnh không chỉ giúp tìm lãi cao nhất. Khi cần tìm giá trị **nhỏ nhất**, chẳng hạn chi phí thấp nhất, ta làm y như vậy, chỉ khác là chọn đỉnh cho giá trị bé nhất.

:::example Khẩu phần ăn rẻ nhất
Một bữa ăn dùng $x$ suất món A và $y$ suất món B. Bữa ăn cần ít nhất $6$ đơn vị chất đạm ($2x+y\ge 6$) và ít nhất $6$ đơn vị chất xơ ($x+2y\ge 6$); mỗi món dùng tối đa $5$ suất. Một suất món A giá $3$ nghìn đồng, một suất món B giá $4$ nghìn đồng. Tìm khẩu phần có chi phí thấp nhất.

**Lời giải.** Chi phí là $F=3x+4y$, cần tìm giá trị nhỏ nhất trên miền nghiệm của hệ $2x+y\ge 6$, $x+2y\ge 6$, $x\le 5$, $y\le 5$. Tìm bốn đỉnh; với đỉnh đầu, trừ vế theo vế hai phương trình:

$$\begin{aligned} 2x+y=6,\ x+2y=6 &\Rightarrow x-y=0\Rightarrow (2; 2),\\ 2x+y=6,\ y=5 &\Rightarrow x=0{,}5\Rightarrow (0{,}5; 5),\\ x+2y=6,\ x=5 &\Rightarrow y=0{,}5\Rightarrow (5; 0{,}5),\\ x=5,\ y=5 &\Rightarrow (5; 5). \end{aligned}$$

Giá trị của $F$:

$$F(2; 2)=14,\quad F(0{,}5; 5)=21{,}5,\quad F(5; 0{,}5)=17,\quad F(5; 5)=35.$$

Vậy chi phí thấp nhất là $14$ nghìn đồng, khi dùng $2$ suất món A và $2$ suất món B.
:::

:::graph Miền nghiệm của bài toán khẩu phần
alt: Một tứ giác được tô màu có các đỉnh (2; 2), (0,5; 5), (5; 5) và (5; 0,5)
x: -1..7
y: -1..7
region: 2x + y >= 6
region: x + 2y >= 6
region: x <= 5
region: y <= 5
point: (2, 2) "(2; 2)" below-left
point: (0.5, 5) "(0,5; 5)" above-left
point: (5, 5) "(5; 5)" above-right
point: (5, 0.5) "(5; 0,5)" below-right
:::

## Thuật ngữ

:::terms
- hệ bất phương trình bậc nhất hai ẩn | system of linear inequalities in two variables
- nghiệm của hệ | solution of a system
- miền nghiệm | solution region
- giao của các nửa mặt phẳng | intersection of half-planes
- miền đa giác | polygon region
- đỉnh | vertex
- biểu thức cần tối ưu | objective expression
- giá trị lớn nhất / nhỏ nhất | maximum / minimum
:::

## Tóm tắt

- Nghiệm của hệ thoả mãn **mọi** bất phương trình; miền nghiệm là **giao** của các nửa mặt phẳng.
- Kiểm tra một cặp số: thay vào từng bất phương trình, một cái sai là loại.
- Đỉnh = giao điểm của hai đường biên, và phải thoả mãn mọi bất phương trình còn lại. Hai đường xiên: giải hệ hai phương trình.
- Trên miền đa giác, $F=ax+by$ đạt lớn nhất và nhỏ nhất tại các đỉnh: tính $F$ ở từng đỉnh rồi so sánh.
- Bài toán thực tế: đặt ẩn, thêm $x\ge 0$, $y\ge 0$, trả lời bằng câu có đơn vị.

Miền nghiệm là phần chung của các miền thoả mãn từng bất phương trình. Với bài toán của câu lạc bộ, ta so sánh tiền lãi tại bốn đỉnh của miền này. Làm $4$ vòng tay và $2$ dây chuyền cho lãi cao nhất.

## Luyện tập

**Gợi ý cho bài đầu.** Nếu một cặp số thoả mãn bất phương trình đầu tiên, bạn còn phải kiểm tra điều gì trước khi kết luận cặp số đó là nghiệm của hệ?

:::exercise
Cặp nào trong $(2; 1)$, $(0; 0)$, $(5; 1)$ là nghiệm của hệ $\begin{cases} x+y\ge 2\\ x-y\le 3 \end{cases}$?

::hint
**Kiến thức:** nghiệm của hệ phải thoả mãn mọi bất phương trình của hệ.

**Gợi ý các bước:**
1. Tính $x+y$ và $x-y$ cho từng cặp.
2. Loại cặp nào làm sai ít nhất một bất phương trình.

::solution
Một cặp số $(x; y)$ là nghiệm của hệ bất phương trình khi nó thoả mãn đồng thời cả hai bất phương trình của hệ. Ta thay toạ độ từng cặp số vào hai bất phương trình $x+y\ge2$ và $x-y\le3$.

Với $(2; 1)$: $x+y=3\ge2$ (đúng) và $x-y=1\le3$ (đúng). Cả hai bất phương trình đều đúng.

Với $(0; 0)$: $x+y=0\ge2$ là sai. Cặp này không thoả mãn bất phương trình thứ nhất.

Với $(5; 1)$: $x+y=6\ge2$ (đúng) nhưng $x-y=4\le3$ là sai. Cặp này không thoả mãn bất phương trình thứ hai.

Vậy trong ba cặp đã cho, chỉ có $(2; 1)$ là nghiệm của hệ.

**Đáp số.** Chỉ có $(2; 1)$.
:::

:::exercise
Hệ $\begin{cases} x+y\le 1\\ x+y\ge 3 \end{cases}$ có nghiệm không? Giải thích.

::hint
**Kiến thức:** miền nghiệm của hệ là giao của các nửa mặt phẳng; giao có thể rỗng.

**Gợi ý các bước:**
1. Giả sử có cặp $(x; y)$ là nghiệm, viết điều kiện cho tổng $x+y$.
2. Xem điều kiện đó có thể xảy ra không.

::solution
Giả sử hệ có nghiệm $(x; y)$. Khi đó $(x; y)$ thoả mãn đồng thời $x+y\le1$ và $x+y\ge3$, tức là
$$3\le x+y\le1.$$

Điều này vô lí vì $3>1$. Do đó không tồn tại cặp $(x; y)$ nào thoả mãn cả hai bất phương trình.

Về mặt hình học: hai đường biên $x+y=1$ và $x+y=3$ song song với nhau; nửa mặt phẳng $x+y\le1$ và nửa mặt phẳng $x+y\ge3$ nằm về hai phía khác nhau của hai đường thẳng đó nên không có điểm chung.

Vậy hệ bất phương trình vô nghiệm (miền nghiệm là tập rỗng).

**Đáp số.** Hệ vô nghiệm (miền nghiệm rỗng).
:::

:::exercise
Miền nghiệm của hệ $1\le x\le 4$, $0\le y\le 3$ là một hình chữ nhật. Nêu các đỉnh và tìm giá trị lớn nhất, nhỏ nhất của $F=2x+y$ trên miền đó.

::hint
**Kiến thức:** quy tắc đỉnh.

**Gợi ý các bước:**
1. Các đỉnh có hoành độ $1$ hoặc $4$, tung độ $0$ hoặc $3$.
2. Tính $F$ tại bốn đỉnh.

::solution
Miền nghiệm của hệ $1\le x\le4$, $0\le y\le3$ là hình chữ nhật được giới hạn bởi các đường thẳng $x=1$, $x=4$, $y=0$, $y=3$. Bốn đỉnh của nó là $(1; 0)$, $(4; 0)$, $(4; 3)$, $(1; 3)$.

Hàm số bậc nhất $F=2x+y$ đạt giá trị lớn nhất và giá trị nhỏ nhất trên miền đa giác này tại các đỉnh của nó. Ta tính $F$ tại từng đỉnh:
$$\begin{aligned} F(1; 0)&=2\cdot1+0=2,\\ F(4; 0)&=2\cdot4+0=8,\\ F(4; 3)&=2\cdot4+3=11,\\ F(1; 3)&=2\cdot1+3=5. \end{aligned}$$

So sánh bốn giá trị $2$, $8$, $11$, $5$, ta thấy giá trị lớn nhất là $11$ và giá trị nhỏ nhất là $2$.

Vậy $F$ đạt giá trị lớn nhất bằng $11$ tại $(4; 3)$ và giá trị nhỏ nhất bằng $2$ tại $(1; 0)$.

**Đáp số.** Lớn nhất $11$ tại $(4; 3)$; nhỏ nhất $2$ tại $(1; 0)$.
:::

:::exercise
Tìm các đỉnh của miền nghiệm của hệ $x\ge 0$, $y\ge 0$, $x+y\le 6$, $x+3y\le 12$, rồi tìm giá trị lớn nhất của $F=5x+4y$ trên miền đó.

::hint
**Kiến thức:** đỉnh là giao của hai đường biên thoả mãn mọi bất phương trình còn lại.

**Gợi ý các bước:**
1. Tìm các đỉnh trên hai trục.
2. Giải hệ $x+y=6$, $x+3y=12$ để được đỉnh thứ tư.
3. Tính $F$ tại các đỉnh.

::solution
Miền nghiệm của hệ $x\ge0$, $y\ge0$, $x+y\le6$, $x+3y\le12$ là một đa giác; ta tìm các đỉnh của nó.

Trên trục $Ox$ ($y=0$): các bất phương trình cho $x\le6$ và $x\le12$, nên $x\le6$. Ta có các đỉnh $(0; 0)$ và $(6; 0)$.

Trên trục $Oy$ ($x=0$): các bất phương trình cho $y\le6$ và $3y\le12$, tức là $y\le4$, nên $y\le4$. Ta có đỉnh $(0; 4)$.

Giao điểm của hai đường $x+y=6$ và $x+3y=12$: trừ vế theo vế hai phương trình, ta được $2y=6$, suy ra $y=3$, rồi $x=6-3=3$. Điểm $(3; 3)$ có $x\ge0$, $y\ge0$ nên là đỉnh của miền nghiệm.

Vậy miền nghiệm là tứ giác có các đỉnh $(0; 0)$, $(6; 0)$, $(3; 3)$, $(0; 4)$.

Hàm số $F=5x+4y$ đạt giá trị lớn nhất tại một đỉnh. Ta tính:
$$F(0; 0)=0,\quad F(6; 0)=30,\quad F(0; 4)=16,\quad F(3; 3)=15+12=27.$$

Giá trị lớn nhất trong các số $0$, $30$, $16$, $27$ là $30$.

Vậy các đỉnh của miền nghiệm là $(0; 0)$, $(6; 0)$, $(3; 3)$, $(0; 4)$ và giá trị lớn nhất của $F$ là $30$, đạt tại $(6; 0)$.

**Đáp số.** Các đỉnh $(0; 0)$, $(6; 0)$, $(3; 3)$, $(0; 4)$; giá trị lớn nhất của $F$ là $30$, tại $(6; 0)$.
:::

:::exercise
Cho hệ $\begin{cases} x\ge 0,\ y\ge 0\\ 2x+y\le 8\\ y\le 4 \end{cases}$ có miền nghiệm $D$. Mỗi khẳng định sau đúng hay sai?

a) Cặp $(1; 5)$ là một nghiệm của hệ.

b) $D$ là một tứ giác, trong đó có đỉnh $(2; 4)$.

c) Giá trị lớn nhất của $x+y$ trên $D$ bằng $6$.

d) Giá trị nhỏ nhất của $x-y$ trên $D$ bằng $-2$.

::hint
**Kiến thức:** nghiệm của hệ thoả mãn mọi bất phương trình; quy tắc đỉnh.

**Gợi ý các bước:**
1. Thay $(1; 5)$ vào từng bất phương trình.
2. Tìm các đỉnh: hai đỉnh trên trục, giao của $y=4$ với trục tung, giao của $y=4$ với $2x+y=8$.
3. Tính $x+y$ và $x-y$ tại mọi đỉnh.

::solution
Trước hết ta tìm các đỉnh của miền nghiệm $D$ của hệ $x\ge0$, $y\ge0$, $2x+y\le8$, $y\le4$.

Trên trục $Ox$ ($y=0$): $2x\le8$ nên $x\le4$; ta có các đỉnh $(0; 0)$ và $(4; 0)$. Đường $y=4$ cắt đường $2x+y=8$ tại $2x+4=8$, tức là $x=2$; ta có đỉnh $(2; 4)$. Đường $y=4$ cắt trục $Oy$ tại $(0; 4)$ (điểm này thoả mãn $2\cdot0+4=4\le8$), đó là đỉnh còn lại. Vậy $D$ có bốn đỉnh $(0; 0)$, $(4; 0)$, $(2; 4)$, $(0; 4)$.

a) **Sai.** Với cặp $(1; 5)$, bất phương trình $y\le4$ trở thành $5\le4$, sai. Vậy $(1; 5)$ không phải là nghiệm của hệ.

b) **Đúng.** Theo trên, $D$ có bốn đỉnh $(0; 0)$, $(4; 0)$, $(2; 4)$, $(0; 4)$ nên là một tứ giác; đỉnh $(2; 4)$ có được khi thay $y=4$ vào $2x+y=8$.

c) **Đúng.** Giá trị lớn nhất của $x+y$ đạt tại một đỉnh. Tại bốn đỉnh, $x+y$ lần lượt bằng $0$, $4$, $6$, $4$; số lớn nhất là $6$.

d) **Sai.** Giá trị nhỏ nhất của $x-y$ cũng đạt tại một đỉnh. Tại bốn đỉnh, $x-y$ lần lượt bằng $0$, $4$, $-2$, $-4$; số nhỏ nhất là $-4$ (tại $(0; 4)$), không phải $-2$.

Vậy các mệnh đề b), c) đúng; các mệnh đề a), d) sai.

**Đáp số.** a) Sai; b) Đúng; c) Đúng; d) Sai.
:::

:::exercise
Một quầy ăn của câu lạc bộ mỗi ngày bán $x$ bánh mì kẹp và $y$ cốc nước. Thời gian chuẩn bị cho phép tổng cộng nhiều nhất $30$ món ($x+y\le 30$), quầy chuẩn bị được nhiều nhất $20$ bánh và nhiều nhất $20$ cốc nước. Mỗi bánh lãi $4$ nghìn đồng, mỗi cốc nước lãi $3$ nghìn đồng. Tiền lãi lớn nhất trong một ngày là bao nhiêu nghìn đồng?

::hint
**Kiến thức:** quy tắc đỉnh; miền nghiệm ở đây là một ngũ giác.

**Gợi ý các bước:**
1. Viết hệ: $x\ge 0$, $y\ge 0$, $x+y\le 30$, $x\le 20$, $y\le 20$.
2. Tìm năm đỉnh (thay $x=20$, rồi $y=20$ vào $x+y=30$).
3. Tính $F=4x+3y$ tại từng đỉnh.

::solution
Gọi $x$ là số bánh mì kẹp và $y$ là số cốc nước bán trong một ngày. Các điều kiện là
$$x\ge0,\quad y\ge0,\quad x\le20,\quad y\le20,\quad x+y\le30.$$

Tiền lãi trong một ngày (đơn vị: nghìn đồng) là $F=4x+3y$. Ta cần tìm giá trị lớn nhất của $F$ trên miền nghiệm của hệ trên.

Miền nghiệm là ngũ giác có các đỉnh $(0; 0)$, $(20; 0)$, $(20; 10)$, $(10; 20)$, $(0; 20)$. Trong đó $(20; 10)$ là giao điểm của $x=20$ với $x+y=30$, còn $(10; 20)$ là giao điểm của $y=20$ với $x+y=30$.

Giá trị của $F$ tại các đỉnh:
$$\begin{aligned} F(0; 0)&=0,\\ F(20; 0)&=4\cdot20=80,\\ F(20; 10)&=4\cdot20+3\cdot10=110,\\ F(10; 20)&=4\cdot10+3\cdot20=100,\\ F(0; 20)&=3\cdot20=60. \end{aligned}$$

Giá trị lớn nhất là $110$, đạt tại $(20; 10)$. Toạ độ này là các số nguyên nên có thể thực hiện được.

Vậy tiền lãi lớn nhất trong một ngày là $110$ nghìn đồng, khi bán $20$ bánh mì kẹp và $10$ cốc nước.

**Đáp số.** $110$.
:::

:::exercise
Bác Hùng có $8$ ha đất để trồng ngô và đậu, và có $30$ triệu đồng để chi cho giống và phân bón. Mỗi ha ngô cần $5$ triệu đồng và lãi $4$ triệu đồng; mỗi ha đậu cần $3$ triệu đồng và lãi $3$ triệu đồng. Bác nên trồng bao nhiêu ha mỗi loại để lãi nhiều nhất?

::hint
**Kiến thức:** lập hệ từ các giới hạn (đất, tiền), rồi dùng quy tắc đỉnh.

**Gợi ý các bước:**
1. Gọi $x$ ha ngô, $y$ ha đậu; viết $x+y\le 8$, $5x+3y\le 30$, $x, y\ge 0$.
2. Tìm các đỉnh, trong đó có giao của $x+y=8$ và $5x+3y=30$.
3. Tính lãi $F=4x+3y$ tại từng đỉnh.

::solution
Gọi $x$ (ha) là diện tích trồng ngô và $y$ (ha) là diện tích trồng đậu. Các điều kiện là
$$x\ge0,\quad y\ge0,\quad x+y\le8\ \text{(diện tích đất)},\quad 5x+3y\le30\ \text{(vốn, triệu đồng)}.$$

Tiền lãi (đơn vị: triệu đồng) là $F=4x+3y$. Ta cần tìm giá trị lớn nhất của $F$ trên miền nghiệm của hệ.

Tìm các đỉnh của miền nghiệm. Trên trục $Ox$ ($y=0$): $x\le8$ và $5x\le30$ nên $x\le6$; ta có các đỉnh $(0; 0)$ và $(6; 0)$. Trên trục $Oy$ ($x=0$): $y\le8$ và $3y\le30$ nên $y\le8$; ta có đỉnh $(0; 8)$. Giao điểm của $x+y=8$ và $5x+3y=30$: thế $y=8-x$ vào phương trình thứ hai, ta được $5x+3(8-x)=30$, tức là $2x+24=30$, suy ra $x=3$ và $y=5$. Vậy miền nghiệm là tứ giác có các đỉnh $(0; 0)$, $(6; 0)$, $(3; 5)$, $(0; 8)$.

Giá trị của $F$ tại các đỉnh:
$$F(0; 0)=0,\quad F(6; 0)=24,\quad F(0; 8)=24,\quad F(3; 5)=12+15=27.$$

Giá trị lớn nhất là $27$, đạt tại $(3; 5)$.

Vậy bác Hùng nên trồng $3$ ha ngô và $5$ ha đậu, khi đó tiền lãi lớn nhất là $27$ triệu đồng.

**Đáp số.** Trồng $3$ ha ngô và $5$ ha đậu, lãi lớn nhất $27$ triệu đồng.
:::

:::exercise Thử thách
Viết một hệ bất phương trình bậc nhất hai ẩn có miền nghiệm là tam giác (kể cả cạnh) với các đỉnh $(0; 0)$, $(4; 0)$, $(0; 2)$.

::hint
**Kiến thức:** mỗi cạnh của tam giác nằm trên một đường biên; chọn chiều bằng một điểm bên trong tam giác.

**Gợi ý các bước:**
1. Hai cạnh nằm trên hai trục toạ độ.
2. Viết phương trình đường thẳng qua $(4; 0)$ và $(0; 2)$.
3. Thử gốc toạ độ để chọn dấu.

::solution
Miền nghiệm cần tìm là tam giác $OAB$ với $O(0; 0)$, $A(4; 0)$, $B(0; 2)$, kể cả các cạnh. Ta viết bất phương trình ứng với từng cạnh.

Cạnh $OA$ nằm trên trục $Ox$ ($y=0$) và cạnh $OB$ nằm trên trục $Oy$ ($x=0$). Tam giác nằm về phía $x$ dương và $y$ dương, nên ta có $x\ge0$ và $y\ge0$.

Cạnh $AB$ nằm trên đường thẳng đi qua $A(4; 0)$ và $B(0; 2)$. Phương trình đường thẳng theo đoạn chắn là $\dfrac{x}{4}+\dfrac{y}{2}=1$, tức là $x+2y=4$.

Gốc toạ độ $O(0; 0)$ nằm trong tam giác và thoả mãn $0+2\cdot0=0\le4$, nên nửa mặt phẳng chứa tam giác là $x+2y\le4$.

Vậy hệ bất phương trình cần tìm là $\begin{cases} x\ge0\\ y\ge0\\ x+2y\le4. \end{cases}$

**Đáp số.** $\begin{cases} x\ge0\\ y\ge0\\ x+2y\le4 \end{cases}$
:::

:::exercise Thử thách
Trên miền nghiệm của hệ $x\ge 0$, $y\ge 0$, $x+y\le 6$, $x+3y\le 12$, tìm giá trị lớn nhất và nhỏ nhất của $F=x-y$.

::hint
**Kiến thức:** quy tắc đỉnh dùng được cho cả hệ số âm.

**Gợi ý các bước:**
1. Dùng lại các đỉnh đã tìm ở bài 4.
2. Tính $x-y$ tại từng đỉnh.

::solution
Miền nghiệm của hệ $x\ge0$, $y\ge0$, $x+y\le6$, $x+3y\le12$ là tứ giác có các đỉnh $(0; 0)$, $(6; 0)$, $(3; 3)$, $(0; 4)$. (Đỉnh $(6; 0)$ và $(0; 4)$ nằm trên các trục toạ độ; đỉnh $(3; 3)$ là giao điểm của $x+y=6$ và $x+3y=12$.)

Hàm số bậc nhất $F=x-y$ đạt giá trị lớn nhất và nhỏ nhất trên miền này tại các đỉnh. Ta tính:
$$F(0; 0)=0,\quad F(6; 0)=6,\quad F(3; 3)=0,\quad F(0; 4)=-4.$$

So sánh các số $0$, $6$, $0$, $-4$, giá trị lớn nhất là $6$ và giá trị nhỏ nhất là $-4$.

Vậy $F$ đạt giá trị lớn nhất bằng $6$ tại $(6; 0)$ và giá trị nhỏ nhất bằng $-4$ tại $(0; 4)$.

**Đáp số.** Lớn nhất $6$ tại $(6; 0)$; nhỏ nhất $-4$ tại $(0; 4)$.
:::

:::exercise
(Ôn lại [Tập hợp và các phép toán trên tập hợp](lesson:sets-and-set-operations).) Gọi $D_1$ là miền nghiệm của $x+y\le 4$ và $D_2$ là miền nghiệm của $x-y\ge 0$. Mỗi điểm $A(1; 1)$, $B(1; 2)$, $C(3; 2)$, $E(0; 5)$ thuộc tập nào trong các tập $D_1\cap D_2$, $D_1\setminus D_2$, $D_2\setminus D_1$, hay không thuộc $D_1\cup D_2$?

::hint
**Kiến thức:** $D_1\cap D_2$ là miền nghiệm của hệ; $D_1\setminus D_2$ gồm các điểm thuộc $D_1$ nhưng không thuộc $D_2$.

**Gợi ý các bước:**
1. Với mỗi điểm, kiểm tra riêng $x+y\le 4$ và $x-y\ge 0$.
2. Ghép hai kết quả để chọn tập.

::solution
Điểm thuộc $D_1$ khi toạ độ thoả mãn $x+y\le4$; thuộc $D_2$ khi thoả mãn $x-y\ge0$. Ta thay toạ độ từng điểm vào hai bất phương trình.

Với $A(1; 1)$: $x+y=2\le4$ (đúng) và $x-y=0\ge0$ (đúng). Vậy $A\in D_1$ và $A\in D_2$, tức là $A\in D_1\cap D_2$.

Với $B(1; 2)$: $x+y=3\le4$ (đúng) và $x-y=-1\ge0$ (sai). Vậy $B\in D_1$ nhưng $B\notin D_2$, tức là $B\in D_1\setminus D_2$.

Với $C(3; 2)$: $x+y=5\le4$ (sai) và $x-y=1\ge0$ (đúng). Vậy $C\in D_2$ nhưng $C\notin D_1$, tức là $C\in D_2\setminus D_1$.

Với $E(0; 5)$: $x+y=5\le4$ (sai) và $x-y=-5\ge0$ (sai). Vậy $E$ không thuộc $D_1$ và không thuộc $D_2$, tức là $E\notin D_1\cup D_2$.

Vậy $A\in D_1\cap D_2$; $B\in D_1\setminus D_2$; $C\in D_2\setminus D_1$; $E\notin D_1\cup D_2$.

**Đáp số.** $A\in D_1\cap D_2$; $B\in D_1\setminus D_2$; $C\in D_2\setminus D_1$; $E\notin D_1\cup D_2$.
:::

## Kiểm tra mini

:::warmup
? Điểm $O(0;0)$ có thuộc miền nghiệm của hệ $x\ge0$, $y\ge0$, $x+y\le5$ không?
= Có: cả ba bất phương trình đều đúng với $x=y=0$.
? Điểm $(3;3)$ có thuộc miền nghiệm của hệ trên không?
= Không, vì $3+3=6>5$.
? Giá trị lớn nhất của $F=x+2y$ trên một đa giác miền nghiệm đạt ở đâu?
= Tại một đỉnh của đa giác: ta chỉ cần tính $F$ ở các đỉnh rồi so sánh.
:::

:::quiz
::mc NB
Hệ nào sau đây là hệ bất phương trình bậc nhất hai ẩn?
A. $\begin{cases} x+y\ge 1\\ x^2-y<2 \end{cases}$
B. $\begin{cases} 2x-y\le 3\\ x+5y>0 \end{cases}$
C. $\begin{cases} xy\ge 1\\ x-y<0 \end{cases}$
D. $\begin{cases} x+y=2\\ x-y>1 \end{cases}$
::key B
Cả hai bất phương trình ở B đều có dạng $ax+by<c$ (hoặc $\le$, $>$, $\ge$). Phương án A có $x^2$, C có tích $xy$, D có một phương trình chứ không phải bất phương trình.

::mc TH
Cặp số nào sau đây là nghiệm của hệ $\begin{cases} x+y\le 3\\ 2x-y>0 \end{cases}$?
A. $(1; 1)$.
B. $(0; 0)$.
C. $(2; 2)$.
D. $(1; 2)$.
::key A
$(1; 1)$: $2\le 3$ và $1>0$, cả hai đúng. $(0; 0)$ và $(1; 2)$ cho $2x-y=0$, không thoả dấu "$>$" chặt; $(2; 2)$ cho $x+y=4>3$.

::mc VD
Miền nghiệm của hệ $x\ge 0$, $y\ge 0$, $x+y\le 5$, $x\le 3$ là một tứ giác. Điểm nào sau đây **không** phải là đỉnh của tứ giác đó?
A. $(3; 2)$.
B. $(0; 5)$.
C. $(5; 0)$.
D. $(3; 0)$.
::key C
$(5; 0)$ là giao điểm của $x+y=5$ với trục $Ox$, nhưng $5\le 3$ sai nên điểm này nằm ngoài miền nghiệm. Các đỉnh là $(0; 0)$, $(3; 0)$, $(3; 2)$, $(0; 5)$.

::mc TH
Miền nghiệm của hệ $x\ge 0$, $y\ge 0$, $2x+y\le 8$, $x+3y\le 9$ là tứ giác có các đỉnh $(0; 0)$, $(4; 0)$, $(3; 2)$, $(0; 3)$. Giá trị lớn nhất của $F=x+2y$ trên miền đó là
A. $6$.
B. $7$.
C. $16$.
D. $4$.
::key B
Tại bốn đỉnh, $F$ bằng $0$, $4$, $7$, $6$; lớn nhất là $7$ tại $(3; 2)$. Số $16$ là $F(0; 8)$, nhưng $(0; 8)$ là giao của $2x+y=8$ với trục $Oy$ và không thoả $x+3y\le 9$.

::tf TH TH VD VD
Cho miền nghiệm $D$ của hệ $\begin{cases} x\ge 0,\ y\ge 0\\ x+y\le 4\\ y\le x+2 \end{cases}$
a) Cặp $(2; 1)$ là một nghiệm của hệ.
b) Điểm $(1; 3)$ là một đỉnh của $D$.
c) Giá trị lớn nhất của $x+2y$ trên $D$ là $8$.
d) Giá trị nhỏ nhất của $y-x$ trên $D$ là $-4$.
::key Đ Đ S Đ
Các đỉnh của $D$ là $(0; 0)$, $(4; 0)$, $(1; 3)$, $(0; 2)$. a) Đúng: $3\le 4$ và $1\le 4$. b) Đúng: giải $x+y=4$, $y=x+2$ được $x=1$, $y=3$. c) Sai: $x+2y$ tại các đỉnh là $0, 4, 7, 4$, lớn nhất là $7$. d) Đúng: $y-x$ tại các đỉnh là $0, -4, 2, 2$.

::sa VD
Có bao nhiêu cặp số nguyên $(x; y)$ thoả mãn hệ $x\ge 0$, $y\ge 0$, $x+y\le 3$?
::key 10
Với $x=0, 1, 2, 3$, số giá trị của $y$ lần lượt là $4, 3, 2, 1$. Tổng cộng $4+3+2+1=10$ cặp.

::sa VDC
Một tiệm bánh làm $x$ mẻ bánh mì và $y$ mẻ bánh ngọt mỗi ngày. Mỗi mẻ bánh mì cần $3$ kg bột và $1$ giờ lò; mỗi mẻ bánh ngọt cần $2$ kg bột và $2$ giờ lò. Mỗi ngày tiệm có $18$ kg bột và $10$ giờ lò. Mỗi mẻ bánh mì lãi $500$ nghìn đồng, mỗi mẻ bánh ngọt lãi $400$ nghìn đồng. Tiền lãi lớn nhất trong một ngày là bao nhiêu nghìn đồng?
::key 3200
Hệ: $3x+2y\le 18$, $x+2y\le 10$, $x, y\ge 0$, với các đỉnh $(0; 0)$, $(6; 0)$, $(4; 3)$, $(0; 5)$. Lãi $F=500x+400y$ tại các đỉnh là $0$, $3000$, $3200$, $2000$; lớn nhất là $3200$ nghìn đồng (làm $4$ mẻ bánh mì, $3$ mẻ bánh ngọt).
:::

:::quiz Tìm lỗi sai
::mc TH
Xét $x+y\le3,\ x-y>0,\ M(1,2)$.
Bước 1. $1+2=3$.
Bước 2. $1-2=-1$.
Bước 3. $-1>0$.
Bước 4. $3\le3$.
Lời giải trên sai từ bước nào?
A. Bước 1.
B. Bước 2.
C. Bước 3.
D. Bước 4.
::key C
Kiểm tra lại bằng nhận xét $1<2$.

Bước 3 sai. Viết đúng là $-1<0$.
:::

:::story
George Dantzig kể rằng hồi học ở Berkeley, có lần ông đến lớp muộn. Thấy hai bài toán trên bảng, ông chép lại, tưởng đó là bài tập về nhà. Vài hôm sau ông còn xin lỗi thầy vì làm hơi lâu. Mãi sau ông mới biết mình đã giải được hai vấn đề thống kê còn để ngỏ.

Có một công trình khác của Dantzig mà bạn có thể chạm tới ngay trên giấy kẻ ô. Năm 1947, ông phát triển phương pháp đơn hình để giải những bài toán quy hoạch tuyến tính. Một thử nghiệm thời đầu là tìm khẩu phần đáp ứng các yêu cầu dinh dưỡng với chi phí thấp nhất.

Hãy thử một phiên bản nhỏ do lớp mình đặt ra. Bạn có một tấm bìa và một buổi chiều để làm thiệp cùng nhãn sách. Mỗi chiếc thiệp cần nhiều bìa hơn một chiếc nhãn. Còn nhãn sách phải viết tên từng người nên tốn thời gian. Bạn muốn biết những phương án nào có thể làm xong.

Trên giấy, đánh dấu một điểm cho mỗi cặp số lượng thiệp và nhãn. Gạch đi những phương án cần quá nhiều bìa. Đổi màu bút, gạch đi những phương án vượt thời gian. Nhớ rằng bạn cần số nguyên vì chẳng ai nhận nửa tấm thiệp.

Bây giờ nhìn những chấm còn lại. Nếu lớp muốn tặng quà cho thật nhiều người, bạn sẽ thử chấm nào trước? Miền nghiệm của hệ bất phương trình vừa học giúp bạn biết chính xác nên tìm ở đâu.

<small>Nguồn · [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Dantzig_George/) · [Stanford University](https://msande.stanford.edu/timeline-mses-history)</small>
:::
