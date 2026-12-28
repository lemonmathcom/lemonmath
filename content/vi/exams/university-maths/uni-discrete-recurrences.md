---
title: Hệ thức truy hồi và quy nạp mạnh
description: Định nghĩa đệ quy, quy nạp mạnh, lập hệ thức truy hồi cho bài toán đếm, giải hệ thức truy hồi tuyến tính thuần nhất và không thuần nhất hệ số hằng.
minutes: 60
---

:::goals
- Hiểu định nghĩa đệ quy và chứng minh bằng quy nạp mạnh.
- Lập hệ thức truy hồi cho một bài toán đếm.
- Giải hệ thức truy hồi tuyến tính thuần nhất hệ số hằng bằng phương trình đặc trưng, kể cả khi có nghiệm kép.
- Tìm nghiệm riêng của hệ thức không thuần nhất với vế phải dạng đa thức hoặc hàm mũ.
:::

Nhiều bài toán đếm rất khó giải trực tiếp, nhưng lại dễ nếu ta hỏi: **lời giải cho $n$ liên quan thế nào tới lời giải cho $n-1$?** Bài toán tháp Hà Nội là ví dụ kinh điển: muốn chuyển $n$ đĩa, trước hết phải chuyển $n-1$ đĩa phía trên sang cọc phụ. Từ một quan sát nhỏ như thế, ta có một **hệ thức truy hồi**, và từ hệ thức truy hồi ta tìm được công thức tường minh.

Bạn sẽ thấy bài này giống bài phương trình vi phân tuyến tính cấp hai một cách kì lạ: cũng phương trình đặc trưng, cũng ba trường hợp nghiệm, cũng nghiệm tổng quát bằng nghiệm thuần nhất cộng nghiệm riêng. Hệ thức truy hồi chính là phiên bản rời rạc của phương trình vi phân, và trong lập trình, nó là ngôn ngữ để phân tích thời gian chạy của các thuật toán đệ quy.

:::note Bài này trong đề cương
Ứng với chương hệ thức truy hồi của Toán rời rạc ở Đại học Bách khoa Hà Nội; theo chuẩn ACM CS2023, thuộc phần Toán rời rạc và phân tích thuật toán.
:::

## Định nghĩa đệ quy và quy nạp mạnh

Một dãy được **định nghĩa đệ quy** khi ta cho vài giá trị đầu và một quy tắc tính số hạng sau từ các số hạng trước. Dãy Fibonacci: $F_1=F_2=1$, $F_n=F_{n-1}+F_{n-2}$ với $n\geq3$.

:::theorem Nguyên lí quy nạp mạnh
Giả sử $P(n_0)$ đúng, và với mọi $k\geq n_0$, nếu $P(n_0),P(n_0+1),\dots,P(k)$ cùng đúng thì $P(k+1)$ đúng. Khi đó $P(n)$ đúng với mọi $n\geq n_0$.
:::

Quy nạp mạnh tiện khi bước $k+1$ cần dựa vào một bước sớm hơn $k$, chứ không chỉ bước ngay trước.

:::example Trả tiền bằng tem $4$ và $5$
Chứng minh mọi số tiền từ $12$ đồng trở lên đều trả đúng được bằng tem loại $4$ đồng và $5$ đồng.

**Lời giải.** Các trường hợp đầu: $12=4+4+4$, $13=4+4+5$, $14=4+5+5$, $15=5+5+5$. Với $n\geq16$, giả sử mọi số tiền từ $12$ đến $n-1$ đều trả được. Vì $n-4\geq12$, số tiền $n-4$ trả được; thêm một tem $4$ đồng là trả được $n$.

Ở đây bước $n$ dựa vào bước $n-4$, nên cần bốn trường hợp đầu và quy nạp mạnh.
:::

## Lập hệ thức truy hồi

:::example Tháp Hà Nội
Có $n$ đĩa to nhỏ khác nhau xếp trên cọc A, đĩa nhỏ ở trên. Mỗi lần chuyển một đĩa sang cọc khác, không được đặt đĩa to lên đĩa nhỏ. Cần ít nhất bao nhiêu lần chuyển để đưa cả $n$ đĩa sang cọc C?

**Lời giải.** Gọi $H_n$ là số lần chuyển ít nhất. Để chuyển đĩa to nhất, $n-1$ đĩa trên phải nằm hết ở cọc B: cần $H_{n-1}$ lần. Chuyển đĩa to nhất sang C: $1$ lần. Đưa $n-1$ đĩa từ B sang C: $H_{n-1}$ lần. Vậy
$$H_n=2H_{n-1}+1,\qquad H_1=1.$$
Thử vài giá trị: $1,3,7,15,\dots$ gợi ý $H_n=2^n-1$, và quy nạp xác nhận: $2\left(2^{n-1}-1\right)+1=2^n-1$.
:::

:::example Xâu nhị phân không có hai số $1$ liền nhau
Gọi $b_n$ là số xâu nhị phân độ dài $n$ không có hai chữ số $1$ đứng liền nhau. Lập hệ thức truy hồi cho $b_n$.

**Lời giải.** Xét chữ số cuối. Nếu là $0$, phần đứng trước là một xâu hợp lệ độ dài $n-1$: có $b_{n-1}$ cách. Nếu là $1$, chữ số trước nó phải là $0$, và phần trước đó là xâu hợp lệ độ dài $n-2$: có $b_{n-2}$ cách. Vậy
$$b_n=b_{n-1}+b_{n-2},\qquad b_1=2,\ b_2=3.$$
Đây chính là dãy Fibonacci dịch đi hai chỉ số: $b_n=F_{n+2}$, chẳng hạn $b_5=F_7=13$.
:::

## Hệ thức tuyến tính thuần nhất hệ số hằng

Xét $a_n=c_1a_{n-1}+c_2a_{n-2}$. Thử nghiệm dạng $a_n=r^n$: chia cho $r^{n-2}$ được **phương trình đặc trưng** $r^2-c_1r-c_2=0$.

:::theorem Nghiệm tổng quát của hệ thức cấp hai
| Nghiệm của $r^2-c_1r-c_2=0$ | Nghiệm tổng quát |
|---|---|
| Hai nghiệm phân biệt $r_1\neq r_2$ | $a_n=Ar_1^n+Br_2^n$ |
| Nghiệm kép $r$ | $a_n=(A+Bn)r^n$ |

Hai hằng số $A,B$ tìm từ hai giá trị đầu.
:::

:::example Hai nghiệm phân biệt và nghiệm kép
a) Giải $a_n=5a_{n-1}-6a_{n-2}$, $a_0=1$, $a_1=0$. b) Giải $a_n=4a_{n-1}-4a_{n-2}$, $a_0=1$, $a_1=4$.

**Lời giải.** a) $r^2-5r+6=0$, $r=2$ hoặc $r=3$: $a_n=A2^n+B3^n$. Từ $A+B=1$, $2A+3B=0$ được $A=3$, $B=-2$:
$$a_n=3\cdot2^n-2\cdot3^n.$$
b) $r^2-4r+4=0$, nghiệm kép $r=2$: $a_n=(A+Bn)2^n$. Từ $a_0=A=1$, $a_1=2(A+B)=4$ được $B=1$:
$$a_n=(n+1)2^n.$$
:::

## Hệ thức không thuần nhất

Với $a_n=c_1a_{n-1}+c_2a_{n-2}+f(n)$, nghiệm tổng quát bằng nghiệm tổng quát của phần thuần nhất cộng một **nghiệm riêng**. Cách đoán nghiệm riêng giống hệt phương pháp hệ số bất định ở phương trình vi phân:

- $f(n)$ là đa thức bậc $k$: thử đa thức bậc $k$; nếu $1$ là nghiệm đặc trưng bội $s$, nhân thêm $n^s$.
- $f(n)=C\beta^n$: thử $D\beta^n$; nếu $\beta$ là nghiệm đặc trưng bội $s$, nhân thêm $n^s$.

:::example Vế phải hàm mũ
Giải $a_n=3a_{n-1}+2^n$, $a_0=1$.

**Lời giải.** Phần thuần nhất: $a_n=A3^n$. Vì $2$ không là nghiệm đặc trưng, thử $p_n=C2^n$: $C2^n=3C2^{n-1}+2^n$, chia cho $2^{n-1}$: $2C=3C+2$, nên $C=-2$. Vậy $a_n=A3^n-2^{n+1}$; từ $a_0=A-2=1$ được $A=3$:
$$a_n=3^{n+1}-2^{n+1}.$$
Kiểm tra: $a_1=9-4=5=3\cdot1+2$.
:::

:::graph Số lần chuyển ít nhất của tháp Hà Nội $H_n=2^n-1$ tăng theo hàm mũ: mỗi lần thêm một đĩa, số bước tăng gấp đôi
alt: Các điểm tại n = 1 đến 8 nằm trên đường cong hàm mũ 2 mũ x trừ 1, đi từ 1 lên 255
x: -0.3..8.6
y: -10..270
plot: 2^x-1 ; 0.8..8.2 ; dashed
point: (1, 1)
point: (2, 3)
point: (3, 7)
point: (4, 15)
point: (5, 31)
point: (6, 63)
point: (7, 127)
point: (8, 255) "H₈ = 255"
:::

## Các dạng bài thường gặp trong đề thi

Câu hệ thức truy hồi trong đề thường có hai phần: lập hệ thức cho một bài toán đếm, rồi giải hệ thức (của chính bài đó hoặc một hệ thức cho sẵn). Phần lập hệ thức là nơi bạn cần lập luận rõ ràng nhất.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Lập hệ thức | "gọi $a_n$ là số…", đếm xâu, cách lát, cách đi | xét phần tử cuối (hoặc bước đầu), chia trường hợp |
| Thuần nhất, nghiệm phân biệt | $a_n=c_1a_{n-1}+c_2a_{n-2}$ | $Ar_1^n+Br_2^n$, giải hệ từ giá trị đầu |
| Nghiệm kép | $\Delta=0$ | $(A+Bn)r^n$ |
| Không thuần nhất | thêm $f(n)$ | thuần nhất + nghiệm riêng; cẩn thận khi trùng nghiệm đặc trưng |
| Chứng minh bằng quy nạp mạnh | mỗi bước dựa vào vài bước trước | kiểm tra đủ trường hợp đầu |

:::example Một hệ thức cấp hai (đề thi)
Giải $a_n=a_{n-1}+6a_{n-2}$, $a_0=3$, $a_1=6$.

**Lời giải.** $r^2-r-6=0$, $r=3$ hoặc $r=-2$: $a_n=A3^n+B(-2)^n$. Từ $A+B=3$, $3A-2B=6$ được $A=\frac{12}5$, $B=\frac35$:
$$a_n=\frac{12\cdot3^n+3\cdot(-2)^n}5.$$
Kiểm tra: $a_2=a_1+6a_0=24$, còn công thức cho $\frac{108+12}5=24$.
:::

:::example Leo cầu thang (đề thi)
Mỗi bước bạn leo $1$ hoặc $2$ bậc. Gọi $c_n$ là số cách leo hết $n$ bậc. Lập hệ thức truy hồi và tính $c_{10}$.

**Lời giải.** Bước cuối là $1$ bậc (trước đó đã leo $n-1$ bậc) hoặc $2$ bậc (trước đó leo $n-2$ bậc): $c_n=c_{n-1}+c_{n-2}$, $c_1=1$, $c_2=2$. Tính lần lượt: $1,2,3,5,8,13,21,34,55,89$. Vậy $c_{10}=89$.
:::

## Thuật ngữ

:::terms
- định nghĩa đệ quy | recursive definition
- quy nạp mạnh | strong induction
- hệ thức truy hồi | recurrence relation
- giá trị ban đầu | initial conditions
- phương trình đặc trưng | characteristic equation
- hệ thức tuyến tính thuần nhất | linear homogeneous recurrence
- nghiệm riêng | particular solution
- dãy Fibonacci | Fibonacci sequence
- tháp Hà Nội | Tower of Hanoi
:::

## Tóm tắt

- Quy nạp mạnh: được giả thiết mọi trường hợp nhỏ hơn đều đúng; nhớ kiểm tra đủ trường hợp đầu.
- Lập hệ thức: xét phần tử cuối hoặc bước cuối, chia trường hợp.
- $a_n=c_1a_{n-1}+c_2a_{n-2}$: giải $r^2-c_1r-c_2=0$; nghiệm phân biệt cho $Ar_1^n+Br_2^n$, nghiệm kép cho $(A+Bn)r^n$.
- Không thuần nhất: thuần nhất + nghiệm riêng, nhân $n^s$ khi trùng nghiệm đặc trưng.

## Luyện tập

Sau khi tìm được công thức, bạn hãy tính lại $a_2$ hoặc $a_3$ bằng hệ thức và so với công thức. Một phép thử nhỏ như vậy bắt được gần như mọi lỗi tính hằng số.

:::exercise
Giải $a_n=2a_{n-1}+3$, $a_0=1$.

::hint
**Kiến thức:** nghiệm riêng là hằng số.

**Gợi ý các bước:**
1. $p=2p+3$ cho $p=-3$.
2. $a_n=A2^n-3$, thay $a_0$.

::solution
$A-3=1$, $A=4$. Vậy $a_n=4\cdot2^n-3=2^{n+2}-3$.

**Đáp số.** $a_n=2^{n+2}-3$.
:::

:::exercise
Giải $a_n=7a_{n-1}-10a_{n-2}$, $a_0=2$, $a_1=1$.

::hint
**Kiến thức:** $r^2-7r+10=0$.

**Gợi ý các bước:**
1. $r=2$, $r=5$.
2. $A+B=2$, $2A+5B=1$.

::solution
$A=3$, $B=-1$. Vậy $a_n=3\cdot2^n-5^n$.

**Đáp số.** $a_n=3\cdot2^n-5^n$.
:::

:::exercise
Giải $a_n=6a_{n-1}-9a_{n-2}$, $a_0=1$, $a_1=6$.

::hint
**Kiến thức:** nghiệm kép $r=3$.

**Gợi ý các bước:**
1. $a_n=(A+Bn)3^n$.
2. $A=1$, $3(A+B)=6$.

::solution
$B=1$. Vậy $a_n=(n+1)3^n$.

**Đáp số.** $a_n=(n+1)3^n$.
:::

:::exercise
Tháp Hà Nội có $10$ đĩa cần ít nhất bao nhiêu lần chuyển?

::hint
**Kiến thức:** $H_n=2^n-1$.

**Gợi ý các bước:**
1. $n=10$.
2. $2^{10}=1024$.

::solution
$H_{10}=1023$. Với $64$ đĩa như truyền thuyết, nếu mỗi giây chuyển một đĩa thì cần hơn $500$ tỉ năm.

**Đáp số.** $1023$.
:::

:::exercise
Có bao nhiêu xâu nhị phân độ dài $6$ không có hai chữ số $1$ liền nhau?

::hint
**Kiến thức:** $b_n=b_{n-1}+b_{n-2}$, $b_1=2$, $b_2=3$.

**Gợi ý các bước:**
1. Tính $b_3,b_4,b_5$.
2. Tính $b_6$.

::solution
$b_3=5$, $b_4=8$, $b_5=13$, $b_6=21$.

**Đáp số.** $21$.
:::

:::exercise
Gọi $R_n$ là số miền lớn nhất mà $n$ đường thẳng chia mặt phẳng. Chứng minh $R_n=R_{n-1}+n$ và tìm công thức của $R_n$.

::hint
**Kiến thức:** đường thẳng thứ $n$ cắt $n-1$ đường kia tại $n-1$ điểm.

**Gợi ý các bước:**
1. $n-1$ giao điểm chia đường thẳng mới thành $n$ đoạn, mỗi đoạn tách một miền làm đôi.
2. $R_0=1$, cộng dồn.

::solution
Mỗi đoạn của đường thẳng mới chia một miền cũ thành hai, nên số miền tăng thêm $n$. Do đó $R_n=1+(1+2+\dots+n)=1+\frac{n(n+1)}2$. Chẳng hạn $R_5=16$.

**Đáp số.** $R_n=1+\frac{n(n+1)}2$.
:::

:::exercise
Chứng minh bằng quy nạp mạnh: mọi số nguyên $n\geq2$ đều viết được thành tích các số nguyên tố.

::hint
**Kiến thức:** quy nạp mạnh.

**Gợi ý các bước:**
1. Nếu $n$ nguyên tố thì xong.
2. Nếu không, $n=ab$ với $2\leq a,b<n$; áp dụng giả thiết cho $a$ và $b$.

::solution
$n=2$ là số nguyên tố. Giả sử mọi số từ $2$ đến $n-1$ đều là tích các số nguyên tố. Nếu $n$ nguyên tố, xong. Nếu không, $n=ab$ với $2\leq a,b\leq n-1$; theo giả thiết quy nạp, $a$ và $b$ đều là tích các số nguyên tố, nên $n$ cũng vậy.

Quy nạp thường không đủ ở đây, vì $a$ và $b$ không phải là $n-1$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Giải $a_n=a_{n-1}+n$, $a_0=0$.

::hint
**Kiến thức:** cộng dồn các đẳng thức.

**Gợi ý các bước:**
1. $a_n=a_0+1+2+\dots+n$.
2. Dùng công thức tổng.

::solution
$a_n=\frac{n(n+1)}2$. Vì $1$ là nghiệm đặc trưng của $a_n=a_{n-1}$, nghiệm riêng phải là đa thức bậc hai, đúng như kết quả.

**Đáp số.** $a_n=\frac{n(n+1)}2$.
:::

:::exercise Vận dụng
Mỗi tháng, bạn gửi thêm $1$ triệu đồng vào một tài khoản có lãi $1\%$ mỗi tháng (tính trên số dư). Gọi $a_n$ là số dư (triệu đồng) sau $n$ tháng, $a_0=0$. Lập hệ thức truy hồi, tìm công thức và tính $a_{12}$.

::hint
**Kiến thức:** $a_n=1{,}01a_{n-1}+1$.

**Gợi ý các bước:**
1. Nghiệm riêng hằng $p=1{,}01p+1$, $p=-100$.
2. $a_n=A\cdot1{,}01^n-100$, $a_0=0$.

::solution
$A=100$, nên $a_n=100\left(1{,}01^n-1\right)$, và $a_{12}=100\left(1{,}01^{12}-1\right)\approx12{,}68$ triệu đồng. Sau một năm, tiền lãi tích luỹ khoảng $680$ nghìn đồng.

**Đáp số.** $a_n=100\left(1{,}01^n-1\right)$, $a_{12}\approx12{,}68$ triệu đồng.
:::

:::exercise Thử thách
Chứng minh công thức Binet $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$ với $\varphi=\frac{1+\sqrt5}2$, $\psi=\frac{1-\sqrt5}2$, rồi giải thích vì sao $F_n$ là số nguyên gần $\frac{\varphi^n}{\sqrt5}$ nhất.

::hint
**Kiến thức:** phương trình đặc trưng $r^2-r-1=0$.

**Gợi ý các bước:**
1. $F_n=A\varphi^n+B\psi^n$; dùng $F_0=0$, $F_1=1$.
2. Đánh giá $\left\lvert\frac{\psi^n}{\sqrt5}\right\rvert$.

::solution
Nghiệm đặc trưng là $\varphi,\psi$. Từ $F_0=A+B=0$ và $F_1=A\varphi+B\psi=1$ được $A(\varphi-\psi)=1$, mà $\varphi-\psi=\sqrt5$, nên $A=\frac1{\sqrt5}$, $B=-\frac1{\sqrt5}$.

Vì $\lvert\psi\rvert\approx0{,}618<1$, ta có $\left\lvert\frac{\psi^n}{\sqrt5}\right\rvert<\frac1{\sqrt5}<\frac12$ với mọi $n\geq0$. Do đó $F_n$ cách $\frac{\varphi^n}{\sqrt5}$ chưa tới $\frac12$, tức là số nguyên gần nhất. Điều kì diệu là một biểu thức chứa $\sqrt5$ lại luôn cho số nguyên.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Phương trình đặc trưng của $a_n=3a_{n-1}+4a_{n-2}$ là
A. $r^2+3r+4=0$.
B. $r^2-4r-3=0$.
C. $r^2-3r-4=0$.
D. $r^2-3r+4=0$.
::key C
Thay $a_n=r^n$ rồi chia cho $r^{n-2}$.

::mc TH
Nghiệm của $a_n=2a_{n-1}$, $a_0=5$ là
A. $a_n=5\cdot2^n$.
B. $a_n=2\cdot5^n$.
C. $a_n=5+2n$.
D. $a_n=10^n$.
::key A
Cấp số nhân công bội $2$.

::mc TH
Nếu phương trình đặc trưng có nghiệm kép $r=2$ thì nghiệm tổng quát là
A. $A2^n+B2^n$.
B. $A2^n+B(-2)^n$.
C. $(A+Bn)2^n$.
D. $An^2$.
::key C
Nghiệm kép cho thêm thừa số $n$.

::mc VD
Với $F_1=F_2=1$, $F_n=F_{n-1}+F_{n-2}$, giá trị $F_8$ là
A. $13$.
B. $34$.
C. $55$.
D. $21$.
::key D
$1,1,2,3,5,8,13,21$.

::tf NB TH TH VD
Xét hệ thức $a_n=5a_{n-1}-6a_{n-2}$. Xét tính đúng sai của các mệnh đề sau:
a) Phương trình đặc trưng có nghiệm $2$ và $3$.
b) $a_n=2^n$ thoả hệ thức.
c) $a_n=2^n+3^n$ thoả hệ thức.
d) Nếu $a_0=1$, $a_1=0$ thì $a_2=5$.
::key Đ Đ Đ S
a), b), c) Đúng. d) Sai: $a_2=5\cdot0-6\cdot1=-6$.

::sa TH
Tháp Hà Nội có $6$ đĩa cần ít nhất bao nhiêu lần chuyển?
::key 63
$2^6-1=63$.

::sa VD
Mỗi bước leo $1$ hoặc $2$ bậc. Có bao nhiêu cách leo hết $10$ bậc thang?
::key 89
$c_n=c_{n-1}+c_{n-2}$, $c_1=1$, $c_2=2$, nên $c_{10}=89$.
:::
