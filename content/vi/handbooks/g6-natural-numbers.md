---
title: Số tự nhiên, luỹ thừa và thứ tự thực hiện phép tính
slug: so-tu-nhien-luy-thua-lop-6
grade: 6
chapter: g6-natural-numbers
description: Cẩm nang Toán lớp 6 chương Tập hợp các số tự nhiên. Hệ thống kiến thức về tập hợp, ghi số, bốn phép tính, luỹ thừa, thứ tự thực hiện phép tính; 6 dạng toán có ví dụ giải chi tiết và 10 bài luyện có lời giải.
---

Mỗi ngày bạn gặp số tự nhiên hàng chục lần: số trang sách, số bước chân, số tiền mua bữa sáng. Chương đầu tiên của Toán lớp 6 giúp bạn nhìn những con số quen thuộc ấy một cách có hệ thống: viết chúng thành tập hợp, tính nhanh nhờ các tính chất, viết gọn phép nhân lặp lại bằng luỹ thừa và tính đúng một biểu thức dài nhờ thứ tự thực hiện phép tính. Nắm chắc chương này, mọi chương sau sẽ nhẹ nhàng hơn nhiều.

## Kiến thức cần nhớ

### 1. Tập hợp

:::definition Tập hợp và phần tử
- Một **tập hợp** gồm những đối tượng có chung một tính chất; mỗi đối tượng là một **phần tử**. Tên tập hợp viết bằng chữ in hoa: $A$, $B$, $M$, …
- $x$ thuộc $A$ viết là $x\in A$; $y$ không thuộc $A$ viết là $y\notin A$.
- Hai cách viết tập hợp: **liệt kê** các phần tử trong dấu $\{\ \}$, ví dụ $A=\{0;1;2;3\}$; hoặc **chỉ ra tính chất đặc trưng**, ví dụ $A=\{x\in\mathbb N\mid x<4\}$.
:::

Tập hợp các số tự nhiên là $\mathbb N=\{0;1;2;3;\dots\}$, tập hợp các số tự nhiên khác $0$ là $\mathbb N^*=\{1;2;3;\dots\}$.

### 2. Ghi số tự nhiên và thứ tự

- Hệ thập phân dùng mười chữ số $0,1,\dots,9$; cứ $10$ đơn vị ở một hàng thì bằng $1$ đơn vị ở hàng liền trước. Ví dụ $\overline{abc}=100a+10b+c$ (với $a\neq0$).
- Số La Mã dùng các kí tự $\mathrm{I}=1$, $\mathrm{V}=5$, $\mathrm{X}=10$; ví dụ $\mathrm{IV}=4$, $\mathrm{IX}=9$, $\mathrm{XIV}=14$, $\mathrm{XXVIII}=28$.
- Với hai số tự nhiên khác nhau, luôn có một số nhỏ hơn số kia. Nếu $a<b$ và $b<c$ thì $a<c$. Mỗi số tự nhiên có đúng một số liền sau; số $0$ là số tự nhiên nhỏ nhất.

### 3. Bốn phép tính và các tính chất

:::theorem Tính chất của phép cộng và phép nhân
Với mọi số tự nhiên $a$, $b$, $c$:
- Giao hoán: $a+b=b+a$; $\ a\cdot b=b\cdot a$.
- Kết hợp: $(a+b)+c=a+(b+c)$; $\ (a\cdot b)\cdot c=a\cdot(b\cdot c)$.
- Phân phối của phép nhân đối với phép cộng (và phép trừ): $a(b+c)=ab+ac$; $\ a(b-c)=ab-ac$ (khi $b\ge c$).
- Cộng với $0$, nhân với $1$: $a+0=a$; $\ a\cdot1=a$.
:::

- Phép trừ $a-b$ chỉ thực hiện được trong $\mathbb N$ khi $a\ge b$.
- Phép chia có dư: với $a,b\in\mathbb N$, $b\neq0$, luôn tìm được đúng một cặp số $q$, $r$ sao cho $a=b\cdot q+r$ với $0\le r<b$. Khi $r=0$ ta có phép chia hết.

### 4. Luỹ thừa với số mũ tự nhiên

:::definition Luỹ thừa
$a^n=\underbrace{a\cdot a\cdots a}_{n\ \text{thừa số}}$ với $n\in\mathbb N^*$. Ta đọc $a^n$ là "$a$ mũ $n$"; $a$ là **cơ số**, $n$ là **số mũ**. Quy ước $a^1=a$ và $a^0=1$ (với $a\neq0$).
:::

:::theorem Nhân, chia hai luỹ thừa cùng cơ số
$$a^m\cdot a^n=a^{m+n};\qquad a^m:a^n=a^{m-n}\ \ (a\neq0,\ m\ge n).$$
:::

Nên thuộc: $2^{10}=1\,024$; bình phương các số từ $1$ đến $20$; lập phương các số từ $1$ đến $10$; $10^n$ là số $1$ theo sau bởi $n$ chữ số $0$.

### 5. Thứ tự thực hiện phép tính

:::theorem Thứ tự thực hiện phép tính
1. Biểu thức không có dấu ngoặc: **luỹ thừa** trước, rồi **nhân và chia** (từ trái sang phải), cuối cùng **cộng và trừ** (từ trái sang phải).
2. Biểu thức có dấu ngoặc: làm trong ngoặc tròn $(\ )$ trước, rồi ngoặc vuông $[\ ]$, cuối cùng ngoặc nhọn $\{\ \}$.
:::

## Các dạng toán thường gặp

### Dạng 1. Viết tập hợp, dùng kí hiệu $\in$, $\notin$

**Phương pháp.** Đọc kĩ điều kiện của phần tử (thuộc $\mathbb N$ hay $\mathbb N^*$, dấu $<$ hay $\le$), rồi liệt kê từng phần tử, mỗi phần tử chỉ viết một lần.

:::example Viết tập hợp theo hai cách
Cho $B=\{x\in\mathbb N^*\mid x\le5\}$.

a) Viết $B$ bằng cách liệt kê các phần tử.

b) Điền kí hiệu thích hợp vào chỗ trống: $0\ \dots\ B$; $\ 5\ \dots\ B$.

**Lời giải.** a) $x\in\mathbb N^*$ nên $x\ge1$; $x\le5$ nên $x$ có thể là $1,2,3,4,5$. Vậy $B=\{1;2;3;4;5\}$.

b) $0\notin B$ (vì $0\notin\mathbb N^*$); $5\in B$ (vì điều kiện là $x\le5$, có dấu bằng).
:::

### Dạng 2. Ghi số, cấu tạo số và số La Mã

**Phương pháp.** Viết số theo các hàng: $\overline{abcd}=1000a+100b+10c+d$. Với số La Mã, đọc từ trái sang phải; kí tự nhỏ đứng **trước** kí tự lớn thì lấy kí tự lớn **trừ** kí tự nhỏ ($\mathrm{IV}=5-1$).

:::example Số có ba chữ số
Viết tất cả các số tự nhiên có ba chữ số khác nhau được lập từ ba chữ số $0$, $3$, $5$. Số lớn nhất bằng bao nhiêu? Viết số đó bằng số La Mã nếu được, hoặc giải thích vì sao không.

**Lời giải.** Chữ số hàng trăm phải khác $0$, nên là $3$ hoặc $5$.
- Hàng trăm là $3$: $305$; $350$.
- Hàng trăm là $5$: $503$; $530$.

Có $4$ số: $305$; $350$; $503$; $530$. Số lớn nhất là $530$.

Ở lớp 6 ta chỉ dùng số La Mã từ $1$ đến $30$ (các kí tự $\mathrm{I}$, $\mathrm{V}$, $\mathrm{X}$), nên không viết $530$ bằng số La Mã. Ví dụ với số nhỏ: $\mathrm{XXIX}=10+10+9=29$.
:::

### Dạng 3. Tính nhanh nhờ tính chất của phép tính

**Phương pháp.** Tìm các số cộng lại tròn chục, tròn trăm (giao hoán, kết hợp); tìm thừa số chung để đặt ra ngoài (phân phối); tách một số thành tổng hoặc hiệu cho dễ nhân.

:::example Tính nhanh
a) $47+125+53+75$.

b) $25\cdot37\cdot4$.

c) $36\cdot57+36\cdot43$.

d) $99\cdot28$.

**Lời giải.** a) $47+125+53+75=(47+53)+(125+75)=100+200=300$.

b) $25\cdot37\cdot4=(25\cdot4)\cdot37=100\cdot37=3\,700$.

c) $36\cdot57+36\cdot43=36\cdot(57+43)=36\cdot100=3\,600$.

d) $99\cdot28=(100-1)\cdot28=2\,800-28=2\,772$.
:::

### Dạng 4. Phép chia có dư

**Phương pháp.** Dùng $a=b\cdot q+r$ với $0\le r<b$. Câu hỏi "còn thừa", "nhiều nhất", "ít nhất cần" thường là bài toán chia có dư; nhớ xem có phải làm tròn lên không.

:::example Xếp học sinh lên xe
Khối 6 có $247$ học sinh đi tham quan. Mỗi xe chở được nhiều nhất $45$ học sinh. Cần ít nhất bao nhiêu xe?

**Lời giải.** Ta có $247=45\cdot5+22$. Năm xe chở được $225$ học sinh, còn $22$ học sinh chưa có chỗ nên cần thêm một xe nữa.

Vậy cần ít nhất $6$ xe.
:::

### Dạng 5. Tính và so sánh luỹ thừa

**Phương pháp.** Dùng định nghĩa để tính giá trị; dùng $a^m\cdot a^n=a^{m+n}$ và $a^m:a^n=a^{m-n}$ để viết gọn. Muốn so sánh hai luỹ thừa, đưa về **cùng cơ số** (so sánh số mũ) hoặc **cùng số mũ** (so sánh cơ số).

:::example Luỹ thừa
a) Viết gọn dưới dạng một luỹ thừa: $3^4\cdot3^5$; $\ 7^9:7^3$; $\ 2^3\cdot4$.

b) So sánh $2^{30}$ và $8^{9}$.

**Lời giải.** a) $3^4\cdot3^5=3^{4+5}=3^9$; $\ 7^9:7^3=7^{9-3}=7^6$; $\ 2^3\cdot4=2^3\cdot2^2=2^5$.

b) $8=2^3$ nên $8^9=\underbrace{2^3\cdot2^3\cdots2^3}_{9\ \text{thừa số}}=2^{27}$. Vì $30>27$ nên $2^{30}>2^{27}$, tức $2^{30}>8^9$.
:::

### Dạng 6. Tính giá trị biểu thức và tìm $x$

**Phương pháp.** Tính đúng thứ tự: ngoặc, luỹ thừa, nhân chia, cộng trừ. Khi tìm $x$, coi cả cụm chứa $x$ là một số chưa biết rồi đi ngược từng bước: số hạng chưa biết $=$ tổng $-$ số hạng đã biết; thừa số chưa biết $=$ tích $:$ thừa số đã biết; …

:::example Thứ tự thực hiện và tìm $x$
a) Tính $80-\left[130-(12-4)^2\right]:2$.

b) Tìm số tự nhiên $x$ biết $3\cdot(x+2)-5=31$.

**Lời giải.** a) Trong ngoặc tròn trước: $12-4=8$, $8^2=64$. Trong ngoặc vuông: $130-64=66$. Rồi chia: $66:2=33$. Cuối cùng: $80-33=47$.

b) $3\cdot(x+2)$ là số bị trừ: $3\cdot(x+2)=31+5=36$. Khi đó $x+2=36:3=12$, nên $x=12-2=10$.

Thử lại: $3\cdot(10+2)-5=36-5=31$. Vậy $x=10$.
:::

:::warning Những lỗi hay gặp
- **Nhầm $a^n$ với $a\cdot n$.** $2^3=2\cdot2\cdot2=8$, không phải $2\cdot3=6$.
- **Cộng cơ số khi nhân luỹ thừa.** $2^3\cdot3^2$ **không** bằng $6^5$. Công thức $a^m\cdot a^n=a^{m+n}$ chỉ dùng khi **cùng cơ số**: $2^3\cdot3^2=8\cdot9=72$.
- **Làm từ trái sang phải bất chấp thứ tự.** $5+3\cdot2=5+6=11$, không phải $8\cdot2=16$.
- **Quên quy ước $a^0=1$.** $5^0=1$, không phải $0$.
- **Chia có dư mà không làm tròn lên** khi câu hỏi là "cần ít nhất bao nhiêu".
:::

## Luyện tập

:::exercise
Viết các tập hợp sau bằng cách liệt kê phần tử:

a) $A=\{x\in\mathbb N\mid 7\le x<12\}$.

b) $M$ là tập hợp các chữ cái trong từ "SONG SONG".

::hint
**Kiến thức:** cách liệt kê phần tử; mỗi phần tử viết một lần.

**Gợi ý các bước:**
1. Xét dấu $\le$ và $<$ ở hai đầu.
2. Với từ có chữ cái lặp lại, chỉ ghi mỗi chữ cái một lần.

::solution
a) $x$ là số tự nhiên, $x\ge7$ và $x<12$, nên $A=\{7;8;9;10;11\}$.

b) Từ "SONG SONG" gồm các chữ cái S, O, N, G (lặp lại hai lần). Mỗi phần tử chỉ viết một lần, nên $M=\{\mathrm{S};\mathrm{O};\mathrm{N};\mathrm{G}\}$.
:::

:::exercise
a) Đọc các số La Mã: $\mathrm{XVII}$; $\mathrm{XXIV}$; $\mathrm{XIX}$.

b) Viết các số $16$ và $28$ bằng số La Mã.

::hint
**Kiến thức:** $\mathrm{I}=1$, $\mathrm{V}=5$, $\mathrm{X}=10$; $\mathrm{IV}=4$, $\mathrm{IX}=9$.

**Gợi ý các bước:**
1. Tách số La Mã thành các cụm hàng chục và hàng đơn vị.
2. Cộng giá trị các cụm.

::solution
a) $\mathrm{XVII}=10+5+1+1=17$; $\ \mathrm{XXIV}=10+10+4=24$; $\ \mathrm{XIX}=10+9=19$.

b) $16=10+5+1$ nên viết là $\mathrm{XVI}$; $\ 28=10+10+5+1+1+1$ nên viết là $\mathrm{XXVIII}$.
:::

:::exercise
Tính nhanh:

a) $168+79+32+21$.

b) $4\cdot125\cdot25\cdot8$.

c) $57\cdot64+57\cdot36-700$.

::hint
**Kiến thức:** tính chất giao hoán, kết hợp, phân phối.

**Gợi ý các bước:**
1. Ghép các cặp số có tổng hoặc tích tròn chục, tròn trăm, tròn nghìn.
2. Ở câu c, đặt $57$ ra ngoài làm thừa số chung.

::solution
a) $168+79+32+21=(168+32)+(79+21)=200+100=300$.

b) $4\cdot125\cdot25\cdot8=(125\cdot8)\cdot(4\cdot25)=1\,000\cdot100=100\,000$.

c) $57\cdot64+57\cdot36-700=57\cdot(64+36)-700=5\,700-700=5\,000$.
:::

:::exercise
Tính nhanh: $a)\ 101\cdot45$; $\ b)\ 98\cdot15$.

::hint
**Kiến thức:** $a(b+c)=ab+ac$ và $a(b-c)=ab-ac$.

**Gợi ý các bước:**
1. Viết $101=100+1$ và $98=100-2$.
2. Nhân phân phối rồi tính.

::solution
a) $101\cdot45=(100+1)\cdot45=4\,500+45=4\,545$.

b) $98\cdot15=(100-2)\cdot15=1\,500-30=1\,470$.
:::

:::exercise
Một cuốn sách có $250$ trang. Bạn Minh đọc mỗi ngày $18$ trang. Sau bao nhiêu ngày thì Minh đọc xong cuốn sách? Ngày cuối Minh đọc bao nhiêu trang?

::hint
**Kiến thức:** phép chia có dư $a=b\cdot q+r$, $0\le r<b$.

**Gợi ý các bước:**
1. Chia $250$ cho $18$ để biết số ngày đọc đủ $18$ trang và số trang còn lại.
2. Nếu còn trang thì cần thêm một ngày nữa.

::solution
Ta có $250=18\cdot13+16$. Sau $13$ ngày Minh đọc được $18\cdot13=234$ trang, còn $16$ trang. Ngày thứ $14$ Minh đọc nốt $16$ trang.

Vậy Minh đọc xong sau $14$ ngày, ngày cuối đọc $16$ trang.
:::

:::exercise
Viết kết quả dưới dạng một luỹ thừa:

a) $5^3\cdot5^4\cdot5$.

b) $6^{10}:6^4$.

c) $9\cdot3^5$.

d) $10^3\cdot1\,000$.

::hint
**Kiến thức:** $a^m\cdot a^n=a^{m+n}$, $a^m:a^n=a^{m-n}$, $a=a^1$.

**Gợi ý các bước:**
1. Viết mọi thừa số thành luỹ thừa cùng cơ số ($9=3^2$, $1\,000=10^3$, $5=5^1$).
2. Cộng hoặc trừ số mũ.

::solution
a) $5^3\cdot5^4\cdot5=5^3\cdot5^4\cdot5^1=5^{3+4+1}=5^8$.

b) $6^{10}:6^4=6^{10-4}=6^6$.

c) $9\cdot3^5=3^2\cdot3^5=3^7$.

d) $10^3\cdot1\,000=10^3\cdot10^3=10^6$.
:::

:::exercise
So sánh:

a) $3^{20}$ và $9^{9}$.

b) $2^{5}$ và $5^{2}$.

::hint
**Kiến thức:** đưa về cùng cơ số; hoặc tính trực tiếp khi số nhỏ.

**Gợi ý các bước:**
1. Câu a: viết $9=3^2$ rồi so sánh số mũ.
2. Câu b: tính giá trị từng luỹ thừa.

::solution
a) $9^9=\underbrace{3^2\cdot3^2\cdots3^2}_{9\ \text{thừa số}}=3^{18}$. Vì $20>18$ nên $3^{20}>3^{18}$, tức $3^{20}>9^9$.

b) $2^5=32$ và $5^2=25$. Vì $32>25$ nên $2^5>5^2$.
:::

:::exercise
Tính giá trị các biểu thức:

a) $5\cdot2^3-36:3^2$.

b) $150-\left[102-(14-6)^2\right]$.

c) $2\,025^0+\left\{60:\left[2\cdot(9-6)\right]\right\}$.

::hint
**Kiến thức:** thứ tự thực hiện phép tính; $a^0=1$.

**Gợi ý các bước:**
1. Làm trong ngoặc từ trong ra ngoài.
2. Tính luỹ thừa trước, rồi nhân chia, cuối cùng cộng trừ.

::solution
a) $5\cdot2^3-36:3^2=5\cdot8-36:9=40-4=36$.

b) $150-\left[102-(14-6)^2\right]=150-\left[102-8^2\right]=150-(102-64)=150-38=112$.

c) $2\,025^0+\left\{60:\left[2\cdot(9-6)\right]\right\}=1+\left\{60:(2\cdot3)\right\}=1+60:6=1+10=11$.
:::

:::exercise
Tìm số tự nhiên $x$, biết:

a) $4x+15=63$.

b) $(x-7)\cdot5=45$.

c) $2^x=32$.

d) $3^{x+1}=81$.

::hint
**Kiến thức:** tìm thành phần chưa biết của phép tính; hai luỹ thừa cùng cơ số (khác $0$ và $1$) bằng nhau khi số mũ bằng nhau.

**Gợi ý các bước:**
1. Câu a, b: đi ngược từng phép tính.
2. Câu c, d: viết vế phải thành luỹ thừa cùng cơ số với vế trái.

::solution
a) $4x=63-15=48$, nên $x=48:4=12$.

b) $x-7=45:5=9$, nên $x=9+7=16$.

c) $32=2^5$, nên $2^x=2^5$, suy ra $x=5$.

d) $81=3^4$, nên $3^{x+1}=3^4$, suy ra $x+1=4$, tức $x=3$.
:::

:::exercise
Một đàn vi khuẩn cứ sau mỗi giờ thì số lượng tăng gấp đôi. Lúc 7 giờ sáng có $5$ vi khuẩn. Hỏi lúc 12 giờ trưa cùng ngày có bao nhiêu vi khuẩn? (Giả sử không có vi khuẩn nào chết.)

::hint
**Kiến thức:** nhân với $2$ lặp lại nhiều lần được viết bằng luỹ thừa của $2$.

**Gợi ý các bước:**
1. Đếm số giờ từ 7 giờ đến 12 giờ.
2. Mỗi giờ số vi khuẩn nhân $2$, nên sau $n$ giờ số vi khuẩn là $5\cdot2^n$.

::solution
Từ 7 giờ đến 12 giờ là $12-7=5$ giờ. Sau $5$ giờ, số vi khuẩn được nhân với $2$ năm lần:
$$5\cdot2\cdot2\cdot2\cdot2\cdot2=5\cdot2^5=5\cdot32=160.$$
Vậy lúc 12 giờ trưa có $160$ vi khuẩn.
:::

**Học tiếp.** Xem lại từng bài trong chương: [tập hợp](lesson:intro-to-sets), [cách ghi số tự nhiên](lesson:writing-natural-numbers), [các phép tính](lesson:add-subtract-natural-numbers), [luỹ thừa](lesson:powers-natural-exponents), [thứ tự thực hiện phép tính](lesson:order-of-operations); rồi làm [bài ôn tập chương](review:g6-natural-numbers) để tự kiểm tra.
