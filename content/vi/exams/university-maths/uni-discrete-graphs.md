---
title: Đồ thị, đường đi Euler, đường đi Hamilton và cây
description: Bậc và định lí bắt tay, ma trận kề, đẳng cấu, chu trình Euler và Hamilton, cây, đồ thị phẳng và công thức Euler.
minutes: 60
---

:::goals
- Hiểu các khái niệm đồ thị, bậc, đường đi, chu trình, liên thông và dùng định lí bắt tay.
- Biểu diễn đồ thị bằng ma trận kề và nhận ra hai đồ thị đẳng cấu hay không.
- Dùng điều kiện về bậc để xét chu trình và đường đi Euler, và tìm một đường đi như vậy.
- Biết các tính chất của cây và đồ thị phẳng, dùng công thức Euler $V-E+F=2$.
:::

Năm 1736, người dân thành phố Königsberg đố nhau: có thể đi dạo qua cả bảy cây cầu của thành phố, mỗi cầu đúng một lần, rồi quay về chỗ cũ không? Leonhard Euler trả lời "không thể", và để chứng minh điều đó, ông vẽ mỗi vùng đất thành một điểm, mỗi cây cầu thành một đường nối. Bức vẽ ấy là **đồ thị** đầu tiên của lịch sử toán học.

Ngày nay đồ thị có mặt khắp nơi: mạng xã hội (người là đỉnh, quan hệ bạn bè là cạnh), bản đồ đường đi, mạng Internet, sơ đồ mạch điện, quan hệ giữa các trang web. Khi bạn hỏi ứng dụng bản đồ đường ngắn nhất, hay mạng xã hội gợi ý "những người bạn có thể biết", phía sau là các thuật toán trên đồ thị. Bài này đặt nền móng cho tất cả những điều đó.

:::note Bài này trong đề cương
Ứng với chương đồ thị của Toán rời rạc ở Đại học Bách khoa Hà Nội; theo chuẩn ACM CS2023, lí thuyết đồ thị là phần cốt lõi của Toán rời rạc.
:::

## Các khái niệm cơ bản

:::definition Đồ thị
Một **đồ thị** (vô hướng, đơn) $G=(V,E)$ gồm tập **đỉnh** $V$ và tập **cạnh** $E$, mỗi cạnh là một cặp không thứ tự gồm hai đỉnh khác nhau. **Bậc** $\deg(v)$ của đỉnh $v$ là số cạnh chứa $v$.
:::

:::theorem Định lí bắt tay
Trong mọi đồ thị, tổng bậc của các đỉnh bằng hai lần số cạnh:
$$\sum_{v\in V}\deg(v)=2\lvert E\rvert.$$
Hệ quả: số đỉnh bậc lẻ luôn là số chẵn.
:::

Lí do: mỗi cạnh góp $1$ vào bậc của mỗi đầu mút, tức góp $2$ vào tổng bậc.

**Các đồ thị đặc biệt:** **đồ thị đầy đủ** $K_n$ có $n$ đỉnh, mọi cặp đỉnh đều nối nhau, nên có $\binom n2$ cạnh; **chu trình** $C_n$; **đồ thị hai phía** có tập đỉnh chia thành hai nhóm sao cho mọi cạnh nối hai đỉnh ở hai nhóm khác nhau, chẳng hạn $K_{m,n}$.

Một **đường đi** là dãy đỉnh liên tiếp kề nhau; **chu trình** là đường đi quay về đỉnh đầu. Đồ thị **liên thông** nếu giữa hai đỉnh bất kì luôn có đường đi.

:::example Định lí bắt tay
Trong một lớp $7$ bạn, có thể nào mỗi bạn bắt tay đúng $3$ bạn khác không?

**Lời giải.** Nếu có, đồ thị "bắt tay" có $7$ đỉnh, mỗi đỉnh bậc $3$, nên tổng bậc là $21$, một số lẻ. Nhưng tổng bậc phải bằng hai lần số cạnh, là số chẵn. Vậy không thể.
:::

## Ma trận kề và đẳng cấu

Đồ thị có $n$ đỉnh $v_1,\dots,v_n$ được biểu diễn bằng **ma trận kề** $A=(a_{ij})$ với $a_{ij}=1$ nếu $v_i$ kề $v_j$ và $a_{ij}=0$ nếu không. Ma trận này đối xứng, đường chéo toàn $0$, và tổng các số trên hàng $i$ bằng $\deg(v_i)$.

Hai đồ thị **đẳng cấu** nếu có một song ánh giữa hai tập đỉnh bảo toàn quan hệ kề. Hai đồ thị đẳng cấu có cùng số đỉnh, số cạnh, dãy bậc, số chu trình độ dài $3$, … Chỉ cần một đặc trưng như vậy khác nhau là đủ kết luận hai đồ thị không đẳng cấu.

## Chu trình và đường đi Euler

:::definition Chu trình và đường đi Euler
Một **đường đi Euler** là đường đi qua mỗi cạnh của đồ thị đúng một lần. Nếu nó kết thúc tại đỉnh xuất phát, ta gọi là **chu trình Euler**.
:::

:::theorem Định lí Euler
Cho $G$ là đồ thị liên thông (bỏ qua các đỉnh cô lập).
- $G$ có chu trình Euler khi và chỉ khi mọi đỉnh đều có bậc chẵn.
- $G$ có đường đi Euler nhưng không có chu trình Euler khi và chỉ khi $G$ có đúng hai đỉnh bậc lẻ; khi đó đường đi bắt đầu ở một đỉnh lẻ và kết thúc ở đỉnh lẻ kia.
:::

Ý tưởng: mỗi lần đi qua một đỉnh, ta dùng một cạnh để vào và một cạnh để ra, nên các đỉnh "đi qua" phải có bậc chẵn. Bài toán bảy cây cầu Königsberg có bốn vùng đất với bậc $5,3,3,3$: cả bốn đều lẻ, nên không có cả đường đi lẫn chu trình Euler.

:::example Tìm đường đi Euler
Đồ thị dưới đây có $5$ đỉnh $A,B,C,D,E$ và các cạnh $AB$, $AC$, $BC$, $BD$, $CD$, $CE$, $DE$. Đồ thị có chu trình Euler không? Có đường đi Euler không? Nếu có, hãy chỉ ra.

**Lời giải.** Bậc các đỉnh: $\deg A=2$, $\deg B=3$, $\deg C=4$, $\deg D=3$, $\deg E=2$. Có đúng hai đỉnh lẻ là $B$ và $D$, nên không có chu trình Euler nhưng có đường đi Euler từ $B$ đến $D$. Chẳng hạn:
$$B\to A\to C\to B\to D\to C\to E\to D.$$
Kiểm tra: đường đi dùng đúng $7$ cạnh, mỗi cạnh một lần.
:::

:::diagram Đồ thị có $5$ đỉnh và $7$ cạnh; hai đỉnh bậc lẻ là $B$ và $D$
alt: Năm điểm A, B, C, D, E. A ở bên trái; B ở trên, C ở dưới tạo tam giác ABC; D ở bên phải nối với B và C; E ở dưới bên phải nối với C và D
point A 0,1.5 left
point B 2,3 above
point C 2,0 below
point D 4.2,2.2 right
point E 4.6,0 right
segment A B
segment A C
segment B C
segment B D
segment C D
segment C E
segment D E
:::

**Chu trình Hamilton** đi qua mỗi **đỉnh** đúng một lần rồi trở về điểm xuất phát. Nghe có vẻ giống chu trình Euler, nhưng chưa ai tìm được điều kiện cần và đủ đơn giản để nhận biết nó; bài toán người du lịch nổi tiếng chính là tìm chu trình Hamilton ngắn nhất. Một điều kiện đủ hay dùng (định lí Dirac): đồ thị $n\geq3$ đỉnh mà mọi đỉnh có bậc ít nhất $\frac n2$ thì có chu trình Hamilton.

## Cây

:::theorem Các tính chất của cây
Một **cây** là đồ thị liên thông không có chu trình. Với đồ thị $G$ có $n$ đỉnh, các điều sau tương đương:
1. $G$ là cây.
2. $G$ liên thông và có đúng $n-1$ cạnh.
3. $G$ không có chu trình và có đúng $n-1$ cạnh.
4. Giữa hai đỉnh bất kì của $G$ có đúng một đường đi.
:::

Cây là cấu trúc của cây thư mục trong máy tính, sơ đồ tổ chức, cây gia phả, và là "bộ xương" tối thiểu giữ cho một mạng liên thông.

## Đồ thị phẳng

Một đồ thị là **phẳng** nếu vẽ được trên mặt phẳng mà các cạnh không cắt nhau (ngoài đầu mút). Khi đó mặt phẳng bị chia thành các **miền** (kể cả miền vô hạn bên ngoài).

:::theorem Công thức Euler cho đồ thị phẳng
Nếu $G$ là đồ thị phẳng liên thông với $V$ đỉnh, $E$ cạnh và $F$ miền thì
$$V-E+F=2.$$
Hệ quả: nếu $V\geq3$ thì $E\leq3V-6$.
:::

Từ hệ quả, $K_5$ không phẳng: $V=5$, $E=10>3\cdot5-6=9$.

## Các dạng bài thường gặp trong đề thi

Câu đồ thị trong đề thường cho một hình vẽ hoặc một ma trận kề, rồi hỏi về bậc, chu trình Euler, Hamilton, tính liên thông hay tính phẳng. Bước đầu tiên luôn là ghi bậc của mọi đỉnh ngay bên cạnh hình.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tồn tại đồ thị với dãy bậc cho trước | "có tồn tại đồ thị…" | tổng bậc phải chẵn; kiểm tra thêm ràng buộc của đồ thị đơn |
| Đếm cạnh | $K_n$, cây, rừng | $\binom n2$; cây $n-1$; rừng $k$ thành phần có $n-k$ cạnh |
| Euler | "đi qua mỗi cạnh đúng một lần" | đếm đỉnh bậc lẻ: $0$ có chu trình, $2$ có đường đi |
| Hamilton | "đi qua mỗi đỉnh đúng một lần" | thử xây dựng; dùng Dirac nếu bậc đủ lớn; chứng minh không có bằng lập luận bậc $2$ |
| Đồ thị phẳng | "vẽ không cắt nhau", số miền | $V-E+F=2$, $E\leq3V-6$ |
| Đẳng cấu | hai đồ thị cho sẵn | so sánh dãy bậc, số chu trình; nếu giống thì tìm song ánh |

:::example Dãy bậc có thực hiện được không (đề thi)
Có tồn tại đồ thị đơn với dãy bậc $3,3,3,1$ không?

**Lời giải.** Tổng bậc $10$ là số chẵn, nên điều kiện bắt tay thoả. Nhưng đồ thị chỉ có $4$ đỉnh, nên đỉnh bậc $3$ phải kề cả ba đỉnh còn lại. Có ba đỉnh bậc $3$, nên đỉnh còn lại kề cả ba đỉnh đó, tức có bậc $3$ chứ không phải $1$. Mâu thuẫn, vậy không tồn tại.

Ví dụ này cho thấy tổng bậc chẵn là điều kiện cần, chưa đủ.
:::

:::example Đồ thị phẳng (đề thi)
Một đồ thị phẳng liên thông có $6$ đỉnh và $9$ cạnh. Nó chia mặt phẳng thành bao nhiêu miền?

**Lời giải.** Theo công thức Euler: $F=2-V+E=2-6+9=5$ miền. Chẳng hạn, hình lăng trụ tam giác nhìn từ trên xuống cho một đồ thị như vậy: hai tam giác và ba mặt bên tứ giác, trong đó một miền là miền bên ngoài.
:::

## Thuật ngữ

:::terms
- đồ thị, đỉnh, cạnh | graph, vertex, edge
- bậc của đỉnh | degree of a vertex
- định lí bắt tay | handshaking lemma
- đồ thị đầy đủ, đồ thị hai phía | complete graph, bipartite graph
- ma trận kề | adjacency matrix
- đẳng cấu | isomorphism
- liên thông | connected
- chu trình Euler, đường đi Euler | Euler circuit, Euler path
- chu trình Hamilton | Hamilton cycle
- cây, rừng | tree, forest
- đồ thị phẳng | planar graph
:::

## Tóm tắt

- Tổng bậc $=2\lvert E\rvert$; số đỉnh bậc lẻ là số chẵn.
- $K_n$ có $\binom n2$ cạnh; cây $n$ đỉnh có $n-1$ cạnh.
- Euler (đồ thị liên thông): mọi bậc chẵn thì có chu trình; đúng hai đỉnh lẻ thì có đường đi giữa chúng.
- Hamilton: không có tiêu chuẩn đơn giản; Dirac: mọi bậc $\geq\frac n2$ thì có chu trình Hamilton.
- Đồ thị phẳng liên thông: $V-E+F=2$, và $E\leq3V-6$.

## Luyện tập

Trước mỗi bài, bạn hãy ghi bậc của từng đỉnh lên hình. Rất nhiều câu hỏi về đồ thị được trả lời ngay từ danh sách bậc ấy.

:::exercise
Một đồ thị có các đỉnh với bậc $4,3,3,2,2$. Đồ thị có bao nhiêu cạnh?

::hint
**Kiến thức:** định lí bắt tay.

**Gợi ý các bước:**
1. Tổng bậc: $4+3+3+2+2$.
2. Chia cho $2$.

::solution
$\frac{14}2=7$ cạnh.

**Đáp số.** $7$.
:::

:::exercise
Đồ thị đầy đủ $K_8$ có bao nhiêu cạnh?

::hint
**Kiến thức:** $\binom n2$.

**Gợi ý các bước:**
1. Mỗi cặp đỉnh cho một cạnh.
2. $\binom82$.

::solution
$\binom82=28$.

**Đáp số.** $28$.
:::

:::exercise
Với những giá trị nào của $n\geq3$ thì $K_n$ có chu trình Euler?

::hint
**Kiến thức:** mỗi đỉnh của $K_n$ có bậc $n-1$.

**Gợi ý các bước:**
1. Cần $n-1$ chẵn.
2. $K_n$ liên thông.

::solution
Mọi đỉnh có bậc $n-1$; cần $n-1$ chẵn, tức $n$ lẻ.

**Đáp số.** $n$ lẻ.
:::

:::exercise
Một cây có $15$ đỉnh thì có bao nhiêu cạnh? Một rừng gồm $3$ cây với tổng cộng $20$ đỉnh có bao nhiêu cạnh?

::hint
**Kiến thức:** cây $n$ đỉnh có $n-1$ cạnh.

**Gợi ý các bước:**
1. Cây: $15-1$.
2. Rừng: cộng $n_i-1$ cho từng cây.

::solution
Cây: $14$ cạnh. Rừng: $(n_1-1)+(n_2-1)+(n_3-1)=20-3=17$ cạnh.

**Đáp số.** $14$ và $17$.
:::

:::exercise
Một đồ thị phẳng liên thông có $8$ đỉnh và $12$ cạnh. Có bao nhiêu miền?

::hint
**Kiến thức:** công thức Euler.

**Gợi ý các bước:**
1. $F=2-V+E$.
2. Thay số.

::solution
$F=2-8+12=6$. Đây đúng là đồ thị của hình lập phương: $6$ mặt.

**Đáp số.** $6$.
:::

:::exercise
Đồ thị $K_{3,3}$ có chu trình Euler không? Có phải đồ thị hai phía không?

::hint
**Kiến thức:** mỗi đỉnh của $K_{3,3}$ nối với $3$ đỉnh phía bên kia.

**Gợi ý các bước:**
1. Bậc mỗi đỉnh là $3$.
2. Định nghĩa đồ thị hai phía.

::solution
Mọi đỉnh bậc $3$ (lẻ), nên không có chu trình Euler, và có $6$ đỉnh lẻ nên cũng không có đường đi Euler. $K_{3,3}$ là đồ thị hai phía theo định nghĩa.

**Đáp số.** Không có chu trình Euler; là đồ thị hai phía.
:::

:::exercise
Tổng tất cả các số trong ma trận kề của một đồ thị có $9$ cạnh bằng bao nhiêu?

::hint
**Kiến thức:** tổng hàng $i$ bằng bậc của đỉnh $v_i$.

**Gợi ý các bước:**
1. Tổng mọi số = tổng các bậc.
2. Định lí bắt tay.

::solution
Tổng các số bằng tổng bậc, tức $2\cdot9=18$.

**Đáp số.** $18$.
:::

:::exercise
Chứng minh $K_{3,3}$ không phẳng, biết rằng trong đồ thị hai phía phẳng liên thông có ít nhất $3$ đỉnh, mỗi miền được bao bởi ít nhất $4$ cạnh, nên $E\leq2V-4$.

::hint
**Kiến thức:** áp dụng bất đẳng thức đã cho.

**Gợi ý các bước:**
1. $K_{3,3}$ có $V=6$, $E=9$.
2. So sánh với $2V-4$.

::solution
$2V-4=8<9=E$, nên $K_{3,3}$ không thể phẳng. Đây là lí do bài đố "nối ba nhà với ba nguồn điện, nước, ga mà không có đường dây nào cắt nhau" không có lời giải.

**Đáp số.** Đã chứng minh.
:::

:::exercise Vận dụng
Một nhân viên thu gom rác cần đi qua mọi con phố của một khu dân cư đúng một lần. Khu phố được mô hình bằng đồ thị trong ví dụ của bài ($5$ ngã tư $A,B,C,D,E$ và $7$ con phố). Xe nên xuất phát từ đâu? Hãy đưa ra một lộ trình khác với lộ trình trong ví dụ.

::hint
**Kiến thức:** đường đi Euler bắt đầu ở một đỉnh lẻ.

**Gợi ý các bước:**
1. Đỉnh lẻ: $B$ và $D$.
2. Thử xuất phát từ $D$.

::solution
Xe phải xuất phát ở $B$ hoặc $D$ và kết thúc ở đỉnh lẻ còn lại. Một lộ trình xuất phát từ $D$:
$$D\to E\to C\to D\to B\to C\to A\to B.$$
Kiểm tra: dùng các cạnh $DE,EC,CD,DB,BC,CA,AB$, đủ $7$ cạnh, mỗi cạnh một lần.

Nếu muốn quay về chỗ xuất phát, xe phải đi lặp lại ít nhất một con phố; đây là bài toán người đưa thư Trung Hoa, do nhà toán học Trung Quốc Guan Meigu nêu năm 1962.

**Đáp số.** Xuất phát ở $B$ hoặc $D$; chẳng hạn $D\to E\to C\to D\to B\to C\to A\to B$.
:::

:::exercise Thử thách
Chứng minh rằng trong mọi đồ thị đơn có $n\geq2$ đỉnh, luôn có hai đỉnh cùng bậc.

::hint
**Kiến thức:** nguyên lí Dirichlet.

**Gợi ý các bước:**
1. Bậc có thể là $0,1,\dots,n-1$: $n$ giá trị.
2. Bậc $0$ và bậc $n-1$ không thể cùng xuất hiện.

::solution
Mỗi bậc nằm trong $\{0,1,\dots,n-1\}$. Nếu có đỉnh bậc $n-1$ thì nó kề mọi đỉnh khác, nên không đỉnh nào có bậc $0$. Vậy các bậc thực sự chỉ nằm trong $\{0,\dots,n-2\}$ hoặc trong $\{1,\dots,n-1\}$, mỗi tập có $n-1$ giá trị. Có $n$ đỉnh mà chỉ $n-1$ giá trị, theo nguyên lí Dirichlet có hai đỉnh cùng bậc.

Diễn đạt đời thường: trong một bữa tiệc, luôn có hai người có cùng số người quen trong bữa tiệc ấy.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Trong mọi đồ thị, tổng bậc của các đỉnh bằng
A. số cạnh.
B. hai lần số cạnh.
C. số đỉnh.
D. hai lần số đỉnh.
::key B
Định lí bắt tay.

::mc TH
Đồ thị đầy đủ $K_5$ có bao nhiêu cạnh?
A. $10$.
B. $5$.
C. $20$.
D. $25$.
::key A
$\binom52=10$.

::mc TH
Một cây có $12$ đỉnh thì có bao nhiêu cạnh?
A. $12$.
B. $13$.
C. $6$.
D. $11$.
::key D
$n-1=11$.

::mc VD
Một đồ thị liên thông có chu trình Euler khi và chỉ khi
A. có đúng hai đỉnh bậc lẻ.
B. mọi đỉnh có bậc lẻ.
C. mọi đỉnh có bậc chẵn.
D. số cạnh là số chẵn.
::key C
Định lí Euler.

::tf NB TH TH VD
Xét đồ thị có các đỉnh $A,B,C,D,E$ với bậc lần lượt $2,3,4,3,2$. Xét tính đúng sai của các mệnh đề sau:
a) Đồ thị có $7$ cạnh.
b) Nếu liên thông, đồ thị có chu trình Euler.
c) Nếu liên thông, đồ thị có đường đi Euler.
d) Đường đi Euler (nếu có) phải bắt đầu ở $C$.
::key Đ S Đ S
a) Đúng: $\frac{14}2=7$. b) Sai: có hai đỉnh lẻ. c) Đúng. d) Sai: phải bắt đầu ở $B$ hoặc $D$.

::sa TH
Đồ thị đầy đủ $K_6$ có bao nhiêu cạnh?
::key 15
$\binom62=15$.

::sa VD
Một đồ thị phẳng liên thông có $6$ đỉnh và $9$ cạnh. Nó có bao nhiêu miền?
::key 5
$F=2-6+9=5$.
:::
