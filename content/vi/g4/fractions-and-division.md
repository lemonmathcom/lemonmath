---
title: Phân số và phép chia số tự nhiên
description: Em học thương của phép chia hai số tự nhiên có thể viết thành một phân số, và mọi số tự nhiên đều viết được dưới dạng phân số.
minutes: 15
---

:::goals
- Biết thương của phép chia hai số tự nhiên ($a:b$, $b\neq0$) viết được thành phân số $\dfrac{a}{b}$.
- Viết một số tự nhiên dưới dạng phân số.
- Giải bài toán chia đều mà kết quả là một phân số.
:::

Cô giáo có $3$ chiếc bánh giống nhau để chia đều cho $4$ bạn. Số bánh ít hơn số bạn nên mỗi bạn được chưa đầy một chiếc. Em sẽ chia thế nào để biết chính xác phần bánh của mỗi bạn?

Em đã biết $12:4=3$. Lần này, phép chia $3:4$ không cho thương là một số tự nhiên. Em thử dùng phân số vừa học để viết phần bánh mỗi bạn nhận được nhé.

## Cùng khám phá

Em thử làm theo từng bước chia bánh của cô giáo nhé.

- Cắt mỗi chiếc bánh thành $4$ phần bằng nhau. Mỗi phần là $\dfrac{1}{4}$ chiếc bánh.
- Mỗi bạn lấy $1$ phần của chiếc bánh thứ nhất, $1$ phần của chiếc bánh thứ hai và $1$ phần của chiếc bánh thứ ba.
- Vậy mỗi bạn có $3$ phần, mỗi phần là $\dfrac{1}{4}$ chiếc bánh.
Mỗi bạn đều nhận được một miếng từ mỗi chiếc bánh. Các miếng ấy bằng nhau.

Gộp các miếng lại, mỗi bạn được $\dfrac{3}{4}$ chiếc bánh. Ta viết $3:4=\dfrac{3}{4}$. Em thấy số bánh và số bạn nằm ở đâu trong phân số này?

:::graph Trên trục số: 3 : 4 là điểm 3/4, nằm giữa 0 và 1
alt: Trục số từ 0 đến 1 chia thành 4 phần bằng nhau, đánh dấu các điểm 0, 3/4 và 1
x: -0.1..1.1
y: -0.15..0.15
segment: (0, 0) (1, 0)
point: (0, 0) "0" below
point: (0.75, 0) "3/4" below
point: (1, 0) "1" below
:::

:::theorem Phân số và phép chia
Thương của phép chia số tự nhiên $a$ cho số tự nhiên $b$ (khác $0$) viết được thành phân số có tử số là $a$ và mẫu số là $b$:
$$a:b=\frac{a}{b}.$$
:::

Vì sao lại như vậy? Vì chia đều $a$ cái bánh cho $b$ bạn thì mỗi bạn được $a$ phần, mà mỗi phần là $\dfrac{1}{b}$ chiếc bánh. Gộp lại, mỗi bạn có $\dfrac{a}{b}$ chiếc bánh.

## Ví dụ

Ta bắt đầu với một phép chia mà số bị chia nhỏ hơn số chia.

:::example Chia bánh
Chia đều $2$ chiếc bánh cho $5$ bạn. Mỗi bạn được bao nhiêu phần chiếc bánh?

**Lời giải.** Ta lấy số bánh chia cho số bạn, rồi viết thương thành phân số:
$$2:5=\frac{2}{5}.$$
Vậy mỗi bạn được $\dfrac{2}{5}$ chiếc bánh.
:::

Còn nếu số bị chia lớn hơn số chia thì sao? Khi đó phân số có tử số lớn hơn mẫu số. Điều đó vẫn đúng, em đừng thấy lạ.

:::example Chia ruy-băng
Chia đều $5$ m ruy-băng cho $4$ bạn. Mỗi bạn được bao nhiêu mét?

**Lời giải.** Ta chia $5$ cho $4$ và viết thương thành phân số:
$$5:4=\frac{5}{4}\ \text{(m)}.$$
Vậy mỗi bạn được $\dfrac{5}{4}$ m. Trên trục số, $\dfrac{5}{4}$ nằm sau điểm $1$ một phần tư.

:::

Số tự nhiên cũng viết được dưới dạng phân số. Ta xem cách làm.

:::example Viết số tự nhiên thành phân số
Viết số $6$ và số $1$ dưới dạng phân số.

**Lời giải.** Chia $6$ cho $1$ thì được $6$, nên:
$$6=6:1=\frac{6}{1}.$$
Chia $8$ cho $8$ được $1$, nên $1=\dfrac{8}{8}$. Ta có thể viết số $1$ với mẫu số bất kì (khác $0$) bằng cách cho tử số bằng mẫu số.

**Kiểm tra.** $\dfrac{6}{1}$ là $6$ phần, mỗi phần là một cái nguyên: được $6$ cái nguyên. Đúng.
:::

Ta cũng đi theo chiều ngược lại: nhìn một phân số và đọc nó như một phép chia.

:::example Phân số là một phép chia
Một sợi dây dài $9$ m được cắt thành $4$ đoạn bằng nhau. Mỗi đoạn dài bao nhiêu mét? Phân số $\dfrac{9}{4}$ là thương của phép chia nào?

**Lời giải.** Chia sợi dây thành $4$ đoạn bằng nhau nghĩa là chia $9$ cho $4$:
$$9:4=\frac{9}{4}\ \text{(m)}.$$
Vậy mỗi đoạn dài $\dfrac{9}{4}$ m, và phân số $\dfrac{9}{4}$ là thương của phép chia $9:4$.
:::

:::warning Những lỗi em hay gặp
- **Viết ngược.** **Dòng sai** $2:3=\dfrac{3}{2}$. **Vì sao?** Số bị chia là tử số, số chia là mẫu số. **Sửa lại** $2:3=\dfrac{2}{3}$.
- **Chia cho $0$.** **Dòng sai** $5:0=\dfrac{5}{0}$. **Vì sao?** Không có phép chia cho $0$, và mẫu số không được bằng $0$. **Sửa lại** Số chia phải khác $0$.
- **Nghĩ thương luôn là số tự nhiên.** **Dòng sai** $3:4$ không có thương. **Vì sao?** Thương là phân số $\dfrac{3}{4}$. **Sửa lại** $3:4=\dfrac{3}{4}$.
:::

## Thuật ngữ

:::terms
- phép chia | division
- thương | quotient
- số bị chia | dividend
- số chia | divisor
- số tự nhiên | whole number
- chia đều | share equally
- phân số | fraction
:::

## Tóm tắt

- Trong phép chia $a:b=\dfrac{a}{b}$ với $b\neq0$, em viết số bị chia ở tử số và số chia ở mẫu số.
- Ví dụ: $3:4=\dfrac{3}{4}$.
- Phân số có thể có tử số lớn hơn mẫu số, ví dụ $5:4=\dfrac{5}{4}$.
- Em có thể viết số tự nhiên $a$ thành $\dfrac{a}{1}$ và viết $1$ thành $\dfrac{b}{b}$ với mẫu số khác không.
- Không chia cho $0$.
Quay lại câu hỏi về những chiếc bánh: khi chia không hết, thương không biến mất mà nằm ngay trong phân số. Em nhớ số bị chia ở trên, số chia ở dưới. Em làm thêm phần luyện tập để quen tay nhé.

Mỗi phép chia đều có thể viết thành một phân số. Số bị chia là tử số và số chia là mẫu số.

## Luyện tập

**Gợi ý cho bài đầu.** Số nào trong phép chia sẽ là mẫu số?

:::exercise
Viết thương của phép chia $3:5$ dưới dạng phân số.

::hint
**Kiến thức:** $a:b=\dfrac{a}{b}$.

**Gợi ý các bước:**
1. Số nào đứng trước dấu chia?
2. Em viết số chia ở đâu trong phân số?

::solution
Thương của phép chia số tự nhiên cho số tự nhiên khác $0$ có thể viết thành một phân số, trong đó tử số là số bị chia và mẫu số là số chia.

Phép chia $3:5$ có số bị chia là $3$ và số chia là $5$, nên
$$3:5=\frac{3}{5}.$$

Vậy thương của phép chia $3:5$ viết dưới dạng phân số là $\dfrac{3}{5}$.

**Đáp số.** $\dfrac{3}{5}$.
:::

:::exercise
Chia đều $4$ chiếc bánh cho $6$ bạn. Mỗi bạn được bao nhiêu phần chiếc bánh?

::hint
**Kiến thức:** chia đều thì dùng phép chia; viết thương thành phân số.

**Gợi ý các bước:**
1. Có bao nhiêu chiếc bánh và bao nhiêu bạn cùng chia?
2. Viết phép chia rồi viết phân số.

::solution
Bài giải

Chia đều $4$ chiếc bánh cho $6$ bạn thì mỗi bạn được số phần chiếc bánh là:
$$4:6=\frac{4}{6}\ \text{(chiếc bánh)}$$

Vậy mỗi bạn được $\dfrac{4}{6}$ chiếc bánh.

**Đáp số.** $\dfrac{4}{6}$ chiếc bánh.
:::

:::exercise
Em hãy nhớ lại bài trước: một hình chia thành $9$ phần bằng nhau, tô màu $7$ phần. Viết phân số chỉ phần đã tô, rồi viết phân số đó dưới dạng một phép chia.

![Hình vuông ba nhân ba có bảy phần được tô màu](/assets/img/g4/g4-fractions-and-division-01.svg)

::hint
**Kiến thức:** tử số là số phần tô, mẫu số là số phần bằng nhau; $\dfrac{a}{b}=a:b$.

**Gợi ý các bước:**
1. Phân số nào chỉ phần đã tô màu?
2. Viết phép chia có số bị chia là tử số.

::solution
Hình được chia thành $9$ phần bằng nhau nên mẫu số là $9$. Có $7$ phần được tô màu nên tử số là $7$. Phân số chỉ phần đã tô là $\dfrac{7}{9}$.

Phân số có thể viết thành phép chia: tử số là số bị chia, mẫu số là số chia. Do đó
$$\frac{7}{9}=7:9.$$

Vậy phân số chỉ phần đã tô là $\dfrac{7}{9}$ và $\dfrac{7}{9}=7:9$.

**Đáp số.** $\dfrac{7}{9}=7:9$.
:::

:::exercise
Viết mỗi số tự nhiên sau dưới dạng phân số có mẫu số $1$: a) $5$; b) $12$. Viết số $1$ dưới dạng phân số có mẫu số $6$.

::hint
**Kiến thức:** $a=\dfrac{a}{1}$; $1=\dfrac{b}{b}$.

**Gợi ý các bước:**
1. Đặt mẫu số $1$ dưới số tự nhiên.
2. Để phân số bằng $1$, tử số phải bằng số nào?

::solution
Mỗi số tự nhiên có thể viết thành phân số có mẫu số là $1$: tử số là chính số đó, vì chia một số cho $1$ vẫn được số đó.

a) Ta có $5=5:1$, nên
$$5=\frac{5}{1}.$$

b) Ta có $12=12:1$, nên
$$12=\frac{12}{1}.$$

Số $1$ viết thành phân số có mẫu số là $6$ thì tử số cũng là $6$, vì $6:6=1$. Do đó
$$1=\frac{6}{6}.$$

Vậy $5=\dfrac{5}{1}$; $12=\dfrac{12}{1}$; $1=\dfrac{6}{6}$.

**Đáp số.** $\dfrac{5}{1}$; $\dfrac{12}{1}$; $\dfrac{6}{6}$.
:::

:::exercise
Vì sao không thể viết $5:0$ thành một phân số?

::hint
**Kiến thức:** số chia là mẫu số; phép chia cho $0$ không có nghĩa.

**Gợi ý các bước:**
1. Số chia của $5:0$ là số nào?
2. Em có thể dùng số chia ấy làm mẫu số không?

::solution
Thương của phép chia $5:0$ muốn viết thành phân số thì số chia $0$ phải làm mẫu số, tức là phân số $\dfrac{5}{0}$.

Mẫu số của phân số cho biết cái được chia thành bao nhiêu phần bằng nhau. Ta không thể chia $5$ thành $0$ phần bằng nhau, nên không có phân số $\dfrac{5}{0}$.

Vậy không thể viết $5:0$ thành một phân số vì mẫu số không được bằng $0$.

**Đáp số.** Vì mẫu số không được bằng $0$.
:::

:::exercise
Hà viết: "$2:3=\dfrac{3}{2}$." Hà sai ở đâu? Hãy viết lại cho đúng.

::hint
**Kiến thức:** $a:b=\dfrac{a}{b}$: số bị chia ở trên.

**Gợi ý các bước:**
1. Trong phép chia của Hà, số nào là số bị chia?
2. Số bị chia nằm ở tử số hay mẫu số?

::solution
Khi viết phép chia thành phân số, số bị chia là tử số và số chia là mẫu số.

Trong phép chia $2:3$, số bị chia là $2$ nên $2$ là tử số, số chia là $3$ nên $3$ là mẫu số. Hà đã viết ngược tử số và mẫu số, nên $2:3=\dfrac{3}{2}$ là sai.

Viết lại cho đúng:
$$2:3=\frac{2}{3}.$$

Vậy Hà viết ngược tử số và mẫu số; viết đúng là $2:3=\dfrac{2}{3}$.

**Đáp số.** $\dfrac{2}{3}$.
:::

:::exercise
Viết kết quả mỗi bài toán dưới dạng phân số:
a) Chia đều $2$ lít nước vào $3$ chai. Mỗi chai có bao nhiêu lít?
b) Chia đều $3$ lít nước vào $2$ chai. Mỗi chai có bao nhiêu lít?
c) Chia đều $6$ lít nước vào $6$ chai. Mỗi chai có bao nhiêu lít?

::hint
**Kiến thức:** số lít chia cho số chai.

**Gợi ý các bước:**
1. Viết phép chia cho từng câu.
2. Em viết thương dưới dạng phân số thế nào?

::solution
Bài giải

a) Chia đều $2$ lít nước vào $3$ chai thì mỗi chai có số lít nước là:
$$2:3=\frac{2}{3}\ \text{(lít)}$$

b) Chia đều $3$ lít nước vào $2$ chai thì mỗi chai có số lít nước là:
$$3:2=\frac{3}{2}\ \text{(lít)}$$

c) Chia đều $6$ lít nước vào $6$ chai thì mỗi chai có số lít nước là:
$$6:6=\frac{6}{6}=1\ \text{(lít)}$$

Vậy mỗi chai ở câu a) có $\dfrac{2}{3}$ lít, ở câu b) có $\dfrac{3}{2}$ lít, ở câu c) có $1$ lít.

**Đáp số.** a) $\dfrac{2}{3}$ lít; b) $\dfrac{3}{2}$ lít; c) $1$ lít.
:::

:::exercise Thử thách
Tìm số thích hợp thay cho dấu $?$:
a) $4:9=\dfrac{?}{9}$.
b) $12:?=\dfrac{12}{5}$.
c) $7:4=\dfrac{?}{4}$.

::hint
**Kiến thức:** $a:b=\dfrac{a}{b}$; so sánh số bị chia với tử số, số chia với mẫu số.

**Gợi ý các bước:**
1. Số bị chia là tử số.
2. Số chia là mẫu số.

::solution
Ta nhớ rằng $a:b=\dfrac{a}{b}$: số bị chia là tử số, số chia là mẫu số.

a) Ở $4:9=\dfrac{?}{9}$, số bị chia là $4$ nên tử số là $4$. Vậy $?=4$.

b) Ở $12:?=\dfrac{12}{5}$, mẫu số là $5$ nên số chia là $5$. Vậy $?=5$.

c) Ở $7:4=\dfrac{?}{4}$, số bị chia là $7$ nên tử số là $7$. Vậy $?=7$.

*Kiểm tra.* $4:9=\dfrac{4}{9}$; $12:5=\dfrac{12}{5}$; $7:4=\dfrac{7}{4}$. Đúng.

Vậy các số cần điền theo thứ tự là $4$, $5$ và $7$.

**Đáp số.** a) $4$; b) $5$; c) $7$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Thương của phép chia $5:8$ viết thành phân số là
A. $\dfrac{8}{5}$.
B. $5+8$.
C. $\dfrac{5}{8}$.
D. $13$.
::key C
Số bị chia $5$ là tử số, số chia $8$ là mẫu số. Phương án A là lỗi viết ngược.

::mc TH
Chia đều $3$ m dây cho $4$ bạn. Mỗi bạn được
A. $\dfrac{4}{3}$ m.
B. $3$ m.
C. $\dfrac{1}{4}$ m.
D. $\dfrac{3}{4}$ m.
::key D
$3:4=\dfrac{3}{4}$. Phương án A viết ngược.

::mc NB
Số $7$ viết dưới dạng phân số là
A. $\dfrac{7}{1}$.
B. $\dfrac{1}{7}$.
C. $\dfrac{7}{7}$.
D. $\dfrac{0}{7}$.
::key A
$7:1=7$ nên $7=\dfrac{7}{1}$. Phương án C bằng $1$, không phải $7$.

::mc NB
Phân số $\dfrac{9}{4}$ là thương của phép chia
A. $4:9$.
B. $9:4$.
C. $9+4$.
D. $9-4$.
::key B
Tử số là số bị chia, mẫu số là số chia, nên $\dfrac{9}{4}=9:4$.

::tf NB TH TH TH
Em xét các phép chia và phân số.
a) $3:5=\dfrac{3}{5}$.
b) $5:3=\dfrac{3}{5}$.
c) $\dfrac{8}{8}=1$.
d) Có thể viết $5:0$ thành phân số $\dfrac{5}{0}$.
::key Đ S Đ S
a) Đúng. b) Sai: $5:3=\dfrac{5}{3}$. c) Đúng: $8:8=1$. d) Sai: không chia cho $0$.

::sa TH
Biết $12:?=\dfrac{12}{5}$. Số cần điền vào $?$ là bao nhiêu?
::key 5
Số chia là mẫu số, nên $?=5$.

::sa NB
Phân số $\dfrac{10}{10}$ bằng số nào?
::key 1
$10:10=1$.

::sa NB
Cô giáo chia đều $5$ chiếc bánh cho $8$ bạn trực nhật. Viết phân số chỉ phần bánh của mỗi bạn (tính theo chiếc bánh). Hỏi tử số của phân số đó là bao nhiêu?
::key 5
Mỗi bạn được $5:8=\dfrac{5}{8}$ (chiếc bánh). Tử số của $\dfrac{5}{8}$ là $5$.
:::
