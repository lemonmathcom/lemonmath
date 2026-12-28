---
title: Đề ôn thi cuối kì Toán rời rạc
description: Đề luyện tự luận 120 phút gồm 12 câu: đếm, bù trừ, nhị thức, hệ thức truy hồi, đồng dư, quan hệ, bìa Karnaugh, đường đi Euler, Dijkstra và cây khung nhỏ nhất.
minutes: 120
type: exam
---

Đề này mô phỏng một bài thi cuối kì Toán rời rạc ở các trường kĩ thuật và công nghệ thông tin: toàn tự luận, $12$ câu, làm trong $120$ phút, không dùng tài liệu. Các câu đi theo thứ tự của học phần: bài toán đếm, các cấu trúc rời rạc (truy hồi, đồng dư, quan hệ, hàm Boole), rồi đồ thị và thuật toán. Bạn hãy bấm giờ, làm trọn đề trên giấy như thi thật, rồi mới mở gợi ý và lời giải để tự chấm.

Với Toán rời rạc, điểm nằm nhiều ở **lập luận** và **các bước trung gian**: vì sao dùng tổ hợp chứ không phải chỉnh hợp, vì sao bỏ một cạnh khi chạy Kruskal. Bạn hãy viết ra những lí do ấy, đừng chỉ ghi đáp số. Câu nào sai, bạn bấm vào đường dẫn "Ôn lại" ở cuối lời giải để quay về đúng bài.

## Phần 1. Bài toán đếm

:::exercise
Có bao nhiêu số tự nhiên có $4$ chữ số đôi một khác nhau và lớn hơn $5000$?

::hint
**Kiến thức:** quy tắc nhân, xử lí chữ số bị ràng buộc trước.

**Gợi ý các bước:**
1. Chữ số hàng nghìn thuộc $\{5;6;7;8;9\}$.
2. Ba chữ số còn lại khác nhau và khác chữ số đầu.

::solution
Chữ số đầu có $5$ cách; ba chữ số sau có $9\cdot8\cdot7=504$ cách. Tổng $5\cdot504=2520$. Số $5000$ có chữ số lặp nên không cần loại riêng.

**Đáp số.** $2520$. Ôn lại: [Các nguyên lí đếm và nguyên lí Dirichlet](lesson:uni-discrete-counting).
:::

:::exercise
Một nhóm có $7$ sinh viên ngành Toán và $5$ sinh viên ngành Tin. Có bao nhiêu cách chọn $6$ người sao cho mỗi ngành có ít nhất $2$ người?

::hint
**Kiến thức:** đếm phần bù.

**Gợi ý các bước:**
1. Tất cả: $\binom{12}6$.
2. Trừ các trường hợp có $0$ hoặc $1$ người Tin, có $0$ hoặc $1$ người Toán.

::solution
$\binom{12}6=924$. Không có người Tin: $\binom76=7$. Đúng $1$ người Tin: $5\binom75=105$. Không có người Toán: không thể (chỉ có $5$ người Tin). Đúng $1$ người Toán: $7\binom55=7$. Đáp số $924-7-105-7=805$.

**Đáp số.** $805$. Ôn lại: [Các nguyên lí đếm và nguyên lí Dirichlet](lesson:uni-discrete-counting).
:::

:::exercise
Trong các số $1,2,\dots,500$, có bao nhiêu số không chia hết cho số nào trong ba số $2$, $3$, $7$?

::hint
**Kiến thức:** nguyên lí bù trừ.

**Gợi ý các bước:**
1. Đếm số chia hết cho ít nhất một trong ba số.
2. Lấy $500$ trừ đi.

::solution
$\lfloor500/2\rfloor+\lfloor500/3\rfloor+\lfloor500/7\rfloor-\lfloor500/6\rfloor-\lfloor500/14\rfloor-\lfloor500/21\rfloor+\lfloor500/42\rfloor=250+166+71-83-35-23+11=357$. Vậy có $500-357=143$ số.

**Đáp số.** $143$. Ôn lại: [Nguyên lí bù trừ, nhị thức Newton và các đẳng thức tổ hợp](lesson:uni-discrete-inclusion-exclusion).
:::

:::exercise
Tìm hệ số của $x^4$ trong khai triển $\left(x^2-\dfrac2x\right)^8$.

::hint
**Kiến thức:** số hạng tổng quát của nhị thức Newton.

**Gợi ý các bước:**
1. $\binom8k\left(x^2\right)^{8-k}\left(-\frac2x\right)^k=\binom8k(-2)^kx^{16-3k}$.
2. Giải $16-3k=4$.

::solution
$k=4$, hệ số $\binom84(-2)^4=70\cdot16=1120$.

**Đáp số.** $1120$. Ôn lại: [Nguyên lí bù trừ, nhị thức Newton và các đẳng thức tổ hợp](lesson:uni-discrete-inclusion-exclusion).
:::

## Phần 2. Các cấu trúc rời rạc

:::exercise
Giải hệ thức truy hồi $a_n=5a_{n-1}-6a_{n-2}+2$, $a_0=3$, $a_1=6$.

::hint
**Kiến thức:** hệ thức không thuần nhất, nghiệm riêng là hằng số.

**Gợi ý các bước:**
1. Nghiệm riêng $p=5p-6p+2$.
2. Thuần nhất: $r=2$, $r=3$.

::solution
$p=1$. Nghiệm tổng quát $a_n=A2^n+B3^n+1$. Từ $A+B=2$, $2A+3B=5$ được $A=B=1$. Kiểm tra: $a_2=5\cdot6-6\cdot3+2=14=4+9+1$.

**Đáp số.** $a_n=2^n+3^n+1$. Ôn lại: [Hệ thức truy hồi và quy nạp mạnh](lesson:uni-discrete-recurrences).
:::

:::exercise
Giải phương trình đồng dư $17x\equiv5\pmod{43}$.

::hint
**Kiến thức:** nghịch đảo modulo qua thuật toán Euclid.

**Gợi ý các bước:**
1. $43=2\cdot17+9$, $17=9+8$, $9=8+1$.
2. Thế ngược để viết $1=43a+17b$.

::solution
$1=9-8=9-(17-9)=2\cdot9-17=2(43-2\cdot17)-17=2\cdot43-5\cdot17$. Nghịch đảo của $17$ là $-5\equiv38$. Do đó $x\equiv38\cdot5=190\equiv18\pmod{43}$. Kiểm tra: $17\cdot18=306=7\cdot43+5$.

**Đáp số.** $x\equiv18\pmod{43}$. Ôn lại: [Số học đồng dư và ứng dụng](lesson:uni-discrete-number-theory).
:::

:::exercise
Trên $\mathbb Z$, xét quan hệ $aRb\iff a^2\equiv b^2\pmod5$. Chứng minh $R$ là quan hệ tương đương và tìm số lớp tương đương.

::hint
**Kiến thức:** quan hệ "có cùng giá trị qua một hàm" luôn là quan hệ tương đương.

**Gợi ý các bước:**
1. Kiểm tra phản xạ, đối xứng, bắc cầu.
2. Các giá trị $a^2\bmod5$ với $a\equiv0,1,2,3,4$.

::solution
Phản xạ, đối xứng, bắc cầu đều được thừa hưởng từ quan hệ "bằng nhau" của các số dư $a^2\bmod5$. Ta có $0^2\equiv0$, $1^2\equiv4^2\equiv1$, $2^2\equiv3^2\equiv4\pmod5$. Vậy có $3$ lớp: các số chia hết cho $5$; các số đồng dư $\pm1$; các số đồng dư $\pm2$ theo modulo $5$.

**Đáp số.** $3$ lớp tương đương. Ôn lại: [Quan hệ, quan hệ tương đương và quan hệ thứ tự](lesson:uni-discrete-relations).
:::

:::exercise
Dùng bìa Karnaugh rút gọn hàm $f(w,x,y,z)$ bằng $1$ tại các tiểu hạng $1,3,5,7,9,11,12,13,14,15$.

::hint
**Kiến thức:** bìa Karnaugh bốn biến.

**Gợi ý các bước:**
1. Các tiểu hạng lẻ đều có $z=1$: hai cột $yz=01$ và $yz=11$.
2. Các tiểu hạng $12$ đến $15$ là cả hàng $wx=11$.

::solution
Hai cột $yz\in\{01;11\}$ toàn số $1$, tạo nhóm $8$ ô với $z=1$: $z$. Hàng $wx=11$ toàn số $1$, tạo nhóm $4$ ô: $wx$. Mọi ô $1$ đã được phủ.

**Đáp số.** $f=z+wx$. Ôn lại: [Đại số Boole, hàm Boole và rút gọn bằng bìa Karnaugh](lesson:uni-discrete-boolean).
:::

## Phần 3. Đồ thị và thuật toán

:::exercise
Đồ thị $G$ có $6$ đỉnh và các cạnh $1-2$, $1-3$, $2-3$, $2-4$, $2-5$, $3-5$, $4-5$, $4-6$, $5-6$. $G$ có chu trình Euler không? Có đường đi Euler không? Nếu có, hãy chỉ ra.

::hint
**Kiến thức:** định lí Euler.

**Gợi ý các bước:**
1. Tính bậc các đỉnh.
2. Đếm số đỉnh bậc lẻ.

::solution
Bậc: $\deg1=2$, $\deg2=4$, $\deg3=3$, $\deg4=3$, $\deg5=4$, $\deg6=2$. Có đúng hai đỉnh lẻ là $3$ và $4$, nên không có chu trình Euler nhưng có đường đi Euler từ $3$ đến $4$, chẳng hạn
$$3\to1\to2\to3\to5\to2\to4\to5\to6\to4,$$
dùng đủ $9$ cạnh, mỗi cạnh một lần.

**Đáp số.** Không có chu trình; có đường đi Euler, ví dụ như trên. Ôn lại: [Đồ thị, đường đi Euler, đường đi Hamilton và cây](lesson:uni-discrete-graphs).
:::

:::exercise
Một đồ thị phẳng liên thông có $12$ đỉnh, và khi vẽ không cắt nhau thì mọi miền (kể cả miền ngoài) đều là tam giác. Đồ thị có bao nhiêu cạnh và bao nhiêu miền?

::hint
**Kiến thức:** mỗi miền tam giác có $3$ cạnh, mỗi cạnh thuộc đúng $2$ miền.

**Gợi ý các bước:**
1. $3F=2E$.
2. Kết hợp với $V-E+F=2$.

::solution
$F=\frac{2E}3$, thay vào $12-E+\frac{2E}3=2$ được $E=30$, $F=20$. Đây chính là đồ thị của khối hai mươi mặt đều, và $E=30=3V-6$ đạt đúng giới hạn trên.

**Đáp số.** $30$ cạnh, $20$ miền. Ôn lại: [Đồ thị, đường đi Euler, đường đi Hamilton và cây](lesson:uni-discrete-graphs).
:::

:::exercise Vận dụng
Đồ thị có trọng số gồm các cạnh $AB:7$, $AC:9$, $AF:14$, $BC:10$, $BD:15$, $CD:11$, $CF:2$, $DE:6$, $EF:9$. a) Dùng thuật toán Dijkstra tìm đường đi ngắn nhất từ $A$ tới $E$. b) Dùng thuật toán Kruskal tìm cây khung nhỏ nhất.

::hint
**Kiến thức:** Dijkstra, Kruskal.

**Gợi ý các bước:**
1. a) Lập bảng nhãn, cố định lần lượt $A,B,C,F,\dots$
2. b) Xếp cạnh tăng dần: $CF\,2$, $DE\,6$, $AB\,7$, …

::solution
a) Cố định $A(0)$: $B=7$, $C=9$, $F=14$. Cố định $B(7)$: $C=9$, $D=22$. Cố định $C(9)$: $D=20$, $F=\min(14,11)=11$. Cố định $F(11)$: $E=20$. Cố định $D(20)$, rồi $E(20)$. Truy ngược: $E\leftarrow F\leftarrow C\leftarrow A$. Đường đi ngắn nhất $A\to C\to F\to E$, độ dài $20$.

b) Chọn $CF\,2$, $DE\,6$, $AB\,7$, $AC\,9$, $EF\,9$; đến đây đã đủ $5$ cạnh cho $6$ đỉnh và không có chu trình. Tổng trọng số $2+6+7+9+9=33$.

**Đáp số.** a) $A\to C\to F\to E$, độ dài $20$. b) $\{CF,DE,AB,AC,EF\}$, tổng $33$. Ôn lại: [Thuật toán trên đồ thị: duyệt, đường đi ngắn nhất và cây khung nhỏ nhất](lesson:uni-discrete-graph-algorithms).
:::

:::exercise Thử thách
Chứng minh mọi cây có ít nhất $2$ đỉnh đều có ít nhất $2$ lá (đỉnh bậc $1$).

::hint
**Kiến thức:** cây $n$ đỉnh có $n-1$ cạnh, định lí bắt tay.

**Gợi ý các bước:**
1. Tổng bậc bằng $2(n-1)$.
2. Giả sử có nhiều nhất một lá, đánh giá tổng bậc.

::solution
Cây liên thông và có ít nhất $2$ đỉnh nên mọi đỉnh có bậc ít nhất $1$. Tổng bậc bằng $2(n-1)=2n-2$. Nếu có nhiều nhất một đỉnh bậc $1$, thì ít nhất $n-1$ đỉnh có bậc $\geq2$, và tổng bậc $\geq1+2(n-1)=2n-1>2n-2$, mâu thuẫn. Vậy có ít nhất $2$ lá.

Cách khác: xét một đường đi dài nhất trong cây; hai đầu mút của nó phải là lá, nếu không ta kéo dài được đường đi hoặc tạo ra chu trình.

**Đáp số.** Đã chứng minh. Ôn lại: [Đồ thị, đường đi Euler, đường đi Hamilton và cây](lesson:uni-discrete-graphs).
:::

## Sau khi chấm

Với Toán rời rạc, khi chấm bạn hãy nhìn vào ba chỗ hay sai nhất: chọn nhầm giữa chỉnh hợp và tổ hợp (có thứ tự hay không), quên trường hợp đặc biệt khi đếm (chữ số $0$, ô bị trùng trong bù trừ), và bỏ qua các bước trung gian khi chạy thuật toán. Những lỗi về công thức cần đọc lại [tờ công thức Toán rời rạc](lesson:uni-discrete-formula-sheet). Sau vài ngày, hãy làm lại những câu đã sai mà không nhìn lời giải.
