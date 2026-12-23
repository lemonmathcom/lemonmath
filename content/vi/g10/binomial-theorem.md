---
title: Nhị thức Newton
description: Khai triển (a+b)⁴ và (a+b)⁵ bằng tổ hợp và tam giác Pascal, tìm một hệ số, tính tổng hệ số và tính gần đúng các luỹ thừa.
minutes: 20
---

:::goals
- Hiểu vì sao các hệ số của $(a+b)^n$ là các số tổ hợp $C_n^k$.
- Khai triển $(a+b)^4$ và $(a+b)^5$, kể cả khi $a$, $b$ chứa hệ số hoặc dấu trừ.
- Tìm một hệ số hoặc số hạng không chứa $x$ trong khai triển với số mũ $4$ hoặc $5$.
- Tính tổng các hệ số và tính gần đúng các luỹ thừa như $1{,}05^4$.
:::

:::guess
Gửi $1$ triệu đồng, mỗi kì lãi $1\%$ và lãi nhập vào gốc. Sau $10$ kì bạn có khoảng bao nhiêu: $1{,}1$ triệu, $1{,}105$ triệu hay $1{,}2$ triệu đồng?
::reveal
Khoảng $1{,}105$ triệu đồng, vì $(1{,}01)^{10}\approx 1{,}1046$. Khai triển nhị thức Newton cho $(1+0{,}01)^{10}=1+10\cdot 0{,}01+45\cdot 0{,}0001+\dots=1+0{,}1+0{,}0045+\dots$: phần "lãi của lãi" $0{,}0045$ nhỏ nhưng không bằng $0$. Bài này cho bạn công thức khai triển ấy.
:::

Bạn Minh gửi tiết kiệm $20$ triệu đồng với lãi suất $5\%$ một năm, lãi được nhập vào gốc sau mỗi năm. Sau $4$ năm, số tiền là $20\cdot1{,}05^4$ triệu đồng. Không có máy tính, làm sao tính $1{,}05^4$ nhanh và chính xác? Và nếu chỉ cần biết số tiền khoảng bao nhiêu triệu, có cách nào ước lượng gọn hơn không?

Mẹo đầu tiên là tách số khó thành tổng của hai số dễ: $1{,}05^4=(1+0{,}05)^4$. Câu hỏi bây giờ thành: nhân $(a+b)$ với chính nó bốn lần thì được gì? Nhân tay thì dài và dễ sót. May là các hệ số trong kết quả không hề ngẫu nhiên; chúng chính là những con số bạn đã gặp khi đếm ở bài [Hoán vị, chỉnh hợp và tổ hợp](lesson:permutations-combinations). Hiểu được vì sao, bạn sẽ viết ra khai triển gần như không cần nháp.

## Hệ số đến từ đâu?

Ta thử với số mũ nhỏ trước, $(a+b)^3=(a+b)(a+b)(a+b)$, và nhân thật chậm để thấy chuyện gì xảy ra. Mỗi số hạng của tích được tạo ra bằng cách lấy từ **mỗi ngoặc** một chữ $a$ hoặc một chữ $b$, rồi nhân lại. Chẳng hạn lấy $b$ ở ngoặc thứ hai, $a$ ở hai ngoặc còn lại cho $a\cdot b\cdot a=a^2b$.

| Số ngoặc lấy $b$ | Số hạng | Số cách chọn các ngoặc lấy $b$ |
|---|---|---|
| $0$ | $a^3$ | $C_3^0=1$ |
| $1$ | $a^2b$ | $C_3^1=3$ |
| $2$ | $ab^2$ | $C_3^2=3$ |
| $3$ | $b^3$ | $C_3^3=1$ |

Gom các số hạng giống nhau, ta được đúng hằng đẳng thức quen thuộc:

$$(a+b)^3=a^3+3a^2b+3ab^2+b^3.$$

Bạn nhìn cột cuối của bảng: hệ số $3$ trước $a^2b$ không phải tự nhiên mà có. Nó đếm số cách chọn ra một ngoặc để lấy $b$. Nói chung, hệ số của $a^{3-k}b^k$ là số cách chọn $k$ ngoặc (trong $3$ ngoặc) để lấy $b$, tức $C_3^k$. Lập luận này chẳng dùng gì riêng cho số $3$, nên nó đúng với mọi số mũ.

## Công thức khai triển với $n=4$ và $n=5$

:::theorem Nhị thức Newton với $n=4$ và $n=5$
$$\begin{aligned}(a+b)^4&=C_4^0a^4+C_4^1a^3b+C_4^2a^2b^2+C_4^3ab^3+C_4^4b^4\\&=a^4+4a^3b+6a^2b^2+4ab^3+b^4,\\[4pt](a+b)^5&=C_5^0a^5+C_5^1a^4b+C_5^2a^3b^2+C_5^3a^2b^3+C_5^4ab^4+C_5^5b^5\\&=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5.\end{aligned}$$
:::

**Vì sao?** Như với $(a+b)^3$: số hạng $a^{n-k}b^k$ xuất hiện mỗi khi ta chọn $k$ trong $n$ ngoặc để lấy $b$, và có $C_n^k$ cách chọn như vậy. Mỗi khai triển có $n+1$ số hạng; số mũ của $a$ giảm dần từ $n$ về $0$, số mũ của $b$ tăng dần từ $0$ đến $n$, và tổng hai số mũ luôn bằng $n$.

Các hệ số xếp thành **tam giác Pascal**: mỗi số (trừ hai số $1$ ở hai đầu) bằng tổng hai số ngay phía trên nó, vì $C_n^{k-1}+C_n^k=C_{n+1}^k$.

$$\begin{array}{ccccccccccc}
 & & & & & 1 & & & & & \\
 & & & & 1 & & 1 & & & & \\
 & & & 1 & & 2 & & 1 & & & \\
 & & 1 & & 3 & & 3 & & 1 & & \\
 & 1 & & 4 & & 6 & & 4 & & 1 & \\
1 & & 5 & & 10 & & 10 & & 5 & & 1
\end{array}$$

Hàng thứ $n$ (tính từ hàng $0$ ở đỉnh) liệt kê $C_n^0, C_n^1, \dots, C_n^n$.

![Tam giác Pascal từ hàng 0 đến hàng 5. Hai mũi tên nối hai số 3 ở hàng 3 tới số 6 ở hàng 4.](/assets/img/lesson-figures/pascal-binomial.svg)

## Khai triển một nhị thức

Khi khai triển, bạn chỉ cần ba bước: xác định $a$ và $b$ (nhớ mang theo cả hệ số và dấu), lấy hàng hệ số trong tam giác Pascal, rồi nâng **cả** $a$ lẫn $b$ lên luỹ thừa. Bước cuối là chỗ hay sót nhất, nên ta viết đủ ngoặc cho chắc.

:::example Khai triển $(x+2)^4$
Khai triển $(x+2)^4$.

**Lời giải.** Áp dụng công thức với $a=x$, $b=2$ và hàng hệ số $1, 4, 6, 4, 1$:

$$\begin{aligned}(x+2)^4&=x^4+4x^3\cdot2+6x^2\cdot2^2+4x\cdot2^3+2^4\\&=x^4+8x^3+24x^2+32x+16.\end{aligned}$$

Vậy $(x+2)^4=x^4+8x^3+24x^2+32x+16$.

**Kiểm tra.** Thay $x=1$: vế trái $3^4=81$, vế phải $1+8+24+32+16=81$.
:::

Gặp dấu trừ cũng đừng ngại. Cứ coi $b$ là một số âm: luỹ thừa bậc chẵn của nó dương, bậc lẻ thì âm, nên dấu các số hạng cứ thế đan xen nhau.

:::example Có dấu trừ
Khai triển $(2x-1)^5$.

**Lời giải.** Lấy $a=2x$, $b=-1$ và hàng hệ số $1, 5, 10, 10, 5, 1$. Nâng cả $2$ lẫn $x$ lên luỹ thừa:

$$\begin{aligned}(2x-1)^5&=(2x)^5+5(2x)^4(-1)+10(2x)^3(-1)^2+10(2x)^2(-1)^3+5(2x)(-1)^4+(-1)^5\\&=32x^5-80x^4+80x^3-40x^2+10x-1.\end{aligned}$$

Vậy $(2x-1)^5=32x^5-80x^4+80x^3-40x^2+10x-1$.
:::

## Chỉ tìm một hệ số

Đề bài nhiều khi chỉ hỏi một số hạng. Viết hết cả khai triển thì vừa mất công vừa dễ nhầm. Thay vào đó, ta viết một số hạng "đại diện": trong $(a+b)^n$, số hạng chứa $b^k$ là $C_n^ka^{n-k}b^k$. Rồi chỉ việc chọn $k$ cho đúng chỗ cần tìm.

:::example Hệ số của $x^3$
Tìm hệ số của $x^3$ trong khai triển $(1+2x)^5$.

**Lời giải.** Số hạng chứa $(2x)^k$ là $C_5^k\cdot1^{5-k}(2x)^k=C_5^k2^kx^k$. Số mũ của $x$ bằng $3$ khi $k=3$:

$$C_5^3\cdot2^3=10\cdot8=80.$$

Vậy hệ số của $x^3$ là $80$.
:::

Khi $x$ nằm cả ở mẫu thì sao? Cách làm vẫn y như vậy, chỉ cần cẩn thận hơn một chút: gom tất cả các luỹ thừa của $x$ lại thành một số mũ, rồi cho số mũ ấy bằng số mũ cần tìm.

:::example Số hạng không chứa $x$
Tìm số hạng không chứa $x$ trong khai triển $\left(x+\dfrac2x\right)^4$ (với $x\ne0$).

**Lời giải.** Số hạng tổng quát là

$$C_4^k\,x^{4-k}\left(\dfrac2x\right)^k=C_4^k\,2^k\,x^{4-2k}.$$

Số hạng không chứa $x$ ứng với $4-2k=0$, tức $k=2$:

$$C_4^2\cdot2^2=6\cdot4=24.$$

Vậy số hạng không chứa $x$ là $24$.
:::

## Tổng các hệ số và tính gần đúng

Có một mẹo nhỏ rất đáng nhớ. Thay $x=1$ vào một đa thức thì mọi luỹ thừa của $x$ đều bằng $1$, mỗi số hạng chỉ còn lại hệ số của nó, nên ta được ngay **tổng các hệ số**. Thay $a=b=1$ vào công thức khai triển cho $C_5^0+C_5^1+\cdots+C_5^5=2^5=32$.

:::example Tổng các hệ số
Tính tổng các hệ số trong khai triển $(3x-1)^5$.

**Lời giải.** Không cần khai triển: thay $x=1$ vào cả hai vế của đẳng thức khai triển:

$$(3\cdot1-1)^5=2^5=32.$$

Vậy tổng các hệ số là $32$. (Khai triển đầy đủ là $243x^5-405x^4+270x^3-90x^2+15x-1$, và $243-405+270-90+15-1=32$.)
:::

Đến đây ta đã đủ đồ nghề để quay lại khoản tiết kiệm của Minh. Bạn để ý xem các số hạng nhỏ đi nhanh thế nào: đó chính là lí do ước lượng bằng vài số hạng đầu lại tốt đến vậy.

:::example Khoản tiết kiệm của Minh
Tính $1{,}05^4$ bằng công thức khai triển, rồi tính số tiền của Minh sau $4$ năm. Nếu chỉ dùng ba số hạng đầu thì sai lệch bao nhiêu?

**Lời giải.** Viết $1{,}05=1+0{,}05$ và dùng hàng hệ số $1, 4, 6, 4, 1$:

$$\begin{aligned}1{,}05^4&=1+4\cdot0{,}05+6\cdot0{,}05^2+4\cdot0{,}05^3+0{,}05^4\\&=1+0{,}2+0{,}015+0{,}0005+0{,}00000625\\&=1{,}21550625.\end{aligned}$$

Số tiền sau $4$ năm là $20\,000\,000\cdot1{,}21550625=24\,310\,125$ đồng.

Ba số hạng đầu cho $1+0{,}2+0{,}015=1{,}215$, tức $24\,300\,000$ đồng, chỉ lệch $10\,125$ đồng.

Vậy sau $4$ năm Minh có $24\,310\,125$ đồng; ước lượng bằng ba số hạng đầu cho khoảng $24{,}3$ triệu đồng, đủ tốt khi chỉ cần con số tròn.
:::

:::warning Những sai lầm thường gặp
Mấy chỗ dưới đây rất hay gặp trong bài kiểm tra. Đọc kĩ một lần, lúc làm bài bạn sẽ tự dừng lại kiểm tra đúng chỗ.

- **Quên nâng hệ số lên luỹ thừa.** Viết số hạng $10(2x)^3(-1)^2$ thành $10\cdot2x^3$. Sai vì $(2x)^3=8x^3$. Đúng: $10\cdot8x^3=80x^3$.
- **Mất dấu.** Trong $(2x-1)^5$ viết mọi số hạng đều dương. Sai vì $(-1)^k$ âm khi $k$ lẻ. Đúng: dấu đan xen $+,-,+,-,+,-$.
- **Viết $(a+b)^n=a^n+b^n$.** Sai: với $a=b=1$, $n=4$ thì vế trái bằng $16$, vế phải bằng $2$. Đúng: phải có đủ $n+1$ số hạng.
- **Nhầm vị trí số hạng.** Số hạng chứa $b^k$ là số hạng **thứ $k+1$** (vì bắt đầu từ $k=0$). Chẳng hạn trong $(a+b)^5$, số hạng thứ ba là $C_5^2a^3b^2=10a^3b^2$.
:::

## Thuật ngữ

:::terms
- công thức nhị thức Newton | binomial theorem
- hệ số nhị thức | binomial coefficient
- tam giác Pascal | Pascal's triangle
- số hạng tổng quát | general term
- khai triển | expansion
- số hạng không chứa $x$ | constant term
- tổng các hệ số | sum of coefficients
- giá trị gần đúng | approximation
:::

## Tóm tắt

- Hệ số của $a^{n-k}b^k$ trong $(a+b)^n$ là $C_n^k$: số cách chọn $k$ ngoặc để lấy $b$.
- $(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4$.
- $(a+b)^5=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5$.
- Các hệ số là một hàng của tam giác Pascal; khai triển có $n+1$ số hạng.
- Tìm một hệ số: viết $C_n^ka^{n-k}b^k$, gom số mũ của $x$, chọn $k$.
- Tổng các hệ số: thay $x=1$. Tính gần đúng $(1+h)^n$ với $h$ nhỏ: dùng vài số hạng đầu.

Câu hỏi đầu bài về $1{,}05^4$ hoá ra không cần máy tính: chỉ cần nhớ rằng mỗi hệ số đếm số cách chọn ngoặc, rồi cộng vài số hạng là đủ. Nếu quên công thức, bạn cứ vẽ lại tam giác Pascal; nó luôn ở đó để giúp bạn.

## Luyện tập

**Gợi ý cho bài đầu.** Số mũ của biến giảm thế nào qua các số hạng liên tiếp?

:::exercise
Khai triển $(x+1)^5$.

::hint
**Kiến thức:** hàng $5$ của tam giác Pascal là $1, 5, 10, 10, 5, 1$.

**Gợi ý các bước:**
1. Viết các luỹ thừa giảm dần của $x$.
2. Ghép với hàng hệ số.

::solution
Áp dụng công thức nhị thức Newton với $a=x$, $b=1$, $n=5$, ta có
$$(x+1)^5=C_5^0x^5+C_5^1x^4\cdot1+C_5^2x^3\cdot1^2+C_5^3x^2\cdot1^3+C_5^4x\cdot1^4+C_5^5\cdot1^5.$$

Các hệ số tổ hợp là $C_5^0=1$, $C_5^1=5$, $C_5^2=10$, $C_5^3=10$, $C_5^4=5$, $C_5^5=1$ (đây cũng là hàng ứng với $n=5$ của tam giác Pascal).

Vì mọi luỹ thừa của $b=1$ đều bằng $1$ nên
$$(x+1)^5=x^5+5x^4+10x^3+10x^2+5x+1.$$

Vậy $(x+1)^5=x^5+5x^4+10x^3+10x^2+5x+1$.

**Đáp số.** $(x+1)^5=x^5+5x^4+10x^3+10x^2+5x+1$.
:::

:::exercise
Khai triển $(x-3)^4$.

::hint
**Kiến thức:** công thức $(a+b)^4$ với $b=-3$; dấu đan xen.

**Gợi ý các bước:**
1. Tính $(-3)^1$, $(-3)^2$, $(-3)^3$, $(-3)^4$.
2. Nhân với hàng hệ số $1, 4, 6, 4, 1$.

::solution
Áp dụng công thức nhị thức Newton với $a=x$, $b=-3$, $n=4$. Các hệ số tổ hợp là $C_4^0=1$, $C_4^1=4$, $C_4^2=6$, $C_4^3=4$, $C_4^4=1$.

Ta có
$$(x-3)^4=x^4+4x^3(-3)+6x^2(-3)^2+4x(-3)^3+(-3)^4.$$

Tính các luỹ thừa: $(-3)^2=9$, $(-3)^3=-27$, $(-3)^4=81$. Thay vào, ta được
$$\begin{aligned}(x-3)^4&=x^4+4x^3(-3)+6x^2\cdot9+4x(-27)+81\\&=x^4-12x^3+54x^2-108x+81.\end{aligned}$$

Vậy $(x-3)^4=x^4-12x^3+54x^2-108x+81$.

**Đáp số.** $(x-3)^4=x^4-12x^3+54x^2-108x+81$.
:::

:::exercise
Tìm hệ số của $x^2$ trong khai triển $(3+x)^5$.

::hint
**Kiến thức:** số hạng chứa $x^k$ trong $(3+x)^5$ là $C_5^k3^{5-k}x^k$.

**Gợi ý các bước:**
1. Chọn $k=2$.
2. Tính $C_5^2\cdot3^3$.

::solution
Theo công thức nhị thức Newton, số hạng tổng quát của khai triển $(3+x)^5$ là $C_5^k3^{5-k}x^k$ (với $k=0, 1, \dots, 5$).

Số hạng chứa $x^2$ ứng với $k=2$, đó là $C_5^2\cdot3^{5-2}x^2=C_5^2\cdot3^3x^2$.

Ta có $C_5^2=\dfrac{5!}{2!\,3!}=10$ và $3^3=27$. Suy ra hệ số của $x^2$ là $10\cdot27=270$.

Vậy hệ số của $x^2$ trong khai triển $(3+x)^5$ là $270$.

**Đáp số.** $270$.
:::

:::exercise
Rút gọn biểu thức $(x+y)^4+(x-y)^4$.

::hint
**Kiến thức:** trong $(x-y)^4$, các số hạng chứa luỹ thừa lẻ của $y$ đổi dấu.

**Gợi ý các bước:**
1. Khai triển cả hai biểu thức.
2. Cộng lại: các số hạng chứa $y$, $y^3$ triệt tiêu.

::solution
Áp dụng công thức nhị thức Newton với $n=4$ (các hệ số là $1, 4, 6, 4, 1$), ta có
$$(x+y)^4=x^4+4x^3y+6x^2y^2+4xy^3+y^4,$$
$$(x-y)^4=x^4-4x^3y+6x^2y^2-4xy^3+y^4.$$

Cộng hai khai triển theo từng vế:
$$\begin{aligned}(x+y)^4+(x-y)^4&=\left(x^4+4x^3y+6x^2y^2+4xy^3+y^4\right)+\left(x^4-4x^3y+6x^2y^2-4xy^3+y^4\right)\\&=2x^4+12x^2y^2+2y^4.\end{aligned}$$

Ở bước trên, các số hạng $4x^3y$ và $-4x^3y$ triệt tiêu, các số hạng $4xy^3$ và $-4xy^3$ cũng triệt tiêu; các số hạng còn lại được cộng đôi: $x^4+x^4=2x^4$, $6x^2y^2+6x^2y^2=12x^2y^2$, $y^4+y^4=2y^4$.

Vậy $(x+y)^4+(x-y)^4=2x^4+12x^2y^2+2y^4$.

**Đáp số.** $2x^4+12x^2y^2+2y^4$.
:::

:::exercise
Xét khai triển $(1-2x)^5$. Mỗi khẳng định sau đúng hay sai?

a) Khai triển có $6$ số hạng.
b) Hệ số của $x^2$ là $40$.
c) Tổng các hệ số bằng $1$.
d) Số hạng chứa $x^5$ là $32x^5$.

::hint
**Kiến thức:** $(a+b)^5$ có $6$ số hạng; số hạng chứa $x^k$ là $C_5^k(-2x)^k$; tổng các hệ số có được khi thay $x=1$.

**Gợi ý các bước:**
1. Viết số hạng tổng quát $C_5^k(-2)^kx^k$.
2. Thay $k=2$ và $k=5$.
3. Thay $x=1$ để tính tổng hệ số.

::solution
Theo công thức nhị thức Newton, số hạng tổng quát của khai triển $(1-2x)^5$ là
$$C_5^k\cdot1^{5-k}(-2x)^k=C_5^k(-2)^kx^k\quad(k=0, 1, \dots, 5).$$

a) **Đúng.** Khai triển $(a+b)^n$ có $n+1$ số hạng; với $n=5$ ta có $5+1=6$ số hạng.

b) **Đúng.** Hệ số của $x^2$ ứng với $k=2$, bằng $C_5^2(-2)^2=10\cdot4=40$.

c) **Sai.** Tổng các hệ số của khai triển là giá trị của biểu thức tại $x=1$, tức là $(1-2\cdot1)^5=(-1)^5=-1$, khác $1$.

d) **Sai.** Số hạng chứa $x^5$ ứng với $k=5$, bằng $C_5^5(-2)^5x^5=-32x^5$, khác $32x^5$.

Vậy các mệnh đề a), b) đúng; các mệnh đề c), d) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Sai; d) Sai.
:::

:::exercise
Tìm hệ số của $x^4$ trong khai triển $\left(x^2+\dfrac2x\right)^5$ (với $x\ne0$).

::hint
**Kiến thức:** số hạng tổng quát $C_5^k(x^2)^{5-k}\left(\dfrac2x\right)^k$.

**Gợi ý các bước:**
1. Gom số mũ của $x$: $2(5-k)-k=10-3k$.
2. Giải $10-3k=4$.
3. Tính hệ số.

::solution
Theo công thức nhị thức Newton, số hạng tổng quát của khai triển $\left(x^2+\dfrac2x\right)^5$ (với $x\ne0$) là $C_5^k(x^2)^{5-k}\left(\dfrac2x\right)^k$, với $k=0, 1, \dots, 5$. Rút gọn:
$$C_5^k(x^2)^{5-k}\left(\frac2x\right)^k=C_5^k\cdot x^{10-2k}\cdot2^kx^{-k}=C_5^k2^kx^{10-3k}.$$

Số hạng chứa $x^4$ ứng với $10-3k=4$, suy ra $3k=6$, tức là $k=2$ (thoả mãn $k$ nguyên và $0\le k\le5$).

Với $k=2$, hệ số của $x^4$ là $C_5^2\cdot2^2=10\cdot4=40$.

Vậy hệ số của $x^4$ trong khai triển đã cho là $40$.

**Đáp số.** $40$.
:::

:::exercise
Một máy lọc nước giá $10$ triệu đồng, mỗi năm giá trị của nó giảm $2\%$ so với năm trước. Dùng ba số hạng đầu của khai triển $(1-0{,}02)^5$ để ước lượng giá trị của máy sau $5$ năm.

::hint
**Kiến thức:** sau $5$ năm giá trị là $10\cdot0{,}98^5$ triệu đồng; $(1+h)^5\approx1+5h+10h^2$ khi $h$ nhỏ.

**Gợi ý các bước:**
1. Viết $0{,}98^5=(1-0{,}02)^5$.
2. Tính $1+5(-0{,}02)+10(-0{,}02)^2$.
3. Nhân với $10$ triệu đồng.

::solution
Gọi $V$ (đồng) là giá trị của máy lọc nước sau $5$ năm ($V>0$).

Mỗi năm giá trị của máy giảm $2\%$ so với năm trước, tức là còn $100\%-2\%=98\%=1-0{,}02$ giá trị năm trước. Sau $5$ năm, ta có
$$V=10\,000\,000\cdot(1-0{,}02)^5.$$

Theo công thức nhị thức Newton, $(1-0{,}02)^5=1-C_5^1\cdot0{,}02+C_5^2\cdot0{,}02^2-\cdots$. Ba số hạng đầu là $1$, $-5\cdot0{,}02$ và $10\cdot0{,}02^2$, nên
$$0{,}98^5\approx1-5\cdot0{,}02+10\cdot0{,}02^2=1-0{,}1+0{,}004=0{,}904.$$

Suy ra $V\approx10\,000\,000\cdot0{,}904=9\,040\,000$ (đồng).

Kiểm tra: giá trị đúng là $10\,000\,000\cdot0{,}98^5=9\,039\,207{,}968$ đồng, nên sai số là $9\,040\,000-9\,039\,207{,}968=792{,}032$ đồng, chưa tới $800$ đồng.

Vậy sau $5$ năm, máy lọc nước có giá trị khoảng $9\,040\,000$ đồng.

**Đáp số.** Khoảng $9\,040\,000$ đồng.
:::

:::exercise
(Ôn tập bài [Hoán vị, chỉnh hợp và tổ hợp](lesson:permutations-combinations)) Cho tập $X=\{1; 2; 3; 4; 5\}$.

(a) Với mỗi $k=0, 1, \dots, 5$, tập $X$ có bao nhiêu tập con gồm $k$ phần tử? (b) Dùng công thức khai triển để giải thích vì sao $X$ có tất cả $32$ tập con.

::hint
**Kiến thức:** số tập con $k$ phần tử của tập $5$ phần tử là $C_5^k$; thay $a=b=1$ vào $(a+b)^5$.

**Gợi ý các bước:**
1. Tính $C_5^0, \dots, C_5^5$.
2. Cộng lại và so sánh với $(1+1)^5$.

::solution
(a) Mỗi tập con gồm $k$ phần tử của tập $X$ (có $5$ phần tử) là một tổ hợp chập $k$ của $5$ phần tử, nên số tập con như vậy là $C_5^k=\dfrac{5!}{k!\,(5-k)!}$.

Lần lượt cho $k=0, 1, \dots, 5$:
$$C_5^0=1,\quad C_5^1=5,\quad C_5^2=\frac{5!}{2!\,3!}=10,\quad C_5^3=\frac{5!}{3!\,2!}=10,\quad C_5^4=5,\quad C_5^5=1.$$

Vậy với $k=0, 1, 2, 3, 4, 5$, số tập con gồm $k$ phần tử của $X$ lần lượt là $1, 5, 10, 10, 5, 1$.

(b) Mỗi tập con của $X$ có số phần tử $k$ nào đó từ $0$ đến $5$, nên số tất cả các tập con của $X$ là $C_5^0+C_5^1+C_5^2+C_5^3+C_5^4+C_5^5$.

Theo công thức nhị thức Newton, $(a+b)^5=C_5^0a^5+C_5^1a^4b+\cdots+C_5^5b^5$. Thay $a=b=1$ vào, ta được
$$C_5^0+C_5^1+\cdots+C_5^5=(1+1)^5=2^5=32.$$

Kiểm tra bằng kết quả ý (a): $1+5+10+10+5+1=32$.

Vậy $X$ có tất cả $32$ tập con.

**Đáp số.** (a) $1, 5, 10, 10, 5, 1$; (b) $1+5+10+10+5+1=2^5=32$.
:::

:::exercise Thử thách
Tìm hệ số của $x^2$ trong khai triển của $(1+x)(1+2x)^4$.

::hint
**Kiến thức:** $x^2$ trong tích có được từ $1\cdot(\text{số hạng } x^2)$ và $x\cdot(\text{số hạng } x)$.

**Gợi ý các bước:**
1. Tìm hệ số của $x$ và $x^2$ trong $(1+2x)^4$.
2. Cộng hai đóng góp.

::solution
Trước hết khai triển $(1+2x)^4$. Theo công thức nhị thức Newton, số hạng tổng quát là $C_4^k(2x)^k=C_4^k2^kx^k$.

Với $k=0$, hệ số tự do là $1$. Với $k=1$, hệ số của $x$ là $C_4^1\cdot2=8$. Với $k=2$, hệ số của $x^2$ là $C_4^2\cdot2^2=6\cdot4=24$. Do đó
$$(1+2x)^4=1+8x+24x^2+\cdots,$$
trong đó các số hạng còn lại có bậc từ $3$ trở lên.

Trong tích $(1+x)(1+2x)^4$, số hạng chứa $x^2$ nhận được từ hai cách: $1\cdot24x^2$ và $x\cdot8x$.

Suy ra hệ số của $x^2$ là $24+8=32$.

Vậy hệ số của $x^2$ trong khai triển của $(1+x)(1+2x)^4$ là $32$.

**Đáp số.** $32$.
:::

:::exercise Thử thách
Không dùng máy tính, hãy so sánh $1{,}1^5$ với $1{,}6$.

::hint
**Kiến thức:** $(1+0{,}1)^5$ khai triển theo hàng hệ số $1, 5, 10, 10, 5, 1$; mọi số hạng đều dương.

**Gợi ý các bước:**
1. Tính ba số hạng đầu: đã vượt $1{,}6$ chưa?
2. Nếu cần, tính đủ sáu số hạng.

::solution
Viết $1{,}1=1+0{,}1$ và áp dụng công thức nhị thức Newton với $n=5$:
$$\begin{aligned}1{,}1^5=(1+0{,}1)^5&=C_5^0+C_5^1\cdot0{,}1+C_5^2\cdot0{,}1^2+C_5^3\cdot0{,}1^3+C_5^4\cdot0{,}1^4+C_5^5\cdot0{,}1^5\\&=1+5\cdot0{,}1+10\cdot0{,}01+10\cdot0{,}001+5\cdot0{,}0001+0{,}00001\\&=1{,}61051.\end{aligned}$$

Ba số hạng đầu cho $1+0{,}5+0{,}1=1{,}6$.

Các số hạng còn lại là $0{,}01$, $0{,}0005$ và $0{,}00001$ đều dương, nên tổng của chúng dương. Do đó $1{,}1^5$ lớn hơn $1{,}6$.

Vậy $1{,}1^5>1{,}6$.

**Đáp số.** $1{,}1^5=1{,}61051>1{,}6$.
:::

## Kiểm tra mini

:::warmup
? Khai triển $(a+b)^2$.
= $a^2+2ab+b^2$.
? Khai triển $(a+b)^4$ có bao nhiêu số hạng?
= $5$ số hạng (luôn nhiều hơn số mũ $1$).
? Hệ số của $x^3$ trong khai triển $(1+x)^4$ là bao nhiêu?
= $C_4^3=4$.
:::

:::quiz
::mc NB
Khai triển $(x-1)^4$ là
A. $x^4-4x^3+6x^2-4x+1$.
B. $x^4+4x^3+6x^2+4x+1$.
C. $x^4-1$.
D. $x^4-4x^3-6x^2-4x-1$.
::key A
Dùng hàng $1, 4, 6, 4, 1$ với $b=-1$: luỹ thừa lẻ của $-1$ âm, luỹ thừa chẵn dương, nên dấu đan xen. Phương án C là lỗi viết $(a+b)^n=a^n+b^n$.

::mc TH
Hệ số của $x^3$ trong khai triển $(2x+1)^4$ là
A. $4$.
B. $8$.
C. $24$.
D. $32$.
::key D
Số hạng chứa $x^3$ là $C_4^3(2x)^3\cdot1=4\cdot8x^3=32x^3$. Phương án A quên luỹ thừa hệ số $2$; B quên $C_4^3$; C là hệ số của $x^2$.

::mc VD
Số hạng không chứa $x$ trong khai triển $\left(x-\dfrac2x\right)^4$ (với $x\ne0$) là
A. $-24$.
B. $6$.
C. $12$.
D. $24$.
::key D
Số hạng tổng quát $C_4^k\,x^{4-k}\left(-\dfrac2x\right)^k=C_4^k(-2)^kx^{4-2k}$. Cần $4-2k=0$, tức $k=2$: $6\cdot(-2)^2=24$ (luỹ thừa chẵn nên dương).

::mc TH
Tổng các hệ số trong khai triển $(2x-3)^5$ là
A. $-1$.
B. $1$.
C. $3125$.
D. $-243$.
::key A
Thay $x=1$: $(2-3)^5=(-1)^5=-1$. Phương án D là kết quả khi thay $x=0$ (số hạng không chứa $x$), C là $(2+3)^5$ do bỏ dấu trừ.

::tf TH TH TH TH
Cho khai triển $(1+3x)^4=a_0+a_1x+a_2x^2+a_3x^3+a_4x^4$.
a) $a_1=12$.
b) $a_2=18$.
c) $a_0+a_1+a_2+a_3+a_4=256$.
d) Số hạng thứ ba của khai triển là $54x^2$.
::key Đ S Đ Đ
a) Đúng: $C_4^1\cdot3=12$. b) Sai: $a_2=C_4^2\cdot3^2=54$ (giá trị $18$ là do quên bình phương $3$). c) Đúng: thay $x=1$ được $4^4=256$. d) Đúng: số hạng thứ ba ứng với $k=2$, là $54x^2$.

::sa VD
Tìm hệ số của $x^2$ trong khai triển $(x-2)^5$.
::key -80
Số hạng chứa $x^2$ là $C_5^3x^2(-2)^3=10\cdot(-8)x^2=-80x^2$.

::sa VD
Tìm hệ số của $x^3$ trong khai triển $(x+2)(x-1)^4$.
::key -2
$(x-1)^4=x^4-4x^3+6x^2-4x+1$. Số hạng $x^3$ của tích đến từ $x\cdot6x^2$ và $2\cdot(-4x^3)$, nên hệ số là $6-8=-2$.

::sa VD
Quán pizza cho khách tự chọn lớp phủ từ $5$ loại: phô mai, nấm, xúc xích, dứa, ngô. Khách có thể chọn bao nhiêu loại tuỳ thích, kể cả không chọn loại nào. Có tất cả bao nhiêu chiếc pizza khác nhau?
::key 32
Số cách chọn là $C_5^0+C_5^1+C_5^2+C_5^3+C_5^4+C_5^5$. Thay $a=b=1$ vào khai triển $(a+b)^5$, ta được tổng này bằng $2^5=32$.
:::

:::quiz Tìm lỗi sai
::mc TH
Xét $(x+2)^3$.
Bước 1. $\binom31=3$.
Bước 2. $\binom32=3$.
Bước 3. $3x^2\cdot2=3x^2$.
Bước 4. $2^3=8$.
Lời giải trên sai từ bước nào?
A. Bước 1.
B. Bước 2.
C. Bước 3.
D. Bước 4.
::key C
Kiểm tra lại bằng nhận xét $3\cdot2=6$.

Bước 3 sai. Viết đúng là $3x^2\cdot2=6x^2$.
:::

:::story
Gấp tờ giấy làm đôi theo chiều dọc, mở ra rồi viết số một ở đầu nếp gấp. Ở hàng kế tiếp, viết hai số một nằm hai bên. Từ đây, mỗi hàng đều bắt đầu và kết thúc bằng một. Số ở giữa bằng tổng hai số nằm ngay phía trên nó, một bên trái và một bên phải.

Bạn đang dựng tam giác số thường mang tên Blaise Pascal. Những cách sắp xếp như vậy đã được biết đến từ trước Pascal. Điều thú vị trong công trình của ông là cách ông tìm và chứng minh những quan hệ giữa các số trong tam giác. Một hình nhỏ có thể dùng để suy nghĩ về nhiều bài toán tưởng như rất xa nhau.

Hãy nhìn hàng có bốn số. Bạn đọc được một, ba, ba, một. Bây giờ viết ba ngoặc giống nhau, mỗi ngoặc là tổng của a và b. Khi nhân, bạn phải chọn một chữ từ mỗi ngoặc.

Muốn thu được tích gồm hai chữ a và một chữ b, bạn có thể lấy b ở ngoặc đầu, ngoặc giữa hoặc ngoặc cuối. Ba cách chọn tạo ra cùng một hạng tử. Thế là số ba trên giấy đã có một lời giải thích.

Còn số ba nằm đối xứng qua nếp gấp thì sao? Thử đổi vai hai chữ rồi kể lại câu chuyện bằng lời của bạn. Lần sau khi quên một hệ số trong khai triển nhị thức, bạn có thể tự tìm lại bằng cách đếm những lựa chọn như thế.

<small>Nguồn · [MacTutor](https://mathshistory.st-andrews.ac.uk/Strick/Pascal.pdf#page=3) · [Wolfram MathWorld](https://mathworld.wolfram.com/PascalsTriangle.html)</small>
:::
