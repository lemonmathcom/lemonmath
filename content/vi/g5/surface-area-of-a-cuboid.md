---
title: Diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật
description: Em học cách tính diện tích bốn mặt bên và cả sáu mặt của hình hộp chữ nhật từ chiều dài, chiều rộng, chiều cao.
minutes: 15
---

:::goals
- Nhận biết diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật.
- Tính được hai diện tích từ chiều dài, chiều rộng và chiều cao.
- Chọn đúng những mặt cần tính trong một tình huống thực tế.
:::

Minh có một hộp quà hình hộp chữ nhật dài $8$ cm, rộng $5$ cm và cao $4$ cm. Dán bốn mặt bên cần bao nhiêu xăng-ti-mét vuông giấy? Nếu bọc kín cả hộp thì sao?

## Cùng khám phá

:::diagram Hộp quà dài $8$ cm, rộng $5$ cm, cao $4$ cm
alt: Hình hộp chữ nhật có chiều dài 8 cm, chiều rộng 5 cm và chiều cao 4 cm
point A 0,0 ""
point B 6,0 ""
point C 7.5,1.2 ""
point D 1.5,1.2 ""
point E 0,3 ""
point F 6,3 ""
point G 7.5,4.2 ""
point H 1.5,4.2 ""
segment A B
segment B C
segment C D dashed
segment D A dashed
segment E F
segment F G
segment G H
segment H E
segment A E
segment B F
segment C G
segment D H dashed
label 3,-0.45 "8 cm"
label 6.9,0.45 "5 cm"
label -0.45,1.5 "4 cm"
:::

Bốn mặt bên gồm hai hình chữ nhật $8\ \text{cm}\times4\ \text{cm}$ và hai hình chữ nhật $5\ \text{cm}\times4\ \text{cm}$. Em cộng diện tích của chúng lại:
$$2\times(8\times4)+2\times(5\times4)=104\ \text{cm}^2.$$

Em còn có thể tính nhanh hơn. Chu vi đáy là $(8+5)\times2=26$ cm. Trải bốn mặt bên ra, em được một dải rộng $4$ cm. Dải này ôm vừa một vòng quanh đáy nên dài bằng chu vi đáy. Diện tích dải là $26\times4=104\ \text{cm}^2$.

Hai mặt đáy có tổng diện tích $2\times8\times5=80\ \text{cm}^2$. Cộng thêm vào bốn mặt bên, diện tích cả sáu mặt là $104+80=184\ \text{cm}^2$. Đó là câu trả lời cho việc bọc kín cả hộp.

:::theorem Quy tắc tính diện tích
- **Diện tích xung quanh** là tổng diện tích bốn mặt bên:
$$S_{\text{xung quanh}}=(\text{chiều dài}+\text{chiều rộng})\times2\times\text{chiều cao}.$$
- **Diện tích toàn phần** là tổng diện tích cả sáu mặt:
$$S_{\text{toàn phần}}=S_{\text{xung quanh}}+2\times\text{chiều dài}\times\text{chiều rộng}.$$
:::

Vì sao quy tắc đúng? Dải bốn mặt bên dài bằng chu vi đáy và rộng bằng chiều cao. Còn diện tích toàn phần thì có thêm hai đáy bằng nhau.

## Ví dụ

Để tính diện tích bốn mặt bên, em cần biết chu vi đáy và chiều cao.

:::example Tính diện tích xung quanh
Tính diện tích xung quanh của hình hộp dài $12$ cm, rộng $7$ cm, cao $5$ cm.

**Lời giải.** Lấy chu vi đáy nhân chiều cao:
$$ (12+7)\times2\times5=190\ \text{cm}^2.$$
Vậy kết quả là $190\ \text{cm}^2$.
:::

Muốn bọc kín cả hộp, em cộng thêm diện tích hai mặt đáy.

:::example Tính diện tích toàn phần
Tính diện tích toàn phần của hình hộp dài $9$ dm, rộng $4$ dm, cao $6$ dm.

**Lời giải.** Diện tích xung quanh là $156\ \text{dm}^2$; hai đáy là $72\ \text{dm}^2$:
$$156+72=228\ \text{dm}^2.$$

Vậy kết quả là $228\ \text{dm}^2$.
:::

Ta cũng làm được ngược lại: biết diện tích xung quanh, tìm một kích thước.

:::example Tìm chiều cao
Hình hộp dài $10$ cm, rộng $6$ cm, có diện tích xung quanh $256\ \text{cm}^2$. Tìm chiều cao.

**Lời giải.** Chu vi đáy là $32$ cm, nên chiều cao là
$$256:32=8\ \text{(cm)}.$$
Vậy chiều cao là $8$ cm.
:::

Đồ vật trong thực tế không phải lúc nào cũng cần tính đủ sáu mặt. Ở ví dụ cuối, ta chỉ tính những mặt được sơn.

:::example Sơn một thùng gỗ
Thùng dài $60$ cm, rộng $40$ cm, cao $30$ cm. Sơn bốn mặt bên và mặt trên. Tính diện tích sơn.

**Lời giải.** Cộng diện tích bốn mặt bên và mặt trên:
$$ (60+40)\times2\times30+60\times40=8\,400\ \text{cm}^2.$$
Vậy kết quả là $8\,400\ \text{cm}^2$.
:::

:::example Ngôi nhà bìa cho chuột lang
Khoa làm cho chú chuột lang một ngôi nhà bằng bìa dạng hình hộp chữ nhật dài $40$ cm, rộng $30$ cm, cao $25$ cm. Mặt đáy để hở. Khoa khoét một cửa ra vào hình chữ nhật rộng $10$ cm, cao $12$ cm. Tính diện tích phần bìa của ngôi nhà.

**Lời giải.** Diện tích bốn bức tường khi chưa khoét cửa là:
$$(40+30)\times2\times25=3\,500\ (\text{cm}^2).$$

Diện tích mái nhà là:
$$40\times30=1\,200\ (\text{cm}^2).$$

Diện tích cửa ra vào là:
$$10\times12=120\ (\text{cm}^2).$$

Mặt đáy để hở nên không tính. Diện tích phần bìa là:
$$3\,500+1\,200-120=4\,580\ (\text{cm}^2).$$

Vậy diện tích phần bìa của ngôi nhà là $4\,580\ \text{cm}^2$.
:::

:::warning Những lỗi em hay gặp
- **Dùng diện tích đáy thay chu vi đáy.** Sai: $8\times5\times4$. Đúng: $(8+5)\times2\times4$.
- **Chỉ cộng một đáy.** Diện tích toàn phần phải có **hai** mặt đáy.
- **Sai đơn vị.** Đổi mọi kích thước về cùng đơn vị và ghi đơn vị vuông, chẳng hạn $\text{cm}^2$.
:::

## Thuật ngữ

:::terms
- hình hộp chữ nhật | cuboid
- mặt đáy | base
- mặt bên | side face
- chiều dài | length
- chiều rộng | width
- chiều cao | height
- chu vi mặt đáy | perimeter of the base
- diện tích xung quanh | lateral surface area
- diện tích toàn phần | total surface area
- hình khai triển | net
:::

## Tóm tắt

- Diện tích xung quanh là tổng diện tích bốn mặt bên.
- Diện tích xung quanh $=$ chu vi mặt đáy $\times$ chiều cao.
- Diện tích toàn phần $=$ diện tích xung quanh $+$ diện tích hai mặt đáy.
- Đổi các độ dài về cùng đơn vị, chỉ tính những mặt đề bài yêu cầu và ghi kết quả bằng đơn vị vuông.
Câu hỏi đầu bài hỏi Minh cần bao nhiêu giấy cho mỗi việc: dán bốn mặt bên thì tính diện tích xung quanh, bọc kín cả hộp thì tính diện tích toàn phần. Em nhớ xem đề cần những mặt nào, rồi luyện thêm vài bài cho quen tay.

Diện tích xung quanh của hình hộp chữ nhật là bốn mặt bên, còn toàn phần thêm cả hai mặt đáy. Em thử tính lượng giấy cần để bọc một hộp quà nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Dải bốn mặt bên ôm vừa một vòng quanh mặt nào của hộp?

:::exercise
Hình hộp dài $11$ cm, rộng $4$ cm, cao $6$ cm. Tính diện tích xung quanh.

::hint
**Kiến thức:** Chu vi đáy $\times$ chiều cao.

**Gợi ý các bước:**
1. Tính $(11+4)\times2$.
2. Nhân $6$; ghi đơn vị vuông.

::solution
Bài giải

Diện tích xung quanh của hình hộp chữ nhật bằng chu vi đáy nhân với chiều cao.

Đáy có chiều dài $11$ cm, chiều rộng $4$ cm; chiều cao là $6$ cm. Diện tích xung quanh của hình hộp là:
$$(11+4)\times2\times6=15\times2\times6=180\ \text{cm}^2.$$

Vậy diện tích xung quanh của hình hộp là $180\ \text{cm}^2$.

**Đáp số.** $180\ \text{cm}^2$.
:::

:::exercise
Hình hộp dài $7$ dm, rộng $5$ dm, cao $3$ dm. Tính diện tích toàn phần.

::hint
**Kiến thức:** Diện tích xung quanh $+$ hai mặt đáy.

**Gợi ý các bước:**
1. Tính bốn mặt bên.
2. Cộng hai đáy; kiểm tra đủ sáu mặt.

::solution
Bài giải

Diện tích toàn phần bằng diện tích xung quanh cộng với diện tích hai đáy.

Diện tích xung quanh là:
$$(7+5)\times2\times3=12\times2\times3=72\ \text{dm}^2.$$

Diện tích một đáy là $7\times5=35\ \text{dm}^2$, nên diện tích hai đáy là:
$$2\times35=70\ \text{dm}^2.$$

Diện tích toàn phần của hình hộp là:
$$72+70=142\ \text{dm}^2.$$

Vậy diện tích toàn phần của hình hộp là $142\ \text{dm}^2$.

**Đáp số.** $142\ \text{dm}^2$.
:::

:::exercise
Hình hộp dài $8$ cm, rộng $4$ cm, có diện tích xung quanh $216\ \text{cm}^2$. Tìm chiều cao.

::hint
**Kiến thức:** Chiều cao $=$ diện tích xung quanh $:$ chu vi đáy.

**Gợi ý các bước:**
1. Tính chu vi đáy.
2. Lấy $216$ chia cho kết quả.

::solution
Bài giải

Diện tích xung quanh bằng chu vi đáy nhân với chiều cao, nên chiều cao bằng diện tích xung quanh chia cho chu vi đáy.

Chu vi đáy là:
$$(8+4)\times2=24\ \text{(cm)}.$$

Chiều cao của hình hộp là:
$$216:24=9\ \text{(cm)}.$$

Kiểm tra: $24\times9=216$, đúng với đề bài.

Vậy chiều cao của hình hộp là $9$ cm.

**Đáp số.** $9$ cm.
:::

:::exercise
Kích thước dài, rộng, cao của hộp A là $10$ cm, $6$ cm, $4$ cm; của B là $8$ cm, $7$ cm, $4$ cm. Diện tích xung quanh hộp nào lớn hơn và hơn bao nhiêu?

::hint
**Kiến thức:** Tính hai diện tích rồi so sánh.

**Gợi ý các bước:**
1. Tính diện tích từng hộp.
2. Lấy số lớn trừ số bé.

::solution
Bài giải

Diện tích xung quanh của hộp A là:
$$(10+6)\times2\times4=16\times2\times4=128\ \text{cm}^2.$$

Diện tích xung quanh của hộp B là:
$$(8+7)\times2\times4=15\times2\times4=120\ \text{cm}^2.$$

Vì $128>120$ nên diện tích xung quanh của hộp A lớn hơn. Hộp A lớn hơn hộp B:
$$128-120=8\ \text{cm}^2.$$

Vậy hộp A có diện tích xung quanh lớn hơn và hơn hộp B $8\ \text{cm}^2$.

**Đáp số.** Hộp A lớn hơn $8\ \text{cm}^2$.
:::

:::exercise
Nhớ lại bài trước: một hình khai triển có hai mặt $9\ \text{cm}\times5\ \text{cm}$, hai mặt $9\ \text{cm}\times3\ \text{cm}$ và hai mặt $5\ \text{cm}\times3\ \text{cm}$. Tính diện tích toàn phần.

![Hình khai triển của hình hộp chữ nhật kích thước 9 cm, 5 cm và 3 cm](/assets/img/g5/g5-surface-area-of-a-cuboid-01.svg)

::hint
**Kiến thức:** Hình khai triển gồm đủ sáu mặt.

**Gợi ý các bước:**
1. Tính diện tích mỗi cặp.
2. Cộng ba kết quả.

::solution
Bài giải

Hình hộp chữ nhật có $6$ mặt, chia thành ba cặp mặt bằng nhau, nên diện tích toàn phần bằng tổng diện tích của ba cặp mặt đó.

Diện tích hai mặt $9\ \text{cm}\times5\ \text{cm}$ là $2\times9\times5=90\ \text{cm}^2$.

Diện tích hai mặt $9\ \text{cm}\times3\ \text{cm}$ là $2\times9\times3=54\ \text{cm}^2$.

Diện tích hai mặt $5\ \text{cm}\times3\ \text{cm}$ là $2\times5\times3=30\ \text{cm}^2$.

Diện tích toàn phần là:
$$90+54+30=174\ \text{cm}^2.$$

Vậy diện tích toàn phần của hình hộp là $174\ \text{cm}^2$.

**Đáp số.** $174\ \text{cm}^2$.
:::

:::exercise
Hộp trà dài $14$ cm, rộng $8$ cm, cao $20$ cm. Nhãn phủ bốn mặt bên, không chồng mép. Tính diện tích nhãn.

::hint
**Kiến thức:** Nhãn bốn mặt bên là diện tích xung quanh.

**Gợi ý các bước:**
1. Tính chu vi đáy.
2. Nhân chiều cao; không cộng hai đáy.

::solution
Bài giải

Nhãn phủ bốn mặt bên, không chồng mép, nên diện tích nhãn bằng diện tích xung quanh của hộp.

Diện tích nhãn là:
$$(14+8)\times2\times20=22\times2\times20=880\ \text{cm}^2.$$

Vậy diện tích nhãn là $880\ \text{cm}^2$.

**Đáp số.** $880\ \text{cm}^2$.
:::

:::exercise
Hộp gỗ dài $50$ cm, rộng $30$ cm, cao $20$ cm. Sơn bốn mặt bên và mặt trên. Tính diện tích sơn.

::hint
**Kiến thức:** Bốn mặt bên $+$ một mặt đáy.

**Gợi ý các bước:**
1. Tính bốn mặt bên.
2. Cộng $50\times30$ cho mặt trên.

::solution
Bài giải

Diện tích được sơn gồm diện tích bốn mặt bên (diện tích xung quanh) và diện tích mặt trên (bằng diện tích một đáy).

Diện tích bốn mặt bên là:
$$(50+30)\times2\times20=80\times2\times20=3\,200\ \text{cm}^2.$$

Diện tích mặt trên là $50\times30=1\,500\ \text{cm}^2$.

Diện tích được sơn là:
$$3\,200+1\,500=4\,700\ \text{cm}^2.$$

Vậy diện tích sơn là $4\,700\ \text{cm}^2$.

**Đáp số.** $4\,700\ \text{cm}^2$.
:::

:::exercise Thử thách
Hình hộp dài $10$ cm, rộng $4$ cm, có diện tích toàn phần $248\ \text{cm}^2$. Tìm chiều cao.

::hint
**Kiến thức:** Diện tích toàn phần trừ hai đáy.

**Gợi ý các bước:**
1. Tìm diện tích xung quanh.
2. Chia cho chu vi đáy.

::solution
Bài giải

Diện tích toàn phần bằng diện tích xung quanh cộng với diện tích hai đáy, nên diện tích xung quanh bằng diện tích toàn phần trừ đi diện tích hai đáy.

Diện tích hai đáy là:
$$2\times10\times4=80\ \text{cm}^2.$$

Diện tích xung quanh là:
$$248-80=168\ \text{cm}^2.$$

Chu vi đáy là:
$$(10+4)\times2=28\ \text{(cm)}.$$

Chiều cao của hình hộp là:
$$168:28=6\ \text{(cm)}.$$

Kiểm tra: $28\times6+80=168+80=248$, đúng với đề bài.

Vậy chiều cao của hình hộp là $6$ cm.

**Đáp số.** $6$ cm.
:::

## Kiểm tra mini

:::quiz
::mc TH
Một hình hộp dài $6$ cm, rộng $4$ cm, cao $5$ cm. Diện tích xung quanh, theo $\text{cm}^2$, là
A. $100$.
B. $48$.
C. $24$.
D. $120$.
::key A
Ta có $(6+4)\times2\times5=100\ \text{cm}^2$.

::mc VD
Một hình hộp dài $8$ cm, rộng $3$ cm, cao $2$ cm. Diện tích toàn phần, theo $\text{cm}^2$, là
A. $44$.
B. $92$.
C. $68$.
D. $88$.
::key B
Ta có $44+48=92\ \text{cm}^2$.

::mc TH
Một hình hộp có chu vi đáy $30$ cm và cao $7$ cm. Diện tích xung quanh, theo $\text{cm}^2$, là
A. $37$.
B. $105$.
C. $210$.
D. $420$.
::key C
Ta có $30\times7=210\ \text{cm}^2$.

::mc TH
Nhãn phủ bốn mặt bên của hộp dài $9$ cm, rộng $5$ cm, cao $12$ cm. Diện tích nhãn, theo $\text{cm}^2$, là
A. $108$.
B. $168$.
C. $444$.
D. $336$.
::key D
Ta có $(9+5)\times2\times12=336\ \text{cm}^2$.

::tf TH NB TH VD
Cho hình hộp chữ nhật dài $10$ cm, rộng $6$ cm và cao $4$ cm.
a) Chu vi mặt đáy là $32$ cm.
b) Diện tích một mặt đáy là $60\ \text{cm}^2$.
c) Diện tích xung quanh là $128\ \text{cm}^2$.
d) Diện tích toàn phần là $188\ \text{cm}^2$.
::key Đ Đ Đ S
a) Đúng vì $(10+6)\times2=32$. b) Đúng vì $10\times6=60$. c) Đúng vì $32\times4=128$. d) Sai vì kết quả đúng là $248\ \text{cm}^2$.

::sa VD
Một hình hộp chữ nhật dài $7$ cm, rộng $3$ cm và có diện tích xung quanh $120\ \text{cm}^2$. Chiều cao là bao nhiêu xăng-ti-mét?
::key 6
Chu vi đáy là $(7+3)\times2=20$ cm, nên chiều cao là $120:20=6$ cm.

::sa VD
Một hình hộp chữ nhật dài $5$ cm, rộng $4$ cm và cao $3$ cm. Diện tích toàn phần là bao nhiêu xăng-ti-mét vuông?
::key 94
Diện tích xung quanh là $(5+4)\times2\times3=54\ \text{cm}^2$; hai đáy là $40\ \text{cm}^2$, nên kết quả là $94\ \text{cm}^2$.

::sa VD
Hà làm một hộp bút bằng bìa, không có nắp, dạng hình hộp chữ nhật dài $20$ cm, rộng $8$ cm, cao $5$ cm. Hỏi Hà cần bao nhiêu xăng-ti-mét vuông bìa? (Không tính mép dán.)
::key 440
Bốn mặt bên có diện tích $(20+8)\times2\times5=280\ (\text{cm}^2)$. Mặt đáy có diện tích $20\times8=160\ (\text{cm}^2)$. Hộp không có nắp nên cần $280+160=440\ (\text{cm}^2)$ bìa.
:::
