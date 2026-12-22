---
title: "Tam giác đồng dạng và định lí Pythagore"
slug: tam-giac-dong-dang-va-dinh-li-pythagore-lop-8
grade: 8
chapter: g8-similar-triangles
description: "Toán lớp 8 • Tam giác đồng dạng và định lí Pythagore. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Trên bản đồ tỉ lệ $1:200\,000$, hai thị trấn chỉ cách nhau $6{,}5$ cm. Để đi hết khoảng cách ấy ngoài thực tế, bạn phải đi bao nhiêu ki-lô-mét theo đường thẳng?

Tỉ lệ bản đồ là một ví dụ rất đời thường của hai hình đồng dạng. Cẩm nang này đi từ tam giác đồng dạng và các trường hợp đồng dạng đến định lí Pythagore và ứng dụng.

## Kiến thức cần nhớ

:::definition Hai tam giác đồng dạng
Tam giác $A'B'C'$ **đồng dạng** với tam giác $ABC$ nếu
$$\widehat{A'}=\widehat A,\quad\widehat{B'}=\widehat B,\quad\widehat{C'}=\widehat C\quad\text{và}\quad\frac{A'B'}{AB}=\frac{B'C'}{BC}=\frac{C'A'}{CA}=k.$$
Ta viết $\triangle A'B'C'\sim\triangle ABC$. Số $k$ gọi là **tỉ số đồng dạng** của $\triangle A'B'C'$ so với $\triangle ABC$.
:::

:::theorem Trường hợp đồng dạng c.c.c
Nếu ba cạnh của tam giác này tỉ lệ với ba cạnh của tam giác kia thì hai tam giác đồng dạng:
$$\frac{A'B'}{AB}=\frac{B'C'}{BC}=\frac{C'A'}{CA}\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

:::theorem Trường hợp đồng dạng c.g.c
Nếu hai cạnh của tam giác này tỉ lệ với hai cạnh của tam giác kia và hai góc **xen giữa** các cặp cạnh đó bằng nhau thì hai tam giác đồng dạng:
$$\frac{A'B'}{AB}=\frac{A'C'}{AC}\ \text{và}\ \widehat{A'}=\widehat A\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

:::theorem Trường hợp đồng dạng g.g
Nếu hai góc của tam giác này lần lượt bằng hai góc của tam giác kia thì hai tam giác đồng dạng:
$$\widehat{A'}=\widehat A\ \text{và}\ \widehat{B'}=\widehat B\ \Rightarrow\ \triangle A'B'C'\sim\triangle ABC.$$
:::

:::theorem Định lí Pythagore
Trong một tam giác vuông, bình phương độ dài cạnh huyền bằng tổng các bình phương độ dài hai cạnh góc vuông.

Nếu $\triangle ABC$ vuông tại $A$ thì
$$BC^2=AB^2+AC^2.$$
:::

:::theorem Định lí Pythagore đảo
Nếu một tam giác có bình phương của một cạnh bằng tổng các bình phương của hai cạnh còn lại thì tam giác đó vuông, và góc vuông nằm đối diện cạnh lớn nhất.

Cụ thể, nếu $BC^2=AB^2+AC^2$ thì $\triangle ABC$ vuông tại $A$.
:::

:::theorem Các trường hợp đồng dạng của hai tam giác vuông
Cho hai tam giác vuông $ABC$ (vuông tại $A$) và $A'B'C'$ (vuông tại $A'$). Hai tam giác đồng dạng nếu thoả mãn một trong ba điều kiện sau:
1. Một góc nhọn của tam giác này bằng một góc nhọn của tam giác kia, chẳng hạn $\widehat{B}=\widehat{B'}$.
2. Hai cạnh góc vuông của tam giác này tỉ lệ với hai cạnh góc vuông của tam giác kia: $\dfrac{A'B'}{AB}=\dfrac{A'C'}{AC}$.
3. Cạnh huyền và một cạnh góc vuông của tam giác này tỉ lệ với cạnh huyền và một cạnh góc vuông của tam giác kia: $\dfrac{B'C'}{BC}=\dfrac{A'B'}{AB}$.
:::

:::theorem Tính chất của hình đồng dạng phối cảnh
Nếu hình $\mathcal{H}'$ đồng dạng phối cảnh với hình $\mathcal{H}$ tâm $O$, tỉ số $k$ thì với hai điểm $A$, $B$ bất kì của $\mathcal{H}$ và các điểm $A'$, $B'$ tương ứng:
- $A'B'\parallel AB$ và $A'B'=k\cdot AB$.
- Các góc tương ứng bằng nhau.
- Hai hình đồng dạng với tỉ số đồng dạng $k$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Hai tam giác đồng dạng

Bạn dùng dạng này khi cần tìm độ dài từ tỉ số đồng dạng của hai tam giác.

:::example
Cho $\triangle ABC$, điểm $M\in AB$, $N\in AC$ sao cho $MN\parallel BC$. Biết $AM=6$, $MB=4$, $AN=9$ và $BC=20$. Tính $NC$, $AC$ và $MN$.

**Kiến thức:** $\triangle AMN\sim\triangle ABC$ với tỉ số $\dfrac{AM}{AB}$.

**Các bước gợi ý**
1. Tính $AB$ và tỉ số $k$.
2. Dùng $k$ để tìm $AC$, rồi $NC$ và $MN$.

**Lời giải**

Vì $M\in AB$ và $N\in AC$ (với $M$, $N$ nằm giữa các đầu mút) nên $AB=AM+MB=6+4=10$.

Vì $MN\parallel BC$ nên $\triangle AMN\sim\triangle ABC$ với tỉ số
$$k=\frac{AM}{AB}=\frac{6}{10}=\frac35.$$

Do đó $\dfrac{AN}{AC}=\dfrac{MN}{BC}=\dfrac35$.

Tính $AC$ và $NC$. Từ $\dfrac{AN}{AC}=\dfrac35$ và $AN=9$ ta có
$$AC=\frac{9}{3/5}=15.$$
Suy ra $NC=AC-AN=15-9=6$.

Tính $MN$. Từ $\dfrac{MN}{BC}=\dfrac35$ và $BC=20$ ta có
$$MN=\frac35\cdot20=12.$$

Kiểm tra: $\dfrac{AM}{AB}=\dfrac{6}{10}$, $\dfrac{AN}{AC}=\dfrac{9}{15}$, $\dfrac{MN}{BC}=\dfrac{12}{20}$ đều bằng $\dfrac35$.

Vậy $NC=6$, $AC=15$ và $MN=12$.
:::

### Dạng 2. Ba trường hợp đồng dạng của hai tam giác

Mỗi trường hợp đồng dạng đòi hỏi những yếu tố riêng, nên bạn hãy viết đúng thứ tự các đỉnh tương ứng.

:::example
Tam giác $ABC$ vuông tại $A$ có $AB=3$, $AC=4$; tam giác $DEF$ vuông tại $D$ có $DE=6$, $DF=8$. Chứng minh hai tam giác đồng dạng và tính $EF$.

**Kiến thức:** hai cặp cạnh góc vuông tỉ lệ.

**Các bước gợi ý**
1. Tính $\dfrac{DE}{AB}$ và $\dfrac{DF}{AC}$.
2. Tính $BC$ rồi $EF$.

**Lời giải**

Chứng minh hai tam giác đồng dạng. Xét $\triangle DEF$ và $\triangle ABC$, ta có
$$\frac{DE}{AB}=\frac63=2,\qquad\frac{DF}{AC}=\frac84=2.$$

Suy ra $\dfrac{DE}{AB}=\dfrac{DF}{AC}=2$. Hai góc xen giữa là hai góc vuông nên $\widehat D=\widehat A=90^\circ$.

Theo trường hợp đồng dạng c.g.c, $\triangle DEF\sim\triangle ABC$ với tỉ số đồng dạng $2$.

Tính $EF$. Áp dụng định lí Pythagore cho $\triangle ABC$ vuông tại $A$:
$$BC^2=AB^2+AC^2=3^2+4^2=25,\ \text{suy ra}\ BC=5.$$

Vì hai tam giác đồng dạng nên $\dfrac{EF}{BC}=2$, do đó
$$EF=2\cdot5=10.$$

Vậy hai tam giác đồng dạng và $EF=10$.
:::

### Dạng 3. Định lí Pythagore và ứng dụng

Định lí Pythagore giúp tính một cạnh của tam giác vuông khi biết hai cạnh còn lại.

:::example
Giả sử một chiếc thang dài $6{,}5$ m dựa vào tường thẳng đứng, chân thang cách tường $2{,}5$ m. Đầu thang chạm tường ở độ cao bao nhiêu?

**Kiến thức:** thang là cạnh huyền.

**Các bước gợi ý**
1. Viết $h^2=6{,}5^2-2{,}5^2$.
2. Tính và khai căn.

**Lời giải**

Thang, tường và mặt đất tạo thành một tam giác vuông, trong đó thang là cạnh huyền ($6{,}5$ m), chân thang cách tường là một cạnh góc vuông ($2{,}5$ m).

Gọi $h$ (m) là độ cao của đầu thang trên tường ($h>0$). Theo định lí Pythagore,
$$h^2+2{,}5^2=6{,}5^2,$$
suy ra
$$h^2=6{,}5^2-2{,}5^2=42{,}25-6{,}25=36.$$
Vì $h>0$ nên $h=6$.

Kiểm tra: $2{,}5^2+6^2=6{,}25+36=42{,}25=6{,}5^2$.

Vậy đầu thang chạm tường ở độ cao $6$ m.
:::

### Dạng 4. Các trường hợp đồng dạng của hai tam giác vuông

Tam giác vuông có những trường hợp đồng dạng gọn hơn, chỉ cần thêm một góc nhọn hay một tỉ số cạnh.

:::example
Nhớ lại bài hai tam giác đồng dạng. Tam giác $ABC$ đồng dạng với tam giác $A'B'C'$ theo tỉ số $\dfrac25$ và chu vi tam giác $ABC$ bằng $24$ cm. Tính chu vi tam giác $A'B'C'$.

**Kiến thức:** tỉ số chu vi của hai tam giác đồng dạng bằng tỉ số đồng dạng.

**Các bước gợi ý**
1. Viết $\dfrac{\text{chu vi }ABC}{\text{chu vi }A'B'C'}=\dfrac25$.
2. Tính chu vi $A'B'C'$.

**Lời giải**

Gọi $p$ (cm) là chu vi tam giác $A'B'C'$, $p>0$.

Hai tam giác đồng dạng thì tỉ số hai chu vi bằng tỉ số đồng dạng. Tam giác $ABC$ đồng dạng với tam giác $A'B'C'$ theo tỉ số $\dfrac25$ và chu vi tam giác $ABC$ bằng $24$ cm, nên
$$\frac{24}{p}=\frac25.$$

Suy ra
$$p=\frac{24\cdot5}{2}=60.$$

Giá trị $p=60>0$ thoả mãn điều kiện. Kiểm tra: $\dfrac{24}{60}=\dfrac25$.

Vậy chu vi tam giác $A'B'C'$ là $60$ cm.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Viết sai thứ tự các đỉnh.**

**Dễ nhầm.** Từ $\triangle ABC\sim\triangle MNP$ suy ra $\dfrac{AB}{NM}=\dfrac{BC}{MP}$.

**Vì sao?** Thứ tự đỉnh cho biết $A\leftrightarrow M$, $B\leftrightarrow N$, $C\leftrightarrow P$, nên $AB$ ứng với $MN$ và $BC$ ứng với $NP$.

**Sửa lại.** $\dfrac{AB}{MN}=\dfrac{BC}{NP}=\dfrac{CA}{PM}$.
:::

:::warning
**Dùng c.g.c với góc không xen giữa.**

**Dễ nhầm.** Hai cạnh tỉ lệ và một góc bằng nhau (không nằm giữa hai cạnh đó) thì đồng dạng.

**Vì sao?** Góc không xen giữa không xác định duy nhất hình dạng tam giác, có thể có hai tam giác khác nhau.

**Sửa lại.** Góc phải nằm giữa hai cặp cạnh tỉ lệ.
:::

:::warning
**Cộng thay vì trừ khi tìm cạnh góc vuông.**

**Dễ nhầm.** Cạnh huyền $13$, một cạnh góc vuông $5$ thì cạnh còn lại là $\sqrt{13^2+5^2}$.

**Vì sao?** Cạnh huyền là cạnh lớn nhất nên $13^2=5^2+x^2$.

**Sửa lại.** $x=\sqrt{13^2-5^2}=12$.
:::

:::warning
**Ghép sai cạnh.**

**Dễ nhầm.** Với hai tam giác vuông có cạnh góc vuông $3$, $4$ và $8$, $6$, viết $\dfrac38$ và $\dfrac46$ rồi kết luận không đồng dạng.

**Vì sao?** Đã ghép cạnh ngắn với cạnh dài.

**Sửa lại.** Ghép cạnh ngắn với cạnh ngắn, $\dfrac36=\dfrac48=\dfrac12$, nên hai tam giác đồng dạng.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Đánh dấu các góc bằng nhau trước khi lập tỉ số. Nếu độ dài cần tìm lớn hơn cạnh huyền của chính tam giác vuông ấy, hãy kiểm tra lại.

### Nhận biết

:::exercise Nhận biết
Cho $\triangle DEF\sim\triangle ABC$ theo tỉ số $k=3$ với $AB=2$, $BC=4$, $CA=5$. Tính $DE$, $EF$, $FD$.

::hint
**Kiến thức:** $\dfrac{DE}{AB}=\dfrac{EF}{BC}=\dfrac{FD}{CA}=k$.

**Các bước gợi ý**
1. Xác định các cạnh tương ứng.
2. Nhân từng cạnh với $k$.

::solution
Vì $\triangle DEF\sim\triangle ABC$ theo tỉ số $k=3$ với các đỉnh $D$, $E$, $F$ ứng với $A$, $B$, $C$ nên các cạnh tương ứng tỉ lệ:
$$\frac{DE}{AB}=\frac{EF}{BC}=\frac{FD}{CA}=k=3.$$

Thay số, ta được
$$DE=3\cdot AB=3\cdot2=6,\qquad EF=3\cdot BC=3\cdot4=12,\qquad FD=3\cdot CA=3\cdot5=15.$$

Vậy $DE=6$, $EF=12$, $FD=15$.
:::

:::exercise Nhận biết
Tính cạnh huyền của tam giác vuông có hai cạnh góc vuông:

a) $9$ và $12$.

b) $7$ và $24$.

::hint
**Kiến thức:** $c^2=a^2+b^2$.

**Các bước gợi ý**
1. Bình phương hai cạnh góc vuông rồi cộng.
2. Khai căn.

::solution
Trong tam giác vuông, theo định lí Pythagore, bình phương cạnh huyền $c$ bằng tổng bình phương hai cạnh góc vuông: $c^2=a^2+b^2$.

a) Với $a=9$, $b=12$, ta có
$$c^2=9^2+12^2=81+144=225.$$
Vì $c>0$ nên $c=\sqrt{225}=15$.

b) Với $a=7$, $b=24$, ta có
$$c^2=7^2+24^2=49+576=625.$$
Vì $c>0$ nên $c=\sqrt{625}=25$.

Vậy cạnh huyền của tam giác ở câu a) là $15$ và ở câu b) là $25$.
:::

### Thông hiểu

:::exercise Thông hiểu
Cho $\triangle ABC$ có các cạnh $5$, $12$, $13$ và $\triangle DEF$ có các cạnh $10$, $24$, $26$. Hai tam giác có đồng dạng không? Nêu tỉ số.

::hint
**Kiến thức:** trường hợp c.c.c.

**Các bước gợi ý**
1. Ghép cạnh nhỏ nhất với nhỏ nhất, v.v.
2. Tính ba tỉ số.

::solution
Ta so sánh tỉ số các cạnh tương ứng của hai tam giác, sắp xếp các cạnh theo thứ tự tăng dần: $5\leftrightarrow10$, $12\leftrightarrow24$, $13\leftrightarrow26$.

Ta có
$$\frac{10}{5}=2,\qquad\frac{24}{12}=2,\qquad\frac{26}{13}=2.$$

Ba tỉ số bằng nhau, nên theo trường hợp đồng dạng cạnh - cạnh - cạnh (c.c.c), $\triangle ABC\sim\triangle DEF$ với tỉ số đồng dạng $2$ (từ $\triangle ABC$ sang $\triangle DEF$).

Vậy hai tam giác đồng dạng với tỉ số $2$.
:::

:::exercise Thông hiểu
Cho tam giác $ABC$ vuông tại $A$ có $\widehat{B}=50^\circ$ và tam giác $DEF$ vuông tại $D$ có $\widehat{F}=40^\circ$. Chứng minh $\triangle ABC\backsim\triangle DEF$.

::hint
**Kiến thức:** hai tam giác vuông có một góc nhọn bằng nhau thì đồng dạng.

**Các bước gợi ý**
1. Tính $\widehat{C}$ trong tam giác $ABC$.
2. So sánh $\widehat{C}$ với $\widehat{F}$.

::solution
Xét tam giác $ABC$ vuông tại $A$. Tổng hai góc nhọn bằng $90^\circ$ nên $\widehat{B}+\widehat{C}=90^\circ$, suy ra
$$\widehat{C}=90^\circ-\widehat{B}=90^\circ-50^\circ=40^\circ.$$

Tam giác $DEF$ vuông tại $D$ có $\widehat{F}=40^\circ$. Do đó $\widehat{C}=\widehat{F}=40^\circ$.

Hai tam giác vuông $ABC$ và $DEF$ có một góc nhọn bằng nhau ($\widehat{C}=\widehat{F}$) nên $\triangle ABC\backsim\triangle DEF$ (trường hợp đồng dạng của hai tam giác vuông). Các đỉnh tương ứng là $A\leftrightarrow D$, $B\leftrightarrow E$, $C\leftrightarrow F$; ngoài ra $\widehat{E}=90^\circ-40^\circ=50^\circ=\widehat{B}$.

Vậy $\triangle ABC\backsim\triangle DEF$.

**Đáp số.** $\triangle ABC\backsim\triangle DEF$ với $A\leftrightarrow D$, $B\leftrightarrow E$, $C\leftrightarrow F$.
:::

:::exercise Thông hiểu
Hình chữ nhật $ABCD$ có $AB=6$, $BC=4$ đồng dạng với hình chữ nhật $A'B'C'D'$ có $A'B'=15$. Tính $B'C'$ và chu vi hình chữ nhật $A'B'C'D'$.

::hint
**Kiến thức:** các cạnh tương ứng tỉ lệ; tỉ số chu vi bằng tỉ số đồng dạng.

**Các bước gợi ý**
1. Tính tỉ số đồng dạng $k=\dfrac{A'B'}{AB}$.
2. Nhân $BC$ với $k$; tính chu vi.

::solution
Vì hình chữ nhật $ABCD$ đồng dạng với hình chữ nhật $A'B'C'D'$ nên các cạnh tương ứng tỉ lệ. Tỉ số đồng dạng là
$$k=\frac{A'B'}{AB}=\frac{15}{6}=2{,}5.$$

Cạnh $B'C'$ tương ứng với cạnh $BC$ nên
$$B'C'=k\cdot BC=2{,}5\cdot4=10.$$

Chu vi hình chữ nhật $A'B'C'D'$ là
$$2\cdot(A'B'+B'C')=2\cdot(15+10)=50.$$

Kiểm tra: chu vi $ABCD$ là $2\cdot(6+4)=20$ và $2{,}5\cdot20=50$.

Vậy $B'C'=10$ và chu vi hình chữ nhật $A'B'C'D'$ bằng $50$.
:::

### Vận dụng

:::exercise Vận dụng
Tam giác $A'B'C'$ đồng dạng phối cảnh với tam giác $ABC$ tâm $O$, tỉ số $k=3$. Biết $OA=2$ cm, $AB=3$ cm, $BC=4$ cm, $CA=5$ cm. Tính $OA'$, $A'B'$ và chu vi tam giác $A'B'C'$.

::hint
**Kiến thức:** $OA'=k\cdot OA$, $A'B'=k\cdot AB$; tỉ số chu vi bằng $k$.

**Các bước gợi ý**
1. Nhân từng độ dài với $3$.
2. Tính chu vi tam giác $ABC$ rồi nhân với $3$.

::solution
Tam giác $A'B'C'$ đồng dạng phối cảnh với tam giác $ABC$ tâm $O$, tỉ số $k=3$ nên $OA'=k\cdot OA$ và $A'B'=k\cdot AB$.

Ta có
$$OA'=3\cdot OA=3\cdot2=6\ \text{(cm)},\qquad A'B'=3\cdot AB=3\cdot3=9\ \text{(cm)}.$$

Chu vi tam giác $ABC$ là $AB+BC+CA=3+4+5=12$ cm. Hai tam giác đồng dạng theo tỉ số $3$ nên chu vi tam giác $A'B'C'$ gấp $3$ lần chu vi tam giác $ABC$:
$$3\cdot12=36\ \text{(cm)}.$$

Kiểm tra: $A'B'=9$, $B'C'=3\cdot4=12$, $C'A'=3\cdot5=15$ và $9+12+15=36$.

Vậy $OA'=6$ cm, $A'B'=9$ cm và chu vi tam giác $A'B'C'$ là $36$ cm.
:::

:::exercise Vận dụng
Cho $\triangle ABC$, điểm $D$ trên cạnh $AC$ sao cho $\widehat{ABD}=\widehat{ACB}$. Biết $AB=10$, $AD=5$. Tính $AC$ và $DC$.

::hint
**Kiến thức:** $\triangle ABD\sim\triangle ACB$ nên $AB^2=AD\cdot AC$.

**Các bước gợi ý**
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
:::

:::exercise Vận dụng
Trên một bản đồ tỉ lệ $1:200\,000$, hai thị trấn cách nhau $6{,}5$ cm. Hỏi khoảng cách thực tế giữa hai thị trấn là bao nhiêu ki-lô-mét? Một quãng đường thực tế dài $52$ km được vẽ dài bao nhiêu xăng-ti-mét trên bản đồ?

::hint
**Kiến thức:** tỉ lệ $1:200\,000$ nghĩa là $1$ cm trên bản đồ ứng với $200\,000$ cm ngoài thực tế; $100\,000$ cm $=1$ km.

**Các bước gợi ý**
1. Nhân $6{,}5$ với $200\,000$ rồi đổi sang ki-lô-mét.
2. Đổi $52$ km ra xăng-ti-mét rồi chia cho $200\,000$.

::solution

Tỉ lệ trên bản đồ so sánh hai độ dài cùng đơn vị. Vì vậy, hãy tính khoảng cách thật bằng xăng-ti-mét trước khi đổi sang ki-lô-mét.

Bản đồ tỉ lệ $1:200\,000$ nghĩa là $1$ cm trên bản đồ ứng với $200\,000$ cm ngoài thực tế.

Khoảng cách thực tế. Hai thị trấn cách nhau $6{,}5$ cm trên bản đồ nên khoảng cách thực tế là
$$6{,}5\cdot200\,000=1\,300\,000\ \text{(cm)}.$$
Vì $1$ km $=100\,000$ cm nên $1\,300\,000$ cm $=1\,300\,000:100\,000=13$ km.

Độ dài trên bản đồ. Quãng đường thực tế $52$ km $=52\cdot100\,000=5\,200\,000$ cm. Độ dài trên bản đồ là
$$\frac{5\,200\,000}{200\,000}=26\ \text{(cm)}.$$

Vậy khoảng cách thực tế giữa hai thị trấn là $13$ km và quãng đường $52$ km được vẽ dài $26$ cm trên bản đồ.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Hình thoi $ABCD$ có hai đường chéo $AC=16$ và $BD=12$ cắt nhau tại $O$. Tính cạnh của hình thoi. (Ôn lại: hai đường chéo của hình thoi vuông góc và cắt nhau tại trung điểm của mỗi đường.)

::hint
**Kiến thức:** tam giác $AOB$ vuông tại $O$.

**Các bước gợi ý**
1. Tính $OA$ và $OB$.
2. Dùng định lí Pythagore trong tam giác $AOB$.

::solution
Hình thoi $ABCD$ có hai đường chéo cắt nhau tại $O$. Hai đường chéo của hình thoi vuông góc với nhau và cắt nhau tại trung điểm của mỗi đường.

Vì $O$ là trung điểm của $AC$ và $BD$ nên
$$OA=\frac{AC}{2}=\frac{16}{2}=8,\qquad OB=\frac{BD}{2}=\frac{12}{2}=6.$$

Vì $AC\perp BD$ nên tam giác $AOB$ vuông tại $O$. Theo định lí Pythagore,
$$AB^2=OA^2+OB^2=8^2+6^2=64+36=100.$$
Vì $AB>0$ nên $AB=10$.

Hình thoi có bốn cạnh bằng nhau nên cạnh của hình thoi bằng $10$.

Vậy cạnh hình thoi bằng $10$.
:::

:::exercise Vận dụng cao
Tam giác $ABC$ vuông tại $A$, có $AB=6$ cm, $AC=8$ cm. Đường cao $AH$ chia cạnh huyền thành hai đoạn. Tính $AH$ và $BH$.
::hint
Dùng định lí Pythagore rồi xét $\triangle ABH$ và $\triangle CBA$.
::solution
Vì $\angle AHB=\angle CAB$ và góc tại $B$ chung, ta có $\triangle ABH\sim\triangle CBA$. Suy ra $BH/AB=AB/BC$ và $AH/AC=AB/BC$.

$BC=\sqrt{36+64}=10$. Hai tam giác đồng dạng nên $BH=6^2/10=3,6$, $AH=6\cdot8/10=4,8$ cm. Kiểm tra: $3,6^2+4,8^2=36$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Hai tam giác đồng dạng](lesson:similar-triangles)
- [Ba trường hợp đồng dạng của hai tam giác](lesson:triangle-similarity-conditions)
- [Định lí Pythagore và ứng dụng](lesson:pythagoras-theorem)
- [Các trường hợp đồng dạng của hai tam giác vuông](lesson:right-triangle-similarity)
- [Hình đồng dạng](lesson:similar-shapes)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g8-similar-triangles) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
