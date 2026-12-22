---
title: "Tam giác bằng nhau"
slug: tam-giac-bang-nhau-lop-7
grade: 7
chapter: g7-congruent-triangles
description: "Toán lớp 7 • Tam giác bằng nhau. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Khung diều có hai cặp cạnh kề bằng nhau từng đôi một. Vì sao thanh nan chạy dọc lại chia góc ở đỉnh diều thành hai góc bằng nhau?

Lời giải nằm ở hai tam giác bằng nhau ẩn ngay trong khung diều. Cẩm nang này đi từ tổng ba góc của tam giác đến các trường hợp bằng nhau, để bạn tự tin dựng một lập luận hình học trọn vẹn.

## Kiến thức cần nhớ

:::theorem Tổng ba góc của một tam giác
Tổng ba góc của một tam giác bằng $180^\circ$.
:::

:::definition Hai tam giác bằng nhau
Hai tam giác gọi là **bằng nhau** nếu chúng có các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau.

Nếu các đỉnh $A$, $B$, $C$ lần lượt tương ứng với các đỉnh $M$, $N$, $P$ thì ta viết $\triangle ABC=\triangle MNP$. Khi đó
$$AB=MN,\quad BC=NP,\quad CA=PM,\qquad \widehat A=\widehat M,\quad \widehat B=\widehat N,\quad \widehat C=\widehat P.$$
:::

:::theorem Trường hợp bằng nhau cạnh – cạnh – cạnh (c.c.c)
Nếu ba cạnh của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác đó bằng nhau.

Nếu $AB=A'B'$, $BC=B'C'$, $CA=C'A'$ thì $\triangle ABC=\triangle A'B'C'$ (c.c.c).
:::

:::theorem Trường hợp bằng nhau cạnh – góc – cạnh (c.g.c)
Nếu hai cạnh và góc xen giữa của tam giác này bằng hai cạnh và góc xen giữa của tam giác kia thì hai tam giác đó bằng nhau.

Nếu $AB=A'B'$, $\widehat B=\widehat{B'}$, $BC=B'C'$ thì $\triangle ABC=\triangle A'B'C'$ (c.g.c).
:::

:::theorem Trường hợp bằng nhau góc – cạnh – góc (g.c.g)
Nếu một cạnh và hai góc kề cạnh ấy của tam giác này bằng một cạnh và hai góc kề cạnh ấy của tam giác kia thì hai tam giác đó bằng nhau.

Nếu $\widehat B=\widehat{B'}$, $BC=B'C'$, $\widehat C=\widehat{C'}$ thì $\triangle ABC=\triangle A'B'C'$ (g.c.g).
:::

:::theorem Các trường hợp bằng nhau của tam giác vuông
Hai tam giác vuông bằng nhau nếu chúng có:

- hai cạnh góc vuông bằng nhau (c.g.c);
- một cạnh góc vuông và một góc nhọn kề cạnh ấy bằng nhau (g.c.g);
- cạnh huyền và một góc nhọn bằng nhau;
- cạnh huyền và một cạnh góc vuông bằng nhau.
:::

:::theorem Tính chất của tam giác cân (định lí thuận)
Nếu tam giác $ABC$ cân tại $A$ thì hai góc ở đáy bằng nhau: $\widehat B=\widehat C$.
:::

:::theorem Tính chất của đường trung trực (định lí thuận)
Điểm nằm trên đường trung trực của một đoạn thẳng thì cách đều hai đầu mút của đoạn thẳng đó.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Tổng các góc trong một tam giác

Bạn dùng dạng này mỗi khi biết hai góc của tam giác và cần tìm góc còn lại.

:::example
Tam giác $ABC$ có $\widehat A=x^\circ$, $\widehat B=(2x-10)^\circ$, $\widehat C=(3x+10)^\circ$. Tìm $x$ và số đo ba góc.

**Kiến thức:** tổng ba góc của tam giác bằng $180^\circ$.

**Các bước gợi ý**
1. Cộng ba biểu thức và cho bằng $180$.
2. Giải phương trình rồi thay lại.

**Lời giải**

Theo định lí tổng ba góc của tam giác $ABC$, ta có
$$x+(2x-10)+(3x+10)=180.$$

Rút gọn vế trái: $6x=180$, suy ra $x=30$.

Thay $x=30$ vào, ta được $\widehat A=30^\circ$, $\widehat B=2\cdot30^\circ-10^\circ=50^\circ$, $\widehat C=3\cdot30^\circ+10^\circ=100^\circ$.

Kiểm tra: $30+50+100=180$ (đúng) và cả ba góc đều dương.

Vậy $x=30$ và ba góc là $\widehat A=30^\circ$, $\widehat B=50^\circ$, $\widehat C=100^\circ$.
:::

### Dạng 2. Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác

Trường hợp cạnh – cạnh – cạnh là cách đầu tiên để khẳng định hai tam giác bằng nhau mà không cần đo góc.

:::example
Khung một chiếc diều có dạng tứ giác lồi $ABCD$ có $AB=AD=40$ cm và $CB=CD=65$ cm. Chứng minh rằng $\widehat{ABC}=\widehat{ADC}$ và tia $AC$ đi dọc theo thanh nan là tia phân giác của góc $BAD$.

**Kiến thức:** c.c.c; tia phân giác chia góc thành hai góc bằng nhau.

**Các bước gợi ý**
1. Chọn hai tam giác có chung cạnh $AC$.
2. Từ hai tam giác bằng nhau, đọc ra cặp góc ở đỉnh $B$, $D$ và cặp góc ở đỉnh $A$.

**Lời giải**

Thanh nan dọc vừa chia khung diều thành hai tam giác vừa là cạnh mà cả hai tam giác cùng có.

Xét tam giác $ABC$ và tam giác $ADC$ có:

- $AB=AD$ ($=40$ cm) (gt);
- $CB=CD$ ($=65$ cm) (gt);
- $AC$ là cạnh chung.

Do đó $\triangle ABC=\triangle ADC$ (c.c.c). Suy ra $\widehat{ABC}=\widehat{ADC}$ và $\widehat{BAC}=\widehat{DAC}$ (các góc tương ứng).

Vì tia $AC$ nằm trong góc $BAD$ và $\widehat{BAC}=\widehat{DAC}$ nên $AC$ là tia phân giác của góc $BAD$.

Vậy $\widehat{ABC}=\widehat{ADC}$ và $AC$ là tia phân giác của góc $BAD$.
:::

### Dạng 3. Trường hợp bằng nhau thứ hai và thứ ba của tam giác

Với trường hợp cạnh – góc – cạnh, bạn nhớ kiểm tra góc phải nằm xen giữa đúng hai cạnh đang xét.

:::example
Cho tam giác $ABC$ có $M$ là trung điểm của $BC$. Trên tia đối của tia $MA$ lấy điểm $D$ sao cho $MD=MA$.

a) Chứng minh $\triangle MAB=\triangle MDC$.

b) Chứng minh $AB\parallel CD$.

**Kiến thức:** c.g.c; hai góc đối đỉnh; hai góc so le trong bằng nhau thì hai đường thẳng song song.

**Các bước gợi ý**
1. a) Tìm hai cặp cạnh bằng nhau và góc xen giữa chúng.
2. b) Từ a), chọn cặp góc so le trong đối với $AB$, $CD$ cắt bởi $AD$.

**Lời giải**

a) Xét tam giác $MAB$ và tam giác $MDC$ có:

- $MA=MD$ (cách vẽ);
- $\widehat{AMB}=\widehat{DMC}$ (hai góc đối đỉnh);
- $MB=MC$ (vì $M$ là trung điểm của $BC$).

Do đó $\triangle MAB=\triangle MDC$ (c.g.c).

b) Từ a) suy ra $\widehat{MAB}=\widehat{MDC}$ (hai góc tương ứng). Hai góc này ở vị trí so le trong của hai đường thẳng $AB$, $CD$ cắt bởi $AD$. Do đó $AB\parallel CD$.

Vậy $\triangle MAB=\triangle MDC$ và $AB\parallel CD$.

**Đáp số.** a) c.g.c. b) $AB\parallel CD$.
:::

### Dạng 4. Các trường hợp bằng nhau của tam giác vuông

Tam giác vuông có thêm những trường hợp bằng nhau riêng, nên nhiều bài chứng minh trở nên ngắn gọn hơn.

:::example
Cho điểm $M$ nằm trong góc $xOy$. Kẻ $MA\perp Ox$ tại $A$ và $MB\perp Oy$ tại $B$ sao cho $MA=MB$. Chứng minh $OA=OB$.

**Kiến thức:** cạnh huyền – cạnh góc vuông.

**Các bước gợi ý**
1. Xét hai tam giác vuông $OAM$ và $OBM$.
2. Cạnh huyền chung là cạnh nào?

**Lời giải**

Xét tam giác $OAM$ vuông tại $A$ và tam giác $OBM$ vuông tại $B$ có:

- $OM$ là cạnh huyền chung;
- $MA=MB$ (gt).

Do đó $\triangle OAM=\triangle OBM$ (cạnh huyền – cạnh góc vuông). Suy ra $OA=OB$ (hai cạnh tương ứng).

Vậy $OA=OB$.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Quên trừ cả hai góc.**

**Dễ nhầm.** "$\widehat C=180^\circ-65^\circ+48^\circ=163^\circ$".

**Vì sao?** Phải trừ tổng của hai góc đã biết.

**Sửa lại.** $\widehat C=180^\circ-(65^\circ+48^\circ)=67^\circ$.
:::

:::warning
**Viết sai thứ tự đỉnh.**

**Dễ nhầm.** Có $AB=MN$, $BC=NP$ nhưng lại viết $\triangle ABC=\triangle NMP$.

**Vì sao?** Viết như vậy là nói $A$ ứng với $N$, trong khi $A$ ứng với $M$.

**Sửa lại.** $\triangle ABC=\triangle MNP$.
:::

:::warning
**Góc không xen giữa.**

**Dễ nhầm.** "$AB=DE$, $AC=DF$ và $\widehat B=\widehat E$ nên hai tam giác bằng nhau (c.g.c)".

**Vì sao?** Góc $B$ không nằm giữa $AB$ và $AC$. Chẳng hạn, vẽ góc $\widehat{xBy}=30^\circ$, lấy $A$ trên $Bx$ với $BA=5$ cm; đường tròn tâm $A$ bán kính $3$ cm cắt tia $By$ tại hai điểm $C$ khác nhau, cho hai tam giác không bằng nhau nhưng cùng có $AB=5$ cm, $AC=3$ cm, $\widehat B=30^\circ$.

**Sửa lại.** Phải có góc xen giữa hai cạnh.
:::

:::warning
**Quên nêu tam giác vuông.**

**Dễ nhầm.** "$\triangle OAM$, $\triangle OBM$ có $OM$ chung và $MA=MB$ nên bằng nhau."

**Vì sao?** Hai cạnh bằng nhau chưa đủ, ta cần góc vuông để dùng được trường hợp cạnh huyền – cạnh góc vuông.

**Sửa lại.** Viết "tam giác $OAM$ vuông tại $A$ và tam giác $OBM$ vuông tại $B$", rồi mới nêu hai cạnh.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Khi viết hai tam giác bằng nhau, hãy đọc lần lượt tên các đỉnh tương ứng. Kiểm tra xem hai cạnh bạn định suy ra có thật sự nằm cùng vị trí không.

### Nhận biết

:::exercise Nhận biết
Cho tam giác $ABC$ vuông tại $A$ và tam giác $MNP$ vuông tại $M$ có $AB=MN=6$ cm, $AC=MP=8$ cm.

a) Chứng minh $\triangle ABC=\triangle MNP$.

b) Biết $BC=10$ cm, tính $NP$.

::hint
**Kiến thức:** hai cạnh góc vuông bằng nhau thì hai tam giác vuông bằng nhau; hai cạnh huyền tương ứng bằng nhau.

**Các bước gợi ý**
1. Xác định hai cạnh góc vuông của mỗi tam giác.
2. Cạnh $NP$ tương ứng với cạnh nào của tam giác $ABC$?

::solution
a) Xét tam giác $ABC$ và tam giác $MNP$ có:

- $AB=MN$ ($=6$ cm) (gt);
- $\widehat{BAC}=\widehat{NMP}$ ($=90^\circ$) (gt);
- $AC=MP$ ($=8$ cm) (gt).

Do đó $\triangle ABC=\triangle MNP$ (hai cạnh góc vuông).

b) Suy ra $NP=BC=10$ cm (hai cạnh huyền tương ứng).

Vậy $\triangle ABC=\triangle MNP$ và $NP=10$ cm.
:::

:::exercise Nhận biết
a) Tam giác $ABC$ cân tại $A$ có $\widehat A=70^\circ$. Tính $\widehat B$.

b) Tam giác $DEF$ cân tại $D$ có $\widehat E=50^\circ$. Tính $\widehat D$.

::hint
**Kiến thức:** hai góc ở đáy của tam giác cân bằng nhau; tổng ba góc bằng $180^\circ$.

**Các bước gợi ý**
1. a) Hai góc ở đáy là $\widehat B$ và $\widehat C$; tính tổng của chúng.
2. b) Góc ở đáy $\widehat E$ bằng góc nào?

::solution
a) Vì tam giác $ABC$ cân tại $A$ nên $\widehat B=\widehat C$. Ta có $\widehat B+\widehat C=180^\circ-70^\circ=110^\circ$, nên $\widehat B=110^\circ:2=55^\circ$.

b) Vì tam giác $DEF$ cân tại $D$ nên $\widehat F=\widehat E=50^\circ$. Suy ra $\widehat D=180^\circ-50^\circ-50^\circ=80^\circ$.

Vậy $\widehat B=55^\circ$ và $\widehat D=80^\circ$.
:::

### Thông hiểu

:::exercise Thông hiểu
Cho $\triangle ABC=\triangle DEF$ có $AB=4$ cm, $\widehat A=50^\circ$ và $\widehat B=70^\circ$. Tính $DE$ và $\widehat F$.

::hint
**Kiến thức:** các đỉnh $A$, $B$, $C$ ứng với $D$, $E$, $F$; tổng ba góc của tam giác bằng $180^\circ$.

**Các bước gợi ý**
1. Cạnh $DE$ tương ứng với cạnh $AB$.
2. Góc $F$ tương ứng với góc $C$; tính $\widehat C$ trong tam giác $ABC$.

::solution
Vì $\triangle ABC=\triangle DEF$ nên các đỉnh $A$, $B$, $C$ lần lượt ứng với $D$, $E$, $F$.

Ta có $DE=AB=4$ cm (hai cạnh tương ứng).

Xét tam giác $ABC$, ta có $\widehat C=180^\circ-\widehat A-\widehat B=180^\circ-50^\circ-70^\circ=60^\circ$ (tổng ba góc của tam giác).

Vì $\widehat F=\widehat C$ (hai góc tương ứng) nên $\widehat F=60^\circ$.

Vậy $DE=4$ cm và $\widehat F=60^\circ$.
:::

:::exercise Thông hiểu
Cho hai tam giác $ABC$ và $MNP$ có $AB=MN$ và $BC=NP$. Với mỗi điều kiện bổ sung sau, cho biết có kết luận được $\triangle ABC=\triangle MNP$ hay không; nếu được thì theo trường hợp nào.

a) $\widehat B=\widehat N$.

b) $\widehat A=\widehat M$.

c) $AC=MP$.

::hint
**Kiến thức:** c.c.c, c.g.c; góc xen giữa hai cạnh $AB$, $BC$ là góc $B$.

**Các bước gợi ý**
1. Xác định góc nằm giữa $AB$ và $BC$.
2. Với mỗi điều kiện, đếm xem đã đủ ba yếu tố của trường hợp nào chưa.

::solution
a) Góc $B$ nằm giữa hai cạnh $AB$, $BC$ và góc $N$ nằm giữa hai cạnh $MN$, $NP$. Với $AB=MN$, $\widehat B=\widehat N$, $BC=NP$, ta có $\triangle ABC=\triangle MNP$ (c.g.c).

b) Góc $A$ nằm giữa $AB$ và $AC$, không nằm giữa $AB$ và $BC$. Do đó chưa đủ điều kiện để kết luận.

c) Với $AB=MN$, $BC=NP$, $AC=MP$, ta có $\triangle ABC=\triangle MNP$ (c.c.c).

Vậy a) được (c.g.c); b) chưa đủ; c) được (c.c.c).

**Đáp số.** a) c.g.c. b) Chưa đủ. c) c.c.c.
:::

:::exercise Thông hiểu
Tính góc còn lại của tam giác $ABC$:

a) $\widehat A=50^\circ$, $\widehat B=60^\circ$. Tính $\widehat C$.

b) $\widehat A=100^\circ$, $\widehat B=35^\circ$. Tính $\widehat C$.

c) $\widehat A=\widehat B=65^\circ$. Tính $\widehat C$.

::hint
**Kiến thức:** tổng ba góc của tam giác bằng $180^\circ$.

**Các bước gợi ý**
1. Cộng hai góc đã cho.
2. Lấy $180^\circ$ trừ tổng đó.

::solution
Xét tam giác $ABC$. Theo định lí tổng ba góc của một tam giác, ta có $\widehat A+\widehat B+\widehat C=180^\circ$. Suy ra
$$\widehat C=180^\circ-(\widehat A+\widehat B).$$

a) Thay $\widehat A=50^\circ$, $\widehat B=60^\circ$, ta được $\widehat C=180^\circ-(50^\circ+60^\circ)=180^\circ-110^\circ=70^\circ$.

b) Thay $\widehat A=100^\circ$, $\widehat B=35^\circ$, ta được $\widehat C=180^\circ-(100^\circ+35^\circ)=180^\circ-135^\circ=45^\circ$.

c) Thay $\widehat A=\widehat B=65^\circ$, ta được $\widehat C=180^\circ-(65^\circ+65^\circ)=180^\circ-130^\circ=50^\circ$.

Vậy $\widehat C=70^\circ$ ở câu a), $\widehat C=45^\circ$ ở câu b), $\widehat C=50^\circ$ ở câu c).
:::

### Vận dụng

:::exercise Vận dụng
Cho hai tam giác $ABC$ và $DEF$ có $\widehat B=\widehat E=60^\circ$, $BC=EF=5$ cm, $\widehat C=\widehat F=80^\circ$.

a) Chứng minh $\triangle ABC=\triangle DEF$.

b) Tính $\widehat D$.

::hint
**Kiến thức:** g.c.g; tổng ba góc của tam giác bằng $180^\circ$.

**Các bước gợi ý**
1. Cạnh $BC$ có nằm giữa hai góc $B$, $C$ không?
2. Góc $D$ tương ứng với góc $A$; tính $\widehat A$.

::solution
a) Xét tam giác $ABC$ và tam giác $DEF$ có:

- $\widehat B=\widehat E$ ($=60^\circ$) (gt);
- $BC=EF$ ($=5$ cm) (gt);
- $\widehat C=\widehat F$ ($=80^\circ$) (gt).

Do đó $\triangle ABC=\triangle DEF$ (g.c.g).

b) Xét tam giác $ABC$, ta có $\widehat A=180^\circ-60^\circ-80^\circ=40^\circ$ (tổng ba góc). Vì $\widehat D=\widehat A$ (hai góc tương ứng) nên $\widehat D=40^\circ$.

Vậy $\widehat D=40^\circ$.
:::

:::exercise Vận dụng
Bạn Hà dùng compa vẽ góc $x'O'y'$ bằng góc $xOy$ như sau:

- Vẽ cung tròn tâm $O$ bán kính $r$, cắt $Ox$ tại $A$ và cắt $Oy$ tại $B$.
- Vẽ tia $O'x'$, rồi vẽ cung tròn tâm $O'$ bán kính $r$, cắt $O'x'$ tại $A'$.
- Vẽ cung tròn tâm $A'$ bán kính $AB$, cắt cung tròn tâm $O'$ tại $B'$; kẻ tia $O'B'$ và gọi là $O'y'$.

Chứng minh $\widehat{A'O'B'}=\widehat{AOB}$.

::hint
**Kiến thức:** c.c.c; các đoạn là bán kính của cùng một cung tròn thì bằng nhau.

**Các bước gợi ý**
1. Xét hai tam giác $OAB$ và $O'A'B'$.
2. Tìm ba cặp cạnh bằng nhau, mỗi cặp là bán kính của một cung tròn.

::solution
Xét tam giác $OAB$ và tam giác $O'A'B'$ có:

- $OA=O'A'$ ($=r$);
- $OB=O'B'$ ($=r$);
- $AB=A'B'$ (cùng là bán kính của cung tròn tâm $A'$).

Do đó $\triangle OAB=\triangle O'A'B'$ (c.c.c). Suy ra $\widehat{AOB}=\widehat{A'O'B'}$ (hai góc tương ứng).

Vậy $\widehat{A'O'B'}=\widehat{AOB}$.
:::

:::exercise Vận dụng
Một cột cờ $OC$ dựng thẳng đứng trên mặt đất phẳng. Hai sợi dây $CA$ và $CB$ buộc từ đỉnh cột $C$ xuống hai điểm $A$, $B$ trên mặt đất sao cho $OA=OB=4$ m. Chứng minh hai sợi dây dài bằng nhau. Biết $CA=9{,}8$ m, tính $CB$.

::hint
**Kiến thức:** c.g.c; cột thẳng đứng nên $OC\perp$ mặt đất.

**Các bước gợi ý**
1. Xét hai tam giác $COA$ và $COB$.
2. Góc xen giữa $OC$ và $OA$, xen giữa $OC$ và $OB$ là góc nào?

::solution
Xét tam giác $COA$ và tam giác $COB$ có:

- $OA=OB$ ($=4$ m) (gt);
- $\widehat{COA}=\widehat{COB}$ ($=90^\circ$) (vì cột thẳng đứng);
- $OC$ là cạnh chung.

Do đó $\triangle COA=\triangle COB$ (c.g.c). Suy ra $CA=CB$, mà $CA=9{,}8$ m nên $CB=9{,}8$ m.

Vậy hai dây dài bằng nhau và $CB=9{,}8$ m.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Tam giác $ABC$ có góc ngoài tại đỉnh $B$ bằng $130^\circ$ và $\widehat A=45^\circ$. Tính $\widehat C$.

::hint
**Kiến thức:** góc ngoài tại $B$ bằng tổng hai góc trong không kề với nó, là $\widehat A$ và $\widehat C$.

**Các bước gợi ý**
1. Viết góc ngoài bằng $\widehat A+\widehat C$.
2. Giải tìm $\widehat C$.

::solution
Theo tính chất góc ngoài của tam giác, góc ngoài tại đỉnh $B$ bằng tổng hai góc trong không kề với nó, tức là bằng $\widehat A+\widehat C$.

Thay số, ta có $45^\circ+\widehat C=130^\circ$, suy ra $\widehat C=130^\circ-45^\circ=85^\circ$.

Vậy $\widehat C=85^\circ$.
:::

:::exercise Vận dụng cao
Tam giác $ABC$ có $AB=AC$. Điểm $D$ là trung điểm $BC$. Chứng minh $AD$ vừa là đường phân giác góc $A$, vừa vuông góc với $BC$.
::hint
Xét ba cặp cạnh của hai tam giác chứa $AD$.
::solution
Vì $AB=AC$, $BD=CD$, $AD$ chung nên $\triangle ABD=\triangle ACD$ theo c.c.c. Suy ra $\angle BAD=\angle CAD$ và $\angle ADB=\angle ADC$. Hai góc sau kề bù nên đều $90^\circ$. Kiểm tra tổng góc là $180^\circ$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Tổng các góc trong một tam giác](lesson:triangle-angle-sum)
- [Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác](lesson:congruent-triangles-sss)
- [Trường hợp bằng nhau thứ hai và thứ ba của tam giác](lesson:congruence-sas-asa)
- [Các trường hợp bằng nhau của tam giác vuông](lesson:right-triangle-congruence)
- [Tam giác cân. Đường trung trực của đoạn thẳng](lesson:isosceles-perpendicular-bisector)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g7-congruent-triangles) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
