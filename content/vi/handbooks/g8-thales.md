---
title: "Định lí Thalès, đường trung bình và đường phân giác"
slug: dinh-li-thales-duong-trung-binh-va-duong-phan-giac-lop-8
grade: 8
chapter: g8-thales
description: "Toán lớp 8 • Định lí Thalès, đường trung bình và đường phân giác. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Hai điểm ở hai bờ đầm lầy cách nhau bao xa? Bạn chỉ có thước dây và phải đứng trên phần đất khô.

Bài toán đầm lầy được giải nhờ định lí Thalès, một công cụ đo gián tiếp rất đẹp. Cẩm nang này đi qua định lí Thalès, đường trung bình và tính chất đường phân giác của tam giác.

## Kiến thức cần nhớ

:::definition Tỉ số của hai đoạn thẳng
**Tỉ số của hai đoạn thẳng** $AB$ và $CD$ là tỉ số độ dài của chúng, khi hai độ dài được đo bằng cùng một đơn vị. Ta viết tỉ số đó là $\dfrac{AB}{CD}$.
:::

:::theorem Định lí Thalès trong tam giác
Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.

Với tam giác $ABC$, $D\in AB$, $E\in AC$ và $DE\parallel BC$, ta có
$$\frac{AD}{AB}=\frac{AE}{AC},\qquad \frac{AD}{DB}=\frac{AE}{EC},\qquad \frac{DB}{AB}=\frac{EC}{AC}.$$
:::

:::theorem Định lí Thalès đảo
Nếu một đường thẳng cắt hai cạnh của tam giác và định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ thì nó song song với cạnh còn lại.

Với tam giác $ABC$, $D\in AB$, $E\in AC$: nếu $\dfrac{AD}{AB}=\dfrac{AE}{AC}$ (hoặc $\dfrac{AD}{DB}=\dfrac{AE}{EC}$) thì $DE\parallel BC$.
:::

:::definition Đường trung bình của tam giác
**Đường trung bình** của tam giác là đoạn thẳng nối trung điểm của hai cạnh của tam giác.
:::

:::theorem Tính chất đường trung bình của tam giác
Đường trung bình của tam giác thì song song với cạnh thứ ba và bằng nửa cạnh đó.

Với tam giác $ABC$ có $D$ là trung điểm của $AB$ và $E$ là trung điểm của $AC$, ta có
$$DE\parallel BC\qquad\text{và}\qquad DE=\frac12BC.$$
:::

:::theorem Dấu hiệu về trung điểm
Đường thẳng đi qua trung điểm của một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm của cạnh thứ ba.
:::

:::theorem Tính chất đường phân giác của tam giác
Trong tam giác $ABC$, đường phân giác của góc $A$ cắt cạnh $BC$ tại $D$. Khi đó $D$ chia cạnh $BC$ thành hai đoạn thẳng tỉ lệ với hai cạnh kề của chúng:
$$\frac{DB}{DC}=\frac{AB}{AC}.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Định lí Thalès trong tam giác

Bạn dùng dạng này khi một đường thẳng song song với một cạnh cắt hai cạnh còn lại của tam giác.

:::example
Cho tam giác $ABC$ có $AB=15$ cm, $AC=20$ cm. Trên $AB$ lấy $D$ với $AD=6$ cm, trên $AC$ lấy $E$ với $AE=8$ cm. Chứng minh rằng $DE\parallel BC$.

**Kiến thức:** định lí Thalès đảo: nếu $\dfrac{AD}{AB}=\dfrac{AE}{AC}$ thì $DE\parallel BC$.

**Các bước gợi ý**
1. Tính $\dfrac{AD}{AB}$ và $\dfrac{AE}{AC}$.
2. So sánh hai tỉ số rồi kết luận.

**Lời giải**

Xét tam giác $ABC$ có $D\in AB$ và $E\in AC$ (vì $AD=6<AB=15$ và $AE=8<AC=20$).

Ta tính các tỉ số
$$\frac{AD}{AB}=\frac6{15}=\frac25,\qquad\frac{AE}{AC}=\frac8{20}=\frac25.$$

Suy ra $\dfrac{AD}{AB}=\dfrac{AE}{AC}$.

Theo định lí Thalès đảo, ta có $DE\parallel BC$.

Vậy $DE\parallel BC$.

**Đáp số.** $DE\parallel BC$.
:::

### Dạng 2. Đường trung bình của tam giác

Đường trung bình song song với cạnh thứ ba và bằng nửa cạnh ấy, hai tính chất bạn sẽ dùng rất nhiều.

:::example
Cho tam giác $ABC$ và $D$ là trung điểm của $AB$. Đường thẳng qua $D$ song song với $BC$ cắt $AC$ tại $E$. Chứng minh rằng $E$ là trung điểm của $AC$.

**Kiến thức:** định lí Thalès trong tam giác $ABC$ với $DE\parallel BC$.

**Các bước gợi ý**
1. Viết $\dfrac{AE}{AC}=\dfrac{AD}{AB}$.
2. Dùng $AD=\dfrac12AB$.

**Lời giải**

Vì $DE\parallel BC$ nên theo định lí Thalès, $\dfrac{AE}{AC}=\dfrac{AD}{AB}$. Vì $D$ là trung điểm của $AB$ nên $\dfrac{AD}{AB}=\dfrac12$. Do đó $\dfrac{AE}{AC}=\dfrac12$, tức là $AE=\dfrac12AC$.

Vậy $E$ là trung điểm của $AC$.

**Đáp số.** $E$ là trung điểm của $AC$.
:::

### Dạng 3. Tính chất đường phân giác của tam giác

Đường phân giác chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề, một tính chất rất hay dùng trong đo đạc.

:::example
Một tấm vải hình tam giác $ABC$ có $AB=90$ cm, $AC=120$ cm, $BC=105$ cm. Người thợ gấp tấm vải sao cho cạnh $AB$ chồng lên cạnh $AC$; nếp gấp $AD$ cắt $BC$ tại $D$. Tính $DB$ và $DC$.

**Kiến thức:** khi gấp để $AB$ chồng lên $AC$, nếp gấp $AD$ chính là đường phân giác của góc $A$.

**Các bước gợi ý**
1. Nhận ra $AD$ là đường phân giác.
2. Áp dụng $DB=BC\cdot\dfrac{AB}{AB+AC}$.

**Lời giải**

Nếp gấp $AD$ là đường phân giác của góc $A$ nên
$$DB=105\cdot\frac{90}{90+120}=45\ \text{(cm)},\qquad DC=105-45=60\ \text{(cm)}.$$

Vậy $DB=45$ cm và $DC=60$ cm.
:::

### Dạng 4. Tính tỉ số hai đoạn thẳng

Khi tính tỉ số hai đoạn thẳng, bạn nhớ đưa về cùng một đơn vị trước.

:::example
Cho $AB=6$ cm và $CD=45$ mm. Tính tỉ số $\dfrac{AB}{CD}$.

**Lời giải**

Hai đoạn thẳng đo bằng hai đơn vị khác nhau nên ta đổi về milimét: $AB=6$ cm $=60$ mm. Do đó
$$\frac{AB}{CD}=\frac{60}{45}=\frac{4}{3}.$$

Vậy $\dfrac{AB}{CD}=\dfrac43$.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Lập tỉ số lẫn lộn.**

**Dễ nhầm.** $\dfrac{AD}{DB}=\dfrac{AE}{AC}$.

**Vì sao?** Vế trái so một phần với một phần, vế phải so một phần với cả cạnh.

**Sửa lại.** $\dfrac{AD}{DB}=\dfrac{AE}{EC}$ hoặc $\dfrac{AD}{AB}=\dfrac{AE}{AC}$.
:::

:::warning
**Nối hai điểm bất kì trên hai cạnh.**

**Dễ nhầm.** $D\in AB$, $E\in AC$ bất kì thì $DE\parallel BC$ và $DE=\dfrac12BC$.

**Vì sao?** Tính chất chỉ đúng khi $D$ và $E$ là trung điểm.

**Sửa lại.** Phải kiểm tra $D$, $E$ là trung điểm của hai cạnh.
:::

:::warning
**Viết ngược tỉ số.**

**Dễ nhầm.** $\dfrac{DB}{DC}=\dfrac{AC}{AB}$.

**Vì sao?** Với $AB=6$, $AC=9$ thì $DB$ sẽ lớn hơn $DC$, trong khi $AB<AC$ phải cho $DB<DC$.

**Sửa lại.** $\dfrac{DB}{DC}=\dfrac{AB}{AC}$.
:::

:::warning
**Dùng định lí Thalès khi chưa có song song.**

**Dễ nhầm.** Lấy $D\in AB$, $E\in AC$ bất kì rồi viết $\dfrac{AD}{AB}=\dfrac{AE}{AC}$.

**Vì sao?** Đẳng thức này chỉ đúng khi $DE\parallel BC$.

**Sửa lại.** Phải có $DE\parallel BC$ trước khi viết các tỉ số.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Đọc từng tỉ số thành lời và chỉ vào hai đoạn thẳng trên hình. Nếu đảo một tỉ số, bạn phải thay đổi tỉ số nào ở vế kia?

### Nhận biết

:::exercise Nhận biết
Cho tam giác $ABC$ có $AB=4$, $AC=6$. Đường phân giác $AD$ ($D\in BC$) có $DB=2$. Tính $DC$.

::hint
**Kiến thức:** $\dfrac{DB}{DC}=\dfrac{AB}{AC}$.

**Các bước gợi ý**
1. Viết tỉ lệ thức với các số đã cho.
2. Giải để tìm $DC$.

::solution
Vì $AD$ là đường phân giác của tam giác $ABC$ nên theo tính chất đường phân giác,
$$\frac{DB}{DC}=\frac{AB}{AC}.$$

Thay $DB=2$, $AB=4$, $AC=6$, ta được $\dfrac{2}{DC}=\dfrac46$. Suy ra
$$DC=\frac{2\cdot6}{4}=3.$$

Vậy $DC=3$.
:::

:::exercise Nhận biết
Cho $AB=15$ cm và $CD=1{,}2$ dm. Tính tỉ số $\dfrac{AB}{CD}$.

::hint
**Kiến thức:** tỉ số của hai đoạn thẳng chỉ lập được khi hai độ dài cùng đơn vị.

**Các bước gợi ý**
1. Đổi $CD$ về xăng-ti-mét.
2. Lập tỉ số và rút gọn.

::solution
Tỉ số của hai đoạn thẳng là tỉ số độ dài của chúng khi cùng đơn vị đo, nên trước hết ta đổi về cùng đơn vị.

Ta có $1$ dm $=10$ cm, nên $CD=1{,}2$ dm $=12$ cm.

Do đó
$$\frac{AB}{CD}=\frac{15}{12}=\frac54.$$

Vậy $\dfrac{AB}{CD}=\dfrac54$.
:::

### Thông hiểu

:::exercise Thông hiểu
Tam giác $ABC$ có $BC=18$ cm. Gọi $D$, $E$ là trung điểm của $AB$, $AC$. Tính $DE$.

::hint
**Kiến thức:** đường trung bình bằng nửa cạnh thứ ba.

**Các bước gợi ý**
1. Nhận ra $DE$ là đường trung bình.
2. Lấy một nửa của $BC$.

::solution
Vì $D$, $E$ lần lượt là trung điểm của $AB$, $AC$ nên $DE$ là đường trung bình của tam giác $ABC$.

Đường trung bình của tam giác thì song song với cạnh thứ ba và bằng một nửa cạnh ấy, nên
$$DE=\frac12BC=\frac12\cdot18=9\ \text{(cm)}.$$

Vậy $DE=9$ cm.
:::

:::exercise Thông hiểu
Cho tam giác $ABC$ có $AB=7{,}5$. Đường phân giác $AD$ ($D\in BC$) có $DB=4{,}5$, $DC=6$. Tính $AC$.

::hint
**Kiến thức:** $\dfrac{AB}{AC}=\dfrac{DB}{DC}$.

**Các bước gợi ý**
1. Viết tỉ lệ thức $\dfrac{7{,}5}{AC}=\dfrac{4{,}5}{6}$.
2. Dùng tính chất của tỉ lệ thức để tìm $AC$.

::solution
Vì $AD$ là đường phân giác của tam giác $ABC$ nên theo tính chất đường phân giác,
$$\frac{AB}{AC}=\frac{DB}{DC}.$$

Thay $AB=7{,}5$, $DB=4{,}5$, $DC=6$, ta được $\dfrac{7{,}5}{AC}=\dfrac{4{,}5}{6}$. Suy ra
$$AC=\frac{7{,}5\cdot6}{4{,}5}=\frac{45}{4{,}5}=10.$$

Vậy $AC=10$.
:::

:::exercise Thông hiểu
Tam giác $ABC$ có $\widehat{B}=60^\circ$ và $\widehat{C}=75^\circ$. Gọi $D$, $E$ là trung điểm của $AB$, $AC$. Tính $\widehat{ADE}$ và $\widehat{AED}$.

::hint
**Kiến thức:** $DE\parallel BC$ nên các góc đồng vị bằng nhau.

**Các bước gợi ý**
1. Chứng tỏ $DE\parallel BC$.
2. Dùng cặp góc đồng vị.

::solution
Vì $D$, $E$ lần lượt là trung điểm của $AB$, $AC$ nên $DE$ là đường trung bình của tam giác $ABC$, do đó $DE\parallel BC$.

Vì $DE\parallel BC$ nên các cặp góc đồng vị bằng nhau:
$$\widehat{ADE}=\widehat B=60^\circ,\qquad\widehat{AED}=\widehat C=75^\circ.$$

Kiểm tra: trong tam giác $ABC$ có $\widehat A=180^\circ-60^\circ-75^\circ=45^\circ$, và trong tam giác $ADE$ có $45^\circ+60^\circ+75^\circ=180^\circ$.

Vậy $\widehat{ADE}=60^\circ$ và $\widehat{AED}=75^\circ$.
:::

### Vận dụng

:::exercise Vận dụng
Giả sử hai điểm $A$, $B$ nằm ở hai bờ của một đầm lầy. Chọn điểm $C$ trên đất liền, gọi $M$, $N$ là trung điểm của $CA$, $CB$ và đo được $MN=23$ m. Tính khoảng cách $AB$.

::hint
**Kiến thức:** $MN$ là đường trung bình của tam giác $CAB$.

**Các bước gợi ý**
1. Nhận ra $MN$ là đường trung bình ứng với $AB$.
2. Nhân đôi $MN$.

::solution

Hai trung điểm trong đề gợi ta tìm một đoạn dễ đo hơn, vừa song song với đoạn cần tìm vừa có độ dài bằng một nửa.

Xét tam giác $CAB$. Vì $M$, $N$ lần lượt là trung điểm của $CA$, $CB$ nên $MN$ là đường trung bình của tam giác $CAB$.

Do đó $MN=\dfrac12AB$, suy ra
$$AB=2MN=2\cdot23=46\ \text{(m)}.$$

Vậy khoảng cách $AB$ là $46$ m.
:::

:::exercise Vận dụng
Giả sử một khung mái nhà hình tam giác $ABC$ có đáy $BC=7{,}2$ m và cạnh bên $AB=5$ m. Người ta đóng thanh ngang $DE$ nối trung điểm $D$ của $AB$ với trung điểm $E$ của $AC$. Tính độ dài thanh $DE$ và đoạn $AD$. Thanh $DE$ có nằm ngang (song song với đáy) không?

::hint
**Kiến thức:** $DE$ là đường trung bình của tam giác $ABC$.

**Các bước gợi ý**
1. Tính $DE=\dfrac12BC$.
2. Tính $AD=\dfrac12AB$ và kết luận về vị trí của $DE$.

::solution
$DE$ là đường trung bình nên $DE=\dfrac12BC=\dfrac12\cdot7{,}2=3{,}6$ (m) và $DE\parallel BC$, tức là thanh $DE$ nằm ngang khi đáy $BC$ nằm ngang. Vì $D$ là trung điểm của $AB$ nên $AD=\dfrac12\cdot5=2{,}5$ (m).

Vậy $DE=3{,}6$ m, $AD=2{,}5$ m và $DE$ song song với đáy.

**Đáp số.** $DE=3{,}6$ m; $AD=2{,}5$ m; $DE\parallel BC$.
:::

:::exercise Vận dụng
Tam giác $ABC$ có $AB=6$ cm, $AC=10$ cm và diện tích $48$ cm². Đường phân giác $AD$ ($D\in BC$). Tính diện tích của các tam giác $ABD$ và $ACD$.

::hint
**Kiến thức:** $\dfrac{S_{ABD}}{S_{ACD}}=\dfrac{DB}{DC}=\dfrac{AB}{AC}$.

**Các bước gợi ý**
1. Tìm tỉ số $\dfrac{S_{ABD}}{S_{ACD}}$.
2. Chia $48$ cm² theo tỉ số đó.

::solution
Hai tam giác $ABD$ và $ACD$ có chung đường cao kẻ từ $A$ xuống $BC$ nên tỉ số diện tích của chúng bằng tỉ số hai đáy: $\dfrac{S_{ABD}}{S_{ACD}}=\dfrac{DB}{DC}$.

Vì $AD$ là đường phân giác nên $\dfrac{DB}{DC}=\dfrac{AB}{AC}$. Do đó
$$\frac{S_{ABD}}{S_{ACD}}=\frac{AB}{AC}=\frac{6}{10}=\frac35.$$

Mặt khác $D$ nằm giữa $B$ và $C$ nên $S_{ABD}+S_{ACD}=S_{ABC}=48$ (cm²). Theo tính chất của dãy tỉ số bằng nhau, $\dfrac{S_{ABD}}{3}=\dfrac{S_{ACD}}{5}=\dfrac{48}{8}=6$. Suy ra
$$S_{ABD}=\frac38\cdot48=18\ (\text{cm}^2),\qquad S_{ACD}=48-18=30\ (\text{cm}^2).$$

Kiểm tra: $\dfrac{18}{30}=\dfrac35$ (đúng).

Vậy $S_{ABD}=18$ cm² và $S_{ACD}=30$ cm².
:::

### Vận dụng cao

:::exercise Vận dụng cao
Cho tam giác $ABC$, $D\in AB$ và $E\in AC$ sao cho $DE\parallel BC$. Qua $D$ kẻ đường thẳng song song với $AC$, cắt $BC$ tại $F$. Chứng minh rằng
$$\frac{AE}{AC}+\frac{BF}{BC}=1.$$

::hint
**Kiến thức:** định lí Thalès cho $DE\parallel BC$ trong tam giác $ABC$ và cho $DF\parallel AC$ trong tam giác $BAC$.

**Các bước gợi ý**
1. Tìm một đẳng thức tỉ số cho $\dfrac{AE}{AC}$ theo $AD$ và $AB$.
2. Tìm một đẳng thức tỉ số cho $\dfrac{BF}{BC}$ theo $BD$ và $BA$.
3. Cộng hai tỉ số, nhớ rằng $AD+DB=AB$.

::solution
Vì $DE\parallel BC$ nên theo định lí Thalès trong tam giác $ABC$: $\dfrac{AE}{AC}=\dfrac{AD}{AB}$.

Trong tam giác $BAC$, $D\in BA$, $F\in BC$ và $DF\parallel AC$ nên theo định lí Thalès: $\dfrac{BF}{BC}=\dfrac{BD}{BA}$.

Cộng hai đẳng thức, ta được
$$\frac{AE}{AC}+\frac{BF}{BC}=\frac{AD}{AB}+\frac{BD}{AB}=\frac{AD+BD}{AB}=\frac{AB}{AB}=1.$$

Vậy $\dfrac{AE}{AC}+\dfrac{BF}{BC}=1$.

**Đáp số.** Đẳng thức được chứng minh.
:::

:::exercise Vận dụng cao
Tam giác $ABC$ có $AB=6,AC=9,BC=10$, phân giác $AD$ ($D\in BC$). Qua trung điểm $E$ của $AB$ kẻ đường song song $BC$ cắt $AD,AC$ tại $G,F$. Tính $EG,GF$.
::hint
Tìm $BD,DC$ trước.
::solution
Đường thẳng qua $E$ song song với $BC$ cắt $AD$ và $AC$ tại trung điểm của mỗi đoạn. Vì vậy, ta cần biết độ dài hai phần của $BC$.

$BD/DC=6/9=2/3$, $BD+DC=10$ nên $BD=4,DC=6$. Thalès cho $EG=BD/2=2,GF=DC/2=3$. Kiểm tra $EF=5=BC/2$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Định lí Thalès trong tam giác](lesson:thales-theorem-triangle)
- [Đường trung bình của tam giác](lesson:triangle-midline)
- [Tính chất đường phân giác của tam giác](lesson:angle-bisector-theorem)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:g8-thales). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
