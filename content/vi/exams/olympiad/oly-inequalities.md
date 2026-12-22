---
title: "Bất đẳng thức: bình phương, Cô-si và Bunhiacốpxki"
description: "Bất đẳng thức Olympic nâng cao: bình phương không âm, bất đẳng thức Cô-si (AM-GM), Bunhiacốpxki và cách tìm giá trị nhỏ nhất, lớn nhất."
minutes: 50
---

:::goals
- Chứng minh bất đẳng thức bằng cách viết hiệu hai vế thành tổng các bình phương.
- Dùng bất đẳng thức Cô-si (AM-GM) để tìm giá trị nhỏ nhất của một tổng hoặc giá trị lớn nhất của một tích.
- Dùng bất đẳng thức Bunhiacốpxki (Cauchy-Schwarz), kể cả dạng phân thức, khi đề cho một điều kiện ràng buộc các biến.
- Luôn kiểm tra khi nào xảy ra dấu bằng, để "giá trị nhỏ nhất" bạn tìm được thực sự đạt được.
:::

Ở mức UKMT Senior hay AMC 12, câu hỏi kiểu "tìm giá trị nhỏ nhất của ..." hay "chứng minh ... với mọi $x$ dương" xuất hiện gần như trong mọi đề. Nhiều bạn thử dùng đạo hàm, hoặc thử vài số rồi đoán. Có một con đường ngắn hơn nhiều: ba công cụ nhỏ, cùng dựa trên một sự thật đơn giản là bình phương thì không bao giờ âm. Khi đã quen, những câu này thường chỉ cần hai, ba dòng.

## Bình phương không bao giờ âm

Với mọi số thực $t$ ta có $t^2\ge0$, dấu bằng chỉ xảy ra khi $t=0$. Lấy $t=a-b$, ta được bất đẳng thức hữu ích nhất:

$$a^2+b^2\ge 2ab,$$

dấu bằng chỉ xảy ra khi $a=b$. Để chứng minh một bất đẳng thức, bước đầu tốt là chuyển hết sang một vế rồi thử viết thành **tổng các bình phương**.

:::example Ba bình phương
Chứng minh $a^2+b^2+c^2\ge ab+bc+ca$ với mọi số thực $a$, $b$, $c$. Khi nào xảy ra dấu bằng?

**Lời giải.** Viết bất đẳng thức $a^2+b^2\ge2ab$ ba lần, mỗi lần cho một cặp:

$$a^2+b^2\ge2ab,\quad b^2+c^2\ge2bc,\quad c^2+a^2\ge2ca.$$

Cộng lại được $2(a^2+b^2+c^2)\ge2(ab+bc+ca)$. Chia hai vế cho $2$ ta có điều phải chứng minh.

Dấu bằng cần $a=b$, $b=c$ và $c=a$ cùng lúc, tức là $a=b=c$.
:::

## Bất đẳng thức Cô-si (AM-GM)

Với hai số không âm, **trung bình cộng** luôn lớn hơn hoặc bằng **trung bình nhân**:

:::theorem Bất đẳng thức Cô-si (AM-GM)
Nếu $a\ge0$ và $b\ge0$ thì $\dfrac{a+b}{2}\ge\sqrt{ab}$, dấu bằng chỉ xảy ra khi $a=b$. Với ba số không âm, $\dfrac{a+b+c}{3}\ge\sqrt[3]{abc}$, dấu bằng chỉ xảy ra khi $a=b=c$.
:::

Dạng hai số chính là $(\sqrt a-\sqrt b)^2\ge0$ viết ra. Cô-si là công cụ đúng trong hai tình huống: khi **tích không đổi** và cần **tổng** nhỏ nhất, và khi **tổng không đổi** và cần **tích** lớn nhất.

:::example Một số cộng nghịch đảo của nó
Tìm giá trị nhỏ nhất của $x+\dfrac{9}{x}$ với $x>0$.

**Lời giải.** Tích của hai số hạng là $x\cdot\dfrac9x=9$, không đổi. Theo Cô-si,

$$x+\dfrac9x\ge2\sqrt{x\cdot\dfrac9x}=2\sqrt9=6.$$

Dấu bằng xảy ra khi $x=\dfrac9x$, tức là $x^2=9$, nên $x=3$. Kiểm tra: $3+\dfrac93=6$.

Vậy giá trị nhỏ nhất là $6$, đạt tại $x=3$.
:::

:::example Tách một số hạng
Tìm giá trị nhỏ nhất của $x^2+\dfrac{16}{x}$ với $x>0$.

**Lời giải.** Dùng nguyên hai số hạng thì không được, vì tích $16x$ của chúng không cố định. Thay vào đó, tách $\dfrac{16}{x}$ thành hai nửa bằng nhau và dùng Cô-si cho ba số:

$$x^2+\dfrac8x+\dfrac8x\ge3\sqrt[3]{x^2\cdot\dfrac8x\cdot\dfrac8x}=3\sqrt[3]{64}=3\cdot4=12.$$

Dấu bằng xảy ra khi $x^2=\dfrac8x$, tức là $x^3=8$, nên $x=2$. Kiểm tra: $4+\dfrac{16}{2}=4+8=12$.

Vậy giá trị nhỏ nhất là $12$, đạt tại $x=2$.
:::

## Bất đẳng thức Bunhiacốpxki (Cauchy-Schwarz)

:::theorem Bất đẳng thức Bunhiacốpxki (Cauchy-Schwarz)
Với mọi số thực $a$, $b$, $x$, $y$:
$$(ax+by)^2\le(a^2+b^2)(x^2+y^2),$$
dấu bằng chỉ xảy ra khi $\dfrac xa=\dfrac yb$ (hai bộ số tỉ lệ với nhau).
:::

Bất đẳng thức này có được bằng cách khai triển: hiệu hai vế đúng bằng $(ay-bx)^2\ge0$. Bunhiacốpxki là công cụ tự nhiên khi đề cho một **điều kiện bậc nhất** như $3x+4y=10$ và cần giá trị nhỏ nhất của $x^2+y^2$.

:::example Đường thẳng và tổng bình phương
Các số thực $x$, $y$ thỏa mãn $3x+4y=10$. Tìm giá trị nhỏ nhất của $x^2+y^2$.

**Lời giải.** Áp dụng Bunhiacốpxki với cặp số $(3;4)$:

$$10^2=(3x+4y)^2\le(3^2+4^2)(x^2+y^2)=25(x^2+y^2).$$

Vậy $x^2+y^2\ge\dfrac{100}{25}=4$.

Dấu bằng cần $\dfrac x3=\dfrac y4=k$. Khi đó $3(3k)+4(4k)=25k=10$, nên $k=\dfrac25$, cho $x=\dfrac65$ và $y=\dfrac85$. Kiểm tra: $\dfrac{36}{25}+\dfrac{64}{25}=\dfrac{100}{25}=4$.

Vậy giá trị nhỏ nhất là $4$.
:::

Từ Bunhiacốpxki suy ra một dạng phân thức rất tiện. Với $x$, $y$ dương:

$$\dfrac{a^2}{x}+\dfrac{b^2}{y}\ge\dfrac{(a+b)^2}{x+y},$$

dấu bằng xảy ra khi $\dfrac ax=\dfrac by$.

:::example Tổng các phân thức
Các số dương $x$, $y$ thỏa mãn $x+y=1$. Tìm giá trị nhỏ nhất của $\dfrac1x+\dfrac4y$.

**Lời giải.** Viết $\dfrac4y$ thành $\dfrac{2^2}{y}$ rồi dùng dạng phân thức:

$$\dfrac{1^2}{x}+\dfrac{2^2}{y}\ge\dfrac{(1+2)^2}{x+y}=\dfrac91=9.$$

Dấu bằng xảy ra khi $\dfrac1x=\dfrac2y$, tức là $y=2x$. Cùng với $x+y=1$ ta được $x=\dfrac13$ và $y=\dfrac23$. Kiểm tra: $3+6=9$.

Vậy giá trị nhỏ nhất là $9$.
:::

:::warning Những chỗ hay nhầm
- **Quên điều kiện về dấu.** Cô-si cần các số không âm. Với $x$ âm, tổng $x+\dfrac1x$ là số âm, nên "$x+\dfrac1x\ge2$" sai.
- **Chặn dưới nhưng không bao giờ đạt được.** Chỉ ra một biểu thức $\ge5$ chưa chứng tỏ $5$ là giá trị nhỏ nhất. Bạn phải tìm được giá trị của các biến cho đúng $5$.
- **Dùng Cô-si khi tích không cố định.** Với $x^2+\dfrac{16}{x}$, chặn $2\sqrt{16x}$ vẫn còn phụ thuộc $x$, nên không cho biết gì. Hãy tách các số hạng để tích trở thành hằng số.
- **Nhầm vế lớn, vế nhỏ.** Trong Bunhiacốpxki, bình phương của tổng các tích là vế **nhỏ hơn**.
Ai cũng từng mắc những lỗi này. Sau mỗi đáp án, hãy tự hỏi: "Dấu bằng xảy ra tại giá trị nào, và giá trị đó có thỏa mãn điều kiện không?"
:::

:::tip Đoán điểm rơi trước
Trong phần lớn bất đẳng thức Olympic, dấu bằng xảy ra khi các biến bằng nhau hoặc theo một tỉ lệ đơn giản. Hãy đoán trường hợp đó trước (ví dụ $x=3$ ở trên). Nó chỉ cho bạn cách tách các số hạng để Cô-si hay Bunhiacốpxki trở thành đẳng thức đúng tại đó. Người ta gọi đây là kĩ thuật "điểm rơi".
:::

:::terms
- inequality | bất đẳng thức
- arithmetic mean | trung bình cộng
- geometric mean | trung bình nhân
- AM-GM inequality | bất đẳng thức Cô-si (AM-GM)
- Cauchy-Schwarz inequality | bất đẳng thức Bunhiacốpxki (Cauchy-Schwarz)
- sum of squares | tổng các bình phương
- equality case | trường hợp xảy ra dấu bằng
- least value | giá trị nhỏ nhất
:::

Bất đẳng thức đòi hỏi bạn tìm cả giá trị nhỏ nhất lẫn lúc dấu bằng xảy ra. Chỉ khi chỉ ra được dấu bằng, lời giải của bạn mới thật sự trọn vẹn.

## Bài tập tương tự

:::exercise Một bình phương trá hình
Chứng minh $x^2+9\ge6x$ với mọi số thực $x$. Khi nào xảy ra dấu bằng?

::hint
**Cần dùng:** chuyển hết sang một vế.

**Các bước:**
1. Viết $x^2-6x+9$ thành một bình phương.
2. Bình phương không bao giờ âm.

::solution
$x^2+9-6x=x^2-6x+9=(x-3)^2\ge0$, nên $x^2+9\ge6x$.

Dấu bằng xảy ra khi $x-3=0$.

**Đáp số.** Dấu bằng chỉ xảy ra tại $x=3$.
:::

:::exercise Giá trị nhỏ nhất của một tổng
Tìm giá trị nhỏ nhất của $x+\dfrac{16}{x}$ với $x>0$.

::hint
**Cần dùng:** Cô-si cho hai số có tích không đổi.

**Các bước:**
1. Tích của hai số hạng là $16$.
2. Dùng $a+b\ge2\sqrt{ab}$ và tìm khi nào xảy ra dấu bằng.

::solution
Theo Cô-si, $x+\dfrac{16}{x}\ge2\sqrt{16}=8$.

Dấu bằng xảy ra khi $x=\dfrac{16}{x}$, tức là $x=4$. Kiểm tra: $4+4=8$.

**Đáp số.** Giá trị nhỏ nhất là $8$, tại $x=4$.
:::

:::exercise Hình chữ nhật tốt nhất
Một hình chữ nhật có chu vi $36$ cm. Diện tích lớn nhất có thể là bao nhiêu?

::hint
**Cần dùng:** Cô-si khi tổng không đổi.

**Các bước:**
1. Nếu hai cạnh là $a$ và $b$ thì $a+b=18$.
2. Dùng $ab\le\left(\dfrac{a+b}{2}\right)^2$.

::solution
Hai cạnh thỏa mãn $a+b=18$. Theo Cô-si, $ab\le\left(\dfrac{18}{2}\right)^2=81$.

Dấu bằng xảy ra khi $a=b=9$, tức là hình vuông.

**Đáp số.** $81$ cm², với hình vuông cạnh $9$ cm.
:::

:::exercise Tổng không đổi
Các số thực $x$, $y$ thỏa mãn $x+y=8$. Tìm giá trị nhỏ nhất của $x^2+y^2$.

::hint
**Cần dùng:** Bunhiacốpxki với cặp số $(1;1)$.

**Các bước:**
1. $(x+y)^2\le(1^2+1^2)(x^2+y^2)$.
2. Chia hai vế cho $2$.

::solution
$64=(x+y)^2\le2(x^2+y^2)$, nên $x^2+y^2\ge32$.

Dấu bằng xảy ra khi $x=y=4$. Kiểm tra: $16+16=32$.

**Đáp số.** $32$.
:::

:::exercise Ba cặp số
Chứng minh $(a+b)(b+c)(c+a)\ge8abc$ với mọi số dương $a$, $b$, $c$.

::hint
**Cần dùng:** Cô-si cho từng ngoặc.

**Các bước:**
1. $a+b\ge2\sqrt{ab}$, và tương tự cho hai ngoặc còn lại.
2. Nhân ba bất đẳng thức (mọi vế đều dương).

::solution
Theo Cô-si, $a+b\ge2\sqrt{ab}$, $b+c\ge2\sqrt{bc}$ và $c+a\ge2\sqrt{ca}$.

Mọi vế đều dương nên ta được nhân vế với vế: $(a+b)(b+c)(c+a)\ge8\sqrt{a^2b^2c^2}=8abc$.

**Đáp số.** Bất đẳng thức đúng, dấu bằng chỉ xảy ra khi $a=b=c$.
:::

## Bài tập vận dụng

:::exercise Hai nghịch đảo
Các số dương $x$, $y$ thỏa mãn $x+y=1$. Tìm giá trị nhỏ nhất của $\dfrac1x+\dfrac1y$.

::hint
**Cần dùng:** dạng phân thức của Bunhiacốpxki.

**Các bước:**
1. $\dfrac{1^2}{x}+\dfrac{1^2}{y}\ge\dfrac{(1+1)^2}{x+y}$.
2. Tìm khi nào xảy ra dấu bằng.

::solution
$\dfrac1x+\dfrac1y\ge\dfrac{(1+1)^2}{x+y}=\dfrac41=4$.

Dấu bằng xảy ra khi $x=y=\dfrac12$. Kiểm tra: $2+2=4$.

**Đáp số.** $4$.
:::

:::exercise Tách phân thức
Tìm giá trị nhỏ nhất của $x^2+\dfrac2x$ với $x>0$.

::hint
**Cần dùng:** Cô-si cho ba số.

**Các bước:**
1. Viết $\dfrac2x=\dfrac1x+\dfrac1x$.
2. Tích $x^2\cdot\dfrac1x\cdot\dfrac1x$ là hằng số.

::solution
$x^2+\dfrac1x+\dfrac1x\ge3\sqrt[3]{x^2\cdot\dfrac1x\cdot\dfrac1x}=3\sqrt[3]{1}=3$.

Dấu bằng xảy ra khi $x^2=\dfrac1x$, tức là $x=1$. Kiểm tra: $1+2=3$.

**Đáp số.** $3$, tại $x=1$.
:::

:::exercise Điểm gần nhất trên đường thẳng
Các số thực $x$, $y$ thỏa mãn $2x+y=5$. Tìm giá trị nhỏ nhất của $x^2+y^2$.

::hint
**Cần dùng:** Bunhiacốpxki với cặp số $(2;1)$.

**Các bước:**
1. $(2x+y)^2\le(2^2+1^2)(x^2+y^2)$.
2. Tìm trường hợp dấu bằng từ $\dfrac x2=\dfrac y1$.

::solution
$25=(2x+y)^2\le5(x^2+y^2)$, nên $x^2+y^2\ge5$.

Dấu bằng xảy ra khi $x=2y$. Khi đó $4y+y=5$, nên $y=1$ và $x=2$. Kiểm tra: $4+1=5$.

**Đáp số.** $5$.
:::

:::exercise Thử thách: tích khi tổng không đổi
Các số dương $a$, $b$, $c$ thỏa mãn $a+b+c=12$. Tìm giá trị lớn nhất của $abc$.

::hint
**Cần dùng:** Cô-si cho ba số.

**Các bước:**
1. $\sqrt[3]{abc}\le\dfrac{a+b+c}{3}$.
2. Lập phương hai vế.

::solution
Theo Cô-si, $\sqrt[3]{abc}\le\dfrac{12}{3}=4$, nên $abc\le4^3=64$.

Dấu bằng xảy ra khi $a=b=c=4$.

**Đáp số.** $64$.
:::

:::quiz
::mc NB
Bất đẳng thức nào đúng với **mọi** số thực $a$, $b$?
A. $a^2+b^2\ge2ab$
B. $a+b\ge ab$
C. $a^2\ge a$
D. $a+b\ge2$
::key A
$a^2+b^2-2ab=(a-b)^2\ge0$. Các phương án còn lại đều sai, ví dụ C sai tại $a=b=\dfrac12$ và D sai tại $a=b=0$.

::mc TH
Giá trị nhỏ nhất của $x+\dfrac{25}{x}$ với $x>0$ là
A. $5$
B. $10$
C. $25$
D. $26$
::key B
Theo Cô-si, $x+\dfrac{25}{x}\ge2\sqrt{25}=10$, dấu bằng tại $x=5$.

::mc TH
Các số dương $x$, $y$ thỏa mãn $x+y=10$. Giá trị lớn nhất của $xy$ là
A. $20$
B. $50$
C. $25$
D. $100$
::key C
$xy\le\left(\dfrac{x+y}{2}\right)^2=25$, dấu bằng tại $x=y=5$.

::mc VD
Các số thực $x$, $y$ thỏa mãn $3x+4y=25$. Giá trị nhỏ nhất của $x^2+y^2$ là
A. $5$
B. $625$
C. $49$
D. $25$
::key D
$625=(3x+4y)^2\le25(x^2+y^2)$, nên $x^2+y^2\ge25$, dấu bằng tại $x=3$, $y=4$.

::tf NB TH TH VD
Mỗi khẳng định sau đúng hay sai?
a) $x+\dfrac1x\ge2$ với mọi $x>0$.
b) Dấu bằng trong $x+\dfrac1x\ge2$ xảy ra tại $x=2$.
c) $x^2+1\ge2x$ với mọi số thực $x$.
d) Giá trị nhỏ nhất của $x+\dfrac1x$ với $x>0$ là $1$.
::key T F T F
Theo Cô-si, $x+\dfrac1x\ge2$, dấu bằng chỉ tại $x=1$, nên giá trị nhỏ nhất là $2$. Ngoài ra $x^2+1-2x=(x-1)^2\ge0$.

::sa TH
Tìm giá trị nhỏ nhất của $x+\dfrac{36}{x}$ với $x>0$.
::key 12
Theo Cô-si, $x+\dfrac{36}{x}\ge2\sqrt{36}=12$, dấu bằng tại $x=6$.

::sa VD
Các số dương $x$, $y$ thỏa mãn $x+y=1$. Tìm giá trị nhỏ nhất của $\dfrac1x+\dfrac9y$.
::key 16
$\dfrac{1^2}{x}+\dfrac{3^2}{y}\ge\dfrac{(1+3)^2}{x+y}=16$, dấu bằng tại $x=\dfrac14$, $y=\dfrac34$.
:::
