---
title: "Quan hệ giữa các yếu tố trong tam giác và các đường đồng quy"
slug: quan-he-giua-cac-yeu-to-trong-tam-giac-va-cac-duong-dong-quy-lop-7
grade: 7
chapter: g7-triangle-relations
description: "Toán lớp 7 • Quan hệ giữa các yếu tố trong tam giác và các đường đồng quy. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Minh muốn uốn hết $24$ cm dây thép thành một tam giác sao cho độ dài mỗi cạnh là một số nguyên tính theo xăng-ti-mét. Cạnh dài nhất có thể dài đến đâu?

Bài toán sợi dây dẫn thẳng tới bất đẳng thức tam giác, một trong những quan hệ đẹp nhất của hình học. Cẩm nang này đi qua quan hệ giữa góc và cạnh, giữa ba cạnh và những đường đồng quy trong tam giác.

## Kiến thức cần nhớ

:::theorem Quan hệ giữa góc và cạnh đối diện
Trong một tam giác:
- góc đối diện với cạnh lớn hơn thì lớn hơn: nếu $AC>AB$ thì $\widehat{B}>\widehat{C}$;
- cạnh đối diện với góc lớn hơn thì lớn hơn: nếu $\widehat{B}>\widehat{C}$ thì $AC>AB$.

Nói gọn: góc lớn đối diện cạnh lớn, góc bé đối diện cạnh bé.
:::

:::theorem Đường vuông góc là đường ngắn nhất
Trong các đường xiên và đường vuông góc kẻ từ một điểm ở ngoài một đường thẳng đến đường thẳng đó, đường vuông góc là đường ngắn nhất.
:::

:::theorem Bất đẳng thức tam giác
Trong một tam giác, độ dài một cạnh nhỏ hơn tổng độ dài hai cạnh còn lại:
$$BC<AB+AC,\qquad AB<AC+BC,\qquad AC<AB+BC.$$
Từ đó, độ dài một cạnh lớn hơn hiệu độ dài hai cạnh còn lại:
$$|AB-AC|<BC<AB+AC.$$
:::

:::theorem Tính chất ba đường trung tuyến
Cho tam giác $ABC$ có trọng tâm $G$ và trung tuyến $AM$. Khi đó
$$AG=\frac23AM,\qquad GM=\frac13AM,\qquad AG=2GM.$$
Tính chất tương tự đúng với hai trung tuyến còn lại.
:::

:::theorem Tính chất ba đường phân giác
Ba đường phân giác của một tam giác cùng đi qua một điểm $I$. Điểm $I$ nằm trong tam giác và cách đều ba cạnh của tam giác.
:::

:::theorem Tính chất của đường trung trực
- Mọi điểm nằm trên đường trung trực của một đoạn thẳng thì cách đều hai mút của đoạn thẳng đó.
- Ngược lại, điểm cách đều hai mút của một đoạn thẳng thì nằm trên đường trung trực của đoạn thẳng đó.
:::

:::theorem Sự đồng quy của ba đường trung trực
Ba đường trung trực của ba cạnh của một tam giác cùng đi qua một điểm. Điểm này cách đều ba đỉnh của tam giác.
:::

:::theorem Sự đồng quy của ba đường cao
Ba đường cao của một tam giác cùng đi qua một điểm. Điểm đó gọi là **trực tâm** của tam giác.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Quan hệ giữa góc và cạnh đối diện trong một tam giác. Quan hệ giữa đường vuông góc và đường xiên

Bạn dùng dạng này khi cần so sánh các cạnh hay các góc, vì góc lớn hơn luôn đối diện cạnh lớn hơn.

:::example
Giả sử ba bạn Lan, Mai, Hà đứng ở ba điểm $L$, $M$, $H$ trên sân, tạo thành tam giác $LMH$. Người đo thấy $\widehat{L}=50^\circ$, $\widehat{M}=75^\circ$, $\widehat{H}=55^\circ$. Hai bạn nào đứng xa nhau nhất? Hai bạn nào đứng gần nhau nhất?

**Kiến thức:** khoảng cách giữa hai bạn là độ dài cạnh nối hai đỉnh; cạnh đối diện với góc lớn nhất là cạnh lớn nhất.

**Các bước gợi ý**
1. Tìm góc lớn nhất và góc nhỏ nhất trong ba góc.
2. Cạnh đối diện với $\widehat{M}$ là $LH$, với $\widehat{L}$ là $MH$.
3. Cạnh nào nối hai bạn nào?

**Lời giải**

Xét tam giác $LMH$ có $50^\circ+75^\circ+55^\circ=180^\circ$. Ta thấy $\widehat{L}=50^\circ<\widehat{H}=55^\circ<\widehat{M}=75^\circ$.

Theo định lí về góc và cạnh đối diện, cạnh đối diện với $\widehat{M}$ là $LH$ lớn nhất, cạnh đối diện với $\widehat{L}$ là $MH$ nhỏ nhất.

Vậy Lan và Hà đứng xa nhau nhất, còn Mai và Hà đứng gần nhau nhất.

**Đáp số.** Xa nhất: Lan và Hà; gần nhất: Mai và Hà.
:::

### Dạng 2. Quan hệ giữa ba cạnh của một tam giác

Bất đẳng thức tam giác cho biết ba độ dài có ghép được thành tam giác hay không.

:::example
Bạn Minh có một sợi dây thép dài $24$ cm và muốn uốn thành một tam giác có độ dài ba cạnh đều là số nguyên cm. Cạnh dài nhất của tam giác đó có thể dài nhiều nhất bao nhiêu xăng-ti-mét?

**Kiến thức:** cạnh lớn nhất nhỏ hơn tổng hai cạnh còn lại.

**Các bước gợi ý**
1. Gọi cạnh lớn nhất là $c$; hai cạnh còn lại có tổng $24-c$.
2. Viết bất đẳng thức tam giác cho $c$ và tìm $c$ lớn nhất, rồi thử lại.

**Lời giải**

Hãy tìm giới hạn của cạnh dài nhất trước. Sau đó, thử chọn hai cạnh còn lại để chắc chắn giới hạn nguyên vừa tìm có thể đạt được.

Gọi cạnh lớn nhất là $c$ (cm). Hai cạnh còn lại có tổng là $24-c$. Theo bất đẳng thức tam giác, ta có $c<24-c$, suy ra $c<12$. Vì $c$ nguyên nên $c\le 11$.

Với $c=11$, ta chọn ba cạnh $11$; $11$; $2$: số lớn nhất $11$ và $11+2=13>11$ nên thoả mãn.

Vậy cạnh dài nhất dài nhiều nhất là $11$ cm. (Nhận xét: cạnh lớn nhất luôn nhỏ hơn nửa chu vi.)
:::

### Dạng 3. Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác

Ba đường trung tuyến hay ba đường phân giác luôn gặp nhau tại một điểm, và điểm ấy có những tính chất rất riêng.

:::example
Cho tam giác $ABC$ có $\widehat B=64^\circ$ và $\widehat C=56^\circ$. Các đường phân giác của góc $B$ và góc $C$ cắt nhau tại $I$.

a) Tính $\widehat A$.

b) Tính $\widehat{IBC}$ và $\widehat{ICB}$.

c) Tính $\widehat{BIC}$.

**Kiến thức:** tổng ba góc của tam giác bằng $180^\circ$; phân giác chia đôi góc.

**Các bước gợi ý**
1. Tìm $\widehat A$ từ tổng ba góc.
2. Chia đôi $\widehat B$ và $\widehat C$.
3. Dùng tổng ba góc của tam giác $IBC$.

**Lời giải**

a) Trong tam giác $ABC$, tổng ba góc bằng $180^\circ$ nên
$$\widehat A=180^\circ-\widehat B-\widehat C=180^\circ-64^\circ-56^\circ=60^\circ.$$

b) Vì $BI$ là tia phân giác của góc $B$ nên
$$\widehat{IBC}=\frac{\widehat B}{2}=64^\circ:2=32^\circ.$$

Vì $CI$ là tia phân giác của góc $C$ nên
$$\widehat{ICB}=\frac{\widehat C}{2}=56^\circ:2=28^\circ.$$

c) Xét tam giác $BIC$, tổng ba góc bằng $180^\circ$ nên
$$\widehat{BIC}=180^\circ-\widehat{IBC}-\widehat{ICB}=180^\circ-32^\circ-28^\circ=120^\circ.$$

Vậy $\widehat A=60^\circ$; $\widehat{IBC}=32^\circ$, $\widehat{ICB}=28^\circ$; $\widehat{BIC}=120^\circ$.
:::

### Dạng 4. Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác

Đường trung trực và đường cao cũng đồng quy, nên hình vẽ cẩn thận sẽ giúp bạn thấy điểm chung ấy.

:::example
Cho tam giác $ABC$ cân tại $A$, $M$ là trung điểm của $BC$. Chứng minh rằng trực tâm $H$ của tam giác $ABC$ nằm trên đường thẳng $AM$.

**Kiến thức:** trong tam giác cân tại $A$, $AM$ là đường trung trực của $BC$ và là đường cao kẻ từ $A$.

**Các bước gợi ý**
1. Chứng minh $AM$ là đường cao kẻ từ $A$.
2. Dùng việc ba đường cao đồng quy tại $H$.

**Lời giải**

Vì $AB=AC$ và $MB=MC$ nên $A$ và $M$ cùng thuộc đường trung trực của $BC$, do đó $AM\perp BC$. Vậy $AM$ là đường cao kẻ từ $A$.

Trực tâm $H$ là điểm chung của ba đường cao nên $H$ thuộc đường cao kẻ từ $A$, tức $H\in AM$.

Vậy trực tâm $H$ nằm trên $AM$.

**Đáp số.** $H\in AM$.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Ghép nhầm cạnh với góc.**

**Dễ nhầm.** Góc $\widehat{A}$ lớn nhất nên cạnh $AB$ lớn nhất.

**Vì sao?** $AB$ không đối diện với đỉnh $A$, nó chỉ đi qua $A$.

**Sửa lại.** Cạnh đối diện với $\widehat{A}$ là $BC$, nên $BC$ lớn nhất.
:::

:::warning
**Chỉ kiểm tra hai cạnh nhỏ, bỏ qua cạnh lớn nhất.**

**Dễ nhầm.** Với $3$; $4$; $8$, tính $3+8>4$ và $4+8>3$ rồi kết luận có tam giác.

**Vì sao?** Hai bất đẳng thức này luôn đúng khi có một số lớn, phải so sánh cạnh lớn nhất.

**Sửa lại.** $3+4=7<8$ nên không có tam giác.
:::

:::warning
**Nhầm tỉ lệ $\dfrac13$ và $\dfrac23$.**

**Dễ nhầm.** $G$ là trọng tâm, $AM=18$ cm nên $AG=\dfrac13\cdot18=6$ cm.

**Vì sao?** $AG$ là đoạn dài hơn, tính từ đỉnh đến $G$.

**Sửa lại.** $AG=\dfrac23\cdot18=12$ cm và $GM=6$ cm.
:::

:::warning
**Nhầm đường trung trực với đường cao.**

**Dễ nhầm.** "đường cao kẻ từ $A$ luôn đi qua trung điểm của $BC$".

**Vì sao?** Đường cao chỉ cần vuông góc với $BC$, nó đi qua trung điểm của $BC$ khi tam giác cân tại $A$.

**Sửa lại.** Đường trung trực đi qua trung điểm và vuông góc, đường cao đi qua đỉnh và vuông góc.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Vẽ một tam giác tù rồi dựng các đường cao. Hãy kéo dài cạnh khi cần và quan sát xem trực tâm nằm ở đâu.

### Nhận biết

:::exercise Nhận biết
Trong các bộ ba độ dài (cm) sau, bộ nào là ba cạnh của một tam giác?

a) $6$; $8$; $10$.

b) $4$; $9$; $13$.

c) $5$; $6$; $12$.

::hint
**Kiến thức:** ba độ dài $a\le b\le c$ là ba cạnh của một tam giác khi $c<a+b$.

**Các bước gợi ý**
1. Tìm số lớn nhất trong ba số.
2. So sánh với tổng hai số còn lại.

::solution
a) Ta có $6+8=14>10$, nên có tam giác.

b) Vì $4+9=13$, hai cạnh ngắn ghép thẳng hàng mới vừa bằng cạnh dài nhất. Tổng độ dài hai cạnh ngắn phải lớn hơn độ dài cạnh còn lại mới tạo được tam giác. Vì vậy, ba đoạn này không tạo thành tam giác.

c) Ta có $5+6=11<12$, nên không có tam giác.

Vậy chỉ bộ ba ở a) là ba cạnh của một tam giác.

**Đáp số.** a) Có; b) Không; c) Không.
:::

:::exercise Nhận biết
Cho đoạn thẳng $AB$.

a) Điểm $M$ thuộc đường trung trực của $AB$ và $MA=7$ cm. Tính $MB$.

b) Điểm $N$ có $NA=NB=9$ cm. Điểm $N$ nằm trên đường nào?

::hint
**Kiến thức:** điểm thuộc đường trung trực của đoạn thẳng thì cách đều hai mút, và ngược lại.

**Các bước gợi ý**
1. a) Dùng tính chất thuận.
2. b) Dùng tính chất đảo.

::solution
a) Vì $M$ thuộc đường trung trực của $AB$ nên $MB=MA=7$ cm.

b) Vì $NA=NB$ nên $N$ thuộc đường trung trực của $AB$.

Vậy a) $MB=7$ cm; b) $N$ nằm trên đường trung trực của $AB$.
:::

### Thông hiểu

:::exercise Thông hiểu
Cho tam giác $ABC$ có trọng tâm $G$, trung tuyến $AM=15$ cm.

a) Viết tỉ số $\dfrac{AG}{AM}$.

b) Tính $AG$ và $GM$.

::hint
**Kiến thức:** $AG=\dfrac23AM$ và $GM=\dfrac13AM$.

**Các bước gợi ý**
1. Viết tỉ số theo tính chất ba đường trung tuyến.
2. Nhân $15$ với $\dfrac23$, rồi với $\dfrac13$.

::solution
Trọng tâm $G$ của tam giác $ABC$ là giao điểm của ba đường trung tuyến, và $G$ nằm trên trung tuyến $AM$ sao cho $AG=\dfrac23AM$.

a) Theo tính chất của trọng tâm, ta có
$$\frac{AG}{AM}=\frac23.$$

b) Thay $AM=15$ cm vào $AG=\dfrac23AM$, ta được
$$AG=\frac23\cdot15=10\ (\text{cm}).$$

Vì $G$ nằm giữa $A$ và $M$ nên
$$GM=AM-AG=15-10=5\ (\text{cm}),$$
cũng bằng $\dfrac13\cdot15=5$ (cm).

Vậy $\dfrac{AG}{AM}=\dfrac23$, $AG=10$ cm và $GM=5$ cm.
:::

:::exercise Thông hiểu
Tam giác $ABC$ vuông tại $C$. Trực tâm của tam giác $ABC$ là điểm nào? Giải thích.

::hint
**Kiến thức:** đường cao kẻ từ một đỉnh vuông góc với cạnh đối diện.

**Các bước gợi ý**
1. Tìm đường cao kẻ từ $A$ và từ $B$.
2. Tìm giao điểm của chúng.

::solution
Vì $CA\perp CB$ nên $CA$ là đường cao kẻ từ $A$ (vuông góc với $BC$) và $CB$ là đường cao kẻ từ $B$ (vuông góc với $AC$). Hai đường này cắt nhau tại $C$.

Vậy trực tâm của tam giác là điểm $C$.

**Đáp số.** Điểm $C$.
:::

:::exercise Thông hiểu
Cho tam giác $ABC$ có $\widehat{B}>90^\circ$. Chứng minh $AC$ là cạnh lớn nhất của tam giác.

::hint
**Kiến thức:** tổng ba góc bằng $180^\circ$; cạnh đối diện với góc lớn hơn thì lớn hơn.

**Các bước gợi ý**
1. Từ $\widehat{B}>90^\circ$, suy ra $\widehat{A}+\widehat{C}<90^\circ$.
2. Từ đó so sánh $\widehat{A}$, $\widehat{C}$ với $\widehat{B}$.
3. Cạnh đối diện với $\widehat{B}$ là $AC$.

::solution
Xét tam giác $ABC$ có $\widehat{A}+\widehat{B}+\widehat{C}=180^\circ$ và $\widehat{B}>90^\circ$, nên $\widehat{A}+\widehat{C}<90^\circ$. Suy ra $\widehat{A}<90^\circ<\widehat{B}$ và $\widehat{C}<90^\circ<\widehat{B}$.

Vậy $\widehat{B}$ là góc lớn nhất. Theo định lí về góc và cạnh đối diện, cạnh đối diện với $\widehat{B}$ là $AC$ lớn hơn cạnh đối diện với $\widehat{A}$ là $BC$ và lớn hơn cạnh đối diện với $\widehat{C}$ là $AB$.

Do đó $AC$ là cạnh lớn nhất.

**Đáp số.** $AC>BC$ và $AC>AB$.
:::

### Vận dụng

:::exercise Vận dụng
Chọn đường trung tuyến hay đường phân giác để giải quyết mỗi việc sau. Vì sao?

a) Đặt một cái giếng trong khu đất hình tam giác sao cho giếng cách đều ba cạnh của khu đất.

b) Tìm điểm để đặt một ngón tay đỡ tấm bìa tam giác cho nằm thăng bằng.

::hint
**Kiến thức:** ba phân giác cắt nhau tại điểm cách đều ba cạnh; ba trung tuyến cắt nhau tại trọng tâm.

**Các bước gợi ý**
1. Việc nào cần "cách đều ba cạnh"?
2. Việc nào cần trọng tâm?

::solution
Ta nhớ lại: ba đường phân giác của tam giác cắt nhau tại một điểm cách đều ba cạnh; ba đường trung tuyến cắt nhau tại trọng tâm, là điểm cân bằng của tam giác.

a) Giếng cần cách đều ba cạnh của khu đất hình tam giác. Giao điểm $I$ của ba đường phân giác có tính chất này.

Vậy ta chọn ba đường phân giác; giếng đặt tại giao điểm $I$ của chúng.

b) Để tấm bìa tam giác nằm thăng bằng trên một ngón tay, ta cần đỡ đúng tại trọng tâm. Trọng tâm là giao điểm của ba đường trung tuyến.

Vậy ta chọn ba đường trung tuyến; ngón tay đặt tại giao điểm của chúng.

**Đáp số.** a) đường phân giác; b) đường trung tuyến.
:::

:::exercise Vận dụng
Một mảnh đĩa gốm cổ bị vỡ, trên mép còn lại ba điểm $A$, $B$, $C$ nằm trên đường tròn của chiếc đĩa gốc. Nêu cách tìm tâm của chiếc đĩa và giải thích vì sao cách đó đúng.

::hint
**Kiến thức:** tâm đường tròn cách đều mọi điểm trên đường tròn; ba đường trung trực của tam giác $ABC$ đồng quy.

**Các bước gợi ý**
1. Vẽ đường trung trực của $AB$ và của $BC$.
2. Giải thích vì sao giao điểm cách đều $A$, $B$, $C$.

::solution
Vẽ đường trung trực của $AB$ và đường trung trực của $BC$. Hai đường này cắt nhau tại $O$.

Vì $O$ thuộc đường trung trực của $AB$ nên $OA=OB$, và vì $O$ thuộc đường trung trực của $BC$ nên $OB=OC$. Do đó $OA=OB=OC$, nên $O$ là tâm của đường tròn đi qua $A$, $B$, $C$, tức là tâm chiếc đĩa.

Vậy tâm chiếc đĩa là giao điểm của hai đường trung trực của $AB$ và $BC$.

**Đáp số.** Giao điểm của hai đường trung trực.
:::

:::exercise Vận dụng
Cho điểm $M$ nằm trong tam giác $ABC$. Chứng minh rằng $MB+MC<AB+AC$.

::hint
**Kiến thức:** bất đẳng thức tam giác áp dụng hai lần.

**Các bước gợi ý**
1. Kéo dài $BM$ cắt $AC$ tại $D$.
2. Dùng tam giác $MDC$ rồi tam giác $ABD$.

::solution
GT: Điểm $M$ nằm trong tam giác $ABC$.

KL: $MB+MC<AB+AC$.

Chứng minh. Kéo dài $BM$ cắt $AC$ tại $D$. Vì $M$ nằm trong tam giác nên $D$ nằm giữa $A$ và $C$, và $M$ nằm giữa $B$ và $D$, do đó $BD=BM+MD$.

Xét tam giác $MDC$, theo bất đẳng thức tam giác, ta có $MC<MD+DC$. Cộng $MB$ vào hai vế:
$$MB+MC<MB+MD+DC=BD+DC.\qquad(1)$$

Xét tam giác $ABD$, theo bất đẳng thức tam giác, ta có $BD<BA+AD$. Cộng $DC$ vào hai vế:
$$BD+DC<BA+AD+DC=BA+AC.\qquad(2)$$

Từ $(1)$ và $(2)$ suy ra $MB+MC<AB+AC$.

Vậy $MB+MC<AB+AC$ (điều phải chứng minh).
:::

### Vận dụng cao

:::exercise Vận dụng cao
Nhà ở điểm $A$ cách một con kênh thẳng $d$ như sau: $AH\perp d$ tại $H$ và $AH=15$ m.

a) Người ta muốn nối một ống nước từ $A$ ra kênh sao cho ống ngắn nhất. Ống đó dài bao nhiêu mét và nối vào kênh ở điểm nào?

b) Một người nói có thể nối $A$ với một điểm $B$ nào đó trên kênh bằng một ống thẳng dài $14$ m. Điều đó có thể xảy ra không? Vì sao?

::hint
**Kiến thức:** đường vuông góc là đường ngắn nhất trong các đường nối $A$ với các điểm của $d$.

**Các bước gợi ý**
1. Ở a), ống ngắn nhất chính là đường vuông góc.
2. Ở b), nếu $B\ne H$ thì $AB$ là đường xiên; so sánh $AB$ với $AH$.

::solution
a) Trong các đoạn nối $A$ với các điểm của kênh, đường vuông góc là đoạn ngắn nhất. Vậy ống ngắn nhất là $AH$, dài $15$ m, nối vào kênh tại $H$.

b) Nếu $B\ne H$ thì $AB$ là đường xiên, nên $AB>AH=15$ m. Nếu $B=H$ thì ống dài $15$ m. Cả hai trường hợp đều lớn hơn hoặc bằng $15$ m, không có ống nào dài $14$ m.

Vậy điều đó không thể xảy ra.

**Đáp số.** a) $15$ m, nối tại $H$. b) Không thể.
:::

:::exercise Vận dụng cao
Tam giác ABC có trọng tâm G, trung tuyến AM và BN. Biết $GM=3$ cm, $GN=4$ cm và $AM\perp BN$. Tính chu vi tam giác ABG.
::hint
Dùng tính chất trọng tâm rồi nhận xét góc AGB.
::solution
Ta có $AG=2GM=6$, $BG=2GN=8$. Tam giác AGB vuông nên $AB=\sqrt{36+64}=10$. Chu vi bằng 24 cm. Kiểm tra: $6^2+8^2=10^2$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Quan hệ giữa góc và cạnh đối diện trong một tam giác. Quan hệ giữa đường vuông góc và đường xiên](lesson:angles-and-opposite-sides)
- [Quan hệ giữa ba cạnh của một tam giác](lesson:triangle-inequality)
- [Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác](lesson:medians-angle-bisectors)
- [Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác](lesson:perpendicular-bisectors-altitudes)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g7-triangle-relations) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
