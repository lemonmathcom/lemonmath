---
title: "Toán thuần túy: chứng minh, căn thức, luỹ thừa và đa thức"
description: "A-level Pure Mathematics: chứng minh trực tiếp, xét hết trường hợp, phản ví dụ, phản chứng; luỹ thừa, căn thức; định lí nhân tử, chia đa thức, tách phân thức."
minutes: 45
---

:::goals
- Viết một chứng minh trực tiếp hoặc chứng minh bằng cách xét hết các trường hợp, và bác bỏ một mệnh đề bằng một phản ví dụ.
- Chứng minh bằng phản chứng rằng $\sqrt2$ là số vô tỉ và có vô số số nguyên tố.
- Dùng các quy tắc tính luỹ thừa, rút gọn căn thức và trục căn thức ở mẫu.
- Dùng định lí nhân tử, chia đa thức cho một nhân tử bậc nhất và tách một phân thức thành tổng các phân thức đơn giản.
:::

Một buổi tối rảnh rỗi, bạn thử tính $n^2-n+11$ với $n=1, 2, 3, \ldots$ và được $11, 13, 17, 23, 31, \ldots$, toàn là số nguyên tố. Khi đã thấy liền mười số nguyên tố liên tiếp, ta rất dễ buột miệng kết luận "lúc nào cũng đúng". Nhưng sự thật không phải vậy: với $n=11$, giá trị là $121=11^2$. Chính vì những bất ngờ như thế mà người làm toán luôn đòi hỏi một chứng minh. A-level Mathematics yêu cầu bạn viết chứng minh bằng lời và kí hiệu, đồng thời thành thạo phần đại số làm nên các chứng minh ấy: luỹ thừa, căn thức và đa thức. Những kĩ năng này vừa xuất hiện trong các câu ngắn riêng lẻ, vừa lặng lẽ ẩn mình trong hầu hết các câu dài của đề Pure.

:::note Chương trình nào học gì?
Ở Anh, Pure Mathematics được thi trong Paper 1 và Paper 2 của Edexcel 9MA0 (mỗi bài 2 giờ, 100 điểm); AQA 7357 và OCR A H240 theo cùng một khung nội dung của Bộ Giáo dục Anh. Cả ba đều có chứng minh trực tiếp, xét hết các trường hợp, phản ví dụ và phản chứng, kèm hai chứng minh "$\sqrt2$ là số vô tỉ" và "có vô số số nguyên tố". Edexcel chỉ yêu cầu chia đa thức cho biểu thức bậc nhất $ax+b$.

Cambridge 9709 không có chủ đề chứng minh riêng, nhưng thường yêu cầu "show that" (chứng tỏ rằng) một kết quả là đúng. Paper 3 (Pure Mathematics 3, 1 giờ 50 phút, 75 điểm) có phép chia đa thức cho đa thức bậc nhất hoặc bậc hai, định lí nhân tử, **định lí về số dư** và tách phân thức. Căn thức được coi là kiến thức đã biết.

Đối chiếu ngày 21/12/2026 với [chương trình A level Mathematics của Pearson Edexcel](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [khung nội dung của Bộ Giáo dục Anh](https://www.gov.uk/government/publications/gce-as-and-a-level-mathematics) và [chương trình Cambridge 9709 năm 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).
:::

## Chứng minh trực tiếp, xét hết trường hợp và phản ví dụ

:::theorem Ba cách xác định một mệnh đề đúng hay sai
- **Chứng minh trực tiếp (suy diễn):** xuất phát từ những điều đã biết, đi tới mệnh đề qua các bước lập luận đúng cho mọi trường hợp cùng lúc.
- **Xét hết các trường hợp:** chia mọi khả năng thành hữu hạn trường hợp và kiểm tra từng trường hợp.
- **Bác bỏ bằng phản ví dụ:** để chỉ ra "với mọi $n$, …" là sai, chỉ cần một ví dụ mà mệnh đề không đúng.
:::

Khi làm việc với số nguyên, công cụ quen thuộc và đáng tin nhất là viết chúng ở dạng tổng quát: số chẵn là $2n$, số lẻ là $2n+1$, ba số nguyên liên tiếp là $n-1$, $n$, $n+1$. Dù kiên nhẫn thử bao nhiêu ví dụ, ta cũng không chứng minh được một mệnh đề "với mọi". Ngược lại, chỉ một phản ví dụ thôi là đã đủ để bác bỏ nó.

:::example Chứng minh trực tiếp và phản ví dụ
a) Chứng minh rằng hiệu bình phương của hai số lẻ liên tiếp luôn là bội của $8$. [3 marks]
b) Chứng tỏ rằng mệnh đề "$n^2-n+11$ là số nguyên tố với mọi số nguyên dương $n$" là sai. [2 marks]

**Lời giải.** a) Gọi hai số lẻ liên tiếp là $2n+1$ và $2n+3$, với $n$ là số nguyên.

Ta có
$$\begin{aligned}(2n+3)^2-(2n+1)^2&=\left(4n^2+12n+9\right)-\left(4n^2+4n+1\right)\\&=8n+8=8(n+1).\end{aligned}$$

Vì $n+1$ là số nguyên nên $8(n+1)$ là bội của $8$.

Vậy hiệu bình phương của hai số lẻ liên tiếp luôn là bội của $8$.

b) Lấy $n=11$. Khi đó $n^2-n+11=121-11+11=121=11\times11$, không phải số nguyên tố.

Vậy $n=11$ là một phản ví dụ, nên mệnh đề đã cho là sai.
:::

Khi các khả năng tự nhiên chia thành vài loại rõ ràng, xét hết các trường hợp thường là con đường gọn gàng nhất. Số dư là một ví dụ điển hình: mọi số nguyên chia cho $3$ đều dư $0$, $1$ hoặc $2$.

:::example Chứng minh bằng cách xét hết các trường hợp
Chứng minh rằng bình phương của một số nguyên bất kì hoặc là bội của $3$, hoặc là một bội của $3$ cộng thêm $1$. [4 marks]

**Lời giải.** Mọi số nguyên $n$ đều viết được dưới dạng $3k$, $3k+1$ hoặc $3k+2$ với $k$ là số nguyên. Ta xét từng trường hợp.

Nếu $n=3k$ thì $n^2=9k^2=3\left(3k^2\right)$, là bội của $3$.

Nếu $n=3k+1$ thì $n^2=9k^2+6k+1=3\left(3k^2+2k\right)+1$, bằng một bội của $3$ cộng $1$.

Nếu $n=3k+2$ thì $n^2=9k^2+12k+4=3\left(3k^2+4k+1\right)+1$, bằng một bội của $3$ cộng $1$.

Ba trường hợp trên bao gồm mọi số nguyên. Vậy $n^2$ luôn là bội của $3$ hoặc bằng một bội của $3$ cộng $1$.

**Nhận xét.** Từ đó suy ra: nếu $n^2$ là bội của $3$ thì $n$ là bội của $3$, vì trong hai trường hợp còn lại $n^2$ chia $3$ dư $1$.
:::

## Chứng minh bằng phản chứng

Có những mệnh đề mà con đường trực tiếp dẫn tới chúng rất khó tìm. Khi ấy, ta thử đi đường vòng: giả sử điều ngược lại, kiên nhẫn lập luận tiếp, cho đến khi chạm vào một điều vô lí. Lúc đó, giả sử ban đầu phải sai, tức là mệnh đề đúng. Hai chứng minh dưới đây được nêu đích danh trong chương trình của Anh; bạn nên học kĩ từng dòng, như học những bài văn mẫu đẹp.

:::example Căn bậc hai của 2 là số vô tỉ
Chứng minh bằng phản chứng rằng $\sqrt2$ là số vô tỉ. [5 marks]

**Lời giải.** Giả sử ngược lại, $\sqrt2$ là số hữu tỉ. Khi đó $\sqrt2=\dfrac{a}{b}$, trong đó $a$, $b$ là các số nguyên, $b\ne0$, và phân số tối giản, tức là $a$, $b$ không có ước chung lớn hơn $1$.

Bình phương hai vế, ta được $2=\dfrac{a^2}{b^2}$, suy ra $a^2=2b^2$. Do đó $a^2$ là số chẵn.

Nếu $a$ lẻ thì $a^2$ lẻ. Vậy $a$ chẵn: $a=2c$ với $c$ là số nguyên.

Thay $a=2c$ vào $a^2=2b^2$, ta được $4c^2=2b^2$, suy ra $b^2=2c^2$. Do đó $b^2$ chẵn, và lập luận tương tự, $b$ chẵn.

Như vậy $a$ và $b$ đều chẵn, có ước chung $2$. Điều này mâu thuẫn với giả thiết $\dfrac{a}{b}$ tối giản.

Vậy giả sử ban đầu là sai, nên $\sqrt2$ là số vô tỉ.
:::

:::example Có vô số số nguyên tố
Chứng minh bằng phản chứng rằng có vô số số nguyên tố. [4 marks]

**Lời giải.** Giả sử ngược lại, chỉ có hữu hạn số nguyên tố, và liệt kê tất cả chúng: $p_1, p_2, \ldots, p_n$.

Xét số $N=p_1p_2\cdots p_n+1$.

Chia $N$ cho bất kì số nguyên tố $p_i$ nào trong danh sách đều dư $1$, nên không số nguyên tố nào trong danh sách là ước của $N$.

Nhưng $N>1$, nên $N$ hoặc là số nguyên tố, hoặc có một ước nguyên tố. Trong cả hai trường hợp đều có một số nguyên tố không nằm trong danh sách.

Điều này mâu thuẫn với giả thiết danh sách chứa mọi số nguyên tố. Vậy có vô số số nguyên tố.

**Nhận xét.** Bản thân $N$ không nhất thiết là số nguyên tố: $2\times3\times5\times7\times11\times13+1=30031=59\times509$. Lập luận chỉ cần có một số nguyên tố nằm ngoài danh sách.
:::

## Luỹ thừa và căn thức

:::theorem Quy tắc tính luỹ thừa và căn thức
Với $a>0$ và $m$, $n$ là số hữu tỉ:
$$a^m\times a^n=a^{m+n},\quad a^m\div a^n=a^{m-n},\quad \left(a^m\right)^n=a^{mn},\quad a^0=1,\quad a^{-n}=\frac{1}{a^n},\quad a^{\frac{m}{n}}=\left(\sqrt[n]{a}\right)^m.$$
Với $a, b\ge0$: $\sqrt{ab}=\sqrt a\sqrt b$. Để trục căn thức ở mẫu của $\dfrac{1}{\sqrt a-\sqrt b}$, nhân cả tử và mẫu với $\sqrt a+\sqrt b$, vì $\left(\sqrt a-\sqrt b\right)\left(\sqrt a+\sqrt b\right)=a-b$.
:::

Số mũ phân số thực ra là hai phép toán gộp làm một: mẫu số là phép khai căn, tử số là phép nâng lên luỹ thừa. Vì vậy, bạn nên khai căn trước để các con số còn nhỏ và dễ thở: $8^{\frac23}=\left(\sqrt[3]{8}\right)^2=4$.

:::example Luỹ thừa và trục căn thức
a) Rút gọn $\dfrac{\left(8x^6\right)^{\frac23}}{2x^{-1}}$. [3 marks]
b) Viết $\dfrac{3+\sqrt5}{3-\sqrt5}$ dưới dạng $p+q\sqrt5$, với $p$, $q$ là các số hữu tỉ. [3 marks]

**Lời giải.** a) Ta có $\left(8x^6\right)^{\frac23}=8^{\frac23}\left(x^6\right)^{\frac23}=4x^4$.

Do đó
$$\frac{4x^4}{2x^{-1}}=2x^{4-(-1)}=2x^5.$$

b) Nhân cả tử và mẫu với $3+\sqrt5$:
$$\frac{3+\sqrt5}{3-\sqrt5}=\frac{\left(3+\sqrt5\right)^2}{9-5}=\frac{9+6\sqrt5+5}{4}=\frac{14+6\sqrt5}{4}=\frac72+\frac32\sqrt5.$$

Vậy $p=\dfrac72$ và $q=\dfrac32$.
:::

## Đa thức: định lí nhân tử, phép chia và tách phân thức

:::theorem Định lí nhân tử
Với đa thức $f(x)$: $f(a)=0$ khi và chỉ khi $(x-a)$ là một nhân tử của $f(x)$. Tổng quát hơn, $f\left(\dfrac{b}{a}\right)=0$ khi và chỉ khi $(ax-b)$ là một nhân tử.

(Cambridge 9709 còn dùng **định lí về số dư** (định lí Bézout): số dư khi chia $f(x)$ cho $(x-a)$ bằng $f(a)$.)
:::

Vì sao định lí này đúng? Hãy thử chia $f(x)$ cho $(x-a)$, ta được $f(x)=(x-a)q(x)+r$, với $r$ là một số. Thay $x=a$: $f(a)=r$. Vậy $(x-a)$ chia hết $f(x)$ đúng khi $f(a)=0$.

:::example Phân tích đa thức bậc ba
Cho $f(x)=2x^3-3x^2-11x+6$.
a) Dùng định lí nhân tử, chứng tỏ rằng $(x-3)$ là một nhân tử của $f(x)$. [2 marks]
b) Từ đó phân tích $f(x)$ thành tích các nhân tử bậc nhất. [4 marks]

**Lời giải.** a) Ta có $f(3)=2\cdot27-3\cdot9-11\cdot3+6=54-27-33+6=0$.

Theo định lí nhân tử, $(x-3)$ là một nhân tử của $f(x)$.

b) Chia $f(x)$ cho $(x-3)$. Đồng nhất hệ số trong $2x^3-3x^2-11x+6=(x-3)\left(2x^2+bx+c\right)$: hệ số của $x^2$ cho $b-6=-3$, nên $b=3$; hệ số tự do cho $-3c=6$, nên $c=-2$. Do đó
$$f(x)=(x-3)\left(2x^2+3x-2\right).$$

Phân tích tam thức bậc hai: $2x^2+3x-2=(2x-1)(x+2)$.

Vậy $f(x)=(x-3)(2x-1)(x+2)$.
:::

Tách phân thức là việc làm ngược lại với cộng phân thức. Thay vì gộp $\dfrac{3}{x-1}+\dfrac{2}{x+2}$ thành một phân thức, ta xuất phát từ một phân thức đã gộp và kiên nhẫn tách nó ra. Nhờ vậy, những bước về sau (tích phân, khai triển thành chuỗi) trở nên dễ dàng hơn rất nhiều.

:::example Tách phân thức
Tách $\dfrac{5x+4}{(x-1)(x+2)}$ thành tổng các phân thức đơn giản. [3 marks]

**Lời giải.** Viết
$$\frac{5x+4}{(x-1)(x+2)}\equiv\frac{A}{x-1}+\frac{B}{x+2}.$$

Nhân hai vế với $(x-1)(x+2)$, ta được $5x+4\equiv A(x+2)+B(x-1)$.

Thay $x=1$: $9=3A$, nên $A=3$.

Thay $x=-2$: $-6=-3B$, nên $B=2$.

Vậy $\dfrac{5x+4}{(x-1)(x+2)}\equiv\dfrac{3}{x-1}+\dfrac{2}{x+2}$.

**Kiểm tra.** Tại $x=0$: vế trái bằng $\dfrac{4}{-2}=-2$, vế phải bằng $-3+1=-2$.
:::

Nếu ở mẫu có một nhân tử lặp như $(x+1)^2$, ta cần dùng đủ ba số hạng: $\dfrac{A}{x-2}+\dfrac{B}{x+1}+\dfrac{C}{(x+1)^2}$.

:::warning Những cái bẫy thường gặp
- **Chứng minh bằng ví dụ.** Kiểm tra $n=1, 2, 3, 4$ không chứng minh được điều gì cho mọi $n$. Hãy dùng dạng tổng quát như $2n+1$.
- **Nhầm điều cần giả sử.** Trong phản chứng, giả sử điều *ngược lại* với điều cần chứng minh, và nói rõ mâu thuẫn nằm ở đâu.
- **Xét thiếu trường hợp.** Liệt kê sao cho bao hết mọi khả năng: $3k$, $3k+1$, $3k+2$, chứ không chỉ "chẵn và lẻ" khi bài toán nói về số $3$.
- **Số mũ âm và số mũ phân số.** $16^{-\frac34}=\dfrac18$, không phải $-12$ hay $8$.
- **Dấu trong định lí nhân tử.** $f(3)=0$ cho nhân tử $(x-3)$, không phải $(x+3)$.
Lúc mới làm quen, chứng minh có vẻ xa lạ, vì nó đòi hỏi bạn giải thích chứ không chỉ tính toán. Những lúc thấy nản, hãy nhớ lại con số $121$ ở đầu bài: một phản ví dụ trung thực đã lặng lẽ thắng cả mười ví dụ.
:::

:::tip Kiểm tra trước khi đi tiếp
Sau khi phân tích đa thức bậc ba, bạn hãy nhẩm khai triển và so hệ số tự do: $(x-3)(2x-1)(x+2)$ có hệ số tự do $(-3)(-1)(2)=6$. Sau khi tách phân thức, hãy thay một giá trị đơn giản như $x=0$ vào hai vế. Ở bài thi được dùng máy tính, chức năng bảng giá trị của $f(x)$ sẽ là người bạn nhỏ giúp bạn tìm nhanh các nghiệm nguyên.
:::

:::terms
- chứng minh trực tiếp (suy diễn) | proof by deduction
- chứng minh bằng cách xét hết các trường hợp | proof by exhaustion
- phản ví dụ | counter-example
- chứng minh bằng phản chứng | proof by contradiction
- số hữu tỉ, số vô tỉ | rational, irrational number
- quy tắc tính luỹ thừa | laws of indices
- căn thức, trục căn thức ở mẫu | surd, rationalise the denominator
- định lí nhân tử, định lí về số dư | factor theorem, remainder theorem
- phép chia đa thức | algebraic division
- tách thành phân thức đơn giản | partial fractions
:::

Một chứng minh tốt chỉ cần mỗi bước đều có lí do rõ ràng. Khi làm việc với đa thức, định lí nhân tử thường là chìa khóa mở ra cả bài.

## Bài tập tương tự

:::exercise Chứng minh trực tiếp và phản ví dụ
a) Chứng minh rằng tổng bình phương của hai số nguyên liên tiếp bất kì là số lẻ. [3 marks]
b) Chỉ ra một phản ví dụ để chứng tỏ mệnh đề "nếu $p$ là số nguyên tố thì $2p+1$ là số nguyên tố" là sai. [2 marks]

::hint
**Kiến thức:** hai số nguyên liên tiếp là $n$ và $n+1$; số lẻ có dạng $2m+1$.

**Gợi ý các bước:**
1. Khai triển $n^2+(n+1)^2$ và viết thành $2(\ldots)+1$.
2. Thử các số nguyên tố nhỏ $p=2, 3, 5, 7$ cho tới khi $2p+1$ không là số nguyên tố.

::solution
a) Gọi hai số nguyên liên tiếp là $n$ và $n+1$. Ta có
$$n^2+(n+1)^2=n^2+n^2+2n+1=2\left(n^2+n\right)+1.$$

Vì $n^2+n$ là số nguyên nên tổng có dạng $2m+1$ với $m=n^2+n$, tức là số lẻ.

Vậy tổng bình phương của hai số nguyên liên tiếp luôn là số lẻ.

b) Với $p=2, 3, 5$, các giá trị của $2p+1$ là $5, 7, 11$, đều là số nguyên tố. Với $p=7$ (là số nguyên tố), $2p+1=15=3\times5$ không là số nguyên tố.

Vậy $p=7$ là một phản ví dụ, nên mệnh đề đã cho là sai.

**Đáp số.** a) $2\left(n^2+n\right)+1$ là số lẻ; b) $p=7$ cho $15$.
:::

:::exercise Căn bậc hai của 3
Chứng minh bằng phản chứng rằng $\sqrt3$ là số vô tỉ. Bạn được dùng kết quả của ví dụ xét hết các trường hợp ở trên: nếu $n^2$ là bội của $3$ thì $n$ là bội của $3$. [5 marks]

::hint
**Kiến thức:** chứng minh cho $\sqrt2$, thay "chẵn" bằng "bội của $3$".

**Gợi ý các bước:**
1. Giả sử $\sqrt3=\dfrac ab$ tối giản, suy ra $a^2=3b^2$.
2. Chỉ ra $a$ là bội của $3$, viết $a=3c$, rồi suy ra $b$ là bội của $3$.

::solution
Giả sử ngược lại, $\sqrt3$ là số hữu tỉ: $\sqrt3=\dfrac ab$, với $a$, $b$ là các số nguyên, $b\ne0$, và $a$, $b$ không có ước chung lớn hơn $1$.

Bình phương hai vế: $3=\dfrac{a^2}{b^2}$, suy ra $a^2=3b^2$. Do đó $a^2$ là bội của $3$, theo kết quả đã cho $a$ là bội của $3$: $a=3c$ với $c$ là số nguyên.

Thay vào, ta được $9c^2=3b^2$, suy ra $b^2=3c^2$. Do đó $b^2$ là bội của $3$, nên $b$ là bội của $3$.

Khi đó $a$ và $b$ có ước chung $3$, mâu thuẫn với giả thiết $\dfrac ab$ tối giản.

Vậy $\sqrt3$ là số vô tỉ.

**Đáp số.** Giả sử $\sqrt3=\dfrac ab$ tối giản dẫn tới ước chung $3$, mâu thuẫn.
:::

:::exercise Luỹ thừa và căn thức
a) Rút gọn $\left(27x^3\right)^{\frac23}\times x^{-\frac12}$. [3 marks]
b) Viết $\dfrac{6}{\sqrt7-2}$ dưới dạng $a+b\sqrt7$, với $a$, $b$ là các số nguyên. [3 marks]

::hint
**Kiến thức:** $27^{\frac23}=\left(\sqrt[3]{27}\right)^2=9$; $\left(\sqrt7-2\right)\left(\sqrt7+2\right)=7-4=3$.

::solution
a) Ta có $\left(27x^3\right)^{\frac23}=27^{\frac23}\left(x^3\right)^{\frac23}=9x^2$.

Do đó $9x^2\times x^{-\frac12}=9x^{2-\frac12}=9x^{\frac32}$.

b) Nhân cả tử và mẫu với $\sqrt7+2$:
$$\frac{6}{\sqrt7-2}=\frac{6\left(\sqrt7+2\right)}{7-4}=\frac{6\left(\sqrt7+2\right)}{3}=2\left(\sqrt7+2\right)=4+2\sqrt7.$$

Vậy $a=4$ và $b=2$.

**Đáp số.** a) $9x^{\frac32}$; b) $4+2\sqrt7$.
:::

:::exercise Một đa thức bậc ba khác
Cho $f(x)=x^3+2x^2-5x-6$.
a) Chứng tỏ rằng $(x-2)$ là một nhân tử của $f(x)$. [2 marks]
b) Từ đó giải phương trình $f(x)=0$. [4 marks]

::hint
**Kiến thức:** định lí nhân tử; sau đó $f(x)=(x-2)\left(x^2+bx+c\right)$.

**Gợi ý các bước:**
1. Tính $f(2)$.
2. Đồng nhất hệ số để tìm nhân tử bậc hai, rồi phân tích nó.

::solution
a) Ta có $f(2)=8+8-10-6=0$, nên theo định lí nhân tử, $(x-2)$ là một nhân tử của $f(x)$.

b) Viết $x^3+2x^2-5x-6=(x-2)\left(x^2+bx+c\right)$. Hệ số của $x^2$ cho $b-2=2$, nên $b=4$; hệ số tự do cho $-2c=-6$, nên $c=3$.

Do đó $f(x)=(x-2)\left(x^2+4x+3\right)=(x-2)(x+1)(x+3)$.

Phương trình $f(x)=0$ cho $x-2=0$, $x+1=0$ hoặc $x+3=0$.

Vậy phương trình có ba nghiệm $x=2$, $x=-1$, $x=-3$.

**Đáp số.** $x=2$, $x=-1$, $x=-3$.
:::

:::exercise Tách phân thức
Tách $\dfrac{x+7}{(x+1)(x-2)}$ thành tổng các phân thức đơn giản. [3 marks]

::hint
**Kiến thức:** $x+7\equiv A(x-2)+B(x+1)$.

**Gợi ý các bước:**
1. Thay $x=-1$ để tìm $A$.
2. Thay $x=2$ để tìm $B$.

::solution
Viết $\dfrac{x+7}{(x+1)(x-2)}\equiv\dfrac{A}{x+1}+\dfrac{B}{x-2}$, suy ra $x+7\equiv A(x-2)+B(x+1)$.

Thay $x=-1$: $6=-3A$, nên $A=-2$.

Thay $x=2$: $9=3B$, nên $B=3$.

Vậy $\dfrac{x+7}{(x+1)(x-2)}\equiv\dfrac{3}{x-2}-\dfrac{2}{x+1}$.

**Đáp số.** $\dfrac{3}{x-2}-\dfrac{2}{x+1}$.
:::

## Bài tập vận dụng

:::exercise Vì sao giấy A4 gập lại vẫn cân đối
Giấy khổ A (A3, A4, A5, …) được thiết kế sao cho khi gập đôi tờ giấy theo cạnh dài, ta được tờ khổ kế tiếp có hình dạng giống hệt. Một tờ giấy có chiều rộng $1$ đơn vị và chiều dài $\sqrt2$ đơn vị.
a) Tìm chiều rộng và chiều dài của tờ giấy sau khi gập đôi. [2 marks]
b) Chứng minh rằng tỉ số chiều dài : chiều rộng không đổi trước và sau khi gập. [3 marks]

::hint
**Kiến thức:** gập đôi làm cạnh dài $\sqrt2$ giảm một nửa; sau đó trục căn thức ở mẫu của $\dfrac{1}{\sqrt2/2}$.

::solution
a) Gập đôi làm chiều dài $\sqrt2$ giảm một nửa, nên tờ giấy mới có hai cạnh $1$ và $\dfrac{\sqrt2}{2}$. Vì $\dfrac{\sqrt2}{2}\approx0{,}71<1$ nên chiều dài mới là $1$ và chiều rộng mới là $\dfrac{\sqrt2}{2}$.

b) Trước khi gập, chiều dài : chiều rộng $=\dfrac{\sqrt2}{1}=\sqrt2$.

Sau khi gập, chiều dài : chiều rộng $=\dfrac{1}{\sqrt2/2}=\dfrac{2}{\sqrt2}=\dfrac{2\sqrt2}{2}=\sqrt2$.

Vậy tỉ số đều bằng $\sqrt2$, nên tờ giấy sau khi gập có hình dạng giống tờ ban đầu.

**Đáp số.** a) chiều rộng $\dfrac{\sqrt2}{2}$, chiều dài $1$; b) cả hai tỉ số đều bằng $\sqrt2$.
:::

:::exercise Chiếc hộp không nắp từ tấm bìa
Một chiếc hộp không nắp được làm từ tấm bìa hình chữ nhật $30$ cm × $20$ cm bằng cách cắt ở mỗi góc một hình vuông cạnh $x$ cm rồi gập các mép lên, với $0<x<10$.
a) Chứng tỏ rằng thể tích của hộp là $V=x(30-2x)(20-2x)$ cm³ và điều kiện $V=1000$ dẫn tới $x^3-25x^2+150x-250=0$. [3 marks]
b) Chứng tỏ rằng $x=5$ là một nghiệm của phương trình này và tìm giá trị chính xác của $x$ còn lại thoả mãn bài toán. [5 marks]

::hint
**Kiến thức:** đáy hộp là $(30-2x)$ × $(20-2x)$, chiều cao là $x$; sau khi chia cho $(x-5)$, dùng công thức nghiệm của phương trình bậc hai.

**Gợi ý các bước:**
1. Khai triển $x(30-2x)(20-2x)=1000$ rồi chia cho $4$.
2. Kiểm tra $x=5$, chia cho $(x-5)$, giải phương trình bậc hai và giữ nghiệm thoả mãn $0<x<10$.

::solution
a) Sau khi cắt các hình vuông, đáy hộp là hình chữ nhật $(30-2x)$ cm × $(20-2x)$ cm và chiều cao là $x$ cm, nên $V=x(30-2x)(20-2x)$.

Khai triển, $V=4x^3-100x^2+600x$. Cho $V=1000$ rồi chia hai vế cho $4$, ta được
$$x^3-25x^2+150x-250=0.$$

b) Đặt $g(x)=x^3-25x^2+150x-250$. Ta có $g(5)=125-625+750-250=0$, nên $x=5$ là một nghiệm và $(x-5)$ là một nhân tử.

Đồng nhất hệ số trong $g(x)=(x-5)\left(x^2+bx+c\right)$: $b-5=-25$, nên $b=-20$; $-5c=-250$, nên $c=50$. Do đó $g(x)=(x-5)\left(x^2-20x+50\right)$.

Giải $x^2-20x+50=0$:
$$x=\frac{20\pm\sqrt{400-200}}{2}=\frac{20\pm10\sqrt2}{2}=10\pm5\sqrt2.$$

Ta thấy $10+5\sqrt2\approx17{,}07$ không thoả mãn $0<x<10$, còn $10-5\sqrt2\approx2{,}93$ thoả mãn.

Vậy giá trị còn lại là $x=10-5\sqrt2$ (khoảng $2{,}93$ cm).

**Đáp số.** $x=5$ hoặc $x=10-5\sqrt2$.
:::

:::exercise Hai nhân tử, hai ẩn
Đa thức $f(x)=2x^3+ax^2+bx-6$, với $a$, $b$ là các hằng số, có các nhân tử $(x+2)$ và $(2x-1)$.
a) Tìm $a$ và $b$. [5 marks]
b) Từ đó phân tích $f(x)$ thành tích các nhân tử bậc nhất. [2 marks]

::hint
**Kiến thức:** $f(-2)=0$ và $f\left(\dfrac12\right)=0$ cho hai phương trình bậc nhất ẩn $a$, $b$.

::solution
a) Vì $(x+2)$ là một nhân tử nên $f(-2)=0$:
$$-16+4a-2b-6=0\iff 2a-b=11.\quad(1)$$

Vì $(2x-1)$ là một nhân tử nên $f\left(\dfrac12\right)=0$:
$$\frac14+\frac a4+\frac b2-6=0\iff a+2b=23.\quad(2)$$

Từ (1) suy ra $b=2a-11$. Thay vào (2): $a+4a-22=23$, nên $5a=45$ và $a=9$. Khi đó $b=18-11=7$.

b) Lúc này $f(x)=2x^3+9x^2+7x-6$. Ta có $(x+2)(2x-1)=2x^2+3x-2$, và đồng nhất hệ số, $f(x)=\left(2x^2+3x-2\right)(x+3)$.

Vậy $f(x)=(x+2)(2x-1)(x+3)$.

**Đáp số.** a) $a=9$, $b=7$; b) $(x+2)(2x-1)(x+3)$.
:::

:::exercise Một tổng tự triệt tiêu
a) Tách $\dfrac{1}{r(r+1)}$ thành tổng các phân thức đơn giản. [2 marks]
b) Từ đó tính giá trị chính xác của $\dfrac{1}{1\times2}+\dfrac{1}{2\times3}+\dfrac{1}{3\times4}+\cdots+\dfrac{1}{99\times100}$. [3 marks]

::hint
**Kiến thức:** $\dfrac{1}{r(r+1)}=\dfrac1r-\dfrac{1}{r+1}$; viết vài số hạng đầu và quan sát chúng triệt tiêu.

::solution
a) Viết $\dfrac{1}{r(r+1)}\equiv\dfrac Ar+\dfrac{B}{r+1}$, suy ra $1\equiv A(r+1)+Br$. Thay $r=0$ ta được $A=1$; thay $r=-1$ ta được $B=-1$.

Do đó $\dfrac{1}{r(r+1)}\equiv\dfrac1r-\dfrac{1}{r+1}$.

b) Áp dụng câu a) với $r=1, 2, \ldots, 99$:
$$\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1{99}-\frac1{100}\right).$$

Mọi số hạng trừ số hạng đầu và số hạng cuối đều triệt tiêu, nên tổng bằng $1-\dfrac1{100}=\dfrac{99}{100}$.

Vậy giá trị của tổng là $\dfrac{99}{100}$.

**Đáp số.** a) $\dfrac1r-\dfrac1{r+1}$; b) $\dfrac{99}{100}$.
:::

:::exercise Thử thách: một lôgarit vô tỉ
Chứng minh bằng phản chứng rằng $\log_2 3$ là số vô tỉ. [5 marks]

::hint
**Kiến thức:** $\log_2 3=y$ nghĩa là $2^y=3$. Luỹ thừa với số mũ nguyên dương của $2$ là số chẵn, của $3$ là số lẻ.

**Gợi ý các bước:**
1. Giả sử $\log_2 3=\dfrac pq$ với $p$, $q$ là các số nguyên dương.
2. Viết lại thành $2^p=3^q$ và so sánh tính chẵn lẻ.

::solution
Giả sử ngược lại, $\log_2 3$ là số hữu tỉ. Vì $2^1<3<2^2$ nên $1<\log_2 3<2$, tức là $\log_2 3$ dương, và ta viết được $\log_2 3=\dfrac pq$ với $p$, $q$ là các số nguyên dương.

Theo định nghĩa lôgarit, $2^{\frac pq}=3$. Nâng hai vế lên luỹ thừa $q$, ta được $2^p=3^q$.

Vì $p\ge1$ nên $2^p$ là số chẵn. Vì $3^q$ là tích của các số lẻ nên $3^q$ là số lẻ.

Một số chẵn không thể bằng một số lẻ, mâu thuẫn.

Vậy $\log_2 3$ là số vô tỉ.

**Đáp số.** Đẳng thức $2^p=3^q$ buộc một số chẵn bằng một số lẻ.
:::

:::quiz
::mc NB
Giá trị nào của $n$ là một phản ví dụ cho mệnh đề "$n^2+1$ là số nguyên tố với mọi số nguyên dương $n$"?
A. $n=1$
B. $n=2$
C. $n=3$
D. $n=4$
::key C
$3^2+1=10=2\times5$ không là số nguyên tố. Các giá trị còn lại cho $2$, $5$ và $17$, đều là số nguyên tố.

::mc TH
Giá trị của $16^{-\frac34}$ là
A. $-12$
B. $\dfrac18$
C. $8$
D. $\dfrac1{12}$
::key B
$16^{\frac34}=\left(\sqrt[4]{16}\right)^3=8$, số mũ âm cho $\dfrac18$. Nhân $16$ với $-\dfrac34$ sẽ ra đáp án sai $-12$.

::mc TH
Biểu thức nào dưới đây là một nhân tử của $x^3-4x^2+x+6$?
A. $(x-1)$
B. $(x+2)$
C. $(x+3)$
D. $(x-3)$
::key D
$27-36+3+6=0$, nên $(x-3)$ là một nhân tử. Phương án $(x+3)$ đến từ việc nhầm dấu.

::mc TH
$\dfrac{1}{\sqrt5-\sqrt3}$ bằng
A. $\dfrac{\sqrt5+\sqrt3}{2}$
B. $\dfrac{\sqrt5-\sqrt3}{2}$
C. $\sqrt5+\sqrt3$
D. $\dfrac{\sqrt5+\sqrt3}{8}$
::key A
Nhân cả tử và mẫu với $\sqrt5+\sqrt3$; mẫu trở thành $5-3=2$.

::tf TH NB TH VD
Cho $f(x)=x^3-7x-6$. Xét tính đúng sai của các mệnh đề sau:
a) $(x-1)$ là một nhân tử của $f(x)$.
b) $(x+1)$ là một nhân tử của $f(x)$.
c) $f(x)=(x+1)(x+2)(x-3)$.
d) Phương trình $f(x)=0$ có đúng hai nghiệm thực.
::key S Đ Đ S
a) Sai: $f(1)=-12\ne0$. b) Đúng: $f(-1)=-1+7-6=0$. c) Đúng: khai triển được $x^3-7x-6$. d) Sai: phương trình có ba nghiệm $-1$, $-2$ và $3$.

::sa VD
Biết $(x+2)$ là một nhân tử của $x^3+kx^2-x-2$. Tìm $k$.
::key 2
$f(-2)=-8+4k+2-2=4k-8=0$, nên $k=2$.

::sa TH
Biết $\dfrac{5x+1}{(x+1)(x-1)}\equiv\dfrac{A}{x+1}+\dfrac{B}{x-1}$. Tìm $B$.
::key 3
$5x+1\equiv A(x-1)+B(x+1)$; thay $x=1$: $6=2B$, nên $B=3$.
:::
