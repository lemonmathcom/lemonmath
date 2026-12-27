---
title: Đọc và viết một chứng minh
description: Bốn cách chứng minh dùng suốt năm nhất (trực tiếp, phản đảo, phản chứng, quy nạp), cách tìm phản ví dụ và những lỗi lập luận hay gặp.
minutes: 45
---

:::goals
- Tách được giả thiết và kết luận của một định lí, viết mỗi bước kèm lí do.
- Chứng minh trực tiếp, chứng minh bằng phản đảo và bằng phản chứng.
- Chứng minh một mệnh đề với mọi số tự nhiên bằng quy nạp.
- Bác bỏ một mệnh đề bằng phản ví dụ và nhận ra các lỗi lập luận thường gặp.
:::

Thử nhìn biểu thức $n^2+n+41$. Với $n=0, 1, 2, \dots, 10$, bạn lần lượt được $41, 43, 47, 53, 61, \dots$, toàn số nguyên tố. Bạn thử tiếp đến $n=30$ vẫn thấy số nguyên tố. Liệu có thể kết luận rằng biểu thức này luôn cho số nguyên tố? Câu trả lời là không, và chỉ cần một con số để thấy điều đó, như ta sẽ gặp ở cuối bài.

Câu chuyện ấy cho thấy vì sao Toán đại học coi trọng chứng minh đến thế. Hàng chục ví dụ đúng chưa đủ để khẳng định điều gì cho *mọi* trường hợp. Một chứng minh thì làm được, vì nó đi từ những điều đã biết đến kết luận qua từng bước không thể bác bỏ. Tin vui là phần lớn chứng minh ở năm nhất chỉ dùng bốn khuôn mẫu, và bài này giới thiệu cả bốn.

:::note Bài này trong đề cương
Không thuộc riêng chương nào, nhưng được dùng ở mọi học phần: định lí về giới hạn trong Giải tích, các mệnh đề về không gian vectơ trong Đại số đều cần những kĩ thuật này.
:::

## Một chứng minh gồm những gì

Mỗi định lí có dạng "Nếu $P$ thì $Q$". $P$ là **giả thiết**, điều được phép dùng; $Q$ là **kết luận**, điều phải đi đến. Một chứng minh là một chuỗi khẳng định, mỗi khẳng định là giả thiết, là một định nghĩa, là một định lí đã biết, hoặc được suy ra từ các dòng phía trên.

Khi đọc chứng minh trong giáo trình, bạn hãy tự hỏi ở mỗi dòng: "Dòng này dựa vào đâu?" Khi viết, bạn trả lời luôn câu hỏi ấy bằng các cụm như "theo định nghĩa", "vì $n$ lẻ", "theo giả thiết quy nạp". Cách làm này biến chứng minh thành một bài viết mà người khác đọc theo được, chứ không phải một dãy công thức rời rạc.

:::definition Chứng minh trực tiếp
Để chứng minh $P\Rightarrow Q$, ta giả sử $P$ đúng rồi suy luận từng bước cho đến khi được $Q$.
:::

:::example Chứng minh trực tiếp
Chứng minh rằng nếu $n$ là số nguyên lẻ thì $n^2-1$ chia hết cho $8$.

**Lời giải.** Vì $n$ lẻ nên $n=2k+1$ với $k$ là một số nguyên. Khi đó
$$n^2-1=(2k+1)^2-1=4k^2+4k=4k(k+1).$$

Hai số $k$ và $k+1$ là hai số nguyên liên tiếp, nên một trong hai số là số chẵn. Do đó $k(k+1)=2m$ với $m$ nguyên, suy ra
$$n^2-1=4\cdot2m=8m.$$

Vậy $n^2-1$ chia hết cho $8$ với mọi số nguyên lẻ $n$.
:::

## Chứng minh bằng phản đảo và bằng phản chứng

Đôi khi đi thẳng từ $P$ đến $Q$ rất vướng. Hai cách sau đi đường vòng nhưng lại thường ngắn hơn.

:::definition Phản đảo và phản chứng
- **Phản đảo:** thay vì $P\Rightarrow Q$, ta chứng minh mệnh đề tương đương $\overline{Q}\Rightarrow\overline{P}$.
- **Phản chứng:** ta giả sử $P$ đúng và $Q$ sai, rồi suy ra một điều vô lí (mâu thuẫn với giả thiết hoặc với một sự thật đã biết). Vì giả sử sai, nên $Q$ phải đúng.
:::

:::example Chứng minh bằng phản đảo
Cho $n$ là số nguyên. Chứng minh rằng nếu $n^2$ là số chẵn thì $n$ là số chẵn.

**Lời giải.** Đi trực tiếp từ "$n^2$ chẵn" thì khó nói gì về $n$, nên ta chứng minh mệnh đề phản đảo: "Nếu $n$ lẻ thì $n^2$ lẻ."

Giả sử $n$ lẻ, tức là $n=2k+1$ với $k$ nguyên. Ta có
$$n^2=4k^2+4k+1=2(2k^2+2k)+1,$$
nên $n^2$ là số lẻ.

Mệnh đề phản đảo đúng, nên mệnh đề gốc cũng đúng. Vậy nếu $n^2$ chẵn thì $n$ chẵn.
:::

:::example Chứng minh bằng phản chứng
Chứng minh rằng $\sqrt2$ là số vô tỉ.

**Lời giải.** Giả sử ngược lại, $\sqrt2$ là số hữu tỉ. Khi đó $\sqrt2=\dfrac{p}{q}$ với $p$, $q$ là các số nguyên dương và phân số $\dfrac pq$ tối giản.

Bình phương hai vế, ta được $p^2=2q^2$. Do đó $p^2$ chẵn, và theo ví dụ trên, $p$ chẵn. Đặt $p=2r$, ta có $4r^2=2q^2$, hay $q^2=2r^2$. Suy ra $q^2$ chẵn, nên $q$ cũng chẵn.

Như vậy cả $p$ và $q$ đều chia hết cho $2$, mâu thuẫn với giả thiết $\dfrac pq$ tối giản.

Vậy giả sử là sai, và $\sqrt2$ là số vô tỉ.
:::

Để ý rằng ví dụ phản chứng đã dùng lại kết quả của ví dụ phản đảo. Toán học lớn lên đúng như vậy: mỗi điều được chứng minh trở thành một viên gạch cho chứng minh sau.

## Quy nạp toán học

Nhiều mệnh đề có dạng "với mọi số tự nhiên $n\ge n_0$". Ta không thể kiểm tra vô hạn trường hợp, nhưng có thể dựng một "dãy domino": chứng minh quân đầu tiên đổ, và quân nào đổ cũng làm quân kế tiếp đổ theo.

:::theorem Nguyên lí quy nạp
Giả sử $P(n)$ là một mệnh đề phụ thuộc số tự nhiên $n$. Nếu
1. **Bước cơ sở:** $P(n_0)$ đúng, và
2. **Bước quy nạp:** với mọi $k\ge n_0$, từ $P(k)$ đúng suy ra $P(k+1)$ đúng,

thì $P(n)$ đúng với mọi $n\ge n_0$.
:::

Trong bước quy nạp, điều "$P(k)$ đúng" gọi là **giả thiết quy nạp**. Bạn được dùng nó, và nhiệm vụ là đi từ nó đến $P(k+1)$. Một mẹo nhỏ: trước khi biến đổi, hãy viết rõ $P(k+1)$ ra giấy để biết mình đang đi đến đâu.

:::example Tổng các số lẻ đầu tiên
Chứng minh rằng với mọi số nguyên dương $n$,
$$1+3+5+\dots+(2n-1)=n^2.$$

**Lời giải.** Gọi $P(n)$ là đẳng thức cần chứng minh.

*Bước cơ sở.* Với $n=1$, vế trái bằng $1$, vế phải bằng $1^2=1$. Vậy $P(1)$ đúng.

*Bước quy nạp.* Giả sử $P(k)$ đúng với một số nguyên dương $k$, tức là $1+3+\dots+(2k-1)=k^2$. Ta cần chứng minh $1+3+\dots+(2k-1)+(2k+1)=(k+1)^2$. Dùng giả thiết quy nạp, ta có
$$1+3+\dots+(2k-1)+(2k+1)=k^2+2k+1=(k+1)^2.$$

Do đó $P(k+1)$ đúng. Theo nguyên lí quy nạp, đẳng thức đúng với mọi số nguyên dương $n$.
:::

:::example Tin nhắn lan đi
Ngày thứ nhất, Minh gửi một tin nhắn cho $2$ người bạn. Từ ngày thứ hai, mỗi người vừa nhận tin hôm trước lại gửi cho $2$ người mới chưa nhận. Chứng minh rằng sau $n$ ngày, tổng số người đã nhận tin là $2^{n+1}-2$, rồi tính con số này sau $10$ ngày.

**Lời giải.** Số người nhận mới trong ngày thứ $1, 2, 3, \dots$ là $2, 4, 8, \dots$, tức là ngày thứ $i$ có $2^i$ người nhận mới. Ta chứng minh bằng quy nạp mệnh đề $P(n)$: "$2+2^2+\dots+2^n=2^{n+1}-2$".

*Bước cơ sở.* Với $n=1$: vế trái bằng $2$, vế phải bằng $2^2-2=2$. Vậy $P(1)$ đúng.

*Bước quy nạp.* Giả sử $P(k)$ đúng. Khi đó
$$2+2^2+\dots+2^k+2^{k+1}=\left(2^{k+1}-2\right)+2^{k+1}=2\cdot2^{k+1}-2=2^{k+2}-2,$$
nên $P(k+1)$ đúng. Theo nguyên lí quy nạp, $P(n)$ đúng với mọi $n\ge1$.

Sau $10$ ngày, số người đã nhận tin là $2^{11}-2=2046$.

Vậy sau $n$ ngày có $2^{n+1}-2$ người đã nhận tin, và sau $10$ ngày là $2046$ người. Con số tăng gấp đôi mỗi ngày, đó là lí do tin đồn lan nhanh đến thế.
:::

## Phản ví dụ: một trường hợp là đủ để bác bỏ

Để chứng minh một mệnh đề "với mọi" ta cần một lập luận tổng quát. Nhưng để bác bỏ nó, chỉ cần **một** trường hợp sai, gọi là phản ví dụ. Đây chính là quy tắc phủ định lượng từ ở bài trước: phủ định của "$\forall n,\ P(n)$" là "$\exists n,\ \overline{P(n)}$".

:::example Biểu thức "luôn cho số nguyên tố"
Mệnh đề "Với mọi số tự nhiên $n$, $n^2+n+41$ là số nguyên tố" đúng hay sai?

**Lời giải.** Thử $n=40$, ta có
$$40^2+40+41=40\cdot(40+1)+41=40\cdot41+41=41\cdot41=41^2=1681.$$

Số $1681$ chia hết cho $41$ nên không phải số nguyên tố.

Vậy mệnh đề sai, với phản ví dụ $n=40$. Biểu thức đúng là cho số nguyên tố với $n=0, 1, \dots, 39$, nhưng bốn mươi trường hợp đúng vẫn không thay được một chứng minh.
:::

:::warning Những lỗi lập luận hay gặp
- **Chứng minh bằng vài ví dụ.** Kiểm tra $n=1, 2, 3$ chỉ là bước thăm dò, chưa phải chứng minh cho mọi $n$.
- **Lập luận vòng quanh.** Dùng chính điều cần chứng minh làm một bước giữa chừng, thường xảy ra khi bắt đầu từ kết luận rồi biến đổi ngược.
- **Quên bước cơ sở trong quy nạp.** Bước quy nạp có thể đúng mà mệnh đề vẫn sai với mọi $n$ (xem câu 2 phần kiểm tra mini).
- **Đặt sai giả thiết phản chứng.** Phản chứng cho $P\Rightarrow Q$ là giả sử "$P$ đúng và $Q$ sai", không phải "$P$ sai".
:::

## Các dạng bài thường gặp trong đề thi

Ở đại học, rất nhiều câu hỏi bắt đầu bằng "Chứng minh rằng". Việc đầu tiên khi gặp một câu như vậy là chọn phương pháp, vì cùng một mệnh đề có thể rất khó theo cách này nhưng chỉ ba dòng theo cách khác. Bảng sau gợi ý cách chọn.

| Dạng mệnh đề | Dấu hiệu nhận ra | Phương pháp nên thử |
|---|---|---|
| "Nếu $P$ thì $Q$", $P$ cho nhiều thông tin | giả thiết cụ thể, dễ biến đổi | chứng minh trực tiếp |
| "Nếu $P$ thì $Q$", $Q$ khó dùng | kết luận dạng "$n$ chẵn", "$n$ chia hết cho $3$" | phản đảo: chứng minh "không $Q$ thì không $P$" |
| Khẳng định "không tồn tại", "vô tỉ", "vô số" | kết luận là một phủ định | phản chứng: giả sử ngược lại rồi tìm mâu thuẫn |
| "Với mọi số nguyên $n\geq n_0$" | công thức, bất đẳng thức, chia hết theo $n$ | quy nạp; chú ý bước cơ sở là $n_0$, không nhất thiết là $1$ |
| Phụ thuộc vào số dư | chia hết cho $2$, $3$, $6$, bình phương | chia trường hợp theo số dư |
| "Đúng hay sai?" | mệnh đề có vẻ đúng với vài số đầu | thử thêm, nếu tìm được một phản ví dụ thì mệnh đề sai |

:::example Quy nạp với bước cơ sở khác $1$ (đề thi)
Chứng minh rằng $2^n>n^2$ với mọi số nguyên $n\geq5$.

**Lời giải.** *Bước cơ sở.* Với $n=5$: $2^5=32>25=5^2$, đúng. (Mệnh đề sai với $n=2,3,4$, chẳng hạn $2^4=16=4^2$, nên không thể bắt đầu từ $1$.)

*Bước quy nạp.* Giả sử $2^k>k^2$ với một số $k\geq5$. Khi đó
$$2^{k+1}=2\cdot2^k>2k^2.$$
Ta cần $2k^2\geq(k+1)^2$, tức $k^2\geq2k+1$, tức $(k-1)^2\geq2$, điều này đúng vì $k\geq5$. Vậy $2^{k+1}>(k+1)^2$.

Theo nguyên lí quy nạp, $2^n>n^2$ với mọi $n\geq5$. Điểm mấu chốt là nhận ra bước quy nạp cần thêm một bất đẳng thức phụ $2k^2\geq(k+1)^2$, và kiểm tra rằng nó đúng trong phạm vi $k\geq5$.
:::

:::example Phản chứng: có vô số số nguyên tố (đề thi)
Chứng minh rằng có vô số số nguyên tố.

**Lời giải.** Giả sử ngược lại, chỉ có hữu hạn số nguyên tố $p_1,p_2,\dots,p_k$. Xét số
$$N=p_1p_2\cdots p_k+1.$$
$N>1$ nên $N$ có ít nhất một ước nguyên tố $p$, và $p$ phải là một trong các $p_i$. Nhưng khi chia $N$ cho bất kì $p_i$ nào cũng dư $1$, nên $p$ không thể là ước của $N$. Mâu thuẫn.

Vậy có vô số số nguyên tố. Lập luận này của Euclid đã hơn hai nghìn năm tuổi. Chú ý một lỗi hiểu sai thường gặp: $N$ không nhất thiết là số nguyên tố (chẳng hạn $2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031=59\cdot509$), mà chỉ có ước nguyên tố nằm ngoài danh sách.
:::

## Thuật ngữ

:::terms
- giả thiết / kết luận | hypothesis / conclusion
- chứng minh trực tiếp | direct proof
- chứng minh bằng phản đảo | proof by contrapositive
- chứng minh bằng phản chứng | proof by contradiction
- mâu thuẫn | contradiction
- quy nạp toán học | mathematical induction
- bước cơ sở / bước quy nạp | base case / inductive step
- giả thiết quy nạp | inductive hypothesis
- phản ví dụ | counterexample
- số vô tỉ | irrational number
:::

## Tóm tắt

- Trực tiếp: từ $P$ đi từng bước đến $Q$, mỗi bước kèm lí do.
- Phản đảo: chứng minh $\overline{Q}\Rightarrow\overline{P}$ thay cho $P\Rightarrow Q$.
- Phản chứng: giả sử $P$ đúng và $Q$ sai, suy ra điều vô lí.
- Quy nạp: bước cơ sở và bước quy nạp, cả hai đều bắt buộc.
- Một phản ví dụ đủ để bác bỏ một mệnh đề "với mọi".

## Luyện tập

Bạn cứ viết lời giải đầy đủ như lúc nộp bài: đặt tên đối tượng, nêu lí do từng bước, rồi mới mở lời giải để so.

:::exercise
Chứng minh rằng với mọi số nguyên $n$, số $n^3-n$ chia hết cho $6$.

::hint
**Kiến thức:** trong hai số nguyên liên tiếp có một số chẵn; trong ba số nguyên liên tiếp có một số chia hết cho $3$.

**Gợi ý các bước:**
1. Phân tích $n^3-n=(n-1)n(n+1)$.
2. Chứng minh tích chia hết cho $2$ và cho $3$.

::solution
Ta có
$$n^3-n=n(n^2-1)=(n-1)n(n+1),$$
là tích của ba số nguyên liên tiếp.

Trong hai số liên tiếp $n-1$ và $n$ có một số chẵn, nên tích chia hết cho $2$.

Trong ba số nguyên liên tiếp $n-1$, $n$, $n+1$, các số dư khi chia cho $3$ là ba số khác nhau $0$, $1$, $2$ theo một thứ tự nào đó, nên có một số chia hết cho $3$. Do đó tích chia hết cho $3$.

Vì $2$ và $3$ nguyên tố cùng nhau, tích chia hết cho $2\cdot3=6$.

Vậy $n^3-n$ chia hết cho $6$ với mọi số nguyên $n$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Cho $n$ là số nguyên. Chứng minh rằng nếu $n^2$ chia hết cho $3$ thì $n$ chia hết cho $3$.

::hint
**Kiến thức:** chứng minh bằng phản đảo; số nguyên không chia hết cho $3$ có dạng $3k+1$ hoặc $3k+2$.

**Gợi ý các bước:**
1. Phát biểu mệnh đề phản đảo.
2. Xét hai trường hợp số dư.

::solution
Ta chứng minh mệnh đề phản đảo: "Nếu $n$ không chia hết cho $3$ thì $n^2$ không chia hết cho $3$."

Nếu $n=3k+1$ thì $n^2=9k^2+6k+1=3(3k^2+2k)+1$, chia cho $3$ dư $1$.

Nếu $n=3k+2$ thì $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$, chia cho $3$ dư $1$.

Trong cả hai trường hợp, $n^2$ không chia hết cho $3$. Mệnh đề phản đảo đúng nên mệnh đề gốc đúng.

Vậy nếu $n^2$ chia hết cho $3$ thì $n$ chia hết cho $3$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Chứng minh rằng $\sqrt3$ là số vô tỉ.

::hint
**Kiến thức:** phản chứng, cùng kết quả của bài tập trên.

**Gợi ý các bước:**
1. Giả sử $\sqrt3=\dfrac pq$ tối giản.
2. Suy ra $p$ và $q$ cùng chia hết cho $3$.

::solution
Giả sử ngược lại, $\sqrt3=\dfrac pq$ với $p$, $q$ nguyên dương và $\dfrac pq$ tối giản.

Bình phương hai vế, ta được $p^2=3q^2$, nên $p^2$ chia hết cho $3$. Theo bài tập trên, $p$ chia hết cho $3$.

Đặt $p=3r$, ta có $9r^2=3q^2$, hay $q^2=3r^2$. Do đó $q^2$ chia hết cho $3$, suy ra $q$ chia hết cho $3$.

Như vậy $p$ và $q$ cùng chia hết cho $3$, mâu thuẫn với giả thiết $\dfrac pq$ tối giản.

Vậy $\sqrt3$ là số vô tỉ.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Chứng minh rằng với mọi số nguyên dương $n$,
$$1^2+2^2+\dots+n^2=\frac{n(n+1)(2n+1)}{6}.$$

::hint
**Kiến thức:** nguyên lí quy nạp.

**Gợi ý các bước:**
1. Kiểm tra với $n=1$.
2. Cộng $(k+1)^2$ vào hai vế của giả thiết quy nạp rồi đặt nhân tử chung $(k+1)$.

::solution
Gọi $P(n)$ là đẳng thức cần chứng minh.

*Bước cơ sở.* Với $n=1$: vế trái bằng $1$, vế phải bằng $\dfrac{1\cdot2\cdot3}{6}=1$. Vậy $P(1)$ đúng.

*Bước quy nạp.* Giả sử $P(k)$ đúng. Cộng $(k+1)^2$ vào hai vế, ta được
$$\begin{aligned}
1^2+\dots+k^2+(k+1)^2&=\frac{k(k+1)(2k+1)}{6}+(k+1)^2\\
&=\frac{(k+1)\big[k(2k+1)+6(k+1)\big]}{6}\\
&=\frac{(k+1)(2k^2+7k+6)}{6}=\frac{(k+1)(k+2)(2k+3)}{6}.
\end{aligned}$$

Đây đúng là vế phải của $P(k+1)$, vì $(k+1)+1=k+2$ và $2(k+1)+1=2k+3$. Do đó $P(k+1)$ đúng.

Theo nguyên lí quy nạp, đẳng thức đúng với mọi số nguyên dương $n$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Chứng minh rằng với mọi số nguyên dương $n$, số $4^n+15n-1$ chia hết cho $9$.

::hint
**Kiến thức:** quy nạp; viết biểu thức ứng với $k+1$ theo biểu thức ứng với $k$.

**Gợi ý các bước:**
1. Đặt $A_k=4^k+15k-1$.
2. Chứng minh $A_{k+1}=4A_k-9(5k-2)$.

::solution
Đặt $A_n=4^n+15n-1$.

*Bước cơ sở.* Với $n=1$: $A_1=4+15-1=18=9\cdot2$, chia hết cho $9$.

*Bước quy nạp.* Giả sử $A_k$ chia hết cho $9$. Ta có
$$\begin{aligned}
A_{k+1}&=4\cdot4^k+15k+14\\
&=4\left(4^k+15k-1\right)-60k+4+15k+14\\
&=4A_k-45k+18=4A_k-9(5k-2).
\end{aligned}$$

Vì $A_k$ chia hết cho $9$ và $9(5k-2)$ chia hết cho $9$, nên $A_{k+1}$ chia hết cho $9$.

Theo nguyên lí quy nạp, $4^n+15n-1$ chia hết cho $9$ với mọi số nguyên dương $n$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Tìm một phản ví dụ cho mỗi mệnh đề sau:

a) Với mọi số thực $a$, $b$, nếu $a^2=b^2$ thì $a=b$.

b) Với mọi số nguyên dương $n$, $2^n>n^2$.

::hint
**Kiến thức:** một trường hợp sai là đủ để bác bỏ mệnh đề "với mọi".

**Gợi ý các bước:**
1. Thử hai số đối nhau cho câu a).
2. Tính $2^n$ và $n^2$ với vài giá trị nhỏ của $n$ cho câu b).

::solution
a) Lấy $a=1$, $b=-1$. Ta có $a^2=b^2=1$ nhưng $a\neq b$. Vậy mệnh đề sai.

b) Lấy $n=2$. Ta có $2^2=4$ và $2^2=4$, nên $2^n>n^2$ không xảy ra. Vậy mệnh đề sai. (Các số $n=3$ và $n=4$ cũng là phản ví dụ.)

Vậy cả hai mệnh đề đều sai, với các phản ví dụ $a=1$, $b=-1$ và $n=2$.

**Đáp số.** a) $a=1$, $b=-1$; b) $n=2$.
:::

:::exercise
Chứng minh rằng với mọi số nguyên $n$, $n^2$ chia cho $3$ dư $0$ hoặc $1$. Từ đó suy ra $n^2+1$ không bao giờ chia hết cho $3$.

::hint
**Kiến thức:** chia trường hợp theo số dư của $n$ khi chia cho $3$.

**Các bước:**
1. Xét $n=3k$, $n=3k+1$, $n=3k+2$.
2. Tính $n^2$ trong mỗi trường hợp, rồi cộng thêm $1$.

::solution
Nếu $n=3k$ thì $n^2=9k^2$ chia hết cho $3$. Nếu $n=3k+1$ thì $n^2=3(3k^2+2k)+1$, dư $1$. Nếu $n=3k+2$ thì $n^2=9k^2+12k+4=3(3k^2+4k+1)+1$, dư $1$.

Do đó $n^2+1$ chia cho $3$ dư $1$ hoặc $2$, không bao giờ dư $0$. Chú ý rằng $n^2+2$ thì lại có thể chia hết cho $3$, chẳng hạn $1^2+2=3$, nên bạn cần đọc kĩ đề trước khi kết luận.

**Đáp số.** $n^2$ dư $0$ hoặc $1$; do đó $n^2+1$ không chia hết cho $3$.
:::

:::exercise
Chứng minh rằng mọi số tiền từ $8$ nghìn đồng trở lên (số nguyên nghìn) đều trả được chỉ bằng các tờ $3$ nghìn và $5$ nghìn.

::hint
**Kiến thức:** quy nạp với nhiều bước cơ sở: nếu trả được $k$ nghìn thì thêm một tờ $3$ nghìn sẽ trả được $k+3$ nghìn.

**Các bước:**
1. Kiểm tra trực tiếp $8$, $9$, $10$.
2. Với $n\geq11$, dùng $n-3$ (đã trả được) rồi thêm một tờ $3$ nghìn.

::solution
Bước cơ sở: $8=3+5$, $9=3+3+3$, $10=5+5$. Bước quy nạp: giả sử mọi số từ $8$ đến $n-1$ ($n\geq11$) đều trả được. Vì $8\leq n-3\leq n-1$, số $n-3$ trả được; thêm một tờ $3$ nghìn ta trả được $n$. Cần ba bước cơ sở vì mỗi bước quy nạp "nhảy" $3$ đơn vị. Chú ý $7$ nghìn thì không trả được, nên ngưỡng $8$ là tốt nhất.

**Đáp số.** Đã chứng minh.
:::

:::exercise Vận dụng
Chứng minh bất đẳng thức Bernoulli: với mọi số thực $r>-1$ và mọi số nguyên dương $n$,
$$(1+r)^n\ge1+nr.$$
Áp dụng: một khoản tiền gửi với lãi suất $r$ mỗi kì, tính lãi kép. Giải thích vì sao sau $n$ kì, số tiền không ít hơn khi tính lãi đơn.

::hint
**Kiến thức:** quy nạp theo $n$; vì $r>-1$ nên $1+r>0$.

**Gợi ý các bước:**
1. Nhân hai vế của giả thiết quy nạp với $1+r>0$.
2. Bỏ đi số hạng $kr^2\ge0$.

::solution
*Bước cơ sở.* Với $n=1$: $(1+r)^1=1+r$, nên bất đẳng thức đúng (dấu bằng).

*Bước quy nạp.* Giả sử $(1+r)^k\ge1+kr$. Vì $1+r>0$, nhân hai vế với $1+r$ không đổi chiều, ta được
$$(1+r)^{k+1}\ge(1+kr)(1+r)=1+(k+1)r+kr^2\ge1+(k+1)r,$$
vì $kr^2\ge0$. Do đó bất đẳng thức đúng với $k+1$.

Theo nguyên lí quy nạp, $(1+r)^n\ge1+nr$ với mọi số nguyên dương $n$.

Áp dụng: với số tiền ban đầu $A$, sau $n$ kì tính lãi kép ta có $A(1+r)^n$, còn tính lãi đơn ta có $A(1+nr)$. Theo bất đẳng thức Bernoulli, $A(1+r)^n\ge A(1+nr)$.

Vậy lãi kép không bao giờ cho ít tiền hơn lãi đơn, vì phần lãi của các kì trước cũng sinh lãi.

**Đáp số.** Đã chứng minh; $A(1+r)^n\ge A(1+nr)$.
:::

:::exercise Thử thách
Một bàn cờ kích thước $2^n\times2^n$ ($n\ge1$) bị bỏ đi một ô bất kì. Chứng minh rằng phần còn lại luôn lát kín được bằng các miếng hình chữ L, mỗi miếng gồm $3$ ô vuông.

::hint
**Kiến thức:** quy nạp theo $n$; chia bàn cờ thành bốn phần bằng nhau.

**Gợi ý các bước:**
1. Với $n=1$, phần còn lại chính là một miếng chữ L.
2. Chia bàn cờ $2^{k+1}\times2^{k+1}$ thành bốn bàn $2^k\times2^k$; đặt một miếng chữ L ở tâm để ba bàn không chứa ô bị bỏ cũng thiếu đúng một ô.

::solution
Gọi $P(n)$: "Mọi bàn cờ $2^n\times2^n$ bỏ đi một ô bất kì đều lát kín được bằng các miếng chữ L."

*Bước cơ sở.* Với $n=1$, bàn cờ $2\times2$ bỏ một ô còn lại đúng $3$ ô tạo thành một hình chữ L. Vậy $P(1)$ đúng.

*Bước quy nạp.* Giả sử $P(k)$ đúng. Xét bàn cờ $2^{k+1}\times2^{k+1}$ bị bỏ một ô. Chia nó thành bốn bàn cờ con $2^k\times2^k$ bằng hai đường giữa. Ô bị bỏ nằm trong đúng một bàn con.

Đặt một miếng chữ L tại tâm bàn cờ sao cho nó phủ đúng một ô góc (sát tâm) của mỗi bàn con trong ba bàn còn lại. Khi đó cả bốn bàn con đều là bàn cờ $2^k\times2^k$ thiếu đúng một ô, nên theo giả thiết quy nạp, mỗi bàn con lát kín được bằng các miếng chữ L. Ghép lại cùng miếng ở tâm, ta lát kín được bàn cờ lớn. Do đó $P(k+1)$ đúng.

Theo nguyên lí quy nạp, $P(n)$ đúng với mọi $n\ge1$.

Kiểm tra số ô: $4^n-1$ luôn chia hết cho $3$ (vì $4\equiv1\pmod3$), phù hợp với việc mỗi miếng gồm $3$ ô.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Để chứng minh mệnh đề $P\Rightarrow Q$ bằng phản chứng, ta bắt đầu bằng giả sử
A. $P$ sai.
B. $Q$ đúng.
C. $P$ đúng và $Q$ sai.
D. $P$ sai và $Q$ đúng.
::key C
Phản chứng giả sử điều ngược với "$P\Rightarrow Q$", tức là $P$ đúng mà $Q$ sai, rồi đi đến mâu thuẫn.

::mc TH
Xét mệnh đề $P(n)$: "$n^2+n$ là số lẻ". Một bạn chứng minh được rằng nếu $P(k)$ đúng thì $P(k+1)$ đúng, rồi kết luận $P(n)$ đúng với mọi $n\ge1$. Lập luận này sai vì
A. thiếu bước cơ sở, và thực ra $P(1)$ sai.
B. bước quy nạp sai.
C. quy nạp không dùng được cho số lẻ.
D. phải bắt đầu từ $n=0$.
::key A
Bước quy nạp đúng: $(k+1)^2+(k+1)=(k^2+k)+2(k+1)$ cùng tính chẵn lẻ với $k^2+k$. Nhưng $1^2+1=2$ chẵn nên $P(1)$ sai, và thật ra $n^2+n=n(n+1)$ luôn chẵn.

::mc TH
Số nào là một phản ví dụ cho mệnh đề "$\forall x\in\mathbb{R},\ x^2\ge x$"?
A. $x=2$.
B. $x=0$.
C. $x=1$.
D. $x=\dfrac12$.
::key D
Với $x=\dfrac12$, $x^2=\dfrac14<\dfrac12$. Ba giá trị còn lại đều thoả mãn $x^2\ge x$.

::mc VD
Số tự nhiên $n_0$ nhỏ nhất sao cho $2^n>n^2$ với mọi $n\ge n_0$ là
A. $4$.
B. $5$.
C. $3$.
D. $6$.
::key B
$2^4=16=4^2$ nên $n=4$ chưa thoả mãn; $2^5=32>25$, và có thể chứng minh bằng quy nạp rằng bất đẳng thức đúng với mọi $n\ge5$.

::tf TH TH TH VD
Cho mệnh đề "Với $n$ là số nguyên, nếu $n^2$ chẵn thì $n$ chẵn." Xét tính đúng sai của các mệnh đề sau:
a) Mệnh đề phản đảo là "Nếu $n$ lẻ thì $n^2$ lẻ".
b) Mệnh đề đảo "Nếu $n$ chẵn thì $n^2$ chẵn" cũng đúng.
c) Kiểm tra với $n=2, 4, 6$ là đã chứng minh xong mệnh đề.
d) Mệnh đề vẫn đúng khi thay "chẵn" bằng "chia hết cho $4$".
::key Đ Đ S S
a) Đúng: phủ định của "$n$ chẵn" là "$n$ lẻ". b) Đúng: $(2k)^2=4k^2$ chẵn. c) Sai: vài ví dụ không phải chứng minh. d) Sai: $n=2$ có $n^2=4$ chia hết cho $4$ nhưng $n$ không chia hết cho $4$.

::sa TH
Dùng công thức $1+2+\dots+n=\dfrac{n(n+1)}{2}$ (chứng minh được bằng quy nạp), hãy tính $1+2+\dots+50$.
::key 1275
$\dfrac{50\cdot51}{2}=1275$.

::sa VD
Trong buổi gặp mặt đầu năm, nhóm học tập có $7$ bạn. Mỗi bạn bắt tay mỗi bạn khác đúng một lần. Có tất cả bao nhiêu cái bắt tay?
::key 21
Với $n$ người, số cái bắt tay là $\dfrac{n(n-1)}{2}$ (chứng minh bằng quy nạp: người thứ $n+1$ đến bắt tay thêm $n$ người). Với $n=7$: $\dfrac{7\cdot6}{2}=21$.
:::
