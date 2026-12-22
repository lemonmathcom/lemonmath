---
title: "Tỉ số lượng giác và hệ thức lượng trong tam giác vuông"
slug: ti-so-luong-giac-va-he-thuc-luong-trong-tam-giac-vuong-lop-9
grade: 9
chapter: g9-right-triangle-trig
description: "Toán lớp 9 • Tỉ số lượng giác và hệ thức lượng trong tam giác vuông. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Hai bạn đứng cùng phía với một tòa nhà, thẳng hàng với chân tòa nhà và cách nhau $20$ m. Bỏ qua chiều cao của mắt, chỉ với hai góc nâng $45^\circ$ và $30^\circ$, họ có thể tìm chiều cao tòa nhà bằng cách nào?

Chỉ với hai góc nâng và một khoảng cách, tỉ số lượng giác sẽ cho bạn chiều cao tòa nhà. Cẩm nang này đi qua tỉ số lượng giác của góc nhọn và các hệ thức giữa cạnh, góc trong tam giác vuông.

## Kiến thức cần nhớ

:::definition Tỉ số lượng giác của góc nhọn
Cho tam giác vuông có góc nhọn $\alpha$. Khi đó:
$$\sin\alpha=\frac{\text{cạnh đối}}{\text{cạnh huyền}},\quad \cos\alpha=\frac{\text{cạnh kề}}{\text{cạnh huyền}},\quad \tan\alpha=\frac{\text{cạnh đối}}{\text{cạnh kề}},\quad \cot\alpha=\frac{\text{cạnh kề}}{\text{cạnh đối}}.$$
:::

:::theorem Hai góc phụ nhau
Nếu $\alpha+\beta=90^\circ$ thì
$$\sin\alpha=\cos\beta,\quad \cos\alpha=\sin\beta,\quad \tan\alpha=\cot\beta,\quad \cot\alpha=\tan\beta.$$
:::

:::theorem Hệ thức giữa cạnh và góc trong tam giác vuông
Trong tam giác $ABC$ vuông tại $A$:
- Mỗi cạnh góc vuông bằng cạnh huyền nhân với sin góc đối hoặc nhân với côsin góc kề:
$$b=a\sin B=a\cos C,\qquad c=a\sin C=a\cos B.$$
- Mỗi cạnh góc vuông bằng cạnh góc vuông kia nhân với tang góc đối hoặc nhân với côtang góc kề:
$$b=c\tan B=c\cot C,\qquad c=b\tan C=b\cot B.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Tỉ số lượng giác của góc nhọn

Bạn dùng dạng này khi cần nhớ và dùng tỉ số lượng giác, kể cả quan hệ giữa hai góc phụ nhau.

:::example
Không dùng máy tính, tính $M=\dfrac{\sin32^\circ}{\cos58^\circ}+\tan17^\circ\cdot\tan73^\circ$.

**Kiến thức:** góc phụ nhau và $\tan\alpha\cdot\cot\alpha=1$.

**Các bước gợi ý**
1. Viết $\cos58^\circ=\sin32^\circ$.
2. Viết $\tan73^\circ=\cot17^\circ$.

**Lời giải**

Vì $58^\circ+32^\circ=90^\circ$ nên $\cos58^\circ=\sin32^\circ$.

Vì $73^\circ+17^\circ=90^\circ$ nên $\tan73^\circ=\cot17^\circ$. Mặt khác $\tan17^\circ\cdot\cot17^\circ=1$.

Do đó
$$M=\frac{\sin32^\circ}{\sin32^\circ}+\tan17^\circ\cdot\cot17^\circ=1+1=2.$$

Vậy $M=2$.
:::

### Dạng 2. Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng

Các hệ thức trong tam giác vuông giúp giải tam giác khi biết một cạnh và một góc nhọn.

:::example
Giải tam giác $ABC$ vuông tại $A$, biết $AC=4$ cm, $\widehat{B}=50^\circ$ (cạnh làm tròn đến hàng phần trăm).

**Kiến thức:** $c=b\cot B$; $b=a\sin B$.

**Các bước gợi ý**
1. $\widehat C=90^\circ-50^\circ$.
2. $AB=AC\cot B=\dfrac{AC}{\tan B}$; $BC=\dfrac{AC}{\sin B}$.

**Lời giải**

Xét tam giác $ABC$ vuông tại $A$. Ta cần tìm $\widehat C$, $AB$ và $BC$.

Vì $\widehat B+\widehat C=90^\circ$ nên $\widehat C=90^\circ-50^\circ=40^\circ$.

Đối với góc $B$, cạnh $AC$ là cạnh đối, cạnh $AB$ là cạnh kề. Ta có $AC=AB\cdot\tan B$, suy ra
$$AB=\frac{AC}{\tan B}=\frac{4}{\tan50^\circ}\approx3{,}36\ \text{(cm)}.$$

Ta có $AC=BC\cdot\sin B$, suy ra
$$BC=\frac{AC}{\sin B}=\frac{4}{\sin50^\circ}\approx5{,}22\ \text{(cm)}.$$

Vậy $\widehat C=40^\circ$, $AB\approx3{,}36$ cm, $BC\approx5{,}22$ cm.

**Đáp số.** $\widehat{C}=40^\circ$, $AB\approx3{,}36$ cm, $BC\approx5{,}22$ cm.
:::

### Dạng 3. Tính bốn tỉ số

Khi biết hai cạnh của tam giác vuông, bạn tính được cả bốn tỉ số lượng giác của một góc nhọn.

:::example
Cho tam giác $ABC$ vuông tại $A$ có $AB=8$ cm, $AC=6$ cm. Tính các tỉ số lượng giác của góc $B$.

**Lời giải**

Xét tam giác $ABC$ vuông tại $A$, ta có $BC^2=AB^2+AC^2$ (định lí Pythagore). Với góc $B$, cạnh đối là $AC$, cạnh kề là $AB$. Do đó

$$BC=\sqrt{8^2+6^2}=\sqrt{100}=10;\qquad \sin B=\frac{6}{10}=\frac35,\quad \cos B=\frac{8}{10}=\frac45,\quad \tan B=\frac68=\frac34,\quad \cot B=\frac86=\frac43.$$

Vậy $\sin B=\dfrac35$, $\cos B=\dfrac45$, $\tan B=\dfrac34$, $\cot B=\dfrac43$.
:::

### Dạng 4. Biết cạnh huyền và một góc nhọn

Biết cạnh huyền và một góc nhọn, bạn dùng sin và côsin để tìm hai cạnh góc vuông.

:::example
Cho tam giác $ABC$ vuông tại $A$ có $BC=12$ cm, $\widehat{B}=40^\circ$. Tính $AC$ và $AB$ (làm tròn đến hàng phần trăm).

**Lời giải**

Áp dụng hệ thức giữa cạnh và góc cho tam giác $ABC$ vuông tại $A$ ($AC$ đối diện góc $B$, $AB$ kề góc $B$), ta được

$$AC=BC\sin B=12\sin40^\circ\approx7{,}71;\qquad AB=BC\cos B=12\cos40^\circ\approx9{,}19.$$

Vậy $AC\approx7{,}71$ cm và $AB\approx9{,}19$ cm.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Nhầm cạnh đối và cạnh kề.** Nhiều bạn viết, trong tam giác vuông tại $A$, $\sin C=\dfrac{AC}{BC}$. Chỗ này sai vì cạnh đối diện góc $C$ là $AB$. Đúng là $\sin C=\dfrac{AB}{BC}$.
:::

:::warning
**Chọn sai tỉ số.**

**Dễ nhầm.** $AC=BC\cos B$.

**Vì sao?** $AC$ đối diện góc $B$, nên đi với sin.

**Sửa lại.** $AC=BC\sin B$ (hoặc $BC\cos C$).
:::

:::warning
**Lập tỉ số với cạnh huyền ở tử.** Có bạn viết $\cos B=\dfrac{BC}{AB}$. Tỉ số này lớn hơn $1$, trong khi $\cos B<1$. Đúng là $\cos B=\dfrac{AB}{BC}$.
:::

:::warning
**Chia thay vì nhân.**

**Dễ nhầm.** $AC=\dfrac{AB}{\tan B}$.

**Vì sao?** $\tan B=\dfrac{AC}{AB}$ nên $AC=AB\tan B$.

**Sửa lại.** Chỉ chia khi cần tìm cạnh ở mẫu, ví dụ $BC=\dfrac{AC}{\sin B}$.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Đổi góc nhọn đang xét rồi gọi lại tên cạnh đối và cạnh kề. Cạnh nào vẫn giữ nguyên tên?

### Nhận biết

:::exercise Nhận biết
Cho tam giác $ABC$ vuông tại $A$ có $BC=8$ cm, $\widehat{C}=30^\circ$. Tính $AB$ và $AC$.

::hint
**Kiến thức:** $c=a\sin C$, $b=a\cos C$; $\sin30^\circ=\dfrac12$, $\cos30^\circ=\dfrac{\sqrt3}2$.

**Các bước gợi ý**
1. $AB$ đối diện góc $C$.
2. $AC$ kề góc $C$.

::solution
Xét tam giác $ABC$ vuông tại $A$. Cạnh $AB$ đối diện góc $C$, cạnh $AC$ kề góc $C$. Áp dụng hệ thức giữa cạnh và góc trong tam giác vuông, ta có
$$AB=BC\cdot\sin C=8\cdot\sin30^\circ=8\cdot\frac12=4\ \text{(cm)};$$
$$AC=BC\cdot\cos C=8\cdot\cos30^\circ=8\cdot\frac{\sqrt3}{2}=4\sqrt3\approx6{,}93\ \text{(cm)}.$$

Vậy $AB=4$ cm và $AC=4\sqrt3\approx6{,}93$ cm.
:::

:::exercise Nhận biết
Cho tam giác $ABC$ vuông tại $A$ có $AB=3$, $AC=4$. Tính các tỉ số lượng giác của góc $B$.

::hint
**Kiến thức:** định nghĩa bốn tỉ số; định lí Pythagore.

**Các bước gợi ý**
1. Tính $BC$.
2. Với góc $B$: đối là $AC$, kề là $AB$.

::solution
Xét tam giác $ABC$ vuông tại $A$. Theo định lí Pythagore, ta có
$$BC^2=AB^2+AC^2=3^2+4^2=25,$$
suy ra $BC=5$.

Đối với góc $B$: cạnh đối là $AC=4$, cạnh kề là $AB=3$, cạnh huyền là $BC=5$. Do đó
$$\sin B=\frac{AC}{BC}=\frac45;\quad \cos B=\frac{AB}{BC}=\frac35;\quad \tan B=\frac{AC}{AB}=\frac43;\quad \cot B=\frac{AB}{AC}=\frac34.$$

Vậy $\sin B=\dfrac45$, $\cos B=\dfrac35$, $\tan B=\dfrac43$, $\cot B=\dfrac34$.
:::

### Thông hiểu

:::exercise Thông hiểu
Cho tam giác $ABC$ vuông tại $A$ có $BC=17$, $AB=8$. Tính các tỉ số lượng giác của góc $C$.

::hint
**Kiến thức:** $AC^2=BC^2-AB^2$; với góc $C$, cạnh đối là $AB$.

**Các bước gợi ý**
1. Tính $AC$.
2. Lập bốn tỉ số.

::solution
Xét tam giác $ABC$ vuông tại $A$. Theo định lí Pythagore, ta có
$$AC^2=BC^2-AB^2=17^2-8^2=289-64=225,$$
suy ra $AC=15$.

Đối với góc $C$: cạnh đối là $AB=8$, cạnh kề là $AC=15$, cạnh huyền là $BC=17$. Do đó
$$\sin C=\frac{AB}{BC}=\frac8{17};\quad \cos C=\frac{AC}{BC}=\frac{15}{17};\quad \tan C=\frac{AB}{AC}=\frac8{15};\quad \cot C=\frac{AC}{AB}=\frac{15}8.$$

Vậy $\sin C=\dfrac8{17}$, $\cos C=\dfrac{15}{17}$, $\tan C=\dfrac8{15}$, $\cot C=\dfrac{15}8$.
:::

:::exercise Thông hiểu
Tính:

a) $\sin45^\circ\cdot\cos45^\circ$;
b) $\tan60^\circ-\cot30^\circ+\tan45^\circ$.

::hint
**Kiến thức:** bảng tỉ số lượng giác của các góc đặc biệt.

**Các bước gợi ý**
1. Thay giá trị.
2. Tính.

::solution
Ta dùng bảng tỉ số lượng giác của các góc đặc biệt.

a) Ta có $\sin45^\circ=\cos45^\circ=\dfrac{\sqrt2}{2}$. Do đó
$$\sin45^\circ\cdot\cos45^\circ=\frac{\sqrt2}2\cdot\frac{\sqrt2}2=\frac24=\frac12.$$

b) Ta có $\tan60^\circ=\sqrt3$, $\cot30^\circ=\sqrt3$, $\tan45^\circ=1$. Do đó
$$\tan60^\circ-\cot30^\circ+\tan45^\circ=\sqrt3-\sqrt3+1=1.$$

Vậy giá trị của hai biểu thức lần lượt là $\dfrac12$ và $1$.
:::

:::exercise Thông hiểu
Giải tam giác $ABC$ vuông tại $A$, biết $AB=9$ cm, $BC=15$ cm (góc làm tròn đến độ).

::hint
**Kiến thức:** định lí Pythagore; $\sin C=\dfrac{AB}{BC}$.

**Các bước gợi ý**
1. Tính $AC$.
2. Tính góc $C$, rồi góc $B=90^\circ-\widehat C$.

::solution
Giải tam giác vuông là tìm tất cả các cạnh và góc còn lại: ở đây là $AC$, $\widehat C$ và $\widehat B$.

Xét tam giác $ABC$ vuông tại $A$. Theo định lí Pythagore, ta có
$$AC^2=BC^2-AB^2=15^2-9^2=225-81=144,$$
suy ra $AC=12$ cm.

Ta có $\sin C=\dfrac{AB}{BC}=\dfrac{9}{15}=0{,}6$, suy ra $\widehat C\approx37^\circ$.

Vì $\widehat B+\widehat C=90^\circ$ nên $\widehat B\approx90^\circ-37^\circ=53^\circ$.

Vậy $AC=12$ cm, $\widehat C\approx37^\circ$, $\widehat B\approx53^\circ$.

**Đáp số.** $AC=12$ cm, $\widehat{C}\approx37^\circ$, $\widehat{B}\approx53^\circ$.
:::

### Vận dụng

:::exercise Vận dụng
Một chiếc thang dài $6$ m dựa vào tường, tạo với mặt đất góc $70^\circ$. Chân thang cách tường bao xa, đỉnh thang cao bao nhiêu (làm tròn đến hàng phần trăm)?

::hint
**Kiến thức:** thang là cạnh huyền; khoảng cách đến tường kề góc $70^\circ$.

**Các bước gợi ý**
1. Khoảng cách $=6\cos70^\circ$.
2. Độ cao $=6\sin70^\circ$.

::solution
Gọi $A$ là đỉnh thang (chạm tường), $B$ là chân thang và $C$ là chân tường. Khi đó tam giác $ABC$ vuông tại $C$, có cạnh huyền $AB=6$ m và $\widehat{ABC}=70^\circ$.

Khoảng cách từ chân thang đến tường là
$$BC=AB\cdot\cos70^\circ=6\cos70^\circ\approx2{,}05\ \text{(m)}.$$

Độ cao của đỉnh thang là
$$AC=AB\cdot\sin70^\circ=6\sin70^\circ\approx5{,}64\ \text{(m)}.$$

Vậy chân thang cách tường khoảng $2{,}05$ m và đỉnh thang cao khoảng $5{,}64$ m.
:::

:::exercise Vận dụng
Lúc tia nắng tạo với mặt đất góc $52^\circ$, một cây có bóng dài $9$ m trên mặt đất phẳng. Tính chiều cao của cây (làm tròn đến hàng phần mười).

::hint
**Kiến thức:** chiều cao đối diện góc $52^\circ$, bóng kề góc đó.

**Các bước gợi ý**
1. Vẽ tam giác vuông: cây, bóng, tia nắng.
2. Chiều cao $=9\tan52^\circ$.

::solution
Gọi $A$ là ngọn cây, $H$ là gốc cây và $B$ là đầu mút của bóng cây trên mặt đất. Khi đó tam giác $AHB$ vuông tại $H$, có $HB=9$ m và góc giữa tia nắng với mặt đất là $\widehat{ABH}=52^\circ$.

Trong tam giác $AHB$, ta có
$$AH=HB\cdot\tan B=9\tan52^\circ\approx11{,}5\ \text{(m)}.$$

Vậy cây cao khoảng $11{,}5$ m.
:::

:::exercise Vận dụng
Cho tam giác $ABC$ vuông tại $A$ có $BC=10$ cm và $\sin B=0{,}6$.

a) Tính $AC$.

b) Tính $AB$.

c) Tính $\tan B$ và $\cos C$.

d) Tìm số đo góc $B$ (làm tròn đến độ).

::hint
**Kiến thức:** $\sin B=\dfrac{AC}{BC}$; định lí Pythagore; $\cos C=\sin B$ vì hai góc phụ nhau.

**Các bước gợi ý**
1. $AC=BC\cdot\sin B$.
2. $AB=\sqrt{BC^2-AC^2}$.
3. Lập các tỉ số; bấm `SHIFT` `sin` $0{,}6$.

::solution
a) Xét tam giác $ABC$ vuông tại $A$, ta có $\sin B=\dfrac{AC}{BC}$. Suy ra
$$AC=BC\cdot\sin B=10\cdot0{,}6=6\ \text{(cm)}.$$

Vậy $AC=6$ cm.

b) Theo định lí Pythagore, ta có
$$AB^2=BC^2-AC^2=10^2-6^2=64,$$
suy ra $AB=8$ cm.

Vậy $AB=8$ cm.

c) Ta có $\tan B=\dfrac{AC}{AB}=\dfrac68=0{,}75$.

Vì $\widehat B+\widehat C=90^\circ$ (hai góc phụ nhau) nên $\cos C=\sin B=0{,}6$.

Vậy $\tan B=0{,}75$ và $\cos C=0{,}6$.

d) Từ $\sin B=0{,}6$, dùng máy tính cầm tay, ta được $\widehat B\approx36{,}87^\circ\approx37^\circ$.

Vậy $\widehat B\approx37^\circ$.

**Đáp số.** a) $6$ cm; b) $8$ cm; c) $0{,}75$ và $0{,}6$; d) $37^\circ$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Hai bạn đứng trên cùng một đường thẳng với chân một toà nhà, ở cùng một phía, cách nhau $20$ m. Bạn đứng gần nhìn đỉnh toà nhà với góc nâng $45^\circ$, bạn đứng xa với góc nâng $30^\circ$. Tính chiều cao toà nhà (bỏ qua chiều cao của mắt; viết dạng gọn rồi làm tròn đến hàng phần trăm).

::hint
**Kiến thức:** khoảng cách đến chân nhà $=h\cot\alpha$; trục căn thức ở mẫu.

**Các bước gợi ý**
1. Gọi $h$ là chiều cao. Khoảng cách của hai bạn là $h\cot45^\circ=h$ và $h\cot30^\circ=h\sqrt3$.
2. Lập phương trình $h\sqrt3-h=20$ và giải.

::solution

Vẽ hai tam giác vuông chung chiều cao. Hiệu khoảng cách từ hai bạn đến chân tòa nhà chính là đoạn đường giữa hai vị trí quan sát.

Gọi $h$ (m) là chiều cao toà nhà ($h>0$), $H$ là chân toà nhà, $A$ là đỉnh toà nhà; $M$ và $N$ lần lượt là vị trí bạn đứng gần và bạn đứng xa.

Xét tam giác $AHM$ vuông tại $H$, có $\widehat{AMH}=45^\circ$. Ta có $HM=AH\cdot\cot45^\circ=h$.

Xét tam giác $AHN$ vuông tại $H$, có $\widehat{ANH}=30^\circ$. Ta có $HN=AH\cdot\cot30^\circ=h\sqrt3$.

Hai bạn đứng cùng một phía và cách nhau $20$ m nên $HN-HM=20$, tức là
$$h\sqrt3-h=20.$$

Suy ra $h\left(\sqrt3-1\right)=20$, do đó
$$h=\frac{20}{\sqrt3-1}=\frac{20\left(\sqrt3+1\right)}{\left(\sqrt3-1\right)\left(\sqrt3+1\right)}=\frac{20\left(\sqrt3+1\right)}{2}=10\left(\sqrt3+1\right)\approx27{,}32.$$

Giá trị này thoả mãn điều kiện $h>0$.

Vậy toà nhà cao $10\left(\sqrt3+1\right)$ m, khoảng $27{,}32$ m.

**Đáp số.** $10\left(\sqrt3+1\right)\approx27{,}32$ m.
:::

:::exercise Vận dụng cao
Tam giác $ABC$ vuông tại $A$, đường cao $AH=6$, $CH-BH=5$. Tính $\tan B$.
::hint
Tìm tổng $BH+CH$ từ tích và hiệu.
::solution
$BH\cdot CH=36$ nên $(BH+CH)^2=25+144=169$. Suy ra $BC=13,BH=4,CH=9$. Vậy $\tan B=6/4=3/2$. Kiểm tra $9-4=5$ và $4\cdot9=36$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Tỉ số lượng giác của góc nhọn](lesson:acute-angle-trig-ratios)
- [Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng](lesson:right-triangle-side-angle-relations)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g9-right-triangle-trig) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
