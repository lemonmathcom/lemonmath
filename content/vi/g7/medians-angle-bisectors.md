---
title: Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác
description: Tìm hiểu trọng tâm của tam giác với tính chất AG = 2/3 AM, và điểm cắt nhau của ba đường phân giác, điểm cách đều ba cạnh của tam giác.
minutes: 20
---

:::goals
- Nhận biết đường trung tuyến và đường phân giác của một tam giác.
- Biết ba đường trung tuyến cắt nhau tại trọng tâm và dùng được tính chất $AG=\dfrac23AM$.
- Biết ba đường phân giác cắt nhau tại một điểm cách đều ba cạnh.
- Giải bài toán tính độ dài và số đo góc có dùng các tính chất trên.
:::

Hoa cắt một tấm bìa hình tam giác rồi thử giữ cho nó nằm ngang trên đầu một ngón tay. Hoa nên đặt đầu ngón tay ở đâu dưới tấm bìa để nó không nghiêng về bên nào?

Bác Nam cũng cần tìm một điểm trong một tam giác. Bác muốn dựng cột đèn trên một khu đất hình tam giác sao cho cột đèn cách đều ba cạnh của khu đất. Liệu tìm điểm đặt cột đèn có giống tìm điểm đỡ tấm bìa của Hoa không? Ta cùng thử vẽ hình cho từng trường hợp.

## Đường trung tuyến và trọng tâm

### Khám phá: ba đoạn thẳng cắt nhau tại một điểm

Bạn đã biết tam giác có ba cạnh, và mỗi cạnh có một trung điểm. Bây giờ thử nối mỗi đỉnh với trung điểm của cạnh đối diện. Đoạn thẳng nhận được gọi là **đường trung tuyến**.

Ta thử trên lưới ô vuông. Tam giác $ABC$ có $A(0; 0)$, $B(9; 0)$, $C(3; 6)$. Gọi $M$, $N$, $P$ lần lượt là trung điểm của $BC$, $CA$, $AB$, rồi vẽ ba trung tuyến $AM$, $BN$, $CP$. Ba đoạn này cắt nhau như thế nào?

:::diagram Ba đường trung tuyến của tam giác $ABC$
alt: Tam giác ABC trên lưới ô vuông với ba đường trung tuyến AM, BN, CP cắt nhau tại điểm G
grid
point A 0,0 below-left
point B 9,0 below-right
point C 3,6 above
point M 6,3 right
point N 1.5,3 left
point P 4.5,0 below
point G 4,2 below
polygon A B C
segment A M
segment B N
segment C P
:::

Ba trung tuyến cắt nhau tại cùng một điểm, ta gọi là $G$. Để xem điểm đó nằm ở đâu trên mỗi trung tuyến, ta đếm ô và so sánh các đoạn nằm trên cùng một trung tuyến:

| Đoạn | Đi ngang | Đi lên hoặc xuống |
|---|---|---|
| $AG$ (từ $A$ đến $G$) | $4$ ô | $2$ ô |
| $GM$ (từ $G$ đến $M$) | $2$ ô | $1$ ô |
| $BG$ (từ $B$ đến $G$) | $5$ ô | $2$ ô |
| $GN$ (từ $G$ đến $N$) | $2{,}5$ ô | $1$ ô |

Nhìn bảng, bạn thấy đoạn $AG$ có số ô gấp đôi đoạn $GM$, nên $AG=2GM$. Đoạn $BG$ cũng có số ô gấp đôi đoạn $GN$, nên $BG=2GN$. Hai trung tuyến khác nhau mà quy luật giống nhau. Ta đặt tên và phát biểu quy luật đó.

:::definition Đường trung tuyến và trọng tâm
**Đường trung tuyến** của tam giác là đoạn thẳng nối một đỉnh với trung điểm của cạnh đối diện.

Ba đường trung tuyến của một tam giác cùng đi qua một điểm. Điểm đó gọi là **trọng tâm** của tam giác.
:::

:::theorem Tính chất ba đường trung tuyến
Cho tam giác $ABC$ có trọng tâm $G$ và trung tuyến $AM$. Khi đó
$$AG=\frac23AM,\qquad GM=\frac13AM,\qquad AG=2GM.$$
Tính chất tương tự đúng với hai trung tuyến còn lại.
:::

Ta thừa nhận tính chất này, không chứng minh. Ví dụ trên lưới cho thấy nó hợp lí: đoạn từ đỉnh đến $G$ dài gấp đôi đoạn từ $G$ đến trung điểm.

Vậy trọng tâm chính là điểm Hoa cần tìm. Đặt ngón tay đúng chỗ $G$ thì tấm bìa nằm thăng bằng. Còn cột đèn của bác Nam cần một điểm khác, ta xem tiếp.

## Đường phân giác và điểm cách đều ba cạnh

Giờ ta chuyển sang câu hỏi của bác Nam. Bạn đã biết tia phân giác của một góc chia góc đó thành hai góc bằng nhau. Trong tam giác $ABC$, tia phân giác của góc $A$ cắt cạnh $BC$ tại $D$. Khi đó đoạn $AD$ gọi là **đường phân giác** xuất phát từ đỉnh $A$.

Có một tính chất ta sẽ dùng: điểm nằm trên tia phân giác của một góc thì cách đều hai cạnh của góc. "Cách đều" nghĩa là hai khoảng cách bằng nhau. Còn khoảng cách từ một điểm đến một đường thẳng là độ dài đoạn vuông góc kẻ từ điểm đó đến đường thẳng. Từ tính chất này, ta suy ra được điều gì cho cả ba phân giác của tam giác?

:::theorem Tính chất ba đường phân giác
Ba đường phân giác của một tam giác cùng đi qua một điểm $I$. Điểm $I$ nằm trong tam giác và cách đều ba cạnh của tam giác.
:::

Vì sao $I$ cách đều ba cạnh? Gọi $IP$, $IQ$, $IR$ là các khoảng cách từ $I$ đến $AB$, $AC$, $BC$. Vì $I$ nằm trên phân giác góc $A$ nên $IP=IQ$. Vì $I$ nằm trên phân giác góc $B$ nên $IP=IR$. Ghép hai điều đó lại, ta có $IP=IQ=IR$.

:::diagram Ba đường phân giác của tam giác $ABC$ vuông tại $A$
alt: Tam giác ABC vuông tại A với ba đường phân giác cắt nhau tại I và ba đoạn vuông góc kẻ từ I xuống ba cạnh có độ dài bằng nhau
point A 0,0 below-left
point B 4,0 below-right
point C 0,3 above-left
point D 1.7143,1.7143 right
point E 0,1.3333 left
point F 1.5,0 below
point I 1,1 above-right
point P 1,0 ""
point Q 0,1 ""
point R 1.6,1.8 ""
polygon A B C
segment A D
segment B E
segment C F
segment I P dashed
segment I Q dashed
segment I R dashed
mark I P 1
mark I Q 1
mark I R 1
right I P B
right I Q C
right I R C
:::

Hình trên cho thấy ba đoạn vuông góc kẻ từ $I$ có cùng độ dài. Vậy cột đèn của bác Nam nên đặt tại $I$, giao điểm của ba đường phân giác. Hai câu hỏi đầu bài có hai câu trả lời khác nhau: trọng tâm cho sự thăng bằng, còn giao điểm của ba phân giác cho khoảng cách bằng nhau đến ba cạnh.

## Ví dụ

Ta bắt đầu với một phép tính độ dài đơn giản: biết cả trung tuyến, tìm hai đoạn của nó.

:::example Tính $AG$ và $GM$
Cho tam giác $ABC$ có trọng tâm $G$, trung tuyến $AM=12$ cm. Tính $AG$ và $GM$.

**Lời giải.** Ta dùng $AG=\dfrac23AM$ và $GM=\dfrac13AM$:

$$AG=\frac23\cdot12=8\ \text{(cm)},\qquad GM=\frac13\cdot12=4\ \text{(cm)}.$$

Vậy $AG=8$ cm và $GM=4$ cm.

**Kiểm tra.** $AG+GM=8+4=12$ và $AG=2GM$.
:::

Lần này đề bài cho đoạn ngắn và hỏi đoạn dài. Bạn nhớ rằng đoạn từ đỉnh đến trọng tâm là đoạn dài hơn nhé.

:::example Tính $BG$ và $BN$
Cho tam giác $ABC$ có trọng tâm $G$ và trung tuyến $BN$. Biết $GN=5$ cm. Tính $BG$ và $BN$.

**Lời giải.** Ta có $BG=2GN$ vì $G$ là trọng tâm:

$$BG=2\cdot5=10\ \text{(cm)},\qquad BN=BG+GN=10+5=15\ \text{(cm)}.$$

Vậy $BG=10$ cm và $BN=15$ cm.
:::

Bây giờ ta dùng tính chất này để trả lời câu hỏi của Hoa: ngón tay cần đặt ở đâu, và chỗ đó cách mép đáy bao xa?

:::example Chỗ đặt ngón tay
Tấm bìa của Hoa là tam giác cân $ABC$ với $AB=AC$ và đáy $BC=10$ cm. Gọi $M$ là trung điểm của $BC$; Hoa đo được trung tuyến $AM=12$ cm. Ngón tay phải đặt ở trọng tâm $G$. Hỏi điểm $G$ cách cạnh $BC$ bao nhiêu xăng-ti-mét?

**Lời giải.** Ở bài tam giác cân, bạn đã biết trung tuyến $AM$ ứng với đáy cũng vuông góc với đáy, tức là $AM\perp BC$. Trọng tâm $G$ nằm trên $AM$ với $GM=\dfrac13AM$:

$$GM=\frac13\cdot12=4\ \text{(cm)}.$$

Vì $AM\perp BC$ nên $GM$ chính là khoảng cách từ $G$ đến $BC$. Vậy $G$ cách $BC$ là $4$ cm.

![Đỡ tấm bìa tam giác tại trọng tâm. Tam giác cân có đáy 10 cm, trung tuyến AM = 12 cm.](/assets/img/lemonmath80/vi/LM-035-g7-medians-angle-bisectors.svg)

:::

Chuyển sang đường phân giác. Điều cần nhớ ở đây là giao điểm của ba phân giác cách đều ba cạnh, nên các khoảng cách đó bằng nhau.

:::example Khoảng cách đến ba cạnh
Cho tam giác $ABC$. Ba đường phân giác cắt nhau tại $I$. Kẻ $IH\perp AB$, $IK\perp BC$, $IL\perp CA$. Biết $IH=3$ cm. Tính $IK$ và $IL$.

**Lời giải.** $I$ là giao điểm của ba đường phân giác nên $I$ cách đều ba cạnh:

$$IH=IK=IL=3\ \text{(cm)}.$$

Vậy $IK=3$ cm và $IL=3$ cm.
:::

Cuối cùng, ta tính một góc có liên quan đến điểm $I$. Ở đây ta cần dùng cả hai điều đã biết: tổng ba góc của tam giác và tính chất của đường phân giác.

:::example Tính góc $\widehat{BIC}$
Cho tam giác $ABC$ có $\widehat{A}=70^\circ$ và $\widehat{B}=50^\circ$. Hai đường phân giác của các góc $B$ và $C$ cắt nhau tại $I$. Tính $\widehat{BIC}$.

**Lời giải.** Trước hết tìm góc $C$ từ tổng ba góc của tam giác:

$$\widehat{C}=180^\circ-70^\circ-50^\circ=60^\circ.$$

$BI$ và $CI$ là phân giác nên mỗi góc ở $B$, $C$ bị chia đôi:

$$\widehat{IBC}=\frac{50^\circ}{2}=25^\circ,\qquad \widehat{ICB}=\frac{60^\circ}{2}=30^\circ.$$

Trong tam giác $IBC$, tổng ba góc bằng $180^\circ$:

$$\widehat{BIC}=180^\circ-25^\circ-30^\circ=125^\circ.$$

Vậy $\widehat{BIC}=125^\circ$.
:::

:::warning Những sai lầm thường gặp
- **Nhầm tỉ lệ $\dfrac13$ và $\dfrac23$.** **Dòng sai** $G$ là trọng tâm, $AM=18$ cm nên $AG=\dfrac13\cdot18=6$ cm. **Vì sao?** $AG$ là đoạn dài hơn, tính từ đỉnh đến $G$. **Sửa lại** $AG=\dfrac23\cdot18=12$ cm và $GM=6$ cm.
- **Nhầm trọng tâm với điểm cách đều ba cạnh.** **Dòng sai** "Trọng tâm cách đều ba cạnh của tam giác". **Vì sao?** Điểm cách đều ba cạnh là giao của ba đường phân giác. **Sửa lại** Trọng tâm là giao của ba đường trung tuyến.
- **Chia đôi cạnh với chia đôi góc.** **Dòng sai** đường trung tuyến chia đôi góc ở đỉnh. **Vì sao?** Trung tuyến chia đôi cạnh đối diện. **Sửa lại** Đường phân giác mới chia đôi góc.
- **Quên bước lấy $180^\circ$.** **Dòng sai** $\widehat{BIC}=\dfrac{\widehat B}{2}+\dfrac{\widehat C}{2}$. **Vì sao?** Đó chỉ là tổng hai góc của tam giác $IBC$. **Sửa lại** $\widehat{BIC}=180^\circ-\dfrac{\widehat B}{2}-\dfrac{\widehat C}{2}$.
:::

## Thuật ngữ

:::terms
- đường trung tuyến | median
- trọng tâm | centroid
- trung điểm | midpoint
- đường phân giác | angle bisector
- đồng quy | concurrent (meeting at one point)
- cách đều | equidistant
- khoảng cách từ điểm đến đường thẳng | perpendicular distance from a point to a line
- tia phân giác | bisector (ray)
:::

## Tóm tắt

- Đường trung tuyến nối đỉnh với trung điểm cạnh đối. Ba trung tuyến cắt nhau tại trọng tâm $G$.
- Với trung tuyến $AM$: $AG=\dfrac23AM$, $GM=\dfrac13AM$, $AG=2GM$.
- Ba đường phân giác cắt nhau tại $I$, điểm này cách đều ba cạnh của tam giác.
- Điểm $I$ nằm trong tam giác và $\widehat{BIC}=180^\circ-\dfrac{\widehat B}{2}-\dfrac{\widehat C}{2}$.
- Trọng tâm cho thăng bằng; giao của ba phân giác cho khoảng cách bằng nhau đến ba cạnh.
Quay lại hai câu hỏi đầu bài: ngón tay của Hoa đặt ở trọng tâm, còn cột đèn của bác Nam đặt ở giao điểm của ba đường phân giác. Hai điểm này hay bị lẫn, nên bạn nhớ giúp: trung tuyến chia đôi cạnh, phân giác chia đôi góc. Bạn làm thêm vài bài luyện tập để nhớ lâu hơn nhé.

Ba đường trung tuyến của tam giác gặp nhau tại trọng tâm, còn ba đường phân giác trong gặp nhau tại tâm đường tròn nội tiếp. Bạn thử dùng thước và compa để dựng cả hai điểm trên cùng một hình rồi xem điểm nào giúp Hoa giữ thăng bằng tấm bìa và điểm nào giúp bác Nam đặt cột đèn.

## Luyện tập

**Gợi ý cho bài đầu.** Bạn thử vẽ một đường trung tuyến và đánh dấu trọng tâm. Tính từ đỉnh, trọng tâm chia đường trung tuyến theo tỉ lệ nào?

:::exercise
Cho tam giác $ABC$ có trọng tâm $G$, trung tuyến $AM=15$ cm.

a) Viết tỉ số $\dfrac{AG}{AM}$.

b) Tính $AG$ và $GM$.

::hint
**Kiến thức:** $AG=\dfrac23AM$ và $GM=\dfrac13AM$.

**Gợi ý các bước:**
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

**Đáp số.** a) $\dfrac23$; b) $AG=10$ cm, $GM=5$ cm.
:::

:::exercise
Cho tam giác $ABC$ có trọng tâm $G$ và trung tuyến $BN$. Biết $BG=14$ cm. Tính $GN$ và $BN$.

::hint
**Kiến thức:** $BG=2GN$ và $BN=BG+GN$.

**Gợi ý các bước:**
1. Tính $GN$ từ $BG$.
2. Cộng $BG$ với $GN$.

::solution
Vì $G$ là trọng tâm và $BN$ là trung tuyến nên $BG=\dfrac23BN$, hay $BG=2GN$.

Thay $BG=14$ cm, ta có
$$GN=BG:2=14:2=7\ (\text{cm}).$$

Vì $G$ nằm giữa $B$ và $N$ nên
$$BN=BG+GN=14+7=21\ (\text{cm}).$$

Kiểm tra: $\dfrac23\cdot21=14$ (cm), đúng bằng $BG$.

Vậy $GN=7$ cm và $BN=21$ cm.

**Đáp số.** $GN=7$ cm, $BN=21$ cm.
:::

:::exercise
Cho tam giác $ABC$. Ba đường phân giác cắt nhau tại $I$. Khoảng cách từ $I$ đến cạnh $AB$ bằng $4$ cm.

a) Khoảng cách từ $I$ đến cạnh $BC$ là bao nhiêu?

b) Khoảng cách từ $I$ đến cạnh $CA$ là bao nhiêu?

::hint
**Kiến thức:** giao điểm ba đường phân giác cách đều ba cạnh của tam giác.

**Gợi ý các bước:**
1. Gọi tên ba khoảng cách từ $I$ đến ba cạnh.
2. So sánh ba khoảng cách đó.

::solution
Giao điểm $I$ của ba đường phân giác trong tam giác $ABC$ cách đều ba cạnh của tam giác. Nghĩa là các khoảng cách từ $I$ đến $AB$, $BC$, $CA$ bằng nhau.

Theo đề bài, khoảng cách từ $I$ đến cạnh $AB$ bằng $4$ cm.

a) Khoảng cách từ $I$ đến cạnh $BC$ bằng khoảng cách từ $I$ đến $AB$, tức là $4$ cm.

b) Khoảng cách từ $I$ đến cạnh $CA$ cũng bằng $4$ cm.

Vậy khoảng cách từ $I$ đến $BC$ và đến $CA$ đều bằng $4$ cm.

**Đáp số.** a) $4$ cm; b) $4$ cm.
:::

:::exercise
Cho tam giác $ABC$ có $\widehat B=64^\circ$ và $\widehat C=56^\circ$. Các đường phân giác của góc $B$ và góc $C$ cắt nhau tại $I$.

a) Tính $\widehat A$.

b) Tính $\widehat{IBC}$ và $\widehat{ICB}$.

c) Tính $\widehat{BIC}$.

::hint
**Kiến thức:** tổng ba góc của tam giác bằng $180^\circ$; phân giác chia đôi góc.

**Gợi ý các bước:**
1. Tìm $\widehat A$ từ tổng ba góc.
2. Chia đôi $\widehat B$ và $\widehat C$.
3. Dùng tổng ba góc của tam giác $IBC$.

::solution
a) Trong tam giác $ABC$, tổng ba góc bằng $180^\circ$ nên
$$\widehat A=180^\circ-\widehat B-\widehat C=180^\circ-64^\circ-56^\circ=60^\circ.$$

b) Vì $BI$ là tia phân giác của góc $B$ nên
$$\widehat{IBC}=\frac{\widehat B}{2}=64^\circ:2=32^\circ.$$

Vì $CI$ là tia phân giác của góc $C$ nên
$$\widehat{ICB}=\frac{\widehat C}{2}=56^\circ:2=28^\circ.$$

c) Xét tam giác $BIC$, tổng ba góc bằng $180^\circ$ nên
$$\widehat{BIC}=180^\circ-\widehat{IBC}-\widehat{ICB}=180^\circ-32^\circ-28^\circ=120^\circ.$$

Vậy $\widehat A=60^\circ$; $\widehat{IBC}=32^\circ$, $\widehat{ICB}=28^\circ$; $\widehat{BIC}=120^\circ$.

**Đáp số.** a) $60^\circ$; b) $32^\circ$ và $28^\circ$; c) $120^\circ$.
:::

:::exercise
Chọn đường trung tuyến hay đường phân giác để giải quyết mỗi việc sau. Vì sao?

a) Đặt một cái giếng trong khu đất hình tam giác sao cho giếng cách đều ba cạnh của khu đất.

b) Tìm điểm để đặt một ngón tay đỡ tấm bìa tam giác cho nằm thăng bằng.

::hint
**Kiến thức:** ba phân giác cắt nhau tại điểm cách đều ba cạnh; ba trung tuyến cắt nhau tại trọng tâm.

**Gợi ý các bước:**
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

:::exercise
Tìm lỗi sai trong lời giải rồi sửa lại.

Đề: Tam giác $ABC$ có trọng tâm $G$, trung tuyến $AM=18$ cm. Tính $AG$.

Lời giải của Bình: "$AG=\dfrac13AM=\dfrac13\cdot18=6$ cm."

::hint
**Kiến thức:** $AG$ là đoạn dài hơn từ đỉnh đến trọng tâm, $AG=2GM$.

**Gợi ý các bước:**
1. Bình đã tính đoạn nào?
2. Làm lại với tỉ lệ đúng.

::solution
Lỗi sai của Bình: bạn dùng nhầm tỉ số $\dfrac13$. Theo tính chất của trọng tâm, $AG=\dfrac23AM$ chứ không phải $\dfrac13AM$.

Con số $6$ cm mà Bình tìm được thực ra là $GM=\dfrac13AM$, đoạn từ $G$ đến trung điểm $M$.

Làm đúng: vì $G$ là trọng tâm và $AM$ là trung tuyến nên
$$AG=\frac23AM=\frac23\cdot18=12\ (\text{cm}).$$

Kiểm tra: $GM=\dfrac13\cdot18=6$ (cm) và $AG=2GM=2\cdot6=12$ (cm).

Vậy $AG=12$ cm.

**Đáp số.** $AG=12$ cm.
:::

:::exercise
Hoa cắt một tấm bìa hình tam giác cân $ABC$ với $AB=AC$ và đáy $BC=16$ cm. Gọi $M$ là trung điểm của $BC$; Hoa đo được $AM=15$ cm. Hoa đỡ tấm bìa tại trọng tâm $G$.

a) Tính $AG$ và $GM$.

b) Tính khoảng cách từ $G$ đến $BC$.

::hint
**Kiến thức:** $AG=\dfrac23AM$, $GM=\dfrac13AM$; trong tam giác cân, trung tuyến ứng với đáy vuông góc với đáy.

**Gợi ý các bước:**
1. Tính $AG$ và $GM$ từ $AM=15$ cm.
2. Giải thích vì sao $GM$ là khoảng cách từ $G$ đến $BC$.

::solution
Tam giác $ABC$ cân tại $A$, $M$ là trung điểm của $BC$, nên $AM$ là đường trung tuyến; $G$ là trọng tâm nằm trên $AM$.

a) Theo tính chất của trọng tâm, với $AM=15$ cm,
$$AG=\frac23\cdot15=10\ (\text{cm}).$$

Do $G$ nằm giữa $A$ và $M$ nên $GM=AM-AG=15-10=5$ (cm), cũng bằng $\dfrac13\cdot15=5$ (cm).

b) Tam giác $ABC$ cân tại $A$ nên trung tuyến $AM$ cũng là đường cao, tức là $AM\perp BC$ tại $M$.

Vì $G$ nằm trên $AM$ nên $GM\perp BC$ tại $M$. Do đó khoảng cách từ $G$ đến $BC$ là độ dài đoạn $GM$, bằng $5$ cm.

Vậy $AG=10$ cm, $GM=5$ cm và khoảng cách từ $G$ đến $BC$ là $5$ cm.

**Đáp số.** a) $AG=10$ cm, $GM=5$ cm; b) $5$ cm.
:::

:::exercise
Ôn bài trước (quan hệ giữa ba cạnh của một tam giác). Bộ ba độ dài nào sau đây là ba cạnh của một tam giác?

a) $5$ cm, $7$ cm, $11$ cm.

b) $4$ cm, $9$ cm, $13$ cm.

c) $8$ cm, $8$ cm, $15$ cm.

::hint
**Kiến thức:** trong tam giác, tổng hai cạnh bất kì lớn hơn cạnh còn lại.

**Gợi ý các bước:**
1. Lấy hai cạnh nhỏ nhất cộng lại.
2. So sánh với cạnh lớn nhất.

::solution
Ba độ dài là ba cạnh của một tam giác khi và chỉ khi tổng hai độ dài nhỏ hơn luôn lớn hơn độ dài lớn nhất (bất đẳng thức tam giác).

a) Hai độ dài nhỏ là $5$ cm và $7$ cm, độ dài lớn nhất là $11$ cm. Ta có $5+7=12>11$.

Vậy bộ ba này là ba cạnh của một tam giác: có.

b) Hai độ dài nhỏ là $4$ cm và $9$ cm, độ dài lớn nhất là $13$ cm. Ta có $4+9=13$, không lớn hơn $13$.

Vậy bộ ba này không là ba cạnh của một tam giác: không.

c) Hai độ dài nhỏ là $8$ cm và $8$ cm, độ dài lớn nhất là $15$ cm. Ta có $8+8=16>15$.

Vậy bộ ba này là ba cạnh của một tam giác: có.

Vậy bộ ba ở a) và c) là ba cạnh của một tam giác, bộ ba ở b) thì không.

**Đáp số.** a) có; b) không; c) có.
:::

:::exercise Thử thách
Cho tam giác $ABC$. Hai trung tuyến $BN$ và $CP$ cắt nhau tại $G$. Biết $BN=18$ cm và $CP=12$ cm.

a) Tính $BG$ và $CG$.

b) Dùng bất đẳng thức tam giác cho tam giác $GBC$ để tìm khoảng giá trị của $BC$.

c) $BC$ có thể bằng $3$ cm không?

::hint
**Kiến thức:** $BG=\dfrac23BN$, $CG=\dfrac23CP$; trong tam giác $GBC$: $|BG-CG|<BC<BG+CG$.

**Gợi ý các bước:**
1. Tính $BG$ và $CG$.
2. Tính $BG+CG$ và $BG-CG$.
3. So sánh $3$ với khoảng tìm được.

::solution
Hai trung tuyến $BN$ và $CP$ cắt nhau tại $G$ nên $G$ là trọng tâm của tam giác $ABC$.

a) Theo tính chất của trọng tâm, $BG=\dfrac23BN$ và $CG=\dfrac23CP$. Do đó
$$BG=\frac23\cdot18=12\ (\text{cm}),\qquad CG=\frac23\cdot12=8\ (\text{cm}).$$

b) Xét tam giác $GBC$ có $BG=12$ cm và $CG=8$ cm. Theo bất đẳng thức tam giác,
$$BG-CG<BC<BG+CG.$$

Thay số, ta được $12-8<BC<12+8$, tức là $4<BC<20$.

Vậy $4$ cm $<BC<20$ cm.

c) Nếu $BC=3$ cm thì $BC<4$ cm, không thoả mãn $4<BC<20$.

Vậy $BC$ không thể bằng $3$ cm.

**Đáp số.** a) $BG=12$ cm, $CG=8$ cm; b) $4$ cm $<BC<20$ cm; c) không.
:::

## Kiểm tra mini

:::quiz
::mc TH
Cho tam giác $ABC$ có trọng tâm $G$ và trung tuyến $AM=21$ cm. Độ dài $AG$ là
A. $7$ cm.
B. $10{,}5$ cm.
C. $14$ cm.
D. $42$ cm.
::key C
$AG=\dfrac23\cdot21=14$ cm. Phương án A là $\dfrac13AM$, B là $\dfrac12AM$.

::mc TH
Cho tam giác $ABC$ có trọng tâm $G$ và trung tuyến $BN$. Biết $GN=6$ cm. Độ dài $BN$ là
A. $12$ cm.
B. $18$ cm.
C. $9$ cm.
D. $24$ cm.
::key B
$BG=2GN=12$ cm, nên $BN=12+6=18$ cm. Phương án A mới là $BG$, chưa cộng $GN$.

::mc NB
Ba đường phân giác của tam giác $ABC$ cắt nhau tại $I$. Khẳng định nào sau đây đúng?
A. $I$ luôn là trung điểm của mỗi đường phân giác.
B. $I$ cách đều ba cạnh của tam giác.
C. $I$ chia mỗi đường phân giác theo tỉ lệ $2:1$ kể từ đỉnh.
D. $I$ có thể nằm ngoài tam giác.
::key B
Điểm $I$ nằm trong tam giác và cách đều ba cạnh. Phương án C là tính chất của trọng tâm, không phải của giao ba phân giác.

::mc VD
Tam giác $ABC$ có $\widehat A=80^\circ$. Hai đường phân giác của góc $B$ và góc $C$ cắt nhau tại $I$. Số đo $\widehat{BIC}$ là
A. $50^\circ$.
B. $100^\circ$.
C. $130^\circ$.
D. $140^\circ$.
::key C
$\widehat B+\widehat C=100^\circ$, nên $\widehat{IBC}+\widehat{ICB}=50^\circ$ và $\widehat{BIC}=180^\circ-50^\circ=130^\circ$. Phương án A quên lấy $180^\circ$ trừ đi.

::tf NB TH TH NB
Cho tam giác $ABC$ có trọng tâm $G$ và trung tuyến $AM=9$ cm.
a) Điểm $G$ nằm trong tam giác $ABC$.
b) $AG=6$ cm.
c) $GM=4{,}5$ cm.
d) $AG=2GM$.
::key Đ Đ S Đ
a) Đúng: ba trung tuyến cắt nhau trong tam giác. b) Đúng: $\dfrac23\cdot9=6$. c) Sai: $GM=\dfrac13\cdot9=3$ cm. d) Đúng: $6=2\cdot3$.

::sa TH
Tam giác $ABC$ có trọng tâm $G$ và trung tuyến $CP=24$ cm. Tính $CG$ (đơn vị: cm).
::key 16
$CG=\dfrac23\cdot24=16$ cm.

::sa VD
Tam giác $ABC$ có $\widehat B=70^\circ$ và $\widehat C=40^\circ$. Hai đường phân giác của góc $B$ và góc $C$ cắt nhau tại $I$. Tính số đo $\widehat{BIC}$ (đơn vị: độ).
::key 125
$\widehat{IBC}=35^\circ$, $\widehat{ICB}=20^\circ$, nên $\widehat{BIC}=180^\circ-35^\circ-20^\circ=125^\circ$.

::sa TH
Bác bảo vệ đặt vòi phun nước tại giao điểm ba đường phân giác của một bãi cỏ hình tam giác, để nước tới ba mép cỏ đều như nhau. Vòi cách mép thứ nhất $4{,}5$ m. Tổng khoảng cách từ vòi đến ba mép cỏ là bao nhiêu mét?
::key 13,5
Giao điểm ba đường phân giác cách đều ba cạnh của tam giác. Tổng ba khoảng cách là $3\cdot4{,}5=13{,}5$ (m).
:::
