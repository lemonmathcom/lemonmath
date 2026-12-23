---
title: Khai căn bậc hai với phép nhân và phép chia
description: Dùng các quy tắc √(ab) = √a·√b và √(a/b) = √a/√b để khai căn một tích, một thương và nhân, chia các căn bậc hai.
minutes: 20
---

:::goals
- Khai căn bậc hai của một tích và nhân các căn bậc hai.
- Khai căn bậc hai của một thương và chia hai căn bậc hai.
- Áp dụng hai quy tắc cho căn thức chứa chữ và cho bài toán thực tế.
:::

Một mảnh vườn hình chữ nhật dài $\sqrt{50}$ m và rộng $\sqrt8$ m. Diện tích vườn là $\sqrt{50}\cdot\sqrt8$ m². Nếu tính gần đúng từng độ dài trước, bạn sẽ phải nhân $7{,}07\ldots\cdot2{,}82\ldots$. Liệu ta có thể nhân hai căn bậc hai ngay từ đầu để tìm diện tích chính xác không?

:::diagram Mảnh vườn hình chữ nhật
alt: Hình chữ nhật ABCD có cạnh AB dài căn 50 mét và cạnh BC dài căn 8 mét
point A 0,0 below-left
point B 7.07,0 below-right
point C 7.07,2.83 above-right
point D 0,2.83 above-left
polygon A B C D
segment A B "√50 m"
segment B C "√8 m"
right D A B
:::

## Khai căn bậc hai một tích

### Khám phá: so sánh $\sqrt{ab}$ với $\sqrt a\cdot\sqrt b$

Hãy thử với vài cặp số chính phương. Ở mỗi hàng, bạn tính căn bậc hai của tích rồi so sánh với tích của hai căn bậc hai. Hai cột kết quả có gì đáng chú ý?

| $a$, $b$ | $\sqrt{ab}$ | $\sqrt a\cdot\sqrt b$ |
|---|---|---|
| $4$, $9$ | $\sqrt{36}=6$ | $2\cdot3=6$ |
| $16$, $25$ | $\sqrt{400}=20$ | $4\cdot5=20$ |
| $1$, $49$ | $\sqrt{49}=7$ | $1\cdot7=7$ |

Hai cột giống hệt nhau ở mọi hàng, và đó không phải trùng hợp.

:::theorem Căn bậc hai và phép nhân
Với hai số không âm $a$ và $b$, ta có
$$\sqrt{ab}=\sqrt a\cdot\sqrt b.$$
:::

Vì sao quy tắc này đúng? Số $\sqrt a\cdot\sqrt b$ không âm, và khi bình phương lên ta được $\left(\sqrt a\cdot\sqrt b\right)^2=\left(\sqrt a\right)^2\cdot\left(\sqrt b\right)^2=ab$. Bình phương ra đúng số dưới căn, lại không âm: vậy $\sqrt a\cdot\sqrt b$ chính là căn bậc hai số học của $ab$.

Đọc quy tắc từ trái sang phải, ta có cách **khai căn một tích**: khai căn từng thừa số rồi nhân các kết quả lại. Cách này có ích khi từng thừa số là số chính phương quen thuộc, còn cả tích thì khó nhìn ra.

:::example Khai căn một tích
Tính: a) $\sqrt{49\cdot1{,}44}$; b) $\sqrt{810\cdot40}$.

**Lời giải.** Áp dụng quy tắc khai căn một tích, ta có (ở câu b, ta viết $810\cdot40=81\cdot400$):

$$\sqrt{49\cdot1{,}44}=\sqrt{49}\cdot\sqrt{1{,}44}=7\cdot1{,}2=8{,}4;\qquad \sqrt{810\cdot40}=\sqrt{81}\cdot\sqrt{400}=9\cdot20=180.$$

Vậy a) bằng $8{,}4$; b) bằng $180$.
:::

Bây giờ đọc quy tắc theo chiều ngược lại, từ phải sang trái. Ta **nhân các căn bậc hai**: nhân các số dưới dấu căn với nhau rồi khai căn kết quả. Đây chính là chìa khoá cho câu hỏi về mảnh vườn.

:::example Nhân các căn bậc hai
Tính: a) $\sqrt2\cdot\sqrt{32}$; b) diện tích mảnh vườn $\sqrt{50}\cdot\sqrt8$.

**Lời giải.** Áp dụng quy tắc nhân các căn bậc hai, ta có

$$\sqrt2\cdot\sqrt{32}=\sqrt{64}=8;\qquad \sqrt{50}\cdot\sqrt8=\sqrt{400}=20.$$

Vậy a) bằng $8$; b) mảnh vườn có diện tích đúng $20$ m².
:::

Quy tắc không chỉ dành cho số. Nó vẫn đúng khi $a$, $b$ là các biểu thức không âm: $\sqrt{AB}=\sqrt A\cdot\sqrt B$ với $A\ge0$, $B\ge0$. Điều kiện không âm vẫn là thứ ta phải để mắt tới, vì căn của số âm không có nghĩa.

:::example Nhân căn thức chứa chữ
Rút gọn $\sqrt{3a}\cdot\sqrt{12a}$ với $a\ge0$.

**Lời giải.** Vì $a\ge0$ nên $|6a|=6a$. Ta có

$$\sqrt{3a}\cdot\sqrt{12a}=\sqrt{36a^2}=\sqrt{(6a)^2}=|6a|=6a.$$

Vậy $\sqrt{3a}\cdot\sqrt{12a}=6a$.
:::

## Khai căn bậc hai một thương

Phép chia có hành xử giống phép nhân không? Ta thử một ví dụ: $\sqrt{\dfrac{36}{4}}=\sqrt9=3$ và $\dfrac{\sqrt{36}}{\sqrt4}=\dfrac62=3$. Hai cách cho cùng kết quả. Phép chia cũng "đi qua" dấu căn giống như phép nhân.

:::theorem Căn bậc hai và phép chia
Với số $a$ không âm và số $b$ dương, ta có
$$\sqrt{\frac ab}=\frac{\sqrt a}{\sqrt b}.$$
:::

Lí do giống như ở phép nhân. Ta có $\dfrac{\sqrt a}{\sqrt b}\ge0$, và bình phương nó lên thì được $\left(\dfrac{\sqrt a}{\sqrt b}\right)^2=\dfrac ab$. Vậy nó đúng là căn bậc hai số học của thương. Còn về điều kiện, số $b$ phải dương, vì nó nằm ở mẫu mà mẫu thì không được bằng không.

:::example Khai căn một thương
Tính: a) $\sqrt{\dfrac{25}{144}}$; b) $\sqrt{1\dfrac{9}{16}}$.

**Lời giải.** Áp dụng quy tắc khai căn một thương, ta có (ở câu b, $1\dfrac9{16}=\dfrac{25}{16}$):

$$\sqrt{\frac{25}{144}}=\frac{\sqrt{25}}{\sqrt{144}}=\frac{5}{12};\qquad \sqrt{\frac{25}{16}}=\frac{\sqrt{25}}{\sqrt{16}}=\frac54.$$

Vậy a) bằng $\dfrac5{12}$; b) bằng $\dfrac54$.
:::

Đọc ngược lại, ta có cách chia hai căn bậc hai: chia hai số dưới dấu căn cho nhau rồi mới khai căn. Khi hai số chia hết cho nhau, cách này gọn hơn nhiều so với khai căn từng số.

:::example Chia hai căn bậc hai
Tính: a) $\dfrac{\sqrt{80}}{\sqrt5}$; b) $\dfrac{\sqrt{2{,}7}}{\sqrt{0{,}3}}$; c) rút gọn $\dfrac{\sqrt{18x^3}}{\sqrt{2x}}$ với $x>0$.

**Lời giải.** Áp dụng quy tắc chia hai căn bậc hai, ta có (ở câu c, vì $x>0$ nên $|3x|=3x$):

$$\frac{\sqrt{80}}{\sqrt5}=\sqrt{16}=4;\qquad \frac{\sqrt{2{,}7}}{\sqrt{0{,}3}}=\sqrt9=3;\qquad \frac{\sqrt{18x^3}}{\sqrt{2x}}=\sqrt{9x^2}=|3x|=3x.$$

Vậy a) bằng $4$; b) bằng $3$; c) bằng $3x$.
:::

:::warning Những sai lầm thường gặp
- **Tách căn khi các thừa số âm.** Chỗ này nhiều bạn hay nhầm vì tích hai số âm lại là số dương. Sai: $\sqrt{(-4)\cdot(-9)}=\sqrt{-4}\cdot\sqrt{-9}$. Lí do sai: quy tắc chỉ dùng cho số không âm, còn $\sqrt{-4}$ thì không xác định. Đúng: $\sqrt{(-4)\cdot(-9)}=\sqrt{36}=6$.
- **Áp dụng cho phép cộng.** **Dòng sai** $\sqrt{16+9}=\sqrt{16}+\sqrt9$. **Vì sao?** Quy tắc chỉ dành cho phép nhân và phép chia, dấu căn không "đi qua" được phép cộng. Bạn thử tính hai vế sẽ thấy chúng khác nhau. **Sửa lại** $\sqrt{25}=5$.
- **Quên giá trị tuyệt đối.** **Dòng sai** $\sqrt{9a^2}=3a$ với mọi $a$. **Vì sao?** Với $a=-1$ vế trái bằng $3$, vế phải bằng $-3$. **Sửa lại** $\sqrt{9a^2}=3|a|$. Mỗi khi khai căn một bình phương, hãy tự hỏi dấu của biểu thức bên trong.
:::

## Ứng dụng trong thực tế

Căn bậc hai xuất hiện trong nhiều công thức khoa học, và ta phải biết xử lí những số nằm dưới dấu căn. Hai quy tắc vừa học giúp ta tính nhanh mà vẫn chính xác. Ta thử với sóng biển ở vùng nước nông.

:::example Sóng ở vùng nước nông
Ở vùng nước nông, tốc độ (m/s) của sóng biển xấp xỉ $v=\sqrt{10d}$, với $d$ là độ sâu của nước (mét). Tính tốc độ của sóng khi $d=3{,}6$ m.

**Lời giải.** Thay $d=3{,}6$ vào công thức, ta được

$$v=\sqrt{10\cdot3{,}6}=\sqrt{36}=6.$$

Vậy tốc độ của sóng khoảng $6$ m/s, tức khoảng $21{,}6$ km/h.
:::

## Thuật ngữ

:::terms
- khai căn bậc hai | take the square root
- tích | product
- thương | quotient
- thừa số | factor
- số chính phương | perfect square
- hỗn số | mixed number
- căn thức bậc hai | square-root expression
:::

## Tóm tắt

- $\sqrt{ab}=\sqrt a\cdot\sqrt b$ với $a\ge0$, $b\ge0$: khai căn từng thừa số, hoặc nhân các căn thành một căn.
- $\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$ với $a\ge0$, $b>0$: khai căn tử và mẫu, hoặc chia các căn thành một căn.
- Hai quy tắc đúng cho cả biểu thức không âm $A$, $B$ (mẫu dương).
- Mẹo: nhóm các thừa số để được số chính phương, như $810\cdot40=81\cdot400$.
- Không có quy tắc như vậy cho phép cộng và phép trừ.
Quay lại mảnh vườn đầu bài: nhân hai căn thành một căn đã cho ta diện tích đúng mà không cần bấm máy. Chỉ cần nhớ rằng hai quy tắc dành cho nhân và chia, còn cộng và trừ thì không. Bạn luyện tập vài bài để quen tay nhé.

Bạn có thể tách căn bậc hai của một tích thành tích các căn bậc hai khi từng thừa số không âm. Với phép chia, hãy kiểm tra thêm mẫu số phải dương. Hai quy tắc này không áp dụng cho phép cộng hay phép trừ.

## Luyện tập

**Gợi ý cho bài đầu.** Hãy xét dấu từng thừa số trong căn thức đầu tiên. Cả hai có thoả điều kiện để bạn tách căn không?

:::exercise
Tính:

a) $\sqrt{16\cdot0{,}25}$;
b) $\sqrt{2{,}5\cdot40}$;
c) $\sqrt{12\cdot75}$.

::hint
**Kiến thức:** $\sqrt{ab}=\sqrt a\cdot\sqrt b$ với $a$, $b\ge0$.

**Gợi ý các bước:**
1. Nếu từng thừa số là số chính phương, khai căn từng thừa số.
2. Nếu không, nhân lại để được một số chính phương.

::solution
a) Áp dụng quy tắc khai căn một tích $\sqrt{ab}=\sqrt a\cdot\sqrt b$ (với $a\ge0$, $b\ge0$), ta có
$$\sqrt{16\cdot0{,}25}=\sqrt{16}\cdot\sqrt{0{,}25}=4\cdot0{,}5=2.$$

b) Ta có $2{,}5\cdot40=100$. Do đó $\sqrt{2{,}5\cdot40}=\sqrt{100}=10$.

c) Ta có $12\cdot75=(4\cdot3)\cdot(3\cdot25)=4\cdot9\cdot25$. Do đó
$$\sqrt{12\cdot75}=\sqrt4\cdot\sqrt9\cdot\sqrt{25}=2\cdot3\cdot5=30.$$

Vậy kết quả lần lượt là $2$; $10$; $30$.

**Đáp số.** a) $2$; b) $10$; c) $30$.
:::

:::exercise
Tính:

a) $\sqrt3\cdot\sqrt{27}$;
b) $\sqrt{0{,}2}\cdot\sqrt{180}$;
c) $\sqrt{1{,}6}\cdot\sqrt{250}$.

::hint
**Kiến thức:** $\sqrt a\cdot\sqrt b=\sqrt{ab}$.

**Gợi ý các bước:**
1. Nhân hai số dưới dấu căn.
2. Khai căn kết quả.

::solution
Áp dụng quy tắc nhân các căn bậc hai $\sqrt a\cdot\sqrt b=\sqrt{ab}$ (với $a\ge0$, $b\ge0$).

a) Ta có $\sqrt3\cdot\sqrt{27}=\sqrt{3\cdot27}=\sqrt{81}=9$.

b) Ta có $\sqrt{0{,}2}\cdot\sqrt{180}=\sqrt{0{,}2\cdot180}=\sqrt{36}=6$.

c) Ta có $\sqrt{1{,}6}\cdot\sqrt{250}=\sqrt{1{,}6\cdot250}=\sqrt{400}=20$.

Vậy kết quả lần lượt là $9$; $6$; $20$.

**Đáp số.** a) $9$; b) $6$; c) $20$.
:::

:::exercise
Tính:

a) $\sqrt{\dfrac{49}{81}}$;
b) $\sqrt{2\dfrac79}$.

::hint
**Kiến thức:** $\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$ với $a\ge0$, $b>0$.

**Gợi ý các bước:**
1. Đổi hỗn số ra phân số.
2. Khai căn tử và mẫu.

::solution
Áp dụng quy tắc khai căn một thương $\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$ (với $a\ge0$, $b>0$).

a) Ta có $\sqrt{\dfrac{49}{81}}=\dfrac{\sqrt{49}}{\sqrt{81}}=\dfrac79$.

b) Đổi hỗn số ra phân số: $2\dfrac79=\dfrac{2\cdot9+7}{9}=\dfrac{25}9$. Do đó
$$\sqrt{2\frac79}=\sqrt{\frac{25}{9}}=\frac{\sqrt{25}}{\sqrt9}=\frac53.$$

Vậy kết quả lần lượt là $\dfrac79$ và $\dfrac53$.

**Đáp số.** a) $\dfrac79$; b) $\dfrac53$.
:::

:::exercise
Tính:

a) $\dfrac{\sqrt{72}}{\sqrt2}$;
b) $\dfrac{\sqrt{6{,}4}}{\sqrt{0{,}1}}$;
c) $\dfrac{\sqrt{12{,}5}}{\sqrt{0{,}5}}$.

::hint
**Kiến thức:** $\dfrac{\sqrt a}{\sqrt b}=\sqrt{\dfrac ab}$.

**Gợi ý các bước:**
1. Chia hai số dưới dấu căn.
2. Khai căn thương.

::solution
Áp dụng quy tắc chia các căn bậc hai $\dfrac{\sqrt a}{\sqrt b}=\sqrt{\dfrac ab}$ (với $a\ge0$, $b>0$).

a) Ta có $\dfrac{\sqrt{72}}{\sqrt2}=\sqrt{\dfrac{72}{2}}=\sqrt{36}=6$.

b) Ta có $\dfrac{\sqrt{6{,}4}}{\sqrt{0{,}1}}=\sqrt{\dfrac{6{,}4}{0{,}1}}=\sqrt{64}=8$.

c) Ta có $\dfrac{\sqrt{12{,}5}}{\sqrt{0{,}5}}=\sqrt{\dfrac{12{,}5}{0{,}5}}=\sqrt{25}=5$.

Vậy kết quả lần lượt là $6$; $8$; $5$.

**Đáp số.** a) $6$; b) $8$; c) $5$.
:::

:::exercise
Rút gọn các biểu thức sau:

a) $\sqrt{5x}\cdot\sqrt{20x}$ với $x\ge0$;
b) $\dfrac{\sqrt{27y^3}}{\sqrt{3y}}$ với $y>0$.

::hint
**Kiến thức:** gộp thành một căn, rồi dùng $\sqrt{A^2}=|A|$.

**Gợi ý các bước:**
1. Nhân (hoặc chia) các biểu thức dưới dấu căn.
2. Viết kết quả dưới dạng bình phương và bỏ căn theo điều kiện.

::solution
a) Với $x\ge0$, ta có
$$\sqrt{5x}\cdot\sqrt{20x}=\sqrt{5x\cdot20x}=\sqrt{100x^2}=\sqrt{(10x)^2}=|10x|.$$

Vì $x\ge0$ nên $10x\ge0$, do đó $|10x|=10x$.

Vậy $\sqrt{5x}\cdot\sqrt{20x}=10x$.

b) Với $y>0$, ta có
$$\frac{\sqrt{27y^3}}{\sqrt{3y}}=\sqrt{\frac{27y^3}{3y}}=\sqrt{9y^2}=\sqrt{(3y)^2}=|3y|.$$

Vì $y>0$ nên $3y>0$, do đó $|3y|=3y$.

Vậy $\dfrac{\sqrt{27y^3}}{\sqrt{3y}}=3y$.

**Đáp số.** a) $10x$; b) $3y$.
:::

:::exercise
Rút gọn biểu thức $\sqrt{4a^2}-3a$ với $a<0$.

::hint
**Kiến thức:** $\sqrt{4a^2}=\sqrt4\cdot\sqrt{a^2}=2|a|$ (xem [căn bậc hai và căn thức bậc hai](lesson:square-roots-radicals)).

**Gợi ý các bước:**
1. Viết $\sqrt{4a^2}=2|a|$.
2. Với $a<0$, $|a|=-a$.

::solution
Ta có $\sqrt{4a^2}=\sqrt{(2a)^2}=|2a|=2|a|$.

Vì $a<0$ nên $|a|=-a$. Do đó
$$\sqrt{4a^2}-3a=2\cdot(-a)-3a=-2a-3a=-5a.$$

Vậy với $a<0$ thì $\sqrt{4a^2}-3a=-5a$.

**Đáp số.** $-5a$.
:::

:::exercise
Một tấm ảnh hình vuông có diện tích $150$ cm². Người ta phóng to tấm ảnh thành hình vuông có diện tích gấp $6$ lần.

a) Cạnh tấm ảnh mới dài bao nhiêu xăng-ti-mét?

b) Cạnh mới gấp bao nhiêu lần cạnh cũ (làm tròn đến hàng phần trăm)?

::hint
**Kiến thức:** hình vuông diện tích $S$ có cạnh $\sqrt S$; $\dfrac{\sqrt{6S}}{\sqrt S}=\sqrt6$.

**Gợi ý các bước:**
1. Diện tích mới là $150\cdot6$; khai căn.
2. Chia hai cạnh, dùng quy tắc chia hai căn.

::solution
a) Diện tích tấm ảnh mới là $150\cdot6=900$ (cm²).

Tấm ảnh mới là hình vuông nên cạnh của nó dài $\sqrt{900}=30$ (cm).

Vậy cạnh tấm ảnh mới dài $30$ cm.

b) Tấm ảnh cũ là hình vuông có diện tích $150$ cm² nên cạnh của nó dài $\sqrt{150}$ (cm).

Tỉ số giữa cạnh mới và cạnh cũ là
$$\frac{\sqrt{900}}{\sqrt{150}}=\sqrt{\frac{900}{150}}=\sqrt6\approx2{,}45.$$

Vậy cạnh mới gấp khoảng $2{,}45$ lần cạnh cũ.

**Đáp số.** a) $30$ cm; b) khoảng $2{,}45$ lần.
:::

:::exercise
Tốc độ (m/s) của sóng thần ở vùng biển có độ sâu $d$ mét xấp xỉ $v=\sqrt{10d}$.

a) Tính tốc độ sóng khi độ sâu là $2{,}5$ m.

b) Tính tốc độ sóng khi độ sâu là $4000$ m.

c) Với tốc độ ở câu b, sau $1$ giờ sóng đi được bao nhiêu ki-lô-mét?

::hint
**Kiến thức:** $\sqrt{ab}=\sqrt a\cdot\sqrt b$; quãng đường bằng tốc độ nhân thời gian.

**Gợi ý các bước:**
1. Nhân trong dấu căn: $10\cdot2{,}5$ và $10\cdot4000$.
2. Đổi $1$ giờ $=3600$ giây.

::solution
a) Thay $d=2{,}5$ vào công thức $v=\sqrt{10d}$, ta được
$$v=\sqrt{10\cdot2{,}5}=\sqrt{25}=5\ \text{(m/s)}.$$

Vậy khi độ sâu là $2{,}5$ m, tốc độ sóng là $5$ m/s.

b) Thay $d=4000$ vào công thức, ta được
$$v=\sqrt{10\cdot4000}=\sqrt{40000}=200\ \text{(m/s)}.$$

Vậy khi độ sâu là $4000$ m, tốc độ sóng là $200$ m/s.

c) Đổi: $1$ giờ $=3600$ giây.

Quãng đường sóng đi được sau $1$ giờ là $200\cdot3600=720000$ (m) $=720$ (km).

Vậy sau $1$ giờ sóng đi được khoảng $720$ km.

**Đáp số.** a) $5$ m/s; b) $200$ m/s; c) khoảng $720$ km.
:::

:::exercise
Tìm $x\ge0$, biết $\sqrt{2x}\cdot\sqrt8=12$.

::hint
**Kiến thức:** $\sqrt{2x}\cdot\sqrt8=\sqrt{16x}=4\sqrt x$.

**Gợi ý các bước:**
1. Gộp vế trái thành $4\sqrt x$.
2. Tìm $\sqrt x$, rồi tìm $x$.

::solution
Với $x\ge0$, ta có
$$\sqrt{2x}\cdot\sqrt8=\sqrt{2x\cdot8}=\sqrt{16x}=\sqrt{16}\cdot\sqrt x=4\sqrt x.$$

Do đó đẳng thức đã cho trở thành $4\sqrt x=12$, suy ra $\sqrt x=3$.

Bình phương hai vế, ta được $x=9$.

Ta thấy $x=9$ thoả mãn điều kiện $x\ge0$. Thử lại: $\sqrt{18}\cdot\sqrt8=\sqrt{144}=12$.

Vậy $x=9$.

**Đáp số.** $x=9$.
:::

:::exercise Thử thách
Không dùng máy tính, tính $A=\sqrt{3+\sqrt5}\cdot\sqrt{3-\sqrt5}$.

::hint
**Kiến thức:** $\sqrt a\cdot\sqrt b=\sqrt{ab}$ khi $a$, $b\ge0$; hằng đẳng thức $(m+n)(m-n)=m^2-n^2$.

**Gợi ý các bước:**
1. Kiểm tra $3-\sqrt5\ge0$.
2. Gộp thành một căn và dùng hằng đẳng thức.

::solution
Vì $5<9$ nên $\sqrt5<\sqrt9=3$, do đó $3-\sqrt5>0$. Vậy cả hai căn thức đều xác định.

Áp dụng quy tắc nhân các căn bậc hai và hằng đẳng thức $(a+b)(a-b)=a^2-b^2$, ta có
$$\begin{aligned}
A&=\sqrt{\left(3+\sqrt5\right)\left(3-\sqrt5\right)}\\
&=\sqrt{3^2-\left(\sqrt5\right)^2}\\
&=\sqrt{9-5}=\sqrt4=2.
\end{aligned}$$

Vậy $A=2$.

**Đáp số.** $A=2$.
:::

## Kiểm tra mini

:::warmup
? Điền dấu hoặc số thích hợp. $\sqrt{4\cdot9}=?$
= $6$
? Điền dấu hoặc số thích hợp. $\sqrt{25/16}=?$
= $5/4$
? Điền dấu hoặc số thích hợp. $\sqrt2\cdot\sqrt8=?$
= $4$
:::

:::quiz
::mc TH
$\sqrt{0{,}4\cdot90}$ bằng
A. $6$.
B. $36$.
C. $0{,}6$.
D. $60$.
::key A
Ta có $\sqrt{0{,}4\cdot90}=\sqrt{36}=6$. Phương án B quên khai căn; C và D đặt sai dấu phẩy.

::mc TH
$\sqrt{12}\cdot\sqrt3$ bằng
A. $6$.
B. $\sqrt{15}$.
C. $36$.
D. $4$.
::key A
Ta có $\sqrt{12}\cdot\sqrt3=\sqrt{12\cdot3}=\sqrt{36}=6$. Phương án B cộng các số dưới dấu căn, C quên khai căn, D chia thay vì nhân.

::mc NB
Đẳng thức $\sqrt{\dfrac ab}=\dfrac{\sqrt a}{\sqrt b}$ đúng khi
A. $a\ge0$, $b\ge0$.
B. $a\ge0$, $b>0$.
C. $a>0$, $b\ge0$.
D. với mọi $a$, $b$.
::key B
Cần $a\ge0$ để $\sqrt a$ xác định và $b>0$ vì $\sqrt b$ nằm ở mẫu. Phương án A cho phép $b=0$, khi đó phép chia vô nghĩa.

::mc TH
Với $x<0$, $\sqrt{16x^2}$ bằng
A. $4x$.
B. $-4x$.
C. $16x$.
D. $-16x$.
::key B
Ta có $\sqrt{16x^2}=4|x|=-4x$ (vì $x<0$). Phương án A quên giá trị tuyệt đối, C và D quên khai căn $16$.

::tf TH TH TH VD
Cho $A=\sqrt{50}\cdot\sqrt2$ và $B=\dfrac{\sqrt{98}}{\sqrt2}$. Xét tính đúng sai của các mệnh đề sau:
a) $A=10$.
b) $B=49$.
c) $A\cdot B=70$.
d) $A-B=\sqrt{51}$.
::key Đ S Đ S
a) Đúng. Ta có $A=\sqrt{100}=10$. b) Sai. Ta có $B=\sqrt{49}=7$. c) Đúng. $A\cdot B=10\cdot7=70$. d) Sai. $A-B=3$, còn $\sqrt{51}\approx7{,}1$ (không trừ được dưới dấu căn).

::sa TH
Tính $\sqrt{1{,}21\cdot0{,}25}$.
::key 0,55
Ta có $\sqrt{1{,}21\cdot0{,}25}=\sqrt{1{,}21}\cdot\sqrt{0{,}25}=1{,}1\cdot0{,}5=0{,}55$.

::sa VD
Ở vùng nước nông, tốc độ $v$ (m/s) của sóng biển xấp xỉ $v=\sqrt{10d}$, với $d$ (m) là độ sâu của nước. Tính tốc độ của sóng (theo m/s) ở nơi nước sâu $8{,}1$ m.
::key 9
Thay $d=8{,}1$ vào công thức, ta được $v=\sqrt{10\cdot8{,}1}=\sqrt{81}=9$ (m/s).
:::
