---
title: Hình bình hành, hình thoi
description: Em nhận biết hình bình hành và hình thoi, biết đặc điểm các cạnh của chúng và tính chu vi hai hình này.
minutes: 15
---

:::goals
- Nhận biết hình bình hành và nêu được đặc điểm các cạnh đối diện.
- Nhận biết hình thoi và nêu được đặc điểm các cạnh của nó.
- Biết hình chữ nhật và hình thoi đều là hình bình hành.
- Tính chu vi hình bình hành, hình thoi và giải bài toán có lời văn liên quan.
:::

Một cửa hàng làm cổng xếp bằng sắt. Mỗi ô của cổng gồm bốn thanh sắt, thanh nào cũng dài $25$ cm, nối với nhau bằng các khớp quay. Khi kéo cổng ra, các ô nghiêng đi và đổi hình dạng.

Em hình dung hai thanh sắt quay quanh một khớp. Góc giữa chúng thay đổi, còn độ dài mỗi thanh thì sao? Em tính tổng độ dài bốn thanh của một ô thế nào?

## Cùng khám phá

Em vẽ trên giấy kẻ ô vuông. Vẽ đoạn $AB$ nằm ngang, dài $4$ ô. Từ $A$ đi sang phải $1$ ô rồi lên $2$ ô, em đến $D$. Từ $B$ làm giống hệt như vậy, em đến $C$. Nối $D$ với $C$.

:::diagram Vẽ trên giấy kẻ ô vuông
alt: Trên lưới ô vuông, tứ giác ABCD có AB và DC nằm ngang dài 4 ô, AD và BC cùng đi sang phải 1 ô và lên 2 ô
point A 0,0 below-left
point B 4,0 below-right
point C 5,2 above-right
point D 1,2 above-left
grid
polygon A B C D
:::

Em đếm xem $DC$ dài bao nhiêu ô. Cạnh này nằm ngang và dài $4$ ô như $AB$, nên $AB\parallel DC$ và $AB=DC$. Để đến đầu mút bên kia của mỗi đoạn $AD$ và $BC$, em đều đi sang phải $1$ ô rồi lên $2$ ô. Hai cạnh ấy song song và dài bằng nhau.

Em vừa tìm được hai cặp cạnh đối diện song song của tứ giác $ABCD$. Đó là một hình bình hành.

:::definition Hình bình hành
**Hình bình hành** là tứ giác có hai cặp cạnh đối diện song song.

Trong hình bình hành, hai cạnh đối diện bằng nhau.
:::

:::diagram Hình bình hành $ABCD$
alt: Hình bình hành ABCD nghiêng sang phải, các cạnh đối diện AB và DC có một vạch bằng nhau, AD và BC có hai vạch bằng nhau
point A 0,0 below-left
point B 6,0 below-right
point C 9,4 above-right
point D 3,4 above-left
polygon A B C D
mark A B 1
mark D C 1
mark A D 2
mark B C 2
:::

Vì sao hai cạnh đối diện bằng nhau? Như trong phần khám phá, hai cạnh $AD$ và $BC$ cùng đi theo một hướng với cùng số ô, nên trượt cạnh này sang vị trí cạnh kia thì hai cạnh khít nhau. Em có thể kiểm tra bằng cách cắt hình bình hành ra giấy rồi đo.

:::definition Hình thoi
**Hình thoi** là tứ giác có bốn cạnh bằng nhau.
:::

:::diagram Hình thoi $ABCD$
alt: Hình thoi ABCD nghiêng sang phải, bốn cạnh có cùng một vạch bằng nhau
point A 0,0 below-left
point B 5,0 below-right
point C 8,4 above-right
point D 3,4 above-left
polygon A B C D
mark A B 1
mark B C 1
mark C D 1
mark D A 1
:::

Em dùng ê ke kiểm tra: hai cạnh đối diện của hình thoi cũng song song với nhau. Do đó **hình thoi là một hình bình hành đặc biệt**: nó có thêm bốn cạnh bằng nhau. Hình chữ nhật cũng là hình bình hành, vì hai cặp cạnh đối diện của nó song song.

:::theorem Chu vi hình bình hành, hình thoi
- Hình bình hành có hai cạnh kề là $a$ và $b$: $P=(a+b)\times2$.
- Hình thoi có cạnh $a$: $P=a\times4$.
:::

**Kết nối.** Em đã biết hai đường thẳng song song và hình chữ nhật. Hình bình hành và hình thoi mở rộng ý đó: các cạnh vẫn song song nhưng không còn vuông góc. Bài sau em sẽ dùng chúng để tính diện tích.

## Ví dụ

Bắt đầu với hình bình hành.

:::example Chu vi hình bình hành
Hình bình hành $ABCD$ có $AB=6$ cm, $AD=5$ cm. Tính $DC$, $BC$ và chu vi hình bình hành $ABCD$.

![Hình bình hành ABCD có cạnh AB ghi 6 cm và cạnh AD ghi 5 cm.](/assets/img/illustrations/g4-parallelogram-6-5.svg)

**Lời giải.** Trong hình bình hành, hai cạnh đối diện bằng nhau.

Do đó $DC=AB=6$ cm và $BC=AD=5$ cm.

Chu vi hình bình hành $ABCD$ là $(6+5)\times2=22$ (cm).

Vậy $DC=6$ cm, $BC=5$ cm, chu vi $22$ cm.
:::

Tiếp theo là hình thoi.

:::example Chu vi hình thoi
Hình thoi $MNPQ$ có cạnh $7$ cm. Tính chu vi hình thoi $MNPQ$.

![Hình thoi MNPQ, cạnh MN ghi 7 cm.](/assets/img/illustrations/g4-rhombus-7.svg)

**Lời giải.** Hình thoi có bốn cạnh bằng nhau, mỗi cạnh dài $7$ cm.

Chu vi hình thoi $MNPQ$ là $7\times4=28$ (cm).

Vậy chu vi hình thoi $MNPQ$ là $28$ cm.
:::

Bây giờ ta xem mối quan hệ giữa hai hình.

:::example Hình thoi có là hình bình hành không?
Hình thoi có phải là hình bình hành không? Vì sao?

**Lời giải.** Hình bình hành là tứ giác có hai cặp cạnh đối diện song song.

Hình thoi là tứ giác và hai cặp cạnh đối diện của nó song song.

Vậy hình thoi là hình bình hành.
:::

Biết chu vi, ta có thể tìm độ dài cạnh.

:::example Tìm cạnh khi biết chu vi
a) Hình thoi có chu vi $44$ cm. Tính độ dài cạnh.

b) Hình bình hành $ABCD$ có chu vi $30$ cm và $AB=9$ cm. Tính $AD$.

**Lời giải.** a) Chu vi hình thoi bằng cạnh nhân $4$, nên cạnh dài $44:4=11$ (cm).

b) Nửa chu vi là $30:2=15$ (cm). Nửa chu vi bằng $AB+AD$, nên $AD=15-9=6$ (cm).

Vậy cạnh hình thoi dài $11$ cm và $AD=6$ cm.
:::

Cuối cùng là chiếc cổng xếp ở đầu bài.

:::example Cổng xếp
Mỗi ô của một cổng xếp là hình thoi có bốn thanh sắt, mỗi thanh dài $25$ cm. Tính tổng độ dài bốn thanh sắt của một ô. Khi kéo cổng ra, tổng đó có thay đổi không?

![Hai ô hình thoi của cổng ở hai độ nghiêng khác nhau, mỗi ô có cạnh ghi 25 cm.](/assets/img/illustrations/g4-folding-gate.svg)

**Hiểu đề.** Một ô là hình thoi có cạnh $25$ cm. Cần tính chu vi ô, rồi xem khi ô nghiêng thì chu vi có đổi không.

**Tìm cách giải.** Tổng độ dài bốn thanh sắt là chu vi hình thoi, tính bằng $a\times4$.

**Giải.** Tổng độ dài bốn thanh sắt của một ô là $25\times4=100$ (cm).

Vậy tổng độ dài bốn thanh sắt của một ô là $100$ cm.

**Nhìn lại.** Khi kéo cổng ra, bốn thanh vẫn dài $25$ cm, ô vẫn là hình thoi và chu vi vẫn là $100$ cm. Chu vi chỉ phụ thuộc độ dài các cạnh, không phụ thuộc độ nghiêng của hình. Nếu cổng có một thanh dài hơn thì ô còn là hình thoi không?
:::

:::example Giá treo mũ kéo ra kéo vào
Giá treo mũ của bà gồm nhiều ô hình thoi, kéo ra đẩy vào được. Mỗi cạnh của một ô là một đoạn thanh gỗ dài $24$ cm.

a) Vì sao khi kéo giá ra, mỗi ô vẫn là hình thoi?

b) Tính tổng độ dài bốn cạnh của một ô.

**Lời giải.** a) Khi kéo ra hay đẩy vào, các góc của ô thay đổi. Bốn đoạn thanh gỗ vẫn dài như cũ nên bốn cạnh vẫn bằng nhau, và hai cặp cạnh đối diện vẫn song song. Vì vậy mỗi ô vẫn là hình thoi.

b) Tổng độ dài bốn cạnh của một ô là:
$$24\times4=96\ (\text{cm}).$$

Vậy tổng độ dài bốn cạnh của một ô là $96$ cm.
:::

:::warning Những lỗi em hay gặp
- **Cho rằng hình bình hành có bốn cạnh bằng nhau.** **Dòng sai** "Hình bình hành $ABCD$ có $AB=6$ cm nên $AD=6$ cm." **Vì sao?** Chỉ có hai cạnh đối diện bằng nhau, hai cạnh kề có thể khác nhau. **Sửa lại** $DC=AB=6$ cm, còn $AD$ phải xem đề bài cho.
- **Quên nhân $2$.** **Dòng sai** chu vi hình bình hành có hai cạnh $6$ cm và $5$ cm là $6+5=11$ (cm). **Vì sao?** $6+5$ chỉ là nửa chu vi. **Sửa lại** $(6+5)\times2=22$ (cm).
- **Nghĩ hình thoi phải đặt "đứng" như viên kim cương.** **Dòng sai** "Hình này nằm ngang nên không phải hình thoi." **Vì sao?** Hình thoi được nhận biết bằng bốn cạnh bằng nhau, không phụ thuộc cách đặt hình. **Sửa lại** Đo bốn cạnh, nếu bằng nhau thì là hình thoi.
:::

## Thuật ngữ

:::terms
- hình bình hành | parallelogram
- hình thoi | rhombus
- tứ giác | quadrilateral
- cạnh đối diện | opposite sides
- cạnh kề | adjacent sides
- song song | parallel
- chu vi | perimeter
- hình chữ nhật | rectangle
:::

## Tóm tắt

- **Hình bình hành** là tứ giác có hai cặp cạnh đối diện song song; hai cạnh đối diện bằng nhau.
- **Hình thoi** là tứ giác có bốn cạnh bằng nhau; hai cặp cạnh đối diện của nó song song.
- Hình thoi và hình chữ nhật đều có hai cặp cạnh đối diện song song nên đều là hình bình hành.
- Chu vi hình bình hành: $(a+b)\times2$. Chu vi hình thoi: $a\times4$.

Hình bình hành có các cặp cạnh đối song song, còn hình thoi có thêm bốn cạnh bằng nhau. Em thử tìm hai hình này quanh mình nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Em tìm cạnh đối diện với cạnh đã biết độ dài nhé.

:::exercise
Hình bình hành $EFGH$ có $EF=8$ cm, $FG=3$ cm. Tính $GH$ và $HE$.

::hint
**Kiến thức:** trong hình bình hành, hai cạnh đối diện bằng nhau.

**Gợi ý các bước:**
1. Cạnh nào đối diện và dài bằng $EF$?
2. Cạnh đối diện của $FG$ là cạnh nào?

::solution
Trong hình bình hành, hai cạnh đối diện bằng nhau.

Trong hình bình hành $EFGH$, cạnh $GH$ đối diện với cạnh $EF$, nên $GH=EF=8$ cm.

Cạnh $HE$ đối diện với cạnh $FG$, nên $HE=FG=3$ cm.

Vậy $GH=8$ cm và $HE=3$ cm.

**Đáp số.** $GH=8$ cm; $HE=3$ cm.
:::

:::exercise
Hình thoi $ABCD$ có cạnh $9$ cm. Tính chu vi hình thoi $ABCD$.

::hint
**Kiến thức:** hình thoi có bốn cạnh bằng nhau; $P=a\times4$.

**Gợi ý các bước:**
1. Mỗi cạnh dài bao nhiêu xăng-ti-mét?
2. Vì sao em nhân độ dài một cạnh với $4$?

::solution
Hình thoi có bốn cạnh bằng nhau, nên chu vi hình thoi bằng độ dài một cạnh nhân với $4$.

Chu vi hình thoi $ABCD$ là:
$$9\times4=36\ \text{(cm)}.$$

Vậy chu vi hình thoi $ABCD$ là $36$ cm.

**Đáp số.** $36$ cm.
:::

:::exercise
Hình chữ nhật có phải là hình bình hành không? Vì sao?

::hint
**Kiến thức:** hình bình hành là tứ giác có hai cặp cạnh đối diện song song.

**Gợi ý các bước:**
1. Các cạnh đối diện của hình chữ nhật có song song từng đôi một không?
2. So sánh với định nghĩa hình bình hành.

::solution
Hình bình hành là tứ giác có hai cặp cạnh đối diện song song.

Hình chữ nhật là tứ giác có hai cặp cạnh đối diện song song.

Như vậy hình chữ nhật có đủ đặc điểm của hình bình hành.

Vậy hình chữ nhật là hình bình hành, vì nó là tứ giác có hai cặp cạnh đối diện song song.

**Đáp số.** Có.
:::

:::exercise
Em hãy nhớ lại bài hai đường thẳng song song. Trên giấy kẻ ô vuông, vẽ đoạn $AB$ nằm ngang dài $5$ ô. Từ $A$ đi sang phải $2$ ô rồi lên $3$ ô để đến $D$. Từ $B$ làm tương tự để đến $C$. Nối $D$ với $C$. Tứ giác $ABCD$ là hình gì? Vì sao?

::hint
**Kiến thức:** hai đoạn thẳng cùng nằm ngang thì song song.

**Gợi ý các bước:**
1. $AB$ và $DC$ có cùng nằm ngang không?
2. So sánh $AD$ và $BC$. Hai đoạn có cùng hướng và cùng độ dài không?

::solution
Đoạn $DC$ nằm ngang và dài $5$ ô như $AB$, nên $AB\parallel DC$. Hai cạnh $AD$ và $BC$ cùng "sang phải $2$ ô, lên $3$ ô", nên $AD\parallel BC$.

Tứ giác $ABCD$ có hai cặp cạnh đối diện song song. Vậy $ABCD$ là hình bình hành.

**Đáp số.** Hình bình hành.
:::

:::exercise
Một mảnh vườn hình bình hành có hai cạnh kề dài $18$ m và $12$ m. Người ta làm hàng rào quanh mảnh vườn và để chừa một cổng rộng $3$ m. Hàng rào dài bao nhiêu mét?

::hint
**Kiến thức:** chu vi hình bình hành $=(a+b)\times2$.

**Gợi ý các bước:**
1. Đề cho biết gì? Hai cạnh kề $18$ m và $12$ m, cổng rộng $3$ m. Đề hỏi gì? Độ dài hàng rào.
2. Tính chu vi cả vườn trước.
3. Trừ đi chỗ làm cổng.

::solution
Bài giải

Hình bình hành có hai cặp cạnh đối diện bằng nhau, nên chu vi mảnh vườn bằng tổng hai cạnh kề nhân với $2$. Chu vi mảnh vườn là:
$$(18+12)\times2=60\ \text{(m)}.$$

Người ta chừa một cổng rộng $3$ m không làm hàng rào, nên độ dài hàng rào là:
$$60-3=57\ \text{(m)}.$$

Vậy hàng rào dài $57$ m.

**Đáp số.** $57$ m.
:::

:::exercise
Người ta viền xung quanh mỗi viên gạch hình thoi cạnh $20$ cm bằng một dải nẹp. Cần bao nhiêu mét nẹp để viền $5$ viên gạch như vậy?

::hint
**Kiến thức:** $P=a\times4$; $1\ \text{m}=100\ \text{cm}$.

**Gợi ý các bước:**
1. Tính chu vi một viên gạch.
2. Nhân với $5$ rồi đổi từ xăng-ti-mét sang mét.

::solution
Bài giải

Hình thoi có bốn cạnh bằng nhau. Chu vi một viên gạch là:
$$20\times4=80\ \text{(cm)}.$$

Độ dài nẹp để viền $5$ viên gạch là:
$$80\times5=400\ \text{(cm)}.$$

Đổi $400$ cm $=4$ m (vì $100$ cm $=1$ m).

Vậy cần $4$ m nẹp để viền $5$ viên gạch.

**Đáp số.** $4$ m.
:::

:::exercise
Hình thoi $ABCD$ có $AB=6$ cm. Hình bình hành $MNPQ$ có $MN=8$ cm và chu vi bằng chu vi hình thoi $ABCD$. Tính $NP$.

::hint
**Kiến thức:** chu vi hình thoi $=a\times4$; nửa chu vi hình bình hành $=MN+NP$.

**Gợi ý các bước:**
1. Từ chu vi hình thoi $ABCD$, em biết chu vi hình nào nữa?
2. Tính nửa chu vi hình bình hành, rồi trừ đi $MN$.

::solution
Bài giải

Hình thoi có bốn cạnh bằng nhau. Chu vi hình thoi $ABCD$ là:
$$6\times4=24\ \text{(cm)}.$$

Chu vi hình bình hành $MNPQ$ bằng chu vi hình thoi $ABCD$, tức là $24$ cm. Nửa chu vi hình bình hành $MNPQ$, cũng là tổng hai cạnh kề $MN$ và $NP$, là:
$$24:2=12\ \text{(cm)}.$$

Độ dài cạnh $NP$ là:
$$12-8=4\ \text{(cm)}.$$

Vậy $NP=4$ cm.

**Đáp số.** $NP=4$ cm.
:::

:::exercise Thử thách
Một hình bình hành có chu vi $36$ cm, hai cạnh kề hơn kém nhau $4$ cm. Tính độ dài hai cạnh kề của hình bình hành đó.

::hint
**Kiến thức:** nửa chu vi bằng tổng hai cạnh kề; bài toán tìm hai số khi biết tổng và hiệu.

**Gợi ý các bước:**
1. Chia đôi chu vi để tìm tổng hai cạnh kề.
2. Số lớn $=$ (tổng $+$ hiệu) $:\,2$.
3. Thử lại bằng cách tính chu vi.

::solution
Bài giải

Nửa chu vi hình bình hành chính là tổng độ dài hai cạnh kề. Tổng hai cạnh kề là:
$$36:2=18\ \text{(cm)}.$$

Hai cạnh kề hơn kém nhau $4$ cm. Ta có bài toán tìm hai số khi biết tổng và hiệu.

Cạnh dài là:
$$(18+4):2=11\ \text{(cm)}.$$

Cạnh ngắn là:
$$11-4=7\ \text{(cm)}.$$

**Thử lại.** $(11+7)\times2=36$. Đúng.

Vậy hai cạnh kề của hình bình hành dài $11$ cm và $7$ cm.

**Đáp số.** $11$ cm và $7$ cm.
:::

## Kiểm tra mini

:::quiz
::mc NB
Hình bình hành là tứ giác có
A. hai cặp cạnh đối diện song song.
B. bốn góc vuông.
C. bốn cạnh bằng nhau.
D. một cặp cạnh vuông góc.
::key A
Đây là định nghĩa hình bình hành. Phương án C là hình thoi, phương án B là hình chữ nhật.

::mc TH
Hình bình hành $ABCD$ có $AB=7$ cm, $BC=4$ cm. Chu vi của hình bình hành là
A. $11$ cm.
B. $22$ cm.
C. $28$ cm.
D. $14$ cm.
::key B
$(7+4)\times2=22$ (cm). Phương án A quên nhân $2$; phương án C là $7\times4$; phương án D là $7\times2$.

::mc TH
Hình thoi có cạnh $12$ cm. Chu vi của hình thoi là
A. $24$ cm.
B. $36$ cm.
C. $48$ cm.
D. $144$ cm.
::key C
$12\times4=48$ (cm). Phương án A là $12\times2$, phương án B là $12\times3$, phương án D là $12\times12$.

::mc TH
Khẳng định nào sau đây đúng?
A. Hình bình hành có bốn cạnh bằng nhau.
B. Hình thoi có các cạnh đối diện không song song.
C. Hình bình hành có bốn góc vuông.
D. Hình thoi là hình bình hành.
::key D
Hình thoi có hai cặp cạnh đối diện song song nên là hình bình hành. Các phương án A, C, B không đúng với mọi hình bình hành hoặc hình thoi.

::tf TH NB TH NB
Em xét hình thoi $ABCD$ có cạnh $8$ cm.
a) $BC=5$ cm.
b) $AB\parallel DC$.
c) Chu vi hình thoi là $32$ cm.
d) $AD\parallel BC$.
::key S Đ Đ Đ
a) Sai: hình thoi có bốn cạnh bằng nhau nên $BC=8$ cm. b) Đúng: hai cạnh đối diện song song. c) Đúng: $8\times4=32$ (cm). d) Đúng: $AD$ và $BC$ là hai cạnh đối diện.

::sa VD
Hình thoi có chu vi $52$ cm. Mỗi cạnh của hình thoi dài bao nhiêu xăng-ti-mét?
::key 13
$52:4=13$ (cm).

::sa VD
Hình bình hành có chu vi $38$ cm và một cạnh dài $11$ cm. Cạnh kề với nó dài bao nhiêu xăng-ti-mét?
::key 8
Nửa chu vi là $38:2=19$ (cm). Cạnh kề dài $19-11=8$ (cm).

::sa TH
Lan làm $3$ chiếc diều hình thoi, mỗi cạnh dài $45$ cm. Lan dán dây viền kín các cạnh của cả ba chiếc diều. Hỏi Lan cần bao nhiêu xăng-ti-mét dây viền?
::key 540
Hình thoi có $4$ cạnh bằng nhau nên mỗi chiếc diều cần $45\times4=180$ (cm). Ba chiếc diều cần $180\times3=540$ (cm).
:::
