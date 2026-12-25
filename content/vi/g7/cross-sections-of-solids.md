---
title: Mặt cắt của hình lăng trụ và hình chóp (mở rộng)
description: Bạn tìm hiểu hình phẳng nào hiện ra khi cắt hình hộp chữ nhật, hình lập phương hay hình chóp đáy chữ nhật theo phương song song, vuông góc hoặc xiên.
minutes: 25
---

:::goals
- Mô tả được mặt cắt khi cắt hình hộp chữ nhật, hình lập phương song song với mặt đáy, vuông góc với mặt đáy hoặc cắt xiên.
- Mô tả được mặt cắt của hình chóp có đáy là hình chữ nhật và tính diện tích mặt cắt trong những trường hợp đơn giản.
- Giải thích có lí do vì sao mặt cắt của hình lập phương có thể là tam giác hay lục giác, nhưng không bao giờ là hình tròn hay hình bảy cạnh.
:::

Bạn thử nhớ lại lần gần nhất thấy ai đó cắt một ổ bánh mì gối. Lát bánh nào rơi xuống thớt cũng có mặt cắt là một hình chữ nhật giống hệt nhau. Đó là vì con dao đi thẳng xuống, cắt ngang ổ bánh. Còn khi chỉ cắt vát một góc của khối phô mai, mặt cắt mới lộ ra lại là một tam giác nhỏ xinh. Vẫn là một khối hình như thế, nhưng hướng của con dao đã làm mặt cắt đổi khác. Vậy một nhát cắt thẳng có thể tạo ra những hình phẳng nào, và có hình nào nó không bao giờ tạo ra được?

Nhiều nước dạy chủ đề này ở lớp 7; ở Hoa Kỳ, nó nằm trong bộ chuẩn Common Core. Vì thế, đây là một bước học thêm rất đáng giá sau bài [hình hộp chữ nhật và hình lăng trụ đứng](lesson:g7-cuboids-and-cubes).

## Mặt cắt là gì

### Khám phá: ba nhát cắt qua một ổ bánh mì

Lấy một ổ bánh mì có dạng hình hộp chữ nhật, dài $24$ cm, rộng $12$ cm, cao $10$ cm, rồi mỗi lần cắt, bạn nhìn kĩ mặt cắt.

- Cắt thẳng xuống, ngang qua ổ bánh như khi thái từng lát, ta được hình chữ nhật $12$ cm $\times$ $10$ cm, giống hệt mặt đầu của ổ bánh.
- Cắt phẳng qua giữa ổ, như khi xẻ đôi để làm một chiếc bánh kẹp thật to, ta được hình chữ nhật $24$ cm $\times$ $12$ cm, giống hệt mặt đáy.
- Cắt thẳng xuống dọc theo cả chiều dài, ta được hình chữ nhật $24$ cm $\times$ $10$ cm.

Cả ba mặt cắt đều là hình chữ nhật, nhưng là ba hình chữ nhật khác nhau. Trước khi đọc tiếp, bạn thử tự hỏi: liệu có nhát cắt thẳng nào làm mặt cắt của ổ bánh này không còn là hình chữ nhật không?

:::definition Mặt cắt
Khi một nhát cắt phẳng (một mặt phẳng) đi qua một khối hình, hình phẳng hiện ra trên chỗ vừa cắt được gọi là **mặt cắt**, hay gọn hơn là **lát cắt**, của khối hình đó.

Nhát cắt có thể **song song với mặt đáy**, **vuông góc với mặt đáy** (cắt thẳng xuống) hoặc **cắt xiên**.
:::

**Vì sao các cạnh của mặt cắt đều thẳng?** Các mặt của hình lăng trụ hay hình chóp đều phẳng. Một nhát cắt phẳng gặp một mặt phẳng theo một đoạn thẳng, nên mỗi cạnh của mặt cắt nằm trên một mặt của khối hình. Chính điều giản dị này sẽ cho ta biết hình nào có thể xuất hiện.

## Cắt hình hộp chữ nhật và hình lập phương

Khi nhát cắt song song với mặt đáy, mọi điểm của mặt cắt đều ở cùng một độ cao. Mà ở độ cao nào, hình hộp chữ nhật cũng giống hệt mặt đáy, nên mặt cắt là một hình chữ nhật **bằng mặt đáy**.

Khi nhát cắt vuông góc với mặt đáy, nó cắt mặt đáy theo một đoạn thẳng rồi đi thẳng lên suốt chiều cao. Do đó mặt cắt là một **hình chữ nhật** có chiều cao bằng chiều cao của hình hộp.

:::diagram Cắt hình hộp chữ nhật song song với mặt đáy: mặt cắt là hình chữ nhật bằng mặt đáy
alt: Hình hộp chữ nhật vẽ theo phép chiếu xiên, có một mặt cắt nằm ngang ở lưng chừng; mặt cắt là hình chữ nhật, các cạnh bị khuất vẽ nét đứt
point A 0,0 below-left
point B 4,0 below-right
point C 5.2,1.4 right
point D 1.2,1.4 above-left
point A' 0,2.5 left
point B' 4,2.5 above
point C' 5.2,3.9 above-right
point D' 1.2,3.9 above
point E 0,1.25 ""
point F 4,1.25 ""
point G 5.2,2.65 ""
point H 1.2,2.65 ""
segment A B
segment B C
segment C D dashed
segment D A dashed
segment A' B'
segment B' C'
segment C' D'
segment D' A'
segment A A'
segment B B'
segment C C'
segment D D' dashed
segment E F
segment F G
segment G H dashed
segment H E dashed
:::

Cắt xiên thì mặt cắt phong phú hơn nhiều, và ví dụ sau đây cho bạn thấy hai hình hay gặp nhất.

:::example Hai nhát cắt xiên qua khối phô mai
Một khối phô mai có dạng hình hộp chữ nhật $ABCD.A'B'C'D'$. Mô tả mặt cắt trong mỗi trường hợp sau:

a) Nhát dao cắt vát góc ở đỉnh $A$, cắt qua ba cạnh $AB$, $AD$ và $AA'$;

b) Nhát dao đi qua cạnh trên $A'B'$ và cạnh đáy $DC$ ở phía sau.

**Lời giải.** a) Nhát cắt chỉ gặp đúng ba mặt, là ba mặt chung đỉnh $A$. Mỗi mặt cho một cạnh thẳng, nên mặt cắt có $3$ cạnh.

Vậy mặt cắt là một tam giác.

b) Mặt cắt là tứ giác $A'B'CD$. Ta có $A'B'$ song song và bằng $DC$ (hai cạnh đối nhau của hình hộp). Cạnh $B'C$ nằm trên mặt bên phải, mà mặt này vuông góc với cạnh $A'B'$, nên góc tại $B'$ là góc vuông.

Vậy mặt cắt là một hình chữ nhật. Cạnh $B'C$ của nó là đường chéo của mặt bên phải, nên dài hơn chiều cao của hình hộp.
:::

Hình lập phương là hình hộp chữ nhật có các mặt đều là những hình vuông bằng nhau, nên mọi điều ở trên vẫn đúng. Mặt cắt song song với một mặt là hình vuông bằng các mặt. Hình lập phương còn có hai mặt cắt bất ngờ, mà ví dụ cuối bài sẽ cùng bạn xem thật kĩ.

:::warning Mặt cắt không phải lúc nào cũng giống hình một mặt
- **Sai:** "Hình lập phương có các mặt là hình vuông, nên mọi mặt cắt của nó đều là hình vuông." **Vì sao sai?** Một nhát cắt xiên có thể cắt qua ba, bốn, năm hoặc sáu mặt. **Đúng là:** mặt cắt của hình lập phương có thể là tam giác, hình chữ nhật không phải hình vuông, lục giác và nhiều hình khác.
- **Sai:** "Nếu cắt khéo, mặt cắt có thể là hình tròn." **Vì sao sai?** Mỗi cạnh của mặt cắt nằm trên một mặt phẳng, nên các cạnh đều thẳng. **Đúng là:** hình lăng trụ hay hình chóp không bao giờ có mặt cắt là hình tròn.
:::

## Cắt hình chóp có đáy là hình chữ nhật

Ở đây hình chóp có đáy là hình chữ nhật, và đỉnh nằm ngay phía trên tâm của đáy. Bạn cứ hình dung một mô hình nặn bằng đất sét. Bạn sẽ học kĩ về hình chóp ở [lớp 8](lesson:regular-triangular-pyramids); bây giờ ta chỉ ngắm các mặt cắt của nó.

- **Song song với mặt đáy:** mặt cắt là một **hình chữ nhật nhỏ hơn, có cùng hình dạng với mặt đáy**. Nhát cắt càng gần đỉnh thì hình chữ nhật càng nhỏ. Cắt đúng ở lưng chừng chiều cao thì mỗi cạnh của mặt cắt bằng một nửa cạnh tương ứng của mặt đáy.
- **Vuông góc với mặt đáy và đi qua đỉnh:** mặt cắt là một **tam giác**, có đỉnh trên cùng chính là đỉnh hình chóp.
- **Vuông góc với mặt đáy, song song với một cạnh đáy nhưng không đi qua đỉnh:** mặt cắt là một **hình thang**. Cạnh dưới nằm trên mặt đáy, còn cạnh trên ngắn hơn vì hình chóp thu hẹp dần khi lên cao.
- **Cắt xiên:** xuất hiện thêm các hình khác. Chẳng hạn, nhát cắt xiên đi qua một cạnh đáy và cắt mặt bên đối diện cho ta một hình thang.

:::diagram Cắt hình chóp thẳng xuống qua đỉnh: mặt cắt là tam giác
alt: Hình chóp có đáy là hình chữ nhật vẽ theo phép chiếu xiên, có một mặt cắt thẳng đứng đi qua đỉnh là một tam giác; các nét khuất vẽ nét đứt
point A 0,0 below-left
point B 4,0 below-right
point C 5.2,1.4 right
point D 1.2,1.4 above-left
point S 2.6,5 above
point M 0.6,0.7 left
point N 4.6,0.7 right
segment A B
segment B C
segment C D dashed
segment D A dashed
segment S A
segment S B
segment S C
segment S D dashed
segment M N dashed
segment S M dashed
segment S N
:::

Trong hình, $M$ và $N$ là trung điểm của $AD$ và $BC$, nên nhát cắt chạy song song với $AB$ qua tâm của đáy. Cạnh đáy $MN$ của tam giác $SMN$ dài bằng $AB$, còn chiều cao của tam giác chính là chiều cao của hình chóp.

:::example Hình chóp bằng đất sét
Một hình chóp bằng đất sét có đáy là hình chữ nhật $8$ cm $\times$ $6$ cm, đỉnh nằm phía trên tâm đáy và cách đáy $10$ cm.

a) Cắt hình chóp song song với mặt đáy, ở lưng chừng chiều cao. Mô tả mặt cắt và tính diện tích của nó.

b) Cắt hình chóp thẳng xuống qua đỉnh, song song với các cạnh $8$ cm. Mô tả mặt cắt và tính diện tích của nó.

**Lời giải.** a) Nhát cắt song song với mặt đáy cho ta một hình chữ nhật có cùng hình dạng với đáy. Ở lưng chừng chiều cao, các cạnh của nó bằng một nửa của $8$ cm và $6$ cm, tức là $4$ cm và $3$ cm. Diện tích của nó là
$$4\cdot3=12\ (\text{cm}^2).$$

Vậy mặt cắt là hình chữ nhật $4$ cm $\times$ $3$ cm, có diện tích $12\ \text{cm}^2$.

b) Nhát cắt thẳng xuống qua đỉnh cho ta một tam giác. Cạnh đáy của tam giác là đoạn $MN$ đi qua tâm của đáy và song song với các cạnh $8$ cm, nên $MN=8$ cm. Chiều cao của tam giác bằng chiều cao của hình chóp, là $10$ cm. Diện tích tam giác là
$$\frac{8\cdot10}{2}=40\ (\text{cm}^2).$$

Vậy mặt cắt là tam giác có cạnh đáy $8$ cm, chiều cao $10$ cm và diện tích $40\ \text{cm}^2$.
:::

Bạn để ý ở câu a): diện tích mặt cắt là $12\ \text{cm}^2$, trong khi mặt đáy có diện tích $8\cdot6=48\ \text{cm}^2$. Khi cả hai cạnh cùng giảm một nửa, diện tích giảm đi $4$ lần chứ không phải $2$ lần. Đây đúng là chỗ nhiều bạn hay vấp.

## Hai mặt cắt bất ngờ của hình lập phương

Ví dụ cuối cần suy nghĩ kĩ hơn một chút, nên mình cùng đi đủ bốn bước.

:::example Khối thạch hình lập phương
Một khối thạch có dạng hình lập phương $ABCD.A'B'C'D'$ được cắt bằng một con dao dài.

a) Nhát cắt đi qua ba đỉnh $B$, $D$ và $A'$. Mô tả mặt cắt.

b) Nhát cắt đi qua trung điểm của sáu cạnh $BC$, $CD$, $DD'$, $D'A'$, $A'B'$ và $B'B$. Mô tả mặt cắt.

**Lời giải.**

*Hiểu đề.* Ta cần biết mỗi mặt cắt có bao nhiêu cạnh và các cạnh có bằng nhau không.

*Tìm cách giải.* Mỗi cạnh của mặt cắt nằm trên một mặt của hình lập phương. Ta tìm cạnh nằm trên từng mặt mà nhát cắt đi qua rồi so sánh độ dài.

*Giải.* a) Các cạnh của tam giác $BDA'$ là $BD$, $DA'$ và $A'B$. Mỗi cạnh là đường chéo của một mặt hình lập phương: $BD$ của mặt $ABCD$, $DA'$ của mặt $ADD'A'$, $A'B$ của mặt $ABB'A'$. Các mặt là những hình vuông bằng nhau nên các đường chéo bằng nhau. Do đó $BD=DA'=A'B$.

Vậy mặt cắt là một tam giác đều.

b) Nhát cắt đi qua sáu mặt, mỗi mặt cho một cạnh, nên mặt cắt là một lục giác. Trên mặt đáy, cạnh của mặt cắt nối trung điểm của $BC$ và $CD$; nó cắt ra ở góc $C$ một tam giác vuông có hai cạnh góc vuông đều bằng nửa cạnh hình lập phương. Điều này lặp lại ở một góc của mỗi mặt trong sáu mặt. Sáu tam giác vuông này bằng nhau (c.g.c), nên sáu cạnh của lục giác bằng nhau.

Vậy mặt cắt là một lục giác có sáu cạnh bằng nhau. Thật ra các góc của nó cũng bằng nhau, nên đó là một lục giác đều.

*Nhìn lại.* Mặt cắt của hình lập phương có thể có $7$ cạnh không? Không, vì hình lập phương chỉ có $6$ mặt và mỗi mặt cho nhiều nhất một cạnh. Lục giác là mặt cắt có nhiều cạnh nhất.
:::

:::diagram Cắt hình lập phương qua trung điểm của sáu cạnh: mặt cắt là lục giác
alt: Hình lập phương vẽ theo phép chiếu xiên, có một mặt cắt xiên đi qua trung điểm của sáu cạnh tạo thành một lục giác; các cạnh khuất của lục giác vẽ nét đứt
point A 0,0 below-left
point B 3,0 below-right
point C 4.2,1.4 right
point D 1.2,1.4 above-left
point A' 0,3 left
point B' 3,3 above
point C' 4.2,4.4 above-right
point D' 1.2,4.4 above
point P 3.6,0.7 ""
point Q 2.7,1.4 ""
point R 1.2,2.9 ""
point T 0.6,3.7 ""
point U 1.5,3 ""
point V 3,1.5 ""
segment A B
segment B C
segment C D dashed
segment D A dashed
segment A' B'
segment B' C'
segment C' D'
segment D' A'
segment A A'
segment B B'
segment C C'
segment D D' dashed
segment P Q dashed
segment Q R dashed
segment R T dashed
segment T U
segment U V
segment V P
:::

Vì sao lập luận cạnh – góc – cạnh dùng được ở đây? Bạn đã gặp nó trong bài [hai tam giác bằng nhau](lesson:congruence-sas-asa): hai tam giác vuông có hai cạnh góc vuông đều bằng nửa cạnh hình lập phương thì có hai cặp cạnh bằng nhau và góc vuông xen giữa.

**Kết nối.** Mặt cắt là chiếc cầu nối giữa hình phẳng và hình khối. Công thức "thể tích bằng diện tích đáy nhân chiều cao" ở bài trước thật ra cũng là một câu chuyện về mặt cắt: mọi mặt cắt của hình lăng trụ song song với đáy đều có cùng diện tích. Xếp chồng các lát mỏng ấy lên nhau, ta được thể tích. Các kĩ sư, các bác sĩ khi đọc ảnh chụp cắt lớp và các kiến trúc sư đều quen nghĩ theo từng lát cắt như vậy.

## Thuật ngữ

:::terms
- mặt cắt (lát cắt) | cross-section (slice)
- mặt phẳng | plane
- song song với mặt đáy | parallel to the base
- vuông góc với mặt đáy | perpendicular to the base
- hình hộp chữ nhật | cuboid
- hình lập phương | cube
- hình chóp | pyramid
- đỉnh (của hình chóp) | apex
- hình thang | trapezium
- tam giác đều | equilateral triangle
- lục giác đều | regular hexagon
:::

## Tóm tắt

- Hình hộp chữ nhật: cắt song song với mặt đáy được hình chữ nhật bằng mặt đáy; cắt vuông góc với mặt đáy được hình chữ nhật cao bằng hình hộp; cắt xiên có thể được tam giác, hình chữ nhật và các hình khác.
- Hình lập phương: cắt song song với một mặt được hình vuông bằng mặt đó; cắt qua $B$, $D$, $A'$ được tam giác đều; cắt qua trung điểm của sáu cạnh được lục giác đều.
- Hình chóp đáy chữ nhật: cắt song song với mặt đáy được hình chữ nhật nhỏ hơn, cùng hình dạng (ở lưng chừng: cạnh bằng một nửa, diện tích bằng một phần tư); cắt thẳng xuống qua đỉnh được tam giác; cắt thẳng xuống, song song với một cạnh đáy mà không qua đỉnh được hình thang.
- Mỗi cạnh của mặt cắt nằm trên một mặt của khối hình, nên các cạnh đều thẳng và số cạnh không vượt quá số mặt.

Lần tới gặp một khối hình mới, bạn hãy hình dung con dao trước, rồi tự hỏi nó cắt qua những mặt nào. Đếm được số mặt ấy, bạn sẽ biết ngay mặt cắt có bao nhiêu cạnh.

## Luyện tập

Trước khi gọi tên một hình, bạn thử hình dung con dao và những mặt mà nó đi qua nhé.

:::exercise
Một ổ bánh mì có dạng hình hộp chữ nhật dài $20$ cm, rộng $10$ cm, cao $8$ cm. Người ta thái ổ bánh thành từng lát bằng những nhát cắt thẳng xuống, ngang qua chiều dài. Mô tả mặt cắt của mỗi lát và tính diện tích của nó.

::hint
**Kiến thức:** nhát cắt vuông góc với mặt đáy và song song với mặt đầu ổ bánh cho ta hình chữ nhật bằng mặt đầu.

**Gợi ý các bước:**
1. Tìm hai kích thước của mặt đầu ổ bánh.
2. Nhân hai kích thước ấy.

::solution
Mỗi nhát cắt vuông góc với mặt đáy và song song với mặt đầu của ổ bánh. Do đó mặt cắt của mỗi lát là hình chữ nhật bằng mặt đầu, rộng $10$ cm và cao $8$ cm.

Diện tích của nó là
$$10\cdot8=80\ (\text{cm}^2).$$

Vậy mỗi lát bánh có mặt cắt là hình chữ nhật $10$ cm $\times$ $8$ cm, diện tích $80\ \text{cm}^2$.

**Đáp số.** Hình chữ nhật $10$ cm $\times$ $8$ cm; $80\ \text{cm}^2$.
:::

:::exercise
Một chiếc bánh sinh nhật có dạng hình hộp chữ nhật dài $24$ cm, rộng $16$ cm, cao $6$ cm. Để phết thêm một lớp kem, người thợ cắt phẳng bánh thành hai tầng, song song với mặt đáy. Tính diện tích mặt cắt.

::hint
**Kiến thức:** nhát cắt song song với mặt đáy của hình hộp chữ nhật cho ta hình chữ nhật bằng mặt đáy.

**Gợi ý các bước:**
1. Gọi tên hình của mặt cắt.
2. Tính diện tích từ chiều dài và chiều rộng.

::solution
Nhát cắt song song với mặt đáy, nên mặt cắt là hình chữ nhật bằng mặt đáy: dài $24$ cm và rộng $16$ cm.

Diện tích của nó là
$$24\cdot16=384\ (\text{cm}^2).$$

Vậy mặt cắt có diện tích $384\ \text{cm}^2$.

**Đáp số.** $384\ \text{cm}^2$.
:::

:::exercise
Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh $6$ cm.

a) Mô tả mặt cắt song song với mặt $ABCD$ và tính diện tích của nó.

b) Cắt hình lập phương qua hai cạnh đối nhau $AA'$ và $CC'$. Giải thích vì sao mặt cắt $ACC'A'$ là hình chữ nhật nhưng không phải hình vuông.

::hint
**Kiến thức:** mặt cắt song song với một mặt của hình lập phương là hình vuông bằng các mặt; trong một tam giác, cạnh đối diện với góc lớn nhất là cạnh dài nhất (bài [quan hệ giữa góc và cạnh đối diện](lesson:angles-and-opposite-sides)).

**Gợi ý các bước:**
1. Ở câu a), dùng mặt của hình lập phương.
2. Ở câu b), so sánh $AC$ với $AA'$ bằng cách xét tam giác $ABC$.

::solution
a) Nhát cắt song song với một mặt cho ta hình vuông bằng mặt đó, có cạnh $6$ cm. Diện tích của nó là
$$6\cdot6=36\ (\text{cm}^2).$$

b) Nhát cắt vuông góc với mặt đáy $ABCD$, nên mặt cắt $ACC'A'$ là hình chữ nhật có hai cạnh là $AC$ và $AA'$.

Xét tam giác $ABC$ có góc $B$ vuông, nên góc $B$ là góc lớn nhất. Do đó cạnh $AC$ đối diện với nó dài hơn $AB$. Vì $AB=AA'=6$ cm nên $AC>AA'$.

Vậy ở câu a) mặt cắt là hình vuông có diện tích $36\ \text{cm}^2$, còn ở câu b) mặt cắt là hình chữ nhật có hai cạnh không bằng nhau, nên không phải hình vuông.

**Đáp số.** a) Hình vuông, $36\ \text{cm}^2$. b) Hình chữ nhật có $AC>AA'$.
:::

:::exercise
Một hình chóp có đáy là hình chữ nhật $10$ cm $\times$ $8$ cm, đỉnh nằm phía trên tâm đáy và cách đáy $12$ cm. Cắt hình chóp thẳng xuống qua đỉnh, song song với các cạnh $10$ cm. Mô tả mặt cắt và tính diện tích của nó.

::hint
**Kiến thức:** nhát cắt vuông góc với mặt đáy và đi qua đỉnh cho ta một tam giác; cạnh đáy của tam giác đi qua tâm của đáy.

**Gợi ý các bước:**
1. Tìm cạnh đáy của tam giác.
2. Tìm chiều cao, rồi tính diện tích.

::solution
Nhát cắt vuông góc với mặt đáy và đi qua đỉnh, nên mặt cắt là một tam giác.

Cạnh đáy của tam giác đi qua tâm của đáy và song song với các cạnh $10$ cm, nên dài $10$ cm. Chiều cao của tam giác bằng chiều cao của hình chóp, là $12$ cm.

Diện tích tam giác là
$$\frac{10\cdot12}{2}=60\ (\text{cm}^2).$$

Vậy mặt cắt là một tam giác có diện tích $60\ \text{cm}^2$.

**Đáp số.** Tam giác; $60\ \text{cm}^2$.
:::

:::exercise
Hình nào dưới đây có thể là mặt cắt của hình lập phương? Nêu lí do cho từng trường hợp.

a) Một tam giác đều.

b) Một hình chữ nhật không phải hình vuông.

c) Một hình tròn.

d) Một hình có $7$ cạnh.

::hint
**Kiến thức:** mỗi cạnh của mặt cắt nằm trên một mặt; hình lập phương có $6$ mặt phẳng.

**Gợi ý các bước:**
1. Nhớ lại các mặt cắt đã gặp trong bài.
2. Ở câu c) và d), nghĩ xem nhát cắt có thể đi qua những mặt nào.

::solution
a) Có thể. Nhát cắt qua $B$, $D$ và $A'$ cho ta một tam giác có các cạnh là đường chéo của ba mặt bằng nhau, nên đó là tam giác đều.

b) Có thể. Nhát cắt qua hai cạnh đối nhau $AA'$ và $CC'$ cho ta hình chữ nhật có hai cạnh là $AA'$ và $AC$, mà $AC>AA'$.

c) Không thể. Mỗi cạnh của mặt cắt nằm trên một mặt phẳng, nên các cạnh là đoạn thẳng chứ không phải đường cong.

d) Không thể. Hình lập phương có $6$ mặt và mỗi mặt cho nhiều nhất một cạnh, nên mặt cắt có nhiều nhất $6$ cạnh.

Vậy a) và b) có thể xảy ra, còn c) và d) thì không.

**Đáp số.** a) Có; b) có; c) không; d) không.
:::

:::exercise
Giả sử một hình chóp bằng đất sét có đáy là hình chữ nhật $8$ cm $\times$ $6$ cm và chiều cao $10$ cm. Người ta cắt nó thẳng xuống, song song với các cạnh $8$ cm, nhưng không đi qua đỉnh. Mặt cắt có cạnh dưới dài $8$ cm, cạnh trên dài $4$ cm song song với cạnh dưới, và chiều cao $5$ cm.

a) Giải thích vì sao mặt cắt không phải là tam giác.

b) Gọi tên hình của mặt cắt và tính diện tích của nó.

::hint
**Kiến thức:** diện tích hình thang bằng $\dfrac{(a+b)\cdot h}{2}$.

**Gợi ý các bước:**
1. Xét xem nhát cắt có đi tới đỉnh không.
2. Dùng hai cạnh song song và chiều cao.

::solution
a) Với nhát cắt thẳng xuống và song song với các cạnh đáy, mặt cắt chỉ có thể nhọn lại ở trên cùng tại đỉnh. Đỉnh là điểm cao nhất duy nhất của hình chóp. Nhát cắt này không đi qua đỉnh, nên phía trên mặt cắt dừng lại ở một cạnh dài $4$ cm. Do đó mặt cắt có $4$ cạnh chứ không phải $3$.

b) Mặt cắt có hai cạnh song song dài $8$ cm và $4$ cm, nên là hình thang. Diện tích của nó là
$$\frac{(8+4)\cdot5}{2}=\frac{12\cdot5}{2}=30\ (\text{cm}^2).$$

Vậy mặt cắt là hình thang có diện tích $30\ \text{cm}^2$.

**Đáp số.** a) Nhát cắt không qua đỉnh. b) Hình thang; $30\ \text{cm}^2$.
:::

:::exercise
Bạn hãy nhớ lại thể tích hình hộp chữ nhật ở bài trước. Ổ bánh mì ở bài tập đầu tiên, dài $20$ cm, rộng $10$ cm, cao $8$ cm, được thái thành $20$ lát, mỗi lát dày $1$ cm. Tính thể tích của một lát và của tất cả các lát. So sánh với thể tích của ổ bánh.

::hint
**Kiến thức:** mỗi lát là một hình hộp chữ nhật mỏng $10$ cm $\times$ $8$ cm $\times$ $1$ cm; $V=abc$.

**Gợi ý các bước:**
1. Tính thể tích một lát.
2. Nhân với $20$ rồi so sánh với $20\cdot10\cdot8$.

::solution
Mỗi lát bánh là hình hộp chữ nhật có ba kích thước $10$ cm, $8$ cm và $1$ cm. Thể tích của một lát là
$$10\cdot8\cdot1=80\ (\text{cm}^3).$$

Thể tích của cả $20$ lát là $20\cdot80=1600\ (\text{cm}^3)$.

Thể tích của ổ bánh là $20\cdot10\cdot8=1600\ (\text{cm}^3)$, đúng bằng số trên.

Vậy một lát có thể tích $80\ \text{cm}^3$, còn tất cả các lát có thể tích $1600\ \text{cm}^3$, bằng thể tích của ổ bánh.

**Đáp số.** $80\ \text{cm}^3$; $1600\ \text{cm}^3$, bằng thể tích ổ bánh.
:::

:::exercise Thử thách
Một hình chóp có đáy là hình chữ nhật $10$ cm $\times$ $8$ cm và chiều cao $12$ cm. Cắt hình chóp song song với mặt đáy, ở lưng chừng chiều cao. Minh nói: "Nhát cắt ở lưng chừng thì diện tích mặt cắt bằng một nửa diện tích mặt đáy." Minh nói đúng không?

::hint
**Kiến thức:** ở lưng chừng chiều cao, mặt cắt là hình chữ nhật có các cạnh bằng một nửa các cạnh của đáy.

**Gợi ý các bước:**
1. Tìm các cạnh và diện tích của mặt cắt.
2. So sánh với diện tích mặt đáy.

::solution
Nhát cắt song song với mặt đáy và ở lưng chừng chiều cao. Do đó mặt cắt là hình chữ nhật có các cạnh bằng một nửa của $10$ cm và $8$ cm, tức là $5$ cm và $4$ cm.

Diện tích mặt cắt là $5\cdot4=20\ (\text{cm}^2)$. Diện tích mặt đáy là $10\cdot8=80\ (\text{cm}^2)$, một nửa của nó là $40\ \text{cm}^2$.

Vì $20=\dfrac{80}{4}$ nên diện tích mặt cắt bằng một phần tư diện tích mặt đáy: cả hai cạnh đều giảm một nửa, nên diện tích giảm $2\cdot2=4$ lần.

Vậy Minh nói chưa đúng: mặt cắt có diện tích $20\ \text{cm}^2$, bằng một phần tư diện tích mặt đáy.

**Đáp số.** Không đúng; diện tích là $20\ \text{cm}^2$, bằng một phần tư diện tích đáy.
:::

## Kiểm tra mini

:::quiz
::mc NB
Cắt một hình hộp chữ nhật bằng một mặt phẳng song song với mặt đáy. Mặt cắt là
A. một tam giác.
B. một hình chữ nhật bằng mặt đáy.
C. một hình chữ nhật nhỏ hơn mặt đáy.
D. một lục giác.
::key B
Ở độ cao nào, hình hộp chữ nhật cũng giống hệt mặt đáy. Phương án C mô tả hình chóp chứ không phải hình hộp.

::mc TH
Cắt một hình chóp có đáy là hình chữ nhật thẳng xuống qua đỉnh. Mặt cắt là
A. một hình chữ nhật.
B. một hình thang.
C. một tam giác.
D. một hình vuông.
::key C
Đỉnh hình chóp trở thành đỉnh trên cùng của mặt cắt, nên mặt cắt có $3$ cạnh. Phương án B xảy ra khi nhát cắt không đi qua đỉnh.

::mc TH
Cắt hình lập phương qua trung điểm của sáu cạnh như trong bài. Mặt cắt là
A. một lục giác.
B. một ngũ giác.
C. một bát giác.
D. một hình vuông.
::key A
Nhát cắt đi qua cả $6$ mặt, mỗi mặt cho một cạnh. Phương án C đếm $8$ đỉnh của hình lập phương thay vì đếm số mặt.

::mc VD
Một hình chóp có đáy là hình chữ nhật $12$ cm $\times$ $8$ cm và chiều cao $10$ cm. Mặt cắt song song với mặt đáy, ở lưng chừng chiều cao, có diện tích là
A. $96\ \text{cm}^2$.
B. $48\ \text{cm}^2$.
C. $20\ \text{cm}^2$.
D. $24\ \text{cm}^2$.
::key D
Mặt cắt là hình chữ nhật $6$ cm $\times$ $4$ cm, nên diện tích là $24\ \text{cm}^2$. A là diện tích đáy, B chia đôi diện tích đáy một cách nhầm lẫn, còn C là chu vi của mặt cắt.

::tf TH TH NB VD
Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh $5$ cm. Xét tính đúng sai của các mệnh đề sau:
a) Mặt cắt song song với mặt $ABCD$ có diện tích $20\ \text{cm}^2$.
b) Mặt cắt đi qua hai cạnh $AA'$ và $CC'$ là hình chữ nhật không phải hình vuông.
c) Có một mặt cắt của hình lập phương là hình tròn.
d) Mặt cắt đi qua $B$, $D$ và $A'$ là tam giác đều.
::key S Đ S Đ
a) Sai: mặt cắt là hình vuông cạnh $5$ cm, diện tích $25\ \text{cm}^2$ ($20$ là chu vi của nó). b) Đúng: $AC>AA'$. c) Sai: các cạnh của mặt cắt đều thẳng. d) Đúng: các cạnh của nó là đường chéo của những mặt bằng nhau.

::sa TH
Một chiếc bánh có dạng hình hộp chữ nhật dài $30$ cm, rộng $20$ cm, cao $8$ cm được cắt phẳng thành hai tầng, song song với mặt đáy. Diện tích mặt cắt bằng bao nhiêu xăng-ti-mét vuông?
::key 600
Mặt cắt là hình chữ nhật bằng mặt đáy: $30\cdot20=600\ (\text{cm}^2)$.

::sa VD
Lan cắt một bìa đậu phụ có dạng hình hộp chữ nhật dài $10$ cm, rộng $6$ cm, cao $3$ cm thành từng miếng bằng những nhát cắt thẳng xuống, ngang qua chiều dài, như khi thái bánh mì. Mặt cắt của mỗi miếng có diện tích bao nhiêu xăng-ti-mét vuông?
::key 18
Mỗi mặt cắt là hình chữ nhật bằng mặt đầu của bìa đậu: $6\cdot3=18\ (\text{cm}^2)$.
:::
