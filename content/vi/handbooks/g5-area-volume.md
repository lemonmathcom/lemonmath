---
title: "Chu vi, diện tích và thể tích"
slug: chu-vi-dien-tich-the-tich-lop-5
grade: 5
chapter: g5-surface-area-volume
chapters: [g5-perimeter-and-area, g5-area-units, g5-volume-units, g5-surface-area-volume]
description: "Toán lớp 5 • Diện tích tam giác, hình thang, hình tròn; đơn vị đo diện tích, thể tích; hình hộp chữ nhật, hình lập phương. 4 ví dụ, 10 bài tự luyện."
---

## Mở đầu

Nhà Nam muốn làm một bể cá nhỏ bằng kính, không có nắp. Bể dài $60$ cm, rộng $30$ cm và cao $40$ cm. Hỏi cần bao nhiêu xăng-ti-mét vuông kính, và khi đầy nước thì bể chứa được bao nhiêu lít nước?

Để trả lời, em cần đến hai ý tưởng khác nhau: diện tích của những tấm kính bao quanh bể, và thể tích của khoảng trống bên trong. Lớp 5 xây dựng cả hai ý tưởng ấy từng bước một. Em đi từ diện tích hình tam giác, hình tròn đến diện tích và thể tích của những chiếc hộp. Cuốn cẩm nang này gom chúng lại trên cùng một trang. Nhờ vậy, mỗi lần gặp một hình, em có thể bình tĩnh tự hỏi: mình đang đo một mặt phẳng, hay đang đo khoảng không gian chứa bên trong?

:::note Gửi bố mẹ
Con sẽ hiểu diện tích và thể tích sâu hơn rất nhiều khi được cầm nắm chúng bằng tay. Một vỏ hộp bánh mở phẳng ra cho con thấy hình khai triển và diện tích toàn phần. Một ca nước rót vào hộp sữa cho con thấy $1\ \text{dm}^3$ chứa vừa $1$ lít. Vài phút chơi như thế bên bàn bếp thường giúp con nhiều hơn thêm một trang bài tập.
:::

## Kiến thức cần nhớ

:::theorem Diện tích hình tam giác và hình thang
- Hình tam giác có độ dài đáy $a$ và chiều cao $h$ (cùng đơn vị đo) có diện tích
$$S=\dfrac{a\times h}{2}.$$
- Hình thang có độ dài hai đáy $a$, $b$ và chiều cao $h$ (cùng đơn vị đo) có diện tích
$$S=\dfrac{(a+b)\times h}{2}.$$
:::

:::theorem Chu vi và diện tích hình tròn
Với hình tròn có bán kính $r$ và đường kính $d=r\times2$, lấy số pi bằng $3{,}14$:
- chu vi: $C=d\times3{,}14$, hoặc $C=r\times2\times3{,}14$;
- diện tích: $S=r\times r\times3{,}14$.
:::

:::theorem Đơn vị đo diện tích
- Hai đơn vị đo diện tích liền nhau hơn kém nhau $100$ lần: $1\ \text{m}^2=100\ \text{dm}^2$, $1\ \text{dm}^2=100\ \text{cm}^2$.
- $1$ ha $=10\,000\ \text{m}^2$ và $1\ \text{km}^2=100$ ha $=1\,000\,000\ \text{m}^2$.
:::

:::theorem Đơn vị đo thể tích
- Hai đơn vị đo thể tích liền nhau hơn kém nhau $1000$ lần: $1\ \text{m}^3=1000\ \text{dm}^3$, $1\ \text{dm}^3=1000\ \text{cm}^3$.
- $1\ \text{dm}^3=1$ lít, nên $1\ \text{m}^3=1000$ lít.
:::

:::theorem Hình hộp chữ nhật và hình lập phương
Với hình hộp chữ nhật có chiều dài $a$, chiều rộng $b$, chiều cao $c$ (cùng đơn vị đo):
- diện tích xung quanh ($4$ mặt bên) $=(a+b)\times2\times c$;
- diện tích toàn phần $=$ diện tích xung quanh $+\ 2\times a\times b$;
- thể tích $V=a\times b\times c$.

Với hình lập phương cạnh $a$: diện tích xung quanh $=a\times a\times4$, diện tích toàn phần $=a\times a\times6$, thể tích $V=a\times a\times a$.
:::

Nếu cắt theo một số cạnh của hình hộp chữ nhật rồi trải phẳng ra, em được **hình khai triển** của nó: $4$ mặt bên xếp thành một hàng và $2$ mặt đáy. Hình khai triển dưới đây là của một chiếc hộp dài $4$ cm, rộng $2$ cm, cao $3$ cm. Em để ý nhé: bốn mặt bên ghép thành một hình chữ nhật dài, có chiều dài bằng chu vi mặt đáy là $(4+2)\times2=12$ cm. Đó chính là lí do diện tích xung quanh bằng chu vi mặt đáy nhân với chiều cao.

:::diagram Hình khai triển của hình hộp chữ nhật dài 4 cm, rộng 2 cm, cao 3 cm
alt: Hình khai triển của hình hộp chữ nhật: bốn mặt bên xếp thành một hàng, rộng lần lượt 2, 4, 2 và 4 đơn vị, cao 3 đơn vị, một mặt đáy ở phía trên và một mặt đáy ở phía dưới mặt thứ hai
point A 0,0 ""
point B 2,0 ""
point C 6,0 ""
point D 8,0 ""
point E 12,0 ""
point A1 0,3 ""
point B1 2,3 ""
point C1 6,3 ""
point D1 8,3 ""
point E1 12,3 ""
point T1 2,5 ""
point T2 6,5 ""
point U1 2,-2 ""
point U2 6,-2 ""
polygon A B B1 A1
polygon B C C1 B1
polygon C D D1 C1
polygon D E E1 D1
polygon B1 C1 T2 T1
polygon U1 U2 C B
label 1,1.5 "mặt bên"
label 4,1.5 "mặt bên"
label 7,1.5 "mặt bên"
label 10,1.5 "mặt bên"
label 4,4 "mặt đáy"
label 4,-1 "mặt đáy"
label 4,-2.5 "4 cm"
label 1,-0.4 "2 cm"
label -0.7,1.5 "3 cm"
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Diện tích hình tam giác và hình thang

:::example
a) Tính diện tích hình tam giác có độ dài đáy $8$ cm và chiều cao $5$ cm.

b) Một thửa ruộng hình thang có hai đáy dài $120$ m và $80$ m, chiều cao $75$ m. Tính diện tích thửa ruộng theo mét vuông và theo héc-ta.

**Kiến thức:** với hình tam giác, lấy đáy nhân chiều cao rồi chia cho $2$; với hình thang, cộng hai đáy trước. Ngoài ra $1$ ha $=10\,000\ \text{m}^2$.

**Các bước gợi ý**
1. Kiểm tra các độ dài đã cùng đơn vị đo chưa.
2. Ở câu b), chia diện tích cho $10\,000$ để đổi ra héc-ta.

**Lời giải**

a) Diện tích hình tam giác là:
$$8\times5:2=20\ \text{(cm}^2\text{)}.$$

b) Diện tích thửa ruộng là:
$$(120+80)\times75:2=200\times75:2=7500\ \text{(m}^2\text{)}.$$
Vì $1$ ha $=10\,000\ \text{m}^2$ nên $7500\ \text{m}^2=0{,}75$ ha.

Vậy a) $20\ \text{cm}^2$; b) $7500\ \text{m}^2$, tức là $0{,}75$ ha.
:::

### Dạng 2. Chu vi và diện tích hình tròn

:::example
Một mặt bàn hình tròn có đường kính $1{,}2$ m.

a) Tính chu vi mặt bàn.

b) Tính diện tích mặt bàn.

**Kiến thức:** $C=d\times3{,}14$; muốn tính diện tích thì cần bán kính $r=d:2$.

**Các bước gợi ý**
1. Dùng ngay đường kính để tính chu vi.
2. Chia đôi đường kính rồi mới tính diện tích.

**Lời giải**

a) Chu vi mặt bàn là:
$$1{,}2\times3{,}14=3{,}768\ \text{(m)}.$$

b) Bán kính mặt bàn là $1{,}2:2=0{,}6$ m, nên diện tích mặt bàn là:
$$0{,}6\times0{,}6\times3{,}14=1{,}1304\ \text{(m}^2\text{)}.$$

Vậy a) $3{,}768$ m; b) $1{,}1304\ \text{m}^2$.
:::

### Dạng 3. Đổi đơn vị đo diện tích và thể tích

:::example
Viết số thích hợp vào chỗ chấm:

a) $3{,}5$ ha $=\ ?\ \text{m}^2$;

b) $2\ \text{km}^2=\ ?$ ha;

c) $4{,}2\ \text{m}^3=\ ?\ \text{dm}^3=\ ?$ lít;

d) $1500\ \text{cm}^3=\ ?\ \text{dm}^3$.

**Kiến thức:** với diện tích, mỗi bậc giữa hai đơn vị liền nhau là $100$; với thể tích là $1000$. Đổi sang đơn vị bé thì nhân, đổi sang đơn vị lớn thì chia.

**Các bước gợi ý**
1. Xác định mỗi lần đổi là sang đơn vị lớn hơn hay bé hơn.
2. Chuyển dấu phẩy đúng số chữ số.

**Lời giải**

a) $1$ ha $=10\,000\ \text{m}^2$, nên $3{,}5$ ha $=3{,}5\times10\,000=35\,000\ \text{m}^2$.

b) $1\ \text{km}^2=100$ ha, nên $2\ \text{km}^2=200$ ha.

c) $1\ \text{m}^3=1000\ \text{dm}^3$, nên $4{,}2\ \text{m}^3=4200\ \text{dm}^3$. Vì $1\ \text{dm}^3=1$ lít nên đó là $4200$ lít.

d) $1\ \text{dm}^3=1000\ \text{cm}^3$, nên $1500\ \text{cm}^3=1500:1000=1{,}5\ \text{dm}^3$.

Vậy a) $35\,000$; b) $200$; c) $4200$ và $4200$; d) $1{,}5$.
:::

### Dạng 4. Diện tích và thể tích hình hộp chữ nhật, hình lập phương

:::example
Một cửa hàng quà tặng có một chiếc hộp hình lập phương cạnh $15$ cm và một chiếc hộp hình hộp chữ nhật dài $20$ cm, rộng $15$ cm, cao $10$ cm.

a) Hộp nào cần nhiều giấy hơn để bọc kín tất cả các mặt?

b) Hộp nào chứa được nhiều hơn?

**Kiến thức:** "giấy bọc kín các mặt" là diện tích toàn phần; "chứa được nhiều hơn" là so sánh thể tích.

**Các bước gợi ý**
1. Tính diện tích toàn phần của từng hộp.
2. Tính thể tích của từng hộp rồi so sánh.

**Lời giải**

**Hiểu đề.** Đề cho biết cạnh của hình lập phương và ba kích thước của hình hộp chữ nhật. Ta cần so sánh diện tích toàn phần và thể tích của hai hộp.

**Tìm cách giải.** Dùng $a\times a\times6$ và $a\times a\times a$ cho hình lập phương; dùng các công thức của hình hộp chữ nhật cho hộp còn lại.

**Giải.** Diện tích toàn phần của hình lập phương là:
$$15\times15\times6=1350\ \text{(cm}^2\text{)}.$$
Diện tích xung quanh của hình hộp chữ nhật là $(20+15)\times2\times10=700\ \text{cm}^2$, nên diện tích toàn phần của nó là:
$$700+2\times20\times15=700+600=1300\ \text{(cm}^2\text{)}.$$
Thể tích hình lập phương là:
$$15\times15\times15=3375\ \text{(cm}^3\text{)}.$$
Thể tích hình hộp chữ nhật là:
$$20\times15\times10=3000\ \text{(cm}^3\text{)}.$$

**Nhìn lại.** Hình lập phương hơn ở cả hai mặt, dù hình hộp chữ nhật có một cạnh dài hơn. Chỉ một cạnh dài chưa đủ làm chiếc hộp to hơn.

Vậy hộp hình lập phương cần nhiều giấy hơn ($1350\ \text{cm}^2$ so với $1300\ \text{cm}^2$) và cũng chứa được nhiều hơn ($3375\ \text{cm}^3$ so với $3000\ \text{cm}^3$).
:::

## Những lỗi dễ mắc

Những chỗ dưới đây rất dễ nhầm nếu em làm vội. Em đọc từng lỗi và thử tự sửa trước nhé.

:::warning
**Quên chia cho $2$ khi tính diện tích hình tam giác.**

**Dễ nhầm.** Hình tam giác có đáy $8$ cm, chiều cao $5$ cm thì diện tích là $8\times5=40\ \text{cm}^2$.

**Vì sao?** Hình tam giác chỉ bằng một nửa hình chữ nhật có cùng đáy và cùng chiều cao.

**Sửa lại.** $8\times5:2=20\ \text{cm}^2$.
:::

:::warning
**Dùng đường kính thay cho bán kính khi tính diện tích hình tròn.**

**Dễ nhầm.** Mặt bàn có đường kính $1{,}2$ m thì diện tích là $1{,}2\times1{,}2\times3{,}14$.

**Vì sao?** Công thức $S=r\times r\times3{,}14$ dùng bán kính, bằng một nửa đường kính. Dùng $d$ sẽ được diện tích gấp bốn lần.

**Sửa lại.** $r=0{,}6$ m, nên $S=0{,}6\times0{,}6\times3{,}14=1{,}1304\ \text{m}^2$.
:::

:::warning
**Đổi đơn vị đo diện tích theo bậc $10$ thay vì $100$.**

**Dễ nhầm.** $3\ \text{m}^2=30\ \text{dm}^2$.

**Vì sao?** Hình vuông cạnh $1$ m chứa được $10$ hàng, mỗi hàng $10$ hình vuông cạnh $1$ dm, tức là $100$ hình.

**Sửa lại.** $3\ \text{m}^2=300\ \text{dm}^2$.
:::

:::warning
**Nhân các độ dài khác đơn vị đo.**

**Dễ nhầm.** Chiếc hộp dài $2$ m, rộng $50$ cm, cao $30$ cm có thể tích $2\times50\times30=3000\ \text{m}^3$.

**Vì sao?** Ba độ dài chưa cùng đơn vị nên tích ấy không có nghĩa. Kết quả cũng quá lớn so với một chiếc hộp.

**Sửa lại.** Đổi hết ra mét: $2\times0{,}5\times0{,}3=0{,}3\ \text{m}^3$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây khó dần. Em thử tự làm trên giấy nháp trước, rồi mới mở lời giải ra so nhé.

**Tự kiểm tra.** Em quay lại bể cá không nắp của nhà Nam nhé. Những mặt nào cần kính, vậy công thức nào cho số kính, và công thức nào cho lượng nước? Em nhớ rằng $1\ \text{dm}^3$ chứa vừa $1$ lít.

### Nhận biết

:::exercise Nhận biết
a) Tính diện tích hình tam giác có độ dài đáy $14$ cm và chiều cao $9$ cm.

b) Tính diện tích hình thang có hai đáy dài $9$ dm và $5$ dm, chiều cao $4$ dm.

::hint
**Kiến thức:** hình tam giác: đáy $\times$ chiều cao $:2$. Hình thang: (tổng hai đáy) $\times$ chiều cao $:2$.

**Các bước gợi ý**
1. Kiểm tra các độ dài đã cùng đơn vị đo chưa.
2. Ở câu b), cộng hai đáy trước.

::solution
a) Diện tích hình tam giác là:
$$14\times9:2=63\ \text{(cm}^2\text{)}.$$

b) Diện tích hình thang là:
$$(9+5)\times4:2=14\times4:2=28\ \text{(dm}^2\text{)}.$$

**Đáp số.** a) $63\ \text{cm}^2$; b) $28\ \text{dm}^2$.
:::

:::exercise Nhận biết
Viết số thích hợp vào chỗ chấm:

a) $5\ \text{m}^2\ 8\ \text{dm}^2=\ ?\ \text{m}^2$;

b) $0{,}25\ \text{km}^2=\ ?$ ha;

c) $3\ \text{m}^3=\ ?\ \text{dm}^3$;

d) $2{,}5\ \text{dm}^3=\ ?\ \text{cm}^3$.

::hint
**Kiến thức:** đơn vị đo diện tích đi theo bậc $100$, đơn vị đo thể tích đi theo bậc $1000$.

**Các bước gợi ý**
1. Ở câu a), $1\ \text{dm}^2=\dfrac{1}{100}\ \text{m}^2$.
2. Đổi sang đơn vị bé thì nhân.

::solution
a) $8\ \text{dm}^2=\dfrac{8}{100}\ \text{m}^2=0{,}08\ \text{m}^2$, nên $5\ \text{m}^2\ 8\ \text{dm}^2=5{,}08\ \text{m}^2$.

b) $1\ \text{km}^2=100$ ha, nên $0{,}25\ \text{km}^2=0{,}25\times100=25$ ha.

c) $1\ \text{m}^3=1000\ \text{dm}^3$, nên $3\ \text{m}^3=3000\ \text{dm}^3$.

d) $1\ \text{dm}^3=1000\ \text{cm}^3$, nên $2{,}5\ \text{dm}^3=2{,}5\times1000=2500\ \text{cm}^3$.

**Đáp số.** a) $5{,}08$; b) $25$; c) $3000$; d) $2500$.
:::

### Thông hiểu

:::exercise Thông hiểu
Một hình tròn có bán kính $5$ cm. Tính chu vi và diện tích hình tròn đó.

::hint
**Kiến thức:** $C=r\times2\times3{,}14$ và $S=r\times r\times3{,}14$.

**Các bước gợi ý**
1. Thay $r=5$ vào từng công thức.
2. Ghi đơn vị: cm cho chu vi, $\text{cm}^2$ cho diện tích.

::solution
Chu vi hình tròn là:
$$5\times2\times3{,}14=31{,}4\ \text{(cm)}.$$

Diện tích hình tròn là:
$$5\times5\times3{,}14=78{,}5\ \text{(cm}^2\text{)}.$$

**Đáp số.** $31{,}4$ cm; $78{,}5\ \text{cm}^2$.
:::

:::exercise Thông hiểu
Một hình hộp chữ nhật dài $8$ dm, rộng $5$ dm, cao $4$ dm. Tính diện tích xung quanh, diện tích toàn phần và thể tích của hình hộp đó.

::hint
**Kiến thức:** diện tích xung quanh $=$ chu vi mặt đáy $\times$ chiều cao; diện tích toàn phần $=$ diện tích xung quanh $+$ hai mặt đáy; thể tích $=$ dài $\times$ rộng $\times$ cao.

**Các bước gợi ý**
1. Tính chu vi mặt đáy $(8+5)\times2$.
2. Dùng nó để tính diện tích xung quanh, rồi cộng thêm hai mặt đáy.

::solution
Diện tích xung quanh là:
$$(8+5)\times2\times4=104\ \text{(dm}^2\text{)}.$$

Diện tích toàn phần là:
$$104+2\times8\times5=104+80=184\ \text{(dm}^2\text{)}.$$

Thể tích là:
$$8\times5\times4=160\ \text{(dm}^3\text{)}.$$

**Đáp số.** $104\ \text{dm}^2$; $184\ \text{dm}^2$; $160\ \text{dm}^3$.
:::

:::exercise Thông hiểu
Một hình lập phương có cạnh $1{,}5$ m. Tính diện tích xung quanh, diện tích toàn phần và thể tích của hình lập phương đó.

::hint
**Kiến thức:** mỗi mặt có diện tích $a\times a$; hình lập phương có $4$ mặt bên và tất cả $6$ mặt.

**Các bước gợi ý**
1. Tính diện tích một mặt $1{,}5\times1{,}5$.
2. Nhân với $4$, với $6$, và nhân thêm với $1{,}5$ để được thể tích.

::solution
Diện tích một mặt là $1{,}5\times1{,}5=2{,}25\ \text{m}^2$.

Diện tích xung quanh là:
$$2{,}25\times4=9\ \text{(m}^2\text{)}.$$

Diện tích toàn phần là:
$$2{,}25\times6=13{,}5\ \text{(m}^2\text{)}.$$

Thể tích là:
$$1{,}5\times1{,}5\times1{,}5=3{,}375\ \text{(m}^3\text{)}.$$

**Đáp số.** $9\ \text{m}^2$; $13{,}5\ \text{m}^2$; $3{,}375\ \text{m}^3$.
:::

### Vận dụng

:::exercise Vận dụng
Một căn phòng dạng hình hộp chữ nhật dài $5$ m, rộng $4$ m, cao $3$ m. Gia đình muốn sơn bốn bức tường. Cửa ra vào và các cửa sổ có diện tích $6{,}5\ \text{m}^2$ và không sơn. Hỏi diện tích tường cần sơn là bao nhiêu mét vuông?

::hint
**Kiến thức:** bốn bức tường chính là diện tích xung quanh của căn phòng.

**Các bước gợi ý**
1. Đề cho biết gì? Hỏi gì?
2. Tính diện tích xung quanh, rồi trừ đi phần cửa.

::solution
Bài giải

Diện tích bốn bức tường là:
$$(5+4)\times2\times3=54\ \text{(m}^2\text{)}.$$

Diện tích cần sơn là:
$$54-6{,}5=47{,}5\ \text{(m}^2\text{)}.$$

Vậy diện tích tường cần sơn là $47{,}5\ \text{m}^2$.

**Đáp số.** $47{,}5\ \text{m}^2$.
:::

:::exercise Vận dụng
Một bể nước dạng hình hộp chữ nhật dài $2$ m, rộng $1{,}2$ m, cao $1$ m.

a) Khi đầy, bể chứa được bao nhiêu lít nước?

b) Hiện mực nước trong bể cao $0{,}8$ m. Hỏi trong bể đang có bao nhiêu lít nước?

::hint
**Kiến thức:** tính thể tích theo $\text{m}^3$, rồi dùng $1\ \text{m}^3=1000$ lít. Khi mực nước cao $0{,}8$ m, phần nước cũng là một hình hộp chữ nhật cao $0{,}8$ m.

**Các bước gợi ý**
1. Nhân ba kích thước của bể.
2. Ở câu b), dùng $0{,}8$ m thay cho chiều cao.

::solution
Bài giải

a) Thể tích của bể là:
$$2\times1{,}2\times1=2{,}4\ \text{(m}^3\text{)}.$$
Vì $1\ \text{m}^3=1000$ lít nên khi đầy, bể chứa được $2{,}4\times1000=2400$ lít nước.

b) Thể tích nước trong bể là:
$$2\times1{,}2\times0{,}8=1{,}92\ \text{(m}^3\text{)},$$
tức là $1{,}92\times1000=1920$ lít.

**Đáp số.** a) $2400$ lít; b) $1920$ lít.
:::

:::exercise Vận dụng
Giả sử bánh của một chiếc xe đạp có đường kính $0{,}65$ m. Hỏi khi bánh xe lăn được $100$ vòng thì xe đạp đi được bao nhiêu mét?

::hint
**Kiến thức:** mỗi vòng lăn, xe đi được một quãng bằng chu vi bánh xe.

**Các bước gợi ý**
1. Tính chu vi bánh xe $d\times3{,}14$.
2. Nhân với $100$.

::solution
Bài giải

Mỗi vòng, xe đạp đi được một quãng bằng chu vi bánh xe:
$$0{,}65\times3{,}14=2{,}041\ \text{(m)}.$$

Lăn $100$ vòng, xe đạp đi được:
$$2{,}041\times100=204{,}1\ \text{(m)}.$$

Vậy xe đạp đi được $204{,}1$ m.

**Đáp số.** $204{,}1$ m.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Một hình lập phương có cạnh $4$ cm. Hình lập phương thứ hai có cạnh $8$ cm, dài gấp đôi. Hỏi thể tích hình thứ hai gấp mấy lần thể tích hình thứ nhất? Diện tích toàn phần gấp mấy lần?

::hint
**Kiến thức:** tính cho cả hai hình rồi chia. Cạnh gấp đôi không có nghĩa là mọi thứ đều gấp đôi.

**Các bước gợi ý**
1. Tính thể tích và diện tích toàn phần của từng hình.
2. Lấy kết quả lớn chia cho kết quả bé.

::solution
Thể tích hình lập phương nhỏ là $4\times4\times4=64\ \text{cm}^3$, thể tích hình lập phương lớn là $8\times8\times8=512\ \text{cm}^3$. Vì $512:64=8$ nên thể tích gấp $8$ lần.

Diện tích toàn phần hình nhỏ là $4\times4\times6=96\ \text{cm}^2$, của hình lớn là $8\times8\times6=384\ \text{cm}^2$. Vì $384:96=4$ nên diện tích toàn phần gấp $4$ lần.

Điều này rất hợp lí: mỗi mặt lớn lên $2\times2=4$ lần, còn thể tích lớn lên $2\times2\times2=8$ lần.

**Đáp số.** Thể tích gấp $8$ lần; diện tích toàn phần gấp $4$ lần.
:::

:::exercise Vận dụng cao
Một hình thang có diện tích $36\ \text{cm}^2$, hai đáy dài $7$ cm và $5$ cm. Tính chiều cao của hình thang.

::hint
**Kiến thức:** diện tích $=$ (tổng hai đáy) $\times$ chiều cao $:2$, nên ta làm ngược lại: chiều cao $=$ diện tích $\times2:$ (tổng hai đáy).

**Các bước gợi ý**
1. Tính tổng hai đáy.
2. Đi ngược các bước của công thức.

::solution
Tổng độ dài hai đáy là $7+5=12$ cm.

Vì $12\times\text{chiều cao}:2=36$ nên $12\times\text{chiều cao}=72$, do đó chiều cao là:
$$36\times2:12=6\ \text{(cm)}.$$

Thử lại: $(7+5)\times6:2=36$. Đúng.

**Đáp số.** $6$ cm.
:::

## Học tiếp

Nếu một công thức nào đó cứ trôi tuột khỏi trí nhớ, em mở lại bài học của nó và nhìn kĩ hình vẽ giải thích nhé. Khi hiểu vì sao công thức đúng, em sẽ khó quên nó hơn nhiều. Đây là những bài học làm nền cho cẩm nang.

- [Hình tam giác, hình thang và diện tích](lesson:area-of-a-triangle)
- [Đường tròn. Chu vi và diện tích hình tròn](lesson:circumference-area-circle)
- [Ki-lô-mét vuông. Héc-ta. Các đơn vị đo diện tích](lesson:square-kilometres-hectares)
- [Thể tích của một hình. Xăng-ti-mét khối, đề-xi-mét khối, mét khối](lesson:volume-of-a-shape)
- [Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ](lesson:nets-of-solids)
- [Diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật](lesson:surface-area-of-a-cuboid)
- [Diện tích xung quanh và diện tích toàn phần của hình lập phương](lesson:surface-area-of-a-cube)
- [Thể tích của hình hộp chữ nhật](lesson:volume-of-a-cuboid)
- [Thể tích của hình lập phương](lesson:volume-of-a-cube)

Khi đã sẵn sàng, em thử bài ôn tập chương [Một số hình phẳng](review:g5-perimeter-and-area) và chương [Diện tích và thể tích của một số hình khối](review:g5-surface-area-volume). Trước giờ kiểm tra, em hít một hơi thật sâu và tự hỏi hai câu quen thuộc: các độ dài đã cùng đơn vị chưa, và mình đang đo một mặt hay một khoảng không gian?
