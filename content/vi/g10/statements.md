---
title: Mệnh đề
description: Học khái niệm mệnh đề, phủ định, kéo theo, tương đương, điều kiện cần và đủ, kí hiệu ∀ và ∃, cùng cách bác bỏ một khẳng định bằng phản ví dụ.
minutes: 20
---

:::goals
- Nhận biết một câu có phải là mệnh đề hay không và xác định tính đúng, sai của nó.
- Lập được mệnh đề phủ định, mệnh đề kéo theo, mệnh đề đảo và mệnh đề tương đương.
- Dùng đúng các cụm "điều kiện cần", "điều kiện đủ", "điều kiện cần và đủ".
- Đọc và phủ định được mệnh đề có kí hiệu $\forall$, $\exists$; bác bỏ một khẳng định bằng phản ví dụ.
:::

:::guess
Câu "Mọi số lẻ lớn hơn $1$ đều là số nguyên tố" sai. Theo bạn, cần bao nhiêu ví dụ để chứng tỏ nó sai: một, mười, hay phải thử hết mọi số lẻ?
::reveal
Chỉ cần **một** ví dụ: $9=3\cdot 3$ là số lẻ lớn hơn $1$ nhưng không phải số nguyên tố. Một câu nói về "mọi" số chỉ cần một phản ví dụ là đổ. Ngược lại, muốn chứng tỏ nó đúng thì thử bao nhiêu ví dụ cũng chưa đủ. Bài này giải thích vì sao.
:::

Bạn An đưa ra một khẳng định: "Với mọi số tự nhiên $n$, số $n^2-n+11$ là số nguyên tố." An thử $n=0, 1, 2, 3, 4, 5$ và được $11, 11, 13, 17, 23, 31$, toàn là số nguyên tố. An có được phép kết luận khẳng định của mình là đúng không?

Sáu lần thử, sáu lần đúng, nghe rất thuyết phục. Nhưng khẳng định của An nói về **mọi** số tự nhiên, mà số tự nhiên thì nhiều vô kể. Vậy cần bao nhiêu bằng chứng mới đủ để tin một câu như thế, và cần bao nhiêu để bác bỏ nó? Muốn trả lời rõ ràng, trước hết ta phải nói cho thật chính xác thế nào là một câu "đúng" hay "sai". Cách nghĩ chính xác này sẽ theo bạn suốt môn Toán, vì mọi định lí đều là những câu như vậy.

## Mệnh đề là gì?

Ta bắt đầu bằng một việc rất đời thường. Bạn đọc bốn câu sau và tự hỏi: câu nào ta có thể trả lời "đúng" hoặc "sai"?

| Câu | Đúng hay sai? |
|---|---|
| "$2^{10}=1024$." | Đúng, vì $2^{10}=1024$. |
| "$51$ là số nguyên tố." | Sai, vì $51=3\cdot17$. |
| "Hôm nay có kiểm tra không?" | Không trả lời được: đây là câu hỏi. |
| "$2x-1=7$." | Chưa trả lời được: còn tuỳ $x$. |

Hai câu đầu có một giá trị đúng sai rõ ràng. Câu thứ ba chỉ hỏi, không khẳng định điều gì cả. Câu thứ tư thì lửng lơ: đúng khi $x=4$, sai khi $x=0$. Cách ta vừa phân loại chính là định nghĩa dưới đây, chỉ là được nói gọn lại.

:::definition Mệnh đề
**Mệnh đề** là một câu khẳng định hoặc **đúng** hoặc **sai**, không thể vừa đúng vừa sai.

Một câu chứa biến, chưa có giá trị đúng sai nhưng trở thành mệnh đề khi biến nhận một giá trị cụ thể, gọi là **mệnh đề chứa biến**. Ta kí hiệu nó là $P(x)$, $Q(n)$, ...
:::

Với $P(x)$: "$2x-1=7$", ta có $P(4)$ là mệnh đề đúng còn $P(0)$ là mệnh đề sai. Câu hỏi, câu cảm thán, câu mệnh lệnh không phải là mệnh đề.

:::example Có phải mệnh đề không?
Câu nào dưới đây là mệnh đề? Với mỗi mệnh đề, cho biết nó đúng hay sai.

(a) $91$ chia hết cho $7$. (b) $3^4<80$. (c) Hãy đóng cửa sổ lại. (d) $x^2=16$. (e) Việt Nam có biên giới đất liền với Trung Quốc.

**Lời giải.** Với mỗi câu, ta hỏi nó có khẳng định một điều đúng hoặc sai hay không.

- (a) Là mệnh đề đúng, vì $91=7\cdot13$.
- (b) Là mệnh đề sai, vì $3^4=81>80$.
- (c) Là câu mệnh lệnh nên không phải mệnh đề.
- (d) Là mệnh đề chứa biến: đúng khi $x=4$, sai khi $x=1$.
- (e) Là mệnh đề đúng.

Vậy (a), (b), (e) là mệnh đề; (d) là mệnh đề chứa biến; (c) không phải mệnh đề.
:::

## Mệnh đề phủ định

Mỗi mệnh đề có một "mặt trái" nói điều ngược lại, và hai mặt ấy không bao giờ cùng đúng. **Mệnh đề phủ định** của $P$, kí hiệu $\overline{P}$, đúng khi $P$ sai và sai khi $P$ đúng.

| $P$ | $\overline{P}$ |
|---|---|
| đúng | sai |
| sai | đúng |

Thường ta lập $\overline{P}$ bằng cách thêm (hoặc bớt) chữ "không" trước vị ngữ. Với một bất đẳng thức thì cần tỉnh táo hơn một chút: phủ định của $>$ là $\le$, chứ không phải $<$, vì "không lớn hơn" còn gồm cả trường hợp bằng nhau. Tương tự, phủ định của $\ge$ là $<$.

:::example Lập mệnh đề phủ định
Viết mệnh đề phủ định của mỗi mệnh đề và cho biết mệnh đề nào trong hai mệnh đề là đúng.

(a) $P$: "$\sqrt{3}$ là số vô tỉ." (b) $Q$: "$2^5\ge 33$." (c) $R$: "Mọi học sinh lớp 10A đều có xe đạp."

**Lời giải.** Ta nói điều ngược lại, rồi xét xem mệnh đề gốc đúng hay sai.

- (a) $\overline{P}$: "$\sqrt{3}$ không phải là số vô tỉ." $P$ đúng nên $\overline{P}$ sai.
- (b) Phủ định của "$\ge$" là "$<$", nên $\overline{Q}$: "$2^5<33$". Vì $2^5=32<33$ nên $Q$ sai và $\overline{Q}$ đúng.
- (c) $R$ sai khi chỉ cần **một** bạn không có xe đạp, nên $\overline{R}$: "Có ít nhất một học sinh lớp 10A không có xe đạp."

Vậy $\overline{P}$ sai, $\overline{Q}$ đúng; còn $R$ hay $\overline{R}$ đúng thì phải hỏi lớp 10A.
:::

Câu (c) đáng để dừng lại một chút. Phủ định của "mọi bạn đều có" không phải là "không bạn nào có", mà chỉ là "có ít nhất một bạn không có". Nhiều bạn hay nhầm chỗ này, và ta sẽ quay lại nó ở mục kí hiệu $\forall$, $\exists$.

## Mệnh đề kéo theo và mệnh đề đảo

Câu "nếu ... thì ..." là kiểu câu ta gặp nhiều nhất trong toán, vì định lí nào cũng có dạng đó. Để hiểu khi nào nó đúng, hãy nghĩ đến một lời hứa: "Nếu bạn đạt từ $8$ điểm trở lên thì cô thưởng một quyển sách." Lời hứa bị phá vỡ chỉ trong một trường hợp: bạn đạt $8$ điểm trở lên mà không được thưởng. Nếu bạn đạt $6$ điểm, lời hứa không nói gì, nên dù có thưởng hay không thì cô cũng không thất hứa.

:::definition Mệnh đề kéo theo
Mệnh đề "nếu $P$ thì $Q$", kí hiệu $P \Rightarrow Q$, **chỉ sai khi $P$ đúng và $Q$ sai**. Các trường hợp còn lại đều đúng.

| $P$ | $Q$ | $P \Rightarrow Q$ |
|---|---|---|
| đúng | đúng | đúng |
| đúng | sai | sai |
| sai | đúng | đúng |
| sai | sai | đúng |

**Mệnh đề đảo** của $P \Rightarrow Q$ là $Q \Rightarrow P$.
:::

Chỗ dễ trượt chân là ở đây: một mệnh đề kéo theo đúng hoàn toàn có thể có mệnh đề đảo sai. Đảo hai vế của một câu đúng không có nghĩa là được một câu đúng, như ví dụ sau cho thấy.

:::example Mệnh đề kéo theo và mệnh đề đảo
Với số thực $a$, xét mệnh đề "Nếu $a>3$ thì $a^2>9$". Mệnh đề này có đúng không? Phát biểu và xét tính đúng sai của mệnh đề đảo.

**Lời giải.** Để kiểm tra $P\Rightarrow Q$, ta giả sử $P$ đúng và xem $Q$ có bắt buộc đúng không. Nhân hai vế của $a>3$ với số dương $a$ rồi dùng $3a>9$:

$$a>3 \Rightarrow a^2>3a>9.$$

Mệnh đề đảo là "Nếu $a^2>9$ thì $a>3$". Lấy $a=-4$:

$$(-4)^2=16>9 \quad\text{nhưng}\quad -4<3.$$

Vậy mệnh đề "Nếu $a>3$ thì $a^2>9$" đúng, còn mệnh đề đảo của nó sai: với $a=-4$, giả thiết $a^2>9$ đúng nhưng kết luận $a>3$ sai.

![Các số lớn hơn 3 đều có bình phương lớn hơn 9. Số âm 4 thuộc nhánh nhỏ hơn âm 3, có bình phương bằng 16 và bác bỏ mệnh đề đảo.](/assets/img/lesson-figures/statements.svg)

:::

### Điều kiện cần, điều kiện đủ và mệnh đề tương đương

Hai cụm "điều kiện cần", "điều kiện đủ" xuất hiện rất nhiều trong đề thi, và nghe thì dễ lẫn. Cách nhớ đơn giản nhất là bám vào chiều mũi tên. Khi $P \Rightarrow Q$ đúng, ta nói:
- $P$ là **điều kiện đủ** để có $Q$: biết $P$ là đủ để chắc chắn có $Q$;
- $Q$ là **điều kiện cần** để có $P$: không có $Q$ thì không thể có $P$.

:::definition Mệnh đề tương đương
Nếu cả $P \Rightarrow Q$ và $Q \Rightarrow P$ đều đúng thì ta có mệnh đề tương đương $P \Leftrightarrow Q$, đọc là "$P$ khi và chỉ khi $Q$". Khi đó $P$ là **điều kiện cần và đủ** để có $Q$. Mệnh đề $P \Leftrightarrow Q$ đúng khi $P$ và $Q$ cùng đúng hoặc cùng sai.
:::

Vì vậy, muốn biết $P$ là điều kiện gì của $Q$, bạn luôn xét **cả hai chiều**, mỗi chiều một lần, đừng để chiều này "kéo" chiều kia theo.

:::example Điều kiện cần hay đủ?
(a) Cho $P$: "Tứ giác $ABCD$ là hình chữ nhật", $Q$: "Tứ giác $ABCD$ có hai đường chéo bằng nhau". $P$ là điều kiện gì của $Q$?

(b) Cho tam giác $ABC$. Xét $P$: "Tam giác $ABC$ vuông tại $A$", $Q$: "$BC^2=AB^2+AC^2$".

**Lời giải.** Ta kiểm tra lần lượt $P\Rightarrow Q$ và $Q\Rightarrow P$.

- (a) $P\Rightarrow Q$ đúng: hình chữ nhật có hai đường chéo bằng nhau. $Q\Rightarrow P$ sai: hình thang cân có hai đường chéo bằng nhau nhưng không phải hình chữ nhật.
- (b) $P\Rightarrow Q$ đúng theo định lí Pythagore. $Q\Rightarrow P$ đúng theo định lí Pythagore đảo.

Vậy ở (a), "là hình chữ nhật" là điều kiện **đủ** (nhưng không cần) để có hai đường chéo bằng nhau; ở (b), $P\Leftrightarrow Q$ đúng nên "vuông tại $A$" là điều kiện **cần và đủ** để $BC^2=AB^2+AC^2$.
:::

## Kí hiệu "với mọi" và "tồn tại"

Trong toán ta hay phải nói "với mọi số ..." hoặc "có một số ...". Hai cụm này dùng thường đến mức người ta đặt cho chúng hai kí hiệu riêng.

- $\forall$ đọc là "với mọi". Mệnh đề $\forall x \in X,\ P(x)$ nói rằng $P(x)$ đúng với **mọi** $x$ thuộc $X$.
- $\exists$ đọc là "tồn tại". Mệnh đề $\exists x \in X,\ P(x)$ nói rằng có **ít nhất một** $x$ thuộc $X$ làm $P(x)$ đúng.

:::theorem Quy tắc phủ định
$$\overline{\forall x \in X,\ P(x)} \ \text{ là } \ \exists x \in X,\ \overline{P(x)}$$
$$\overline{\exists x \in X,\ P(x)} \ \text{ là } \ \forall x \in X,\ \overline{P(x)}$$
:::

**Vì sao?** Bạn cứ nghĩ đến lớp học: câu "mọi bạn đều đi học" sai ngay khi có một bạn vắng. Tổng quát, câu "mọi $x$ đều có tính chất $P$" sai đúng khi có ít nhất một $x$ không có tính chất đó. Câu "có một $x$ có tính chất $P$" sai đúng khi không $x$ nào có tính chất đó, tức là mọi $x$ đều không có tính chất $P$. Nói gọn: đổi $\forall$ thành $\exists$ (hoặc ngược lại) và phủ định tính chất.

:::example Đúng hay sai, và phủ định
Xét tính đúng sai rồi lập mệnh đề phủ định của mỗi mệnh đề.

(a) $A$: "$\forall x\in\mathbb{R},\ x^2-4x+5>0$". (b) $B$: "$\exists n\in\mathbb{N},\ n^2=2n$". (c) $C$: "$\forall n\in\mathbb{N},\ 2^n>n^2$".

**Lời giải.** Mệnh đề "với mọi" cần một lí do chung; mệnh đề "tồn tại" chỉ cần một ví dụ.

- (a) Viết thành tổng của một bình phương và một số dương:
$$x^2-4x+5=(x-2)^2+1\ge 1>0.$$
Vậy $A$ đúng. $\overline{A}$: "$\exists x\in\mathbb{R},\ x^2-4x+5\le 0$".
- (b) Với $n=2$ ta có $2^2=4=2\cdot2$, nên $B$ đúng. $\overline{B}$: "$\forall n\in\mathbb{N},\ n^2\ne 2n$".
- (c) Với $n=2$ ta có $2^2=4$ và $2^2=4$, nên $2^n>n^2$ sai. Vậy $C$ sai. $\overline{C}$: "$\exists n\in\mathbb{N},\ 2^n\le n^2$".

Vậy $A$ và $B$ đúng, $C$ sai (nên $\overline{C}$ đúng).
:::

## Bác bỏ bằng phản ví dụ

Có một sự không cân bằng thú vị ở đây. Để chứng tỏ "$\forall x,\ P(x)$" sai, chỉ cần **một** giá trị $x$ làm $P(x)$ sai. Giá trị đó gọi là **phản ví dụ**. Ngược lại, dù thử bao nhiêu ví dụ đúng cũng không chứng minh được một mệnh đề "với mọi" (trừ khi tập $X$ hữu hạn và ta thử hết). Giờ ta đã đủ hiểu biết để trả lời câu hỏi của bạn An.

:::example Khẳng định của bạn An
Khẳng định: "Với mọi số tự nhiên $n$, số $n^2-n+11$ là số nguyên tố." Khẳng định này đúng hay sai?

**Lời giải.**

*Hiểu đề.* Đây là mệnh đề "với mọi". Muốn bác bỏ, ta cần một số $n$ làm $n^2-n+11$ không phải số nguyên tố.

*Tìm cách giải.* Số hạng $11$ gợi ý chọn $n=11$, vì khi đó mọi số hạng đều chia hết cho $11$.

*Giải.* Thay $n=11$:
$$11^2-11+11=121=11\cdot 11.$$
Số $121$ có ước $11$ khác $1$ và khác $121$, nên không phải số nguyên tố.

*Nhìn lại.* Với $n=0, 1, \dots, 10$ ta đều được số nguyên tố ($11, 11, 13, 17, 23, 31, 41, 53, 67, 83, 101$), vậy mà khẳng định vẫn sai. Đúng với $11$ trường hợp không có nghĩa là đúng với mọi trường hợp.

Vậy khẳng định của An sai, và $n=11$ là một phản ví dụ.
:::

:::warning Những sai lầm thường gặp
Những lỗi dưới đây rất "người": chúng đến từ cách ta vẫn nói hằng ngày. Trong toán, ta cần nói chính xác hơn một chút.
- **Phủ định sai dấu.** Viết phủ định của "$x>2$" là "$x<2$". Sai vì bỏ sót $x=2$. Đúng: phủ định của "$x>2$" là "$x\le 2$".
- **Phủ định "mọi" thành "không ai".** Viết phủ định của "Mọi bạn đều đi học" là "Không bạn nào đi học". Sai vì chỉ cần một bạn vắng là câu gốc đã sai. Đúng: "Có ít nhất một bạn không đi học".
- **Nhầm mệnh đề với mệnh đề đảo.** Từ "Nếu $a>3$ thì $a^2>9$" đúng mà suy ra "Nếu $a^2>9$ thì $a>3$" đúng. Sai: $a=-4$. Mỗi chiều phải được kiểm tra riêng.
- **Chứng minh bằng vài ví dụ.** "Đúng với $5$ số nên đúng với mọi số" không phải là chứng minh; khẳng định của An là ví dụ.
:::

## Thuật ngữ

:::terms
- mệnh đề | statement
- mệnh đề chứa biến | statement with a variable
- mệnh đề phủ định | negation
- mệnh đề kéo theo | implication
- mệnh đề đảo | converse
- mệnh đề tương đương | equivalence
- điều kiện cần | necessary condition
- điều kiện đủ | sufficient condition
- kí hiệu lượng từ | quantifier
- phản ví dụ | counter-example
:::

## Tóm tắt

- **Mệnh đề**: câu hoặc đúng hoặc sai. Câu chứa biến thành mệnh đề khi biến có giá trị cụ thể.
- **Phủ định** $\overline{P}$: đúng khi $P$ sai. Phủ định của $>$ là $\le$, của $\ge$ là $<$.
- **Kéo theo** $P\Rightarrow Q$: chỉ sai khi $P$ đúng, $Q$ sai. Mệnh đề đảo $Q\Rightarrow P$ phải xét riêng.
- $P\Rightarrow Q$ đúng: $P$ là điều kiện **đủ** của $Q$, $Q$ là điều kiện **cần** của $P$. Cả hai chiều đúng: $P\Leftrightarrow Q$, điều kiện **cần và đủ**.
- $\overline{\forall x,\ P(x)}$ là $\exists x,\ \overline{P(x)}$; $\overline{\exists x,\ P(x)}$ là $\forall x,\ \overline{P(x)}$.
- Một phản ví dụ đủ để bác bỏ mệnh đề "với mọi"; vài ví dụ không đủ để chứng minh nó.

Trở lại với An: mười một lần thử đúng vẫn không cứu được khẳng định, vì chỉ một số $n=11$ đã đủ bác bỏ nó. Lần sau gặp câu nói về "mọi" số, bạn hãy nhớ: muốn tin thì cần một lí do chung, muốn bác thì chỉ cần một phản ví dụ.

## Luyện tập

**Gợi ý cho bài đầu.** Câu nào có thể xác định được là đúng hay sai?

:::exercise
Câu nào dưới đây là mệnh đề? Nếu là mệnh đề thì đúng hay sai?

(a) $221$ là số nguyên tố. (b) $x-3>0$. (c) Bài này hay quá! (d) $\sqrt{49}=7$.

::hint
**Kiến thức:** mệnh đề là câu khẳng định hoặc đúng hoặc sai; câu chứa biến chưa phải là mệnh đề.

**Gợi ý các bước:**
1. Loại các câu hỏi, câu cảm thán, câu mệnh lệnh.
2. Với câu còn lại, kiểm tra xem nó có phụ thuộc vào biến không.
3. Tính để biết đúng hay sai.

::solution
Một câu khẳng định được gọi là mệnh đề nếu nó hoặc đúng hoặc sai (không thể vừa đúng vừa sai, cũng không thể thiếu cả hai).

a) Câu "$221$ là số nguyên tố" là một khẳng định có thể xét đúng sai nên là mệnh đề. Ta có $221=13\cdot17$, tức là $221$ có ước $13$ khác $1$ và khác $221$, nên $221$ không phải số nguyên tố. Đây là mệnh đề sai.

b) Câu "$x-3>0$" có chứa biến $x$ nên tính đúng sai phụ thuộc vào giá trị của $x$: với $x=5$ ta có $2>0$ (đúng), với $x=0$ ta có $-3>0$ (sai). Do đó nó chưa phải là mệnh đề; đây là mệnh đề chứa biến.

c) Câu "Bài này hay quá!" là câu cảm thán, không khẳng định một sự việc có thể xét đúng sai nên không phải là mệnh đề.

d) Câu "$\sqrt{49}=7$" là một khẳng định có thể xét đúng sai nên là mệnh đề. Vì $7^2=49$ và $7>0$ nên $\sqrt{49}=7$. Đây là mệnh đề đúng.

Vậy a) là mệnh đề sai; b) là mệnh đề chứa biến; c) không phải là mệnh đề; d) là mệnh đề đúng.

**Đáp số.** (a) mệnh đề sai; (b) mệnh đề chứa biến; (c) không phải mệnh đề; (d) mệnh đề đúng.
:::

:::exercise
Lập mệnh đề phủ định của mỗi mệnh đề sau và cho biết mệnh đề nào trong hai mệnh đề là đúng.

(a) "$2023$ chia hết cho $7$." (b) "$\pi<3{,}14$." (c) "$-3>-5$."

::hint
**Kiến thức:** $\overline{P}$ đúng khi $P$ sai. Phủ định của $<$ là $\ge$, của $>$ là $\le$.

**Gợi ý các bước:**
1. Viết câu nói điều ngược lại.
2. Xét tính đúng sai của mệnh đề gốc.

::solution
Phủ định của một mệnh đề có giá trị đúng sai ngược với mệnh đề đó: mệnh đề gốc đúng thì phủ định sai, và ngược lại.

a) Mệnh đề phủ định là "$2023$ không chia hết cho $7$". Vì $2023=7\cdot289$ nên $2023$ chia hết cho $7$; do đó mệnh đề gốc đúng và mệnh đề phủ định sai.

b) Mệnh đề phủ định là "$\pi\ge3{,}14$". Vì $\pi\approx3{,}1416>3{,}14$ nên mệnh đề gốc "$\pi<3{,}14$" sai và mệnh đề phủ định đúng.

c) Mệnh đề phủ định là "$-3\le-5$". Vì $-3-(-5)=2>0$ nên $-3>-5$; do đó mệnh đề gốc đúng và mệnh đề phủ định sai.

Vậy mệnh đề đúng là: mệnh đề gốc ở a), mệnh đề phủ định ở b), mệnh đề gốc ở c).

**Đáp số.** Đúng là: (a) mệnh đề gốc; (b) mệnh đề phủ định; (c) mệnh đề gốc.
:::

:::exercise
Cho mệnh đề "Nếu tứ giác $ABCD$ là hình thoi thì hai đường chéo của nó vuông góc với nhau." Mệnh đề này có đúng không? Phát biểu mệnh đề đảo và xét tính đúng sai của nó.

::hint
**Kiến thức:** mệnh đề đảo của $P\Rightarrow Q$ là $Q\Rightarrow P$; để bác bỏ một mệnh đề kéo theo, tìm một trường hợp $P$ đúng mà $Q$ sai.

**Gợi ý các bước:**
1. Nhớ lại tính chất đường chéo của hình thoi.
2. Tìm một tứ giác có hai đường chéo vuông góc nhưng không phải hình thoi.

::solution
Mệnh đề đã cho có dạng "Nếu $P$ thì $Q$" với $P$: "tứ giác $ABCD$ là hình thoi" và $Q$: "hai đường chéo của $ABCD$ vuông góc với nhau".

Xét mệnh đề đã cho. Nếu $ABCD$ là hình thoi thì $AB=BC=CD=DA$. Khi đó $A$ và $C$ cùng cách đều hai điểm $B$, $D$ (vì $AB=AD$ và $CB=CD$), nên đường thẳng $AC$ là đường trung trực của đoạn $BD$. Suy ra $AC\perp BD$. Vậy mệnh đề đã cho là mệnh đề đúng.

Mệnh đề đảo là "Nếu tứ giác $ABCD$ có hai đường chéo vuông góc thì nó là hình thoi."

Xét mệnh đề đảo. Lấy tứ giác $ABCD$ có $AB=AD=2$ và $CB=CD=5$ (hình "cánh diều"). Vì $A$, $C$ cùng cách đều $B$, $D$ nên $AC\perp BD$, tức là hai đường chéo vuông góc. Tuy nhiên $AB=2\ne5=CB$ nên bốn cạnh không bằng nhau và tứ giác này không phải hình thoi (chỉ một đường chéo là $AC$ đi qua trung điểm của đường chéo kia). Đây là một phản ví dụ, nên mệnh đề đảo sai.

Vậy mệnh đề đã cho đúng, còn mệnh đề đảo sai.

**Đáp số.** Mệnh đề đúng; mệnh đề đảo sai.
:::

:::exercise
Điền "cần", "đủ" hoặc "cần và đủ" vào chỗ trống.

(a) "$n$ chia hết cho $6$" là điều kiện ... để "$n$ chia hết cho $3$".
(b) "$x^2>4$" là điều kiện ... để "$x>2$".
(c) "Tam giác có hai góc bằng nhau" là điều kiện ... để "tam giác đó cân".

::hint
**Kiến thức:** nếu $P\Rightarrow Q$ đúng thì $P$ là điều kiện đủ của $Q$ và $Q$ là điều kiện cần của $P$.

**Gợi ý các bước:**
1. Với mỗi câu, kiểm tra chiều "điều kiện $\Rightarrow$ kết luận".
2. Kiểm tra cả chiều ngược lại.

::solution
(a) $6\mid n\Rightarrow 3\mid n$ đúng; chiều ngược lại sai ($n=3$). Vậy là điều kiện **đủ**.

(b) $x>2\Rightarrow x^2>4$ đúng; $x^2>4\Rightarrow x>2$ sai ($x=-3$). Vậy "$x^2>4$" là điều kiện **cần** để "$x>2$".

(c) Tam giác có hai góc bằng nhau khi và chỉ khi nó cân, nên là điều kiện **cần và đủ**.

**Đáp số.** (a) đủ; (b) cần; (c) cần và đủ.
:::

:::exercise
Lập mệnh đề phủ định của $A$: "$\forall x\in\mathbb{R},\ x^2+x+1>0$" và cho biết $A$ hay $\overline{A}$ đúng.

::hint
**Kiến thức:** phủ định của "$\forall x,\ P(x)$" là "$\exists x,\ \overline{P(x)}$".

**Gợi ý các bước:**
1. Đổi $\forall$ thành $\exists$ và $>$ thành $\le$.
2. Viết $x^2+x+1$ thành một bình phương cộng một số.

::solution
Phủ định của mệnh đề "$\forall x\in\mathbb{R},\ P(x)$" là "$\exists x\in\mathbb{R},\ \overline{P(x)}$". Phủ định của "$x^2+x+1>0$" là "$x^2+x+1\le0$". Do đó
$$\overline{A}:\ "\exists x\in\mathbb{R},\ x^2+x+1\le0".$$

Để xét tính đúng sai, ta biến đổi bằng cách viết thành bình phương một tổng:
$$x^2+x+1=\left(x+\frac12\right)^2+\frac34.$$

Vì $\left(x+\dfrac12\right)^2\ge0$ với mọi $x$ nên $x^2+x+1\ge\dfrac34>0$ với mọi $x\in\mathbb{R}$. Do đó $A$ đúng, và không tồn tại $x$ nào để $x^2+x+1\le0$, tức là $\overline{A}$ sai.

Vậy $A$ đúng, $\overline{A}$ sai.

**Đáp số.** $A$ đúng, $\overline{A}$ sai.
:::

:::exercise
Cho mệnh đề $A$: "$\exists n\in\mathbb{N},\ n^2+1$ chia hết cho $3$". Mỗi khẳng định sau đúng hay sai?

a) $A$ là mệnh đề sai.
b) Mệnh đề phủ định của $A$ là "$\exists n\in\mathbb{N},\ n^2+1$ không chia hết cho $3$".
c) Với mệnh đề chứa biến $P(n)$: "$n^2+1$ chia hết cho $3$", mệnh đề $P(2)$ đúng.
d) Mệnh đề "$\exists n\in\mathbb{N},\ n^2+1$ chia hết cho $5$" là mệnh đề đúng.

::hint
**Kiến thức:** mọi số tự nhiên có dạng $3k$, $3k+1$ hoặc $3k+2$; phủ định của $\exists$ là $\forall$.

**Gợi ý các bước:**
1. Tính số dư của $n^2$ khi chia cho $3$ trong ba trường hợp.
2. Áp dụng quy tắc phủ định cho b).
3. Thử vài giá trị nhỏ của $n$ cho c) và d).

::solution
a) **Đúng.** Với $n=3k$ thì $n^2=9k^2$ chia hết cho $3$; với $n=3k\pm1$ thì $n^2=9k^2\pm6k+1$ chia $3$ dư $1$. Vậy $n^2+1$ chia $3$ dư $1$ hoặc $2$, không bao giờ chia hết cho $3$.

b) **Sai.** Phủ định đúng là "$\forall n\in\mathbb{N},\ n^2+1$ không chia hết cho $3$".

c) **Sai.** $P(2)$: $2^2+1=5$ không chia hết cho $3$.

d) **Đúng.** Với $n=2$: $2^2+1=5$ chia hết cho $5$.

**Đáp số.** a) Đúng; b) Sai; c) Sai; d) Đúng.
:::

:::exercise
Trong các số tự nhiên $n$ từ $1$ đến $20$, có bao nhiêu số làm cho mệnh đề $P(n)$: "$n^2-1$ chia hết cho $8$" là mệnh đề đúng?

::hint
**Kiến thức:** $n^2-1=(n-1)(n+1)$; tích của hai số chẵn liên tiếp chia hết cho $8$.

**Gợi ý các bước:**
1. Xét $n$ chẵn: $n^2-1$ chẵn hay lẻ?
2. Xét $n$ lẻ: $n-1$ và $n+1$ là hai số chẵn liên tiếp.
3. Đếm số $n$ lẻ từ $1$ đến $20$.

::solution
Ta có $n^2-1=(n-1)(n+1)$. Xét hai trường hợp theo tính chẵn lẻ của $n$.

Trường hợp $n$ chẵn: khi đó $n^2$ chẵn nên $n^2-1$ là số lẻ, không thể chia hết cho $8$. Vậy $P(n)$ sai.

Trường hợp $n$ lẻ: khi đó $n-1$ và $n+1$ là hai số chẵn liên tiếp. Trong hai số chẵn liên tiếp luôn có một số chia hết cho $4$, và số còn lại chia hết cho $2$. Do đó $(n-1)(n+1)$ chia hết cho $2\cdot4=8$. Vậy $P(n)$ đúng.

Như vậy $P(n)$ đúng khi và chỉ khi $n$ lẻ. Các số lẻ từ $1$ đến $20$ là $1$, $3$, $5$, $\dots$, $19$, gồm $10$ số.

Vậy có $10$ số tự nhiên $n$ từ $1$ đến $20$ làm cho $P(n)$ là mệnh đề đúng.

**Đáp số.** $10$.
:::

:::exercise
Nội quy của một trường ghi: "Nếu học sinh đến muộn quá $15$ phút thì phải lên phòng giám thị." Bốn bạn trong một buổi sáng:

| Bạn | Đến muộn | Lên phòng giám thị |
|---|---|---|
| An | $0$ phút | không |
| Bình | $10$ phút | có |
| Chi | $20$ phút | có |
| Dũng | $25$ phút | không |

Bạn nào vi phạm nội quy?

::hint
**Kiến thức:** $P\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai.

**Gợi ý các bước:**
1. Đặt $P$: "đến muộn quá $15$ phút", $Q$: "lên phòng giám thị".
2. Với mỗi bạn, xác định $P$, $Q$ đúng hay sai.
3. Tìm trường hợp $P$ đúng, $Q$ sai.

::solution
Gọi $P$ là mệnh đề "bạn đó đến muộn quá $15$ phút" và $Q$ là mệnh đề "bạn đó lên phòng giám thị". Nội quy có dạng mệnh đề kéo theo $P\Rightarrow Q$.

Mệnh đề $P\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai. Vì vậy một bạn vi phạm nội quy khi và chỉ khi bạn đó đến muộn quá $15$ phút mà không lên phòng giám thị. Ta xét từng bạn:

| Bạn | $P$ | $Q$ | $P\Rightarrow Q$ |
|---|---|---|---|
| An ($0$ phút, không lên) | sai | sai | đúng |
| Bình ($10$ phút, có lên) | sai | đúng | đúng |
| Chi ($20$ phút, có lên) | đúng | đúng | đúng |
| Dũng ($25$ phút, không lên) | đúng | sai | sai |

Bạn Bình đến muộn chưa quá $15$ phút nhưng vẫn tự giác lên phòng giám thị; nội quy không cấm điều này nên bạn không vi phạm.

Vậy chỉ có bạn Dũng vi phạm nội quy.

**Đáp số.** Chỉ bạn Dũng vi phạm nội quy.
:::

:::exercise
(Ôn tập lớp 9) Xét tính đúng sai và lập mệnh đề phủ định của mỗi mệnh đề.

(a) $P$: "Phương trình $x^2-6x+10=0$ có nghiệm thực."
(b) $Q$: "$\exists x\in\mathbb{R},\ x^2-7x+10<0$".

::hint
**Kiến thức:** phương trình $ax^2+2b'x+c=0$ có nghiệm thực khi và chỉ khi $\Delta'=b'^2-ac\ge 0$; mệnh đề "tồn tại" chỉ cần một ví dụ.

**Gợi ý các bước:**
1. Tính $\Delta'$ cho (a).
2. Với (b), thử một giá trị $x$ nằm giữa hai nghiệm $2$ và $5$ của $x^2-7x+10=0$.

::solution
a) Xét $P$: "Phương trình $x^2-6x+10=0$ có nghiệm thực". Phương trình có $b'=-3$, nên
$$\Delta'=(-3)^2-1\cdot10=9-10=-1<0.$$
Do đó phương trình vô nghiệm thực, nên $P$ là mệnh đề sai. Mệnh đề phủ định $\overline{P}$: "Phương trình $x^2-6x+10=0$ không có nghiệm thực" là mệnh đề đúng.

b) Xét $Q$: "$\exists x\in\mathbb{R},\ x^2-7x+10<0$". Để chứng tỏ $Q$ đúng, ta chỉ cần chỉ ra một giá trị $x$ thoả mãn. Với $x=3$ ta có $3^2-7\cdot3+10=9-21+10=-2<0$, nên $Q$ là mệnh đề đúng. Mệnh đề phủ định $\overline{Q}$: "$\forall x\in\mathbb{R},\ x^2-7x+10\ge0$" là mệnh đề sai, vì $x=3$ là một phản ví dụ.

Vậy $P$ sai, $\overline{P}$ đúng; $Q$ đúng, $\overline{Q}$ sai.

**Đáp số.** (a) $P$ sai, $\overline{P}$ đúng; (b) $Q$ đúng, $\overline{Q}$ sai.
:::

:::exercise Thử thách
Với số tự nhiên $n$, chứng minh mệnh đề "$n$ chia hết cho $3$ $\Leftrightarrow$ $n^2$ chia hết cho $3$" là đúng.

::hint
**Kiến thức:** $P\Leftrightarrow Q$ đúng khi cả $P\Rightarrow Q$ và $Q\Rightarrow P$ đúng. Để chứng minh $Q\Rightarrow P$, có thể chứng minh "nếu $P$ sai thì $Q$ sai".

**Gợi ý các bước:**
1. Chiều thuận: viết $n=3k$.
2. Chiều ngược: giả sử $n$ không chia hết cho $3$, tức $n=3k+1$ hoặc $n=3k+2$, rồi tính $n^2$.

::solution
($\Rightarrow$) Nếu $n=3k$ thì $n^2=9k^2=3\cdot3k^2$ chia hết cho $3$.

($\Leftarrow$) Nếu $n$ không chia hết cho $3$ thì
$$n=3k+1\Rightarrow n^2=3(3k^2+2k)+1,\qquad n=3k+2\Rightarrow n^2=3(3k^2+4k+1)+1,$$
nên $n^2$ chia $3$ dư $1$. Vậy nếu $n^2$ chia hết cho $3$ thì $n$ phải chia hết cho $3$.

**Đáp số.** Cả hai chiều đều đúng nên mệnh đề tương đương đúng.
:::

## Kiểm tra mini

:::warmup
? Câu "Hôm nay trời đẹp quá!" có phải là mệnh đề không?
= Không. Đây là câu cảm thán, không có tính đúng sai.
? Phủ định của mệnh đề "$5$ là số chẵn" là gì, và nó đúng hay sai?
= "$5$ không phải là số chẵn", một mệnh đề đúng.
? Phủ định của "$\forall x\in\mathbb R, x^2\ge 0$" là gì?
= "$\exists x\in\mathbb R, x^2<0$": đổi $\forall$ thành $\exists$ và phủ định phần sau.
:::

:::quiz
::mc NB
Câu nào sau đây là một mệnh đề?
A. $x+2>5$.
B. Hôm nay trời đẹp quá!
C. Số $15$ chia hết cho $4$.
D. Bạn đã làm bài tập chưa?
::key C
Câu C khẳng định một điều sai nên là mệnh đề (mệnh đề sai). Câu A còn phụ thuộc $x$ nên mới là mệnh đề chứa biến; B là câu cảm thán, D là câu hỏi.

::mc TH
Mệnh đề phủ định của mệnh đề "$\exists x\in\mathbb{R},\ x^2<2x$" là
A. "$\forall x\in\mathbb{R},\ x^2>2x$".
B. "$\forall x\in\mathbb{R},\ x^2\ge 2x$".
C. "$\exists x\in\mathbb{R},\ x^2\ge 2x$".
D. "$\exists x\in\mathbb{R},\ x^2>2x$".
::key B
Ta đổi $\exists$ thành $\forall$ và phủ định tính chất: phủ định của "$<$" là "$\ge$" (không phải "$>$"). Phương án C quên đổi lượng từ.

::mc TH
Mệnh đề kéo theo nào sau đây **sai**?
A. Nếu $3>2$ thì $9>4$.
B. Nếu $2>3$ thì $5$ là số chẵn.
C. Nếu $7$ là số nguyên tố thì $7$ là số lẻ.
D. Nếu $4$ là số chẵn thì $4$ là số nguyên tố.
::key D
$P\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai: ở D, "$4$ là số chẵn" đúng còn "$4$ là số nguyên tố" sai. Phương án B có $P$ sai nên mệnh đề kéo theo vẫn đúng.

::mc TH
Với số thực $x$, "$x=2$" là điều kiện gì để có "$x^2=4$"?
A. Điều kiện cần nhưng không đủ.
B. Điều kiện đủ nhưng không cần.
C. Điều kiện cần và đủ.
D. Không là điều kiện cần, cũng không là điều kiện đủ.
::key B
$x=2\Rightarrow x^2=4$ đúng nên "$x=2$" là điều kiện đủ. Chiều ngược sai vì $x=-2$ cũng có $x^2=4$, nên nó không phải điều kiện cần.

::tf NB TH TH TH
Cho mệnh đề chứa biến $P(x)$: "$x^2-3x+2=0$" với $x\in\mathbb{R}$.
a) $P(1)$ là mệnh đề đúng.
b) Mệnh đề "$\forall x\in\mathbb{R},\ P(x)$" đúng.
c) Mệnh đề phủ định của "$\exists x\in\mathbb{R},\ P(x)$" là "$\forall x\in\mathbb{R},\ x^2-3x+2\ne 0$".
d) "$x=2$" là điều kiện cần để $P(x)$ đúng.
::key Đ S Đ S
a) Đúng: $1-3+2=0$. b) Sai: với $x=0$ ta có $2\ne 0$ (một phản ví dụ là đủ). c) Đúng: đổi $\exists$ thành $\forall$ và "$=$" thành "$\ne$". d) Sai: $P(1)$ đúng mà $1\ne 2$, nên $P(x)\Rightarrow x=2$ sai.

::sa VDC
Có bao nhiêu số tự nhiên $n$ với $1\le n\le 30$ làm cho mệnh đề "$n^2+1$ chia hết cho $5$" đúng?
::key 12
$n^2+1$ chia hết cho $5$ khi $n$ chia $5$ dư $2$ hoặc dư $3$ (khi đó $n^2$ chia $5$ dư $4$). Mỗi nhóm $5$ số liên tiếp có $2$ số như vậy, nên từ $1$ đến $30$ có $6\cdot 2=12$ số.

::sa VDC
Xét khẳng định "Với mọi số tự nhiên $n$, số $n^2+n+41$ là số nguyên tố". Tìm số tự nhiên $n$ nhỏ nhất là phản ví dụ của khẳng định này.
::key 40
Với $n=40$: $40^2+40+41=40\cdot41+41=41^2=1681$, không phải số nguyên tố. Kiểm tra bằng máy với $n=0, 1, \dots, 39$ đều cho số nguyên tố, nên $40$ là phản ví dụ nhỏ nhất.

::sa VDC
Trên bàn có ba chiếc hộp, đúng một hộp đựng kẹo. Hộp $1$ ghi: "Kẹo ở hộp này". Hộp $2$ ghi: "Kẹo không ở hộp này". Hộp $3$ ghi: "Kẹo không ở hộp $1$". Biết rằng chỉ có đúng một câu là mệnh đề đúng. Kẹo ở hộp số mấy?
::key 2
Nếu kẹo ở hộp $1$ thì câu $1$ và câu $2$ cùng đúng (loại). Nếu kẹo ở hộp $3$ thì câu $2$ và câu $3$ cùng đúng (loại). Nếu kẹo ở hộp $2$ thì chỉ câu $3$ đúng. Vậy kẹo ở hộp $2$.
:::

:::quiz Tìm lỗi sai
::mc TH
Xét $P:\ 2<3$.
Bước 1. $2-3=-1$.
Bước 2. $-1<0$.
Bước 3. $2\ne3$.
Bước 4. $\neg P:\ 2>3$.
Lời giải trên sai từ bước nào?
A. Bước 1.
B. Bước 2.
C. Bước 3.
D. Bước 4.
::key D
Kiểm tra lại bằng nhận xét $\neg(a<b)\iff a\ge b$.

Bước 4 sai. Viết đúng là $\neg P:\ 2\ge3$.
:::

:::story
Bạn nhận trực thư viện lớp. Một bạn nhờ tìm những cuốn vừa là truyện trinh thám vừa có tranh. Bạn lấy hai tờ giấy, ghi mỗi tờ một danh sách. Khi so hai tờ, bạn giữ lại những tên xuất hiện ở cả hai. Vậy là bạn vừa làm một phép tính mà chẳng phải cộng số trang nào.

Vào thế kỉ mười chín, George Boole tìm cách dùng đại số để nghiên cứu cách con người suy luận. Trong cuốn sách xuất bản năm 1854, ông dùng kí hiệu để nói về những lớp đối tượng và các phép toán trên chúng. Cách làm ấy mở ra một câu hỏi thú vị. Những quy tắc tính toán quen thuộc còn đúng bao nhiêu khi chữ cái chỉ một nhóm đồ vật?

Thử với giá sách nhé. Gọi thao tác chọn sách có tranh là A. Bạn lọc một lần, rồi nhờ một người bạn lọc đúng theo yêu cầu ấy thêm lần nữa. Không cuốn nào bị loại thêm. Đó là điều đặc biệt của phép chọn này. Nếu thay A bằng một số bất kì rồi đem bình phương, bạn đâu luôn nhận lại số ban đầu.

Bây giờ thử đổi đúng một từ trong lời nhờ ban đầu. Bạn ấy muốn tìm truyện trinh thám hoặc sách có tranh. Một cuốn truyện trinh thám không có hình minh hoạ có được lấy ra không? Khi phân vân giữa “và” với “hoặc”, hãy nghĩ tới cuốn sách trên tay. Bạn vừa tìm ra cách tự kiểm tra một mệnh đề bằng một vật rất quen.

<small>Nguồn · [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Boole/) · [University College Cork](https://www.ucc.ie/en/heritage/history/people/ucc-staff/professor-george-boole/)</small>
:::
