---
title: Thuật toán trên đồ thị: duyệt, đường đi ngắn nhất và cây khung nhỏ nhất
description: Duyệt đồ thị theo chiều rộng và chiều sâu, thuật toán Dijkstra tìm đường đi ngắn nhất, cây khung và các thuật toán Kruskal, Prim.
minutes: 60
---

:::goals
- Duyệt một đồ thị theo chiều rộng (BFS) và theo chiều sâu (DFS), và biết mỗi cách dùng vào việc gì.
- Tìm đường đi ngắn nhất từ một đỉnh bằng thuật toán Dijkstra, trình bày bằng bảng.
- Hiểu cây khung và tìm cây khung nhỏ nhất bằng thuật toán Kruskal và thuật toán Prim.
- Nhận ra giới hạn của từng thuật toán, chẳng hạn Dijkstra cần trọng số không âm.
:::

Khi bạn mở ứng dụng bản đồ và hỏi đường từ nhà tới trường, máy tính phải chọn ra con đường ngắn nhất trong vô số con đường có thể. Khi một công ti viễn thông kéo cáp quang nối các toà nhà, họ muốn mọi toà nhà đều được nối mà tổng chiều dài cáp nhỏ nhất. Cả hai bài toán đều được giải bằng những thuật toán đẹp và hiệu quả mà bạn sẽ học trong bài này.

Điều đáng chú ý là các thuật toán này đều **tham lam**: ở mỗi bước, chúng chỉ chọn lựa chọn tốt nhất trước mắt, vậy mà kết quả cuối cùng lại tối ưu. Hiểu vì sao sự tham lam ấy đúng ở đây (và sai ở chỗ khác) là một bài học lớn của khoa học máy tính.

:::note Bài này trong đề cương
Ứng với phần thuật toán trên đồ thị của Toán rời rạc ở Đại học Bách khoa Hà Nội; theo chuẩn ACM CS2023, thuộc phần đồ thị và thuật toán cơ bản.
:::

## Duyệt đồ thị

**Duyệt theo chiều rộng** (BFS) bắt đầu từ một đỉnh, thăm tất cả các đỉnh kề với nó, rồi tới các đỉnh kề với những đỉnh đó, cứ thế lan dần ra như gợn sóng. BFS dùng một **hàng đợi**: đỉnh nào vào trước thì được xử lí trước. Trong đồ thị không có trọng số, BFS tìm được đường đi ít cạnh nhất.

**Duyệt theo chiều sâu** (DFS) đi sâu theo một nhánh cho tới khi không đi tiếp được, rồi quay lui về đỉnh gần nhất còn nhánh chưa thăm. DFS dùng một **ngăn xếp** (hoặc đệ quy). Nó hữu ích để kiểm tra tính liên thông, tìm chu trình, sắp xếp tô pô.

:::example BFS và DFS
Đồ thị có các cạnh $1-2$, $1-3$, $2-4$, $2-5$, $3-6$. Liệt kê thứ tự thăm đỉnh của BFS và DFS từ đỉnh $1$ (khi có nhiều lựa chọn, ưu tiên đỉnh có số nhỏ hơn).

**Lời giải.** BFS: thăm $1$; đưa $2,3$ vào hàng đợi; lấy $2$, đưa $4,5$ vào; lấy $3$, đưa $6$ vào; rồi $4,5,6$. Thứ tự: $1,2,3,4,5,6$.

DFS: thăm $1$, đi xuống $2$, đi xuống $4$ (hết đường), quay về $2$ đi xuống $5$, quay về $1$ đi xuống $3$, rồi $6$. Thứ tự: $1,2,4,5,3,6$.

BFS đi "theo tầng" (khoảng cách từ $1$), còn DFS đi "theo nhánh".
:::

## Đường đi ngắn nhất: thuật toán Dijkstra

Trong một **đồ thị có trọng số**, mỗi cạnh mang một số không âm (độ dài, thời gian, chi phí). Độ dài đường đi là tổng trọng số các cạnh trên đường đi.

:::theorem Thuật toán Dijkstra
Tìm đường đi ngắn nhất từ đỉnh nguồn $s$ tới mọi đỉnh, khi mọi trọng số đều không âm:
1. Gán nhãn $d(s)=0$ và $d(v)=\infty$ với mọi $v\neq s$.
2. Lặp lại: chọn đỉnh **chưa cố định** có nhãn nhỏ nhất, gọi là $u$, và cố định nó. Với mỗi đỉnh $v$ kề $u$ chưa cố định, cập nhật $d(v)\leftarrow\min\{d(v),\ d(u)+w(u,v)\}$.
3. Dừng khi mọi đỉnh đều được cố định. Khi đó $d(v)$ là độ dài đường đi ngắn nhất từ $s$ tới $v$.
:::

Để truy lại đường đi, mỗi lần cập nhật $d(v)$ bạn ghi thêm "đỉnh trước" của $v$ là $u$.

:::example Dijkstra trên đồ thị sáu đỉnh
Tìm đường đi ngắn nhất từ $A$ tới mọi đỉnh trong đồ thị dưới đây.

**Lời giải.** Mỗi dòng của bảng là một bước; đỉnh được cố định ở bước đó in đậm, mỗi ô ghi nhãn và đỉnh trước.

| Bước | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ |
|---|---|---|---|---|---|---|
| Khởi tạo | **$0$** | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| Cố định $A$ | | $4$, $A$ | **$2$, $A$** | $\infty$ | $\infty$ | $\infty$ |
| Cố định $C$ | | **$3$, $C$** | | $10$, $C$ | $12$, $C$ | $\infty$ |
| Cố định $B$ | | | | **$8$, $B$** | $12$, $C$ | $\infty$ |
| Cố định $D$ | | | | | **$10$, $D$** | $14$, $D$ |
| Cố định $E$ | | | | | | **$12$, $E$** |

Khoảng cách ngắn nhất: $B:3$, $C:2$, $D:8$, $E:10$, $F:12$. Truy ngược từ $F$: $F\leftarrow E\leftarrow D\leftarrow B\leftarrow C\leftarrow A$, nên đường đi ngắn nhất tới $F$ là $A\to C\to B\to D\to E\to F$.

Để ý: đường thẳng $A\to B$ dài $4$, nhưng đi vòng $A\to C\to B$ chỉ dài $3$.
:::

:::diagram Đồ thị có trọng số dùng trong các ví dụ về Dijkstra và Kruskal
alt: Sáu đỉnh A, B, C, D, E, F. Các cạnh có trọng số: AB 4, AC 2, BC 1, BD 5, CD 8, CE 10, DE 2, DF 6, EF 2
point A 0,1.5 left
point B 2,3 above
point C 2,0 below
point D 4.5,3 above
point E 4.5,0 below
point F 6.5,1.5 right
segment A B "4"
segment A C "2"
segment B C "1"
segment B D "5"
segment C D "8"
segment C E "10"
segment D E "2"
segment D F "6"
segment E F "2"
:::

## Cây khung nhỏ nhất

Một **cây khung** của đồ thị liên thông $G$ là một cây chứa mọi đỉnh của $G$ và chỉ dùng các cạnh của $G$. Nếu $G$ có $n$ đỉnh thì cây khung có đúng $n-1$ cạnh. **Cây khung nhỏ nhất** là cây khung có tổng trọng số nhỏ nhất.

:::theorem Thuật toán Kruskal và thuật toán Prim
- **Kruskal:** xếp các cạnh theo trọng số tăng dần; lần lượt chọn cạnh, **bỏ qua** cạnh nào tạo chu trình với các cạnh đã chọn; dừng khi đủ $n-1$ cạnh.
- **Prim:** bắt đầu từ một đỉnh bất kì; ở mỗi bước, chọn cạnh nhỏ nhất nối một đỉnh **đã có** trong cây với một đỉnh **chưa có**; dừng khi cây chứa mọi đỉnh.

Cả hai thuật toán đều cho cây khung nhỏ nhất.
:::

:::example Kruskal
Tìm cây khung nhỏ nhất của đồ thị sáu đỉnh ở trên.

**Lời giải.** Các cạnh xếp tăng dần: $BC\,1$, $AC\,2$, $DE\,2$, $EF\,2$, $AB\,4$, $BD\,5$, $DF\,6$, $CD\,8$, $CE\,10$.
- Chọn $BC$, $AC$, $DE$, $EF$: chưa có chu trình.
- $AB$: $A$ và $B$ đã nối nhau qua $C$, chọn sẽ tạo chu trình, bỏ qua.
- Chọn $BD$: nối nhóm $\{A,B,C\}$ với nhóm $\{D,E,F\}$. Đã đủ $5$ cạnh.

Cây khung nhỏ nhất gồm $BC,AC,DE,EF,BD$, tổng trọng số $1+2+2+2+5=12$.
:::

## Các dạng bài thường gặp trong đề thi

Câu thuật toán trong đề gần như luôn yêu cầu **trình bày từng bước**, thường bằng bảng. Điểm nằm ở các bước trung gian, nên bạn đừng chỉ ghi đáp số.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| BFS, DFS | "thứ tự thăm các đỉnh" | hàng đợi cho BFS, ngăn xếp hoặc quay lui cho DFS; theo đúng quy ước thứ tự |
| Dijkstra | "đường đi ngắn nhất từ…" | bảng nhãn; mỗi bước cố định đỉnh nhãn nhỏ nhất, ghi đỉnh trước |
| Kruskal | "cây khung nhỏ nhất", danh sách cạnh | xếp cạnh tăng dần, bỏ cạnh tạo chu trình |
| Prim | "cây khung nhỏ nhất bắt đầu từ đỉnh…" | mỗi bước chọn cạnh nhỏ nhất ra khỏi cây |
| Đếm cây khung | $K_n$ | công thức Cayley $n^{n-2}$ |

:::example Dijkstra trên đồ thị năm đỉnh (đề thi)
Đồ thị có các cạnh $1-2:7$, $1-3:3$, $2-3:1$, $2-4:2$, $3-4:6$, $3-5:8$, $4-5:4$. Tìm đường đi ngắn nhất từ $1$ tới $5$.

**Lời giải.**

| Bước | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| Khởi tạo | **$0$** | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| Cố định $1$ | | $7$, $1$ | **$3$, $1$** | $\infty$ | $\infty$ |
| Cố định $3$ | | **$4$, $3$** | | $9$, $3$ | $11$, $3$ |
| Cố định $2$ | | | | **$6$, $2$** | $11$, $3$ |
| Cố định $4$ | | | | | **$10$, $4$** |

Đường đi ngắn nhất: $1\to3\to2\to4\to5$, độ dài $10$.
:::

:::example Prim trên cùng đồ thị (đề thi)
Tìm cây khung nhỏ nhất của đồ thị trên bằng thuật toán Prim, bắt đầu từ đỉnh $1$.

**Lời giải.** Cây $\{1\}$: cạnh nhỏ nhất đi ra là $1-3$ ($3$). Cây $\{1,3\}$: chọn $3-2$ ($1$). Cây $\{1,2,3\}$: chọn $2-4$ ($2$). Cây $\{1,2,3,4\}$: chọn $4-5$ ($4$). Tổng trọng số $3+1+2+4=10$.

Thuật toán Kruskal cho cùng tổng $10$ (thứ tự chọn cạnh: $2-3$, $2-4$, $1-3$, $4-5$).
:::

## Thuật ngữ

:::terms
- duyệt theo chiều rộng | breadth-first search (BFS)
- duyệt theo chiều sâu | depth-first search (DFS)
- hàng đợi, ngăn xếp | queue, stack
- đồ thị có trọng số | weighted graph
- đường đi ngắn nhất | shortest path
- thuật toán Dijkstra | Dijkstra's algorithm
- cây khung | spanning tree
- cây khung nhỏ nhất | minimum spanning tree
- thuật toán Kruskal, thuật toán Prim | Kruskal's algorithm, Prim's algorithm
- thuật toán tham lam | greedy algorithm
:::

## Tóm tắt

- BFS dùng hàng đợi, đi theo tầng; DFS dùng ngăn xếp, đi theo nhánh.
- Dijkstra: mỗi bước cố định đỉnh có nhãn nhỏ nhất, cập nhật $d(v)=\min\{d(v),d(u)+w(u,v)\}$; cần trọng số không âm.
- Cây khung của đồ thị $n$ đỉnh có $n-1$ cạnh.
- Kruskal: cạnh tăng dần, bỏ cạnh tạo chu trình. Prim: mở rộng cây bằng cạnh nhỏ nhất đi ra.
- Số cây khung của $K_n$ là $n^{n-2}$ (Cayley).

## Luyện tập

Với Dijkstra và Prim, bạn hãy kẻ bảng ngay từ đầu và ghi đủ mọi bước. Một bảng gọn gàng vừa giúp bạn không sót đỉnh, vừa là cách trình bày mà người chấm muốn thấy.

:::exercise
Đồ thị có các cạnh $1-2$, $1-3$, $2-4$, $3-4$, $4-5$. Liệt kê thứ tự BFS và DFS từ đỉnh $1$ (ưu tiên số nhỏ).

::hint
**Kiến thức:** hàng đợi cho BFS, quay lui cho DFS.

**Gợi ý các bước:**
1. BFS: tầng $0$: $1$; tầng $1$: $2,3$; …
2. DFS: $1\to2\to4\to\dots$

::solution
BFS: $1,2,3,4,5$. DFS: $1\to2\to4\to3$ (đỉnh $3$ kề $4$, chưa thăm), quay về $4$ rồi đi $5$: thứ tự $1,2,4,3,5$.

**Đáp số.** BFS $1,2,3,4,5$; DFS $1,2,4,3,5$.
:::

:::exercise
Đồ thị có các cạnh $AB:3$, $AC:5$, $BC:4$, $BD:6$, $CD:2$, $CE:7$, $DE:3$. Tìm khoảng cách ngắn nhất từ $A$ tới mọi đỉnh.

::hint
**Kiến thức:** thuật toán Dijkstra.

**Gợi ý các bước:**
1. Cố định $A$; cập nhật $B=3$, $C=5$.
2. Cố định $B$, rồi $C$, …

::solution
Cố định $A(0)$: $B=3$, $C=5$. Cố định $B(3)$: $C=\min(5,7)=5$, $D=9$. Cố định $C(5)$: $D=\min(9,7)=7$, $E=12$. Cố định $D(7)$: $E=\min(12,10)=10$. Cố định $E(10)$.

**Đáp số.** $B:3$, $C:5$, $D:7$, $E:10$.
:::

:::exercise
Tìm cây khung nhỏ nhất của đồ thị trong bài trên bằng thuật toán Kruskal.

::hint
**Kiến thức:** xếp cạnh tăng dần.

**Gợi ý các bước:**
1. $CD\,2$, $AB\,3$, $DE\,3$, $BC\,4$, $AC\,5$, …
2. Chọn tới khi đủ $4$ cạnh.

::solution
Chọn $CD$, $AB$, $DE$, $BC$ (không có chu trình). Đã đủ $4$ cạnh. Tổng $2+3+3+4=12$.

**Đáp số.** $\{CD,AB,DE,BC\}$, tổng $12$.
:::

:::exercise
Một đồ thị liên thông có $20$ đỉnh và $35$ cạnh. Cây khung của nó có bao nhiêu cạnh? Phải bỏ đi bao nhiêu cạnh để được một cây khung?

::hint
**Kiến thức:** cây $n$ đỉnh có $n-1$ cạnh.

**Gợi ý các bước:**
1. $20-1$.
2. $35-19$.

::solution
Cây khung có $19$ cạnh, nên phải bỏ $35-19=16$ cạnh.

**Đáp số.** $19$ cạnh; bỏ $16$ cạnh.
:::

:::exercise
Đồ thị đầy đủ $K_4$ có bao nhiêu cây khung?

::hint
**Kiến thức:** công thức Cayley $n^{n-2}$.

**Gợi ý các bước:**
1. $n=4$.
2. $4^2$.

::solution
$4^{4-2}=16$.

**Đáp số.** $16$.
:::

:::exercise
Cho ví dụ một đồ thị có cạnh trọng số âm mà thuật toán Dijkstra cho kết quả sai.

::hint
**Kiến thức:** Dijkstra cố định một đỉnh và không xem lại nó nữa.

**Gợi ý các bước:**
1. Ba đỉnh $s,a,b$ với $s-a:2$, $s-b:3$, cạnh có hướng $b\to a:-2$.
2. Chạy Dijkstra và so với đáp số đúng.

::solution
Dijkstra cố định $a$ với nhãn $2$ trước khi xét $b$. Nhưng đường $s\to b\to a$ có độ dài $3+(-2)=1<2$. Vì $a$ đã cố định, thuật toán không sửa lại, và cho kết quả sai $d(a)=2$. Với trọng số âm, người ta dùng thuật toán Bellman–Ford.

**Đáp số.** Chẳng hạn $s\to a:2$, $s\to b:3$, $b\to a:-2$.
:::

:::exercise
Chạy thuật toán Prim trên đồ thị sáu đỉnh trong bài, bắt đầu từ $F$. So sánh tổng trọng số với kết quả của Kruskal.

::hint
**Kiến thức:** thuật toán Prim.

**Gợi ý các bước:**
1. Từ $F$: cạnh nhỏ nhất là $EF\,2$.
2. Tiếp tục mở rộng cây.

::solution
$\{F\}$: chọn $EF\,2$. $\{E,F\}$: chọn $DE\,2$. $\{D,E,F\}$: chọn $BD\,5$. $\{B,D,E,F\}$: chọn $BC\,1$. $\{B,C,D,E,F\}$: chọn $AC\,2$. Tổng $2+2+5+1+2=12$, bằng kết quả của Kruskal, và thậm chí là cùng một cây.

**Đáp số.** Tổng $12$, cùng cây với Kruskal.
:::

:::exercise
Giải thích vì sao trong đồ thị không có trọng số, BFS từ $s$ cho đường đi ít cạnh nhất tới mọi đỉnh.

::hint
**Kiến thức:** BFS thăm đỉnh theo tầng.

**Gợi ý các bước:**
1. Tầng $k$ gồm các đỉnh được thăm từ tầng $k-1$.
2. Quy nạp theo $k$.

::solution
BFS thăm mọi đỉnh cách $s$ đúng $1$ cạnh trước, rồi mọi đỉnh cách $s$ đúng $2$ cạnh, … Bằng quy nạp: nếu mọi đỉnh ở khoảng cách $k-1$ được thăm ở tầng $k-1$, thì đỉnh ở khoảng cách $k$ kề một đỉnh tầng $k-1$ và chưa được thăm trước đó, nên được thăm ở tầng $k$. Đây chính là Dijkstra khi mọi trọng số bằng $1$.

**Đáp số.** Đã giải thích.
:::

:::exercise Vận dụng
Một trường cần nối mạng cho $5$ toà nhà $1,2,3,4,5$. Chi phí kéo cáp (triệu đồng) giữa các cặp toà nhà: $1-2:7$, $1-3:3$, $2-3:1$, $2-4:2$, $3-4:6$, $3-5:8$, $4-5:4$. Tìm cách nối rẻ nhất để mọi toà nhà đều thông nhau.

::hint
**Kiến thức:** cây khung nhỏ nhất.

**Gợi ý các bước:**
1. Dùng Kruskal: xếp chi phí tăng dần.
2. Bỏ cạnh tạo chu trình.

::solution
Chọn $2-3\,(1)$, $2-4\,(2)$, $1-3\,(3)$, $4-5\,(4)$. Tổng chi phí $10$ triệu đồng. Nếu nối mọi cặp có thể, chi phí là $31$ triệu đồng: cây khung nhỏ nhất tiết kiệm được hơn hai phần ba.

**Đáp số.** Các đoạn cáp $2-3$, $2-4$, $1-3$, $4-5$; chi phí $10$ triệu đồng.
:::

:::exercise Thử thách
Cho đồ thị liên thông có trọng số các cạnh đôi một khác nhau. Chứng minh cạnh có trọng số nhỏ nhất thuộc mọi cây khung nhỏ nhất.

::hint
**Kiến thức:** lập luận đổi cạnh.

**Gợi ý các bước:**
1. Giả sử cây khung nhỏ nhất $T$ không chứa cạnh nhỏ nhất $e$.
2. Thêm $e$ vào $T$ tạo một chu trình; bỏ một cạnh khác của chu trình.

::solution
Gọi $e$ là cạnh nhỏ nhất và giả sử cây khung nhỏ nhất $T$ không chứa $e$. Thêm $e$ vào $T$ tạo đúng một chu trình. Chu trình này còn một cạnh $f\neq e$, và $w(f)>w(e)$ vì các trọng số khác nhau và $e$ nhỏ nhất. Bỏ $f$ đi được một cây khung $T'=T+e-f$ (vẫn liên thông, vẫn $n-1$ cạnh) với tổng trọng số nhỏ hơn $T$. Điều này mâu thuẫn với việc $T$ nhỏ nhất. Vậy $e$ thuộc mọi cây khung nhỏ nhất.

Lập luận đổi cạnh này cũng là ý chính trong chứng minh thuật toán Kruskal và Prim cho kết quả tối ưu.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Cây khung của một đồ thị liên thông $n$ đỉnh có bao nhiêu cạnh?
A. $n$.
B. $n-1$.
C. $n+1$.
D. $\binom n2$.
::key B
Mọi cây $n$ đỉnh có $n-1$ cạnh.

::mc TH
Duyệt đồ thị theo chiều rộng (BFS) dùng cấu trúc dữ liệu nào?
A. Hàng đợi.
B. Ngăn xếp.
C. Ma trận kề.
D. Cây nhị phân.
::key A
Đỉnh vào trước được xử lí trước.

::mc TH
Thuật toán Dijkstra luôn cho kết quả đúng khi
A. đồ thị là cây.
B. đồ thị có chu trình Euler.
C. đồ thị có ít hơn $10$ đỉnh.
D. mọi trọng số không âm.
::key D
Với trọng số âm, nhãn đã cố định có thể sai.

::mc VD
Theo công thức Cayley, $K_5$ có bao nhiêu cây khung?
A. $25$.
B. $60$.
C. $125$.
D. $120$.
::key C
$5^{5-2}=125$.

::tf NB TH TH VD
Xét đồ thị có các cạnh $1-2:7$, $1-3:3$, $2-3:1$, $2-4:2$, $3-4:6$, $3-5:8$, $4-5:4$. Xét tính đúng sai của các mệnh đề sau:
a) Khoảng cách ngắn nhất từ $1$ tới $3$ là $3$.
b) Khoảng cách ngắn nhất từ $1$ tới $2$ là $7$.
c) Cây khung nhỏ nhất có tổng trọng số $10$.
d) Cây khung nhỏ nhất chứa cạnh $3-5$.
::key Đ S Đ S
a) Đúng. b) Sai: $1\to3\to2$ dài $4$. c) Đúng. d) Sai: cạnh $3-5$ nặng $8$, bị thay bởi $4-5$.

::sa TH
Đồ thị đầy đủ $K_4$ có bao nhiêu cây khung?
::key 16
$4^2=16$.

::sa VD
Trong đồ thị sáu đỉnh của bài ($AB:4$, $AC:2$, $BC:1$, $BD:5$, $CD:8$, $CE:10$, $DE:2$, $DF:6$, $EF:2$), khoảng cách ngắn nhất từ $A$ tới $F$ bằng bao nhiêu?
::key 12
$A\to C\to B\to D\to E\to F$: $2+1+5+2+2=12$.
:::
