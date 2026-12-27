---
title: Mệnh đề, lượng từ, tập hợp và ánh xạ
description: Đọc đúng các câu có "với mọi", "tồn tại", lập phủ định không sai, làm chủ phép toán tập hợp và phân biệt đơn ánh, toàn ánh, song ánh.
minutes: 45
---

:::goals
- Đọc và viết mệnh đề chứa lượng từ $\forall$, $\exists$; lập phủ định của chúng đúng thứ tự.
- Phân biệt mệnh đề kéo theo, mệnh đề đảo và mệnh đề phản đảo, điều kiện cần và điều kiện đủ.
- Thực hiện các phép toán trên tập hợp, kể cả tích Descartes.
- Nhận biết đơn ánh, toàn ánh, song ánh và tìm ánh xạ ngược.
:::

Ở tuần thứ hai của môn Giải tích, bạn sẽ gặp một câu dài như thế này: "Dãy $(u_n)$ có giới hạn $L$ nếu với mọi $\varepsilon>0$, tồn tại số tự nhiên $N$ sao cho với mọi $n>N$ ta có $|u_n-L|<\varepsilon$." Câu ấy có ba lượng từ nối đuôi nhau. Đọc vội thì tưởng đã hiểu, nhưng đến khi phải chứng minh một dãy *không* có giới hạn, nhiều bạn mới thấy mình chưa biết bắt đầu từ đâu.

Ngôn ngữ của mệnh đề, tập hợp và ánh xạ chính là bộ chữ cái của Toán đại học. Bạn đã gặp phần lớn chúng ở lớp 10, nên bài này không dạy lại từ đầu. Nó tập trung vào những chỗ giáo trình năm nhất dùng liên tục mà ít khi giải thích lại: phủ định một câu nhiều lượng từ, mệnh đề phản đảo, và ánh xạ ngược.

:::note Bài này trong đề cương
Ứng với chương 1 (Tập hợp, ánh xạ, số phức) của học phần Đại số ở nhiều trường kĩ thuật, và là nền cho mọi chứng minh trong Giải tích.
:::

## Mệnh đề và các phép logic

Mệnh đề là một câu khẳng định hoặc đúng, hoặc sai, không thể vừa đúng vừa sai. Từ các mệnh đề $P$, $Q$, ta ghép được mệnh đề mới.

:::definition Các phép logic cơ bản
- Phủ định $\overline{P}$ đúng khi $P$ sai.
- Hội "$P$ và $Q$" ($P\wedge Q$) đúng khi cả hai cùng đúng.
- Tuyển "$P$ hoặc $Q$" ($P\vee Q$) đúng khi ít nhất một trong hai đúng.
- Kéo theo $P\Rightarrow Q$ chỉ sai trong đúng một trường hợp: $P$ đúng mà $Q$ sai.
:::

Vì sao "$P\Rightarrow Q$" lại đúng khi $P$ sai? Hãy nghĩ đến lời hứa "Nếu trời mưa thì mình mang ô". Hôm trời nắng, dù bạn có mang ô hay không, lời hứa vẫn chưa bị phá. Lời hứa chỉ bị phá khi trời mưa mà bạn lại không mang ô.

Với mệnh đề $P\Rightarrow Q$, ta có mệnh đề đảo $Q\Rightarrow P$ và mệnh đề phản đảo $\overline{Q}\Rightarrow\overline{P}$. Hai mệnh đề đầu có thể khác nhau về tính đúng sai, nhưng phản đảo thì luôn cùng tính đúng sai với mệnh đề gốc. Nhờ vậy, khi khó chứng minh trực tiếp $P\Rightarrow Q$, ta có thể chứng minh $\overline{Q}\Rightarrow\overline{P}$ thay thế. Khi $P\Rightarrow Q$ đúng, ta nói $P$ là **điều kiện đủ** để có $Q$, và $Q$ là **điều kiện cần** để có $P$.

:::example Mệnh đề đảo và phản đảo
Cho mệnh đề "Nếu số nguyên $n$ chia hết cho $6$ thì $n$ chia hết cho $3$." Phát biểu mệnh đề đảo, mệnh đề phản đảo và xét tính đúng sai của mỗi mệnh đề.

**Lời giải.** Gọi $P$: "$n$ chia hết cho $6$" và $Q$: "$n$ chia hết cho $3$".

Mệnh đề gốc $P\Rightarrow Q$ đúng, vì nếu $n=6k$ thì $n=3\cdot(2k)$.

Mệnh đề đảo $Q\Rightarrow P$: "Nếu $n$ chia hết cho $3$ thì $n$ chia hết cho $6$." Mệnh đề này sai, vì $n=3$ chia hết cho $3$ nhưng không chia hết cho $6$.

Mệnh đề phản đảo $\overline{Q}\Rightarrow\overline{P}$: "Nếu $n$ không chia hết cho $3$ thì $n$ không chia hết cho $6$." Mệnh đề này đúng, vì nó cùng tính đúng sai với mệnh đề gốc.

Vậy mệnh đề gốc và mệnh đề phản đảo đúng, còn mệnh đề đảo sai. Nói cách khác, chia hết cho $6$ là điều kiện đủ nhưng không phải điều kiện cần để chia hết cho $3$.
:::

## Lượng từ và cách lập phủ định

:::definition Lượng từ
- $\forall x\in X,\ P(x)$ đọc là "với mọi $x$ thuộc $X$, $P(x)$ đúng".
- $\exists x\in X,\ P(x)$ đọc là "tồn tại $x$ thuộc $X$ sao cho $P(x)$ đúng".
:::

:::theorem Phủ định câu có lượng từ
$$\overline{\forall x\in X,\ P(x)}\ \text{ là }\ \exists x\in X,\ \overline{P(x)};\qquad \overline{\exists x\in X,\ P(x)}\ \text{ là }\ \forall x\in X,\ \overline{P(x)}.$$
:::

Quy tắc này rất tự nhiên. Muốn bác bỏ câu "mọi sinh viên trong lớp đều đã nộp bài", bạn chỉ cần chỉ ra **một** bạn chưa nộp. Khi một câu có nhiều lượng từ, ta đi từ trái sang phải, đổi từng $\forall$ thành $\exists$ và ngược lại, còn phần điều kiện ở cuối thì lấy phủ định. Tập hợp mà lượng từ chạy trên đó (như $\varepsilon>0$) giữ nguyên.

:::example Phủ định của "dãy bị chặn"
Dãy $(u_n)$ được gọi là bị chặn nếu $\exists M>0,\ \forall n\in\mathbb{N},\ |u_n|\le M$. Viết phủ định của câu này, rồi dùng nó để chứng tỏ dãy $u_n=n^2$ không bị chặn.

**Lời giải.** Đổi lần lượt từng lượng từ và lấy phủ định của điều kiện cuối, ta được: dãy $(u_n)$ không bị chặn khi và chỉ khi
$$\forall M>0,\ \exists n\in\mathbb{N},\ |u_n|>M.$$

Với $u_n=n^2$, lấy một số $M>0$ bất kì. Chọn $n$ là một số tự nhiên lớn hơn $M$ (luôn có, vì tập số tự nhiên không bị chặn trên). Khi đó $n\ge1$ nên
$$|u_n|=n^2\ge n>M.$$

Vậy với mọi $M>0$ đều có một chỉ số $n$ để $|u_n|>M$, tức là dãy $u_n=n^2$ không bị chặn.
:::

Thứ tự lượng từ quan trọng không kém. Câu "$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x+y=0$" đúng, vì mỗi $x$ có một $y=-x$ riêng của nó. Nhưng câu "$\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ x+y=0$" lại sai, vì không có một số $y$ chung nào làm $x+y=0$ cho mọi $x$. Trong định nghĩa giới hạn, $N$ đứng sau $\varepsilon$ chính là để cho phép $N$ thay đổi theo $\varepsilon$.

## Tập hợp và các phép toán

Với hai tập $A$, $B$ nằm trong một tập vũ trụ $X$, ta có giao $A\cap B$, hợp $A\cup B$, hiệu $A\setminus B$ và phần bù $\overline{A}=X\setminus A$. Hai **công thức De Morgan** nối phép toán tập hợp với phép phủ định:
$$\overline{A\cup B}=\overline{A}\cap\overline{B},\qquad \overline{A\cap B}=\overline{A}\cup\overline{B}.$$

:::definition Tích Descartes
Tích Descartes của $A$ và $B$ là tập các cặp có thứ tự
$$A\times B=\{(a; b)\mid a\in A,\ b\in B\}.$$
Nếu $A$ có $m$ phần tử và $B$ có $n$ phần tử thì $A\times B$ có $mn$ phần tử.
:::

Mặt phẳng toạ độ chính là $\mathbb{R}\times\mathbb{R}=\mathbb{R}^2$. Sang hàm nhiều biến, bạn sẽ làm việc trên $\mathbb{R}^2$ và $\mathbb{R}^3$ thường xuyên.

:::example Phép toán trên các khoảng
Cho $A=[1; 5)$ và $B=(3; 7]$ là các tập con của $\mathbb{R}$. Tìm $A\cap B$, $A\cup B$, $A\setminus B$ và $\overline{A}=\mathbb{R}\setminus A$.

**Lời giải.** Biểu diễn hai tập trên trục số, ta thấy phần chung là các số lớn hơn $3$ và nhỏ hơn $5$:
$$A\cap B=(3; 5).$$

Hợp của hai tập gồm các số từ $1$ đến $7$, lấy cả $1$ và $7$:
$$A\cup B=[1; 7].$$

Hiệu $A\setminus B$ gồm các số thuộc $A$ nhưng không lớn hơn $3$, nên lấy cả số $3$:
$$A\setminus B=[1; 3].$$

Phần bù của $A$ trong $\mathbb{R}$ là $\overline{A}=(-\infty; 1)\cup[5; +\infty)$.

Vậy $A\cap B=(3; 5)$, $A\cup B=[1; 7]$, $A\setminus B=[1; 3]$ và $\overline{A}=(-\infty; 1)\cup[5; +\infty)$.
:::

:::graph Hai tập $A=[1; 5)$ và $B=(3; 7]$ trên trục số
alt: Trục số có đoạn A từ 1 đến 5 (lấy 1, bỏ 5) ở trên và đoạn B từ 3 đến 7 (bỏ 3, lấy 7) ở dưới, chồng lên nhau trong khoảng từ 3 đến 5
x: 0..8
y: -1.5..1.5
segment: (1, 0.5) (5, 0.5)
point: (1, 0.5) "1" above
open: (5, 0.5) "5" above
segment: (3, -0.5) (7, -0.5)
open: (3, -0.5) "3" below
point: (7, -0.5) "7" below
label: (0.4, 0.5) "A"
label: (7.6, -0.5) "B"
:::

## Ánh xạ, ảnh và nghịch ảnh

:::definition Ánh xạ
Một ánh xạ $f: X\to Y$ là một quy tắc cho tương ứng **mỗi** phần tử $x\in X$ với **đúng một** phần tử $f(x)\in Y$.
- Với $A\subset X$, ảnh của $A$ là $f(A)=\{f(x)\mid x\in A\}$.
- Với $B\subset Y$, nghịch ảnh của $B$ là $f^{-1}(B)=\{x\in X\mid f(x)\in B\}$.
:::

:::definition Đơn ánh, toàn ánh, song ánh
- $f$ là **đơn ánh** nếu $f(x_1)=f(x_2)$ kéo theo $x_1=x_2$: hai phần tử khác nhau có ảnh khác nhau.
- $f$ là **toàn ánh** nếu $f(X)=Y$: mọi $y\in Y$ đều là ảnh của ít nhất một $x$.
- $f$ là **song ánh** nếu nó vừa đơn ánh vừa toàn ánh. Khi đó có ánh xạ ngược $f^{-1}: Y\to X$, với $f^{-1}(y)=x$ khi và chỉ khi $f(x)=y$.
:::

Một cách nhớ: với mỗi $y\in Y$, hãy đếm xem phương trình $f(x)=y$ có bao nhiêu nghiệm $x\in X$. Đơn ánh nghĩa là luôn có *không quá một* nghiệm, toàn ánh nghĩa là luôn có *ít nhất một* nghiệm, song ánh nghĩa là luôn có *đúng một* nghiệm. Chú ý rằng cùng một công thức có thể là song ánh hay không tuỳ theo tập nguồn và tập đích: $x\mapsto x^2$ không phải đơn ánh trên $\mathbb{R}$, nhưng là song ánh từ $[0; +\infty)$ lên $[0; +\infty)$, với ánh xạ ngược $y\mapsto\sqrt y$.

:::example Tìm ánh xạ ngược
Chứng minh $f:\mathbb{R}\setminus\{1\}\to\mathbb{R}\setminus\{2\}$, $f(x)=\dfrac{2x+1}{x-1}$ là một song ánh và tìm ánh xạ ngược.

**Lời giải.** Lấy $y\in\mathbb{R}\setminus\{2\}$. Ta giải phương trình $f(x)=y$ với ẩn $x\neq1$:
$$\begin{aligned}
\frac{2x+1}{x-1}=y&\iff 2x+1=y(x-1)\\
&\iff x(y-2)=y+1\\
&\iff x=\frac{y+1}{y-2}\quad(\text{vì } y\neq2).
\end{aligned}$$

Giá trị này khác $1$, vì nếu $\dfrac{y+1}{y-2}=1$ thì $y+1=y-2$, vô lí. Như vậy với mỗi $y\neq2$, phương trình $f(x)=y$ có đúng một nghiệm $x\in\mathbb{R}\setminus\{1\}$.

Vậy $f$ là song ánh, và ánh xạ ngược là $f^{-1}:\mathbb{R}\setminus\{2\}\to\mathbb{R}\setminus\{1\}$, $f^{-1}(y)=\dfrac{y+1}{y-2}$.
:::

:::example Đổi nhiệt độ: một song ánh quen thuộc
Công thức đổi độ C sang độ F là $F=1{,}8C+32$. Chứng tỏ đây là một song ánh từ $\mathbb{R}$ lên $\mathbb{R}$, tìm công thức đổi ngược, rồi tính nhiệt độ theo độ C ứng với $98{,}6^\circ$F.

**Lời giải.** Xét $f:\mathbb{R}\to\mathbb{R}$, $f(C)=1{,}8C+32$. Với mỗi $F\in\mathbb{R}$, phương trình $1{,}8C+32=F$ có đúng một nghiệm
$$C=\frac{F-32}{1{,}8}.$$

Do đó $f$ là song ánh, và công thức đổi ngược là $C=\dfrac{F-32}{1{,}8}$.

Thay $F=98{,}6$, ta được $C=\dfrac{98{,}6-32}{1{,}8}=\dfrac{66{,}6}{1{,}8}=37$.

Vậy $98{,}6^\circ$F ứng với $37^\circ$C. Nhờ là song ánh, mỗi số đo theo độ F ứng với đúng một số đo theo độ C, nên hai thang đo không bao giờ gây nhầm lẫn.
:::

:::warning Những chỗ hay nhầm
- **Phủ định "và" vẫn giữ "và".** Phủ định của "$x>0$ và $x<3$" là "$x\le0$ **hoặc** $x\ge3$", đúng như công thức De Morgan.
- **Phủ định cả tập chạy của lượng từ.** Phủ định của "$\forall\varepsilon>0,\dots$" là "$\exists\varepsilon>0,\dots$", không phải "$\exists\varepsilon\le0$". Lượng từ đổi, còn tập $\varepsilon>0$ giữ nguyên.
- **Nhầm mệnh đề đảo với phản đảo.** Chứng minh mệnh đề đảo không chứng minh được mệnh đề gốc.
- **Nghĩ rằng chỉ song ánh mới có $f^{-1}(B)$.** Nghịch ảnh $f^{-1}(B)$ của một tập luôn có nghĩa với mọi ánh xạ. Chỉ *ánh xạ ngược* $f^{-1}$ mới cần $f$ là song ánh.
:::

## Các dạng bài thường gặp trong đề thi

Logic, tập hợp và ánh xạ thường xuất hiện ở câu đầu của đề Đại số tuyến tính (chương 1). Câu hỏi không khó về tính toán, nhưng đòi hỏi trình bày chặt chẽ: mỗi bước suy luận phải có lí do, và một chiều "dễ thấy" vẫn phải được viết ra.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Phủ định câu có lượng từ | $\forall$, $\exists$, "với mọi", "tồn tại" | đổi $\forall\leftrightarrow\exists$, phủ định phần cuối; "$P\Rightarrow Q$" phủ định thành "$P$ và không $Q$" |
| Chứng minh đẳng thức tập hợp | $A\setminus(B\cup C)=\dots$ | lấy $x$ thuộc vế trái, chứng minh thuộc vế phải, rồi làm chiều ngược lại |
| Phép toán trên khoảng | tập con của $\mathbb R$ cho bằng bất phương trình | giải từng điều kiện, biểu diễn trên trục số |
| Đơn ánh | "$f$ có đơn ánh không?" | giả sử $f(x_1)=f(x_2)$, suy ra $x_1=x_2$; muốn bác bỏ, chỉ ra hai điểm khác nhau có cùng ảnh |
| Toàn ánh, tìm ảnh | "toàn ánh?", "tìm $f(X)$" | với $y$ bất kì, giải $f(x)=y$ và xem có nghiệm trong miền xác định không |
| Nghịch ảnh | "$f^{-1}(B)$" | giải bất phương trình $f(x)\in B$ (không cần $f$ có ánh xạ ngược) |

:::example Chứng minh một đẳng thức tập hợp (đề thi)
Chứng minh rằng với mọi tập $A$, $B$, $C$: $A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$.

**Lời giải.** *Chiều $\subset$.* Lấy $x\in A\setminus(B\cup C)$. Khi đó $x\in A$ và $x\notin B\cup C$, tức $x\notin B$ và $x\notin C$. Do đó $x\in A\setminus B$ và $x\in A\setminus C$, nên $x$ thuộc vế phải.

*Chiều $\supset$.* Lấy $x\in(A\setminus B)\cap(A\setminus C)$. Khi đó $x\in A$, $x\notin B$ và $x\notin C$, nên $x\notin B\cup C$, tức $x\in A\setminus(B\cup C)$.

Hai tập chứa lẫn nhau nên bằng nhau. Đây chính là luật De Morgan "nằm trong $A$": bỏ đi phần hợp cũng là bỏ đi từng phần rồi lấy giao. Một sơ đồ Venn giúp bạn tin kết quả, nhưng bài thi cần lập luận theo phần tử như trên.
:::

:::example Xét đơn ánh, toàn ánh và tìm ảnh (đề thi)
Cho $f:\mathbb R\to\mathbb R$, $f(x)=\dfrac{2x}{1+x^2}$. Ánh xạ $f$ có đơn ánh, toàn ánh không? Tìm $f(\mathbb R)$.

**Lời giải.** *Không đơn ánh.* Ta có $f(2)=\frac45$ và $f\left(\frac12\right)=\frac{1}{5/4}=\frac45$, hai điểm khác nhau cho cùng một ảnh.

*Tìm ảnh.* Vì $1+x^2\geq2|x|$ (bất đẳng thức Cauchy, hay $(|x|-1)^2\geq0$), ta có $|f(x)|\leq1$. Ngược lại, với $y\in[-1;1]$, phương trình $yx^2-2x+y=0$ có nghiệm: nếu $y=0$ thì $x=0$; nếu $y\neq0$ thì biệt thức thu gọn $1-y^2\geq0$. Vậy $f(\mathbb R)=[-1;1]$.

*Không toàn ánh.* Ảnh là $[-1;1]\neq\mathbb R$; chẳng hạn không có $x$ nào để $f(x)=2$.

Vậy $f$ không đơn ánh, không toàn ánh, và $f(\mathbb R)=[-1;1]$. Lưu ý: tính toàn ánh phụ thuộc vào tập đích; nếu coi $f:\mathbb R\to[-1;1]$ thì $f$ lại là toàn ánh.
:::

## Thuật ngữ

:::terms
- mệnh đề | statement, proposition
- mệnh đề kéo theo | implication
- mệnh đề đảo | converse
- mệnh đề phản đảo | contrapositive
- điều kiện cần / đủ | necessary / sufficient condition
- lượng từ với mọi / tồn tại | universal / existential quantifier
- tích Descartes | Cartesian product
- ánh xạ | map, mapping
- ảnh / nghịch ảnh | image / preimage
- đơn ánh / toàn ánh / song ánh | injection / surjection / bijection
- ánh xạ ngược | inverse map
:::

## Tóm tắt

- $P\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai; phản đảo $\overline{Q}\Rightarrow\overline{P}$ luôn cùng tính đúng sai với nó.
- Phủ định câu có lượng từ: đổi $\forall\leftrightarrow\exists$ từ trái sang phải, giữ tập chạy, phủ định điều kiện cuối.
- Thứ tự lượng từ làm thay đổi nghĩa của câu.
- Đơn ánh, toàn ánh, song ánh: phương trình $f(x)=y$ có không quá một, ít nhất một, đúng một nghiệm.
- Ánh xạ ngược tìm được bằng cách giải $f(x)=y$ theo $x$.

## Luyện tập

Trước khi mở lời giải, bạn thử tự viết vài dòng nháp đầu tiên xem ý tưởng của mình đi được tới đâu nhé.

:::exercise
Lập mệnh đề phủ định của mệnh đề "$\forall x\in\mathbb{R},\ x^2-2x+2>0$" và cho biết mệnh đề nào đúng.

::hint
**Kiến thức:** phủ định của $\forall x,\ P(x)$ là $\exists x,\ \overline{P(x)}$.

**Gợi ý các bước:**
1. Đổi lượng từ và phủ định bất đẳng thức.
2. Viết $x^2-2x+2$ dưới dạng một bình phương cộng một hằng số.

::solution
Mệnh đề phủ định là "$\exists x\in\mathbb{R},\ x^2-2x+2\le0$".

Với mọi $x\in\mathbb{R}$, ta có
$$x^2-2x+2=(x-1)^2+1\ge1>0.$$

Do đó mệnh đề gốc đúng, và mệnh đề phủ định sai.

Vậy mệnh đề "$\forall x\in\mathbb{R},\ x^2-2x+2>0$" đúng.

**Đáp số.** Phủ định: $\exists x\in\mathbb{R},\ x^2-2x+2\le0$; mệnh đề gốc đúng.
:::

:::exercise
Cho mệnh đề "Nếu tổng các chữ số của một số tự nhiên chia hết cho $9$ thì số đó chia hết cho $3$." Phát biểu mệnh đề đảo, mệnh đề phản đảo và xét tính đúng sai của ba mệnh đề.

::hint
**Kiến thức:** dấu hiệu chia hết cho $9$ và cho $3$; phản đảo cùng tính đúng sai với mệnh đề gốc.

**Gợi ý các bước:**
1. Tổng chữ số chia hết cho $9$ thì số đó chia hết cho $9$.
2. Tìm một phản ví dụ cho mệnh đề đảo.

::solution
Mệnh đề gốc đúng: nếu tổng các chữ số chia hết cho $9$ thì số đó chia hết cho $9$, mà $9$ chia hết cho $3$, nên số đó chia hết cho $3$.

Mệnh đề đảo: "Nếu một số tự nhiên chia hết cho $3$ thì tổng các chữ số của nó chia hết cho $9$." Mệnh đề này sai: số $12$ chia hết cho $3$ nhưng tổng các chữ số là $3$, không chia hết cho $9$.

Mệnh đề phản đảo: "Nếu một số tự nhiên không chia hết cho $3$ thì tổng các chữ số của nó không chia hết cho $9$." Mệnh đề này đúng, vì nó cùng tính đúng sai với mệnh đề gốc.

Vậy mệnh đề gốc và mệnh đề phản đảo đúng, mệnh đề đảo sai.

**Đáp số.** Gốc đúng, đảo sai (phản ví dụ $12$), phản đảo đúng.
:::

:::exercise
Cho $A=\{x\in\mathbb{R}\mid x^2-5x+4\le0\}$ và $B=\{x\in\mathbb{R}\mid |x-3|<2\}$. Tìm $A\cap B$, $A\cup B$, $A\setminus B$ và $B\setminus A$.

::hint
**Kiến thức:** giải bất phương trình bậc hai và bất phương trình chứa dấu giá trị tuyệt đối.

**Gợi ý các bước:**
1. $x^2-5x+4=(x-1)(x-4)$.
2. $|x-3|<2\iff -2<x-3<2$.

::solution
Ta có $x^2-5x+4=(x-1)(x-4)\le0\iff1\le x\le4$, nên $A=[1; 4]$.

Ta có $|x-3|<2\iff-2<x-3<2\iff1<x<5$, nên $B=(1; 5)$.

Biểu diễn trên trục số, ta được:
$$A\cap B=(1; 4],\quad A\cup B=[1; 5),\quad A\setminus B=\{1\},\quad B\setminus A=(4; 5).$$

Vậy $A\cap B=(1; 4]$, $A\cup B=[1; 5)$, $A\setminus B=\{1\}$ và $B\setminus A=(4; 5)$.

**Đáp số.** $(1; 4]$, $[1; 5)$, $\{1\}$, $(4; 5)$.
:::

:::exercise
Cho $A=\{1; 2; 3\}$ và $B=\{a; b\}$.

a) Tập $A\times B$ có bao nhiêu phần tử?

b) Có bao nhiêu ánh xạ từ $A$ đến $B$? Trong đó có bao nhiêu toàn ánh, bao nhiêu đơn ánh?

::hint
**Kiến thức:** mỗi phần tử của $A$ có $2$ cách chọn ảnh; đơn ánh từ $A$ đến $B$ đòi hỏi $A$ có không nhiều phần tử hơn $B$.

**Gợi ý các bước:**
1. Đếm các ánh xạ bằng quy tắc nhân.
2. Bỏ đi các ánh xạ không phải toàn ánh (tất cả cùng một ảnh).

::solution
a) Theo quy tắc nhân, $A\times B$ có $3\cdot2=6$ phần tử.

b) Mỗi phần tử $1$, $2$, $3$ có $2$ cách chọn ảnh trong $B$, nên có $2^3=8$ ánh xạ từ $A$ đến $B$.

Một ánh xạ không phải toàn ánh khi ảnh của nó chỉ gồm một phần tử, tức là mọi phần tử đều đi vào $a$, hoặc mọi phần tử đều đi vào $b$. Có $2$ ánh xạ như vậy, nên số toàn ánh là $8-2=6$.

Vì $A$ có $3$ phần tử còn $B$ chỉ có $2$, theo nguyên lí Dirichlet luôn có hai phần tử của $A$ cùng ảnh. Do đó không có đơn ánh nào.

Vậy $A\times B$ có $6$ phần tử; có $8$ ánh xạ, trong đó $6$ toàn ánh và $0$ đơn ánh.

**Đáp số.** a) $6$; b) $8$ ánh xạ, $6$ toàn ánh, $0$ đơn ánh.
:::

:::exercise
Cho $f:\mathbb{R}\to\mathbb{R}$, $f(x)=3x-5$. Chứng minh $f$ là song ánh, tìm $f^{-1}$ và tính $f\circ f$.

::hint
**Kiến thức:** giải $f(x)=y$ theo $x$; $(f\circ f)(x)=f\big(f(x)\big)$.

**Gợi ý các bước:**
1. Giải $3x-5=y$.
2. Thay $f(x)$ vào chỗ của $x$ trong công thức của $f$.

::solution
Với mỗi $y\in\mathbb{R}$, phương trình $3x-5=y$ có đúng một nghiệm $x=\dfrac{y+5}{3}$. Do đó $f$ là song ánh và
$$f^{-1}(y)=\frac{y+5}{3}.$$

Ta có
$$(f\circ f)(x)=f\big(f(x)\big)=3(3x-5)-5=9x-20.$$

Vậy $f$ là song ánh, $f^{-1}(x)=\dfrac{x+5}{3}$ và $(f\circ f)(x)=9x-20$.

**Đáp số.** $f^{-1}(x)=\dfrac{x+5}{3}$; $(f\circ f)(x)=9x-20$.
:::

:::exercise
Cho $f:\mathbb{R}\to\mathbb{R}$, $f(x)=x^2-4x$. Tìm ảnh $f([0; 3])$ và nghịch ảnh $f^{-1}(\{-3\})$. Ánh xạ $f$ có phải đơn ánh không?

::hint
**Kiến thức:** $f(x)=(x-2)^2-4$; nghịch ảnh của $\{-3\}$ là tập nghiệm của $f(x)=-3$.

**Gợi ý các bước:**
1. Xét giá trị nhỏ nhất và lớn nhất của $f$ trên $[0; 3]$.
2. Giải phương trình $x^2-4x=-3$.

::solution
Ta có $f(x)=(x-2)^2-4$. Trên đoạn $[0; 3]$, khi $x$ chạy từ $0$ đến $2$ thì $f$ giảm từ $0$ xuống $-4$, còn khi $x$ chạy từ $2$ đến $3$ thì $f$ tăng từ $-4$ lên $-3$. Vì $f$ liên tục nên
$$f([0; 3])=[-4; 0].$$

Nghịch ảnh $f^{-1}(\{-3\})$ là tập nghiệm của $x^2-4x=-3$, tức là $x^2-4x+3=0$, hay $(x-1)(x-3)=0$. Do đó
$$f^{-1}(\{-3\})=\{1; 3\}.$$

Vì $f(1)=f(3)=-3$ mà $1\neq3$, nên $f$ không phải đơn ánh.

Vậy $f([0; 3])=[-4; 0]$, $f^{-1}(\{-3\})=\{1; 3\}$ và $f$ không phải đơn ánh.

**Đáp số.** $[-4; 0]$; $\{1; 3\}$; không phải đơn ánh.
:::

:::exercise
Hàm $f$ liên tục tại $0$ nếu $\forall\varepsilon>0,\ \exists\delta>0,\ \forall x:\ |x|<\delta\Rightarrow|f(x)-f(0)|<\varepsilon$. Viết mệnh đề phủ định, tức là điều kiện để $f$ không liên tục tại $0$.

::hint
**Kiến thức:** phủ định của $\forall$ là $\exists$ và ngược lại; phủ định của "$P\Rightarrow Q$" là "$P$ và không $Q$".

**Các bước:**
1. Đổi lần lượt ba lượng từ.
2. Phủ định phép kéo theo ở cuối.

::solution
Đổi $\forall\varepsilon$ thành $\exists\varepsilon$, $\exists\delta$ thành $\forall\delta$, $\forall x$ thành $\exists x$, và "$|x|<\delta\Rightarrow|f(x)-f(0)|<\varepsilon$" thành "$|x|<\delta$ và $|f(x)-f(0)|\geq\varepsilon$". Nói bằng lời: có một ngưỡng sai số $\varepsilon$ mà dù chọn khoảng $\delta$ nhỏ đến đâu, vẫn có điểm $x$ trong khoảng ấy làm $f(x)$ lệch khỏi $f(0)$ ít nhất $\varepsilon$.

**Đáp số.** $\exists\varepsilon>0,\ \forall\delta>0,\ \exists x:\ |x|<\delta$ và $|f(x)-f(0)|\geq\varepsilon$.
:::

:::exercise
Cho $f:\mathbb R\to\mathbb R$, $f(x)=x^2-2x$. Tìm nghịch ảnh $f^{-1}([0;1])$.

::hint
**Kiến thức:** $f^{-1}(B)=\{x: f(x)\in B\}$; ở đây là giải hệ hai bất phương trình.

**Các bước:**
1. Giải $x^2-2x\geq0$.
2. Giải $x^2-2x\leq1$, rồi lấy giao.

::solution
$x^2-2x\geq0$ khi $x\leq0$ hoặc $x\geq2$. $x^2-2x-1\leq0$ khi $1-\sqrt2\leq x\leq1+\sqrt2$. Lấy giao hai điều kiện được hai đoạn.

**Đáp số.** $f^{-1}([0;1])=\left[1-\sqrt2;0\right]\cup\left[2;1+\sqrt2\right]$.
:::

:::exercise Vận dụng
Một trường đại học có $5000$ sinh viên năm nhất. Phòng đào tạo muốn cấp cho mỗi bạn một mã gồm $1$ chữ cái in hoa (trong $26$ chữ cái) theo sau là $2$ chữ số, sao cho hai bạn khác nhau có hai mã khác nhau. Việc này có làm được không? Nếu không, hãy đề xuất một kiểu mã đủ dùng.

::hint
**Kiến thức:** gán mã khác nhau cho mỗi người chính là một đơn ánh từ tập sinh viên vào tập mã; đơn ánh giữa hai tập hữu hạn chỉ có khi tập nguồn không nhiều phần tử hơn tập đích.

**Gợi ý các bước:**
1. Đếm số mã có thể có.
2. So sánh với $5000$.

::solution
Việc cấp mã là một ánh xạ $f$ từ tập $S$ gồm $5000$ sinh viên vào tập $M$ các mã. Yêu cầu hai bạn khác nhau có hai mã khác nhau nghĩa là $f$ phải là đơn ánh.

Theo quy tắc nhân, số mã gồm $1$ chữ cái và $2$ chữ số là $26\cdot10\cdot10=2600$.

Nếu $f$ là đơn ánh thì $5000$ sinh viên có $5000$ mã khác nhau, nên tập $M$ phải có ít nhất $5000$ phần tử. Nhưng $M$ chỉ có $2600$ phần tử, nên không có đơn ánh nào từ $S$ vào $M$.

Nếu dùng $2$ chữ cái và $2$ chữ số thì có $26^2\cdot10^2=67600$ mã, nhiều hơn $5000$, nên cấp được mã riêng cho từng bạn.

Vậy kiểu mã "1 chữ cái + 2 chữ số" không đủ; kiểu "2 chữ cái + 2 chữ số" (67600 mã) là đủ dùng.

**Đáp số.** Không làm được ($2600<5000$); dùng $2$ chữ cái và $2$ chữ số.
:::

:::exercise Thử thách
Cho $f: X\to Y$ và $g: Y\to Z$.

a) Chứng minh rằng nếu $g\circ f$ là đơn ánh thì $f$ là đơn ánh.

b) Cho một ví dụ trong đó $g\circ f$ là đơn ánh nhưng $g$ không phải đơn ánh.

::hint
**Kiến thức:** định nghĩa đơn ánh: $f(x_1)=f(x_2)\Rightarrow x_1=x_2$.

**Gợi ý các bước:**
1. Giả sử $f(x_1)=f(x_2)$ rồi tác động $g$ vào hai vế.
2. Thử $f(x)=e^x$ và $g(x)=x^2$ trên $\mathbb{R}$.

::solution
a) Giả sử $x_1, x_2\in X$ thoả mãn $f(x_1)=f(x_2)$. Tác động $g$ vào hai vế, ta được
$$(g\circ f)(x_1)=g\big(f(x_1)\big)=g\big(f(x_2)\big)=(g\circ f)(x_2).$$

Vì $g\circ f$ là đơn ánh nên $x_1=x_2$. Do đó $f$ là đơn ánh.

b) Xét $f:\mathbb{R}\to\mathbb{R}$, $f(x)=e^x$ và $g:\mathbb{R}\to\mathbb{R}$, $g(y)=y^2$. Ta có $(g\circ f)(x)=e^{2x}$. Hàm $e^{2x}$ đồng biến trên $\mathbb{R}$ nên $g\circ f$ là đơn ánh.

Tuy nhiên $g(1)=g(-1)=1$ nên $g$ không phải đơn ánh. Lí do là $g$ chỉ "gặp" các giá trị dương của $f$, nên điểm $-1$ không bao giờ được dùng đến.

Vậy mệnh đề ở câu a) đúng, và ví dụ ở câu b) cho thấy không thể kết luận gì về tính đơn ánh của $g$.

**Đáp số.** a) Đã chứng minh; b) $f(x)=e^x$, $g(y)=y^2$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Phủ định của mệnh đề "$\exists x\in\mathbb{R},\ x^2<0$" là
A. $\exists x\in\mathbb{R},\ x^2\ge0$.
B. $\forall x\in\mathbb{R},\ x^2\ge0$.
C. $\forall x\in\mathbb{R},\ x^2<0$.
D. $\exists x\in\mathbb{R},\ x^2>0$.
::key B
Đổi $\exists$ thành $\forall$ và phủ định $x^2<0$ thành $x^2\ge0$. Phương án A chỉ phủ định điều kiện mà quên đổi lượng từ.

::mc NB
Mệnh đề phản đảo của mệnh đề $P\Rightarrow Q$ là
A. $Q\Rightarrow P$.
B. $\overline{P}\Rightarrow\overline{Q}$.
C. $P\Rightarrow\overline{Q}$.
D. $\overline{Q}\Rightarrow\overline{P}$.
::key D
Phản đảo là $\overline{Q}\Rightarrow\overline{P}$ và cùng tính đúng sai với $P\Rightarrow Q$. Phương án A là mệnh đề đảo, phương án B là phủ định hai vế mà không đổi chỗ.

::mc TH
Cho $A=(-2; 3]$ và $B=[0; 5)$. Tập $A\setminus B$ là
A. $(-2; 0]$.
B. $[3; 5)$.
C. $(-2; 0)$.
D. $(-2; 5)$.
::key C
Bỏ khỏi $A$ các số từ $0$ trở lên; số $0$ thuộc $B$ nên bị bỏ, do đó $A\setminus B=(-2; 0)$.

::mc VD
Ánh xạ nào sau đây là song ánh từ $\mathbb{R}$ lên $\mathbb{R}$?
A. $f(x)=x^3+1$.
B. $f(x)=x^2$.
C. $f(x)=e^x$.
D. $f(x)=\sin x$.
::key A
Phương trình $x^3+1=y$ luôn có đúng một nghiệm $x=\sqrt[3]{y-1}$. Hàm $x^2$ và $\sin x$ không đơn ánh; hàm $e^x$ không nhận giá trị âm nên không toàn ánh.

::tf TH TH TH VD
Cho ánh xạ $f:\mathbb{R}\to\mathbb{R}$, $f(x)=x^2+1$. Xét tính đúng sai của các mệnh đề sau:
a) $f$ là đơn ánh.
b) $f(\mathbb{R})=[1; +\infty)$.
c) $f^{-1}(\{5\})=\{2\}$.
d) Ánh xạ $g:[0; +\infty)\to[1; +\infty)$, $g(x)=x^2+1$ là song ánh.
::key S Đ S Đ
a) Sai: $f(1)=f(-1)=2$. b) Đúng: $x^2+1\ge1$ và mọi $y\ge1$ đều bằng $f\big(\sqrt{y-1}\big)$. c) Sai: $x^2+1=5$ có hai nghiệm, nên $f^{-1}(\{5\})=\{-2; 2\}$. d) Đúng: với mỗi $y\ge1$ có đúng một $x=\sqrt{y-1}\ge0$.

::sa VD
Có bao nhiêu đơn ánh từ tập $\{1; 2; 3\}$ vào tập $\{a; b; c; d\}$?
::key 24
Phần tử $1$ có $4$ cách chọn ảnh, phần tử $2$ còn $3$ cách, phần tử $3$ còn $2$ cách, nên có $4\cdot3\cdot2=24$ đơn ánh.

::sa VD
Lớp có $30$ sinh viên, mỗi bạn đăng kí đúng một trong $4$ câu lạc bộ học thuật. Chắc chắn có ít nhất một câu lạc bộ có ít nhất bao nhiêu bạn đăng kí?
::key 8
Nếu mỗi câu lạc bộ có nhiều nhất $7$ bạn thì cả lớp có nhiều nhất $4\cdot7=28<30$ bạn, vô lí. Với $8,8,7,7$ thì đủ $30$ bạn, nên con số chắc chắn là $8$.
:::
