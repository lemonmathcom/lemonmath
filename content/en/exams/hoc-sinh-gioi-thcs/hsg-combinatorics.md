---
title: Gifted maths (in Vietnamese): combinatorics, pigeonhole, invariants and games
description: "A Vietnamese-language topic set for gifted students in grades 6–9, with worked examples and three levels of exercises."
minutes: 120
type: pack
textlang: vi
---

This topic set is for students in grades 6–9 who are preparing for competitions. It has a summary of the theory, problem types with worked examples, and exercises at three levels with solutions.

:::note Written in Vietnamese
This topic set prepares students for provincial competitions and specialised-school entrance exams in Vietnam, so the questions and solutions are in Vietnamese. For similar topics in English, see [Maths Olympiad prep](exam:olympiad).
:::

<div lang="vi">

## Kiến thức cần nhớ

**1. Quy tắc đếm.**
- *Quy tắc cộng:* nếu một việc được thực hiện theo một trong hai phương án không trùng nhau, phương án I có $m$ cách, phương án II có $n$ cách, thì có $m + n$ cách.
- *Quy tắc nhân:* nếu một việc gồm hai công đoạn liên tiếp, công đoạn I có $m$ cách, ứng với mỗi cách đó công đoạn II có $n$ cách, thì có $m\cdot n$ cách.
- Số cách xếp $n$ đối tượng khác nhau thành một hàng: $n! = 1\cdot 2\cdots n$.
- Số cách chọn ra $k$ đối tượng (không kể thứ tự) từ $n$ đối tượng khác nhau:
$$C_n^k = \frac{n(n-1)\cdots(n-k+1)}{k!}.$$
(Chọn có thứ tự có $n(n-1)\cdots(n-k+1)$ cách; mỗi nhóm $k$ đối tượng được đếm lặp $k!$ lần.) Đặc biệt $C_n^2 = \dfrac{n(n-1)}{2}$ là số đoạn thẳng nối $n$ điểm, số trận đấu vòng tròn một lượt của $n$ đội.
- *Đếm phần bù:* nhiều khi đếm các trường hợp "không thỏa mãn" rồi lấy tổng trừ đi sẽ dễ hơn.
- *Nguyên lí bao hàm – loại trừ:* $|A\cup B\cup C| = |A| + |B| + |C| - |A\cap B| - |B\cap C| - |C\cap A| + |A\cap B\cap C|$.

**2. Nguyên lí Dirichlet.** Nếu xếp $n + 1$ vật vào $n$ cái hộp thì có ít nhất một hộp chứa từ $2$ vật trở lên. Tổng quát: xếp $kn + 1$ vật vào $n$ hộp thì có hộp chứa ít nhất $k + 1$ vật. (Chứng minh bằng phản chứng: nếu mọi hộp chứa không quá $k$ vật thì tổng số vật không quá $kn$.)

Các "hộp" thường gặp: các số dư khi chia cho $m$; các cặp số dư $\{r;\, m - r\}$; các ô nhỏ của một hình được chia ra. *Dạng hình học:* nếu các hình có tổng diện tích lớn hơn diện tích một hình $F$ chứa chúng thì có hai hình có điểm chung.

**3. Bất biến và đơn biến.** Khi một trạng thái được biến đổi nhiều lần theo một quy tắc, ta tìm một đại lượng *không đổi* sau mỗi bước (bất biến): tính chẵn lẻ của tổng, số dư của tổng, một tích, một tổng đan dấu... Nếu trạng thái đích có giá trị bất biến khác trạng thái ban đầu thì không thể đạt được đích. *Đơn biến* là đại lượng luôn tăng (hoặc luôn giảm) sau mỗi bước; nếu nó chỉ nhận hữu hạn giá trị (hoặc là số tự nhiên luôn giảm) thì quá trình phải dừng.

**4. Tô màu.** Để chứng minh một bảng không lát được bởi các mảnh cho trước, tô màu các ô sao cho mỗi mảnh luôn phủ một số ô mỗi màu cố định (ví dụ mỗi domino $1\times 2$ phủ một ô đen, một ô trắng trên bàn cờ), rồi đếm số ô mỗi màu của bảng để chỉ ra mâu thuẫn.

**5. Trò chơi hai người.** Xét trò chơi hai người luân phiên, hữu hạn, không có hòa, cả hai đều biết hết trạng thái. Gọi một trạng thái là *vị trí thua* nếu người sắp đi (từ trạng thái đó) thua khi đối phương chơi đúng, ngược lại là *vị trí thắng*. Để chứng minh một tập $L$ các trạng thái là đúng tập vị trí thua, chỉ cần kiểm tra:
- trạng thái kết thúc (người sắp đi không đi được và bị xử thua) thuộc $L$;
- từ mỗi trạng thái thuộc $L$, mọi nước đi đều dẫn tới trạng thái không thuộc $L$;
- từ mỗi trạng thái không thuộc $L$, có ít nhất một nước đi tới trạng thái thuộc $L$.

Khi đó người đi đầu thắng khi và chỉ khi trạng thái ban đầu không thuộc $L$; chiến thuật thắng là luôn đưa trạng thái về $L$. Một chiến thuật hay dùng khác là *chiến thuật đối xứng*: sau mỗi nước của đối phương, ta đi nước "đối xứng" để khôi phục một tình huống cân bằng.

## Các dạng toán và ví dụ

### Dạng 1: Bài toán đếm

Phương pháp: chia trường hợp rõ ràng (không trùng, không sót), trong mỗi trường hợp dùng quy tắc nhân; ưu tiên xếp vị trí có nhiều ràng buộc nhất trước. Với bài đếm hình (đoạn thẳng, tam giác), đếm tất cả bộ điểm rồi trừ đi các bộ không tạo thành hình.

:::example
Có bao nhiêu số tự nhiên có bốn chữ số đôi một khác nhau, chia hết cho $5$ và có chữ số hàng nghìn là số lẻ?

**Lời giải.** Gọi số cần tìm là $\overline{abcd}$, với $a, b, c, d$ đôi một khác nhau, $a$ lẻ (nên $a \ne 0$), và $d \in \{0; 5\}$ vì số chia hết cho $5$.

*Trường hợp $d = 0$.* $a$ chọn trong $\{1;3;5;7;9\}$: $5$ cách. $b$ chọn trong $8$ chữ số còn lại (khác $a$ và $0$): $8$ cách; $c$: $7$ cách. Có $5\cdot 8\cdot 7 = 280$ số.

*Trường hợp $d = 5$.* $a$ lẻ và khác $5$: $a \in \{1;3;7;9\}$, $4$ cách. $b$ chọn trong $8$ chữ số còn lại (khác $a$ và $5$, có thể bằng $0$): $8$ cách; $c$: $7$ cách. Có $4\cdot 8\cdot 7 = 224$ số.

Hai trường hợp không trùng nhau nên có $280 + 224 = 504$ số.
:::

:::example
Trên mặt phẳng cho $12$ điểm, trong đó có đúng $5$ điểm cùng nằm trên một đường thẳng $d$; ba điểm bất kì không cùng thuộc nhóm $5$ điểm đó thì không thẳng hàng. Hỏi:

a) có bao nhiêu đường thẳng đi qua ít nhất hai trong $12$ điểm đã cho?

b) có bao nhiêu tam giác có ba đỉnh thuộc $12$ điểm đã cho?

**Lời giải.**

a) Số cặp điểm là $C_{12}^2 = \dfrac{12\cdot 11}{2} = 66$. Một cặp điểm xác định một đường thẳng. Một cặp có ít nhất một điểm ngoài $d$ xác định một đường thẳng chỉ chứa đúng hai điểm đã cho (nếu đường đó chứa thêm điểm thứ ba thì có ba điểm thẳng hàng không cùng thuộc nhóm $5$ điểm, trái giả thiết), nên các cặp như vậy cho các đường thẳng khác nhau. $C_5^2 = 10$ cặp nằm trên $d$ đều cho cùng một đường thẳng $d$. Vậy số đường thẳng là $66 - 10 + 1 = 57$.

b) Số bộ ba điểm là $C_{12}^3 = \dfrac{12\cdot 11\cdot 10}{6} = 220$. Bộ ba không tạo thành tam giác khi và chỉ khi ba điểm thẳng hàng, tức là ba điểm cùng thuộc nhóm $5$ điểm trên $d$: có $C_5^3 = 10$ bộ. Vậy có $220 - 10 = 210$ tam giác.
:::

### Dạng 2: Nguyên lí Dirichlet

Phương pháp: xác định "vật" và "hộp" sao cho số vật nhiều hơn số hộp; hai vật cùng hộp phải dẫn tới điều cần chứng minh. Với bài số học, hộp thường là số dư; với bài hình học, hộp là các hình nhỏ chia ra từ hình đã cho.

:::example
Chứng minh rằng có một số tự nhiên chỉ gồm các chữ số $7$ chia hết cho $2027$.

**Lời giải.** Xét $2027$ số $a_k = \underbrace{77\ldots7}_{k \text{ chữ số}}$, $k = 1, 2, \ldots, 2027$.

Nếu có một số $a_k$ chia hết cho $2027$ thì bài toán được chứng minh. Nếu không, các số dư của $a_k$ khi chia cho $2027$ chỉ nhận $2026$ giá trị $1, 2, \ldots, 2026$. Có $2027$ số mà chỉ có $2026$ số dư, nên theo nguyên lí Dirichlet tồn tại $i < j$ với $a_j \equiv a_i \pmod{2027}$. Khi đó
$$a_j - a_i = \underbrace{77\ldots7}_{j-i}\underbrace{00\ldots0}_{i} = a_{j-i}\cdot 10^{i}$$
chia hết cho $2027$. Vì $2027$ lẻ và không chia hết cho $5$ nên $\gcd(10^i, 2027) = 1$; do đó $2027 \mid a_{j-i}$. Vậy $a_{j-i}$ là số cần tìm.
:::

:::example
Trong một hình chữ nhật kích thước $3\times 4$ cho $25$ điểm. Chứng minh rằng có ba điểm trong số đó nằm trong một hình tròn bán kính $0{,}75$.

**Lời giải.** Chia hình chữ nhật thành $3\cdot 4 = 12$ hình vuông cạnh $1$ bằng các đường thẳng song song với các cạnh (điểm nằm trên đường chia thì xếp vào một trong các hình vuông chứa nó). Vì $25 = 2\cdot 12 + 1$, theo nguyên lí Dirichlet có một hình vuông nhỏ chứa ít nhất $3$ điểm.

Hình vuông cạnh $1$ nằm trong hình tròn ngoại tiếp nó, có tâm là tâm hình vuông và bán kính bằng nửa đường chéo, $\dfrac{\sqrt2}{2} \approx 0{,}707 < 0{,}75$. Do đó hình tròn cùng tâm, bán kính $0{,}75$ chứa hình vuông ấy, và chứa ba điểm đã nói.
:::

### Dạng 3: Bất biến và đơn biến

Phương pháp: thử vài bước để đoán đại lượng không đổi; chứng minh nó không đổi sau *mọi* bước (xét một bước tổng quát với các số $a$, $b$ bất kì); so sánh giá trị ban đầu và giá trị cuối.

:::example
Trên bảng viết mười số $1, 2, 3, \ldots, 10$. Mỗi lần, ta xóa hai số $a$, $b$ bất kì và viết thêm số $ab + a + b$. Sau $9$ lần, trên bảng còn lại một số. Số đó là bao nhiêu?

**Lời giải.** Với bộ số trên bảng, xét tích $P = \prod (x + 1)$ (lấy tích của các số $x + 1$ với $x$ chạy qua các số trên bảng). Khi thay $a$, $b$ bởi $c = ab + a + b$, hai thừa số $(a+1)(b+1)$ được thay bởi
$$c + 1 = ab + a + b + 1 = (a + 1)(b + 1),$$
các thừa số khác giữ nguyên. Vậy $P$ không đổi sau mỗi lần.

Ban đầu $P = 2\cdot 3\cdots 11 = 11! = 39\,916\,800$. Khi còn một số $x$ thì $P = x + 1$. Do đó $x = 11! - 1 = 39\,916\,799$, không phụ thuộc thứ tự thực hiện.
:::

### Dạng 4: Tô màu

Phương pháp: chọn cách tô sao cho mỗi mảnh ghép (hoặc mỗi bước di chuyển) có tác động cố định lên số ô mỗi màu; đếm số ô mỗi màu của toàn bảng để chỉ ra mâu thuẫn.

:::example
Có thể phủ kín bảng ô vuông $6\times 6$ bằng $9$ tấm hình chữ nhật $1\times 4$ (mỗi tấm phủ đúng $4$ ô, các tấm không chồng lên nhau, không thò ra ngoài) hay không?

**Lời giải.** Đánh số hàng $1, \ldots, 6$ từ trên xuống, cột $1, \ldots, 6$ từ trái sang; ô ở hàng $i$, cột $j$ được tô màu số $r$, trong đó $r \in \{0;1;2;3\}$ là số dư của $i + j$ khi chia cho $4$.

Một tấm $1\times 4$ nằm ngang phủ bốn ô $(i, j), (i, j+1), (i, j+2), (i, j+3)$, có $i + j$ là bốn số tự nhiên liên tiếp, nên có đủ bốn số dư khi chia cho $4$: tấm đó phủ đúng một ô mỗi màu. Tấm nằm dọc cũng vậy. Nếu phủ được bằng $9$ tấm thì mỗi màu có đúng $9$ ô.

Đếm số ô màu $3$: $i + j$ (với $2 \le i + j \le 12$) chia $4$ dư $3$ khi $i + j \in \{3;7;11\}$. Số ô có $i + j = 3$ là $2$, có $i + j = 7$ là $6$, có $i + j = 11$ là $2$; tổng cộng $10 \ne 9$. Mâu thuẫn.

Vậy không thể phủ bảng $6\times 6$ bằng các tấm $1\times 4$.
:::

### Dạng 5: Trò chơi hai người

Phương pháp: tính vài trạng thái nhỏ để tìm quy luật các vị trí thua, chứng minh quy luật bằng ba điều kiện ở mục 5 phần Kiến thức; hoặc tìm chiến thuật đối xứng.

:::example
Trên bàn có $2026$ viên sỏi. Hai bạn An và Bình lần lượt bốc sỏi, An bốc trước; mỗi lượt được bốc $1$, $3$ hoặc $4$ viên. Ai bốc được viên sỏi cuối cùng là người thắng. Hỏi ai có chiến thuật thắng?

**Lời giải.** Gọi trạng thái là số sỏi $n$ còn lại khi đến lượt một người. Ta chứng minh tập vị trí thua là
$$L = \{\, n : n \text{ chia } 7 \text{ dư } 0 \text{ hoặc } 2 \,\}.$$

- $n = 0$: người sắp đi không còn sỏi để bốc, tức đối phương vừa bốc viên cuối, nên người này thua; $0 \in L$.
- Từ $n \in L$: bốc $1$, $3$, $4$ viên đưa số dư của $n$ khi chia cho $7$ từ $0$ thành $6, 4, 3$, từ $2$ thành $1, 6, 5$; không lần nào được $0$ hay $2$. Vậy mọi nước đi từ $L$ đều ra ngoài $L$.
- Từ $n \notin L$ (số dư là $1, 3, 4, 5, 6$): số dư $1$: bốc $1$ (về dư $0$); dư $3$: bốc $3$ (về dư $0$); dư $4$: bốc $4$ (về dư $0$); dư $5$: bốc $3$ (về dư $2$); dư $6$: bốc $4$ (về dư $2$). Các nước này hợp lệ vì $n$ không nhỏ hơn số sỏi cần bốc (chẳng hạn $n$ dư $5$ thì $n \ge 5 > 3$). Vậy luôn có nước đi vào $L$.

Ta có $2026 = 7\cdot 289 + 3$, nên $2026 \notin L$: An thắng. Chiến thuật: lượt đầu An bốc $3$ viên (còn $2023$, chia hết cho $7$); sau mỗi lượt của Bình, An bốc theo bảng trên để số sỏi còn lại luôn chia $7$ dư $0$ hoặc $2$. Bình luôn phải đi từ một vị trí thua, và vì số sỏi giảm dần nên cuối cùng Bình gặp trạng thái $0$, tức An bốc viên cuối.
:::

:::example
Có hai đống kẹo, một đống $25$ viên và một đống $31$ viên. Hai người lần lượt chơi, mỗi lượt chọn một đống và lấy ra một số viên tùy ý (ít nhất $1$ viên, có thể lấy hết đống). Ai lấy được viên kẹo cuối cùng thì thắng. Người đi trước hay người đi sau có chiến thuật thắng?

**Lời giải.** Người đi trước thắng với chiến thuật đối xứng sau.

Lượt đầu, người đi trước lấy $6$ viên từ đống $31$ viên, hai đống còn $25$ và $25$ viên. Từ đó, mỗi khi người đi sau lấy $k$ viên từ một đống, người đi trước lấy đúng $k$ viên từ đống kia.

Kiểm tra chiến thuật hợp lệ: sau mỗi lượt của người đi trước, hai đống bằng nhau. Người đi sau lấy $k \ge 1$ viên từ một đống thì đống kia còn ít nhất $k$ viên (vì trước đó hai đống bằng nhau), nên người đi trước luôn lấy được $k$ viên và khôi phục hai đống bằng nhau. Đặc biệt, sau lượt của người đi sau luôn còn kẹo (đống kia không rỗng), nên người đi sau không bao giờ lấy được viên cuối. Tổng số kẹo giảm sau mỗi lượt nên trò chơi kết thúc; người lấy viên cuối là người đi trước.
:::

## Sai lầm thường gặp

:::warning
- Đếm trùng hoặc bỏ sót khi chia trường hợp: ví dụ ở Ví dụ 1, quên rằng khi $d = 5$ thì $a$ không được bằng $5$, hoặc khi $d = 0$ lại cho $b$ được chọn chữ số $0$.
- Dùng nguyên lí Dirichlet nhưng không nói rõ "vật" và "hộp", hoặc số vật không lớn hơn số hộp; trong bài hình học, quên giải thích vì sao hai điểm trong một ô nhỏ thỏa mãn yêu cầu (khoảng cách, hình tròn chứa ô).
- Bài bất biến: chỉ kiểm tra đại lượng không đổi qua vài bước cụ thể thay vì chứng minh cho một bước tổng quát; hoặc tìm được bất biến nhưng không so sánh với trạng thái đích.
- Bài trò chơi: chỉ mô tả chiến thuật mà không chứng minh nó luôn thực hiện được (nước đi hợp lệ) và luôn dẫn tới thắng; hoặc kết luận ai thắng mà không xét vị trí kết thúc.
:::

## Bài tập tự luyện

### Mức 1: Cơ bản (Bài 1–5)

:::exercise
Có bao nhiêu số tự nhiên có ba chữ số mà tổng các chữ số bằng $5$?

::solution
Số $\overline{abc}$ có $a \ge 1$ và $a + b + c = 5$. Với mỗi giá trị của $a$, số cặp $(b; c)$ với $b + c = 5 - a$ là $6 - a$ (vì $b$ nhận các giá trị $0, 1, \ldots, 5 - a$ và $c$ được xác định duy nhất). Với $a = 1, 2, 3, 4, 5$ có lần lượt $5, 4, 3, 2, 1$ số. Tổng cộng $15$ số.

Đáp số: $15$.
:::

:::exercise
Một lớp có $40$ học sinh. Chứng minh rằng có ít nhất $4$ học sinh trong lớp có sinh nhật trong cùng một tháng.

::solution
Coi $12$ tháng là $12$ hộp, $40$ học sinh là $40$ vật. Giả sử mỗi tháng có không quá $3$ học sinh sinh nhật thì lớp có không quá $12\cdot 3 = 36 < 40$ học sinh, vô lí. Vậy có tháng có ít nhất $4$ học sinh sinh nhật.
:::

:::exercise
a) Một giải cờ vua có $9$ kì thủ thi đấu vòng tròn một lượt (hai kì thủ bất kì đấu với nhau đúng một ván). Có bao nhiêu ván đấu?

b) Một đa giác lồi có $12$ cạnh có bao nhiêu đường chéo? Có bao nhiêu tam giác có ba đỉnh là đỉnh của đa giác?

::solution
a) Mỗi ván ứng với một cặp kì thủ: $C_9^2 = \dfrac{9\cdot 8}{2} = 36$ ván.

b) Số đoạn thẳng nối hai đỉnh là $C_{12}^2 = 66$, trong đó có $12$ cạnh, nên có $66 - 12 = 54$ đường chéo. Đa giác lồi nên không có ba đỉnh thẳng hàng; số tam giác là $C_{12}^3 = \dfrac{12\cdot 11\cdot 10}{6} = 220$.

Đáp số: $36$ ván; $54$ đường chéo; $220$ tam giác.
:::

:::exercise
Trên bàn có $50$ que diêm. Hai người lần lượt lấy, mỗi lượt lấy $1$, $2$, $3$ hoặc $4$ que. Người phải lấy que diêm cuối cùng là người thua. Người đi trước hay người đi sau có chiến thuật thắng? Nêu chiến thuật đó.

::solution
Gọi $n$ là số que còn lại khi đến lượt một người. Tập vị trí thua là $L = \{ n \ge 1 : n \text{ chia } 5 \text{ dư } 1 \}$.

- $n = 1$: người sắp đi buộc lấy que cuối và thua; $1 \in L$.
- Từ $n \in L$, $n \ge 6$: lấy $k \in \{1;2;3;4\}$ que thì $n - k$ chia $5$ dư $1 - k$, tức dư $0, 4, 3, 2$, không thuộc $L$.
- Từ $n \notin L$ (và $n \ge 2$): lấy $k$ que với $k$ là số dư của $n - 1$ khi chia cho $5$ ($k \in \{1;2;3;4\}$, $k \le n - 1$) thì còn $n - k \ge 1$ que và $n - k$ chia $5$ dư $1$.

$50$ chia $5$ dư $0$ nên $50 \notin L$: người đi trước thắng. Chiến thuật: lượt đầu lấy $4$ que (còn $46$); sau đó mỗi khi đối phương lấy $k$ que thì lấy $5 - k$ que. Số que còn lại sau lượt của người đi trước lần lượt là $46, 41, \ldots, 6, 1$, và đối phương phải lấy que cuối.

Đáp số: người đi trước thắng.
:::

:::exercise
Trên bảng viết các số $1, 2, \ldots, 15$. Mỗi lần, xóa hai số bất kì và viết thêm hoặc tổng của chúng, hoặc hiệu của số lớn trừ số nhỏ. Sau $14$ lần, trên bảng còn một số. Số đó có thể bằng $7$ không?

::solution
Xét tính chẵn lẻ của tổng các số trên bảng. Khi thay $a$, $b$ bởi $a + b$, tổng không đổi. Khi thay bởi $|a - b|$, tổng giảm $a + b - |a - b| = 2\min(a, b)$, là số chẵn. Vậy tính chẵn lẻ của tổng không đổi. Ban đầu tổng là $1 + 2 + \cdots + 15 = 120$, số chẵn; do đó số cuối cùng là số chẵn, không thể bằng $7$.

Đáp số: không.
:::

### Mức 2: Nâng cao (Bài 6–10)

:::exercise
Có bao nhiêu số tự nhiên từ $1$ đến $1000$ không chia hết cho số nào trong các số $2$, $3$, $5$?

::solution
Gọi $A_k$ là tập các số từ $1$ đến $1000$ chia hết cho $k$; $|A_k| = \left\lfloor \dfrac{1000}{k} \right\rfloor$. Ta có $|A_2| = 500$, $|A_3| = 333$, $|A_5| = 200$; $|A_2\cap A_3| = |A_6| = 166$, $|A_3\cap A_5| = |A_{15}| = 66$, $|A_2\cap A_5| = |A_{10}| = 100$; $|A_2\cap A_3\cap A_5| = |A_{30}| = 33$. Theo nguyên lí bao hàm – loại trừ:
$$|A_2\cup A_3\cup A_5| = 500 + 333 + 200 - 166 - 66 - 100 + 33 = 734.$$
Số các số không chia hết cho số nào trong $2, 3, 5$ là $1000 - 734 = 266$.

Đáp số: $266$.
:::

:::exercise
Cho $8$ số nguyên bất kì. Chứng minh rằng có thể chọn ra hai số mà tổng hoặc hiệu của chúng chia hết cho $12$.

::solution
Chia các số dư khi chia cho $12$ thành $7$ nhóm: $\{0\}$, $\{6\}$, $\{1;11\}$, $\{2;10\}$, $\{3;9\}$, $\{4;8\}$, $\{5;7\}$. Có $8$ số mà chỉ có $7$ nhóm, nên theo nguyên lí Dirichlet có hai số $x$, $y$ có số dư thuộc cùng một nhóm.

- Nếu $x$, $y$ có cùng số dư thì $12 \mid x - y$.
- Nếu không, số dư của chúng là $r$ và $12 - r$ (với $1 \le r \le 5$), khi đó $x + y$ chia $12$ dư $r + 12 - r = 12$, tức $12 \mid x + y$.
:::

:::exercise
Cho $10$ số nguyên dương $a_1, a_2, \ldots, a_{10}$ viết theo thứ tự đó. Chứng minh rằng có thể chọn ra một hoặc một số số đứng liên tiếp nhau trong dãy có tổng chia hết cho $10$.

::solution
Đặt $S_k = a_1 + a_2 + \cdots + a_k$ với $k = 1, 2, \ldots, 10$. Nếu có $S_k$ chia hết cho $10$ thì chọn các số $a_1, \ldots, a_k$. Nếu không, $10$ số $S_1, \ldots, S_{10}$ có số dư khi chia cho $10$ thuộc $\{1; 2; \ldots; 9\}$ ($9$ giá trị), nên có $i < j$ với $S_i$, $S_j$ cùng số dư. Khi đó $S_j - S_i = a_{i+1} + a_{i+2} + \cdots + a_j$ chia hết cho $10$, và đây là tổng của các số đứng liên tiếp.
:::

:::exercise
Một thanh sô-cô-la hình chữ nhật gồm $6\times 8$ ô vuông. Hai người lần lượt chơi: mỗi lượt chọn một mảnh có ít nhất hai ô và bẻ nó thành hai mảnh theo một đường kẻ thẳng giữa các ô. Ai đến lượt mà không bẻ được nữa thì thua. Ai thắng, bất kể hai người chơi thế nào?

::solution
Ban đầu có $1$ mảnh. Mỗi lần bẻ, một mảnh được thay bởi hai mảnh, nên số mảnh tăng đúng $1$. Chừng nào còn một mảnh có ít nhất hai ô thì vẫn bẻ được; trò chơi kết thúc khi và chỉ khi mọi mảnh đều là một ô, tức có $48$ mảnh. Vậy trò chơi luôn kéo dài đúng $48 - 1 = 47$ lần bẻ, bất kể cách chơi. Người đi trước thực hiện các lần bẻ thứ $1, 3, 5, \ldots, 47$; sau lần thứ $47$, đến lượt người đi sau và người này không bẻ được.

Đáp số: người đi trước luôn thắng.
:::

:::exercise
Một bảng $7\times 7$ ô vuông, mỗi ô có một con bọ. Cùng một lúc, mỗi con bọ bò sang một ô có chung cạnh với ô nó đang đứng. Chứng minh rằng sau đó có ít nhất một ô không có con bọ nào.

::solution
Tô bảng như bàn cờ, ô góc màu đen. Ô ở hàng $i$, cột $j$ màu đen khi $i + j$ chẵn; đếm được $25$ ô đen và $24$ ô trắng. Hai ô chung cạnh luôn khác màu, nên sau khi bò, $25$ con bọ ban đầu ở ô đen đều sang ô trắng. Có $25$ con bọ trên $24$ ô trắng nên theo nguyên lí Dirichlet có một ô trắng chứa ít nhất $2$ con bọ. Khi đó $49$ con bọ chiếm không quá $48$ ô, nên có ít nhất một ô trống.
:::

### Mức 3: Thi HSG, vào 10 chuyên (Bài 11–15)

:::exercise
Trên lưới ô vuông, xét các điểm có tọa độ nguyên. Một con kiến đi từ điểm $A(0;0)$ đến điểm $B(6;4)$, mỗi bước đi sang phải $1$ đơn vị hoặc lên trên $1$ đơn vị. Có bao nhiêu đường đi không đi qua điểm $C(3;2)$?

::solution
Một đường đi từ $(0;0)$ đến $(a;b)$ gồm $a + b$ bước, trong đó có $b$ bước "lên"; đường đi được xác định hoàn toàn bởi vị trí của $b$ bước "lên" trong dãy $a + b$ bước, nên có $C_{a+b}^b$ đường đi.

Số đường từ $A$ đến $B$: $C_{10}^4 = \dfrac{10\cdot 9\cdot 8\cdot 7}{24} = 210$. Số đường đi qua $C$: từ $A$ đến $C$ có $C_5^2 = 10$ đường, từ $C$ đến $B$ (sang phải $3$, lên $2$) có $C_5^2 = 10$ đường; theo quy tắc nhân có $100$ đường. Số đường không qua $C$: $210 - 100 = 110$.

(Có thể kiểm tra bằng bảng cộng dồn: số đường tới mỗi điểm bằng tổng số đường tới điểm bên trái và điểm bên dưới nó, với số đường tới $C$ ghi là $0$; ô $B$ nhận được $110$.)

Đáp số: $110$.
:::

:::exercise
Trong một tam giác đều cạnh $4$ cho trước một số điểm.

a) Chứng minh rằng nếu có $17$ điểm thì có hai điểm cách nhau không quá $1$.

b) Chứng minh rằng nếu có $33$ điểm thì có ba điểm nằm trong một hình tròn bán kính $0{,}6$.

::solution
Kẻ các đường thẳng song song với các cạnh, chia mỗi cạnh thành $4$ đoạn bằng nhau; tam giác đều cạnh $4$ được chia thành $16$ tam giác đều cạnh $1$ (hàng thứ $k$ từ đỉnh xuống có $2k - 1$ tam giác, $1 + 3 + 5 + 7 = 16$). Điểm nằm trên đường chia thì xếp vào một trong các tam giác chứa nó.

*Bổ đề.* Hai điểm bất kì $X$, $Y$ thuộc một tam giác (kể cả biên) có $XY$ không lớn hơn cạnh lớn nhất của tam giác. *Chứng minh:* kéo dài đoạn $XY$ về hai phía đến khi gặp biên tại $X'$, $Y'$; thì $XY \le X'Y'$. Giả sử $X'$ thuộc cạnh $UV$. Trong tam giác $UVY'$, một trong hai góc $\widehat{Y'X'U}$, $\widehat{Y'X'V}$ không nhỏ hơn $90^\circ$ (vì chúng bù nhau), nên cạnh đối diện góc đó lớn hơn $Y'X'$: $X'Y' \le \max(Y'U, Y'V)$. Lặp lại lập luận cho điểm $Y'$ trên một cạnh và đỉnh $U$ (hoặc $V$), ta được $Y'U$, $Y'V$ không vượt quá cạnh lớn nhất. (Nếu $X'$ trùng một đỉnh thì bước đầu là hiển nhiên.)

a) $17 > 16$ nên có hai điểm cùng thuộc một tam giác nhỏ cạnh $1$; theo bổ đề, khoảng cách giữa chúng không quá $1$.

b) $33 = 2\cdot 16 + 1$ nên có một tam giác nhỏ chứa ít nhất $3$ điểm. Tam giác đều cạnh $1$ nằm trong đường tròn ngoại tiếp, bán kính $\dfrac{1}{\sqrt3}$ (bằng $\dfrac23$ đường cao $\dfrac{\sqrt3}{2}$). Vì $\left(\dfrac{1}{\sqrt3}\right)^2 = \dfrac13 < 0{,}36 = 0{,}6^2$ nên hình tròn cùng tâm, bán kính $0{,}6$ chứa tam giác nhỏ đó và chứa ba điểm.
:::

:::exercise
Sáu ô được xếp thành một vòng tròn, ghi các số $a_1, a_2, \ldots, a_6$ theo chiều kim đồng hồ ($a_6$ kề $a_1$). Mỗi lần, ta chọn hai ô kề nhau và cộng thêm $1$ vào số ở cả hai ô đó.

a) Ban đầu các số là $2, 0, 1, 0, 0, 0$. Có thể sau một số lần, sáu số bằng nhau không?

b) Cùng câu hỏi khi ban đầu các số là $1, 0, 0, 1, 0, 0$.

::solution
Xét $T = (a_1 + a_3 + a_5) - (a_2 + a_4 + a_6)$. Hai ô kề nhau trên vòng tròn (kể cả cặp $a_6$, $a_1$) luôn gồm một ô chỉ số lẻ và một ô chỉ số chẵn, nên mỗi lần thực hiện, $a_1 + a_3 + a_5$ tăng $1$ và $a_2 + a_4 + a_6$ tăng $1$; $T$ không đổi. Nếu sáu số bằng nhau thì $T = 0$.

a) Ban đầu $T = (2 + 1 + 0) - (0 + 0 + 0) = 3 \ne 0$, nên không thể làm sáu số bằng nhau.

b) Ban đầu $T = (1 + 0 + 0) - (0 + 1 + 0) = 0$; điều kiện cần thỏa mãn, và thực tế làm được: cộng $1$ vào cặp ô $(a_2, a_3)$ và cặp ô $(a_5, a_6)$, được $1, 1, 1, 1, 1, 1$.

Đáp số: a) không; b) có.
:::

:::exercise
Trên bảng viết số $2026$. Hai người lần lượt chơi: đến lượt mình, người chơi thay số $n$ trên bảng bởi số $n - d$, trong đó $d$ là một ước dương của $n$ và $d < n$. Ai đến lượt mà không đi được thì thua. Người đi trước hay người đi sau có chiến thuật thắng?

::solution
Người đi trước thắng với chiến thuật: luôn trừ $d = 1$ (mọi số $n \ge 2$ đều có ước $1 < n$).

- Số $1$ không có ước dương nào nhỏ hơn $1$, nên ai gặp số $1$ thì không đi được và thua. Mọi số $n \ge 2$ đều đi được.
- Nếu đến lượt người đi trước, số trên bảng là số chẵn $n \ge 2$, người đi trước trừ $1$, được số lẻ $n - 1 \ge 1$.
- Nếu đến lượt người đi sau, số trên bảng là số lẻ $m$. Nếu $m = 1$, người đi sau thua. Nếu $m \ge 3$, mọi ước $d$ của $m$ đều lẻ, nên $m - d$ là số chẵn, và $m - d > 0$ vì $d < m$; tức người đi sau luôn trả lại cho người đi trước một số chẵn $\ge 2$.

Ban đầu số $2026$ chẵn và đến lượt người đi trước, nên theo trên người đi trước luôn đi được, còn người đi sau luôn nhận số lẻ. Số trên bảng giảm sau mỗi lượt nên trò chơi kết thúc, và người không đi được chỉ có thể là người đi sau (nhận số $1$).

Đáp số: người đi trước thắng.
:::

:::exercise
Từ bảng ô vuông $7\times 7$ bỏ đi một ô. Hỏi bỏ ô nào thì phần còn lại phủ kín được bằng $16$ tấm hình chữ nhật $1\times 3$ (không chồng nhau, không thò ra ngoài)?

::solution
Đánh số hàng $i$ và cột $j$ từ $1$ đến $7$; gọi ô $(i, j)$.

*Điều kiện cần.* Tô ô $(i, j)$ theo số dư của $i + j$ khi chia cho $3$. Mỗi tấm $1\times 3$ (ngang hay dọc) phủ ba ô có $i + j$ là ba số liên tiếp, nên phủ đúng một ô mỗi màu; $16$ tấm phủ đúng $16$ ô mỗi màu. Trong các số $1, \ldots, 7$, có $3$ số chia $3$ dư $1$ ($1, 4, 7$), $2$ số dư $2$ ($2, 5$), $2$ số dư $0$ ($3, 6$). Số ô có $i + j$ chia $3$ dư $2$ là $3\cdot 3 + 2\cdot 2 + 2\cdot 2 = 17$ (các cặp số dư $(1,1)$, $(0,2)$, $(2,0)$), mỗi màu còn lại có $16$ ô. Vậy ô bị bỏ phải có $i + j$ chia $3$ dư $2$.

Tương tự, tô theo số dư của $i - j$ khi chia cho $3$ (mỗi tấm cũng phủ một ô mỗi màu, vì $i - j$ của ba ô là ba số liên tiếp): màu ứng với $i - j$ chia hết cho $3$ có $3\cdot 3 + 2\cdot 2 + 2\cdot 2 = 17$ ô, hai màu kia $16$ ô. Vậy ô bị bỏ có $i \equiv j \pmod 3$.

Kết hợp: $i \equiv j$ và $i + j \equiv 2 \pmod 3$ cho $2i \equiv 2$, tức $i \equiv 1 \pmod 3$, và $j \equiv 1 \pmod 3$. Vậy $i, j \in \{1; 4; 7\}$: có $9$ ô có thể bỏ.

*Điều kiện đủ.* Do tính đối xứng của bảng, chỉ cần xét ba trường hợp.
- Bỏ ô $(1, 1)$: hàng $1$ còn các ô cột $2$–$7$, phủ bằng $2$ tấm ngang (cột $2$–$4$, $5$–$7$); hàng $2$–$7$ là bảng $6\times 7$, mỗi cột phủ bằng $2$ tấm dọc (hàng $2$–$4$, $5$–$7$): $14$ tấm. Tổng $16$ tấm. Các ô $(1,7)$, $(7,1)$, $(7,7)$ làm tương tự (đối xứng).
- Bỏ ô $(1, 4)$: hàng $1$ phủ bằng $2$ tấm ngang (cột $1$–$3$, $5$–$7$); hàng $2$–$7$ phủ bằng $14$ tấm dọc như trên. Các ô $(4,1)$, $(4,7)$, $(7,4)$ làm tương tự.
- Bỏ ô $(4, 4)$: hàng $1$–$3$ phủ bằng $7$ tấm dọc, hàng $5$–$7$ phủ bằng $7$ tấm dọc, hàng $4$ còn cột $1$–$3$ và $5$–$7$, phủ bằng $2$ tấm ngang. Tổng $16$ tấm.

Đáp số: bỏ một trong $9$ ô $(i, j)$ với $i, j \in \{1; 4; 7\}$ (bốn ô góc, bốn ô chính giữa các cạnh của bảng và ô trung tâm).
:::

</div>
