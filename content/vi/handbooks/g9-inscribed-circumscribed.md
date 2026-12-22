---
title: "Đường tròn ngoại tiếp, nội tiếp và tứ giác nội tiếp"
slug: duong-tron-ngoai-tiep-noi-tiep-va-tu-giac-noi-tiep-lop-9
grade: 9
chapter: g9-inscribed-circumscribed
description: "Toán lớp 9 • Đường tròn ngoại tiếp, nội tiếp và tứ giác nội tiếp. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Lan có một tấm bìa hình tam giác vuông với hai cạnh góc vuông dài $9$ cm và $12$ cm. Hình tròn lớn nhất Lan có thể cắt ra có bán kính bao nhiêu?

Hình tròn ấy chính là đường tròn nội tiếp tam giác, và cẩm nang này sẽ giúp bạn tính được bán kính của nó. Từ góc nội tiếp đến tứ giác nội tiếp và đa giác đều, mỗi mục đều gắn với một hình vẽ rõ ràng.

## Kiến thức cần nhớ

:::theorem Định lí góc nội tiếp
Trong một đường tròn, số đo của góc nội tiếp bằng nửa số đo của cung bị chắn.
:::

:::definition Đường tròn ngoại tiếp tam giác
Đường tròn đi qua ba đỉnh của một tam giác gọi là **đường tròn ngoại tiếp** tam giác đó; tam giác gọi là **tam giác nội tiếp** đường tròn. Tâm của nó là giao điểm ba đường trung trực của tam giác.
:::

:::theorem Đường tròn ngoại tiếp tam giác vuông
Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm của cạnh huyền; bán kính bằng nửa cạnh huyền.
:::

:::definition Đường tròn nội tiếp tam giác
Đường tròn tiếp xúc với ba cạnh của một tam giác gọi là **đường tròn nội tiếp** tam giác; tam giác gọi là **tam giác ngoại tiếp** đường tròn. Tâm của nó là giao điểm ba đường phân giác trong của tam giác, luôn nằm bên trong tam giác.
:::

:::theorem Tam giác đều cạnh $a$
Đường cao (cũng là trung tuyến) dài $h=\dfrac{a\sqrt3}{2}$, nên
$$R=\frac23h=\frac{a\sqrt3}{3},\qquad r=\frac13h=\frac{a\sqrt3}{6},\qquad R=2r.$$
:::

:::definition Tứ giác nội tiếp
Tứ giác có bốn đỉnh nằm trên một đường tròn gọi là **tứ giác nội tiếp** đường tròn (gọi tắt là tứ giác nội tiếp).
:::

:::theorem Định lí
Trong một tứ giác nội tiếp, tổng số đo hai góc đối bằng $180^\circ$.

**Đảo lại:** nếu một tứ giác có tổng số đo hai góc đối bằng $180^\circ$ thì tứ giác đó nội tiếp được đường tròn.
:::

:::theorem Số đo mỗi góc của đa giác đều $n$ cạnh
$$\alpha=\frac{(n-2)\cdot180^\circ}{n}.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Góc nội tiếp

Bạn dùng dạng này khi cần liên hệ số đo góc nội tiếp với số đo cung bị chắn.

:::example
Ba điểm $A$, $B$, $C$ thuộc đường tròn $(O)$ với $\widehat{BAC}=40^\circ$ và $\widehat{ABC}=75^\circ$. Tính số đo các cung nhỏ $BC$, $AC$, $AB$.

**Kiến thức:** cung bị chắn bằng hai lần góc nội tiếp.

**Các bước gợi ý**
1. Tính $\widehat{ACB}$.
2. Nhân đôi mỗi góc để được cung đối diện.

**Lời giải**

Ta có $\widehat{ACB}=180^\circ-40^\circ-75^\circ=65^\circ$. Mỗi góc của tam giác là góc nội tiếp chắn cung đối diện, nên

$$\text{sđ}\,\overset{\frown}{BC}=2\cdot40^\circ=80^\circ,\quad \text{sđ}\,\overset{\frown}{AC}=2\cdot75^\circ=150^\circ,\quad \text{sđ}\,\overset{\frown}{AB}=2\cdot65^\circ=130^\circ.$$

Vậy các cung $BC$, $AC$, $AB$ có số đo lần lượt $80^\circ$, $150^\circ$, $130^\circ$ (tổng $360^\circ$).
:::

### Dạng 2. Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác

Tâm đường tròn ngoại tiếp là giao điểm ba đường trung trực, còn tâm đường tròn nội tiếp là giao điểm ba đường phân giác.

:::example
Một tam giác đều nội tiếp đường tròn bán kính $4$ cm. Tính cạnh của tam giác.

**Kiến thức:** $R=\dfrac{a\sqrt3}{3}$.

**Gợi ý.** Giải $\dfrac{a\sqrt3}{3}=4$ để tìm $a$.

**Lời giải**

Gọi $a$ (cm) là cạnh của tam giác đều ($a>0$).

Bán kính đường tròn ngoại tiếp tam giác đều cạnh $a$ là $R=\dfrac{a\sqrt3}{3}$. Theo đề bài, $R=4$ cm nên
$$\frac{a\sqrt3}{3}=4.$$

Suy ra
$$a=\frac{12}{\sqrt3}=\frac{12\sqrt3}{3}=4\sqrt3\approx6{,}93\ \text{(cm)}.$$

Vậy cạnh của tam giác đều bằng $4\sqrt3$ cm.
:::

### Dạng 3. Tứ giác nội tiếp

Để chứng minh tứ giác nội tiếp, bạn thường tìm hai góc đối có tổng bằng một góc bẹt.

:::example
Cho tam giác $ABC$ vuông tại $A$. Lấy điểm $M$ trên cạnh $AC$ ($M$ khác $A$, $C$), kẻ $MD\perp BC$ tại $D$. Chứng minh rằng tứ giác $ABDM$ nội tiếp và $\widehat{MBD}=\widehat{MAD}$.

**Kiến thức:** dấu hiệu tổng hai góc đối; các góc nội tiếp cùng chắn một cung.

**Các bước gợi ý**
1. Tính $\widehat{BAM}+\widehat{BDM}$.
2. Chỉ ra $\widehat{MBD}$ và $\widehat{MAD}$ cùng chắn cung $MD$.

**Lời giải**

Ta có $\widehat{BAM}=90^\circ$ (giả thiết) và $\widehat{BDM}=90^\circ$ (vì $MD\perp BC$), nên $\widehat{BAM}+\widehat{BDM}=180^\circ$. Do đó tứ giác $ABDM$ nội tiếp.

Trong đường tròn ngoại tiếp tứ giác $ABDM$, ta có $\widehat{MBD}=\widehat{MAD}$ (hai góc nội tiếp cùng chắn cung $MD$).

Vậy $ABDM$ nội tiếp và $\widehat{MBD}=\widehat{MAD}$.

**Đáp số.** Xem chứng minh.
:::

### Dạng 4. Đa giác đều

Đa giác đều có mọi cạnh và mọi góc bằng nhau, nên chỉ cần một góc là biết được số cạnh.

:::example
Một đa giác đều có mỗi góc bằng $140^\circ$. Đa giác đó có bao nhiêu cạnh?

**Kiến thức:** $\dfrac{(n-2)\cdot180^\circ}{n}=140^\circ$.

**Gợi ý.** Nhân hai vế với $n$ rồi giải phương trình bậc nhất.

**Lời giải**

Gọi $n$ là số cạnh của đa giác đều ($n$ là số tự nhiên, $n\ge3$).

Mỗi góc của đa giác đều $n$ cạnh bằng $\dfrac{(n-2)\cdot180^\circ}{n}$. Theo đề bài, ta có
$$\frac{(n-2)\cdot180}{n}=140.$$

Suy ra $(n-2)\cdot180=140n$, hay $180n-360=140n$, tức là $40n=360$, do đó $n=9$.

Giá trị $n=9$ thoả mãn điều kiện.

Vậy đa giác đều đó có $9$ cạnh.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Lấy góc nội tiếp bằng góc ở tâm.**

**Dễ nhầm.** "$\widehat{AOB}=110^\circ$ nên $\widehat{ACB}=110^\circ$".

**Vì sao?** Góc nội tiếp chỉ bằng **nửa** cung bị chắn.

**Sửa lại.** $\widehat{ACB}=55^\circ$.
:::

:::warning
**Nhầm hai loại tâm.** Chỗ này nhiều bạn hay nhầm. Tâm ngoại tiếp là giao các đường **trung trực** (cách đều ba đỉnh); tâm nội tiếp là giao các đường **phân giác** (cách đều ba cạnh).
:::

:::warning
**Cộng hai góc kề.** Sai: "$\widehat{A}+\widehat{B}=180^\circ$ nên $ABCD$ nội tiếp". Chỗ này nhiều bạn hay nhầm, vì lí do sai nằm ở chỗ định lí chỉ nói về hai góc **đối**. Đúng: xét $\widehat{A}+\widehat{C}$ hoặc $\widehat{B}+\widehat{D}$.
:::

:::warning
**Chỉ kiểm tra một điều kiện.** Sai: "hình thoi có các cạnh bằng nhau nên là đa giác đều". Đúng: cần cả các góc bằng nhau.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Khi tìm tâm đường tròn, hãy hỏi điểm cần tìm cách đều các đỉnh hay cách đều các cạnh. Câu trả lời quyết định bạn cần dựng đường trung trực hay đường phân giác.

### Nhận biết

:::exercise Nhận biết
Cho tam giác $ABC$ vuông tại $A$ có $AB=5$ cm, $AC=12$ cm. Xác định tâm và tính bán kính đường tròn ngoại tiếp tam giác.

::hint
**Kiến thức:** tâm là trung điểm cạnh huyền, $R$ bằng nửa cạnh huyền.

**Gợi ý.** Tính $BC$ bằng định lí Pythagore, rồi chia đôi.

::solution
Xét tam giác $ABC$ vuông tại $A$. Theo định lí Pythagore, ta có
$$BC=\sqrt{AB^2+AC^2}=\sqrt{5^2+12^2}=\sqrt{169}=13\ \text{(cm)}.$$

Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm $O$ của cạnh huyền $BC$, và bán kính bằng nửa cạnh huyền:
$$R=\frac{BC}{2}=\frac{13}{2}=6{,}5\ \text{(cm)}.$$

Vậy tâm đường tròn ngoại tiếp là trung điểm của $BC$ và bán kính bằng $6{,}5$ cm.

**Đáp số.** Trung điểm của $BC$; $R=6{,}5$ cm.
:::

:::exercise Nhận biết
Tính số đo mỗi góc của thập giác đều ($10$ cạnh) và của đa giác đều $12$ cạnh.

::hint
**Kiến thức:** $\alpha=\dfrac{(n-2)\cdot180^\circ}{n}$.

**Gợi ý.** Thay $n=10$ và $n=12$.

::solution
Tổng các góc của một đa giác $n$ cạnh là $(n-2)\cdot180^\circ$. Đa giác đều có các góc bằng nhau, nên mỗi góc bằng $\dfrac{(n-2)\cdot180^\circ}{n}$.

Với thập giác đều ($n=10$), mỗi góc bằng
$$\frac{(10-2)\cdot180^\circ}{10}=\frac{8\cdot180^\circ}{10}=144^\circ.$$

Với đa giác đều $12$ cạnh ($n=12$), mỗi góc bằng
$$\frac{(12-2)\cdot180^\circ}{12}=\frac{10\cdot180^\circ}{12}=150^\circ.$$

Vậy mỗi góc của thập giác đều bằng $144^\circ$ và mỗi góc của đa giác đều $12$ cạnh bằng $150^\circ$.
:::

### Thông hiểu

:::exercise Thông hiểu
Tứ giác $ABCD$ nội tiếp đường tròn có $\widehat{A}=80^\circ$, $\widehat{B}=95^\circ$. Tính $\widehat{C}$ và $\widehat{D}$.

::hint
**Kiến thức:** tổng hai góc đối của tứ giác nội tiếp bằng $180^\circ$.

**Gợi ý.** Lấy $180^\circ$ trừ góc đối diện.

::solution
Trong tứ giác nội tiếp, tổng hai góc đối nhau bằng $180^\circ$.

Vì $\widehat A$ và $\widehat C$ là hai góc đối nhau nên $\widehat A+\widehat C=180^\circ$. Suy ra
$$\widehat C=180^\circ-80^\circ=100^\circ.$$

Vì $\widehat B$ và $\widehat D$ là hai góc đối nhau nên $\widehat B+\widehat D=180^\circ$. Suy ra
$$\widehat D=180^\circ-95^\circ=85^\circ.$$

Vậy $\widehat C=100^\circ$ và $\widehat D=85^\circ$.

**Đáp số.** $\widehat{C}=100^\circ$; $\widehat{D}=85^\circ$.
:::

:::exercise Thông hiểu
Cho các điểm $A$, $B$, $C$, $D$ thuộc đường tròn $(O)$ với $\widehat{AOB}=130^\circ$, $C$ thuộc cung lớn $AB$ và $D$ thuộc cung nhỏ $AB$.

a) Tính số đo cung lớn $AB$.

b) Tính $\widehat{ACB}$.

c) Tính $\widehat{ADB}$.

::hint
**Kiến thức:** góc nội tiếp bằng nửa số đo cung bị chắn (cung nằm trong góc).

**Các bước gợi ý**
1. Cung nhỏ $AB$ bằng góc ở tâm; cung lớn bằng $360^\circ$ trừ cung nhỏ.
2. Xác định mỗi góc chắn cung nào rồi chia đôi.

::solution
a) Góc ở tâm $\widehat{AOB}=130^\circ$ chắn cung nhỏ $AB$, nên cung nhỏ $AB$ có số đo $130^\circ$. Do đó cung lớn $AB$ có số đo
$$360^\circ-130^\circ=230^\circ.$$

Vậy cung lớn $AB$ có số đo $230^\circ$.

b) Điểm $C$ thuộc cung lớn $AB$, nên góc nội tiếp $\widehat{ACB}$ chắn cung nhỏ $AB$. Số đo của góc nội tiếp bằng nửa số đo của cung bị chắn, do đó
$$\widehat{ACB}=\frac{130^\circ}{2}=65^\circ.$$

Vậy $\widehat{ACB}=65^\circ$.

c) Điểm $D$ thuộc cung nhỏ $AB$, nên góc nội tiếp $\widehat{ADB}$ chắn cung lớn $AB$. Do đó
$$\widehat{ADB}=\frac{230^\circ}{2}=115^\circ.$$

Vậy $\widehat{ADB}=115^\circ$.

**Đáp số.** a) $230^\circ$; b) $65^\circ$; c) $115^\circ$.
:::

:::exercise Thông hiểu
Cho đường tròn $(O; 6{,}5\text{ cm})$ có đường kính $AB$ và điểm $C$ thuộc đường tròn với $BC=5$ cm. Tính $\widehat{ACB}$ và $AC$.

::hint
**Kiến thức:** góc nội tiếp chắn nửa đường tròn là góc vuông; định lí Pythagore.

**Các bước gợi ý**
1. Chỉ ra tam giác $ABC$ vuông tại $C$.
2. Tính $AC=\sqrt{AB^2-BC^2}$ với $AB=13$ cm.

::solution
Ta có $\widehat{ACB}=90^\circ$ (góc nội tiếp chắn nửa đường tròn). Xét tam giác $ABC$ vuông tại $C$, ta có $AC=\sqrt{13^2-5^2}=\sqrt{144}=12$ (cm).

Vậy $\widehat{ACB}=90^\circ$ và $AC=12$ cm.
:::

### Vận dụng

:::exercise Vận dụng
Cho tam giác đều $ABC$ tâm $O$ (các đỉnh theo thứ tự ngược chiều kim đồng hồ). Nêu các phép quay ngược chiều kim đồng hồ tâm $O$ biến tam giác thành chính nó. Phép quay $90^\circ$ tâm $O$ có biến tam giác thành chính nó không?

::hint
**Kiến thức:** các góc quay $k\cdot\dfrac{360^\circ}{n}$.

**Các bước gợi ý**
1. Với $n=3$, tính các góc quay.
2. Kiểm tra $90^\circ$ có là bội của $120^\circ$ không.

::solution
Ta có $\dfrac{360^\circ}{3}=120^\circ$, nên các phép quay là $120^\circ$ (biến $A$ thành $B$) và $240^\circ$ (biến $A$ thành $C$). Phép quay $90^\circ$ biến $A$ thành điểm $A'$ với $\widehat{AOA'}=90^\circ$, mà $\widehat{AOB}=\widehat{AOC}=120^\circ$, nên $A'$ không phải đỉnh của tam giác.

Vậy có hai phép quay $120^\circ$, $240^\circ$; phép quay $90^\circ$ không giữ nguyên tam giác.
:::

:::exercise Vận dụng
Một tấm bìa hình tam giác vuông có hai cạnh góc vuông $9$ cm và $12$ cm. Bạn Lan muốn cắt một hình tròn lớn nhất từ tấm bìa. Tính bán kính hình tròn và tỉ lệ phần trăm diện tích tấm bìa được dùng (làm tròn kết quả đến hàng đơn vị).

::hint
**Kiến thức:** hình tròn lớn nhất là hình tròn nội tiếp; $r=\dfrac{b+c-a}{2}$.

**Các bước gợi ý**
1. Tính cạnh huyền và $r$.
2. Lấy diện tích hình tròn chia diện tích tam giác.

::solution

Khi hình tròn lớn nhất vừa khít trong tam giác, đường tròn biên tiếp xúc với cả ba cạnh. Ta cần tìm bán kính đường tròn nội tiếp.

Ta có cạnh huyền bằng $\sqrt{9^2+12^2}=15$ (cm), nên $r=\dfrac{9+12-15}{2}=3$ (cm). Diện tích tam giác là $\dfrac12\cdot9\cdot12=54$ (cm²), diện tích hình tròn là $9\pi$ cm². Do đó tỉ lệ là

$$\frac{9\pi}{54}=\frac{\pi}{6}\approx52\%.$$

Vậy hình tròn có bán kính $3$ cm và dùng khoảng $52\%$ tấm bìa.

**Đáp số.** $r=3$ cm; khoảng $52\%$.
:::

:::exercise Vận dụng
Gọi $I$ và $r$ là tâm và bán kính đường tròn nội tiếp tam giác $ABC$. Chứng minh rằng $S_{ABC}=\dfrac12r\,(AB+BC+CA)$. Áp dụng: tam giác $ABC$ có $AB=13$ cm, $BC=14$ cm, $CA=15$ cm và đường cao $AH=12$ cm; tính $r$.

::hint
**Kiến thức:** khoảng cách từ $I$ đến mỗi cạnh bằng $r$.

**Các bước gợi ý**
1. Chia tam giác $ABC$ thành ba tam giác $IAB$, $IBC$, $ICA$.
2. Tính $S_{ABC}=\dfrac12\cdot BC\cdot AH$ rồi suy ra $r$.

::solution
Ba tam giác $IAB$, $IBC$, $ICA$ có đường cao kẻ từ $I$ đều bằng $r$, do đó

$$S_{ABC}=\frac12r\cdot AB+\frac12r\cdot BC+\frac12r\cdot CA=\frac12r\,(AB+BC+CA).$$

Áp dụng: $S_{ABC}=\dfrac12\cdot14\cdot12=84$ (cm²), suy ra $r=\dfrac{2\cdot84}{13+14+15}=\dfrac{168}{42}=4$ (cm).

Vậy $r=4$ cm.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Cho đường tròn $(O; 5\text{ cm})$ có đường kính $AB$ và điểm $C$ thuộc đường tròn sao cho $AC=6$ cm. Gọi $H$ là chân đường vuông góc kẻ từ $C$ đến $AB$.

a) Chứng minh rằng tam giác $ABC$ vuông tại $C$.

b) Chứng minh rằng $\widehat{ACH}=\widehat{ABC}$.

c) Tính $CH$ và $BH$.

::hint
**Kiến thức:** góc nội tiếp chắn nửa đường tròn; hai góc cùng phụ một góc.

**Các bước gợi ý**
1. b) Chỉ ra $\widehat{ACH}$ và $\widehat{ABC}$ cùng phụ với $\widehat{CAB}$.
2. c) Tính $BC$, rồi $CH=\dfrac{AC\cdot BC}{AB}$ và $BH=\sqrt{BC^2-CH^2}$.

::solution
a) Ta có $\widehat{ACB}=90^\circ$ (góc nội tiếp chắn nửa đường tròn), nên tam giác $ABC$ vuông tại $C$.

b) Ta có $\widehat{ACH}+\widehat{CAB}=90^\circ$ (tam giác $ACH$ vuông tại $H$) và $\widehat{ABC}+\widehat{CAB}=90^\circ$ (tam giác $ABC$ vuông tại $C$). Do đó $\widehat{ACH}=\widehat{ABC}$ (cùng phụ với $\widehat{CAB}$).

c) Ta có $AB=10$ cm, $BC=\sqrt{10^2-6^2}=8$ (cm). Từ $S_{ABC}=\dfrac12\cdot AC\cdot BC=\dfrac12\cdot AB\cdot CH$, suy ra $CH=\dfrac{6\cdot8}{10}=4{,}8$ (cm). Xét tam giác $BCH$ vuông tại $H$, ta có $BH=\sqrt{8^2-4{,}8^2}=6{,}4$ (cm).

Vậy $CH=4{,}8$ cm và $BH=6{,}4$ cm.

**Đáp số.** a), b) Xem chứng minh; c) $CH=4{,}8$ cm, $BH=6{,}4$ cm.
:::

:::exercise Vận dụng cao
Tứ giác nội tiếp $ABCD$ có $AB=AD=5,BC=CD=12$. Tính bán kính đường tròn ngoại tiếp và diện tích tứ giác.
::hint
So sánh hai tam giác theo ba cạnh.
::solution
Hai tam giác $ABC,ADC$ bằng nhau nên $\angle B=\angle D$. Hai góc đối bù nhau nên đều vuông. $AC=13$ là đường kính; $R=6{,}5$, $S=5\cdot12=60$. Kiểm tra $5^2+12^2=13^2$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Góc nội tiếp](lesson:inscribed-angles)
- [Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác](lesson:circumcircle-incircle)
- [Tứ giác nội tiếp](lesson:cyclic-quadrilaterals)
- [Đa giác đều](lesson:regular-polygons)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g9-inscribed-circumscribed) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
