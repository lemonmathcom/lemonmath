---
title: Các nguyên lí đếm và nguyên lí Dirichlet
description: Quy tắc cộng, quy tắc nhân, hoán vị, chỉnh hợp, tổ hợp có lặp và không lặp, hoán vị vòng, đếm bằng song ánh và nguyên lí Dirichlet.
minutes: 55
---

:::goals
- Dùng thành thạo quy tắc cộng, quy tắc nhân và phép đếm phần bù.
- Phân biệt và tính hoán vị, chỉnh hợp, tổ hợp, cả khi có lặp và khi xếp quanh vòng tròn.
- Đếm một tập khó bằng cách lập song ánh với một tập dễ đếm.
- Phát biểu và vận dụng nguyên lí Dirichlet, kể cả dạng tổng quát.
:::

Toán rời rạc là toán của những thứ đếm được: mật khẩu, mạng máy tính, lịch thi, đường đi giữa các thành phố. Câu hỏi đầu tiên của môn học rất giản dị: **có bao nhiêu?** Có bao nhiêu mật khẩu tám kí tự, bao nhiêu cách xếp lịch, bao nhiêu đường đi ngắn nhất. Biết đếm giúp bạn ước lượng một thuật toán chạy lâu đến đâu, một mật khẩu khó đoán đến mức nào, và một bài toán có đáng để thử hết các trường hợp hay không.

Bạn đã gặp hoán vị, chỉnh hợp, tổ hợp ở lớp 10. Bài này đi xa hơn ở hai hướng: đếm khi các phần tử được phép lặp lại, và những kĩ thuật suy nghĩ như đếm phần bù, lập song ánh và nguyên lí Dirichlet. Đó là những công cụ mà bạn sẽ dùng suốt môn Toán rời rạc và cả trong lập trình.

:::note Bài này trong đề cương
Ứng với chương bài toán đếm của học phần Toán rời rạc ở Đại học Bách khoa Hà Nội; theo chuẩn ACM CS2023, thuộc phần Toán rời rạc bắt buộc của ngành Khoa học máy tính.
:::

## Quy tắc cộng và quy tắc nhân

:::theorem Hai quy tắc đếm cơ bản
- **Quy tắc cộng:** nếu một việc được làm theo cách thứ nhất ($m$ khả năng) **hoặc** cách thứ hai ($n$ khả năng), hai cách không trùng nhau, thì có $m+n$ khả năng.
- **Quy tắc nhân:** nếu một việc gồm hai bước liên tiếp, bước một có $m$ khả năng và với mỗi khả năng đó bước hai có $n$ khả năng, thì có $mn$ khả năng.
:::

Khi đếm trực tiếp phức tạp, ta thường **đếm phần bù**: đếm tất cả, rồi trừ đi những trường hợp không thoả yêu cầu. Từ "ít nhất một" trong đề bài là dấu hiệu mạnh nhất để nghĩ tới cách này.

:::example Mật khẩu có ít nhất một chữ số
Một mật khẩu gồm $8$ kí tự, mỗi kí tự là một trong $26$ chữ cái thường hoặc $10$ chữ số. Có bao nhiêu mật khẩu chứa ít nhất một chữ số?

**Lời giải.** Tất cả mật khẩu: $36^8$. Mật khẩu không có chữ số nào: $26^8$. Vậy số mật khẩu cần tìm là
$$36^8-26^8=2\,612\,282\,842\,880.$$
Nếu đếm trực tiếp theo "có đúng $1$, đúng $2$, …, đúng $8$ chữ số", bạn phải tính tám số hạng; đếm phần bù chỉ cần một phép trừ.
:::

## Hoán vị, chỉnh hợp, tổ hợp

:::definition Bốn cách chọn $k$ phần tử từ $n$ phần tử
| | Có thứ tự | Không thứ tự |
|---|---|---|
| **Không lặp** | chỉnh hợp $A_n^k=\dfrac{n!}{(n-k)!}$ | tổ hợp $C_n^k=\dbinom nk=\dfrac{n!}{k!(n-k)!}$ |
| **Có lặp** | chỉnh hợp lặp $n^k$ | tổ hợp lặp $\dbinom{n+k-1}{k}$ |
:::

Hai câu hỏi quyết định bạn dùng ô nào: **thứ tự có quan trọng không** (đổi chỗ hai phần tử có cho kết quả khác không) và **có được lặp không**.

:::theorem Hoán vị lặp và hoán vị vòng
- Số cách xếp $n$ phần tử, trong đó có $n_1$ phần tử loại $1$ giống nhau, …, $n_k$ phần tử loại $k$ giống nhau ($n_1+\dots+n_k=n$), là $\dfrac{n!}{n_1!\,n_2!\cdots n_k!}$.
- Số cách xếp $n$ người quanh một bàn tròn (hai cách xếp coi là như nhau nếu xoay được thành nhau) là $(n-1)!$.
:::

:::example Hoán vị lặp và tổ hợp lặp
a) Có bao nhiêu cách xếp các chữ cái của từ MISSISSIPPI? b) Có bao nhiêu cách chọn $10$ viên bi từ $4$ màu (mỗi màu có rất nhiều bi, bi cùng màu như nhau)?

**Lời giải.** a) Từ này có $11$ chữ: M một lần, I bốn lần, S bốn lần, P hai lần. Số cách xếp là
$$\frac{11!}{1!\,4!\,4!\,2!}=34\,650.$$
b) Đây là tổ hợp lặp chập $10$ của $4$: $\dbinom{4+10-1}{10}=\dbinom{13}3=286$.
:::

Công thức tổ hợp lặp có một cách nhìn rất đẹp, gọi là **phương pháp chia kẹo**: mỗi cách chọn ứng với một dãy gồm $10$ ngôi sao (các viên bi) và $3$ vạch ngăn (chia $4$ màu). Chẳng hạn $\star\star|\star\star\star\star||\star\star\star\star$ nghĩa là $2$ đỏ, $4$ xanh, $0$ vàng, $4$ trắng. Đếm các dãy như vậy là chọn vị trí cho $3$ vạch trong $13$ chỗ.

## Đếm bằng song ánh

:::theorem Nguyên lí song ánh
Nếu có một song ánh giữa hai tập hữu hạn $A$ và $B$ thì $\lvert A\rvert=\lvert B\rvert$.
:::

Khi một tập khó đếm, ta tìm cách "mã hoá" mỗi phần tử của nó thành một đối tượng dễ đếm hơn. Phương pháp chia kẹo ở trên chính là một song ánh.

:::example Đường đi trên lưới
Một con robot đi từ điểm $(0;0)$ đến điểm $(5;3)$ trên lưới, mỗi bước sang phải hoặc lên trên một đơn vị. Có bao nhiêu đường đi?

**Lời giải.** Mỗi đường đi gồm đúng $8$ bước, trong đó $5$ bước sang phải (P) và $3$ bước lên (L). Mỗi đường đi ứng với đúng một dãy $8$ chữ gồm $5$ chữ P và $3$ chữ L, và ngược lại. Số dãy là $\dbinom83=56$.
:::

## Nguyên lí Dirichlet

:::theorem Nguyên lí Dirichlet (nguyên lí chuồng bồ câu)
Nếu xếp $n$ đồ vật vào $k$ hộp thì có ít nhất một hộp chứa không ít hơn $\left\lceil\dfrac nk\right\rceil$ đồ vật. Riêng khi $n>k$, có một hộp chứa ít nhất hai đồ vật.
:::

Nguyên lí này hiển nhiên đến mức dễ coi thường, nhưng nó chứng minh được những điều bất ngờ. Cái khó luôn nằm ở việc chọn đúng **hộp** là gì.

:::example Hai số có tổng bằng $11$
Chứng minh: chọn $6$ số bất kì trong các số $1,2,\dots,10$, luôn có hai số có tổng bằng $11$.

**Lời giải.** Chia $10$ số thành $5$ hộp: $\{1;10\}$, $\{2;9\}$, $\{3;8\}$, $\{4;7\}$, $\{5;6\}$. Chọn $6$ số vào $5$ hộp, theo nguyên lí Dirichlet có một hộp chứa hai số được chọn, và hai số đó có tổng bằng $11$.
:::

## Các dạng bài thường gặp trong đề thi

Câu đếm trong đề Toán rời rạc thường gồm hai đến ba ý nhỏ, mỗi ý một kĩ thuật. Trước khi tính, bạn hãy viết một câu trả lời hai câu hỏi: có thứ tự không, có lặp không.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Đếm có điều kiện "ít nhất một" | "ít nhất", "có chứa" | đếm phần bù |
| Số có chữ số khác nhau, chẵn, chia hết | điều kiện ở chữ số đầu hoặc cuối | xét chữ số bị ràng buộc trước, chia trường hợp |
| Xếp có phần tử giống nhau | chữ cái lặp, đồ vật cùng loại | hoán vị lặp $\frac{n!}{n_1!\cdots n_k!}$ |
| Chia đồ vật giống nhau, nghiệm nguyên | $x_1+\dots+x_n=k$ | chia kẹo: $\binom{n+k-1}{n-1}$ |
| Chứng minh tồn tại | "luôn có", "chứng minh có hai…" | Dirichlet: chọn hộp khéo léo |

:::example Số chẵn có các chữ số khác nhau (đề thi)
Có bao nhiêu số tự nhiên chẵn có $5$ chữ số đôi một khác nhau?

**Lời giải.** Gọi số là $\overline{abcde}$, $a\neq0$, $e$ chẵn. Chia hai trường hợp theo $e$:
- $e=0$: $a$ có $9$ cách, $b,c,d$ có $8\cdot7\cdot6$ cách: $9\cdot336=3024$ số.
- $e\in\{2;4;6;8\}$: $e$ có $4$ cách, $a$ có $8$ cách (khác $0$ và khác $e$), $b,c,d$ có $8\cdot7\cdot6$ cách: $4\cdot8\cdot336=10\,752$ số.

Tổng cộng $3024+10\,752=13\,776$ số. Phải tách trường hợp $e=0$ vì khi đó $a$ có nhiều lựa chọn hơn.
:::

:::example Nghiệm nguyên dương (đề thi)
Phương trình $x_1+x_2+x_3+x_4=12$ có bao nhiêu nghiệm nguyên dương?

**Lời giải.** Đặt $y_i=x_i-1\geq0$: $y_1+y_2+y_3+y_4=8$. Số nghiệm nguyên không âm là $\dbinom{8+3}{3}=\dbinom{11}3=165$.

Cách nhìn khác: xếp $12$ ngôi sao thành hàng, chọn $3$ trong $11$ khe giữa chúng để đặt vạch ngăn, cũng được $\binom{11}3$.
:::

## Thuật ngữ

:::terms
- quy tắc cộng, quy tắc nhân | sum rule, product rule
- hoán vị | permutation
- chỉnh hợp | $k$-permutation, arrangement
- tổ hợp | combination
- tổ hợp lặp | combination with repetition, multiset
- hoán vị vòng | circular permutation
- phương pháp chia kẹo | stars and bars
- song ánh | bijection
- nguyên lí Dirichlet | pigeonhole principle
:::

## Tóm tắt

- Quy tắc cộng cho "hoặc" (không trùng nhau), quy tắc nhân cho "rồi".
- "Ít nhất một": đếm phần bù.
- Có thứ tự hay không, có lặp hay không quyết định dùng $A_n^k$, $C_n^k$, $n^k$ hay $\binom{n+k-1}k$.
- Hoán vị lặp $\frac{n!}{n_1!\cdots n_k!}$; hoán vị vòng $(n-1)!$.
- Dirichlet: $n$ đồ vật, $k$ hộp thì có hộp chứa ít nhất $\left\lceil\frac nk\right\rceil$.

## Luyện tập

Với mỗi bài, bạn hãy thử kiểm tra đáp số bằng một trường hợp nhỏ mà bạn liệt kê được bằng tay. Nếu công thức cho kết quả sai ở trường hợp nhỏ, nó chắc chắn sai ở trường hợp lớn.

:::exercise
Một biển số gồm $2$ chữ cái (trong $26$ chữ) rồi $4$ chữ số. Có bao nhiêu biển số?

::hint
**Kiến thức:** quy tắc nhân, chỉnh hợp lặp.

**Gợi ý các bước:**
1. Hai chữ cái: $26^2$.
2. Bốn chữ số: $10^4$.

::solution
$26^2\cdot10^4=6\,760\,000$.

**Đáp số.** $6\,760\,000$.
:::

:::exercise
Có bao nhiêu xâu nhị phân độ dài $10$ chứa đúng $3$ chữ số $1$?

::hint
**Kiến thức:** chọn vị trí cho các chữ số $1$.

**Gợi ý các bước:**
1. Chọn $3$ trong $10$ vị trí.
2. Các vị trí còn lại là $0$.

::solution
$\binom{10}3=120$.

**Đáp số.** $120$.
:::

:::exercise
Có bao nhiêu cách xếp các chữ cái của từ BANANA?

::hint
**Kiến thức:** hoán vị lặp.

**Gợi ý các bước:**
1. A ba lần, N hai lần, B một lần.
2. $\frac{6!}{3!\,2!\,1!}$.

::solution
$\frac{720}{6\cdot2}=60$.

**Đáp số.** $60$.
:::

:::exercise
Có bao nhiêu cách xếp $8$ người quanh một bàn tròn sao cho An và Bình ngồi cạnh nhau?

::hint
**Kiến thức:** coi An và Bình là một khối.

**Gợi ý các bước:**
1. $7$ "người" quanh bàn tròn: $6!$ cách.
2. Trong khối, An và Bình đổi chỗ được: nhân $2$.

::solution
$6!\cdot2=1440$.

**Đáp số.** $1440$.
:::

:::exercise
Từ $6$ nam và $4$ nữ, có bao nhiêu cách chọn một nhóm $5$ người có ít nhất $2$ nữ?

::hint
**Kiến thức:** đếm phần bù.

**Gợi ý các bước:**
1. Tất cả: $\binom{10}5$.
2. Trừ nhóm không có nữ và nhóm có đúng $1$ nữ.

::solution
$\binom{10}5-\binom65-4\binom64=252-6-60=186$.

**Đáp số.** $186$.
:::

:::exercise
Một tiệm bánh có $5$ loại bánh rán. Có bao nhiêu cách mua $12$ chiếc (bánh cùng loại coi như giống nhau)?

::hint
**Kiến thức:** tổ hợp lặp chập $12$ của $5$.

**Gợi ý các bước:**
1. $12$ ngôi sao, $4$ vạch.
2. $\binom{16}4$.

::solution
$\binom{16}4=1820$.

**Đáp số.** $1820$.
:::

:::exercise
Chứng minh: chọn $51$ số bất kì trong các số $1,2,\dots,100$, luôn có hai số liên tiếp.

::hint
**Kiến thức:** nguyên lí Dirichlet.

**Gợi ý các bước:**
1. Hộp: $\{1;2\},\{3;4\},\dots,\{99;100\}$.
2. Có $50$ hộp.

::solution
$51$ số vào $50$ hộp, có hộp chứa hai số được chọn; hai số trong cùng hộp là hai số liên tiếp.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Một robot đi trên lưới từ $(0;0)$ đến $(5;3)$, mỗi bước sang phải hoặc lên trên. Có bao nhiêu đường đi qua điểm $(2;1)$?

::hint
**Kiến thức:** quy tắc nhân cho hai chặng.

**Gợi ý các bước:**
1. Từ $(0;0)$ đến $(2;1)$: $\binom31$.
2. Từ $(2;1)$ đến $(5;3)$: $\binom52$.

::solution
$\binom31\cdot\binom52=3\cdot10=30$, tức hơn một nửa trong $56$ đường đi.

**Đáp số.** $30$.
:::

:::exercise Vận dụng
a) Có bao nhiêu cách chia $10$ cái kẹo giống nhau cho $4$ em bé sao cho em nào cũng có ít nhất một cái? b) Nếu $10$ món quà đôi một khác nhau, mỗi món tặng cho một em bất kì, thì có bao nhiêu cách?

::hint
**Kiến thức:** kẹo giống nhau thì chia kẹo; quà khác nhau thì quy tắc nhân.

**Gợi ý các bước:**
1. a) Phát trước mỗi em $1$ cái, còn $6$ cái chia tự do.
2. b) Mỗi món có $4$ lựa chọn.

::solution
a) $\binom{6+3}3=\binom93=84$. b) $4^{10}=1\,048\,576$.

Hai câu chỉ khác nhau ở chữ "giống nhau" và "khác nhau", nhưng đáp số chênh nhau hơn mười nghìn lần.

**Đáp số.** a) $84$; b) $1\,048\,576$.
:::

:::exercise Thử thách
Chứng minh: trong $6$ người bất kì, luôn có $3$ người đôi một quen nhau hoặc $3$ người đôi một không quen nhau.

::hint
**Kiến thức:** Dirichlet áp dụng cho một người cố định.

**Gợi ý các bước:**
1. Xét người A; $5$ người còn lại chia thành hai hộp "quen A" và "không quen A".
2. Một hộp có ít nhất $3$ người; xét quan hệ giữa $3$ người đó.

::solution
Theo Dirichlet, một trong hai hộp có ít nhất $\lceil5/2\rceil=3$ người. Giả sử B, C, D đều quen A (trường hợp kia làm tương tự, đổi vai trò "quen" và "không quen"). Nếu hai người nào đó trong B, C, D quen nhau, chẳng hạn B và C, thì A, B, C đôi một quen nhau. Nếu không, B, C, D đôi một không quen nhau.

Kết quả này nói rằng số Ramsey $R(3,3)\leq6$; với $5$ người thì khẳng định có thể sai, nên $R(3,3)=6$.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Số cách xếp $5$ quyển sách khác nhau thành một hàng là
A. $25$.
B. $120$.
C. $60$.
D. $5$.
::key B
$5!=120$.

::mc TH
Số tập con của một tập có $6$ phần tử là
A. $64$.
B. $36$.
C. $720$.
D. $12$.
::key A
Mỗi phần tử có hai lựa chọn: thuộc hoặc không thuộc tập con.

::mc TH
Phương trình $x+y+z=5$ có bao nhiêu nghiệm nguyên không âm?
A. $15$.
B. $10$.
C. $35$.
D. $21$.
::key D
$\binom{5+2}2=21$.

::mc VD
Cần ít nhất bao nhiêu học sinh để chắc chắn có $3$ bạn sinh cùng tháng?
A. $24$.
B. $36$.
C. $25$.
D. $13$.
::key C
$2\cdot12+1=25$.

::tf NB TH TH VD
Xét tính đúng sai của các mệnh đề sau:
a) $\binom73=35$.
b) $\binom73=\binom74$.
c) Số tập con $3$ phần tử của một tập $7$ phần tử là $A_7^3=210$.
d) Số cách chọn một lớp trưởng và một bí thư (khác nhau) từ $7$ bạn là $42$.
::key Đ Đ S Đ
a) Đúng. b) Đúng. c) Sai: tập con không có thứ tự, đáp số là $\binom73=35$. d) Đúng: $7\cdot6=42$.

::sa TH
Có bao nhiêu xâu nhị phân độ dài $8$?
::key 256
$2^8=256$.

::sa VD
Một robot đi trên lưới từ $(0;0)$ đến $(4;4)$, mỗi bước sang phải hoặc lên trên một đơn vị. Có bao nhiêu đường đi?
::key 70
$\binom84=70$.
:::
