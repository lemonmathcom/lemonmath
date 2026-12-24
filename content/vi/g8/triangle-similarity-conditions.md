---
title: Ba trường hợp đồng dạng của hai tam giác
description: Nắm ba trường hợp đồng dạng c.c.c, c.g.c, g.g của hai tam giác, cùng trường hợp tam giác vuông, và vận dụng để chứng minh, tính độ dài, đo khoảng cách.
minutes: 25
---

:::goals
- Phát biểu ba trường hợp đồng dạng của hai tam giác: c.c.c, c.g.c, g.g.
- Chọn đúng trường hợp đồng dạng và viết đúng thứ tự đỉnh tương ứng.
- Dùng tam giác đồng dạng để tính độ dài và chứng minh hệ thức.
- Vận dụng vào các bài toán thực tế như đo khoảng cách không thể đo trực tiếp.
:::

Giả sử hai bạn muốn biết chiều rộng $AB$ của một cái ao mà không thể bơi hay đi qua. Họ chọn một điểm $O$ trên bờ, đo được $OA=60$ m và $OB=80$ m. Trên $OA$ họ lấy điểm $A'$ với $OA'=15$ m, trên $OB$ lấy điểm $B'$ với $OB'=20$ m rồi đo được $A'B'=12$ m (đoạn này không bị ao chắn).

Muốn tìm $AB$, bạn thử so sánh hai tam giác $OA'B'$ và $OAB$. Chúng có chung góc $O$. Bạn thử lấy độ dài mỗi cạnh kề góc ấy của tam giác nhỏ chia cho độ dài cạnh tương ứng của tam giác lớn. Hai thương có bằng nhau không?

## Cùng khám phá

Theo định nghĩa, hai tam giác đồng dạng khi có ba cặp góc bằng nhau và ba cặp cạnh tỉ lệ, tổng cộng sáu điều kiện. Ta thử rút gọn. Tam giác $ABC$ có các cạnh $3$, $4$, $5$ và tam giác $A'B'C'$ có các cạnh $6$, $8$, $10$. Ba tỉ số cạnh đều bằng $2$. Nếu vẽ chính xác và đo, bạn sẽ thấy các góc tương ứng bằng nhau.

Đó không phải ngẫu nhiên: với tam giác, chỉ cần ba tỉ số cạnh bằng nhau là các góc tự động bằng nhau. Tương tự, chỉ cần hai cặp góc bằng nhau là cặp góc thứ ba cũng bằng nhau, vì tổng ba góc là $180^\circ$. Ta phát biểu những điều này thành ba trường hợp đồng dạng.

![Ba trường hợp đồng dạng của tam giác. Màu đánh dấu các cạnh hoặc góc tương ứng.](/assets/img/lemonmath80/vi/LM-040-g8-triangle-similarity-conditions.svg)

## Trường hợp thứ nhất: cạnh – cạnh – cạnh (c.c.c)

:::theorem Trường hợp đồng dạng c.c.c
Nếu ba cạnh của tam giác này tỉ lệ với ba cạnh của tam giác kia thì hai tam giác đồng dạng:
$$\frac{A'B'}{AB}=\frac{B'C'}{BC}=\frac{C'A'}{CA}\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

**Vì sao?** Giả sử tỉ số chung $k<1$ (nếu $k>1$ ta đổi vai hai tam giác). Trên cạnh $AB$ lấy điểm $M$ sao cho $AM=A'B'$, rồi kẻ $MN\parallel BC$ ($N\in AC$). Theo định lí về đường thẳng song song, $\triangle AMN\sim\triangle ABC$ với tỉ số $\dfrac{AM}{AB}=k$, nên $MN=k\cdot BC=B'C'$ và $AN=k\cdot AC=A'C'$. Hai tam giác $AMN$ và $A'B'C'$ có ba cạnh bằng nhau từng đôi một nên bằng nhau (c.c.c). Do đó $\triangle A'B'C'\sim\triangle ABC$.

**Chú ý.** Khi so sánh các cạnh, hãy ghép cạnh nhỏ nhất với cạnh nhỏ nhất, cạnh lớn nhất với cạnh lớn nhất.

:::example Dùng trường hợp c.c.c
Xét hai tam giác $ABC$ với $AB=4$, $BC=6$, $CA=8$ và $DEF$ với $DE=6$, $EF=9$, $FD=12$.

a) Chứng tỏ hai tam giác đồng dạng và nêu các cặp góc bằng nhau.

b) Hai tam giác $MNP$ với $MN=3$, $NP=4$, $PM=6$ và $QRS$ với $QR=6$, $RS=8$, $SQ=11$ có đồng dạng không?

**Lời giải.** a) Ta có $\dfrac{DE}{AB}=\dfrac64=\dfrac32$, $\dfrac{EF}{BC}=\dfrac96=\dfrac32$, $\dfrac{FD}{CA}=\dfrac{12}{8}=\dfrac32$. Ba tỉ số bằng nhau nên $\triangle DEF\sim\triangle ABC$ (c.c.c) với tỉ số $\dfrac32$. Suy ra $\widehat D=\widehat A$, $\widehat E=\widehat B$, $\widehat F=\widehat C$.

b) Ta có $\dfrac{QR}{MN}=\dfrac63=2$, $\dfrac{RS}{NP}=\dfrac84=2$ nhưng $\dfrac{SQ}{PM}=\dfrac{11}{6}\neq2$. Ba tỉ số không bằng nhau nên hai tam giác không đồng dạng.

Vậy a) hai tam giác đồng dạng; b) không đồng dạng.
:::

## Trường hợp thứ hai: cạnh – góc – cạnh (c.g.c)

:::theorem Trường hợp đồng dạng c.g.c
Nếu hai cạnh của tam giác này tỉ lệ với hai cạnh của tam giác kia và hai góc **xen giữa** các cặp cạnh đó bằng nhau thì hai tam giác đồng dạng:
$$\frac{A'B'}{AB}=\frac{A'C'}{AC}\ \text{và}\ \widehat{A'}=\widehat A\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

**Vì sao?** Giả sử $k=\dfrac{A'B'}{AB}<1$. Trên $AB$ lấy $M$ với $AM=A'B'$, kẻ $MN\parallel BC$ ($N\in AC$). Khi đó $\triangle AMN\sim\triangle ABC$ với tỉ số $k$ nên $AN=k\cdot AC=A'C'$. Hai tam giác $AMN$ và $A'B'C'$ có $AM=A'B'$, $\widehat A=\widehat{A'}$, $AN=A'C'$ nên bằng nhau (c.g.c). Do đó $\triangle A'B'C'\sim\triangle ABC$.

:::example Dùng trường hợp c.g.c
Cho $\triangle ABC$ có $AB=6$, $AC=9$ và $\triangle MNP$ có $MN=4$, $MP=6$, $\widehat M=\widehat A$. Chứng minh hai tam giác đồng dạng. Nếu $BC=12$, tính $NP$.

**Lời giải.** Ta có $\dfrac{MN}{AB}=\dfrac46=\dfrac23$ và $\dfrac{MP}{AC}=\dfrac69=\dfrac23$. Hai tỉ số bằng nhau, và $\widehat M=\widehat A$ là góc xen giữa hai cặp cạnh đó. Theo trường hợp c.g.c, $\triangle MNP\sim\triangle ABC$ với tỉ số $\dfrac23$.

Do đó $\dfrac{NP}{BC}=\dfrac23$, suy ra $NP=\dfrac23\cdot12=8$.

Vậy hai tam giác đồng dạng và $NP=8$.
:::

## Trường hợp thứ ba: góc – góc (g.g)

:::theorem Trường hợp đồng dạng g.g
Nếu hai góc của tam giác này lần lượt bằng hai góc của tam giác kia thì hai tam giác đồng dạng:
$$\widehat{A'}=\widehat A\ \text{và}\ \widehat{B'}=\widehat B\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

**Vì sao?** Vì tổng ba góc trong tam giác là $180^\circ$ nên $\widehat{C'}=180^\circ-\widehat{A'}-\widehat{B'}=\widehat C$. Giả sử $A'B'<AB$. Trên $AB$ lấy $M$ với $AM=A'B'$, kẻ $MN\parallel BC$ ($N\in AC$). Khi đó $\triangle AMN\sim\triangle ABC$, nên $\widehat{AMN}=\widehat B=\widehat{B'}$. Hai tam giác $AMN$ và $A'B'C'$ có $\widehat A=\widehat{A'}$, $AM=A'B'$, $\widehat{AMN}=\widehat{B'}$ nên bằng nhau (g.c.g). Do đó $\triangle A'B'C'\sim\triangle ABC$.

:::example Dùng trường hợp g.g
Cho $\triangle ABC$ có $\widehat A=40^\circ$, $\widehat B=60^\circ$ và $\triangle DEF$ có $\widehat E=60^\circ$, $\widehat F=80^\circ$. Hai tam giác có đồng dạng không? Viết đúng thứ tự đỉnh.

**Lời giải.** Trong $\triangle ABC$: $\widehat C=180^\circ-40^\circ-60^\circ=80^\circ$. Trong $\triangle DEF$: $\widehat D=180^\circ-60^\circ-80^\circ=40^\circ$. Ta có $\widehat D=\widehat A=40^\circ$, $\widehat E=\widehat B=60^\circ$, $\widehat F=\widehat C=80^\circ$.

Theo trường hợp g.g, $\triangle DEF\sim\triangle ABC$ (với $D\leftrightarrow A$, $E\leftrightarrow B$, $F\leftrightarrow C$).

Vậy hai tam giác đồng dạng.
:::

## Đồng dạng của tam giác vuông

Tam giác vuông có sẵn một góc $90^\circ$, nên các trường hợp trên được rút gọn:
- Hai tam giác vuông có một cặp góc nhọn bằng nhau thì đồng dạng (g.g).
- Hai tam giác vuông có hai cặp cạnh góc vuông tỉ lệ thì đồng dạng (c.g.c, vì góc xen giữa là góc vuông).

:::example Hai tam giác vuông
Cho $\triangle ABC$ vuông tại $A$ có $AB=6$, $AC=8$ và $\triangle A'B'C'$ vuông tại $A'$ có $A'B'=9$, $A'C'=12$. Chứng minh hai tam giác đồng dạng và kiểm tra tỉ số hai cạnh huyền.

**Lời giải.** Ta có $\dfrac{A'B'}{AB}=\dfrac96=\dfrac32$ và $\dfrac{A'C'}{AC}=\dfrac{12}{8}=\dfrac32$, và $\widehat{A'}=\widehat A=90^\circ$ là góc xen giữa. Theo trường hợp c.g.c, $\triangle A'B'C'\sim\triangle ABC$ với tỉ số $\dfrac32$.

Theo định lí Pythagore, $BC=10$ và $B'C'=15$, và $\dfrac{B'C'}{BC}=\dfrac{15}{10}=\dfrac32$, đúng với tỉ số đồng dạng.

Vậy hai tam giác đồng dạng theo tỉ số $\dfrac32$.
:::

:::example Chứng minh hệ thức
Cho $\triangle ABC$ và điểm $D$ trên cạnh $AC$ sao cho $\widehat{ABD}=\widehat{ACB}$. Chứng minh $AB^2=AD\cdot AC$ và tính $AC$ khi $AB=6$, $AD=4$.

**Lời giải.** Hai tam giác $ABD$ và $ACB$ có góc $A$ chung và $\widehat{ABD}=\widehat{ACB}$. Theo trường hợp g.g, $\triangle ABD\sim\triangle ACB$, với $A\leftrightarrow A$, $B\leftrightarrow C$, $D\leftrightarrow B$. Do đó
$$\frac{AB}{AC}=\frac{AD}{AB}\ \Rightarrow\ AB^2=AD\cdot AC.$$
Khi $AB=6$, $AD=4$: $36=4\cdot AC$, suy ra $AC=9$.

Vậy $AB^2=AD\cdot AC$ và $AC=9$.
:::

Ta quay lại cái ao ở đầu bài, đi đủ bốn bước của việc giải một bài toán.

:::example Đo chiều rộng ao
Điểm $O$ ở bờ, $OA=60$ m, $OB=80$ m. Lấy $A'\in OA$ với $OA'=15$ m, $B'\in OB$ với $OB'=20$ m, và đo được $A'B'=12$ m (giả sử). Tính chiều rộng $AB$ của ao.

**Lời giải.**

*Hiểu đề.* Cần tìm $AB$ khi chỉ đo được $A'B'$, $OA$, $OB$, $OA'$, $OB'$.

*Tìm cách giải.* Hai tam giác $OA'B'$ và $OAB$ có chung góc $O$; thử kiểm tra hai cặp cạnh kề góc đó có tỉ lệ không để dùng c.g.c.

*Giải.* Ta có $\dfrac{OA'}{OA}=\dfrac{15}{60}=\dfrac14$ và $\dfrac{OB'}{OB}=\dfrac{20}{80}=\dfrac14$, và $\widehat O$ chung. Theo trường hợp c.g.c, $\triangle OA'B'\sim\triangle OAB$ với tỉ số $\dfrac14$. Do đó $\dfrac{A'B'}{AB}=\dfrac14$, suy ra $AB=4\cdot12=48$ (m).

*Nhìn lại.* Kiểm tra: $A'B'=\dfrac14\cdot48=12$ m. Kết quả hợp lí vì $AB$ phải lớn hơn $A'B'$ khi $A'$, $B'$ nằm gần $O$ hơn $A$, $B$.

Vậy ao rộng $48$ m.
:::

:::warning Những sai lầm thường gặp
- **Dùng c.g.c với góc không xen giữa.** **Dòng sai** hai cạnh tỉ lệ và một góc bằng nhau (không nằm giữa hai cạnh đó) thì đồng dạng. **Vì sao?** Góc không xen giữa không xác định duy nhất hình dạng tam giác, có thể có hai tam giác khác nhau. **Sửa lại** Góc phải nằm giữa hai cặp cạnh tỉ lệ.
- **Ghép sai các cặp cạnh khi dùng c.c.c.** **Dòng sai** với các cạnh $4$, $6$, $8$ và $6$, $9$, $12$, so sánh $\dfrac{12}{4}$ và $\dfrac{9}{6}$. **Vì sao?** Phải ghép cạnh nhỏ nhất với nhỏ nhất, lớn nhất với lớn nhất. **Sửa lại** $\dfrac64=\dfrac96=\dfrac{12}{8}=\dfrac32$.
- **Chỉ có một cặp góc bằng nhau mà kết luận đồng dạng.** **Dòng sai** hai tam giác cùng có một góc $40^\circ$ nên đồng dạng. **Vì sao?** g.g cần hai cặp góc. **Sửa lại** Kiểm tra thêm một cặp góc nữa (hoặc tính nhờ tổng ba góc bằng $180^\circ$).
:::

**Kết nối.** Bài này dựa vào định nghĩa tam giác đồng dạng và định lí về đường thẳng song song ở bài [hai tam giác đồng dạng](lesson:similar-triangles), cùng các trường hợp bằng nhau của tam giác. Bài tiếp theo, [định lí Pythagore và ứng dụng](lesson:pythagoras-theorem), có thể được chứng minh rất gọn bằng tam giác đồng dạng, như bạn sẽ thấy ở bài thử thách.

## Thuật ngữ

:::terms
- trường hợp đồng dạng | similarity condition
- cạnh – cạnh – cạnh (c.c.c) | side–side–side (SSS)
- cạnh – góc – cạnh (c.g.c) | side–angle–side (SAS)
- góc – góc (g.g) | angle–angle (AA)
- góc xen giữa | included angle
- cạnh góc vuông, cạnh huyền | leg, hypotenuse
- tỉ số đồng dạng | scale factor
- tam giác vuông | right-angled triangle
:::

## Tóm tắt

- c.c.c: ba cặp cạnh tương ứng tỉ lệ $\Rightarrow$ đồng dạng.
- c.g.c: hai cặp cạnh tương ứng tỉ lệ và góc xen giữa bằng nhau $\Rightarrow$ đồng dạng.
- g.g: hai cặp góc bằng nhau $\Rightarrow$ đồng dạng.
- Tam giác vuông: một cặp góc nhọn bằng nhau, hoặc hai cặp cạnh góc vuông tỉ lệ $\Rightarrow$ đồng dạng.
- Luôn viết đúng thứ tự đỉnh tương ứng; từ đồng dạng suy ra các cặp góc bằng nhau và các tỉ số cạnh.

Khi so sánh hai tam giác, bạn hãy đánh dấu các cạnh và góc tương ứng. Nếu biết ba cặp cạnh tỉ lệ, bạn dùng c.c.c. Nếu biết hai cặp góc bằng nhau, bạn dùng g.g. Với c.g.c, hãy kiểm tra xem hai góc bằng nhau có nằm giữa hai cặp cạnh tỉ lệ không.

## Luyện tập

**Gợi ý cho bài đầu.** Bạn thử xếp các cạnh của mỗi tam giác từ ngắn đến dài rồi ghép từng cặp theo thứ tự ấy. Ba tỉ số có bằng nhau không?

:::exercise
Cho $\triangle ABC$ có các cạnh $5$, $12$, $13$ và $\triangle DEF$ có các cạnh $10$, $24$, $26$. Hai tam giác có đồng dạng không? Nêu tỉ số.

::hint
**Kiến thức:** trường hợp c.c.c.

**Gợi ý các bước:**
1. Ghép cạnh nhỏ nhất với nhỏ nhất, v.v.
2. Tính ba tỉ số.

::solution
Ta so sánh tỉ số các cạnh tương ứng của hai tam giác, sắp xếp các cạnh theo thứ tự tăng dần: $5\leftrightarrow10$, $12\leftrightarrow24$, $13\leftrightarrow26$.

Ta có
$$\frac{10}{5}=2,\qquad\frac{24}{12}=2,\qquad\frac{26}{13}=2.$$

Ba tỉ số bằng nhau, nên theo trường hợp đồng dạng cạnh - cạnh - cạnh (c.c.c), $\triangle ABC\sim\triangle DEF$ với tỉ số đồng dạng $2$ (từ $\triangle ABC$ sang $\triangle DEF$).

Vậy hai tam giác đồng dạng với tỉ số $2$.

**Đáp số.** Đồng dạng, tỉ số $2$.
:::

:::exercise
Hai tam giác có các cạnh $3$, $5$, $7$ và $6$, $10$, $15$ có đồng dạng không?

::hint
**Kiến thức:** c.c.c cần cả ba tỉ số bằng nhau.

**Gợi ý các bước:**
1. Ghép các cạnh theo thứ tự tăng dần.
2. Tính ba tỉ số.

::solution
Ta so sánh tỉ số các cạnh tương ứng, sắp xếp các cạnh theo thứ tự tăng dần: $3\leftrightarrow6$, $5\leftrightarrow10$, $7\leftrightarrow15$.

Ta có
$$\frac63=2,\qquad\frac{10}{5}=2,\qquad\frac{15}{7}\neq2\ \ (\text{vì }2\cdot7=14\neq15).$$

Ba tỉ số không bằng nhau, nên hai tam giác không có các cạnh tương ứng tỉ lệ.

Vậy hai tam giác đó không đồng dạng.

**Đáp số.** Không đồng dạng.
:::

:::exercise
Cho $\triangle ABC$ có $AB=4$, $AC=6$ và $\triangle A'B'C'$ có $A'B'=6$, $A'C'=9$, $\widehat{A'}=\widehat A$. Chứng minh hai tam giác đồng dạng. Nếu $BC=5$, tính $B'C'$.

::hint
**Kiến thức:** trường hợp c.g.c.

**Gợi ý các bước:**
1. Tính $\dfrac{A'B'}{AB}$ và $\dfrac{A'C'}{AC}$.
2. Dùng tỉ số đồng dạng cho cạnh còn lại.

::solution
Chứng minh hai tam giác đồng dạng. Xét $\triangle A'B'C'$ và $\triangle ABC$, ta có
$$\frac{A'B'}{AB}=\frac64=\frac32,\qquad\frac{A'C'}{AC}=\frac96=\frac32.$$

Suy ra $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}=\dfrac32$. Hơn nữa, góc xen giữa hai cặp cạnh này bằng nhau: $\widehat{A'}=\widehat A$.

Theo trường hợp đồng dạng cạnh - góc - cạnh (c.g.c), $\triangle A'B'C'\sim\triangle ABC$ với tỉ số đồng dạng $\dfrac32$.

Tính $B'C'$. Vì hai tam giác đồng dạng nên $\dfrac{B'C'}{BC}=\dfrac32$. Với $BC=5$, ta được
$$B'C'=\frac32\cdot5=7{,}5.$$

Vậy hai tam giác đồng dạng và $B'C'=7{,}5$.

**Đáp số.** Đồng dạng; $B'C'=7{,}5$.
:::

:::exercise
Cho $\triangle ABC$ có $\widehat A=50^\circ$, $\widehat B=70^\circ$ và $\triangle MNP$ có $\widehat M=50^\circ$, $\widehat P=60^\circ$. Chứng minh hai tam giác đồng dạng và viết đúng thứ tự đỉnh.

::hint
**Kiến thức:** trường hợp g.g; tổng ba góc bằng $180^\circ$.

**Gợi ý các bước:**
1. Tính góc còn lại của mỗi tam giác.
2. Ghép các góc bằng nhau.

::solution
Trong $\triangle ABC$, tổng ba góc bằng $180^\circ$ nên
$$\widehat C=180^\circ-\widehat A-\widehat B=180^\circ-50^\circ-70^\circ=60^\circ.$$

Trong $\triangle MNP$, tương tự,
$$\widehat N=180^\circ-\widehat M-\widehat P=180^\circ-50^\circ-60^\circ=70^\circ.$$

Ta có $\widehat A=\widehat M=50^\circ$, $\widehat B=\widehat N=70^\circ$ và $\widehat C=\widehat P=60^\circ$.

Theo trường hợp đồng dạng góc - góc (g.g), $\triangle ABC\sim\triangle MNP$, trong đó các đỉnh tương ứng là $A\leftrightarrow M$, $B\leftrightarrow N$, $C\leftrightarrow P$.

Vậy $\triangle ABC\sim\triangle MNP$ (đỉnh viết theo đúng thứ tự tương ứng).

**Đáp số.** $\triangle ABC\sim\triangle MNP$ (g.g).
:::

:::exercise
Tam giác $ABC$ vuông tại $A$ có $AB=3$, $AC=4$; tam giác $DEF$ vuông tại $D$ có $DE=6$, $DF=8$. Chứng minh hai tam giác đồng dạng và tính $EF$.

::hint
**Kiến thức:** hai cặp cạnh góc vuông tỉ lệ.

**Gợi ý các bước:**
1. Tính $\dfrac{DE}{AB}$ và $\dfrac{DF}{AC}$.
2. Tính $BC$ rồi $EF$.

::solution
Chứng minh hai tam giác đồng dạng. Xét $\triangle DEF$ và $\triangle ABC$, ta có
$$\frac{DE}{AB}=\frac63=2,\qquad\frac{DF}{AC}=\frac84=2.$$

Suy ra $\dfrac{DE}{AB}=\dfrac{DF}{AC}=2$. Hai góc xen giữa là hai góc vuông nên $\widehat D=\widehat A=90^\circ$.

Theo trường hợp đồng dạng c.g.c, $\triangle DEF\sim\triangle ABC$ với tỉ số đồng dạng $2$.

Tính $EF$. Áp dụng định lí Pythagore cho $\triangle ABC$ vuông tại $A$:
$$BC^2=AB^2+AC^2=3^2+4^2=25,\ \text{suy ra}\ BC=5.$$

Vì hai tam giác đồng dạng nên $\dfrac{EF}{BC}=2$, do đó
$$EF=2\cdot5=10.$$

Vậy hai tam giác đồng dạng và $EF=10$.

**Đáp số.** Đồng dạng, $EF=10$.
:::

:::exercise
Cho $\triangle ABC$, điểm $D$ trên cạnh $AC$ sao cho $\widehat{ABD}=\widehat{ACB}$. Biết $AB=10$, $AD=5$. Tính $AC$ và $DC$.

::hint
**Kiến thức:** $\triangle ABD\sim\triangle ACB$ nên $AB^2=AD\cdot AC$.

**Gợi ý các bước:**
1. Chứng minh hai tam giác đồng dạng bằng g.g.
2. Dùng hệ thức để tính $AC$, rồi $DC=AC-AD$.

::solution
Xét $\triangle ABD$ và $\triangle ACB$. Vì $D$ nằm trên cạnh $AC$ nên hai tam giác có chung góc $A$. Theo giả thiết, $\widehat{ABD}=\widehat{ACB}$.

Theo trường hợp đồng dạng g.g, $\triangle ABD\sim\triangle ACB$ (các đỉnh tương ứng $A\leftrightarrow A$, $B\leftrightarrow C$, $D\leftrightarrow B$).

Suy ra
$$\frac{AB}{AC}=\frac{AD}{AB},\ \text{tức là}\ AB^2=AD\cdot AC.$$

Thay $AB=10$ và $AD=5$ vào, ta được $100=5\cdot AC$, suy ra $AC=20$.

Vì $D$ nằm trên cạnh $AC$ nên $DC=AC-AD=20-5=15$.

Vậy $AC=20$ và $DC=15$.

**Đáp số.** $AC=20$; $DC=15$.
:::

:::exercise
Giả sử để đo khoảng cách $AB$ giữa hai điểm hai bên một cái hồ, người ta chọn điểm $O$ rồi đo $OA=90$ m, $OB=120$ m. Lấy $A'\in OA$ với $OA'=30$ m, $B'\in OB$ với $OB'=40$ m và đo $A'B'=25$ m. Tính $AB$.

::hint
**Kiến thức:** hai tam giác $OA'B'$ và $OAB$ có chung góc $O$.

**Gợi ý các bước:**
1. Kiểm tra $\dfrac{OA'}{OA}$ và $\dfrac{OB'}{OB}$.
2. Dùng c.g.c để suy ra tỉ số của $A'B'$ và $AB$.

::solution
Xét $\triangle OA'B'$ và $\triangle OAB$. Vì $A'\in OA$, $B'\in OB$ nên hai tam giác có chung góc $O$.

Ta có
$$\frac{OA'}{OA}=\frac{30}{90}=\frac13,\qquad\frac{OB'}{OB}=\frac{40}{120}=\frac13.$$

Suy ra $\dfrac{OA'}{OA}=\dfrac{OB'}{OB}=\dfrac13$. Theo trường hợp đồng dạng c.g.c, $\triangle OA'B'\sim\triangle OAB$ với tỉ số đồng dạng $\dfrac13$.

Do đó $\dfrac{A'B'}{AB}=\dfrac13$, suy ra
$$AB=3\cdot A'B'=3\cdot25=75\ \text{(m)}.$$

Vậy khoảng cách $AB$ là $75$ m.

**Đáp số.** $75$ m.
:::

:::exercise
Giả sử để đo chiều cao một toà nhà, người ta đặt một chiếc gương nhỏ trên mặt đất cách chân toà nhà $30$ m. Một người cao $1{,}6$ m đứng cách gương $2$ m, nhìn thấy đỉnh toà nhà qua gương. Tính chiều cao toà nhà. (Tia sáng tới và tia phản xạ tạo với mặt đất hai góc bằng nhau.)

::hint
**Kiến thức:** hai tam giác vuông có một cặp góc nhọn bằng nhau thì đồng dạng.

**Gợi ý các bước:**
1. Nhận ra hai tam giác vuông đồng dạng (người với gương, toà nhà với gương).
2. Viết tỉ lệ $\dfrac{\text{chiều cao người}}{\text{khoảng cách đến gương}}=\dfrac{\text{chiều cao nhà}}{30}$.

::solution
Gọi $AB$ là toà nhà ($B$ là chân, $A$ là đỉnh), $M$ là vị trí đặt gương, $CD$ là người ($D$ là chân, $C$ là đỉnh đầu, coi là điểm nhìn). Gọi $h=AB$ (m), $h>0$. Theo đề, $BM=30$ m, $DM=2$ m và $CD=1{,}6$ m.

Xét $\triangle ABM$ vuông tại $B$ và $\triangle CDM$ vuông tại $D$. Tia sáng tới và tia phản xạ tạo với mặt đất hai góc bằng nhau, nên $\widehat{AMB}=\widehat{CMD}$.

Hai tam giác vuông có một cặp góc nhọn bằng nhau, nên theo trường hợp g.g, $\triangle ABM\sim\triangle CDM$.

Suy ra
$$\frac{AB}{BM}=\frac{CD}{DM},\ \text{tức là}\ \frac h{30}=\frac{1{,}6}{2}.$$

Do đó $h=\dfrac{30\cdot1{,}6}{2}=24$ (m).

Vậy chiều cao của toà nhà là $24$ m.

**Đáp số.** $24$ m.
:::

:::exercise
Hình thang $ABCD$ có $AB\parallel CD$; hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Chứng minh $\triangle OAB\sim\triangle OCD$ và tính $CD$ khi $OA=4$, $OC=6$, $AB=8$. (Ôn lại [tam giác đồng dạng](lesson:similar-triangles).)

::hint
**Kiến thức:** góc so le trong bằng nhau khi hai đường thẳng song song.

**Gợi ý các bước:**
1. Tìm hai cặp góc bằng nhau để dùng g.g.
2. Viết tỉ lệ $\dfrac{CD}{AB}=\dfrac{OC}{OA}$.

::solution
Chứng minh $\triangle OAB\sim\triangle OCD$. Vì $AB\parallel CD$ và $A$, $O$, $C$ thẳng hàng nên $\widehat{OAB}=\widehat{OCD}$ (so le trong).

Vì $AB\parallel CD$ và $B$, $O$, $D$ thẳng hàng nên $\widehat{OBA}=\widehat{ODC}$ (so le trong).

Theo trường hợp đồng dạng g.g, $\triangle OAB\sim\triangle OCD$ (các đỉnh tương ứng $O\leftrightarrow O$, $A\leftrightarrow C$, $B\leftrightarrow D$).

Tính $CD$. Từ hai tam giác đồng dạng, ta có
$$\frac{CD}{AB}=\frac{OC}{OA}=\frac64=\frac32.$$

Thay $AB=8$ vào, ta được $CD=8\cdot\dfrac32=12$.

Vậy $\triangle OAB\sim\triangle OCD$ và $CD=12$.

**Đáp số.** Đã chứng minh; $CD=12$.
:::

:::exercise Thử thách
Cho $\triangle ABC$ vuông tại $A$ với đường cao $AH$ ($H\in BC$).

a) Chứng minh $\triangle HBA\sim\triangle ABC$ và $AB^2=BH\cdot BC$. Tương tự $AC^2=CH\cdot BC$.

b) Từ đó chứng minh $AB^2+AC^2=BC^2$. Tính $BH$ khi $AB=6$, $BC=10$.

::hint
**Kiến thức:** g.g với tam giác vuông; $BH+CH=BC$.

**Gợi ý các bước:**
1. Hai tam giác $HBA$ và $ABC$ có góc $B$ chung và đều có một góc vuông.
2. Cộng hai hệ thức và dùng $BH+CH=BC$.

::solution
a) Hai tam giác $HBA$ (vuông tại $H$) và $ABC$ (vuông tại $A$) có góc $B$ chung nên $\triangle HBA\sim\triangle ABC$ (g.g). Suy ra $\dfrac{BH}{AB}=\dfrac{AB}{BC}$, tức $AB^2=BH\cdot BC$. Hoàn toàn tương tự, $\triangle HCA\sim\triangle ACB$ cho $AC^2=CH\cdot BC$.

b) Cộng hai hệ thức: $AB^2+AC^2=BC\cdot(BH+CH)=BC\cdot BC=BC^2$. Với $AB=6$, $BC=10$: $BH=\dfrac{AB^2}{BC}=\dfrac{36}{10}=3{,}6$.

Vậy đã chứng minh định lí Pythagore và $BH=3{,}6$.

**Đáp số.** $BH=3{,}6$.
:::

## Kiểm tra mini

:::quiz
::mc TH
$\triangle ABC$ có các cạnh $4$, $6$, $8$ và $\triangle DEF$ có các cạnh $6$, $9$, $12$. Tỉ số đồng dạng của $\triangle DEF$ so với $\triangle ABC$ là
A. $\dfrac23$.
B. $\dfrac32$.
C. $2$.
D. $3$.
::key B
$\dfrac64=\dfrac96=\dfrac{12}{8}=\dfrac32$. A lấy ngược tỉ số, C và D không phải tỉ số của các cạnh tương ứng.

::mc NB
Hai tam giác có hai góc lần lượt bằng nhau thì
A. không đồng dạng.
B. bằng nhau.
C. đồng dạng với nhau.
D. đều là tam giác cân.
::key C
Đó là trường hợp g.g. Chúng chưa chắc bằng nhau (có thể to nhỏ khác nhau) và không nhất thiết cân.

::mc NB
Trong trường hợp c.g.c của hai tam giác đồng dạng, góc bằng nhau phải là góc
A. đối diện cạnh lớn nhất.
B. bất kì.
C. nhọn.
D. xen giữa hai cặp cạnh tỉ lệ.
::key D
Góc phải nằm giữa hai cặp cạnh tỉ lệ. Các phương án còn lại không đảm bảo hai tam giác đồng dạng.

::mc VD
Cho $\triangle ABC$, $D\in AC$ sao cho $\widehat{ABD}=\widehat{ACB}$, với $AB=10$ và $AD=5$. Độ dài $AC$ là
A. $20$.
B. $2{,}5$.
C. $15$.
D. $5$.
::key A
$AB^2=AD\cdot AC$ nên $AC=\dfrac{100}{5}=20$. C là $DC$, B và D không thoả hệ thức.

::tf TH TH TH VD
Cho $\triangle ABC$ có $AB=6$, $AC=9$ và $\triangle MNP$ có $MN=4$, $MP=6$, $\widehat M=\widehat A$. Xét tính đúng sai của các mệnh đề sau:
a) $\triangle MNP\sim\triangle ABC$ theo trường hợp c.g.c.
b) Tỉ số đồng dạng của $\triangle MNP$ so với $\triangle ABC$ bằng $\dfrac32$.
c) $\widehat N=\widehat C$.
d) Nếu $BC=12$ thì $NP=8$.
::key Đ S S Đ
a) Đúng: $\dfrac46=\dfrac69=\dfrac23$ và góc xen giữa bằng nhau. b) Sai: tỉ số là $\dfrac23$. c) Sai: $\widehat N=\widehat B$ và $\widehat B\ne\widehat C$ vì $AC\ne AB$. d) Đúng: $NP=\dfrac23\cdot12=8$.

::sa VD
Cho $\triangle ABC$ có $AB=6$, $AC=9$, $BC=12$ và $\triangle MNP$ có $MN=4$, $MP=6$, $\widehat M=\widehat A$. Tính $NP$.
::key 8
$\triangle MNP\sim\triangle ABC$ (c.g.c) với tỉ số $\dfrac23$ nên $NP=\dfrac23\cdot12=8$.

::sa VD
Cho $\triangle ABC$, $D\in AC$ với $\widehat{ABD}=\widehat{ACB}$, $AB=10$, $AD=5$. Tính $AC$.
::key 20
$AB^2=AD\cdot AC$ nên $AC=\dfrac{100}{5}=20$.

::sa VD
Nam muốn biết cây phượng ở sân trường cao bao nhiêu mà không phải trèo. Nam cao $1{,}6$ m và bóng của Nam trên sân dài $1{,}2$ m. Cùng lúc đó bóng cây phượng dài $6$ m. Cây phượng cao bao nhiêu mét?
::key 8
Tia nắng tạo với mặt sân những góc bằng nhau nên hai tam giác vuông (người và bóng, cây và bóng) đồng dạng (g.g). Gọi chiều cao của cây là $h$, ta có $\dfrac{h}{1{,}6}=\dfrac{6}{1{,}2}=5$, nên $h=8$ (m).
:::
