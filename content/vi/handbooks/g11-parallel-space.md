---
title: "Quan hệ song song trong không gian"
slug: quan-he-song-song-trong-khong-gian-lop-11
grade: 11
chapter: parallel-space
description: "Toán lớp 11 • Quan hệ song song trong không gian. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Một người cao $1{,}7$ m có bóng dài $1{,}2$ m. Cùng lúc ấy, trên cùng mặt đất nằm ngang, bóng của tòa nhà bên cạnh dài $24$ m. Bạn có thể đo chiều cao tòa nhà mà không cần lên mái không?

Bài toán bóng nắng cho thấy quan hệ song song giúp ta đo đạc mà không cần chạm tới vật. Cẩm nang này đưa bạn vào hình học không gian với điểm, đường thẳng, mặt phẳng và các quan hệ song song.

## Kiến thức cần nhớ

:::theorem Ba cách xác định mặt phẳng
Một mặt phẳng được xác định duy nhất khi biết
- ba điểm $A$, $B$, $C$ không thẳng hàng; kí hiệu $(ABC)$;
- một đường thẳng $d$ và một điểm $A$ không thuộc $d$; kí hiệu $(A, d)$;
- hai đường thẳng $a$, $b$ cắt nhau; kí hiệu $(a, b)$.
:::

:::definition Vị trí tương đối của hai đường thẳng
Hai đường thẳng phân biệt $a$, $b$ trong không gian có đúng một trong ba vị trí:
- **cắt nhau**: có đúng một điểm chung (khi đó chúng đồng phẳng);
- **song song**: đồng phẳng và không có điểm chung, viết $a\parallel b$;
- **chéo nhau**: không cùng nằm trong một mặt phẳng nào (khi đó chúng không có điểm chung).
:::

:::theorem Điều kiện để đường thẳng song song với mặt phẳng
Nếu đường thẳng $d$ không nằm trong mặt phẳng $(P)$ và song song với một đường thẳng $a$ nằm trong $(P)$ thì $d\parallel(P)$.
:::

:::theorem Điều kiện để hai mặt phẳng song song
Nếu mặt phẳng $(P)$ chứa hai đường thẳng $a$, $b$ cắt nhau và cả hai đường thẳng đó cùng song song với mặt phẳng $(Q)$ thì $(P)\parallel(Q)$.
:::

:::theorem Định lí Thalès trong không gian
Ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kì những đoạn thẳng tương ứng tỉ lệ. Nghĩa là nếu hai đường thẳng $d$, $d'$ cắt ba mặt phẳng song song $(P)$, $(Q)$, $(R)$ lần lượt tại $A$, $B$, $C$ và $A'$, $B'$, $C'$ thì
$$\dfrac{AB}{BC}=\dfrac{A'B'}{B'C'}\quad\text{và}\quad\dfrac{AB}{AC}=\dfrac{A'B'}{A'C'}.$$
:::

:::definition Phép chiếu song song
Cho mặt phẳng $(P)$ và đường thẳng $l$ cắt $(P)$. Với mỗi điểm $M$ trong không gian, đường thẳng qua $M$ song song hoặc trùng với $l$ cắt $(P)$ tại đúng một điểm $M'$. Điểm $M'$ gọi là **hình chiếu song song** của $M$ lên $(P)$ theo phương $l$. Mặt phẳng $(P)$ gọi là **mặt phẳng chiếu**, đường thẳng $l$ gọi là **phương chiếu**. Hình chiếu của một hình $\mathcal{H}$ là tập hợp các hình chiếu của mọi điểm của $\mathcal{H}$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Đường thẳng và mặt phẳng trong không gian

Bạn dùng dạng này khi cần xác định giao điểm hay giao tuyến, và một hình vẽ rõ ràng giúp rất nhiều.

:::example
Cho hình chóp $S.ABCD$ có đáy là tứ giác lồi $ABCD$. Hai đường thẳng $AB$ và $CD$ cắt nhau tại $E$. Lấy $M$ nằm giữa $S$ và $D$. Tìm giao điểm của đường thẳng $SC$ và mặt phẳng $(MAB)$.

**Kiến thức:** chọn mặt phẳng phụ chứa $SC$, đó là $(SCD)$; tìm giao tuyến của $(SCD)$ và $(MAB)$.

**Các bước gợi ý**
1. Chỉ ra hai điểm chung $M$ và $E$.
2. Tìm giao điểm của đường thẳng $ME$ với $SC$ trong $(SCD)$.

**Lời giải**

Để tìm giao điểm của $SC$ và $(MAB)$, ta chọn mặt phẳng phụ chứa $SC$ là $(SCD)$ và tìm giao tuyến của $(SCD)$ với $(MAB)$.

Điểm $M\in SD$ và $SD\subset(SCD)$ nên $M\in(SCD)$; đồng thời $M\in(MAB)$. Điểm $E\in CD$ và $CD\subset(SCD)$ nên $E\in(SCD)$; đồng thời $E\in AB$ và $AB\subset(MAB)$ nên $E\in(MAB)$. Hai điểm $M$, $E$ là hai điểm chung phân biệt, nên giao tuyến của $(SCD)$ và $(MAB)$ là đường thẳng $ME$.

Vì đáy là tứ giác lồi nên $E$ nằm ngoài đoạn $CD$. Trong tam giác $DSC$, đường thẳng qua $M$ và song song với $SC$ phải cắt đoạn $DC$ tại một điểm nằm giữa $D$ và $C$. Do đó $ME$ không song song với $SC$. Hai đường thẳng này cùng nằm trong mặt phẳng $(SCD)$ nên cắt nhau tại một điểm $N$. Vì $N\in ME\subset(MAB)$ và $N\in SC$ nên $N$ là giao điểm của $SC$ với $(MAB)$.

Vậy giao điểm của $SC$ và $(MAB)$ là $N=SC\cap ME$.

**Đáp số.** Giao điểm là $N=SC\cap ME$.
:::

### Dạng 2. Hai đường thẳng song song

Hai đường thẳng song song trong không gian phải cùng nằm trong một mặt phẳng, điều dễ quên khi nhìn hình phẳng.

:::example
Cho hình chóp $S.ABCD$ có đáy là hình bình hành $ABCD$. Tìm giao tuyến của $(SAD)$ và $(SBC)$.

**Kiến thức:** nếu hai mặt phẳng lần lượt chứa hai đường thẳng song song thì giao tuyến song song với chúng.

**Các bước gợi ý**
1. Chỉ ra $AD\parallel BC$.
2. $S$ là điểm chung; giao tuyến qua $S$.

**Lời giải**

Ta dùng tính chất 4: nếu hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song và có một điểm chung thì giao tuyến của chúng là đường thẳng đi qua điểm chung đó và song song với hai đường thẳng đã cho.

Vì $ABCD$ là hình bình hành nên $AD\parallel BC$.

Mặt phẳng $(SAD)$ chứa $AD$ và mặt phẳng $(SBC)$ chứa $BC$. Hai mặt phẳng này phân biệt và có điểm chung $S$.

Theo tính chất 4, giao tuyến của $(SAD)$ và $(SBC)$ là đường thẳng $d$ đi qua $S$ và song song với $AD$ (và song song với $BC$).

Vậy giao tuyến của $(SAD)$ và $(SBC)$ là đường thẳng đi qua $S$ và song song với $AD$ và $BC$.

**Đáp số.** Đường thẳng qua $S$ song song với $AD$ và $BC$.
:::

### Dạng 3. Đường thẳng và mặt phẳng song song

Để chứng minh đường thẳng song song với mặt phẳng, bạn tìm một đường thẳng trong mặt phẳng song song với nó.

:::example
Cho hình chóp $S.ABCD$ có đáy là hình bình hành $ABCD$. Gọi $M$ là trung điểm của $SC$ và $N$ là giao điểm của $SB$ với $(ADM)$. Chứng minh $MN\parallel BC$ và $N$ là trung điểm của $SB$.

**Kiến thức:** $BC\parallel AD$ nên $BC\parallel(ADM)$; $(SBC)\cap(ADM)=MN$.

**Các bước gợi ý**
1. Chứng minh $BC\parallel(ADM)$.
2. Áp dụng tính chất 1 với mặt phẳng $(SBC)$.

**Lời giải**

Chứng minh $MN\parallel BC$. Vì $ABCD$ là hình bình hành nên $BC\parallel AD$. Đường thẳng $AD$ nằm trong $(ADM)$, còn $BC$ không nằm trong $(ADM)$. Do đó $BC\parallel(ADM)$.

Mặt phẳng $(SBC)$ chứa $BC$ và có điểm chung $M$ với $(ADM)$; theo đề, $N$ là giao điểm của $SB$ với $(ADM)$ nên $N$ cũng là điểm chung. Vậy $(SBC)$ cắt $(ADM)$ theo giao tuyến $MN$. Vì $BC\parallel(ADM)$ nên giao tuyến $MN$ song song với $BC$.

Chứng minh $N$ là trung điểm của $SB$. Trong tam giác $SBC$, $M$ là trung điểm của $SC$, $N$ thuộc $SB$ và $MN\parallel BC$. Do đó $MN$ là đường trung bình của tam giác $SBC$, suy ra $N$ là trung điểm của $SB$.

Vậy $MN\parallel BC$ và $N$ là trung điểm của $SB$.

**Đáp số.** $MN\parallel BC$ và $N$ là trung điểm của $SB$.
:::

### Dạng 4. Hai mặt phẳng song song

Hai mặt phẳng song song khi một mặt chứa hai đường thẳng cắt nhau cùng song song với mặt kia.

:::example
Hình lăng trụ có đáy là đa giác $12$ cạnh có bao nhiêu đỉnh, cạnh và mặt?

**Kiến thức:** lăng trụ đáy $n$-giác có $2n$ đỉnh, $3n$ cạnh, $n+2$ mặt.

**Gợi ý.** Thay $n=12$.

**Lời giải**

Xét hình lăng trụ có đáy là đa giác $n$ cạnh. Mỗi đáy có $n$ đỉnh nên lăng trụ có $2n$ đỉnh. Mỗi đáy có $n$ cạnh và có thêm $n$ cạnh bên nên lăng trụ có $n+n+n=3n$ cạnh. Lăng trụ có $2$ mặt đáy và $n$ mặt bên nên có $n+2$ mặt.

Với $n=12$, ta có $2n=24$ đỉnh, $3n=36$ cạnh và $n+2=14$ mặt.

Vậy hình lăng trụ có đáy là đa giác $12$ cạnh có $24$ đỉnh, $36$ cạnh và $14$ mặt.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Cho rằng ba điểm bất kì xác định một mặt phẳng.**

**Dễ nhầm.** Ba điểm thẳng hàng $A$, $B$, $C$ xác định duy nhất một mặt phẳng.

**Vì sao?** Qua một đường thẳng có vô số mặt phẳng, như các trang sách mở quanh gáy sách.

**Sửa lại.** Ba điểm phải không thẳng hàng.
:::

:::warning
**Cho rằng hai đường thẳng không có điểm chung thì song song.**

**Dễ nhầm.** $AB$ và $CC'$ của hình hộp không có điểm chung nên song song.

**Vì sao?** Chúng không đồng phẳng, nên chéo nhau.

**Sửa lại.** Song song cần cả điều kiện đồng phẳng.
:::

:::warning
**Quên điều kiện $d\not\subset(P)$.**

**Dễ nhầm.** $d\parallel a$ và $a\subset(P)$ nên $d\parallel(P)$.

**Vì sao?** $d$ có thể nằm trong $(P)$.

**Sửa lại.** Cần thêm $d\not\subset(P)$.
:::

:::warning
**Chỉ cần hai đường thẳng song song với $(Q)$ là đủ.**

**Dễ nhầm.** $(P)$ chứa hai đường thẳng $a\parallel b$ cùng song song với $(Q)$ nên $(P)\parallel(Q)$.

**Vì sao?** Hai mặt phẳng cắt nhau theo đường thẳng $c$ chứa hai đường song song $a$, $b$ cùng song song với $c$.

**Sửa lại.** Hai đường thẳng phải cắt nhau.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Khi hai đường thẳng trên hình vẽ có vẻ cắt nhau, hãy tìm một mặt phẳng chứa cả hai. Nếu không có mặt phẳng ấy, bạn đang nhìn hai đường chéo nhau.

### Nhận biết

:::exercise Nhận biết
Hình chóp có đáy là đa giác $7$ cạnh có bao nhiêu mặt, cạnh và đỉnh?

::hint
**Kiến thức:** hình chóp đáy $n$-giác có $n+1$ mặt, $2n$ cạnh, $n+1$ đỉnh.

**Gợi ý.** Thay $n=7$.

::solution
Hình chóp có đáy là đa giác $n$ cạnh gồm $n$ mặt bên (mỗi mặt bên là một tam giác) và $1$ mặt đáy; có $n$ cạnh đáy và $n$ cạnh bên; có $n$ đỉnh đáy và $1$ đỉnh chóp.

Với $n=7$:
$$\text{số mặt}=n+1=8,\quad\text{số cạnh}=n+n=2n=14,\quad\text{số đỉnh}=n+1=8.$$

Vậy hình chóp có đáy $7$ cạnh có $8$ mặt, $14$ cạnh và $8$ đỉnh.
:::

:::exercise Nhận biết
Cùng một thời điểm, một cái cây thẳng đứng có bóng dài $12$ m và một cọc thẳng đứng cao $2$ m có bóng dài $1{,}6$ m. Tính chiều cao của cây.

::hint
**Kiến thức:** $\dfrac{\text{chiều cao}}{\text{bóng}}$ bằng nhau với mọi vật thẳng đứng.

**Gợi ý.** Lập tỉ lệ $\dfrac{h}{12}=\dfrac{2}{1{,}6}$.

::solution
Cùng một thời điểm, các tia nắng song song, nên bóng của các vật thẳng đứng trên mặt đất phẳng là hình chiếu song song của chúng. Phép chiếu song song giữ nguyên tỉ số độ dài, nên chiều cao và độ dài bóng của hai vật tỉ lệ với nhau.

Gọi $h$ (m) là chiều cao của cây ($h>0$). Ta có
$$\frac{h}{12}=\frac{2}{1{,}6}.$$

Suy ra
$$h=\frac{12\cdot2}{1{,}6}=15.$$

Vậy cây cao $15$ m.
:::

### Thông hiểu

:::exercise Thông hiểu
Cho hình hộp $ABCD.A'B'C'D'$. Chứng minh $(ABB'A')\parallel(CDD'C')$.

::hint
**Kiến thức:** điều kiện để hai mặt phẳng song song; các mặt của hình hộp là hình bình hành.

**Các bước gợi ý**
1. Chứng minh $AB\parallel(CDD'C')$ và $AA'\parallel(CDD'C')$.
2. $AB$ và $AA'$ cắt nhau tại $A$.

::solution
Để chứng minh hai mặt phẳng song song, ta chỉ ra mặt phẳng này chứa hai đường thẳng cắt nhau và cùng song song với mặt phẳng kia.

Ta có $AB\parallel CD$ (hai cạnh đối của hình bình hành $ABCD$), $CD\subset(CDD'C')$ và $AB\not\subset(CDD'C')$. Suy ra $AB\parallel(CDD'C')$.

Ta có $AA'\parallel DD'$ (hai cạnh bên của hình hộp), $DD'\subset(CDD'C')$ và $AA'\not\subset(CDD'C')$. Suy ra $AA'\parallel(CDD'C')$.

Mặt phẳng $(ABB'A')$ chứa hai đường thẳng $AB$ và $AA'$ cắt nhau tại $A$, cùng song song với $(CDD'C')$.

Vậy $(ABB'A')\parallel(CDD'C')$.

**Đáp số.** $(ABB'A')\parallel(CDD'C')$.
:::

:::exercise Thông hiểu
Cho hình hộp $ABCD.A'B'C'D'$. Chứng minh $AB\parallel(CDD'C')$ và $AC\parallel(A'B'C'D')$.

::hint
**Kiến thức:** các mặt của hình hộp là hình bình hành; $d\parallel a\subset(P)$ và $d\not\subset(P)$ thì $d\parallel(P)$.

**Các bước gợi ý**
1. $AB\parallel CD$ và $CD\subset(CDD'C')$.
2. $AC\parallel A'C'$ và $A'C'\subset(A'B'C'D')$.

::solution
Ta dùng điều kiện nhận biết: nếu đường thẳng $d$ không nằm trong mặt phẳng $(P)$ và song song với một đường thẳng nằm trong $(P)$ thì $d\parallel(P)$.

Chứng minh $AB\parallel(CDD'C')$. Vì $ABCD$ là hình bình hành nên $AB\parallel CD$. Đường thẳng $CD$ nằm trong $(CDD'C')$, còn $AB$ không nằm trong $(CDD'C')$. Do đó $AB\parallel(CDD'C')$.

Chứng minh $AC\parallel(A'B'C'D')$. Vì $AA'\parallel CC'$ và $AA'=CC'$ nên $AA'C'C$ là hình bình hành, suy ra $AC\parallel A'C'$. Đường thẳng $A'C'$ nằm trong $(A'B'C'D')$, còn $AC$ không nằm trong $(A'B'C'D')$. Do đó $AC\parallel(A'B'C'D')$.

Vậy $AB\parallel(CDD'C')$ và $AC\parallel(A'B'C'D')$.

**Đáp số.** $AB\parallel(CDD'C')$; $AC\parallel(A'B'C'D')$.
:::

:::exercise Thông hiểu
Cho tứ diện $ABCD$. Chứng minh hai đường thẳng $AC$ và $BD$ chéo nhau.

::hint
**Kiến thức:** nếu hai đường thẳng đồng phẳng thì các điểm của chúng đồng phẳng.

**Gợi ý.** Giả sử $AC$ và $BD$ đồng phẳng rồi tìm mâu thuẫn.

::solution
Giả sử $AC$ và $BD$ nằm trong một mặt phẳng. Khi đó bốn điểm $A$, $B$, $C$, $D$ đồng phẳng, mâu thuẫn với $ABCD$ là tứ diện. Vậy $AC$ và $BD$ chéo nhau.

**Đáp số.** $AC$ và $BD$ chéo nhau.
:::

### Vận dụng

:::exercise Vận dụng
Ba mặt phẳng song song cắt hai cát tuyến $d$, $d'$ tại $A$, $B$, $C$ và $A'$, $B'$, $C'$. Biết $AB=3$, $BC=5$ và $A'C'=24$. Tính $A'B'$ và $B'C'$.

::hint
**Kiến thức:** $\dfrac{AB}{AC}=\dfrac{A'B'}{A'C'}$ với $AC=AB+BC$.

**Các bước gợi ý**
1. Tính $AC$.
2. Tính $A'B'$ rồi $B'C'=A'C'-A'B'$.

::solution
Ba mặt phẳng song song chắn trên hai cát tuyến $d$, $d'$ những đoạn thẳng tương ứng tỉ lệ (định lí Thalès trong không gian), nên
$$\frac{AB}{AC}=\frac{A'B'}{A'C'}.$$

Vì $B$ nằm giữa $A$ và $C$ nên $AC=AB+BC=3+5=8$.

Thay số, ta được
$$\frac{A'B'}{24}=\frac38\ \Rightarrow\ A'B'=\frac38\cdot24=9.$$

Vì $B'$ nằm giữa $A'$ và $C'$ nên $B'C'=A'C'-A'B'=24-9=15$.

Vậy $A'B'=9$ và $B'C'=15$.
:::

:::exercise Vận dụng
Giả sử ba tấm ván song song của một giá sách chia một thanh gỗ dài $1{,}2$ m thành hai đoạn có tỉ lệ $3:5$. Một thanh gỗ khác dài $2{,}4$ m cũng bị ba tấm ván đó cắt. Tính các đoạn của hai thanh.

::hint
**Kiến thức:** theo Thalès trong không gian, cả hai thanh được chia theo cùng tỉ lệ.

**Các bước gợi ý**
1. Chia $1{,}2$ m theo tỉ lệ $3:5$.
2. Chia $2{,}4$ m theo cùng tỉ lệ.

::solution
Ba tấm ván song song cắt hai thanh gỗ thành các đoạn tương ứng tỉ lệ. Vì vậy thanh dài $2{,}4$ m cũng được chia thành hai đoạn (đoạn trên, đoạn dưới) có tỉ lệ $3:5$.

Tổng số phần là $3+5=8$.

Thanh dài $1{,}2$ m: mỗi phần dài $1{,}2:8=0{,}15$ m. Do đó đoạn trên dài
$$\frac38\cdot1{,}2=0{,}45\ \text{(m)},$$
và đoạn dưới dài $1{,}2-0{,}45=0{,}75$ m.

Thanh dài $2{,}4$ m: đoạn trên dài
$$\frac38\cdot2{,}4=0{,}9\ \text{(m)},$$
và đoạn dưới dài $2{,}4-0{,}9=1{,}5$ m.

Vậy thanh $1{,}2$ m được chia thành các đoạn $0{,}45$ m và $0{,}75$ m; thanh $2{,}4$ m được chia thành các đoạn $0{,}9$ m và $1{,}5$ m.
:::

:::exercise Vận dụng
Cho bốn điểm $A$, $B$, $C$, $D$ không đồng phẳng. Xét tính đúng sai của các mệnh đề sau:

a) Ba điểm $A$, $B$, $C$ không thẳng hàng.

b) Hai đường thẳng $AB$ và $CD$ có thể cắt nhau.

c) Hai mặt phẳng $(ABC)$ và $(ABD)$ có giao tuyến là đường thẳng $AB$.

d) Có đúng $3$ mặt phẳng đi qua ba trong bốn điểm đã cho.

::hint
**Kiến thức:** nếu hai đường thẳng cắt nhau thì chúng cùng nằm trên một mặt phẳng.

**Các bước gợi ý**
1. b) Nếu $AB$ cắt $CD$ thì bốn điểm có đồng phẳng không?
2. c) $A$, $B$ là hai điểm chung.
3. d) Đếm các bộ ba.

::solution
a) **Đúng.** Nếu $A$, $B$, $C$ thẳng hàng thì ba điểm này cùng với $D$ đồng phẳng (một đường thẳng và một điểm luôn nằm trong một mặt phẳng), trái với giả thiết bốn điểm không đồng phẳng.

b) **Sai.** Nếu $AB$ và $CD$ cắt nhau thì chúng nằm trong cùng một mặt phẳng, khi đó bốn điểm $A$, $B$, $C$, $D$ đồng phẳng, trái với giả thiết. Vậy $AB$ và $CD$ không thể cắt nhau.

c) **Đúng.** Hai điểm $A$ và $B$ cùng thuộc $(ABC)$ và $(ABD)$. Hai mặt phẳng này phân biệt (vì $D\notin(ABC)$) nên giao tuyến là đường thẳng $AB$.

d) **Sai.** Bốn điểm không đồng phẳng, không có ba điểm nào thẳng hàng, nên mỗi bộ ba điểm xác định một mặt phẳng. Có $\dbinom{4}{3}=4$ bộ ba nên có $4$ mặt phẳng $(ABC)$, $(ABD)$, $(ACD)$, $(BCD)$, chứ không phải $3$ mặt phẳng.

Vậy các mệnh đề a), c) đúng; các mệnh đề b), d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Vào một thời điểm, một người cao $1{,}7$ m đứng thẳng có bóng dài $1{,}2$ m trên mặt đất phẳng, còn bóng của một toà nhà trên cùng mặt đất dài $24$ m. Tính chiều cao toà nhà (coi toà nhà thẳng đứng).

::hint
**Kiến thức:** tỉ số chiều cao trên bóng bằng nhau với mọi vật thẳng đứng cùng lúc.

**Các bước gợi ý**
1. Tính tỉ số $\dfrac{1{,}7}{1{,}2}$.
2. Nhân với $24$.

::solution

Hãy nối đỉnh của mỗi vật với đầu mút bóng của nó. Trên mặt đất nằm ngang, hai tam giác vuông tạo thành có cùng góc nghiêng của tia nắng.

Cùng một thời điểm, các tia nắng song song, nên chiều cao của vật thẳng đứng tỉ lệ với độ dài bóng của nó trên mặt đất phẳng.

Gọi $h$ (m) là chiều cao của toà nhà ($h>0$). Ta có
$$\frac{h}{24}=\frac{1{,}7}{1{,}2}.$$

Suy ra
$$h=\frac{24\cdot1{,}7}{1{,}2}=34.$$

Vậy toà nhà cao $34$ m.
:::

:::exercise Vận dụng cao
Trong hình chóp $S.ABC$, các điểm $M,N,P$ lần lượt thuộc các cạnh $SA,SB,SC$ và $SM/SA=SN/SB=SP/SC=2/3$. Chứng minh $(MNP)\parallel(ABC)$ và tính tỉ số diện tích của tam giác $MNP$ so với tam giác $ABC$.
::hint
Dùng định lí Ta-lét trong hai mặt bên.
::solution
Trong $SAB,SAC$, $MN\parallel AB$, $MP\parallel AC$. Hai cặp đường cắt nhau song song nên hai mặt phẳng song song. Tỉ số diện tích $=(2/3)^2=4/9$. Kiểm tra $NP\parallel BC$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Đường thẳng và mặt phẳng trong không gian](lesson:lines-planes-space)
- [Hai đường thẳng song song](lesson:parallel-lines-space)
- [Đường thẳng và mặt phẳng song song](lesson:line-plane-parallel)
- [Hai mặt phẳng song song](lesson:parallel-planes)
- [Phép chiếu song song](lesson:parallel-projection)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:parallel-space) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
