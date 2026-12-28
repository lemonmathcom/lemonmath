---
title: Quan hệ, quan hệ tương đương và quan hệ thứ tự
description: Các tính chất của quan hệ, ma trận biểu diễn, quan hệ tương đương và phân hoạch, thứ tự bộ phận, biểu đồ Hasse và bao đóng bắc cầu.
minutes: 55
---

:::goals
- Kiểm tra bốn tính chất phản xạ, đối xứng, phản xứng, bắc cầu của một quan hệ.
- Biểu diễn quan hệ bằng ma trận và đồ thị có hướng.
- Tìm các lớp tương đương và hiểu mối liên hệ giữa quan hệ tương đương với phân hoạch.
- Vẽ biểu đồ Hasse của một thứ tự bộ phận, tìm phần tử lớn nhất, nhỏ nhất, tối đại, tối tiểu, và sắp xếp tô pô.
:::

"Chia hết cho", "nhỏ hơn hoặc bằng", "cùng lớp với", "là môn tiên quyết của": hằng ngày ta nói về những mối quan hệ giữa các đối tượng. Toán rời rạc gói tất cả chúng vào một khái niệm duy nhất, **quan hệ**, rồi hỏi những câu hỏi chung: quan hệ này có đối xứng không, có bắc cầu không? Trả lời được các câu hỏi ấy, ta biết ngay quan hệ thuộc loại nào và làm được gì với nó.

Hai loại quan hệ quan trọng nhất là **quan hệ tương đương**, dùng để gộp những thứ "giống nhau" thành từng nhóm, và **quan hệ thứ tự**, dùng để sắp xếp. Cơ sở dữ liệu, trình biên dịch, bộ lập lịch trong hệ điều hành đều dựa trên hai khái niệm này.

:::note Bài này trong đề cương
Ứng với chương quan hệ của Toán rời rạc ở nhiều trường kĩ thuật; theo chuẩn ACM CS2023, thuộc phần tập hợp, quan hệ và hàm của Toán rời rạc.
:::

## Quan hệ và bốn tính chất

:::definition Quan hệ hai ngôi
Một **quan hệ** $R$ trên tập $A$ là một tập con của $A\times A$. Ta viết $aRb$ khi $(a,b)\in R$.
:::

:::definition Các tính chất của quan hệ
Quan hệ $R$ trên $A$ là:
- **phản xạ** nếu $aRa$ với mọi $a\in A$;
- **đối xứng** nếu $aRb$ kéo theo $bRa$;
- **phản xứng** nếu $aRb$ và $bRa$ kéo theo $a=b$;
- **bắc cầu** nếu $aRb$ và $bRc$ kéo theo $aRc$.
:::

Với $A$ hữu hạn, ta biểu diễn $R$ bằng **ma trận** $M=(m_{ij})$, trong đó $m_{ij}=1$ khi $a_iRa_j$ và $m_{ij}=0$ khi ngược lại. Phản xạ nghĩa là đường chéo toàn số $1$; đối xứng nghĩa là $M$ đối xứng; phản xứng nghĩa là không có cặp $m_{ij}=m_{ji}=1$ với $i\neq j$.

:::example Kiểm tra tính chất
Xét các quan hệ trên $\mathbb Z$: a) $aRb\iff a\leq b$; b) $aRb\iff\lvert a-b\rvert\leq1$.

**Lời giải.** a) Phản xạ ($a\leq a$), phản xứng ($a\leq b$ và $b\leq a$ thì $a=b$), bắc cầu. Không đối xứng: $1\leq2$ nhưng $2\not\leq1$.

b) Phản xạ ($\lvert a-a\rvert=0$), đối xứng. Không bắc cầu: $0R1$ và $1R2$ nhưng $\lvert0-2\rvert=2>1$. Không phản xứng: $0R1$ và $1R0$ mà $0\neq1$.
:::

## Quan hệ tương đương

:::definition Quan hệ tương đương và lớp tương đương
Quan hệ **tương đương** là quan hệ phản xạ, đối xứng và bắc cầu. **Lớp tương đương** của $a$ là $[a]=\{x\in A: xRa\}$.
:::

:::theorem Quan hệ tương đương và phân hoạch
Các lớp tương đương của một quan hệ tương đương trên $A$ tạo thành một **phân hoạch** của $A$: chúng khác rỗng, đôi một rời nhau và có hợp bằng $A$. Ngược lại, mỗi phân hoạch của $A$ xác định đúng một quan hệ tương đương: "thuộc cùng một phần".
:::

:::example Đồng dư theo modulo $3$
Trên $\mathbb Z$, xét $aRb\iff3\mid(a-b)$. Chứng minh $R$ là quan hệ tương đương và tìm các lớp tương đương.

**Lời giải.** Phản xạ: $3\mid0$. Đối xứng: nếu $3\mid(a-b)$ thì $3\mid(b-a)$. Bắc cầu: nếu $3\mid(a-b)$ và $3\mid(b-c)$ thì $3\mid(a-c)$, vì $a-c=(a-b)+(b-c)$.

Có ba lớp tương đương: $[0]=\{\dots,-3,0,3,6,\dots\}$, $[1]=\{\dots,-2,1,4,7,\dots\}$, $[2]=\{\dots,-1,2,5,8,\dots\}$. Ba lớp này phủ kín $\mathbb Z$ và không giao nhau.
:::

## Thứ tự bộ phận và biểu đồ Hasse

:::definition Thứ tự bộ phận
Quan hệ **thứ tự bộ phận** là quan hệ phản xạ, phản xứng và bắc cầu. Hai phần tử $a,b$ **so sánh được** nếu $aRb$ hoặc $bRa$. Nếu mọi cặp đều so sánh được, ta có **thứ tự toàn phần**.
:::

Để vẽ một thứ tự bộ phận hữu hạn, ta dùng **biểu đồ Hasse**: đặt $b$ cao hơn $a$ khi $a\preceq b$, và chỉ nối $a$ với $b$ khi $b$ "ngay trên" $a$ (không có phần tử nào nằm giữa). Các vòng lặp phản xạ và các cạnh suy ra được từ tính bắc cầu đều được bỏ đi.

:::example Ước của $12$ với quan hệ chia hết
Vẽ biểu đồ Hasse của tập $\{1,2,3,4,6,12\}$ với quan hệ chia hết và tìm các phần tử đặc biệt.

**Lời giải.** $1$ chia hết mọi số nên ở dưới cùng; $12$ chia hết cho mọi số nên ở trên cùng. Các cạnh: $1-2$, $1-3$, $2-4$, $2-6$, $3-6$, $4-12$, $6-12$. Không có cạnh $1-4$ vì $2$ nằm giữa $1$ và $4$.

Phần tử nhỏ nhất là $1$, lớn nhất là $12$. Hai số $4$ và $3$ không so sánh được: $4\nmid3$ và $3\nmid4$, nên đây không phải thứ tự toàn phần.
:::

:::diagram Biểu đồ Hasse của các ước của $12$ với quan hệ chia hết
alt: Sáu điểm xếp thành bốn tầng: 1 ở dưới cùng; 2 và 3 ở tầng hai; 4 và 6 ở tầng ba; 12 ở trên cùng. Các đoạn nối 1 với 2, 1 với 3, 2 với 4, 2 với 6, 3 với 6, 4 với 12, 6 với 12
point n1 0,0 below "1"
point n2 -1.2,1.4 left "2"
point n3 1.2,1.4 right "3"
point n4 -1.2,2.8 left "4"
point n6 1.2,2.8 right "6"
point n12 0,4.2 above "12"
segment n1 n2
segment n1 n3
segment n2 n4
segment n2 n6
segment n3 n6
segment n4 n12
segment n6 n12
:::

**Phần tử tối đại** là phần tử không có phần tử nào lớn hơn nó; **phần tử lớn nhất** là phần tử lớn hơn hoặc bằng mọi phần tử. Phần tử lớn nhất (nếu có) là duy nhất và là tối đại, nhưng một tập có thể có nhiều phần tử tối đại mà không có phần tử lớn nhất. Chẳng hạn trong $\{2,3,4,6\}$ với quan hệ chia hết, $4$ và $6$ đều tối đại.

**Sắp xếp tô pô** là việc xếp các phần tử của một thứ tự bộ phận hữu hạn thành một dãy sao cho nếu $a\preceq b$ thì $a$ đứng trước $b$. Cách làm: lặp lại việc lấy ra một phần tử tối tiểu.

## Bao đóng bắc cầu

**Bao đóng bắc cầu** của $R$ là quan hệ bắc cầu nhỏ nhất chứa $R$: thêm $(a,c)$ mỗi khi có một đường đi $a\to\dots\to c$ trong đồ thị của $R$. Chẳng hạn, nếu $R=\{(1,2),(2,3),(3,4)\}$ thì bao đóng bắc cầu thêm $(1,3),(2,4),(1,4)$. Với tập lớn, ta dùng thuật toán Warshall trên ma trận.

## Các dạng bài thường gặp trong đề thi

Câu quan hệ trong đề thường gồm: kiểm tra tính chất của một quan hệ cho bằng công thức hoặc ma trận, chứng minh một quan hệ là tương đương rồi mô tả các lớp, và vẽ biểu đồ Hasse. Khi kết luận một tính chất **không** có, bạn chỉ cần một phản ví dụ cụ thể.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Kiểm tra tính chất | cho $R$ bằng công thức hoặc ma trận | xét lần lượt bốn tính chất; tính chất sai thì đưa phản ví dụ |
| Chứng minh tương đương | "chứng minh $R$ là quan hệ tương đương" | phản xạ, đối xứng, bắc cầu; rồi mô tả $[a]$ |
| Thứ tự và Hasse | quan hệ chia hết, bao hàm | vẽ từ dưới lên, chỉ nối các cặp "ngay trên" |
| Phần tử đặc biệt | lớn nhất, tối đại, cận trên | đọc từ biểu đồ Hasse |
| Đếm quan hệ | "có bao nhiêu quan hệ phản xạ, đối xứng…" | đếm các ô tự do của ma trận |

:::example Quan hệ cho bằng ma trận (đề thi)
Quan hệ $R$ trên $\{1,2,3\}$ có ma trận $M=\begin{pmatrix}1&1&0\\1&1&0\\0&0&1\end{pmatrix}$. Xét các tính chất của $R$.

**Lời giải.** Đường chéo toàn $1$: phản xạ. $M$ đối xứng: $R$ đối xứng. Không phản xứng vì $m_{12}=m_{21}=1$. Bắc cầu: các cặp là $(1,1),(1,2),(2,1),(2,2),(3,3)$, kiểm tra mọi cặp nối nhau đều cho cặp có trong $R$. Vậy $R$ là quan hệ tương đương với hai lớp $\{1,2\}$ và $\{3\}$.
:::

:::example Đếm quan hệ (đề thi)
Trên một tập $n$ phần tử có bao nhiêu quan hệ? Bao nhiêu quan hệ phản xạ? Bao nhiêu quan hệ đối xứng?

**Lời giải.** Ma trận có $n^2$ ô, mỗi ô chọn $0$ hoặc $1$: $2^{n^2}$ quan hệ. Phản xạ: $n$ ô chéo bắt buộc bằng $1$, còn $n^2-n$ ô tự do: $2^{n^2-n}$. Đối xứng: chỉ cần chọn đường chéo và nửa trên, $n+\frac{n(n-1)}2=\frac{n(n+1)}2$ ô: $2^{n(n+1)/2}$.
:::

## Thuật ngữ

:::terms
- quan hệ hai ngôi | binary relation
- phản xạ, đối xứng | reflexive, symmetric
- phản xứng, bắc cầu | antisymmetric, transitive
- quan hệ tương đương | equivalence relation
- lớp tương đương | equivalence class
- phân hoạch | partition
- thứ tự bộ phận, thứ tự toàn phần | partial order, total order
- biểu đồ Hasse | Hasse diagram
- phần tử tối đại, phần tử lớn nhất | maximal element, greatest element
- bao đóng bắc cầu | transitive closure
- sắp xếp tô pô | topological sort
:::

## Tóm tắt

- Bốn tính chất: phản xạ, đối xứng, phản xứng, bắc cầu; chứng minh "không có" bằng một phản ví dụ.
- Tương đương = phản xạ + đối xứng + bắc cầu; các lớp tương đương tạo thành phân hoạch.
- Thứ tự bộ phận = phản xạ + phản xứng + bắc cầu; vẽ bằng biểu đồ Hasse.
- Lớn nhất thì duy nhất; tối đại có thể có nhiều.
- Số quan hệ trên tập $n$ phần tử: $2^{n^2}$; phản xạ $2^{n^2-n}$; đối xứng $2^{n(n+1)/2}$.

## Luyện tập

Với mỗi tính chất bạn cho là sai, hãy ghi ra một phản ví dụ cụ thể bằng số. Đó là cách chắc chắn nhất để không nhầm, và cũng là điều người chấm muốn thấy.

:::exercise
Xét quan hệ $R=\{(1,1),(1,2),(2,1),(2,2),(3,3),(3,1)\}$ trên $\{1,2,3\}$. $R$ có những tính chất nào trong bốn tính chất?

::hint
**Kiến thức:** bốn tính chất.

**Gợi ý các bước:**
1. Kiểm tra đường chéo.
2. Có $(3,1)$ nhưng có $(1,3)$ không?

::solution
Phản xạ: có $(1,1),(2,2),(3,3)$. Không đối xứng: $(3,1)\in R$ nhưng $(1,3)\notin R$. Không phản xứng: $(1,2),(2,1)\in R$. Không bắc cầu: $(3,1),(1,2)\in R$ nhưng $(3,2)\notin R$.

**Đáp số.** Chỉ phản xạ.
:::

:::exercise
Trên tập các số nguyên dương, quan hệ "$a\mid b$" có phải thứ tự bộ phận không? Có phải thứ tự toàn phần không?

::hint
**Kiến thức:** định nghĩa thứ tự bộ phận.

**Gợi ý các bước:**
1. Kiểm tra phản xạ, phản xứng, bắc cầu.
2. Tìm hai số không so sánh được.

::solution
$a\mid a$; nếu $a\mid b$ và $b\mid a$ với $a,b>0$ thì $a=b$; nếu $a\mid b$, $b\mid c$ thì $a\mid c$. Vậy đây là thứ tự bộ phận. Không toàn phần: $2\nmid3$ và $3\nmid2$.

Trên $\mathbb Z$ (có số âm), quan hệ này không phản xứng: $2\mid-2$ và $-2\mid2$.

**Đáp số.** Thứ tự bộ phận, không toàn phần.
:::

:::exercise
Có bao nhiêu quan hệ đối xứng trên một tập $3$ phần tử?

::hint
**Kiến thức:** đếm ô tự do của ma trận.

**Gợi ý các bước:**
1. Đường chéo: $3$ ô.
2. Nửa trên: $3$ ô.

::solution
$2^{3+3}=2^6=64$.

**Đáp số.** $64$.
:::

:::exercise
Trên $\mathbb Z$, xét $aRb\iff4\mid(a-b)$. Mô tả các lớp tương đương. Hai số $17$ và $-3$ có cùng lớp không?

::hint
**Kiến thức:** đồng dư theo modulo $4$.

**Gợi ý các bước:**
1. Các lớp ứng với số dư $0,1,2,3$.
2. Tính $17-(-3)$.

::solution
Có $4$ lớp: $[0],[1],[2],[3]$, lớp $[r]$ gồm các số chia $4$ dư $r$. Vì $17-(-3)=20$ chia hết cho $4$, hai số cùng lớp $[1]$.

**Đáp số.** $4$ lớp; cùng lớp $[1]$.
:::

:::exercise
Vẽ biểu đồ Hasse của các ước của $18$ với quan hệ chia hết. Tìm các cặp không so sánh được.

::hint
**Kiến thức:** ước của $18$: $1,2,3,6,9,18$.

**Gợi ý các bước:**
1. Tầng dưới: $1$; tiếp theo $2,3$; rồi $6,9$; trên cùng $18$.
2. Chỉ nối các cặp "ngay trên".

::solution
Các cạnh: $1-2$, $1-3$, $2-6$, $3-6$, $3-9$, $6-18$, $9-18$. Các cặp không so sánh được: $\{2,3\}$, $\{2,9\}$, $\{6,9\}$.

**Đáp số.** Ba cặp $\{2,3\},\{2,9\},\{6,9\}$.
:::

:::exercise
Tìm bao đóng bắc cầu của quan hệ $R=\{(1,2),(2,3),(3,1)\}$ trên $\{1,2,3\}$.

::hint
**Kiến thức:** thêm $(a,c)$ mỗi khi có đường đi từ $a$ tới $c$.

**Gợi ý các bước:**
1. $1\to2\to3\to1$ là một chu trình.
2. Từ mỗi đỉnh đi được tới mọi đỉnh.

::solution
Mọi phần tử đi tới mọi phần tử (kể cả chính nó qua chu trình), nên bao đóng bắc cầu là toàn bộ $A\times A$, gồm $9$ cặp.

**Đáp số.** $A\times A$.
:::

:::exercise
Có bao nhiêu quan hệ tương đương trên tập $\{1,2,3\}$?

::hint
**Kiến thức:** quan hệ tương đương tương ứng một một với phân hoạch.

**Gợi ý các bước:**
1. Liệt kê các phân hoạch của $\{1,2,3\}$.
2. Đếm.

::solution
Các phân hoạch: $\{1,2,3\}$; $\{1,2\},\{3\}$; $\{1,3\},\{2\}$; $\{2,3\},\{1\}$; $\{1\},\{2\},\{3\}$. Có $5$ phân hoạch, nên có $5$ quan hệ tương đương. Số này gọi là số Bell $B_3$.

**Đáp số.** $5$.
:::

:::exercise
Trong tập $\{2,3,4,5,6,8\}$ với quan hệ chia hết, tìm các phần tử tối tiểu, tối đại. Có phần tử nhỏ nhất, lớn nhất không?

::hint
**Kiến thức:** tối tiểu là phần tử không có phần tử nào nhỏ hơn nó.

**Gợi ý các bước:**
1. Số nào không chia hết cho số nào khác trong tập?
2. Số nào không là ước của số nào khác trong tập?

::solution
Tối tiểu: $2,3,5$ (không có ước nào khác trong tập). Tối đại: $5,6,8$. Không có phần tử nhỏ nhất (vì $2\nmid3$) và không có phần tử lớn nhất (vì $6\nmid8$). Số $5$ vừa tối tiểu vừa tối đại vì nó không so sánh được với số nào khác.

**Đáp số.** Tối tiểu $2,3,5$; tối đại $5,6,8$; không có nhỏ nhất, lớn nhất.
:::

:::exercise Vận dụng
Một sinh viên lập kế hoạch học $5$ môn với quan hệ tiên quyết: Giải tích 1 trước Giải tích 2 và trước Xác suất thống kê; Đại số tuyến tính trước Xác suất thống kê và trước Phương trình vi phân; Giải tích 2 trước Phương trình vi phân. Hãy đưa ra một thứ tự học hợp lệ.

::hint
**Kiến thức:** sắp xếp tô pô.

**Gợi ý các bước:**
1. Môn không có tiên quyết: Giải tích 1, Đại số tuyến tính.
2. Lần lượt lấy ra môn mà mọi môn tiên quyết đã được học.

::solution
Một thứ tự hợp lệ: Giải tích 1, Đại số tuyến tính, Giải tích 2, Xác suất thống kê, Phương trình vi phân. Kiểm tra: mỗi môn đứng sau mọi môn tiên quyết của nó.

Thứ tự không duy nhất: chẳng hạn có thể đổi chỗ Giải tích 1 và Đại số tuyến tính. Các công cụ quản lí dự án làm đúng việc này khi lập lịch công việc.

**Đáp số.** Chẳng hạn: Giải tích 1, Đại số tuyến tính, Giải tích 2, Xác suất thống kê, Phương trình vi phân.
:::

:::exercise Thử thách
Cho $R$ là quan hệ tương đương trên $A$. Chứng minh hai lớp tương đương bất kì hoặc trùng nhau, hoặc rời nhau.

::hint
**Kiến thức:** giả sử hai lớp có chung một phần tử, chứng minh chúng bằng nhau.

**Gợi ý các bước:**
1. Giả sử $c\in[a]\cap[b]$, tức $cRa$ và $cRb$.
2. Chứng minh $[a]\subseteq[b]$ và ngược lại.

::solution
Giả sử $c\in[a]\cap[b]$, tức $cRa$ và $cRb$. Theo tính đối xứng, $aRc$. Lấy $x\in[a]$, tức $xRa$. Bắc cầu: $xRa$, $aRc$ cho $xRc$; tiếp tục $xRc$, $cRb$ cho $xRb$, tức $x\in[b]$. Vậy $[a]\subseteq[b]$. Đổi vai trò $a$ và $b$ được $[b]\subseteq[a]$. Do đó $[a]=[b]$.

Vậy nếu hai lớp không rời nhau thì chúng trùng nhau. Kết hợp với $a\in[a]$ (phản xạ), ta được các lớp tạo thành một phân hoạch.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Quan hệ "bằng nhau" trên một tập bất kì là
A. quan hệ thứ tự toàn phần nhưng không tương đương.
B. quan hệ tương đương.
C. không phản xạ.
D. không bắc cầu.
::key B
Phản xạ, đối xứng, bắc cầu (nó cũng là một thứ tự bộ phận).

::mc TH
Trên một tập $2$ phần tử có bao nhiêu quan hệ?
A. $16$.
B. $4$.
C. $8$.
D. $2$.
::key A
$2^{2^2}=16$.

::mc TH
Quan hệ "$a\mid b$" trên tập các số nguyên dương là
A. quan hệ tương đương.
B. quan hệ đối xứng.
C. quan hệ không phản xạ.
D. thứ tự bộ phận.
::key D
Phản xạ, phản xứng, bắc cầu.

::mc VD
Quan hệ đồng dư theo modulo $6$ trên $\mathbb Z$ có bao nhiêu lớp tương đương?
A. $3$.
B. $5$.
C. $6$.
D. vô số.
::key C
Ứng với các số dư $0,1,\dots,5$.

::tf NB TH TH VD
Xét quan hệ $aRb\iff3\mid(a-b)$ trên $\mathbb Z$. Xét tính đúng sai của các mệnh đề sau:
a) $R$ phản xạ.
b) $R$ đối xứng.
c) $R$ phản xứng.
d) $[1]=[4]$.
::key Đ Đ S Đ
a), b) Đúng. c) Sai: $1R4$ và $4R1$ nhưng $1\neq4$. d) Đúng vì $3\mid(4-1)$.

::sa TH
Có bao nhiêu quan hệ phản xạ trên một tập $3$ phần tử?
::key 64
$2^{9-3}=64$.

::sa VD
Có bao nhiêu quan hệ tương đương trên một tập $4$ phần tử?
::key 15
Bằng số phân hoạch của tập $4$ phần tử: $1+7+6+1=15$ (theo số phần $1,2,3,4$).
:::
