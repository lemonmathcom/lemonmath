---
title: "Hình trụ, hình nón và hình cầu"
slug: hinh-tru-hinh-non-va-hinh-cau-lop-9
grade: 9
chapter: g9-solids
description: "Toán lớp 9 • Hình trụ, hình nón và hình cầu. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Ba quả bóng bàn đường kính $4$ cm xếp chồng vừa khít trong một hộp hình trụ. Giữa các quả bóng và thành hộp vẫn còn bao nhiêu phần trăm thể tích trống?

Câu hỏi nhỏ ấy nối hai hình quen thuộc là hình trụ và hình cầu. Cẩm nang này giúp bạn tính diện tích và thể tích của hình trụ, hình nón và hình cầu.

## Kiến thức cần nhớ

:::theorem Hình trụ bán kính đáy $r$, chiều cao $h$
$$S_{xq}=2\pi rh,\qquad S_{tp}=2\pi rh+2\pi r^2,\qquad V=\pi r^2h.$$
:::

:::theorem Hình nón bán kính đáy $r$, chiều cao $h$, đường sinh $l$
$$S_{xq}=\pi rl,\qquad S_{tp}=\pi rl+\pi r^2,\qquad V=\frac13\pi r^2h.$$
:::

:::theorem Hình cầu bán kính $R$
$$S=4\pi R^2,\qquad V=\frac43\pi R^3.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Hình trụ và hình nón

Bạn dùng dạng này khi gặp hình trụ hay hình nón, và việc nhận đúng bán kính đáy, chiều cao là bước đầu tiên.

:::example
Giả sử sảnh một nhà văn hoá có $8$ cột hình trụ, mỗi cột đường kính $0{,}4$ m, cao $3{,}5$ m. Người ta sơn mặt xung quanh các cột; mỗi lít sơn phủ được $10$ m². Cần mua ít nhất bao nhiêu lít sơn (sơn bán theo từng lít)?

**Kiến thức:** $S_{xq}=2\pi rh$ với $r=0{,}2$ m.

**Các bước gợi ý**
1. Tính diện tích xung quanh một cột, nhân $8$.
2. Chia cho $10$ rồi làm tròn lên.

**Lời giải**

Diện tích xung quanh một cột là $2\pi\cdot0{,}2\cdot3{,}5=1{,}4\pi$ (m²). Tổng diện tích cần sơn là $8\cdot1{,}4\pi=11{,}2\pi\approx35{,}19$ (m²). Ta có $35{,}19:10\approx3{,}52$.

Vậy cần mua ít nhất $4$ lít sơn.
:::

### Dạng 2. Hình cầu

Mọi công thức của hình cầu chỉ cần bán kính, nên bạn hãy tìm bán kính trước tiên.

:::example
Một mặt cầu có diện tích $64\pi$ cm². Tính bán kính và thể tích của hình cầu.

**Kiến thức:** $4\pi R^2=S$.

**Các bước gợi ý**
1. Giải $4\pi R^2=64\pi$ với $R>0$.
2. Tính $V$.

**Lời giải**

Gọi $R$ (cm) là bán kính hình cầu ($R>0$).

Diện tích mặt cầu là $4\pi R^2$. Theo đề bài, ta có
$$4\pi R^2=64\pi.$$

Suy ra $R^2=16$. Vì $R>0$ nên $R=4$.

Thể tích hình cầu là
$$V=\frac43\pi R^3=\frac43\pi\cdot4^3=\frac{256\pi}{3}\approx268{,}08\ \text{(cm}^3\text{)}.$$

Vậy bán kính hình cầu là $4$ cm và thể tích là $\dfrac{256\pi}{3}$ cm³.

**Đáp số.** $R=4$ cm; $V=\dfrac{256\pi}{3}$ cm³.
:::

### Dạng 3. Tính diện tích và thể tích hình trụ

Khi tính diện tích và thể tích hình trụ, bạn để ý đề hỏi diện tích xung quanh hay toàn phần.

:::example
Một hình trụ có bán kính đáy $5$ cm và chiều cao $12$ cm. Tính diện tích xung quanh, diện tích toàn phần và thể tích (làm tròn kết quả đến hàng phần trăm).

**Lời giải**

Ta có

$$S_{xq}=2\pi\cdot5\cdot12=120\pi\approx376{,}99\ \text{(cm}^2),$$

$$S_{tp}=120\pi+2\pi\cdot5^2=170\pi\approx534{,}07\ \text{(cm}^2),\qquad V=\pi\cdot5^2\cdot12=300\pi\approx942{,}48\ \text{(cm}^3).$$

Vậy $S_{xq}\approx376{,}99$ cm², $S_{tp}\approx534{,}07$ cm² và $V\approx942{,}48$ cm³.
:::

### Dạng 4. Mặt cắt của quả cầu

Mặt cắt của quả cầu luôn là hình tròn, và định lí Pythagore giúp tìm bán kính của nó.

:::example
Một quả cầu có bán kính $13$ cm. Cắt quả cầu bằng một mặt phẳng cách tâm $5$ cm. Tính bán kính và diện tích của mặt cắt.

**Lời giải**

Gọi $H$ là tâm của mặt cắt và $M$ là một điểm trên đường tròn biên của mặt cắt. Xét tam giác $OHM$ vuông tại $H$, theo định lí Pythagore ta có

$$r=HM=\sqrt{13^2-5^2}=12\ \text{(cm)}.$$

Do đó diện tích mặt cắt là $\pi\cdot12^2=144\pi\approx452{,}39$ (cm²).

Vậy mặt cắt là hình tròn bán kính $12$ cm, diện tích khoảng $452{,}39$ cm².
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Dùng chiều cao thay cho đường sinh.** Sai: $S_{xq}=\pi rh$. Chỗ này nhiều bạn hay nhầm, vì mặt xung quanh của hình nón "nghiêng" theo đường sinh. Đúng: $S_{xq}=\pi rl$ với $l=\sqrt{r^2+h^2}$.
:::

:::warning
**Dùng đường kính thay cho bán kính.** Hãy xem đề cho đường kính hay bán kính trước khi thay số: quả bóng đường kính $22$ cm có $R=11$ cm.
:::

:::warning
**Quên $\dfrac13$.** Sai: $V_{\text{nón}}=\pi r^2h$. Đúng: $V_{\text{nón}}=\dfrac13\pi r^2h$, vì hình nón chỉ chiếm một phần ba hình trụ cùng đáy, cùng chiều cao.
:::

:::warning
**Nhầm hai công thức.** Diện tích có $R^2$ (đơn vị cm²), thể tích có $R^3$ (đơn vị cm³). Nhìn đơn vị là biết ngay công thức nào hợp lí: thể tích mà đơn vị là cm² thì chắc chắn sai. Sai: $V=4\pi R^2$.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Nếu mọi kích thước cùng tăng gấp đôi, diện tích và thể tích sẽ thay đổi theo hai hệ số khác nhau. Hãy thử dự đoán trước khi dùng công thức.

### Nhận biết

:::exercise Nhận biết
Tính diện tích mặt cầu và thể tích của hình cầu có bán kính $5$ cm (làm tròn kết quả đến hàng phần trăm).

::hint
**Kiến thức:** $S=4\pi R^2$, $V=\dfrac43\pi R^3$.

**Gợi ý.** Thay $R=5$.

::solution
Với hình cầu bán kính $R=5$ cm, diện tích mặt cầu là
$$S=4\pi R^2=4\pi\cdot5^2=100\pi\approx314{,}16\ \text{(cm}^2\text{)}.$$

Thể tích hình cầu là
$$V=\frac43\pi R^3=\frac43\pi\cdot5^3=\frac{500\pi}{3}\approx523{,}60\ \text{(cm}^3\text{)}.$$

Vậy $S=100\pi\approx314{,}16$ cm² và $V=\dfrac{500\pi}{3}\approx523{,}60$ cm³.
:::

:::exercise Nhận biết
Một hình trụ có bán kính đáy $3$ cm và chiều cao $10$ cm. Tính diện tích xung quanh và thể tích (làm tròn kết quả đến hàng phần trăm).

::hint
**Kiến thức:** $S_{xq}=2\pi rh$, $V=\pi r^2h$.

**Gợi ý.** Thay $r=3$, $h=10$.

::solution
Hình trụ có bán kính đáy $r=3$ cm và chiều cao $h=10$ cm.

Diện tích xung quanh của hình trụ là
$$S_{xq}=2\pi rh=2\pi\cdot3\cdot10=60\pi\approx188{,}50\ \text{(cm}^2\text{)}.$$

Thể tích của hình trụ là
$$V=\pi r^2h=\pi\cdot3^2\cdot10=90\pi\approx282{,}74\ \text{(cm}^3\text{)}.$$

Vậy $S_{xq}=60\pi\approx188{,}50$ cm² và $V=90\pi\approx282{,}74$ cm³.
:::

### Thông hiểu

:::exercise Thông hiểu
Một hình cầu có đường kính $12$ cm. Tính diện tích mặt cầu và thể tích hình cầu (để kết quả dưới dạng chứa $\pi$).

::hint
**Kiến thức:** $R=\dfrac{d}{2}$.

**Gợi ý.** Tính $R=6$ cm rồi thay vào hai công thức.

::solution
Hình cầu có đường kính $12$ cm nên bán kính $R=\dfrac{12}{2}=6$ (cm).

Diện tích mặt cầu là
$$S=4\pi R^2=4\pi\cdot6^2=144\pi\ \text{(cm}^2\text{)}.$$

Thể tích hình cầu là
$$V=\frac43\pi R^3=\frac43\pi\cdot6^3=\frac43\pi\cdot216=288\pi\ \text{(cm}^3\text{)}.$$

Vậy $S=144\pi$ cm² và $V=288\pi$ cm³.
:::

:::exercise Thông hiểu
Một hình nón có bán kính đáy $5$ cm và đường sinh $13$ cm. Tính chiều cao, diện tích xung quanh và thể tích của hình nón.

::hint
**Kiến thức:** $h=\sqrt{l^2-r^2}$; $S_{xq}=\pi rl$; $V=\dfrac13\pi r^2h$.

**Các bước gợi ý**
1. Tính $h$ bằng định lí Pythagore.
2. Thay vào hai công thức.

::solution
Hình nón có bán kính đáy $r=5$ cm và đường sinh $l=13$ cm.

Chiều cao $h$, bán kính đáy $r$ và đường sinh $l$ là ba cạnh của một tam giác vuông có cạnh huyền $l$. Theo định lí Pythagore, ta có
$$h=\sqrt{l^2-r^2}=\sqrt{13^2-5^2}=\sqrt{144}=12\ \text{(cm)}.$$

Diện tích xung quanh của hình nón là
$$S_{xq}=\pi rl=\pi\cdot5\cdot13=65\pi\approx204{,}2\ \text{(cm}^2\text{)}.$$

Thể tích của hình nón là
$$V=\frac13\pi r^2h=\frac13\pi\cdot5^2\cdot12=100\pi\approx314{,}2\ \text{(cm}^3\text{)}.$$

Vậy $h=12$ cm, $S_{xq}=65\pi$ cm² và $V=100\pi$ cm³.
:::

:::exercise Thông hiểu
Một hình trụ có chiều cao $8$ cm và thể tích $72\pi$ cm³. Tính bán kính đáy.

::hint
**Kiến thức:** $V=\pi r^2h$.

**Gợi ý.** Giải $\pi r^2\cdot8=72\pi$ với $r>0$.

::solution
Gọi $r$ (cm) là bán kính đáy của hình trụ ($r>0$).

Thể tích hình trụ là $V=\pi r^2h=\pi r^2\cdot8$. Theo đề bài, ta có
$$8\pi r^2=72\pi.$$

Suy ra $r^2=9$. Vì $r>0$ nên $r=3$.

Vậy bán kính đáy của hình trụ là $3$ cm.
:::

### Vận dụng

:::exercise Vận dụng
Giả sử ở công trường có một đống cát hình nón với đường kính đáy $4$ m và chiều cao $1{,}5$ m. Mỗi chuyến xe chở được $5$ m³ cát. Cần ít nhất bao nhiêu chuyến để chở hết đống cát?

::hint
**Kiến thức:** $V=\dfrac13\pi r^2h$ với $r=2$ m.

**Gợi ý.** Tính thể tích, chia cho $5$, làm tròn lên.

::solution
Đống cát có dạng hình nón với bán kính đáy $r=\dfrac42=2$ (m) và chiều cao $h=1{,}5$ m.

Thể tích đống cát là
$$V=\frac13\pi r^2h=\frac13\pi\cdot2^2\cdot1{,}5=2\pi\approx6{,}28\ \text{(m}^3\text{)}.$$

Mỗi chuyến chở được $5$ m³. Vì $6{,}28>5$ nên một chuyến không chở hết; vì $6{,}28<2\cdot5=10$ nên hai chuyến chở hết.

Vậy cần ít nhất $2$ chuyến xe.
:::

:::exercise Vận dụng
Một quả bóng bay hình cầu được thổi từ bán kính $10$ cm lên bán kính $20$ cm. Diện tích mặt bóng và thể tích khí bên trong tăng lên bao nhiêu lần?

::hint
**Kiến thức:** $S$ tỉ lệ với $R^2$, $V$ tỉ lệ với $R^3$.

**Gợi ý.** Lập tỉ số $\dfrac{S_2}{S_1}$ và $\dfrac{V_2}{V_1}$.

::solution
Gọi $S_1$, $V_1$ là diện tích mặt bóng và thể tích khí khi bán kính là $10$ cm; $S_2$, $V_2$ là các đại lượng đó khi bán kính là $20$ cm.

Ta có
$$\frac{S_2}{S_1}=\frac{4\pi\cdot20^2}{4\pi\cdot10^2}=\frac{400}{100}=4.$$

$$\frac{V_2}{V_1}=\frac{\frac43\pi\cdot20^3}{\frac43\pi\cdot10^3}=\frac{8000}{1000}=8.$$

Vậy khi bán kính tăng gấp đôi, diện tích mặt bóng tăng $4$ lần và thể tích khí bên trong tăng $8$ lần.
:::

:::exercise Vận dụng
Giả sử một hộp hình trụ đựng vừa khít $3$ quả bóng bàn xếp chồng lên nhau, mỗi quả có đường kính $4$ cm (mỗi quả chạm thành hộp, quả dưới cùng chạm đáy và quả trên cùng chạm nắp).

a) Tính bán kính đáy và chiều cao của hộp.

b) Tính thể tích của hộp và tổng thể tích ba quả bóng (để kết quả dưới dạng chứa $\pi$).

c) Phần không gian trống trong hộp chiếm bao nhiêu phần trăm thể tích hộp (làm tròn kết quả đến hàng phần mười)?

::hint
**Kiến thức:** $V_{\text{trụ}}=\pi r^2h$; $V_{\text{cầu}}=\dfrac43\pi R^3$.

**Các bước gợi ý**
1. a) Bán kính đáy bằng bán kính quả bóng, chiều cao bằng $3$ đường kính.
2. c) Lấy phần trống chia cho thể tích hộp.

::solution

Muốn tính phần trống, ta lấy thể tích hộp trừ đi thể tích ba quả bóng, rồi so phần còn lại với cả hộp.

a) Các quả bóng tiếp xúc với thành hộp nên bán kính đáy hộp bằng bán kính quả bóng: $r=\dfrac42=2$ (cm).

Ba quả bóng xếp chồng và tiếp xúc với đáy, nắp hộp nên chiều cao hộp bằng ba lần đường kính quả bóng: $h=3\cdot4=12$ (cm).

Vậy hộp có bán kính đáy $2$ cm và chiều cao $12$ cm.

b) Thể tích của hộp là
$$V_{\text{hộp}}=\pi r^2h=\pi\cdot2^2\cdot12=48\pi\ \text{(cm}^3\text{)}.$$

Mỗi quả bóng có bán kính $2$ cm, nên tổng thể tích ba quả bóng là
$$V_{\text{bóng}}=3\cdot\frac43\pi\cdot2^3=32\pi\ \text{(cm}^3\text{)}.$$

Vậy thể tích hộp là $48\pi$ cm³ và tổng thể tích ba quả bóng là $32\pi$ cm³.

c) Thể tích phần trống trong hộp là $48\pi-32\pi=16\pi$ (cm³). Phần trống chiếm
$$\frac{16\pi}{48\pi}=\frac13\approx33{,}3\%$$
thể tích hộp.

Vậy phần trống chiếm khoảng $33{,}3\%$ thể tích hộp.

**Đáp số.** a) $2$ cm, $12$ cm; b) $48\pi$ cm³, $32\pi$ cm³; c) $\approx33{,}3\%$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Cho hình chữ nhật $ABCD$ có $AB=6$ cm, $BC=4$ cm.

a) Quay hình chữ nhật một vòng quanh cạnh $AB$ cố định. Tính thể tích hình trụ tạo thành.

b) Quay tam giác $ABC$ (vuông tại $B$) một vòng quanh cạnh $AB$ cố định. Tính thể tích hình nón tạo thành.

c) Tính diện tích xung quanh của hình nón ở câu b) (làm tròn kết quả đến hàng phần trăm).

::hint
**Kiến thức:** khi quay quanh $AB$, bán kính đáy là $BC$, chiều cao là $AB$.

**Các bước gợi ý**
1. a), b) Dùng $r=4$, $h=6$.
2. c) Đường sinh là $AC$.

::solution
a) Khi quay hình chữ nhật $ABCD$ một vòng quanh cạnh $AB$ cố định, ta được hình trụ có chiều cao $h=AB=6$ cm và bán kính đáy $r=BC=4$ cm.

Thể tích hình trụ là
$$V=\pi r^2h=\pi\cdot4^2\cdot6=96\pi\approx301{,}59\ \text{(cm}^3\text{)}.$$

Vậy thể tích hình trụ là $96\pi$ cm³.

b) Khi quay tam giác $ABC$ vuông tại $B$ một vòng quanh cạnh $AB$ cố định, ta được hình nón có đỉnh $A$, chiều cao $h=AB=6$ cm và bán kính đáy $r=BC=4$ cm.

Thể tích hình nón là
$$V=\frac13\pi r^2h=\frac13\pi\cdot4^2\cdot6=32\pi\approx100{,}53\ \text{(cm}^3\text{)}.$$

Vậy thể tích hình nón là $32\pi$ cm³.

c) Đường sinh của hình nón là $l=AC$. Xét tam giác $ABC$ vuông tại $B$, theo định lí Pythagore, ta có
$$AC=\sqrt{AB^2+BC^2}=\sqrt{6^2+4^2}=\sqrt{52}=2\sqrt{13}\ \text{(cm)}.$$

Diện tích xung quanh của hình nón là
$$S_{xq}=\pi rl=\pi\cdot4\cdot2\sqrt{13}=8\sqrt{13}\,\pi\approx90{,}62\ \text{(cm}^2\text{)}.$$

Vậy diện tích xung quanh của hình nón khoảng $90{,}62$ cm².

**Đáp số.** a) $96\pi$ cm³; b) $32\pi$ cm³; c) $\approx90{,}62$ cm².
:::

:::exercise Vận dụng cao
Bình trụ đứng bán kính 4, cao 8, nước sâu 4. Giữ quả cầu đặc bán kính 3 chạm đáy. Tính độ sâu nước.
::hint
Thử giả thiết cầu chìm hết.
::solution
Thể tích cầu $36\pi$, diện tích đáy bình $16\pi$. Độ sâu mới $h=4+36/16=25/4$. Vì $6<h<8$, cầu chìm hết và nước không tràn.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Hình trụ và hình nón](lesson:cylinders-and-cones)
- [Hình cầu](lesson:spheres)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g9-solids) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
