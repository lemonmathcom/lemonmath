---
title: Mệnh đề và tập hợp
slug: menh-de-tap-hop-lop-10
grade: 10
chapter: statements-sets
description: Hệ thống kiến thức mệnh đề và tập hợp, 8 dạng toán có ví dụ giải chi tiết và 12 bài luyện tập kèm gợi ý, lời giải đầy đủ.
minutes: 150
---

:::goals
- Nhận biết mệnh đề, mệnh đề chứa biến; xét tính đúng sai và lập được mệnh đề phủ định, kể cả mệnh đề có kí hiệu $\forall$, $\exists$.
- Phát biểu mệnh đề kéo theo, mệnh đề đảo, mệnh đề tương đương và dùng đúng các cụm "điều kiện cần", "điều kiện đủ", "điều kiện cần và đủ".
- Viết tập hợp bằng hai cách, nhận ra tập con, hai tập hợp bằng nhau, và viết các tập con của $\mathbb{R}$ dưới dạng khoảng, đoạn, nửa khoảng.
- Tìm giao, hợp, hiệu, phần bù của các tập hữu hạn và của các khoảng, đoạn.
- Giải bài toán tìm tham số $m$ để hai khoảng, đoạn có quan hệ cho trước.
- Giải bài toán đếm thực tế bằng cách chia các phần của biểu đồ Ven và ghi vào bảng.
:::

Khi cô giáo nói "Nếu cả lớp nộp bài đúng hạn thì cuối tuần được nghỉ tiết ôn", cả lớp sẽ tranh luận ngay: một bạn nộp muộn thì sao, cô có thất hứa không? Những câu "nếu ... thì ...", "mọi bạn", "có ít nhất một bạn" ta nói mỗi ngày, nhưng trong toán, chúng phải được hiểu thật chính xác, vì định lí nào cũng được viết bằng những câu như thế. Còn tập hợp là ngôn ngữ để gom các đối tượng lại và so sánh chúng: tập nghiệm của bất phương trình, miền xác định của hàm số, không gian mẫu trong xác suất đều là tập hợp. Chương này nhỏ, nhưng nó là bộ chữ cái cho cả ba năm cấp ba.

Bạn hãy đọc phần kiến thức cần nhớ trước, mỗi mục kèm một câu giải thích vì sao. Sau đó đi qua từng dạng toán: đọc phương pháp, tự làm ví dụ ra nháp rồi mới đối chiếu với lời giải. Cuối cùng là phần luyện tập; với mỗi bài, bạn hãy cố tự làm, khi bí thì mở gợi ý, và chỉ mở lời giải khi đã có đáp số của mình để so.

## Kiến thức cần nhớ

### 1. Mệnh đề và mệnh đề chứa biến

:::definition Mệnh đề
**Mệnh đề** là một câu khẳng định hoặc đúng hoặc sai. Một mệnh đề không thể vừa đúng vừa sai.

Câu hỏi, câu cảm thán, câu mệnh lệnh không phải là mệnh đề.

**Mệnh đề chứa biến** là câu chứa một hay nhiều biến, chưa xét được đúng sai, nhưng trở thành mệnh đề khi ta thay biến bằng một giá trị cụ thể. Kí hiệu $P(x)$, $Q(n)$, ...
:::

Chẳng hạn, với $P(x)$: "$3x-1=8$" thì $P(3)$ là mệnh đề đúng, còn $P(0)$ là mệnh đề sai.

### 2. Mệnh đề phủ định

:::definition Mệnh đề phủ định
Mệnh đề phủ định của $P$, kí hiệu $\overline{P}$, là mệnh đề đúng khi $P$ sai và sai khi $P$ đúng.
:::

Thường ta thêm hoặc bớt chữ "không" (hay "không phải") trước vị ngữ. Với các quan hệ so sánh, hãy nhớ bảng sau; lí do là "không lớn hơn" vẫn còn chứa trường hợp "bằng".

| Mệnh đề | Phủ định |
|---|---|
| $a>b$ | $a\le b$ |
| $a\ge b$ | $a<b$ |
| $a<b$ | $a\ge b$ |
| $a=b$ | $a\neq b$ |
| "$P$ và $Q$" | "$\overline{P}$ hoặc $\overline{Q}$" |
| "$P$ hoặc $Q$" | "$\overline{P}$ và $\overline{Q}$" |

Hai dòng cuối giải thích vì sao phủ định của "$-1<x\le 4$" là "$x\le -1$ hoặc $x>4$": câu "và" sai khi chỉ cần một vế sai.

### 3. Mệnh đề kéo theo và mệnh đề đảo

:::definition Mệnh đề kéo theo, mệnh đề đảo
Mệnh đề "Nếu $P$ thì $Q$" gọi là mệnh đề kéo theo, kí hiệu $P\Rightarrow Q$. Mệnh đề $P\Rightarrow Q$ **chỉ sai khi $P$ đúng và $Q$ sai**.

Mệnh đề $Q\Rightarrow P$ gọi là **mệnh đề đảo** của mệnh đề $P\Rightarrow Q$.
:::

| $P$ | $Q$ | $P\Rightarrow Q$ |
|---|---|---|
| đúng | đúng | đúng |
| đúng | sai | sai |
| sai | đúng | đúng |
| sai | sai | đúng |

Vì sao khi $P$ sai thì $P\Rightarrow Q$ luôn đúng? Hãy coi nó như một lời hứa: "Nếu trời nắng thì mình đi đá bóng" chỉ bị phá khi trời nắng mà không đi. Trời mưa thì lời hứa không nói gì, nên không thể bị phá.

Các định lí toán học thường có dạng $P\Rightarrow Q$, trong đó $P$ là **giả thiết**, $Q$ là **kết luận**. Một mệnh đề đúng có thể có mệnh đề đảo sai, vì vậy mỗi chiều phải được kiểm tra riêng.

### 4. Điều kiện cần, điều kiện đủ, mệnh đề tương đương

Khi $P\Rightarrow Q$ là một mệnh đề đúng, ta nói:

| Cách nói | Ý nghĩa |
|---|---|
| $P$ là **điều kiện đủ** để có $Q$ | có $P$ là chắc chắn có $Q$ |
| $Q$ là **điều kiện cần** để có $P$ | thiếu $Q$ thì không thể có $P$ |

:::definition Mệnh đề tương đương
Nếu cả hai mệnh đề $P\Rightarrow Q$ và $Q\Rightarrow P$ đều đúng thì ta nói $P$ và $Q$ là hai mệnh đề tương đương, kí hiệu $P\Leftrightarrow Q$, đọc là "$P$ tương đương $Q$" hoặc "$P$ khi và chỉ khi $Q$". Khi đó $P$ là **điều kiện cần và đủ** để có $Q$.

Mệnh đề $P\Leftrightarrow Q$ đúng khi $P$ và $Q$ cùng đúng hoặc cùng sai.
:::

### 5. Kí hiệu $\forall$, $\exists$ và phủ định

- $\forall x\in X,\ P(x)$ đọc là "với mọi $x$ thuộc $X$, $P(x)$ đúng". Mệnh đề này đúng khi $P(x)$ đúng với **mọi** $x\in X$; chỉ cần **một** $x$ làm $P(x)$ sai (một **phản ví dụ**) là nó sai.
- $\exists x\in X,\ P(x)$ đọc là "tồn tại $x$ thuộc $X$ để $P(x)$ đúng". Mệnh đề này đúng khi có **ít nhất một** $x\in X$ làm $P(x)$ đúng.

:::theorem Phủ định mệnh đề có kí hiệu $\forall$, $\exists$
$$\overline{\forall x\in X,\ P(x)}\ \text{ là }\ \exists x\in X,\ \overline{P(x)}.$$
$$\overline{\exists x\in X,\ P(x)}\ \text{ là }\ \forall x\in X,\ \overline{P(x)}.$$
:::

Nói gọn: đổi $\forall$ thành $\exists$ (hoặc ngược lại), giữ nguyên tập $X$, rồi phủ định tính chất. Câu "mọi bạn đều mang áo mưa" sai khi **có một bạn** không mang, chứ không phải khi "không bạn nào mang".

### 6. Tập hợp, phần tử, tập rỗng

:::definition Tập hợp
Tập hợp gồm các phần tử phân biệt. Viết $a\in A$ nếu $a$ là phần tử của $A$, viết $a\notin A$ nếu không phải. Có hai cách cho một tập hợp:
- **liệt kê** các phần tử: $A=\{1; 3; 5\}$;
- **chỉ ra tính chất đặc trưng** của các phần tử: $A=\{x\in\mathbb{N}\mid x \text{ lẻ},\ x<6\}$.

Số phần tử của tập hữu hạn $A$ kí hiệu là $n(A)$. **Tập rỗng**, kí hiệu $\varnothing$, là tập không có phần tử nào.
:::

### 7. Tập con, hai tập hợp bằng nhau

:::definition Tập con và tập hợp bằng nhau
Nếu mọi phần tử của $A$ đều là phần tử của $B$ thì $A$ là **tập con** của $B$, kí hiệu $A\subset B$ (đọc là "$A$ chứa trong $B$").

Hai tập hợp **bằng nhau**, $A=B$, khi $A\subset B$ và $B\subset A$.
:::

- $\varnothing\subset A$ và $A\subset A$ với mọi tập $A$.
- Nếu $A\subset B$ và $B\subset C$ thì $A\subset C$.
- Một tập có $k$ phần tử thì có $2^k$ tập con. Vì sao? Để lập một tập con, với mỗi phần tử ta có hai lựa chọn: lấy hoặc không lấy, nên có $2\cdot 2\cdots 2=2^k$ cách.

### 8. Các tập số; khoảng, đoạn, nửa khoảng

$$\mathbb{N}^*\subset\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}.$$

Trong đó $\mathbb{N}=\{0; 1; 2; \dots\}$, $\mathbb{N}^*=\{1; 2; 3; \dots\}$, $\mathbb{Z}$ là tập số nguyên, $\mathbb{Q}$ là tập số hữu tỉ, $\mathbb{R}$ là tập số thực. Số vô tỉ như $\sqrt{2}$, $\pi$ thuộc $\mathbb{R}$ nhưng không thuộc $\mathbb{Q}$.

Với $a<b$, các tập con thường gặp của $\mathbb{R}$:

| Tập hợp | Tên gọi | Kí hiệu |
|---|---|---|
| $\{x\in\mathbb{R}\mid a<x<b\}$ | khoảng | $(a; b)$ |
| $\{x\in\mathbb{R}\mid a\le x\le b\}$ | đoạn | $[a; b]$ |
| $\{x\in\mathbb{R}\mid a\le x<b\}$ | nửa khoảng | $[a; b)$ |
| $\{x\in\mathbb{R}\mid a<x\le b\}$ | nửa khoảng | $(a; b]$ |
| $\{x\in\mathbb{R}\mid x>a\}$ | khoảng | $(a; +\infty)$ |
| $\{x\in\mathbb{R}\mid x\ge a\}$ | nửa khoảng | $[a; +\infty)$ |
| $\{x\in\mathbb{R}\mid x<b\}$ | khoảng | $(-\infty; b)$ |
| $\{x\in\mathbb{R}\mid x\le b\}$ | nửa khoảng | $(-\infty; b]$ |
| $\mathbb{R}$ | | $(-\infty; +\infty)$ |

Ngoặc vuông: lấy đầu mút. Ngoặc tròn: không lấy đầu mút. Phía $+\infty$, $-\infty$ luôn dùng ngoặc tròn vì vô cực không phải là một số.

### 9. Các phép toán trên tập hợp

:::definition Giao, hợp, hiệu, phần bù
- **Giao**: $A\cap B=\{x\mid x\in A \text{ và } x\in B\}$.
- **Hợp**: $A\cup B=\{x\mid x\in A \text{ hoặc } x\in B\}$.
- **Hiệu**: $A\setminus B=\{x\mid x\in A \text{ và } x\notin B\}$.
- **Phần bù**: nếu $A\subset E$ thì $C_E A=E\setminus A$ là phần bù của $A$ trong $E$.
:::

Một vài điều nên nhớ:
- $A\cap B\subset A\subset A\cup B$.
- $A\setminus B$ thường khác $B\setminus A$.
- $C_{\mathbb{R}}[a; b]=(-\infty; a)\cup(b; +\infty)$ và $C_{\mathbb{R}}(a; b)=(-\infty; a]\cup[b; +\infty)$: lấy phần bù thì đầu mút "đổi ngoặc".
- $A\cap B=\varnothing$ khi và chỉ khi $A\subset C_E B$.

### 10. Đếm số phần tử

:::theorem Công thức đếm
Với hai tập hữu hạn $A$, $B$:
$$n(A\cup B)=n(A)+n(B)-n(A\cap B).$$
Với ba tập hữu hạn $A$, $B$, $C$:
$$n(A\cup B\cup C)=n(A)+n(B)+n(C)-n(A\cap B)-n(B\cap C)-n(C\cap A)+n(A\cap B\cap C).$$
:::

Vì sao phải trừ? Khi cộng $n(A)+n(B)$, mỗi phần tử của $A\cap B$ được đếm hai lần, nên ta trừ đi một lần. Với ba tập, cách chắc chắn nhất là chia biểu đồ Ven thành các phần rời nhau và điền số từ phần giữa ra ngoài; công thức trên chỉ là kết quả của việc cộng các phần ấy lại.

## Các dạng toán thường gặp

### Dạng 1. Nhận biết mệnh đề, xét tính đúng sai, lập mệnh đề phủ định

**Phương pháp.**
1. Loại các câu hỏi, câu cảm thán, câu mệnh lệnh; câu còn chứa biến là mệnh đề chứa biến.
2. Với mệnh đề, tính toán hoặc lập luận để biết nó đúng hay sai.
3. Lập $\overline{P}$ bằng cách thêm, bớt chữ "không" hoặc đổi quan hệ theo bảng ở mục 2. $\overline{P}$ luôn có giá trị đúng sai ngược với $P$.

:::example Câu nào là mệnh đề?
Trong các câu sau, câu nào là mệnh đề? Với mỗi mệnh đề, cho biết mệnh đề đó đúng hay sai.

a) "$187$ là số nguyên tố."

b) "$\sqrt{2}+\sqrt{18}$ là số hữu tỉ."

c) "Bạn đã làm xong bài tập chưa?"

d) "$2x+3>11$."

e) "Tổng ba góc trong của một tam giác bằng $180^\circ$."

**Lời giải.**

a) Đây là câu khẳng định nên là mệnh đề. Ta có $187=11\cdot17$, nên $187$ có ước $11$ khác $1$ và khác $187$. Do đó mệnh đề a) sai.

b) Đây là mệnh đề. Ta có $\sqrt{18}=\sqrt{9\cdot2}=3\sqrt{2}$, nên $\sqrt{2}+\sqrt{18}=4\sqrt{2}$. Vì $\sqrt{2}$ là số vô tỉ nên $4\sqrt{2}$ cũng là số vô tỉ. Do đó mệnh đề b) sai.

c) Đây là câu hỏi nên không phải mệnh đề.

d) Câu chứa biến $x$: với $x=5$ ta có $13>11$ (đúng), với $x=0$ ta có $3>11$ (sai). Vậy đây là mệnh đề chứa biến, chưa phải mệnh đề.

e) Đây là mệnh đề đúng (định lí tổng ba góc của tam giác).

Vậy a), b), e) là mệnh đề, trong đó a), b) sai và e) đúng; d) là mệnh đề chứa biến; c) không phải mệnh đề.
:::

:::example Lập mệnh đề phủ định
Lập mệnh đề phủ định của mỗi mệnh đề sau và cho biết mệnh đề phủ định đó đúng hay sai.

a) $P$: "$\dfrac{5}{7}>0{,}7$".

b) $Q$: "Phương trình $x^2-4x+7=0$ có nghiệm".

c) $R$: "$\sqrt{50}<7$".

**Lời giải.**

a) Phủ định của "$>$" là "$\le$", nên $\overline{P}$: "$\dfrac{5}{7}\le 0{,}7$". Ta có $0{,}7=\dfrac{7}{10}$ và $\dfrac{5}{7}=\dfrac{50}{70}>\dfrac{49}{70}=\dfrac{7}{10}$. Do đó $P$ đúng, suy ra $\overline{P}$ sai.

b) $\overline{Q}$: "Phương trình $x^2-4x+7=0$ không có nghiệm". Phương trình có $\Delta'=(-2)^2-1\cdot7=-3<0$ nên vô nghiệm. Do đó $Q$ sai, suy ra $\overline{Q}$ đúng.

c) Phủ định của "$<$" là "$\ge$", nên $\overline{R}$: "$\sqrt{50}\ge 7$". Vì $50>49$ nên $\sqrt{50}>\sqrt{49}=7$. Do đó $R$ sai, suy ra $\overline{R}$ đúng.

Vậy $\overline{P}$ sai, $\overline{Q}$ đúng, $\overline{R}$ đúng.
:::

:::warning Phủ định của dấu "<" không phải là dấu ">"
Phủ định của "$\sqrt{50}<7$" là "$\sqrt{50}\ge 7$", không phải "$\sqrt{50}>7$". Nếu viết dấu "$>$", bạn đã bỏ sót trường hợp bằng nhau. Một cách kiểm tra nhanh: mệnh đề và phủ định của nó phải "chia hết" mọi khả năng, không chừa trường hợp nào.
:::

### Dạng 2. Mệnh đề kéo theo, mệnh đề đảo; điều kiện cần, điều kiện đủ

**Phương pháp.**
1. Xác định $P$ (giả thiết) và $Q$ (kết luận) của mệnh đề "Nếu $P$ thì $Q$".
2. $P\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai. Để chứng minh $P\Rightarrow Q$ đúng, giả sử $P$ đúng rồi suy ra $Q$; để bác bỏ, tìm một trường hợp $P$ đúng mà $Q$ sai.
3. Xét riêng chiều $Q\Rightarrow P$ (mệnh đề đảo).
4. Kết luận: chỉ $P\Rightarrow Q$ đúng thì $P$ là điều kiện đủ, $Q$ là điều kiện cần; cả hai chiều đúng thì là điều kiện cần và đủ.

:::example Xét tính đúng sai của mệnh đề kéo theo
Xét tính đúng sai của mỗi mệnh đề sau và của mệnh đề đảo của nó.

a) "Nếu $2^5>30$ thì $30$ là số nguyên tố."

b) "Nếu $\sqrt{9}=-3$ thì $9$ là số chính phương."

**Lời giải.**

a) Đặt $P$: "$2^5>30$" và $Q$: "$30$ là số nguyên tố". Ta có $2^5=32>30$ nên $P$ đúng; $30=2\cdot15$ nên $Q$ sai. Mệnh đề $P\Rightarrow Q$ có $P$ đúng, $Q$ sai nên là mệnh đề sai.

Mệnh đề đảo $Q\Rightarrow P$: "Nếu $30$ là số nguyên tố thì $2^5>30$". Vì $Q$ sai nên mệnh đề đảo đúng.

b) Đặt $P$: "$\sqrt{9}=-3$" và $Q$: "$9$ là số chính phương". Vì $\sqrt{9}=3$ nên $P$ sai; vì $9=3^2$ nên $Q$ đúng. Mệnh đề $P\Rightarrow Q$ có $P$ sai nên là mệnh đề đúng.

Mệnh đề đảo $Q\Rightarrow P$: "Nếu $9$ là số chính phương thì $\sqrt{9}=-3$". Mệnh đề này có $Q$ đúng, $P$ sai nên là mệnh đề sai.

Vậy ở a) mệnh đề đã cho sai, mệnh đề đảo đúng; ở b) mệnh đề đã cho đúng, mệnh đề đảo sai.
:::

:::example Điều kiện cần, điều kiện đủ với tính chia hết
Cho số nguyên $n$. Xét các mệnh đề:

$P$: "$n$ chia hết cho $12$"; $Q$: "$n$ chia hết cho $2$ và chia hết cho $6$"; $R$: "$n$ chia hết cho $3$ và chia hết cho $4$".

a) Phát biểu mệnh đề $P\Rightarrow Q$ và mệnh đề đảo của nó. Xét tính đúng sai của hai mệnh đề đó.

b) Chứng minh $P\Leftrightarrow R$ là mệnh đề đúng. Phát biểu kết quả bằng cụm từ "điều kiện cần và đủ".

**Lời giải.**

a) Mệnh đề $P\Rightarrow Q$: "Nếu $n$ chia hết cho $12$ thì $n$ chia hết cho $2$ và chia hết cho $6$". Nếu $n=12k$ ($k\in\mathbb{Z}$) thì $n=2\cdot 6k$ và $n=6\cdot 2k$, nên $n$ chia hết cho $2$ và cho $6$. Vậy $P\Rightarrow Q$ đúng.

Mệnh đề đảo $Q\Rightarrow P$: "Nếu $n$ chia hết cho $2$ và chia hết cho $6$ thì $n$ chia hết cho $12$". Lấy $n=6$: $6$ chia hết cho $2$ và cho $6$ nhưng không chia hết cho $12$. Vậy mệnh đề đảo sai.

b) Chiều $P\Rightarrow R$: nếu $n=12k$ thì $n=3\cdot4k=4\cdot3k$, nên $n$ chia hết cho $3$ và cho $4$.

Chiều $R\Rightarrow P$: nếu $n$ chia hết cho $4$ thì $n=4k$ với $k\in\mathbb{Z}$. Vì $n=4k$ chia hết cho $3$ mà $4$ và $3$ không có ước chung nào lớn hơn $1$, nên $k$ chia hết cho $3$, tức là $k=3t$ ($t\in\mathbb{Z}$). Suy ra $n=12t$ chia hết cho $12$.

Cả hai chiều đều đúng nên $P\Leftrightarrow R$ đúng.

Vậy "$n$ chia hết cho $12$" là điều kiện đủ (nhưng không cần) để "$n$ chia hết cho $2$ và $6$"; và "$n$ chia hết cho $3$ và chia hết cho $4$" là điều kiện cần và đủ để "$n$ chia hết cho $12$".
:::

:::warning Đúng một chiều chưa phải tương đương
Từ "$n$ chia hết cho $2$ và cho $6$" không suy ra được "$n$ chia hết cho $12$", dù $2\cdot6=12$. Lí do: $2$ và $6$ có ước chung là $2$. Mỗi khi gặp câu hỏi "điều kiện cần hay đủ", bạn hãy viết riêng hai chiều ra nháp và tìm phản ví dụ cho từng chiều.
:::

### Dạng 3. Mệnh đề chứa biến, mệnh đề có kí hiệu $\forall$, $\exists$

**Phương pháp.**
1. Với mệnh đề chứa biến $P(x)$, thay giá trị cụ thể của $x$ để được mệnh đề rồi xét đúng sai.
2. Mệnh đề "$\forall x\in X,\ P(x)$": muốn chứng minh đúng cần một lập luận chung cho mọi $x$; muốn bác bỏ chỉ cần một phản ví dụ.
3. Mệnh đề "$\exists x\in X,\ P(x)$": muốn chứng minh đúng chỉ cần chỉ ra một $x$; muốn bác bỏ phải chứng tỏ không $x$ nào thoả mãn.
4. Phủ định: đổi $\forall$ thành $\exists$ (và ngược lại), giữ nguyên tập $X$, phủ định $P(x)$.

:::example Mệnh đề chứa biến và hai kí hiệu
Cho mệnh đề chứa biến $P(x)$: "$x^2\ge 2x$" với $x\in\mathbb{R}$.

a) Mệnh đề $P(1)$, $P(3)$ đúng hay sai?

b) Xét tính đúng sai của hai mệnh đề $A$: "$\forall x\in\mathbb{R},\ x^2\ge 2x$" và $B$: "$\exists x\in\mathbb{R},\ x^2\ge 2x$". Lập mệnh đề phủ định của $A$ và của $B$.

**Lời giải.**

a) $P(1)$: "$1^2\ge 2\cdot1$", tức là "$1\ge 2$", là mệnh đề sai. $P(3)$: "$3^2\ge 2\cdot3$", tức là "$9\ge 6$", là mệnh đề đúng.

b) Theo câu a), $x=1$ làm $P(x)$ sai, đây là một phản ví dụ nên $A$ sai. Cũng theo câu a), $x=3$ làm $P(x)$ đúng nên $B$ đúng.

Mệnh đề phủ định của $A$ là $\overline{A}$: "$\exists x\in\mathbb{R},\ x^2<2x$". Vì $A$ sai nên $\overline{A}$ đúng (chẳng hạn $x=1$).

Mệnh đề phủ định của $B$ là $\overline{B}$: "$\forall x\in\mathbb{R},\ x^2<2x$". Vì $B$ đúng nên $\overline{B}$ sai (phản ví dụ $x=3$).

Vậy $P(1)$ sai, $P(3)$ đúng; $A$ sai, $B$ đúng; $\overline{A}$ đúng, $\overline{B}$ sai.
:::

:::example Xét tính đúng sai và phủ định
Xét tính đúng sai và lập mệnh đề phủ định của mỗi mệnh đề sau:

a) $A$: "$\forall n\in\mathbb{N},\ n^2+n$ là số chẵn".

b) $B$: "$\exists x\in\mathbb{Q},\ x^2=5$".

c) $C$: "$\exists x\in\mathbb{Z},\ 2x^2-3x-2=0$".

**Lời giải.**

a) Ta có $n^2+n=n(n+1)$ là tích của hai số tự nhiên liên tiếp. Trong hai số tự nhiên liên tiếp luôn có một số chẵn, nên $n(n+1)$ chẵn với mọi $n\in\mathbb{N}$. Do đó $A$ đúng.

Mệnh đề phủ định: $\overline{A}$: "$\exists n\in\mathbb{N},\ n^2+n$ là số lẻ" (mệnh đề sai).

b) Ta có $x^2=5\Leftrightarrow x=\sqrt{5}$ hoặc $x=-\sqrt{5}$, và cả hai số này đều là số vô tỉ. Vậy không có số hữu tỉ nào thoả mãn, nên $B$ sai.

Mệnh đề phủ định: $\overline{B}$: "$\forall x\in\mathbb{Q},\ x^2\neq 5$" (mệnh đề đúng).

c) Giải phương trình $2x^2-3x-2=0$, ta có $\Delta=(-3)^2-4\cdot2\cdot(-2)=25$, nên
$$x=\frac{3+5}{4}=2 \quad\text{hoặc}\quad x=\frac{3-5}{4}=-\frac{1}{2}.$$
Vì $2\in\mathbb{Z}$ nên $C$ đúng.

Mệnh đề phủ định: $\overline{C}$: "$\forall x\in\mathbb{Z},\ 2x^2-3x-2\neq 0$" (mệnh đề sai).

Vậy $A$ đúng, $B$ sai, $C$ đúng.
:::

:::warning Đổi kí hiệu nhưng quên đổi tính chất (hoặc ngược lại)
Phủ định của "$\forall n\in\mathbb{N},\ n^2+n$ là số chẵn" **không** phải là "$\forall n\in\mathbb{N},\ n^2+n$ là số lẻ" (chỉ đổi tính chất), cũng không phải "$\exists n\in\mathbb{N},\ n^2+n$ là số chẵn" (chỉ đổi kí hiệu). Phải đổi **cả hai**: "$\exists n\in\mathbb{N},\ n^2+n$ là số lẻ". Tập $\mathbb{N}$ thì giữ nguyên.
:::

### Dạng 4. Xác định tập hợp; tập con, hai tập hợp bằng nhau

**Phương pháp.**
1. Để liệt kê tập $\{x\in X\mid P(x)\}$: giải điều kiện $P(x)$ trước, rồi chỉ giữ các giá trị thuộc $X$.
2. Để kiểm tra $A\subset B$: xét từng phần tử của $A$ xem có thuộc $B$ không.
3. Để tìm các tập $X$ thoả mãn $A\subset X\subset B$: $X$ phải chứa mọi phần tử của $A$, và được lấy thêm tuỳ ý các phần tử của $B\setminus A$.

:::example Liệt kê các phần tử
Liệt kê các phần tử của mỗi tập hợp sau:

a) $A=\{x\in\mathbb{Z}\mid -2\le x<3\}$.

b) $B=\{x\in\mathbb{R}\mid (x^2-9)(2x-1)=0\}$.

c) $C=\{x\in\mathbb{N}\mid x \text{ là ước của } 18 \text{ và } x>2\}$.

d) $D=\{x\in\mathbb{Q}\mid x^2-2=0\}$.

**Lời giải.**

a) Các số nguyên $x$ thoả mãn $-2\le x<3$ là $-2$, $-1$, $0$, $1$, $2$ (không lấy $3$). Vậy $A=\{-2; -1; 0; 1; 2\}$.

b) Ta có $(x^2-9)(2x-1)=0$ khi $x^2-9=0$ hoặc $2x-1=0$, tức là $x=3$, $x=-3$ hoặc $x=\dfrac{1}{2}$. Vậy $B=\left\{-3; \dfrac{1}{2}; 3\right\}$.

c) Các ước tự nhiên của $18$ là $1$, $2$, $3$, $6$, $9$, $18$. Giữ lại các ước lớn hơn $2$, ta được $C=\{3; 6; 9; 18\}$.

d) Ta có $x^2-2=0$ khi $x=\sqrt{2}$ hoặc $x=-\sqrt{2}$. Cả hai số đều là số vô tỉ, không thuộc $\mathbb{Q}$. Vậy $D=\varnothing$.

Vậy $A=\{-2; -1; 0; 1; 2\}$, $B=\left\{-3; \dfrac{1}{2}; 3\right\}$, $C=\{3; 6; 9; 18\}$, $D=\varnothing$.
:::

:::example Các tập nằm giữa hai tập
Cho $A$ là tập các ước tự nhiên của $6$ và $B$ là tập các ước tự nhiên của $12$.

a) Chứng tỏ $A\subset B$.

b) Tìm tất cả các tập hợp $X$ sao cho $A\subset X\subset B$.

c) Tập $A$ có bao nhiêu tập con?

**Lời giải.**

Liệt kê các phần tử, ta có $A=\{1; 2; 3; 6\}$ và $B=\{1; 2; 3; 4; 6; 12\}$.

a) Bốn phần tử $1$, $2$, $3$, $6$ của $A$ đều thuộc $B$, nên $A\subset B$.

b) Vì $A\subset X$ nên $X$ phải chứa $1$, $2$, $3$, $6$. Vì $X\subset B$ nên các phần tử còn lại của $X$ chỉ có thể lấy trong $B\setminus A=\{4; 12\}$. Tập $\{4; 12\}$ có $4$ tập con là $\varnothing$, $\{4\}$, $\{12\}$, $\{4; 12\}$, nên có $4$ tập $X$:
$$\{1; 2; 3; 6\},\quad \{1; 2; 3; 4; 6\},\quad \{1; 2; 3; 6; 12\},\quad \{1; 2; 3; 4; 6; 12\}.$$

c) Tập $A$ có $4$ phần tử, mỗi phần tử có hai lựa chọn (lấy hoặc không lấy) khi lập tập con, nên $A$ có $2^4=16$ tập con.

Vậy $A\subset B$, có $4$ tập $X$ thoả mãn và $A$ có $16$ tập con.
:::

### Dạng 5. Giao, hợp, hiệu, phần bù của các tập hữu hạn

**Phương pháp.**
1. Liệt kê các phần tử của từng tập.
2. Đọc từng phép toán theo đúng nghĩa: giao là "và", hợp là "hoặc", hiệu $A\setminus B$ là "thuộc $A$ mà không thuộc $B$", phần bù $C_E A$ là "thuộc $E$ mà không thuộc $A$".
3. Kiểm tra lại bằng $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.

:::example Số lẻ và bội của 3
Cho $E=\{x\in\mathbb{N}^*\mid x\le 15\}$, $A=\{x\in E\mid x \text{ lẻ}\}$ và $B=\{x\in E\mid x \text{ chia hết cho } 3\}$. Tìm $A\cap B$, $A\cup B$, $A\setminus B$, $B\setminus A$, $C_E A$ và $C_E(A\cup B)$.

**Lời giải.**

Liệt kê các phần tử, ta có $E=\{1; 2; \dots; 15\}$,
$$A=\{1; 3; 5; 7; 9; 11; 13; 15\},\qquad B=\{3; 6; 9; 12; 15\}.$$

Các phần tử thuộc cả $A$ và $B$ là các số lẻ chia hết cho $3$: $A\cap B=\{3; 9; 15\}$.

Gộp các phần tử của $A$ và $B$ (mỗi phần tử viết một lần): $A\cup B=\{1; 3; 5; 6; 7; 9; 11; 12; 13; 15\}$.

Bỏ khỏi $A$ các phần tử thuộc $B$: $A\setminus B=\{1; 5; 7; 11; 13\}$. Bỏ khỏi $B$ các phần tử thuộc $A$: $B\setminus A=\{6; 12\}$.

Phần bù của $A$ trong $E$ là các số chẵn của $E$: $C_E A=\{2; 4; 6; 8; 10; 12; 14\}$. Bỏ khỏi $E$ các phần tử của $A\cup B$: $C_E(A\cup B)=\{2; 4; 8; 10; 14\}$.

Kiểm tra: $n(A)+n(B)-n(A\cap B)=8+5-3=10=n(A\cup B)$.

Vậy $A\cap B=\{3; 9; 15\}$, $A\cup B=\{1; 3; 5; 6; 7; 9; 11; 12; 13; 15\}$, $A\setminus B=\{1; 5; 7; 11; 13\}$, $B\setminus A=\{6; 12\}$, $C_E A=\{2; 4; 6; 8; 10; 12; 14\}$, $C_E(A\cup B)=\{2; 4; 8; 10; 14\}$.
:::

:::example Tìm lại hai tập hợp
Cho hai tập hợp $A$, $B$ thoả mãn $A\cup B=\{1; 2; 3; 4; 5; 6; 7; 8\}$, $A\cap B=\{2; 5\}$ và $A\setminus B=\{1; 7\}$. Tìm $A$, $B$ và $B\setminus A$.

**Lời giải.**

Mỗi phần tử của $A$ hoặc thuộc $A\cap B$, hoặc thuộc $A\setminus B$. Do đó
$$A=(A\cap B)\cup(A\setminus B)=\{1; 2; 5; 7\}.$$

Mỗi phần tử của $A\cup B$ mà không thuộc $A\setminus B$ thì thuộc $B$ (vì nó thuộc $A$ hoặc $B$, nếu thuộc $A$ thì phải thuộc cả $B$). Ngược lại, phần tử của $A\setminus B$ không thuộc $B$. Do đó
$$B=(A\cup B)\setminus(A\setminus B)=\{2; 3; 4; 5; 6; 8\}.$$

Suy ra $B\setminus A=\{3; 4; 6; 8\}$.

Kiểm tra: $A\cup B=\{1; 2; \dots; 8\}$, $A\cap B=\{2; 5\}$, $A\setminus B=\{1; 7\}$, đúng như giả thiết.

Vậy $A=\{1; 2; 5; 7\}$, $B=\{2; 3; 4; 5; 6; 8\}$ và $B\setminus A=\{3; 4; 6; 8\}$.
:::

### Dạng 6. Khoảng, đoạn, nửa khoảng và các phép toán

**Phương pháp.**
1. Nếu tập được cho bằng bất phương trình, giải bất phương trình trước rồi viết kí hiệu.
2. Vẽ các tập lên cùng một trục số (trên giấy nháp), đánh dấu đầu mút: lấy thì chấm đặc, không lấy thì chấm rỗng.
3. Đọc kết quả: giao là phần chung, hợp là phần phủ bởi ít nhất một tập, hiệu là phần của tập đầu mà tập sau không phủ.
4. Dừng lại ở **từng đầu mút** và hỏi: điểm này thuộc tập kết quả không?

:::example Viết dưới dạng khoảng, đoạn, nửa khoảng
Viết mỗi tập hợp sau dưới dạng khoảng, đoạn, nửa khoảng hoặc hợp của chúng:

a) $A=\{x\in\mathbb{R}\mid 3-x\ge 1\}$.

b) $B=\{x\in\mathbb{R}\mid -3\le 2x+1<5\}$.

c) $C=\{x\in\mathbb{R}\mid x<-1 \text{ hoặc } x\ge 4\}$.

**Lời giải.**

a) Ta có $3-x\ge 1\Leftrightarrow -x\ge -2\Leftrightarrow x\le 2$. Vậy $A=(-\infty; 2]$.

b) Trừ $1$ ở cả ba vế rồi chia cho $2>0$:
$$-3\le 2x+1<5\Leftrightarrow -4\le 2x<4\Leftrightarrow -2\le x<2.$$
Vậy $B=[-2; 2)$.

c) Các số $x<-1$ tạo thành $(-\infty; -1)$, các số $x\ge 4$ tạo thành $[4; +\infty)$. Vậy $C=(-\infty; -1)\cup[4; +\infty)$.

Vậy $A=(-\infty; 2]$, $B=[-2; 2)$, $C=(-\infty; -1)\cup[4; +\infty)$.
:::

:::example Phép toán trên ba tập
Cho $A=(-\infty; 1]$, $B=[-2; 5)$ và $C=(3; +\infty)$. Tìm $A\cap B$, $A\cup B$, $B\setminus A$, $C_{\mathbb{R}}B$ và $(A\cup C)\cap B$.

**Lời giải.**

Ta có $A=\{x\mid x\le 1\}$, $B=\{x\mid -2\le x<5\}$, $C=\{x\mid x>3\}$.

$A\cap B$: cần $x\le 1$ và $-2\le x<5$, tức là $-2\le x\le 1$. Vậy $A\cap B=[-2; 1]$.

$A\cup B$: $A$ phủ mọi số đến $1$, $B$ phủ tiếp từ $-2$ đến trước $5$; hai tập chồng lên nhau nên không có chỗ hở. Điểm $5$ không thuộc $A$ cũng không thuộc $B$. Vậy $A\cup B=(-\infty; 5)$.

$B\setminus A$: bỏ khỏi $B$ các số $x\le 1$, còn lại $1<x<5$. Điểm $1$ thuộc $A$ nên bị bỏ. Vậy $B\setminus A=(1; 5)$.

$C_{\mathbb{R}}B$: các số $x<-2$ hoặc $x\ge 5$. Vậy $C_{\mathbb{R}}B=(-\infty; -2)\cup[5; +\infty)$.

$(A\cup C)\cap B$: ta có $A\cup C=(-\infty; 1]\cup(3; +\infty)$. Giao với $B=[-2; 5)$, phần thứ nhất cho $[-2; 1]$, phần thứ hai cho $(3; 5)$. Vậy $(A\cup C)\cap B=[-2; 1]\cup(3; 5)$.

Vậy $A\cap B=[-2; 1]$, $A\cup B=(-\infty; 5)$, $B\setminus A=(1; 5)$, $C_{\mathbb{R}}B=(-\infty; -2)\cup[5; +\infty)$, $(A\cup C)\cap B=[-2; 1]\cup(3; 5)$.
:::

:::warning Phần bù phải "đổi ngoặc"
$B=[-2; 5)$ lấy $-2$ nhưng không lấy $5$, nên phần bù của nó **không** lấy $-2$ nhưng **lấy** $5$: $C_{\mathbb{R}}B=(-\infty; -2)\cup[5; +\infty)$. Nhiều bạn chép nguyên kiểu ngoặc của $B$ sang phần bù và mất điểm ở đúng chỗ này.
:::

### Dạng 7. Bài toán tham số với khoảng, đoạn

**Phương pháp.**
1. Viết các tập theo $m$; nếu cần, đặt điều kiện để tập đó có nghĩa.
2. Dịch yêu cầu thành bất phương trình theo $m$, so sánh các đầu mút:
   - $[a; b]\subset(c; d)\Leftrightarrow c<a$ và $b<d$;
   - $[a; b]\cap(c; d)=\varnothing\Leftrightarrow b\le c$ hoặc $a\ge d$.
3. Xét riêng trường hợp hai đầu mút bằng nhau: thay giá trị biên vào để xem có thoả mãn không.
4. Với yêu cầu "khác rỗng", có thể tìm $m$ để giao bằng rỗng rồi lấy phần còn lại.

:::example Đoạn nằm trong khoảng
Cho $A=[m; m+2]$ và $B=(1; 6)$. Tìm tất cả các giá trị của tham số $m$ để:

a) $A\subset B$;

b) $A\cap B=\varnothing$.

**Lời giải.**

Vì $m<m+2$ với mọi $m$ nên $A$ luôn là một đoạn.

a) $A\subset B$ khi cả hai đầu mút của $A$ nằm trong khoảng $(1; 6)$ (đầu mút của $B$ không được lấy):
$$\begin{cases} m>1\\ m+2<6 \end{cases}\Leftrightarrow\begin{cases} m>1\\ m<4 \end{cases}\Leftrightarrow 1<m<4.$$

b) $A\cap B=\varnothing$ khi $A$ nằm hẳn bên trái hoặc hẳn bên phải của $B$.

Trường hợp $A$ nằm bên trái: $m+2\le 1$, tức là $m\le -1$. Khi $m=-1$ thì $A=[-1; 1]$, điểm $1$ không thuộc $B$ nên giao vẫn rỗng; vì vậy dấu "$=$" được lấy.

Trường hợp $A$ nằm bên phải: $m\ge 6$. Khi $m=6$ thì $A=[6; 8]$, điểm $6$ không thuộc $B$ nên giao vẫn rỗng.

Vậy a) $1<m<4$; b) $m\le -1$ hoặc $m\ge 6$.
:::

:::example Khi nào hợp bằng $\mathbb{R}$?
Cho $A=(-\infty; m)$ và $B=[2m-3; +\infty)$. Tìm tất cả các giá trị của $m$ để:

a) $A\cup B=\mathbb{R}$;

b) $A\cap B\neq\varnothing$.

**Lời giải.**

a) $A$ gồm các số nhỏ hơn $m$, $B$ gồm các số từ $2m-3$ trở lên. Hợp của chúng phủ hết trục số khi $B$ bắt đầu không muộn hơn chỗ $A$ kết thúc, tức là $2m-3\le m$, hay $m\le 3$.

Kiểm tra trường hợp biên $m=3$: $A=(-\infty; 3)$, $B=[3; +\infty)$, nên $A\cup B=\mathbb{R}$ (điểm $3$ thuộc $B$). Khi $m>3$ thì $2m-3>m$, các số $x$ với $m\le x<2m-3$ không thuộc tập nào, nên $A\cup B\neq\mathbb{R}$.

b) $A\cap B\neq\varnothing$ khi có số $x$ thoả mãn $2m-3\le x<m$. Điều này xảy ra khi và chỉ khi $2m-3<m$, tức là $m<3$. Khi $m=3$ thì $A\cap B=(-\infty; 3)\cap[3; +\infty)=\varnothing$.

Vậy a) $m\le 3$; b) $m<3$.
:::

:::warning Giá trị biên quyết định đáp số
Hai câu a) và b) ở trên chỉ khác nhau đúng một giá trị $m=3$. Bất phương trình nào có dấu "$\le$" hay "$<$" phụ thuộc vào việc đầu mút có được lấy hay không. Thay thẳng giá trị biên vào tập hợp rồi kiểm tra là cách chắc chắn nhất.
:::

### Dạng 8. Bài toán đếm thực tế bằng biểu đồ Ven

**Phương pháp.**
1. Gọi tên các tập (ví dụ $A$: các bạn biết tiếng Anh) và ghi các số đã cho theo kí hiệu $n(\cdot)$.
2. Chia các đối tượng thành những nhóm rời nhau, ứng với từng phần của biểu đồ Ven ("chỉ thuộc $A$", "thuộc cả $A$ và $B$", ..., "không thuộc tập nào").
3. Điền số vào từng nhóm, đi từ nhóm ở giữa (thuộc nhiều tập nhất) ra ngoài; lập bảng các nhóm.
4. Kiểm tra: tổng các nhóm phải bằng tổng số đối tượng.

:::example Đoàn khách biết ngoại ngữ
Một đoàn du lịch có $40$ người. Trong đoàn có $26$ người biết tiếng Anh, $15$ người biết tiếng Trung và $6$ người không biết tiếng nào trong hai thứ tiếng đó. Hỏi có bao nhiêu người biết cả hai thứ tiếng? Bao nhiêu người chỉ biết tiếng Anh?

**Lời giải.**

Gọi $A$ là tập những người biết tiếng Anh, $T$ là tập những người biết tiếng Trung. Ta có $n(A)=26$, $n(T)=15$.

Số người biết ít nhất một trong hai thứ tiếng là
$$n(A\cup T)=40-6=34.$$

Theo công thức đếm, $n(A\cup T)=n(A)+n(T)-n(A\cap T)$, nên
$$n(A\cap T)=26+15-34=7.$$

Từ đó ta điền được các nhóm rời nhau:

| Nhóm | Số người |
|---|---|
| Chỉ biết tiếng Anh | $26-7=19$ |
| Biết cả hai thứ tiếng | $7$ |
| Chỉ biết tiếng Trung | $15-7=8$ |
| Không biết tiếng nào | $6$ |
| **Tổng** | $40$ |

Kiểm tra: $19+7+8+6=40$, đúng bằng số người của đoàn.

Vậy có $7$ người biết cả hai thứ tiếng và $19$ người chỉ biết tiếng Anh.
:::

:::example Ba môn thể thao
Một lớp có $50$ học sinh. Kết quả khảo sát cho thấy: $24$ bạn chơi bóng đá, $19$ bạn chơi cầu lông, $15$ bạn đi bơi; $8$ bạn chơi cả bóng đá và cầu lông, $7$ bạn chơi cả bóng đá và bơi, $5$ bạn chơi cả cầu lông và bơi; $3$ bạn chơi cả ba môn.

a) Có bao nhiêu bạn không chơi môn nào trong ba môn trên?

b) Có bao nhiêu bạn chơi đúng một môn?

**Lời giải.**

Gọi $F$, $C$, $S$ lần lượt là tập các bạn chơi bóng đá, cầu lông, bơi. Ta có $n(F)=24$, $n(C)=19$, $n(S)=15$, $n(F\cap C)=8$, $n(F\cap S)=7$, $n(C\cap S)=5$, $n(F\cap C\cap S)=3$.

Ta điền các nhóm rời nhau, đi từ giữa ra ngoài.

Nhóm chơi cả ba môn có $3$ bạn.

Nhóm chơi đúng hai môn: bóng đá và cầu lông (không bơi) có $8-3=5$ bạn; bóng đá và bơi (không cầu lông) có $7-3=4$ bạn; cầu lông và bơi (không bóng đá) có $5-3=2$ bạn.

Nhóm chơi đúng một môn: chỉ bóng đá có $24-5-4-3=12$ bạn; chỉ cầu lông có $19-5-2-3=9$ bạn; chỉ bơi có $15-4-2-3=6$ bạn.

| Nhóm | Số bạn |
|---|---|
| Chỉ bóng đá | $12$ |
| Chỉ cầu lông | $9$ |
| Chỉ bơi | $6$ |
| Bóng đá và cầu lông (không bơi) | $5$ |
| Bóng đá và bơi (không cầu lông) | $4$ |
| Cầu lông và bơi (không bóng đá) | $2$ |
| Cả ba môn | $3$ |
| **Chơi ít nhất một môn** | $41$ |

a) Số bạn chơi ít nhất một môn là $12+9+6+5+4+2+3=41$. Do đó số bạn không chơi môn nào là $50-41=9$.

Kiểm tra bằng công thức đếm cho ba tập:
$$n(F\cup C\cup S)=24+19+15-8-7-5+3=41.$$

b) Số bạn chơi đúng một môn là $12+9+6=27$.

Vậy có $9$ bạn không chơi môn nào và $27$ bạn chơi đúng một môn.
:::

:::warning "Chơi cả bóng đá và cầu lông" chưa phải là "chỉ chơi hai môn đó"
Con số $8$ bạn chơi cả bóng đá và cầu lông đã bao gồm $3$ bạn chơi cả ba môn. Nếu điền thẳng $8$ vào nhóm "bóng đá và cầu lông, không bơi", bạn sẽ đếm $3$ bạn ấy nhiều lần. Luôn điền nhóm ở giữa trước rồi mới trừ dần ra ngoài.
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Xét tính đúng sai của mỗi mệnh đề sau và lập mệnh đề phủ định của nó:

a) $P$: "$143$ là hợp số".

b) $Q$: "$\sqrt{16}+\sqrt{9}=\sqrt{25}$".

c) $R$: "$\dfrac{3}{8}<0{,}4$".

::hint
**Kiến thức:** $\overline{P}$ có giá trị đúng sai ngược với $P$; phủ định của "$=$" là "$\neq$", của "$<$" là "$\ge$".

**Gợi ý các bước:**
1. Thử chia $143$ cho các số nguyên tố nhỏ.
2. Tính riêng từng căn bậc hai ở câu b).
3. Đổi $\dfrac{3}{8}$ ra số thập phân để so sánh.

::solution
a) Ta có $143=11\cdot13$, nên $143$ có ước $11$ khác $1$ và khác $143$. Do đó $143$ là hợp số và $P$ đúng.

Mệnh đề phủ định $\overline{P}$: "$143$ không phải là hợp số" (mệnh đề sai).

b) Ta có $\sqrt{16}+\sqrt{9}=4+3=7$ còn $\sqrt{25}=5$. Vì $7\neq5$ nên $Q$ sai.

Mệnh đề phủ định $\overline{Q}$: "$\sqrt{16}+\sqrt{9}\neq\sqrt{25}$" (mệnh đề đúng).

c) Ta có $\dfrac{3}{8}=0{,}375$ và $0{,}375<0{,}4$, nên $R$ đúng.

Mệnh đề phủ định $\overline{R}$: "$\dfrac{3}{8}\ge 0{,}4$" (mệnh đề sai).

Vậy $P$ đúng, $Q$ sai, $R$ đúng.

**Đáp số.** a) $P$ đúng, $\overline{P}$ sai; b) $Q$ sai, $\overline{Q}$ đúng; c) $R$ đúng, $\overline{R}$ sai.
:::

:::exercise
a) Liệt kê các phần tử của tập $A=\{x\in\mathbb{N}\mid x<20 \text{ và } x \text{ chia hết cho } 4\}$.

b) Liệt kê các phần tử của tập $B=\{x\in\mathbb{R}\mid x^3-4x=0\}$.

c) Viết tập $C=\{1; 3; 5; 7; 9\}$ bằng cách chỉ ra tính chất đặc trưng của các phần tử.

::hint
**Kiến thức:** hai cách cho tập hợp: liệt kê và chỉ ra tính chất đặc trưng.

**Gợi ý các bước:**
1. Ở câu a), nhớ rằng $0\in\mathbb{N}$ và $0$ chia hết cho $4$.
2. Ở câu b), đặt nhân tử chung $x$ rồi dùng hằng đẳng thức.
3. Ở câu c), tìm điểm chung của các số $1$, $3$, $5$, $7$, $9$.

::solution
a) Các số tự nhiên nhỏ hơn $20$ và chia hết cho $4$ là $0$, $4$, $8$, $12$, $16$. Vậy $A=\{0; 4; 8; 12; 16\}$.

b) Ta có
$$x^3-4x=x(x^2-4)=x(x-2)(x+2).$$
Do đó $x^3-4x=0$ khi $x=0$, $x=2$ hoặc $x=-2$. Vậy $B=\{-2; 0; 2\}$.

c) Các phần tử của $C$ là các số tự nhiên lẻ nhỏ hơn $10$. Vậy $C=\{x\in\mathbb{N}\mid x \text{ lẻ và } x<10\}$.

Vậy $A=\{0; 4; 8; 12; 16\}$, $B=\{-2; 0; 2\}$ và $C=\{x\in\mathbb{N}\mid x \text{ lẻ và } x<10\}$.

**Đáp số.** a) $A=\{0; 4; 8; 12; 16\}$; b) $B=\{-2; 0; 2\}$; c) chẳng hạn $C=\{x\in\mathbb{N}\mid x \text{ lẻ và } x<10\}$ (có thể viết cách khác tương đương).
:::

:::exercise
Cho $A=\{x\in\mathbb{N}\mid x\le 6\}$ và $B=\{x\in\mathbb{Z}\mid x^2\le 9\}$. Tìm $A\cap B$, $A\cup B$, $A\setminus B$ và $B\setminus A$.

::hint
**Kiến thức:** định nghĩa giao, hợp, hiệu của hai tập hợp.

**Gợi ý các bước:**
1. Liệt kê $A$ (nhớ có số $0$).
2. Với $B$, tìm các số nguyên có bình phương không vượt quá $9$.
3. Đọc từng phép toán.

::solution
Liệt kê các phần tử, ta có $A=\{0; 1; 2; 3; 4; 5; 6\}$.

Số nguyên $x$ thoả mãn $x^2\le 9$ khi và chỉ khi $-3\le x\le 3$, nên $B=\{-3; -2; -1; 0; 1; 2; 3\}$.

Các phần tử chung của $A$ và $B$: $A\cap B=\{0; 1; 2; 3\}$.

Gộp các phần tử của hai tập: $A\cup B=\{-3; -2; -1; 0; 1; 2; 3; 4; 5; 6\}$.

Thuộc $A$ mà không thuộc $B$: $A\setminus B=\{4; 5; 6\}$. Thuộc $B$ mà không thuộc $A$: $B\setminus A=\{-3; -2; -1\}$.

Kiểm tra: $n(A)+n(B)-n(A\cap B)=7+7-4=10=n(A\cup B)$.

Vậy $A\cap B=\{0; 1; 2; 3\}$, $A\cup B=\{-3; -2; \dots; 6\}$, $A\setminus B=\{4; 5; 6\}$, $B\setminus A=\{-3; -2; -1\}$.

**Đáp số.** $A\cap B=\{0; 1; 2; 3\}$; $A\cup B=\{-3; -2; -1; 0; 1; 2; 3; 4; 5; 6\}$; $A\setminus B=\{4; 5; 6\}$; $B\setminus A=\{-3; -2; -1\}$.
:::

:::exercise
Cho $A=[-4; 2)$ và $B=(-1; +\infty)$. Tìm $A\cap B$, $A\cup B$, $A\setminus B$, $B\setminus A$ và $C_{\mathbb{R}}A$.

::hint
**Kiến thức:** cách đọc giao, hợp, hiệu, phần bù trên trục số; phần bù thì đầu mút đổi ngoặc.

**Gợi ý các bước:**
1. Viết $A$, $B$ bằng bất đẳng thức: $-4\le x<2$ và $x>-1$.
2. Với mỗi phép toán, viết điều kiện của $x$ rồi chuyển thành kí hiệu.
3. Kiểm tra riêng các điểm $-4$, $-1$, $2$.

::solution
Ta có $A=\{x\mid -4\le x<2\}$ và $B=\{x\mid x>-1\}$.

$A\cap B$: cần $-4\le x<2$ và $x>-1$, tức là $-1<x<2$. Vậy $A\cap B=(-1; 2)$.

$A\cup B$: $A$ phủ từ $-4$ đến trước $2$, $B$ phủ từ sau $-1$ ra $+\infty$; hai tập chồng lên nhau nên hợp liền một khúc từ $-4$ (lấy) ra $+\infty$. Vậy $A\cup B=[-4; +\infty)$.

$A\setminus B$: bỏ khỏi $A$ các số $x>-1$, còn $-4\le x\le -1$. Điểm $-1$ không thuộc $B$ nên được giữ. Vậy $A\setminus B=[-4; -1]$.

$B\setminus A$: bỏ khỏi $B$ các số $x<2$, còn $x\ge 2$. Điểm $2$ không thuộc $A$ nên được giữ. Vậy $B\setminus A=[2; +\infty)$.

$C_{\mathbb{R}}A$: các số $x<-4$ hoặc $x\ge 2$. Vậy $C_{\mathbb{R}}A=(-\infty; -4)\cup[2; +\infty)$.

Vậy $A\cap B=(-1; 2)$, $A\cup B=[-4; +\infty)$, $A\setminus B=[-4; -1]$, $B\setminus A=[2; +\infty)$, $C_{\mathbb{R}}A=(-\infty; -4)\cup[2; +\infty)$.

**Đáp số.** $(-1; 2)$; $[-4; +\infty)$; $[-4; -1]$; $[2; +\infty)$; $(-\infty; -4)\cup[2; +\infty)$.
:::

### Mức vận dụng

:::exercise
Điền "cần", "đủ" hoặc "cần và đủ" vào chỗ trống. Giải thích.

a) Với $n\in\mathbb{N}$: "Tổng các chữ số của $n$ chia hết cho $9$" là điều kiện ... để "$n$ chia hết cho $9$".

b) Với $x\in\mathbb{R}$: "$x^2=x$" là điều kiện ... để "$x=1$".

c) Với $a, b\in\mathbb{R}$: "$ab>0$" là điều kiện ... để "$a>0$ và $b>0$".

::hint
**Kiến thức:** nếu $P\Rightarrow Q$ đúng thì $P$ là điều kiện đủ để có $Q$, còn $Q$ là điều kiện cần để có $P$.

**Gợi ý các bước:**
1. Với mỗi câu, viết hai mệnh đề kéo theo theo hai chiều.
2. Chiều nào đúng thì nêu lí do; chiều nào sai thì đưa ra phản ví dụ.
3. Đối chiếu với định nghĩa để điền từ.

::solution
a) Theo dấu hiệu chia hết cho $9$, một số tự nhiên chia hết cho $9$ khi và chỉ khi tổng các chữ số của nó chia hết cho $9$. Cả hai chiều đều đúng, nên đây là điều kiện **cần và đủ**.

b) Xét $P$: "$x^2=x$" và $Q$: "$x=1$". Chiều $Q\Rightarrow P$ đúng vì $1^2=1$. Chiều $P\Rightarrow Q$ sai: ta có $x^2=x\Leftrightarrow x(x-1)=0\Leftrightarrow x=0$ hoặc $x=1$, và $x=0$ là phản ví dụ. Vậy $Q\Rightarrow P$ đúng nên "$x^2=x$" là điều kiện **cần** để "$x=1$".

c) Xét $P$: "$ab>0$" và $Q$: "$a>0$ và $b>0$". Chiều $Q\Rightarrow P$ đúng vì tích hai số dương là số dương. Chiều $P\Rightarrow Q$ sai: với $a=b=-1$ ta có $ab=1>0$ nhưng $a<0$. Vậy "$ab>0$" là điều kiện **cần** để "$a>0$ và $b>0$".

Vậy a) cần và đủ; b) cần; c) cần.

**Đáp số.** a) cần và đủ; b) cần; c) cần.
:::

:::exercise
Xét tính đúng sai và lập mệnh đề phủ định của mỗi mệnh đề sau:

a) $A$: "$\exists x\in\mathbb{R},\ x^2+4=4x$".

b) $B$: "$\forall n\in\mathbb{N},\ n^2+3n+2$ chia hết cho $2$".

c) $C$: "$\forall x\in\mathbb{R},\ x^2>x$".

::hint
**Kiến thức:** phủ định của "$\forall x\in X,\ P(x)$" là "$\exists x\in X,\ \overline{P(x)}$" và ngược lại; một phản ví dụ đủ để bác bỏ mệnh đề "với mọi".

**Gợi ý các bước:**
1. Câu a): chuyển vế và nhận ra hằng đẳng thức.
2. Câu b): phân tích $n^2+3n+2$ thành tích hai số liên tiếp.
3. Câu c): thử $x=0$.

::solution
a) Ta có $x^2+4=4x\Leftrightarrow x^2-4x+4=0\Leftrightarrow (x-2)^2=0\Leftrightarrow x=2$. Vì $x=2\in\mathbb{R}$ thoả mãn nên $A$ đúng.

Mệnh đề phủ định $\overline{A}$: "$\forall x\in\mathbb{R},\ x^2+4\neq 4x$" (mệnh đề sai).

b) Ta có $n^2+3n+2=(n+1)(n+2)$ là tích của hai số tự nhiên liên tiếp, nên luôn có một thừa số chẵn. Do đó $n^2+3n+2$ chia hết cho $2$ với mọi $n\in\mathbb{N}$, và $B$ đúng.

Mệnh đề phủ định $\overline{B}$: "$\exists n\in\mathbb{N},\ n^2+3n+2$ không chia hết cho $2$" (mệnh đề sai).

c) Với $x=0$ ta có $x^2=0$ và $x=0$, mà $0>0$ là sai. Vậy $x=0$ là một phản ví dụ, nên $C$ sai.

Mệnh đề phủ định $\overline{C}$: "$\exists x\in\mathbb{R},\ x^2\le x$" (mệnh đề đúng).

Vậy $A$ đúng, $B$ đúng, $C$ sai.

**Đáp số.** a) $A$ đúng, $\overline{A}$ sai; b) $B$ đúng, $\overline{B}$ sai; c) $C$ sai, $\overline{C}$ đúng.
:::

:::exercise
Cho $A=(-2; 3]$ và $B=\{x\in\mathbb{Z}\mid -2\le x<2\}$. Mỗi khẳng định sau đúng hay sai?

a) $B\subset A$.

b) $A\cap B=\{-1; 0; 1\}$.

c) Tập $A\cap\mathbb{Z}$ có đúng $5$ phần tử.

d) $B\setminus A=\varnothing$.

::hint
**Kiến thức:** $A\subset B$ khi mọi phần tử của $A$ thuộc $B$; khoảng $(-2; 3]$ không chứa $-2$ nhưng chứa $3$.

**Gợi ý các bước:**
1. Liệt kê $B$.
2. Kiểm tra từng phần tử của $B$ có thuộc $A$ không.
3. Liệt kê các số nguyên thuộc $A$.

::solution
Liệt kê các phần tử, ta có $B=\{-2; -1; 0; 1\}$. Tập $A$ gồm các số thực $x$ với $-2<x\le 3$.

a) Ta có $-2\in B$ nhưng $-2\notin A$ (vì $A$ không lấy đầu mút $-2$). Vậy $B\not\subset A$, khẳng định a) **sai**.

b) Trong các phần tử của $B$, chỉ có $-1$, $0$, $1$ thuộc $A$. Vậy $A\cap B=\{-1; 0; 1\}$, khẳng định b) **đúng**.

c) Các số nguyên $x$ thoả mãn $-2<x\le 3$ là $-1$, $0$, $1$, $2$, $3$. Vậy $A\cap\mathbb{Z}$ có $5$ phần tử, khẳng định c) **đúng**.

d) Theo câu a), $-2\in B$ và $-2\notin A$, nên $B\setminus A=\{-2\}\neq\varnothing$. Khẳng định d) **sai**.

Vậy a) sai, b) đúng, c) đúng, d) sai.

**Đáp số.** a) Sai; b) Đúng; c) Đúng; d) Sai.
:::

:::exercise
Cho $A=[m; m+5]$ và $B=[-1; 3]$. Tìm tất cả các giá trị của tham số $m$ để $B\subset A$.

::hint
**Kiến thức:** $[c; d]\subset[a; b]\Leftrightarrow a\le c$ và $d\le b$ (cả hai đoạn đều lấy đầu mút).

**Gợi ý các bước:**
1. Viết điều kiện để đầu mút trái của $A$ không vượt quá $-1$.
2. Viết điều kiện để đầu mút phải của $A$ không nhỏ hơn $3$.
3. Giải hệ hai bất phương trình theo $m$.

::solution
Vì $m<m+5$ với mọi $m$ nên $A$ luôn là một đoạn.

$B\subset A$ khi đoạn $[-1; 3]$ nằm trong đoạn $[m; m+5]$. Vì cả hai đoạn đều lấy đầu mút, dấu bằng được phép xảy ra, nên điều kiện là
$$\begin{cases} m\le -1\\ m+5\ge 3 \end{cases}\Leftrightarrow\begin{cases} m\le -1\\ m\ge -2 \end{cases}\Leftrightarrow -2\le m\le -1.$$

Kiểm tra hai giá trị biên: với $m=-2$ thì $A=[-2; 3]\supset[-1; 3]$; với $m=-1$ thì $A=[-1; 4]\supset[-1; 3]$. Cả hai đều thoả mãn.

Vậy $-2\le m\le -1$.

**Đáp số.** $-2\le m\le -1$.
:::

:::exercise
Một cửa hàng ăn sáng ghi lại đơn hàng của $120$ khách trong một buổi sáng: có $70$ khách mua bánh mì, $55$ khách mua sữa chua, trong đó $30$ khách mua cả hai món.

a) Có bao nhiêu khách mua ít nhất một trong hai món?

b) Có bao nhiêu khách không mua món nào trong hai món đó?

c) Có bao nhiêu khách chỉ mua bánh mì?

::hint
**Kiến thức:** $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.

**Gợi ý các bước:**
1. Gọi tên hai tập khách, ghi các số đã cho.
2. Dùng công thức đếm cho câu a).
3. Lấy tổng số khách trừ đi kết quả câu a); lập bảng các nhóm rời nhau.

::solution
Gọi $M$ là tập khách mua bánh mì, $Y$ là tập khách mua sữa chua. Ta có $n(M)=70$, $n(Y)=55$, $n(M\cap Y)=30$.

a) Số khách mua ít nhất một trong hai món là
$$n(M\cup Y)=n(M)+n(Y)-n(M\cap Y)=70+55-30=95.$$

b) Số khách không mua món nào trong hai món là $120-95=25$.

c) Số khách chỉ mua bánh mì là $n(M)-n(M\cap Y)=70-30=40$.

Bảng các nhóm rời nhau:

| Nhóm | Số khách |
|---|---|
| Chỉ mua bánh mì | $40$ |
| Mua cả hai món | $30$ |
| Chỉ mua sữa chua | $55-30=25$ |
| Không mua món nào trong hai món | $25$ |
| **Tổng** | $120$ |

Vậy có $95$ khách mua ít nhất một món, $25$ khách không mua món nào trong hai món và $40$ khách chỉ mua bánh mì.

**Đáp số.** a) $95$; b) $25$; c) $40$.
:::

:::exercise
Cho $A=[m; m+3]$ và $B=(-1; 4)$. Tìm tất cả các giá trị của tham số $m$ để $A\cap B\neq\varnothing$.

::hint
**Kiến thức:** $A\cap B\neq\varnothing$ là phủ định của $A\cap B=\varnothing$.

**Gợi ý các bước:**
1. Tìm $m$ để $A\cap B=\varnothing$: $A$ nằm hẳn bên trái hoặc hẳn bên phải của $B$.
2. Chú ý $B$ không lấy đầu mút $-1$ và $4$.
3. Lấy phần còn lại trên trục số.

::solution
Vì $m<m+3$ với mọi $m$ nên $A$ luôn là một đoạn.

Ta tìm $m$ để $A\cap B=\varnothing$. Điều này xảy ra khi $A$ nằm hẳn bên trái $B$, tức là $m+3\le -1$, hay $m\le -4$; hoặc khi $A$ nằm hẳn bên phải $B$, tức là $m\ge 4$. Dấu bằng được lấy vì $B$ không chứa $-1$ và $4$: chẳng hạn khi $m=-4$ thì $A=[-4; -1]$ không có điểm chung với $(-1; 4)$.

Do đó $A\cap B=\varnothing\Leftrightarrow m\le -4$ hoặc $m\ge 4$.

Phủ định của "$m\le -4$ hoặc $m\ge 4$" là "$m>-4$ và $m<4$". Suy ra
$$A\cap B\neq\varnothing\Leftrightarrow -4<m<4.$$

Vậy $-4<m<4$.

**Đáp số.** $-4<m<4$.
:::

### Mức vận dụng cao

:::exercise
Cho $A=[m-1; m+1]$ và $B=(-\infty; -2)\cup[3; +\infty)$. Tìm tất cả các giá trị của tham số $m$ để $A\cap B=\varnothing$.

::hint
**Kiến thức:** $A\cap B=\varnothing\Leftrightarrow A\subset C_{\mathbb{R}}B$; phần bù thì đầu mút đổi ngoặc.

**Gợi ý các bước:**
1. Tìm $C_{\mathbb{R}}B$.
2. Viết điều kiện để đoạn $A$ nằm trong $C_{\mathbb{R}}B$, chú ý đầu mút nào được lấy.
3. Giải hệ bất phương trình theo $m$ và kiểm tra giá trị biên.

::solution
Vì $m-1<m+1$ nên $A$ luôn là một đoạn.

Tập $B$ gồm các số $x<-2$ hoặc $x\ge 3$, nên phần bù của nó là
$$C_{\mathbb{R}}B=[-2; 3).$$

Đoạn $A$ không có điểm chung với $B$ khi và chỉ khi mọi điểm của $A$ đều nằm ngoài $B$, tức là $A\subset C_{\mathbb{R}}B=[-2; 3)$. Điều kiện là
$$\begin{cases} m-1\ge -2\\ m+1<3 \end{cases}\Leftrightarrow\begin{cases} m\ge -1\\ m<2 \end{cases}\Leftrightarrow -1\le m<2.$$

Kiểm tra giá trị biên: với $m=-1$ thì $A=[-2; 0]$, điểm $-2$ không thuộc $B$ nên $A\cap B=\varnothing$ (thoả mãn). Với $m=2$ thì $A=[1; 3]$ chứa điểm $3\in B$, nên $A\cap B=\{3\}\neq\varnothing$ (không thoả mãn).

Vậy $-1\le m<2$.

**Đáp số.** $-1\le m<2$.
:::

:::exercise
Trong một buổi sinh hoạt câu lạc bộ có $40$ học sinh. Mỗi bạn được hỏi có thích ba môn Toán, Văn, Tiếng Anh hay không. Kết quả: $20$ bạn thích Toán, $15$ bạn thích Văn, $13$ bạn thích Tiếng Anh; $7$ bạn thích cả Toán và Văn, $6$ bạn thích cả Toán và Tiếng Anh, $5$ bạn thích cả Văn và Tiếng Anh; $7$ bạn không thích môn nào trong ba môn.

a) Có bao nhiêu bạn thích cả ba môn?

b) Có bao nhiêu bạn thích đúng hai môn? Bao nhiêu bạn thích đúng một môn?

::hint
**Kiến thức:** $n(A\cup B\cup C)=n(A)+n(B)+n(C)-n(A\cap B)-n(B\cap C)-n(C\cap A)+n(A\cap B\cap C)$.

**Gợi ý các bước:**
1. Tính số bạn thích ít nhất một môn từ số bạn không thích môn nào.
2. Thay vào công thức đếm cho ba tập để tìm số bạn thích cả ba môn.
3. Điền các nhóm rời nhau từ giữa ra ngoài và lập bảng.

::solution
Gọi $T$, $V$, $A$ lần lượt là tập các bạn thích Toán, Văn, Tiếng Anh. Ta có $n(T)=20$, $n(V)=15$, $n(A)=13$, $n(T\cap V)=7$, $n(T\cap A)=6$, $n(V\cap A)=5$.

a) Số bạn thích ít nhất một môn là
$$n(T\cup V\cup A)=40-7=33.$$

Gọi $x=n(T\cap V\cap A)$. Theo công thức đếm cho ba tập:
$$33=20+15+13-7-6-5+x=30+x.$$
Suy ra $x=3$.

b) Điền các nhóm rời nhau, đi từ giữa ra ngoài:

| Nhóm | Số bạn |
|---|---|
| Cả ba môn | $3$ |
| Toán và Văn (không Tiếng Anh) | $7-3=4$ |
| Toán và Tiếng Anh (không Văn) | $6-3=3$ |
| Văn và Tiếng Anh (không Toán) | $5-3=2$ |
| Chỉ Toán | $20-4-3-3=10$ |
| Chỉ Văn | $15-4-2-3=6$ |
| Chỉ Tiếng Anh | $13-3-2-3=5$ |
| Không thích môn nào | $7$ |
| **Tổng** | $40$ |

Kiểm tra: $3+4+3+2+10+6+5+7=40$, đúng bằng số học sinh.

Số bạn thích đúng hai môn là $4+3+2=9$. Số bạn thích đúng một môn là $10+6+5=21$.

Vậy có $3$ bạn thích cả ba môn, $9$ bạn thích đúng hai môn và $21$ bạn thích đúng một môn.

**Đáp số.** a) $3$; b) $9$ bạn thích đúng hai môn, $21$ bạn thích đúng một môn.
:::

## Lời nhắn cuối

Nếu chỉ được mang theo hai điều từ chương này, bạn hãy nhớ: một mệnh đề "với mọi" chỉ cần một phản ví dụ là đổ, và khi làm với khoảng, đoạn thì mỗi đầu mút đều đáng được dừng lại hỏi một lần "lấy hay không lấy?". Phần lớn lỗi sai của chương nằm ở hai chỗ đó chứ không nằm ở phép tính. Khi thấy chỗ nào còn lấn cấn, bạn mở lại bài [Mệnh đề](lesson:statements) và bài [Tập hợp và các phép toán trên tập hợp](lesson:sets-and-set-operations) để đọc lại phần giải thích. Rồi quay lại làm thêm vài bài luyện tập ở trên mà không nhìn lời giải. Làm chậm mà chắc từ bây giờ, các chương sau như bất phương trình hay xác suất sẽ nhẹ nhàng hơn nhiều.
