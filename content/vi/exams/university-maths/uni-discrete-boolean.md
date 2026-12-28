---
title: Đại số Boole, hàm Boole và rút gọn bằng bìa Karnaugh
description: Các luật của đại số Boole, hàm Boole và bảng chân trị, dạng chuẩn tắc tuyển và hội, cổng logic, rút gọn hàm Boole ba và bốn biến bằng bìa Karnaugh.
minutes: 55
---

:::goals
- Dùng các luật của đại số Boole để biến đổi và rút gọn biểu thức.
- Lập bảng chân trị và viết hàm Boole dưới dạng chuẩn tắc tuyển và chuẩn tắc hội.
- Vẽ mạch logic từ các cổng AND, OR, NOT tương ứng với một biểu thức.
- Rút gọn hàm Boole ba và bốn biến bằng bìa Karnaugh.
:::

Bên trong mỗi chiếc điện thoại có hàng tỉ công tắc nhỏ, mỗi công tắc chỉ có hai trạng thái: bật hoặc tắt, $1$ hoặc $0$. Mọi phép tính, từ cộng hai số đến hiển thị một bức ảnh, cuối cùng đều quy về những phép toán trên các giá trị $0$ và $1$ ấy. Ngôn ngữ toán học cho thế giới hai trạng thái này là **đại số Boole**, do George Boole xây dựng từ thế kỉ XIX, gần một trăm năm trước khi có máy tính.

Bài này có một mục tiêu rất thực tế: cho trước một yêu cầu (chẳng hạn "đèn sáng khi ít nhất hai trong ba người bấm nút"), hãy thiết kế một mạch dùng **ít cổng logic nhất**. Bìa Karnaugh là công cụ trực quan giúp bạn làm việc đó bằng mắt, không cần biến đổi đại số dài dòng.

:::note Bài này trong đề cương
Ứng với chương hàm Boole của Toán rời rạc ở Đại học Bách khoa Hà Nội; theo chuẩn ACM CS2023, thuộc phần logic và là nền tảng của môn Kiến trúc máy tính.
:::

## Đại số Boole

Trên tập $\{0;1\}$, ta có ba phép toán: **tổng Boole** $x+y$ (OR, bằng $1$ khi có ít nhất một số bằng $1$), **tích Boole** $xy$ (AND, bằng $1$ khi cả hai bằng $1$) và **phần bù** $\bar x$ (NOT, đổi $0$ thành $1$ và ngược lại).

:::theorem Các luật của đại số Boole
| Luật | Dạng tổng | Dạng tích |
|---|---|---|
| Đồng nhất | $x+0=x$ | $x\cdot1=x$ |
| Thống trị | $x+1=1$ | $x\cdot0=0$ |
| Luỹ đẳng | $x+x=x$ | $xx=x$ |
| Bù | $x+\bar x=1$ | $x\bar x=0$ |
| Phân phối | $x+yz=(x+y)(x+z)$ | $x(y+z)=xy+xz$ |
| De Morgan | $\overline{x+y}=\bar x\,\bar y$ | $\overline{xy}=\bar x+\bar y$ |
| Hấp thụ | $x+xy=x$ | $x(x+y)=x$ |
:::

Lưu ý luật phân phối $x+yz=(x+y)(x+z)$: nó **không** đúng với số thực, nhưng đúng trong đại số Boole. Mỗi luật có một "bản đối ngẫu", nhận được bằng cách đổi $+$ với $\cdot$ và $0$ với $1$.

:::example Rút gọn bằng các luật
Chứng minh $x+\bar xy=x+y$.

**Lời giải.** Theo luật phân phối dạng tổng: $x+\bar xy=(x+\bar x)(x+y)=1\cdot(x+y)=x+y$.

Ý nghĩa: "trời mưa, hoặc không mưa mà có gió" cũng chính là "trời mưa hoặc có gió".
:::

## Hàm Boole và các dạng chuẩn tắc

Một **hàm Boole** $n$ biến gán cho mỗi bộ $(x_1,\dots,x_n)\in\{0;1\}^n$ một giá trị $0$ hoặc $1$. Hàm được mô tả đầy đủ bằng **bảng chân trị** có $2^n$ dòng.

:::definition Tiểu hạng, đại hạng và các dạng chuẩn tắc
- Một **tiểu hạng** là tích của đủ $n$ biến, mỗi biến xuất hiện đúng một lần ở dạng $x_i$ hoặc $\bar x_i$; nó bằng $1$ tại đúng một dòng của bảng chân trị.
- **Dạng chuẩn tắc tuyển** (tổng các tích) của $f$ là tổng các tiểu hạng ứng với những dòng $f=1$.
- **Dạng chuẩn tắc hội** (tích các tổng) của $f$ là tích các **đại hạng** ứng với những dòng $f=0$; đại hạng của dòng $(a_1,\dots,a_n)$ là tổng các biến, trong đó lấy $x_i$ nếu $a_i=0$ và $\bar x_i$ nếu $a_i=1$.
:::

:::example Hàm đa số
Hàm $f(x,y,z)$ bằng $1$ khi có ít nhất hai trong ba biến bằng $1$. Viết dạng chuẩn tắc tuyển và chuẩn tắc hội của $f$.

**Lời giải.** $f=1$ tại các dòng $011$, $101$, $110$, $111$. Dạng chuẩn tắc tuyển:
$$f=\bar xyz+x\bar yz+xy\bar z+xyz.$$
$f=0$ tại $000$, $001$, $010$, $100$. Dạng chuẩn tắc hội:
$$f=(x+y+z)(x+y+\bar z)(x+\bar y+z)(\bar x+y+z).$$
Cả hai dạng đều đúng nhưng dài. Ở phần sau, bìa Karnaugh sẽ rút gọn $f$ thành $xy+yz+xz$.
:::

## Cổng logic

Mỗi phép toán Boole ứng với một **cổng logic**: cổng AND, cổng OR, cổng NOT (bộ đảo). Một biểu thức Boole là bản thiết kế của một mạch: mỗi phép toán là một cổng, và số phép toán càng ít thì mạch càng rẻ, càng nhanh. Ví dụ, **bộ cộng nửa** cộng hai bit $x,y$ cho bit tổng $s=x\oplus y=\bar xy+x\bar y$ và bit nhớ $c=xy$.

## Bìa Karnaugh

Bìa Karnaugh xếp các dòng của bảng chân trị thành một bảng, sao cho hai ô **kề nhau** chỉ khác nhau đúng một biến. Với ba biến, các hàng ứng với $x$, các cột ứng với $yz$ theo **thứ tự Gray** $00,01,11,10$ (cột đầu và cột cuối cũng coi là kề nhau).

Quy tắc rút gọn: khoanh các ô có giá trị $1$ thành những nhóm hình chữ nhật có số ô là $1,2,4,8$, mỗi nhóm càng lớn càng tốt, dùng càng ít nhóm càng tốt, và mọi ô $1$ đều được khoanh. Mỗi nhóm cho một tích, gồm các biến **không đổi** trong nhóm.

:::example Rút gọn hàm đa số
Rút gọn hàm đa số $f=\bar xyz+x\bar yz+xy\bar z+xyz$.

**Lời giải.** Bìa Karnaugh:

| $x\backslash yz$ | $00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $0$ | $0$ | $0$ | $1$ | $0$ |
| $1$ | $0$ | $1$ | $1$ | $1$ |

Ba nhóm hai ô, cùng dùng chung ô $xyz$: nhóm cột $11$ ($yz$), nhóm $x=1$, $yz\in\{01;11\}$ ($xz$), nhóm $x=1$, $yz\in\{11;10\}$ ($xy$). Vậy
$$f=xy+yz+xz.$$
Từ $4$ tích, mỗi tích ba biến, xuống $3$ tích, mỗi tích hai biến.
:::

:::example Bìa Karnaugh bốn biến
Rút gọn hàm $f(w,x,y,z)$ bằng $1$ tại các tiểu hạng $0,2,5,7,8,10,13,15$ (đánh số theo bit $wxyz$).

**Lời giải.** Với bốn biến, hàng ứng với $wx$, cột ứng với $yz$, cả hai theo thứ tự Gray:

| $wx\backslash yz$ | $00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $00$ | $1$ | $0$ | $0$ | $1$ |
| $01$ | $0$ | $1$ | $1$ | $0$ |
| $11$ | $0$ | $1$ | $1$ | $0$ |
| $10$ | $1$ | $0$ | $0$ | $1$ |

Bốn ô ở bốn góc kề nhau (bìa "cuộn tròn" cả hai chiều), cho nhóm có $x=0$, $z=0$: $\bar x\bar z$. Bốn ô ở giữa cho $x=1$, $z=1$: $xz$. Vậy
$$f=xz+\bar x\bar z,$$
tức $f=1$ đúng khi $x=z$. Một hàm trông rắc rối với tám tiểu hạng hoá ra chỉ là phép so sánh hai bit.
:::

## Các dạng bài thường gặp trong đề thi

Câu hàm Boole trong đề thường cho một hàm bằng bảng chân trị, danh sách tiểu hạng hoặc biểu thức, và yêu cầu tìm dạng chuẩn tắc rồi rút gọn bằng bìa Karnaugh. Lỗi hay gặp nhất là quên rằng các cạnh đối diện của bìa kề nhau.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Chứng minh đẳng thức | "chứng minh", "rút gọn" biểu thức | dùng các luật, hoặc so sánh bảng chân trị |
| Dạng chuẩn tắc tuyển | "tổng các tích", tiểu hạng | lấy các dòng $f=1$ |
| Dạng chuẩn tắc hội | "tích các tổng", đại hạng | lấy các dòng $f=0$, đảo biến |
| Bìa Karnaugh | "công thức đa thức tối tiểu" | khoanh nhóm lớn nhất, ít nhóm nhất, chú ý cạnh kề vòng |
| Thiết kế mạch | mô tả bằng lời | lập bảng chân trị, rút gọn, vẽ cổng |

:::example Bìa ba biến có nhiều lời giải (đề thi)
Rút gọn $f(x,y,z)$ bằng $1$ tại các tiểu hạng $1,3,4,5,6$.

**Lời giải.** Các dòng $f=1$: $001,011,100,101,110$.

| $x\backslash yz$ | $00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $0$ | $0$ | $1$ | $1$ | $0$ |
| $1$ | $1$ | $1$ | $0$ | $1$ |

Nhóm $\{001;011\}$ cho $\bar xz$. Ô $110$ chỉ nhóm được với $100$ (cột $10$ kề cột $00$ ở hàng $x=1$), cho $x\bar z$. Ô $101$ còn lại nhóm với $001$ hoặc $100$, cho $\bar yz$ hoặc $x\bar y$. Một đáp số tối tiểu:
$$f=\bar xz+x\bar z+\bar yz.$$
Đáp số $\bar xz+x\bar z+x\bar y$ cũng tối tiểu như vậy: một hàm có thể có nhiều dạng rút gọn tối tiểu.
:::

:::example Bốn biến với một biến biến mất (đề thi)
Rút gọn $f(w,x,y,z)$ bằng $1$ tại các tiểu hạng $0,1,2,3,8,9,10,11,14,15$.

**Lời giải.** Hai hàng $wx=00$ và $wx=10$ toàn số $1$; hai hàng này kề nhau (vòng), tạo nhóm $8$ ô với $x=0$: $\bar x$. Còn lại ô $14$ và $15$ ($wxy=111$), nhóm với ô $10$ và $11$ thành nhóm $4$ ô với $w=1$, $y=1$: $wy$. Vậy
$$f=\bar x+wy.$$
:::

## Thuật ngữ

:::terms
- đại số Boole | Boolean algebra
- hàm Boole | Boolean function
- bảng chân trị | truth table
- tiểu hạng, đại hạng | minterm, maxterm
- dạng chuẩn tắc tuyển | disjunctive normal form, sum of products
- dạng chuẩn tắc hội | conjunctive normal form, product of sums
- cổng logic | logic gate
- bìa Karnaugh | Karnaugh map
- mã Gray | Gray code
- bộ cộng nửa | half adder
:::

## Tóm tắt

- Các luật quan trọng: De Morgan, hấp thụ, $x+\bar xy=x+y$, $x+yz=(x+y)(x+z)$.
- Dạng chuẩn tắc tuyển: tổng các tiểu hạng ở dòng $f=1$; chuẩn tắc hội: tích các đại hạng ở dòng $f=0$.
- Bìa Karnaugh: thứ tự Gray $00,01,11,10$; các cạnh đối diện kề nhau.
- Khoanh nhóm $1,2,4,8$ ô, nhóm lớn nhất và ít nhóm nhất; mỗi nhóm giữ lại các biến không đổi.
- Có $2^{2^n}$ hàm Boole $n$ biến.

## Luyện tập

Sau khi rút gọn, bạn hãy kiểm tra lại bằng hai ba dòng của bảng chân trị, nhất là một dòng $f=0$. Biểu thức rút gọn sai thường bằng $1$ ở một dòng lẽ ra phải bằng $0$.

:::exercise
Rút gọn $(x+y)(x+\bar y)$.

::hint
**Kiến thức:** luật phân phối dạng tổng.

**Gợi ý các bước:**
1. $(x+y)(x+\bar y)=x+y\bar y$.
2. $y\bar y=0$.

::solution
$(x+y)(x+\bar y)=x+y\bar y=x+0=x$.

**Đáp số.** $x$.
:::

:::exercise
Chứng minh $\overline{x+\bar yz}=\bar xy+\bar x\bar z$.

::hint
**Kiến thức:** De Morgan hai lần.

**Gợi ý các bước:**
1. $\overline{x+\bar yz}=\bar x\cdot\overline{\bar yz}$.
2. $\overline{\bar yz}=y+\bar z$.

::solution
$\overline{x+\bar yz}=\bar x\left(y+\bar z\right)=\bar xy+\bar x\bar z$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Hàm $f(x,y,z)=\bar xy+xz$ bằng $1$ tại bao nhiêu dòng của bảng chân trị?

::hint
**Kiến thức:** đếm dòng theo từng tích, chú ý trùng nhau.

**Gợi ý các bước:**
1. $\bar xy=1$ khi $x=0,y=1$: $2$ dòng.
2. $xz=1$ khi $x=1,z=1$: $2$ dòng.

::solution
Hai tích không thể cùng bằng $1$ (một tích cần $x=0$, tích kia cần $x=1$), nên có $2+2=4$ dòng.

**Đáp số.** $4$.
:::

:::exercise
Viết dạng chuẩn tắc tuyển và chuẩn tắc hội của $f(x,y)=x\oplus y$.

::hint
**Kiến thức:** $x\oplus y=1$ khi $x\neq y$.

**Gợi ý các bước:**
1. Dòng $f=1$: $01$, $10$.
2. Dòng $f=0$: $00$, $11$.

::solution
Chuẩn tắc tuyển: $\bar xy+x\bar y$. Chuẩn tắc hội: $(x+y)(\bar x+\bar y)$.

**Đáp số.** $\bar xy+x\bar y$ và $(x+y)(\bar x+\bar y)$.
:::

:::exercise
Rút gọn $f(x,y,z)$ bằng $1$ tại các tiểu hạng $0,2,4,6$.

::hint
**Kiến thức:** bìa Karnaugh ba biến.

**Gợi ý các bước:**
1. Các dòng $000,010,100,110$: đều có $z=0$.
2. Bốn ô ở cột $00$ và cột $10$ kề nhau.

::solution
Một nhóm $4$ ô với $z=0$ không đổi: $f=\bar z$.

**Đáp số.** $\bar z$.
:::

:::exercise
Rút gọn $f(x,y,z)$ bằng $1$ tại các tiểu hạng $0,1,2,5,6,7$.

::hint
**Kiến thức:** bìa Karnaugh có thể có nhiều đáp số tối tiểu.

**Gợi ý các bước:**
1. Hàng $x=0$: $00,01,10$; hàng $x=1$: $01,11,10$.
2. Cần ít nhất ba nhóm hai ô.

::solution
Một đáp số: $\bar x\bar y$ (ô $000,001$), $y\bar z$ (ô $010,110$), $xz$ (ô $101,111$): $f=\bar x\bar y+y\bar z+xz$. Đáp số khác cũng tối tiểu: $\bar x\bar z+\bar yz+xy$.

**Đáp số.** $f=\bar x\bar y+y\bar z+xz$ (hoặc $\bar x\bar z+\bar yz+xy$).
:::

:::exercise
Rút gọn $f(w,x,y,z)$ bằng $1$ tại các tiểu hạng $0,4,8,12$.

::hint
**Kiến thức:** bìa bốn biến.

**Gợi ý các bước:**
1. Các ô này cùng ở cột $yz=00$.
2. Bốn hàng của một cột tạo một nhóm.

::solution
Nhóm $4$ ô với $y=0$, $z=0$: $f=\bar y\bar z$.

**Đáp số.** $\bar y\bar z$.
:::

:::exercise
Có bao nhiêu hàm Boole $3$ biến?

::hint
**Kiến thức:** bảng chân trị có $2^3$ dòng, mỗi dòng chọn giá trị $0$ hoặc $1$.

**Gợi ý các bước:**
1. Số dòng: $8$.
2. Số cách điền: $2^8$.

::solution
$2^{2^3}=256$.

**Đáp số.** $256$.
:::

:::exercise Vận dụng
Một hội đồng ba người biểu quyết bằng ba nút bấm $x,y,z$. Đèn sáng khi đa số (ít nhất hai người) bấm đồng ý. Thiết kế mạch tối tiểu, và cho biết mạch cần bao nhiêu cổng AND, OR hai đầu vào.

::hint
**Kiến thức:** hàm đa số đã rút gọn trong bài.

**Gợi ý các bước:**
1. $f=xy+yz+xz$.
2. Đếm các phép nhân và phép cộng.

::solution
$f=xy+yz+xz$: ba cổng AND hai đầu vào tạo $xy$, $yz$, $xz$, rồi hai cổng OR hai đầu vào cộng lại. Tổng cộng $5$ cổng. Nếu dùng dạng chuẩn tắc tuyển ban đầu, bạn cần $4$ tích ba biến, cổng NOT và nhiều cổng OR hơn hẳn.

Cũng có thể viết $f=x(y+z)+yz$, chỉ cần $2$ cổng AND và $2$ cổng OR: rút gọn theo số cổng đôi khi khác rút gọn theo bìa Karnaugh.

**Đáp số.** $f=xy+yz+xz$, $3$ cổng AND và $2$ cổng OR (hoặc $4$ cổng với $f=x(y+z)+yz$).
:::

:::exercise Thử thách
Phép NAND là $x\uparrow y=\overline{xy}$. Chứng minh mọi hàm Boole đều biểu diễn được chỉ bằng phép NAND.

::hint
**Kiến thức:** mọi hàm đều có dạng chuẩn tắc tuyển, chỉ dùng NOT, AND, OR.

**Gợi ý các bước:**
1. Biểu diễn $\bar x$ bằng NAND.
2. Biểu diễn $xy$ và $x+y$ bằng NAND.

::solution
$\bar x=\overline{xx}=x\uparrow x$. $xy=\overline{\overline{xy}}=(x\uparrow y)\uparrow(x\uparrow y)$. Theo De Morgan, $x+y=\overline{\bar x\,\bar y}=(x\uparrow x)\uparrow(y\uparrow y)$.

Vì mọi hàm Boole đều viết được ở dạng chuẩn tắc tuyển, tức chỉ dùng NOT, AND, OR, và cả ba phép này đều biểu diễn được bằng NAND, nên mọi hàm Boole đều biểu diễn được chỉ bằng NAND. Đây là lí do các nhà sản xuất chip có thể xây cả bộ vi xử lí chỉ từ một loại cổng.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Trong đại số Boole, $x+1$ bằng
A. $x$.
B. $1$.
C. $\bar x$.
D. $0$.
::key B
Luật thống trị.

::mc TH
Theo luật De Morgan, $\overline{xy}$ bằng
A. $\bar x\,\bar y$.
B. $\bar x+\bar y$.
C. $x+y$.
D. $\overline{x+y}$.
::key B
Phần bù của tích là tổng các phần bù.

::mc TH
Bảng chân trị của một hàm Boole $4$ biến có bao nhiêu dòng?
A. $8$.
B. $4$.
C. $16$.
D. $256$.
::key C
$2^4=16$.

::mc VD
Dạng rút gọn của $xy+x\bar y$ là
A. $x$.
B. $y$.
C. $1$.
D. $xy$.
::key A
$x(y+\bar y)=x$.

::tf NB TH TH VD
Cho $f(x,y)=x\oplus y$. Xét tính đúng sai của các mệnh đề sau:
a) $f(1,1)=0$.
b) $f=\bar xy+x\bar y$.
c) $f=(x+y)(\bar x+\bar y)$.
d) $f$ bằng $1$ đúng khi $x=y$.
::key Đ Đ Đ S
a), b), c) Đúng. d) Sai: $f=1$ khi $x\neq y$.

::sa TH
Có bao nhiêu hàm Boole $2$ biến?
::key 16
$2^{2^2}=16$.

::sa VD
Dạng chuẩn tắc tuyển của hàm đa số ba biến gồm bao nhiêu tiểu hạng?
::key 4
Các dòng $011,101,110,111$.
:::
