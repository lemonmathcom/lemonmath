---
title: "Ứng dụng đạo hàm khảo sát hàm số"
slug: "ung-dung-dao-ham-khao-sat-ham-so"
grade: 12
chapter: derivative-applications
description: "Cẩm nang tự học Toán 12 theo GDPT 2018 về tính đơn điệu, cực trị, giá trị lớn nhất và nhỏ nhất, tiệm cận, khảo sát đồ thị và các bài toán tối ưu bằng đạo hàm."
---

## 1. Mở đầu

Đạo hàm không chỉ giúp chúng ta tính tốc độ thay đổi mà còn là công cụ quan trọng để hiểu hình dạng và hành vi của một hàm số.

Khi biết đạo hàm, bạn có thể xác định hàm số đang tăng hay giảm, tìm vị trí đạt cực đại hoặc cực tiểu, tìm giá trị lớn nhất và nhỏ nhất trên một miền, nhận biết các đường tiệm cận và phác họa đồ thị. Đặc biệt, đạo hàm còn giúp giải quyết những tình huống thực tế như tìm kích thước tối ưu để một chiếc hộp có thể tích lớn nhất.

Trong cẩm nang này, chúng ta sẽ đi từ kiến thức cơ bản đến các tình huống vận dụng. Mỗi dạng toán đều có dấu hiệu nhận biết, quy trình giải và ví dụ cụ thể.

**Mục tiêu học tập**

Sau khi hoàn thành bài học, bạn có thể:

- Xác định các khoảng đồng biến, nghịch biến từ dấu của đạo hàm.
- Tìm điểm cực trị và phân biệt điểm cực trị với giá trị cực trị.
- Tính giá trị lớn nhất, nhỏ nhất trên đoạn và xử lý các trường hợp miền mở.
- Xác định tiệm cận đứng, ngang và xiên.
- Thực hiện các bước khảo sát, phác họa đồ thị hàm số.
- Thiết lập và giải bài toán tối ưu bằng đạo hàm.

## 2. Hệ thống kiến thức

### 2.1. Tính đơn điệu của hàm số

Cho hàm số $y=f(x)$ xác định trên một khoảng.

- Nếu $f'(x)>0$ trên khoảng đó thì hàm số đồng biến.
- Nếu $f'(x)<0$ trên khoảng đó thì hàm số nghịch biến.

Để xét tính đơn điệu:

1. Tìm tập xác định của hàm số.
2. Tính đạo hàm $f'(x)$.
3. Giải phương trình $f'(x)=0$ và tìm những điểm đạo hàm không tồn tại nhưng hàm số vẫn xác định.
4. Chia miền xác định thành các khoảng thích hợp.
5. Lập bảng xét dấu đạo hàm và kết luận.

Lưu ý: Không xét đơn điệu xuyên qua điểm hàm số không xác định. Nếu đạo hàm bằng $0$ tại một điểm nhưng không đổi dấu, hàm số không nhất thiết có cực trị tại đó.

### 2.2. Cực trị của hàm số

Trong chương này, ta xét cực trị nghiêm ngặt. Nếu với mọi $x$ đủ gần $x_0$ và $x\ne x_0$ ta có $f(x)<f(x_0)$ thì hàm số đạt cực đại tại $x_0$. Nếu $f(x)>f(x_0)$ với mọi $x$ như vậy thì hàm số đạt cực tiểu tại $x_0$.

Với hàm số liên tục tại điểm đang xét và có đạo hàm ở hai phía, hãy xét dấu đạo hàm.

- $f'$ đổi dấu từ dương sang âm: hàm số đạt cực đại.
- $f'$ đổi dấu từ âm sang dương: hàm số đạt cực tiểu.
- $f'$ không đổi dấu: không kết luận có cực trị chỉ từ điều kiện $f'(x_0)=0$.

Cần phân biệt:

- Điểm cực trị: hoành độ $x_0$ hoặc điểm trên đồ thị $(x_0;f(x_0))$, tùy cách hỏi.
- Giá trị cực trị: số $f(x_0)$.

### 2.3. Giá trị lớn nhất và giá trị nhỏ nhất

Nếu hàm số liên tục trên đoạn đóng $[a;b]$, nó luôn đạt giá trị lớn nhất và nhỏ nhất trên đoạn đó.

Quy trình:

1. Tính $f'(x)$.
2. Tìm các điểm tới hạn nằm bên trong $(a;b)$.
3. Tính giá trị hàm số tại các điểm tới hạn đó.
4. Tính thêm $f(a)$ và $f(b)$.
5. So sánh tất cả các giá trị để tìm GTLN và GTNN.

Nếu miền xét là khoảng mở hoặc nửa khoảng, phải kiểm tra thêm giới hạn tại các đầu mút không thuộc miền. Một giới hạn không đồng nghĩa với giá trị được đạt. Vì thế, một hàm số có thể không có GTLN hoặc GTNN trên khoảng đang xét.

### 2.4. Các đường tiệm cận

**Tiệm cận đứng:** Đường thẳng $x=x_0$ là tiệm cận đứng nếu ít nhất một giới hạn một phía của hàm số tại $x_0$ bằng $+\infty$ hoặc $-\infty$.

**Tiệm cận ngang:** Đường thẳng $y=L$ là tiệm cận ngang nếu:

$\lim_{x\to+\infty}f(x)=L$

hoặc

$\lim_{x\to-\infty}f(x)=L$.

Hai phía có thể cho hai tiệm cận ngang khác nhau.

**Tiệm cận xiên:** Đường thẳng $y=ax+b$, với $a\ne0$, là tiệm cận xiên khi:

$\lim_{x\to\pm\infty}[f(x)-(ax+b)]=0$.

Với hàm phân thức, phép chia đa thức thường giúp nhận ra tiệm cận xiên. Luôn kiểm tra giới hạn và rút gọn nhân tử chung trước khi kết luận một điểm loại khỏi miền xác định là tiệm cận đứng.

### 2.5. Khảo sát và vẽ đồ thị

Một quy trình khảo sát cơ bản gồm:

1. Tìm tập xác định.
2. Tính đạo hàm và xét dấu.
3. Xác định khoảng đơn điệu và điểm cực trị.
4. Tính các giới hạn cần thiết và tìm tiệm cận.
5. Lập bảng biến thiên.
6. Tìm giao điểm với hai trục tọa độ nếu có và dễ xác định.
7. Dựa vào các thông tin trên để phác họa đồ thị.

Bảng biến thiên là bản tóm tắt các thông tin quan trọng. Bạn cần kiểm tra chiều mũi tên, giá trị cực trị và giới hạn tại các điểm biên trước khi vẽ.

## 3. Bốn dạng toán trọng tâm

### Dạng 1. Xét tính đơn điệu và tìm cực trị

**Dấu hiệu nhận biết:** Đề bài yêu cầu tìm khoảng đồng biến, nghịch biến, điểm cực đại, điểm cực tiểu hoặc giá trị cực trị.

**Cách làm từng bước:**

1. Xác định tập xác định.
2. Tính và phân tích $f'(x)$ thành nhân tử nếu có thể.
3. Tìm nghiệm của $f'(x)=0$.
4. Lập bảng dấu trên từng khoảng thuộc tập xác định.
5. Đối chiếu dấu trước và sau mỗi nghiệm.
6. Thay hoành độ cực trị vào hàm số để tính giá trị cực trị.

:::example Xét đơn điệu và cực trị của hàm bậc ba

Cho hàm số:

$f(x)=x^3-3x^2-9x+1$.

Tìm các khoảng đơn điệu và các điểm cực trị.

**Lời giải**

Tập xác định: $\mathbb R$.

Ta có:

$f'(x)=3x^2-6x-9=3(x+1)(x-3)$.

Giải $f'(x)=0$:

$x=-1 \quad \text{hoặc}\quad x=3$.

Xét dấu:

- Với $x<-1$, hai nhân tử $(x+1)$ và $(x-3)$ đều âm nên $f'(x)>0$.
- Với $-1<x<3$, tích hai nhân tử âm nên $f'(x)<0$.
- Với $x>3$, hai nhân tử đều dương nên $f'(x)>0$.

Bảng dấu:

| Khoảng | $(-\infty;-1)$ | $(-1;3)$ | $(3;+\infty)$ |
|---|---|---|---|
| $f'(x)$ | $+$ | $-$ | $+$ |
| $f(x)$ | Tăng | Giảm | Tăng |

Tại $x=-1$, đạo hàm đổi dấu từ dương sang âm nên có cực đại:

$f(-1)=-1-3+9+1=6$.

Tại $x=3$, đạo hàm đổi dấu từ âm sang dương nên có cực tiểu:

$f(3)=27-27-27+1=-26$.

**Kết luận:**

- Đồng biến trên $(-\infty;-1)$ và $(3;+\infty)$.
- Nghịch biến trên $(-1;3)$.
- Cực đại tại $x=-1$, giá trị cực đại bằng $6$.
- Cực tiểu tại $x=3$, giá trị cực tiểu bằng $-26$.

:::

### Dạng 2. Tìm GTLN và GTNN trên một miền

**Dấu hiệu nhận biết:** Đề bài có cụm từ lớn nhất, nhỏ nhất, giá trị tối ưu hoặc yêu cầu tìm giá trị của biểu thức trên đoạn, khoảng hay nửa khoảng.

**Cách làm từng bước:**

1. Xác định chính xác miền cần xét.
2. Tính đạo hàm.
3. Tìm điểm tới hạn nằm trong miền.
4. Tính giá trị hàm tại tất cả các điểm tới hạn và đầu mút thuộc miền.
5. So sánh kết quả và kiểm tra giá trị có thực sự được đạt hay không.

:::example Tìm GTLN và GTNN trên đoạn đóng

Cho:

$f(x)=x+\dfrac{4}{x},\quad x\in[1;4]$.

Tìm GTLN và GTNN.

**Lời giải**

Ta có:

$f'(x)=1-\dfrac{4}{x^2}=\dfrac{x^2-4}{x^2}$.

Giải $f'(x)=0$, được $x=2$ và đây là điểm nằm trong đoạn $[1;4]$.

Vì $x^2>0$, dấu đạo hàm phụ thuộc vào $x^2-4$:

- Trên $(1;2)$, $f'(x)<0$.
- Trên $(2;4)$, $f'(x)>0$.

Tính giá trị tại điểm tới hạn và hai đầu mút:

$f(1)=1+4=5$.

$f(2)=2+2=4$.

$f(4)=4+1=5$.

So sánh ba giá trị $5,4,5$.

**Kết luận:**

- GTNN là $4$, đạt tại $x=2$.
- GTLN là $5$, đạt tại cả $x=1$ và $x=4$.

Điểm quan trọng: Nếu bỏ qua hai đầu mút, bạn có thể tìm được giá trị cực tiểu đúng nhưng bỏ sót GTLN.

:::

### Dạng 3. Tìm tiệm cận và khảo sát đồ thị

**Dấu hiệu nhận biết:** Đề bài yêu cầu tìm tiệm cận, lập bảng biến thiên, khảo sát hàm phân thức hoặc phác họa đồ thị.

**Cách làm từng bước:**

1. Tìm tập xác định, chú ý các giá trị làm mẫu số bằng $0$.
2. Rút gọn hoặc chia đa thức nếu thích hợp.
3. Tính giới hạn tại các điểm loại khỏi miền và tại vô cực.
4. Xác định tiệm cận đứng, ngang hoặc xiên.
5. Tính đạo hàm, lập bảng dấu và tìm cực trị.
6. Xác định một số điểm đặc trưng để phác họa đồ thị.

:::example Khảo sát một hàm phân thức

Cho:

$f(x)=\dfrac{x^2+1}{x-1}$.

Tìm các tiệm cận, khoảng đơn điệu và cực trị.

**Lời giải**

Tập xác định:

$\mathcal D=\mathbb R\setminus\{1\}$.

Thực hiện phép chia:

$f(x)=x+1+\dfrac{2}{x-1}$.

Do đó:

$\lim_{x\to1^-}f(x)=-\infty,\qquad \lim_{x\to1^+}f(x)=+\infty$.

Suy ra tiệm cận đứng là $x=1$.

Mặt khác:

$\lim_{x\to\pm\infty}[f(x)-(x+1)]=0$.

Suy ra tiệm cận xiên là $y=x+1$.

Tiếp theo:

$f'(x)=1-\dfrac{2}{(x-1)^2}$.

Giải $f'(x)=0$:

$(x-1)^2=2$

$\Rightarrow x=1-\sqrt2\quad \text{hoặc}\quad x=1+\sqrt2$.

Dấu đạo hàm:

- Dương trên $(-\infty;1-\sqrt2)$.
- Âm trên $(1-\sqrt2;1)$.
- Âm trên $(1;1+\sqrt2)$.
- Dương trên $(1+\sqrt2;+\infty)$.

Vì vậy:

- Cực đại tại $x=1-\sqrt2$, với giá trị $2-2\sqrt2$.
- Cực tiểu tại $x=1+\sqrt2$, với giá trị $2+2\sqrt2$.

Điểm giao với trục tung là $(0;-1)$. Do $x^2+1>0$ với mọi $x$ nên đồ thị không cắt trục hoành.

Khi phác họa, cần vẽ hai nhánh tách biệt bởi $x=1$, đồng thời thể hiện đường tiệm cận xiên $y=x+1$. Nhánh bên trái tăng đến điểm cực đại rồi giảm về $-\infty$. Nhánh bên phải giảm từ $+\infty$ đến điểm cực tiểu rồi tăng lên $+\infty$.

:::

### Dạng 4. Giải bài toán tối ưu bằng đạo hàm

**Dấu hiệu nhận biết:** Đề bài yêu cầu tìm kích thước, sản lượng, diện tích, thể tích, lợi nhuận hoặc chi phí đạt giá trị tốt nhất.

**Cách làm từng bước:**

1. Chọn đại lượng làm biến.
2. Xây dựng các điều kiện ràng buộc và miền giá trị của biến.
3. Biểu diễn đại lượng cần tối ưu thành hàm một biến.
4. Tính đạo hàm và tìm điểm tới hạn.
5. Xét dấu đạo hàm, so sánh với biên nếu biên thuộc miền.
6. Trả lời bằng kết quả và đơn vị phù hợp với tình huống.

:::example Tìm thể tích lớn nhất của hộp

Một tấm bìa hình vuông cạnh $12$ cm. Người ta cắt bốn hình vuông bằng nhau ở bốn góc rồi gấp lên để tạo thành một chiếc hộp không nắp. Tìm kích thước phần cắt để thể tích hộp lớn nhất.

**Lời giải**

Gọi $x$ (cm) là cạnh hình vuông bị cắt ở mỗi góc.

Điều kiện:

$0<x<6$.

Sau khi gấp hộp:

- Chiều cao: $x$.
- Chiều dài đáy: $12-2x$.
- Chiều rộng đáy: $12-2x$.

Thể tích:

$V(x)=x(12-2x)^2$.

Đạo hàm:

$V'(x)=(12-2x)(12-6x)$.

Suy ra:

$V'(x)=12(6-x)(2-x)$.

Trên miền $(0;6)$:

- $V'(x)>0$ khi $0<x<2$.
- $V'(x)<0$ khi $2<x<6$.

Vậy thể tích tăng đến $x=2$ rồi giảm.

Tại $x=2$:

$V(2)=2(12-4)^2=2\cdot64=128$.

Khi $x$ tiến đến $0$ hoặc $6$, thể tích tiến đến $0$.

**Kết luận:** Cắt bốn hình vuông cạnh $2$ cm thì thể tích hộp lớn nhất bằng $128$ cm$^3$. Hộp có đáy $8$ cm $\times$ $8$ cm và chiều cao $2$ cm.

:::

## 4. Ba lỗi thường gặp và cách tránh

:::warning Lỗi 1. Kết luận cực trị chỉ vì đạo hàm bằng 0

Một điểm làm $f'(x)=0$ chưa chắc là điểm cực trị. Ví dụ $f(x)=x^3$ có $f'(0)=0$ nhưng hàm số vẫn đồng biến qua $0$.

**Cách tránh:** Luôn lập bảng dấu và kiểm tra sự đổi dấu của đạo hàm. Không chỉ ghi nghiệm của phương trình $f'(x)=0$ rồi kết luận.

:::

:::warning Lỗi 2. Quên miền xác định và các đầu mút

Một nghiệm của phương trình đạo hàm bằng $0$ có thể nằm ngoài miền xét. Khi tìm GTLN, GTNN trên đoạn đóng, chỉ xét điểm tới hạn mà quên hai đầu mút cũng dẫn đến sai kết quả.

**Cách tránh:** Viết miền xác định trước khi tính đạo hàm. Đánh dấu rõ các điểm thuộc miền và tính giá trị ở tất cả các đầu mút của đoạn.

:::

:::warning Lỗi 3. Nhầm điểm loại khỏi miền với tiệm cận đứng

Mẫu số bằng $0$ không tự động chứng minh có tiệm cận đứng. Chẳng hạn, hàm số $f(x)=\dfrac{x^2-1}{x-1}$ không xác định tại $x=1$, nhưng với $x\ne1$ thì $f(x)=x+1$. Giới hạn tại $1$ bằng $2$, nên không có tiệm cận đứng.

**Cách tránh:** Rút gọn nhân tử chung nếu có và kiểm tra giới hạn một phía. Chỉ kết luận tiệm cận đứng khi ít nhất một giới hạn một phía là vô cực.

:::

## 5. Bài luyện tập

Mỗi bài đều có gợi ý và lời giải. Bạn nên tự giải trước rồi mới xem phần hướng dẫn.

### Mức 1. Nhận biết

:::exercise
**Trắc nghiệm một lựa chọn**

Cho hàm số $f(x)=x^2-4x+1$. Hàm số nghịch biến trên khoảng nào sau đây?

A. $(2;+\infty)$.

B. $(-\infty;2)$.

C. $\mathbb R$.

D. $(0;4)$.
::hint
Tính $f'(x)$, sau đó xét dấu của đạo hàm ở hai phía của nghiệm $f'(x)=0$.
::solution
Ta có:

$f'(x)=2x-4=2(x-2)$.

Suy ra:

- $f'(x)<0$ khi $x<2$.
- $f'(x)>0$ khi $x>2$.

Vậy hàm số nghịch biến trên $(-\infty;2)$ và đồng biến trên $(2;+\infty)$.

**Đáp án B.**
:::

:::exercise
**Trả lời ngắn**

Cho $f(x)=x^3-3x$. Hãy tìm hoành độ hai điểm cực trị và giá trị cực đại, cực tiểu tương ứng.
::hint
Phân tích $f'(x)=3(x^2-1)$ thành nhân tử rồi xét dấu.
::solution
Ta có:

$f'(x)=3(x-1)(x+1)$.

Đạo hàm dương trên $(-\infty;-1)$, âm trên $(-1;1)$ và dương trên $(1;+\infty)$.

Do đó:

- Tại $x=-1$, hàm số đạt cực đại với $f(-1)=2$.
- Tại $x=1$, hàm số đạt cực tiểu với $f(1)=-2$.

**Đáp án:** Hoành độ cực đại $-1$, giá trị cực đại $2$; hoành độ cực tiểu $1$, giá trị cực tiểu $-2$.
:::

### Mức 2. Thông hiểu

:::exercise
**Trắc nghiệm đúng/sai**

Cho hàm số $g(x)=x+\dfrac4x$ trên đoạn $[1;4]$. Xác định tính đúng hoặc sai của từng nhận định:

a) $g'(x)=\dfrac{x^2-4}{x^2}$.

b) Hàm số nghịch biến trên $(1;2)$.

c) Giá trị nhỏ nhất của hàm số bằng $5$.

d) Giá trị lớn nhất bằng $5$, đạt tại cả $x=1$ và $x=4$.
::hint
Tính đạo hàm và so sánh ba giá trị $g(1)$, $g(2)$, $g(4)$.
::solution
Ta có:

$g'(x)=1-\dfrac4{x^2}=\dfrac{x^2-4}{x^2}$.

Vì mẫu số dương trên $[1;4]$, đạo hàm âm khi $1<x<2$ và dương khi $2<x<4$.

Tính:

$g(1)=5,\quad g(2)=4,\quad g(4)=5$.

Kết luận:

- a) Đúng.
- b) Đúng.
- c) Sai, GTNN bằng $4$.
- d) Đúng, GTLN bằng $5$ và đạt tại hai đầu mút.

**Đáp án:** Đ, Đ, S, Đ.
:::

:::exercise
**Trắc nghiệm một lựa chọn**

Cho hàm số:

$f(x)=\dfrac{2x^2+1}{x-1}$.

Tiệm cận xiên của đồ thị là đường thẳng nào?

A. $y=2x+1$.

B. $y=2x+2$.

C. $y=2$.

D. $y=x+2$.
::hint
Thực hiện phép chia đa thức ở tử cho biểu thức ở mẫu.
::solution
Ta có:

$\dfrac{2x^2+1}{x-1}=2x+2+\dfrac3{x-1}$.

Vì:

$\lim_{x\to\pm\infty}\dfrac3{x-1}=0$

nên tiệm cận xiên là $y=2x+2$.

**Đáp án B.**
:::

:::exercise
**Trả lời ngắn**

Cho:

$f(x)=\dfrac{x^2-4}{x-1}$.

Hãy tìm các tiệm cận của đồ thị và các khoảng đồng biến của hàm số.
::hint
Chia đa thức để tìm tiệm cận xiên. Tính đạo hàm và chú ý rằng miền xác định bị chia thành hai khoảng bởi $x=1$.
::solution
Tập xác định:

$\mathcal D=\mathbb R\setminus\{1\}$.

Ta có:

$f(x)=x+1-\dfrac3{x-1}$.

Suy ra:

$\lim_{x\to1^-}f(x)=+\infty,\qquad \lim_{x\to1^+}f(x)=-\infty$.

Tiệm cận đứng là $x=1$.

Ngoài ra:

$\lim_{x\to\pm\infty}[f(x)-(x+1)]=0$.

Tiệm cận xiên là $y=x+1$.

Đạo hàm:

$f'(x)=1+\dfrac3{(x-1)^2}>0$.

Do đó hàm số đồng biến trên từng khoảng $(-\infty;1)$ và $(1;+\infty)$.

**Đáp án:** Hai tiệm cận $x=1$, $y=x+1$; hai khoảng đồng biến như trên. Không gộp thành một khoảng đi qua $x=1$.
:::

### Mức 3. Vận dụng

:::exercise
**Trắc nghiệm một lựa chọn**

Cho hàm số phụ thuộc tham số:

$f_m(x)=x^3-3mx+1$.

Điều kiện nào để hàm số có hai điểm cực trị?

A. $m\leq0$.

B. $m<0$.

C. $m>0$.

D. Mọi giá trị thực của $m$.
::hint
Tính $f'_m(x)$ và xét số nghiệm phân biệt của phương trình đạo hàm bằng $0$. Đừng nhầm nghiệm kép với hai điểm cực trị.
::solution
Ta có:

$f'_m(x)=3(x^2-m)$.

Để đạo hàm có hai nghiệm phân biệt, cần:

$x^2=m$ có hai nghiệm phân biệt.

Điều này xảy ra khi và chỉ khi $m>0$.

Khi đó hai nghiệm là $-\sqrt m$ và $\sqrt m$. Đạo hàm đổi dấu từ dương sang âm tại nghiệm thứ nhất và từ âm sang dương tại nghiệm thứ hai. Vì vậy hàm số có hai điểm cực trị.

Khi $m=0$, đạo hàm là $3x^2$ và không đổi dấu qua $0$. Khi $m<0$, đạo hàm luôn dương.

**Đáp án C.**
:::

:::exercise
**Trắc nghiệm đúng/sai**

Cho:

$f(x)=\dfrac{x^2}{x-1},\quad x\in[2;4]$.

Xét các nhận định:

a) $f'(x)=\dfrac{x(x-2)}{(x-1)^2}$.

b) Hàm số đồng biến trên $[2;4]$.

c) GTNN bằng $4$, đạt tại $x=2$.

d) GTLN bằng $4$, đạt tại $x=4$.
::hint
Tính đạo hàm, sau đó thay cả hai đầu mút của đoạn vào hàm số.
::solution
Đạo hàm:

$f'(x)=\dfrac{2x(x-1)-x^2}{(x-1)^2} =\dfrac{x(x-2)}{(x-1)^2}$.

Trên $[2;4]$, ta có $f'(x)\geq0$ và đạo hàm dương khi $x>2$. Hàm số đồng biến trên đoạn đã cho.

Tính giá trị hai đầu mút:

$f(2)=\dfrac4{1}=4$.

$f(4)=\dfrac{16}{3}$.

Kết luận:

- a) Đúng.
- b) Đúng.
- c) Đúng.
- d) Sai, GTLN là $\dfrac{16}{3}$.

**Đáp án:** Đ, Đ, Đ, S.
:::

:::exercise
**Trả lời ngắn – Bài toán thực tế**

Một người có $20$ m hàng rào để làm một khu vườn hình chữ nhật sát một bức tường thẳng. Bức tường tạo thành một cạnh nên chỉ cần rào ba cạnh còn lại.

Hãy tìm kích thước khu vườn để diện tích lớn nhất.
::hint
Gọi $x$ là chiều rộng vuông góc với tường. Khi đó chiều dài còn lại được biểu diễn thông qua điều kiện tổng chiều dài hàng rào bằng $20$ m.
::solution
Gọi $x$ (m) là chiều rộng và $y$ (m) là chiều dài song song với tường.

Điều kiện:

$2x+y=20$.

Suy ra:

$y=20-2x,\quad 0<x<10$.

Diện tích:

$A(x)=x(20-2x)=20x-2x^2$.

Đạo hàm:

$A'(x)=20-4x$.

Giải $A'(x)=0$, được $x=5$.

Dấu đạo hàm dương trên $(0;5)$ và âm trên $(5;10)$. Vì thế diện tích đạt lớn nhất tại $x=5$.

Khi đó:

$y=20-2\cdot5=10$.

$A_{\max}=5\cdot10=50$.

**Đáp án:** Chiều rộng $5$ m, chiều dài $10$ m, diện tích lớn nhất $50$ m$^2$.
:::

### Mức 4. Vận dụng cao

:::exercise
**Trả lời ngắn – Tối ưu hình học**

Một hình chữ nhật có cạnh đáy nằm trên trục hoành, hai đỉnh phía trên nằm trên parabol $y=12-x^2$. Hình chữ nhật đối xứng qua trục tung và nằm phía trên trục hoành.

Tìm kích thước và diện tích lớn nhất của hình chữ nhật.
::hint
Gọi hoành độ đỉnh trên bên phải là $x$. Khi đó chiều rộng bằng $2x$, chiều cao bằng $12-x^2$. Xác định miền $0<x<\sqrt{12}$.
::solution
Với $x>0$, chiều rộng và chiều cao lần lượt là:

$w=2x,\qquad h=12-x^2$.

Diện tích:

$A(x)=2x(12-x^2)=24x-2x^3$.

Miền xác định của bài toán:

$0<x<\sqrt{12}$.

Đạo hàm:

$A'(x)=24-6x^2=6(4-x^2)$.

Đạo hàm dương khi $0<x<2$ và âm khi $2<x<\sqrt{12}$.

Vậy diện tích lớn nhất đạt tại $x=2$.

Khi đó:

$w=2\cdot2=4$,

$h=12-2^2=8$.

Diện tích lớn nhất:

$A_{\max}=4\cdot8=32$.

Ở hai biên, diện tích tiến đến $0$, nên không có giá trị nào lớn hơn giá trị tìm được.

**Đáp án:** Chiều rộng $4$, chiều cao $8$, diện tích lớn nhất bằng $32$ đơn vị diện tích.
:::

:::exercise
**Trả lời ngắn – Tham số và dấu của giá trị cực trị**

Cho hàm số:

$f_m(x)=x^3-3x+m$.

Tìm tất cả các giá trị của $m$ để giá trị cực đại và giá trị cực tiểu trái dấu.
::hint
Trước tiên tìm hoành độ hai điểm cực trị. Sau đó biểu diễn hai giá trị cực trị theo $m$ và lập bất phương trình tích nhỏ hơn $0$.
::solution
Ta có:

$f'_m(x)=3x^2-3=3(x-1)(x+1)$.

Đạo hàm đổi dấu từ dương sang âm tại $x=-1$, và từ âm sang dương tại $x=1$.

Giá trị cực đại:

$f_m(-1)=-1+3+m=m+2$.

Giá trị cực tiểu:

$f_m(1)=1-3+m=m-2$.

Hai giá trị trái dấu khi và chỉ khi:

$(m+2)(m-2)<0$.

Suy ra:

$m^2<4$.

Vậy:

$-2<m<2$.

Tại $m=-2$ hoặc $m=2$, một trong hai giá trị cực trị bằng $0$, không thỏa mãn điều kiện trái dấu.

**Đáp án:** $m\in(-2;2)$.
:::

## 6. Học tiếp

Bạn đã hoàn thành cẩm nang về ứng dụng đạo hàm khảo sát hàm số.

Hãy tiếp tục luyện tập bằng cách tự lập bảng biến thiên cho các hàm số mới, thay đổi dữ kiện trong bài toán tối ưu và thử giải lại các bài tập mà không xem gợi ý.

Đọc lại [Tính đơn điệu và cực trị](lesson:monotonicity-extrema), sau đó làm [bài kiểm tra ôn chương](review:derivative-applications). Nếu còn vướng, chọn một mức luyện tập bên dưới và thử lại sau khi xem gợi ý.
