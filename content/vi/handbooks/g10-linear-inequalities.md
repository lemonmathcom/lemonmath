---
title: Bất phương trình bậc nhất hai ẩn
slug: bat-phuong-trinh-bac-nhat-hai-an-lop-10
grade: 10
chapter: linear-inequalities
description: Lí thuyết bất phương trình và hệ bất phương trình bậc nhất hai ẩn, bảy dạng toán có lời giải mẫu và bài luyện tập.
minutes: 140
---

:::goals
- Nhận biết bất phương trình và hệ bất phương trình bậc nhất hai ẩn, kiểm tra một cặp số có là nghiệm hay không.
- Xác định miền nghiệm của một bất phương trình: nửa mặt phẳng có bờ là đường thẳng nào, chứa hay không chứa điểm nào, có kể bờ hay không.
- Xác định miền nghiệm của một hệ và tìm toạ độ các đỉnh của miền đa giác nghiệm.
- Viết hệ bất phương trình nhận một tam giác hay một nửa mặt phẳng cho trước làm miền nghiệm.
- Tìm giá trị lớn nhất, giá trị nhỏ nhất của $F=ax+by$ trên miền đa giác bằng cách so sánh giá trị tại các đỉnh.
- Giải bài toán thực tế về sản xuất, khẩu phần, lợi nhuận bằng cách lập hệ bất phương trình.
:::

Một xưởng nhỏ làm hai loại sản phẩm, loại nào cũng tốn giờ máy và nguyên liệu, mà cả hai thứ ấy đều có hạn. Câu hỏi của chủ xưởng rất đời thường: mỗi ngày nên làm bao nhiêu chiếc mỗi loại để lãi nhiều nhất? Mỗi giới hạn "không vượt quá" là một bất phương trình bậc nhất hai ẩn, cả bộ giới hạn là một hệ, và câu trả lời nằm ở một trong vài "góc" của miền nghiệm.

Bạn đọc phần Kiến thức cần nhớ trước, dừng lại ở những dòng "vì sao". Sau đó đi qua từng dạng toán: đọc phương pháp, rồi theo dõi ví dụ mẫu thật chậm, nhất là cách trình bày. Cẩm nang không có hình vẽ, nên bạn hãy cầm sẵn giấy kẻ ô và tự phác miền nghiệm theo lời mô tả. Phần luyện tập thì làm ra giấy trước, chỉ mở gợi ý khi thật sự bí, và chỉ mở lời giải khi đã có đáp số của riêng mình.

## Kiến thức cần nhớ

### 1. Bất phương trình bậc nhất hai ẩn

:::definition Bất phương trình bậc nhất hai ẩn
**Bất phương trình bậc nhất hai ẩn** $x, y$ là bất phương trình có một trong các dạng
$$ax+by<c,\qquad ax+by>c,\qquad ax+by\le c,\qquad ax+by\ge c,$$
trong đó $a, b, c$ là các số thực đã cho, $a$ và $b$ không đồng thời bằng $0$.

Mỗi cặp số $(x_0; y_0)$ thoả mãn $ax_0+by_0<c$ (tương ứng $>, \le, \ge$) gọi là một **nghiệm** của bất phương trình.
:::

"Bậc nhất" nghĩa là mỗi ẩn chỉ có số mũ $1$, không có tích $xy$, không có ẩn ở mẫu hay dưới dấu căn. Một trong hai hệ số có thể bằng $0$: $3y\ge 2$ vẫn là bất phương trình bậc nhất hai ẩn. Nhớ rút gọn trước khi kết luận.

Nghiệm là một cặp **có thứ tự**: số đứng trước là giá trị của $x$, số đứng sau là giá trị của $y$. Một bất phương trình bậc nhất hai ẩn luôn có vô số nghiệm.

### 2. Miền nghiệm của bất phương trình

Trong mặt phẳng toạ độ $Oxy$, tập hợp các điểm có toạ độ là nghiệm của bất phương trình gọi là **miền nghiệm** của bất phương trình đó.

:::theorem Đường thẳng chia mặt phẳng
Đường thẳng $d: ax+by=c$ chia mặt phẳng toạ độ thành hai nửa mặt phẳng. Một trong hai nửa mặt phẳng ấy (không kể $d$) là miền nghiệm của $ax+by<c$, nửa còn lại (không kể $d$) là miền nghiệm của $ax+by>c$.

Miền nghiệm của $ax+by\le c$ (hoặc $ax+by\ge c$) là nửa mặt phẳng tương ứng **kể cả** đường thẳng $d$.
:::

Đường thẳng $d$ gọi là **bờ** của nửa mặt phẳng. Vì cả một nửa mặt phẳng cùng "đúng" hoặc cùng "sai", ta chỉ cần thử một điểm đại diện là biết cả nửa ấy.

:::definition Các bước xác định miền nghiệm của $ax+by<c$
1. Vẽ đường thẳng $d: ax+by=c$ (tìm hai điểm của nó, thường là giao điểm với hai trục toạ độ).
2. Lấy một điểm $M(x_0; y_0)$ **không nằm trên** $d$. Thường lấy $O(0; 0)$ nếu $d$ không đi qua gốc toạ độ; nếu $d$ đi qua $O$ thì lấy $(1; 0)$ hoặc $(0; 1)$.
3. Tính $ax_0+by_0$ và so sánh với $c$. Nếu $ax_0+by_0<c$ thì miền nghiệm là nửa mặt phẳng bờ $d$ chứa $M$; nếu không thì miền nghiệm là nửa mặt phẳng bờ $d$ không chứa $M$.
4. Kết luận có kể bờ hay không theo dấu của bất phương trình.

Làm tương tự với các dấu $>, \le, \ge$.
:::

| Dấu của bất phương trình | Bờ $d$ | Khi vẽ hình | Cách nói khi mô tả |
|---|---|---|---|
| $<$ hoặc $>$ | không thuộc miền nghiệm | vẽ $d$ nét đứt | "không kể bờ $d$" |
| $\le$ hoặc $\ge$ | thuộc miền nghiệm | vẽ $d$ nét liền | "kể cả bờ $d$" |

Một vài trường hợp đặc biệt hay gặp:

| Bất phương trình | Bờ | Miền nghiệm |
|---|---|---|
| $x\ge 0$ | trục $Oy$ | nửa mặt phẳng bên phải trục $Oy$, kể cả trục $Oy$ |
| $x\le k$ | đường thẳng đứng $x=k$ | nửa mặt phẳng bên trái đường $x=k$, kể cả bờ |
| $y>k$ | đường nằm ngang $y=k$ | nửa mặt phẳng phía trên đường $y=k$, không kể bờ |

**Soát lại nhanh.** Khi $b>0$, giữ nguyên $x$ mà tăng $y$ thì $ax+by$ tăng, nên miền nghiệm của $ax+by>c$ nằm **phía trên** $d$, của $ax+by<c$ nằm phía dưới; khi $b<0$ thì ngược lại. Nhận xét này dùng để soát kết quả, không thay cho điểm kiểm tra.

### 3. Hệ bất phương trình bậc nhất hai ẩn

:::definition Hệ bất phương trình bậc nhất hai ẩn
**Hệ bất phương trình bậc nhất hai ẩn** gồm một số bất phương trình bậc nhất hai ẩn $x, y$ mà ta phải tìm các nghiệm chung của chúng. Mỗi nghiệm chung gọi là một **nghiệm** của hệ.

Tập hợp các điểm có toạ độ là nghiệm của hệ gọi là **miền nghiệm** của hệ. Miền nghiệm của hệ là **giao** các miền nghiệm của từng bất phương trình trong hệ.
:::

Để xác định miền nghiệm của hệ, ta xác định miền nghiệm của từng bất phương trình rồi lấy phần chung. Trong nhiều bài toán, phần chung là một đa giác (tam giác, tứ giác, ngũ giác...), gọi là **miền đa giác**.

:::definition Đỉnh của miền đa giác
Mỗi đỉnh của miền đa giác là giao điểm của hai đường biên, đồng thời toạ độ của nó thoả mãn **tất cả** các bất phương trình của hệ.
:::

Vì sao cần vế sau? Hai đường biên không song song luôn cắt nhau, nhưng giao điểm có thể nằm ngoài miền nghiệm; vi phạm dù chỉ một bất phương trình là bị loại.

### 4. Giá trị lớn nhất, nhỏ nhất của $F=ax+by$ trên miền đa giác

:::theorem Giá trị lớn nhất, nhỏ nhất đạt tại đỉnh
Nếu miền nghiệm của một hệ bất phương trình bậc nhất hai ẩn là một miền đa giác thì biểu thức $F=ax+by$ (với $a, b$ không đồng thời bằng $0$) đạt giá trị lớn nhất và giá trị nhỏ nhất trên miền đó tại các **đỉnh** của đa giác.
:::

**Vì sao lại ở đỉnh?** Các điểm có $ax+by=k$ nằm trên một đường thẳng; khi $k$ thay đổi, ta được các đường thẳng song song. Tăng dần $k$ là cho đường thẳng ấy trượt về một phía, và vị trí cuối cùng nó còn chạm đa giác luôn đi qua một đỉnh (có khi chạm cả một cạnh, khi đó hai đầu cạnh cho cùng một giá trị).

Cách làm:
1. Xác định miền đa giác và toạ độ tất cả các đỉnh.
2. Tính giá trị của $F$ tại từng đỉnh, ghi thành bảng.
3. Số lớn nhất trong bảng là giá trị lớn nhất, số nhỏ nhất là giá trị nhỏ nhất của $F$ trên miền.

Khi miền nghiệm không phải đa giác mà kéo dài vô tận (miền không bị chặn), $F$ có thể không có giá trị lớn nhất hoặc không có giá trị nhỏ nhất; khi đó không được kết luận chỉ bằng bảng giá trị tại các đỉnh.

## Các dạng toán thường gặp

### Dạng 1. Nhận biết bất phương trình bậc nhất hai ẩn

**Phương pháp.**
1. Rút gọn bất phương trình (khai triển, chuyển vế, thu gọn).
2. Kiểm tra dạng $ax+by<c$ (hoặc $>, \le, \ge$): không có $x^2$, $y^2$, $xy$, không có ẩn ở mẫu hay dưới căn.
3. Kiểm tra $a, b$ không đồng thời bằng $0$. Khi hệ số chứa tham số $m$, tìm $m$ để các điều kiện này thoả mãn.

:::example Bất phương trình nào là bậc nhất hai ẩn?
a) Trong các bất phương trình sau, bất phương trình nào là bất phương trình bậc nhất hai ẩn?
$$(1)\ 2x-7y>3;\quad (2)\ x^2+y\le 1;\quad (3)\ 3y-1\ge 0;\quad (4)\ \dfrac{2}{x}+y<1;\quad (5)\ x(y+2)-xy\le 5.$$

b) Tìm $m$ để $(m-1)x^2+2x-3y\le 4$ là bất phương trình bậc nhất hai ẩn.

**Lời giải.**
a) Bất phương trình $(1)$ có dạng $ax+by>c$ với $a=2$, $b=-7$, $c=3$. Bất phương trình $(3)$ viết được thành $0x+3y\ge 1$, với $a=0$, $b=3$ không đồng thời bằng $0$. Cả hai đều là bất phương trình bậc nhất hai ẩn.

Bất phương trình $(2)$ chứa $x^2$, bất phương trình $(4)$ có ẩn $x$ ở mẫu, nên đều không phải.

Với $(5)$, ta có $x(y+2)-xy=xy+2x-xy=2x$, nên $(5)$ tương đương với $2x+0y\le 5$, là bất phương trình bậc nhất hai ẩn.

Vậy các bất phương trình $(1)$, $(3)$, $(5)$ là bất phương trình bậc nhất hai ẩn.

b) Bất phương trình là bậc nhất khi hạng tử $x^2$ biến mất, tức là $m-1=0$, hay $m=1$. Khi đó bất phương trình trở thành $2x-3y\le 4$, đúng dạng cần có.

Vậy $m=1$.
:::

:::warning Quên rằng một hệ số được phép bằng $0$
Nhiều bạn cho rằng $3y-1\ge 0$ "chỉ có một ẩn" nên không phải bất phương trình bậc nhất hai ẩn. Định nghĩa chỉ đòi $a$ và $b$ **không đồng thời** bằng $0$. Chẳng hạn $(m^2-4)x+(m-2)y>1$ là bất phương trình bậc nhất hai ẩn với mọi $m\neq 2$: khi $m=-2$ ta được $0x-4y>1$, vẫn hợp lệ.
:::

### Dạng 2. Kiểm tra một cặp số là nghiệm của bất phương trình, của hệ

**Phương pháp.**
1. Thay $x=x_0$, $y=y_0$ vào **từng** bất phương trình.
2. Tính rồi so sánh, chú ý dấu chặt ($<, >$) hay không chặt ($\le, \ge$).
3. Cặp số là nghiệm của hệ khi và chỉ khi nó thoả mãn tất cả các bất phương trình; sai một bất phương trình là không phải nghiệm.

:::example Cặp nào là nghiệm của hệ?
Cho hệ bất phương trình
$$\begin{cases} x+2y\le 7\\ 3x-y>1\\ y\ge 0.\end{cases}$$
Trong các cặp số $(1; 2)$, $(2; 1)$, $(3; 3)$, $(4; -1)$, $(3; 2)$, cặp nào là nghiệm của hệ?

**Lời giải.**
Với $(1; 2)$: $1+2\cdot 2=5\le 7$ (đúng), nhưng $3\cdot 1-2=1>1$ (sai). Vậy $(1; 2)$ không là nghiệm.

Với $(2; 1)$: $2+2=4\le 7$ (đúng), $6-1=5>1$ (đúng), $1\ge 0$ (đúng). Vậy $(2; 1)$ là nghiệm.

Với $(3; 3)$: $3+6=9\le 7$ (sai). Vậy $(3; 3)$ không là nghiệm.

Với $(4; -1)$: $4-2=2\le 7$ (đúng), $12+1=13>1$ (đúng), nhưng $-1\ge 0$ (sai). Vậy $(4; -1)$ không là nghiệm.

Với $(3; 2)$: $3+4=7\le 7$ (đúng), $9-2=7>1$ (đúng), $2\ge 0$ (đúng). Vậy $(3; 2)$ là nghiệm.

Vậy hệ có hai nghiệm trong các cặp đã cho là $(2; 1)$ và $(3; 2)$.
:::

:::warning Điểm nằm đúng trên bờ
Cặp $(1; 2)$ nằm ngay trên đường $3x-y=1$; với dấu chặt $>$, điểm trên bờ **không** là nghiệm. Cặp $(3; 2)$ nằm trên đường $x+2y=7$ nhưng vẫn là nghiệm vì dấu ở đó là $\le$. Hãy nhìn kĩ dấu trước khi kết luận.
:::

### Dạng 3. Xác định miền nghiệm của một bất phương trình

**Phương pháp.**
1. Viết đường thẳng bờ $d: ax+by=c$ và tìm hai điểm của $d$.
2. Chọn điểm kiểm tra không thuộc $d$ (thường là $O$), thay vào bất phương trình.
3. Kết luận: miền nghiệm là nửa mặt phẳng bờ $d$ chứa (hoặc không chứa) điểm kiểm tra, kể cả bờ (dấu $\le, \ge$) hoặc không kể bờ (dấu $<, >$).

:::example Gốc toạ độ không thuộc miền nghiệm
Xác định miền nghiệm của bất phương trình $2x-5y>10$.

**Lời giải.**
Bờ của miền nghiệm là đường thẳng $d: 2x-5y=10$.

Cho $y=0$ thì $2x=10$, $x=5$; cho $x=0$ thì $-5y=10$, $y=-2$. Vậy $d$ đi qua hai điểm $A(5; 0)$ và $B(0; -2)$.

Điểm $O(0; 0)$ không thuộc $d$. Thay vào bất phương trình, ta được $2\cdot 0-5\cdot 0=0>10$, đây là khẳng định sai. Do đó $O$ không thuộc miền nghiệm.

Vậy miền nghiệm của bất phương trình là nửa mặt phẳng bờ $d: 2x-5y=10$ (đường thẳng qua $A(5; 0)$ và $B(0; -2)$) không chứa gốc toạ độ $O$, không kể bờ $d$ (vì dấu là $>$).
:::

:::example Bờ đi qua gốc toạ độ
Xác định miền nghiệm của bất phương trình $4x+y<0$.

**Lời giải.**
Bờ của miền nghiệm là đường thẳng $d: 4x+y=0$. Đường thẳng này đi qua $O(0; 0)$ và $C(1; -4)$ vì $4\cdot 1+(-4)=0$.

Vì $O$ nằm trên $d$ nên ta không dùng $O$ làm điểm kiểm tra. Chọn điểm $M(1; 0)$, không thuộc $d$ vì $4\cdot 1+0=4\neq 0$.

Thay toạ độ $M$ vào bất phương trình: $4\cdot 1+0=4<0$, sai. Do đó $M$ không thuộc miền nghiệm.

Dấu của bất phương trình là $<$ nên bờ $d$ không thuộc miền nghiệm.

Vậy miền nghiệm là nửa mặt phẳng bờ $d: 4x+y=0$ (đường thẳng qua $O$ và $C(1; -4)$) không chứa điểm $M(1; 0)$, không kể bờ $d$.
:::

:::warning Lấy điểm kiểm tra nằm trên bờ
Nếu ở ví dụ trên vẫn thay $O(0; 0)$, ta được $0<0$, sai, rồi dễ kết luận nhầm về phía của miền nghiệm. Thật ra $O$ nằm trên bờ, không thuộc nửa mặt phẳng nào, nên phép thử ấy không cho biết gì.
:::

### Dạng 4. Xác định miền nghiệm của hệ và toạ độ các đỉnh

**Phương pháp.**
1. Với mỗi bất phương trình, xác định nửa mặt phẳng nghiệm (bờ là đường thẳng nào, chứa điểm nào).
2. Miền nghiệm của hệ là phần chung của các nửa mặt phẳng đó.
3. Tìm giao điểm của từng cặp đường biên bằng cách giải hệ hai phương trình; giữ lại những giao điểm thoả mãn **mọi** bất phương trình của hệ. Đó là các đỉnh.
4. Ghi các đỉnh thành bảng và mô tả miền nghiệm bằng lời.

:::example Miền nghiệm là một tam giác
Xác định miền nghiệm của hệ bất phương trình
$$\begin{cases} 2x-y\le 4\\ x-3y\ge -8\\ x+2y\ge 2\end{cases}$$
và tìm toạ độ các đỉnh của nó.

**Lời giải.**
Gọi $d_1: 2x-y=4$, $d_2: x-3y=-8$, $d_3: x+2y=2$. Thay $O(0; 0)$ vào từng bất phương trình:

$0\le 4$ và $0\ge -8$ đúng, $0\ge 2$ sai. Vậy miền nghiệm của hai bất phương trình đầu là các nửa mặt phẳng bờ $d_1$, bờ $d_2$ chứa $O$; miền nghiệm của bất phương trình thứ ba là nửa mặt phẳng bờ $d_3$ không chứa $O$; tất cả đều kể cả bờ.

Giao của $d_1$ và $d_3$: từ $d_1$ có $y=2x-4$, thay vào $d_3$: $x+4x-8=2$, nên $x=2$, $y=0$. Ta được $A(2; 0)$.

Giao của $d_1$ và $d_2$: thay $y=2x-4$ vào $d_2$: $x-6x+12=-8$, nên $x=4$, $y=4$. Ta được $B(4; 4)$.

Giao của $d_2$ và $d_3$: trừ vế theo vế $(x+2y)-(x-3y)=2-(-8)$, nên $5y=10$, $y=2$, $x=-2$. Ta được $C(-2; 2)$.

Thay vào hệ, cả ba điểm đều thoả mãn (chẳng hạn $C(-2; 2)$: $-6\le 4$, $-8\ge -8$, $2\ge 2$).

Vậy miền nghiệm của hệ là tam giác $ABC$ với $A(2; 0)$, $B(4; 4)$, $C(-2; 2)$, kể cả các cạnh.
:::

:::warning Nhận cả giao điểm nằm ngoài miền
Chẳng hạn, nếu hệ có $x\ge 0$, $y\ge 1$ và $x-y\le 2$ thì hai đường $x=0$ và $x-y=2$ cắt nhau tại $(0; -2)$; điểm này vi phạm $y\ge 1$ nên **không** phải đỉnh. Hãy phác hình để biết đường nào kề đường nào, và luôn thay giao điểm vào cả hệ.
:::

### Dạng 5. Viết hệ bất phương trình từ một miền cho trước

**Phương pháp.**
1. Viết phương trình đường thẳng chứa mỗi cạnh (bờ) dưới dạng $ax+by=c$. Với đường qua hai điểm, có thể tìm $a, b$ bằng cách thay hai điểm vào $ax+by=c$.
2. Lấy một điểm chắc chắn nằm trong miền (một đỉnh không thuộc cạnh đang xét, hoặc $O$) và thay vào $ax+by$ để biết dấu cần dùng.
3. Dùng dấu $\le, \ge$ nếu miền kể cả bờ, dấu $<, >$ nếu không kể bờ.

:::example Hệ nhận một tam giác làm miền nghiệm
Cho tam giác $ABC$ với $A(1; 1)$, $B(5; 1)$, $C(1; 4)$. Viết hệ bất phương trình bậc nhất hai ẩn có miền nghiệm là tam giác $ABC$, kể cả các cạnh.

**Lời giải.**
Cạnh $AB$ nằm trên đường thẳng $y=1$. Điểm $C(1; 4)$ có $y=4>1$, nên tam giác nằm trong nửa mặt phẳng $y\ge 1$.

Cạnh $AC$ nằm trên đường thẳng $x=1$. Điểm $B(5; 1)$ có $x=5>1$, nên tam giác nằm trong nửa mặt phẳng $x\ge 1$.

Đường thẳng $BC$ có dạng $ax+by=c$. Thay $B(5; 1)$ và $C(1; 4)$:
$$5a+b=c,\qquad a+4b=c.$$
Chọn $c=19$, giải ra $a=3$, $b=4$. Kiểm tra: $3\cdot 5+4\cdot 1=19$ và $3\cdot 1+4\cdot 4=19$. Vậy $BC: 3x+4y=19$.

Thay $A(1; 1)$: $3+4=7<19$, nên tam giác nằm trong nửa mặt phẳng $3x+4y\le 19$.

Vậy hệ cần tìm là
$$\begin{cases} x\ge 1\\ y\ge 1\\ 3x+4y\le 19.\end{cases}$$
:::

### Dạng 6. Tìm giá trị lớn nhất, nhỏ nhất của $F=ax+by$ trên miền đa giác

**Phương pháp.**
1. Xác định miền nghiệm của hệ và các đỉnh của miền đa giác (Dạng 4).
2. Tính $F$ tại từng đỉnh.
3. So sánh: giá trị lớn nhất, nhỏ nhất của $F$ trên miền là số lớn nhất, nhỏ nhất vừa tính; ghi rõ đạt tại đỉnh nào.

:::example Giá trị nhỏ nhất đạt trên cả một cạnh
Tìm giá trị lớn nhất và giá trị nhỏ nhất của $F=x+2y$ trên miền nghiệm của hệ
$$\begin{cases} 2x-y\le 4\\ x-3y\ge -8\\ x+2y\ge 2.\end{cases}$$

**Lời giải.**
Theo ví dụ ở Dạng 4, miền nghiệm là tam giác với các đỉnh $A(2; 0)$, $B(4; 4)$, $C(-2; 2)$.

Ta tính $F$ tại các đỉnh:
$$F(2; 0)=2+0=2,\qquad F(4; 4)=4+8=12,\qquad F(-2; 2)=-2+4=2.$$

Giá trị nhỏ nhất $2$ đạt tại cả hai đỉnh $A$ và $C$. Hai đỉnh này cùng nằm trên đường biên $x+2y=2$, nên mọi điểm của cạnh $AC$ đều cho $F=2$.

Vậy giá trị lớn nhất của $F$ là $12$, đạt tại $x=4$, $y=4$; giá trị nhỏ nhất của $F$ là $2$, đạt tại mọi điểm trên cạnh $AC$ (chẳng hạn tại $(2; 0)$ và $(-2; 2)$).
:::

:::warning Tính $F$ ở vài điểm "đẹp" thay cho các đỉnh
Tính $F$ tại $O(0; 0)$ hay vài điểm tiện tính rồi chọn số lớn nhất là sai: $O$ có khi không thuộc miền nghiệm (như ở ví dụ trên). Hãy tính $F$ tại **đủ** các đỉnh, và chỉ tại các đỉnh.
:::

### Dạng 7. Bài toán thực tế: sản xuất, khẩu phần, lợi nhuận

**Phương pháp.**
1. Gọi ẩn $x, y$ kèm đơn vị và điều kiện $x\ge 0$, $y\ge 0$.
2. Lập bảng số liệu, viết mỗi giới hạn thành một bất phương trình, gom thành hệ.
3. Viết biểu thức lợi nhuận hoặc chi phí $F=ax+by$.
4. Tìm các đỉnh của miền nghiệm, tính $F$ tại các đỉnh, kết luận bằng lời.

:::example Kế hoạch sản xuất cho lãi lớn nhất
Một xưởng mộc làm hai loại kệ sách: kệ loại I và kệ loại II. Mỗi chiếc kệ phải qua ba công đoạn với số giờ như sau:

| Công đoạn | Kệ loại I | Kệ loại II | Số giờ tối đa mỗi ngày |
|---|---|---|---|
| Cắt gỗ | $1$ giờ | $1$ giờ | $10$ giờ |
| Lắp ráp | $1$ giờ | $3$ giờ | $24$ giờ |
| Sơn | $2$ giờ | $1$ giờ | $16$ giờ |

Mỗi kệ loại I lãi $60$ nghìn đồng, mỗi kệ loại II lãi $80$ nghìn đồng. Mỗi ngày xưởng nên làm bao nhiêu kệ mỗi loại để tiền lãi lớn nhất? Tính tiền lãi đó.

**Lời giải.**
Gọi $x$, $y$ lần lượt là số kệ loại I và loại II làm trong một ngày ($x\ge 0$, $y\ge 0$).

Số giờ cắt gỗ là $x+y$, số giờ lắp ráp là $x+3y$, số giờ sơn là $2x+y$. Ta có hệ
$$\begin{cases} x\ge 0,\ y\ge 0\\ x+y\le 10\\ x+3y\le 24\\ 2x+y\le 16.\end{cases}$$

Tiền lãi mỗi ngày (nghìn đồng) là $F=60x+80y$.

Thay $O(0; 0)$ vào ba bất phương trình cuối đều đúng, nên miền nghiệm là phần chung của ba nửa mặt phẳng chứa $O$, nằm trong góc phần tư thứ nhất. Các đỉnh:

| Đỉnh | Là giao của | Toạ độ |
|---|---|---|
| $O$ | $x=0$ và $y=0$ | $(0; 0)$ |
| $A$ | $y=0$ và $2x+y=16$ | $(8; 0)$ |
| $B$ | $2x+y=16$ và $x+y=10$ | trừ vế theo vế: $x=6$, $y=4$ |
| $C$ | $x+y=10$ và $x+3y=24$ | trừ vế theo vế: $2y=14$, $y=7$, $x=3$ |
| $D$ | $x+3y=24$ và $x=0$ | $(0; 8)$ |

Thay vào hệ, cả năm điểm đều thoả mãn (chẳng hạn $C(3; 7)$: $2\cdot 3+7=13\le 16$), nên miền nghiệm là ngũ giác $OABCD$.

Ta tính $F$ tại các đỉnh:

| Đỉnh | $O(0; 0)$ | $A(8; 0)$ | $B(6; 4)$ | $C(3; 7)$ | $D(0; 8)$ |
|---|---|---|---|---|---|
| $F=60x+80y$ | $0$ | $480$ | $680$ | $740$ | $640$ |

Giá trị lớn nhất của $F$ là $740$, đạt tại $x=3$, $y=7$ (đều là số nguyên nên thực hiện được).

Vậy mỗi ngày xưởng nên làm $3$ kệ loại I và $7$ kệ loại II, khi đó tiền lãi lớn nhất là $740$ nghìn đồng.
:::

:::example Pha thức ăn với chi phí nhỏ nhất
Một trang trại pha thức ăn cho gà từ hai loại cám I và II. Mỗi kilôgam cám I chứa $2$ đơn vị chất đạm và $1$ đơn vị chất xơ; mỗi kilôgam cám II chứa $1$ đơn vị chất đạm và $2$ đơn vị chất xơ. Mỗi mẻ cần ít nhất $8$ đơn vị chất đạm và $7$ đơn vị chất xơ; kho chỉ còn $5$ kg cám I và $6$ kg cám II. Giá cám I là $20$ nghìn đồng/kg, cám II là $15$ nghìn đồng/kg. Mỗi mẻ nên dùng bao nhiêu kilôgam mỗi loại để chi phí nhỏ nhất?

**Lời giải.**
Gọi $x$, $y$ (kg) lần lượt là khối lượng cám I và cám II dùng cho một mẻ.

Theo đề bài, ta có hệ
$$\begin{cases} 0\le x\le 5,\ 0\le y\le 6\\ 2x+y\ge 8\\ x+2y\ge 7.\end{cases}$$

Chi phí cho một mẻ (nghìn đồng) là $T=20x+15y$.

Thay $O(0; 0)$ vào $2x+y\ge 8$ và $x+2y\ge 7$ đều sai, nên miền nghiệm nằm ở phía không chứa $O$ của hai đường này và trong hình chữ nhật $0\le x\le 5$, $0\le y\le 6$. Các đỉnh:

| Đỉnh | Là giao của | Toạ độ |
|---|---|---|
| $A$ | $2x+y=8$ và $y=6$ | $(1; 6)$ |
| $B$ | $2x+y=8$ và $x+2y=7$ | nhân phương trình đầu với $2$ rồi trừ: $3x=9$, $x=3$, $y=2$ |
| $C$ | $x+2y=7$ và $x=5$ | $(5; 1)$ |
| $D$ | $x=5$ và $y=6$ | $(5; 6)$ |

Thay vào hệ, cả bốn điểm đều thoả mãn (chẳng hạn $A(1; 6)$: $1+12=13\ge 7$), nên miền nghiệm là tứ giác $ABCD$.

| Đỉnh | $A(1; 6)$ | $B(3; 2)$ | $C(5; 1)$ | $D(5; 6)$ |
|---|---|---|---|---|
| $T=20x+15y$ | $110$ | $90$ | $115$ | $190$ |

Giá trị nhỏ nhất của $T$ là $90$, đạt tại $x=3$, $y=2$.

Vậy mỗi mẻ nên dùng $3$ kg cám I và $2$ kg cám II; chi phí nhỏ nhất là $90$ nghìn đồng.
:::

:::warning Quên điều kiện "có sẵn" và điều kiện không âm
Những giới hạn như "kho chỉ còn tối đa $5$ kg" hay "số sản phẩm không âm" cũng là bất phương trình của hệ. Bỏ sót chúng, đỉnh tìm được có thể là một phương án không làm được. Hãy gạch chân mọi chữ "tối đa", "ít nhất", "không quá" trong đề.
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Cho hệ bất phương trình
$$\begin{cases} 2x+y\le 6\\ x-y>-1.\end{cases}$$
Trong các cặp số $(1; 1)$, $(2; 3)$, $(0; 1)$, $(3; -2)$, cặp nào là nghiệm của hệ?

::hint
**Kiến thức:** một cặp số là nghiệm của hệ khi nó thoả mãn mọi bất phương trình của hệ.

**Gợi ý các bước:**
1. Thay từng cặp vào $2x+y$ và so sánh với $6$.
2. Thay vào $x-y$ và so sánh với $-1$, nhớ dấu $>$ là dấu chặt.

::solution
Với $(1; 1)$: $2+1=3\le 6$ (đúng), $1-1=0>-1$ (đúng). Vậy $(1; 1)$ là nghiệm.

Với $(2; 3)$: $4+3=7\le 6$ (sai). Vậy $(2; 3)$ không là nghiệm.

Với $(0; 1)$: $0+1=1\le 6$ (đúng), nhưng $0-1=-1>-1$ (sai). Vậy $(0; 1)$ không là nghiệm.

Với $(3; -2)$: $6-2=4\le 6$ (đúng), $3+2=5>-1$ (đúng). Vậy $(3; -2)$ là nghiệm.

Vậy các cặp $(1; 1)$ và $(3; -2)$ là nghiệm của hệ.

**Đáp số.** $(1; 1)$ và $(3; -2)$.
:::

:::exercise
Xác định miền nghiệm của bất phương trình $x-2y\le 4$: nêu đường thẳng bờ, hai điểm của nó, điểm kiểm tra và kết luận.

::hint
**Kiến thức:** các bước xác định miền nghiệm của bất phương trình bậc nhất hai ẩn.

**Gợi ý các bước:**
1. Tìm giao điểm của $x-2y=4$ với hai trục toạ độ.
2. Thay $O(0; 0)$ vào bất phương trình.
3. Dấu $\le$ cho biết có kể bờ hay không.

::solution
Bờ của miền nghiệm là đường thẳng $d: x-2y=4$.

Cho $y=0$ thì $x=4$; cho $x=0$ thì $y=-2$. Vậy $d$ đi qua $(4; 0)$ và $(0; -2)$.

Điểm $O(0; 0)$ không thuộc $d$. Thay vào bất phương trình: $0-0=0\le 4$, đúng. Do đó $O$ thuộc miền nghiệm.

Dấu của bất phương trình là $\le$ nên bờ $d$ thuộc miền nghiệm.

Vậy miền nghiệm là nửa mặt phẳng bờ $d: x-2y=4$ chứa gốc toạ độ, kể cả bờ $d$.

**Đáp số.** Nửa mặt phẳng bờ $x-2y=4$ (qua $(4; 0)$ và $(0; -2)$) chứa $O$, kể cả bờ.
:::

:::exercise
Xác định miền nghiệm của bất phương trình $3x+2y>0$.

::hint
**Kiến thức:** khi bờ đi qua gốc toạ độ thì phải chọn điểm kiểm tra khác $O$.

**Gợi ý các bước:**
1. Tìm thêm một điểm của đường thẳng $3x+2y=0$ ngoài $O$.
2. Chọn điểm kiểm tra $(1; 0)$ và thay vào.
3. Kết luận, chú ý dấu chặt.

::solution
Bờ của miền nghiệm là đường thẳng $d: 3x+2y=0$. Đường thẳng này đi qua $O(0; 0)$ và $(2; -3)$ vì $3\cdot 2+2\cdot(-3)=0$.

Vì $O$ thuộc $d$ nên ta chọn điểm kiểm tra $M(1; 0)$, không thuộc $d$ vì $3\cdot 1+0=3\neq 0$.

Thay toạ độ $M$ vào bất phương trình: $3\cdot 1+2\cdot 0=3>0$, đúng. Do đó $M$ thuộc miền nghiệm.

Dấu của bất phương trình là $>$ nên bờ $d$ không thuộc miền nghiệm.

Vậy miền nghiệm là nửa mặt phẳng bờ $d: 3x+2y=0$ chứa điểm $M(1; 0)$, không kể bờ $d$.

**Đáp số.** Nửa mặt phẳng bờ $3x+2y=0$ (qua $O$ và $(2; -3)$) chứa điểm $(1; 0)$, không kể bờ.
:::

:::exercise
Cho hệ bất phương trình
$$\begin{cases} x\ge 0\\ y\ge 0\\ 2x+3y\le 12\\ x\le 3.\end{cases}$$
a) Tìm toạ độ các đỉnh của miền nghiệm.

b) Tìm giá trị lớn nhất và giá trị nhỏ nhất của $F=3x+y$ trên miền nghiệm.

::hint
**Kiến thức:** đỉnh là giao điểm của hai đường biên thoả mãn cả hệ; $F=ax+by$ đạt giá trị lớn nhất, nhỏ nhất tại các đỉnh.

**Gợi ý các bước:**
1. Tìm giao điểm của $2x+3y=12$ với $x=0$ và với $x=3$.
2. Kể thêm các đỉnh $(0; 0)$ và $(3; 0)$.
3. Tính $F$ tại bốn đỉnh rồi so sánh.

::solution
a) Đường $2x+3y=12$ cắt trục $Oy$ ($x=0$) tại $(0; 4)$ và cắt đường $x=3$ tại điểm có $6+3y=12$, tức $y=2$, là $(3; 2)$. Đường $x=3$ cắt trục $Ox$ tại $(3; 0)$, và hai trục cắt nhau tại $O(0; 0)$.

Bốn điểm này đều thoả mãn hệ. Còn giao điểm $(6; 0)$ của $2x+3y=12$ với trục $Ox$ vi phạm $x\le 3$ nên không phải đỉnh.

Vậy miền nghiệm là tứ giác với các đỉnh $O(0; 0)$, $A(3; 0)$, $B(3; 2)$, $C(0; 4)$.

b) Miền nghiệm là miền đa giác nên $F$ đạt giá trị lớn nhất, nhỏ nhất tại các đỉnh:
$$F(0; 0)=0,\qquad F(3; 0)=9,\qquad F(3; 2)=11,\qquad F(0; 4)=4.$$

Vậy giá trị lớn nhất của $F$ là $11$, đạt tại $(3; 2)$; giá trị nhỏ nhất của $F$ là $0$, đạt tại $(0; 0)$.

**Đáp số.** a) $(0; 0)$, $(3; 0)$, $(3; 2)$, $(0; 4)$; b) lớn nhất $11$ tại $(3; 2)$, nhỏ nhất $0$ tại $(0; 0)$.
:::

### Mức vận dụng

:::exercise
Tìm tất cả các giá trị của $m$ để cặp số $(1; 2)$ là nghiệm của hệ bất phương trình
$$\begin{cases} mx+y\le 5\\ x+my>-3.\end{cases}$$

::hint
**Kiến thức:** cặp số là nghiệm của hệ khi thoả mãn đồng thời mọi bất phương trình.

**Gợi ý các bước:**
1. Thay $x=1$, $y=2$ vào hai bất phương trình, được hai bất phương trình ẩn $m$.
2. Giải từng bất phương trình rồi lấy phần chung.

::solution
Thay $x=1$, $y=2$ vào hệ, ta được
$$\begin{cases} m+2\le 5\\ 1+2m>-3.\end{cases}$$

Bất phương trình thứ nhất cho $m\le 3$. Bất phương trình thứ hai cho $2m>-4$, tức là $m>-2$.

Vậy cặp $(1; 2)$ là nghiệm của hệ khi và chỉ khi $-2<m\le 3$.

**Đáp số.** $m\in(-2; 3]$.
:::

:::exercise
Trong mặt phẳng toạ độ, cho tam giác $OBC$ với $O(0; 0)$, $B(6; 0)$, $C(2; 4)$. Viết hệ bất phương trình bậc nhất hai ẩn có miền nghiệm là tam giác $OBC$, kể cả các cạnh.

::hint
**Kiến thức:** mỗi cạnh nằm trên một đường bờ; dấu của bất phương trình xác định bằng một đỉnh không nằm trên cạnh đó.

**Gợi ý các bước:**
1. Viết phương trình các đường thẳng $OB$, $OC$, $BC$.
2. Với mỗi đường, thay đỉnh còn lại vào để chọn dấu $\le$ hay $\ge$.

::solution
Cạnh $OB$ nằm trên trục $Ox$, tức đường $y=0$. Đỉnh $C(2; 4)$ có $y=4>0$, nên tam giác nằm trong nửa mặt phẳng $y\ge 0$.

Đường thẳng $OC$ đi qua $O(0; 0)$ và $C(2; 4)$ nên có phương trình $y=2x$, hay $2x-y=0$. Thay $B(6; 0)$: $2\cdot 6-0=12>0$, nên tam giác nằm trong nửa mặt phẳng $2x-y\ge 0$.

Đường thẳng $BC$ đi qua $B(6; 0)$ và $C(2; 4)$. Ta có $6+0=6$ và $2+4=6$, nên $BC: x+y=6$. Thay $O(0; 0)$: $0<6$, nên tam giác nằm trong nửa mặt phẳng $x+y\le 6$.

Vậy hệ cần tìm là
$$\begin{cases} y\ge 0\\ 2x-y\ge 0\\ x+y\le 6.\end{cases}$$

**Đáp số.** $y\ge 0$, $2x-y\ge 0$, $x+y\le 6$.
:::

:::exercise
Cho hệ bất phương trình
$$\begin{cases} x+2y\ge 2\\ x-2y\le 2\\ x+y\le 8\\ 4x-3y\ge -3.\end{cases}$$
a) Tìm toạ độ các đỉnh của miền nghiệm, biết miền nghiệm là một tứ giác.

b) Tìm giá trị lớn nhất và giá trị nhỏ nhất của $F=x-y$ trên miền nghiệm.

::hint
**Kiến thức:** đỉnh là giao điểm của hai đường biên kề nhau và thoả mãn cả hệ.

**Gợi ý các bước:**
1. Tìm giao điểm của từng cặp đường biên kề nhau (bốn cặp).
2. Thay mỗi nghiệm vào cả bốn bất phương trình để kiểm tra.
3. Tính $F$ tại bốn đỉnh.

::solution
a) Gọi $d_1: x+2y=2$, $d_2: x-2y=2$, $d_3: x+y=8$, $d_4: 4x-3y=-3$.

Giao của $d_1$ và $d_2$: cộng vế theo vế được $2x=4$, $x=2$, $y=0$. Ta được $A(2; 0)$.

Giao của $d_2$ và $d_3$: trừ vế theo vế $(x+y)-(x-2y)=8-2$, được $3y=6$, $y=2$, $x=6$. Ta được $B(6; 2)$.

Giao của $d_3$ và $d_4$: thay $y=8-x$ vào $d_4$: $4x-24+3x=-3$, được $7x=21$, $x=3$, $y=5$. Ta được $C(3; 5)$.

Giao của $d_4$ và $d_1$: thay $x=2-2y$ vào $d_4$: $8-8y-3y=-3$, được $11y=11$, $y=1$, $x=0$. Ta được $D(0; 1)$.

Thay vào hệ, cả bốn điểm đều thoả mãn mọi bất phương trình (chẳng hạn $C(3; 5)$: $13\ge 2$, $-7\le 2$, $8\le 8$, $-3\ge -3$).

Vậy miền nghiệm là tứ giác $ABCD$ với $A(2; 0)$, $B(6; 2)$, $C(3; 5)$, $D(0; 1)$.

b) Ta tính $F=x-y$ tại các đỉnh:
$$F(2; 0)=2,\qquad F(6; 2)=4,\qquad F(3; 5)=-2,\qquad F(0; 1)=-1.$$

Vậy giá trị lớn nhất của $F$ là $4$, đạt tại $(6; 2)$; giá trị nhỏ nhất của $F$ là $-2$, đạt tại $(3; 5)$.

**Đáp số.** a) $(2; 0)$, $(6; 2)$, $(3; 5)$, $(0; 1)$; b) lớn nhất $4$, nhỏ nhất $-2$.
:::

:::exercise
Một hộ nông dân có $8$ ha đất để trồng ngô và đậu tương. Mỗi hecta ngô cần $2$ ngày công, mỗi hecta đậu tương cần $3$ ngày công, và hộ chỉ có tối đa $18$ ngày công. Mỗi hecta ngô lãi $12$ triệu đồng, mỗi hecta đậu tương lãi $15$ triệu đồng. Hộ nên trồng bao nhiêu hecta mỗi loại để tiền lãi lớn nhất?

::hint
**Kiến thức:** lập hệ bất phương trình từ các giới hạn; lợi nhuận lớn nhất đạt tại một đỉnh của miền nghiệm.

**Gợi ý các bước:**
1. Gọi $x$, $y$ (ha) là diện tích trồng ngô và đậu tương; viết giới hạn về diện tích và ngày công.
2. Tìm các đỉnh của miền nghiệm.
3. Tính lãi $F=12x+15y$ tại từng đỉnh.

::solution
Gọi $x$, $y$ (ha) lần lượt là diện tích trồng ngô và trồng đậu tương ($x\ge 0$, $y\ge 0$).

Tổng diện tích không quá $8$ ha: $x+y\le 8$. Tổng số ngày công không quá $18$: $2x+3y\le 18$. Ta có hệ
$$\begin{cases} x\ge 0,\ y\ge 0\\ x+y\le 8\\ 2x+3y\le 18.\end{cases}$$

Tiền lãi (triệu đồng) là $F=12x+15y$.

Giao của $x+y=8$ và $2x+3y=18$: thay $x=8-y$ được $16-2y+3y=18$, nên $y=2$, $x=6$.

Đường $x+y=8$ cắt trục $Ox$ tại $(8; 0)$ (thoả mãn $16\le 18$); đường $2x+3y=18$ cắt trục $Oy$ tại $(0; 6)$ (thoả mãn $6\le 8$). Vậy miền nghiệm là tứ giác với các đỉnh $(0; 0)$, $(8; 0)$, $(6; 2)$, $(0; 6)$.

Ta tính $F$ tại các đỉnh:
$$F(0; 0)=0,\quad F(8; 0)=96,\quad F(6; 2)=72+30=102,\quad F(0; 6)=90.$$

Giá trị lớn nhất của $F$ là $102$, đạt tại $x=6$, $y=2$.

Vậy hộ nên trồng $6$ ha ngô và $2$ ha đậu tương; khi đó tiền lãi lớn nhất là $102$ triệu đồng.

**Đáp số.** $6$ ha ngô, $2$ ha đậu tương; lãi $102$ triệu đồng.
:::

### Mức vận dụng cao

:::exercise
Gọi $D$ là miền nghiệm của hệ
$$\begin{cases} x\ge 0,\ y\ge 0\\ x+y\ge 4\\ x+3y\ge 6.\end{cases}$$
Xét $F=2x+3y$.

a) Chứng minh rằng $F$ không có giá trị lớn nhất trên $D$.

b) Tìm giá trị nhỏ nhất của $F$ trên $D$.

::hint
**Kiến thức:** $D$ không bị chặn nên không phải miền đa giác; phải chứng minh trực tiếp.

**Gợi ý các bước:**
1. Với a), xét các điểm $(t; 0)$ với $t\ge 6$.
2. Với b), tìm các điểm góc của $D$ và giá trị của $F$ tại đó.
3. Tìm hai số $p, q\ge 0$ sao cho $2x+3y=p(x+y)+q(x+3y)$, rồi dùng hai bất phương trình của hệ để chặn dưới $F$.

::solution
a) Với mỗi số $t\ge 6$, điểm $(t; 0)$ thuộc $D$ vì $t\ge 0$, $0\ge 0$, $t+0\ge 4$, $t+0\ge 6$. Tại điểm đó, $F=2t$. Cho $t$ lớn tuỳ ý thì $F$ lớn tuỳ ý, nên không có số nào là giá trị lớn nhất của $F$ trên $D$.

Vậy $F$ không có giá trị lớn nhất trên $D$.

b) Các điểm góc của $D$ là giao của $x=0$ với $x+y=4$, tức $(0; 4)$; giao của $x+y=4$ với $x+3y=6$, tức $(3; 1)$ (trừ vế theo vế được $2y=2$); giao của $x+3y=6$ với $y=0$, tức $(6; 0)$. Ta có $F(0; 4)=12$, $F(3; 1)=9$, $F(6; 0)=12$.

Vì $D$ không bị chặn, ta chứng minh $F\ge 9$ trên cả $D$. Tìm $p, q$ sao cho $2x+3y=p(x+y)+q(x+3y)$, tức là $p+q=2$ và $p+3q=3$. Giải ra $q=\dfrac12$, $p=\dfrac32$. Do đó, với mọi $(x; y)\in D$:
$$F=\dfrac32(x+y)+\dfrac12(x+3y)\ge \dfrac32\cdot 4+\dfrac12\cdot 6=9.$$

Dấu bằng xảy ra khi $x+y=4$ và $x+3y=6$, tức là tại $(3; 1)$, và điểm này thuộc $D$.

Vậy giá trị nhỏ nhất của $F$ trên $D$ là $9$, đạt tại $x=3$, $y=1$.

**Đáp số.** a) Không có giá trị lớn nhất; b) giá trị nhỏ nhất $9$ tại $(3; 1)$.
:::

:::exercise
Cho hệ bất phương trình
$$\begin{cases} x\ge 0,\ y\ge 0\\ 2x+y\le 8\\ x+3y\le 9.\end{cases}$$
Tìm $m$ để giá trị lớn nhất của $F=x+my$ trên miền nghiệm của hệ bằng $6$.

::hint
**Kiến thức:** giá trị lớn nhất của $F$ trên miền đa giác là số lớn nhất trong các giá trị của $F$ tại các đỉnh.

**Gợi ý các bước:**
1. Tìm bốn đỉnh của miền nghiệm.
2. Viết $F$ tại từng đỉnh theo $m$.
3. Xét lần lượt từng đỉnh có thể cho giá trị lớn nhất bằng $6$, rồi kiểm tra các đỉnh còn lại không vượt quá $6$.

::solution
Giao của $2x+y=8$ và $x+3y=9$: từ $y=8-2x$ được $x+24-6x=9$, nên $x=3$, $y=2$.

Đường $2x+y=8$ cắt trục $Ox$ tại $(4; 0)$ (thoả mãn $4\le 9$); đường $x+3y=9$ cắt trục $Oy$ tại $(0; 3)$ (thoả mãn $3\le 8$). Miền nghiệm là tứ giác với các đỉnh $(0; 0)$, $(4; 0)$, $(3; 2)$, $(0; 3)$.

Giá trị của $F$ tại các đỉnh:
$$F(0; 0)=0,\qquad F(4; 0)=4,\qquad F(3; 2)=3+2m,\qquad F(0; 3)=3m.$$

Giá trị lớn nhất của $F$ là số lớn nhất trong bốn số trên. Vì $0$ và $4$ khác $6$ nên phải có $3+2m=6$ hoặc $3m=6$.

Trường hợp $3+2m=6$, tức $m=\dfrac32$: khi đó $3m=\dfrac92<6$ và $4<6$, nên giá trị lớn nhất đúng bằng $6$ (thoả mãn).

Trường hợp $3m=6$, tức $m=2$: khi đó $3+2m=7>6$, nên giá trị lớn nhất là $7$, không thoả mãn.

Vậy $m=\dfrac32$.

**Đáp số.** $m=\dfrac32$.
:::

## Lời nhắn cuối

Quay lại xưởng nhỏ ở đầu cẩm nang: trong vô số phương án, câu trả lời tốt nhất nằm ở một đỉnh của miền nghiệm. Hãy nhớ chuỗi ý: mỗi bất phương trình là một nửa mặt phẳng, hệ là phần chung, đỉnh là giao điểm thoả mãn cả hệ, và giá trị lớn nhất, nhỏ nhất nằm ở các đỉnh. Kèm hai thói quen: điểm kiểm tra không nằm trên bờ, giao điểm phải thay lại vào cả hệ. Khi còn lấn cấn, bạn xem lại bài [Bất phương trình bậc nhất hai ẩn](lesson:linear-inequality-two-variables), [Hệ bất phương trình bậc nhất hai ẩn](lesson:systems-linear-inequalities) và [Phương trình đường thẳng](lesson:equation-of-a-line). Rồi lấy giấy kẻ ô, tự vẽ lại miền nghiệm của từng ví dụ và làm lại những bài từng phải mở gợi ý; vẽ tay vài lần là bạn sẽ thấy quen tay.
