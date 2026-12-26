---
title: "Thời gian, vận tốc và chuyển động đều"
slug: thoi-gian-van-toc-lop-5
grade: 5
chapter: g5-time-and-speed
chapters: [g5-time-and-speed]
description: "Toán lớp 5 • Số đo thời gian, cộng trừ nhân chia số đo thời gian, vận tốc, quãng đường và thời gian. Học qua 4 ví dụ, tự luyện 10 bài có lời giải."
---

## Mở đầu

Giả sử một chiếc xe khách rời thành phố lúc $6$ giờ $45$ phút sáng, chạy $120$ km ra biển với vận tốc đều $48$ km/giờ. Các bạn nhỏ trên xe cứ hỏi đi hỏi lại một câu: mấy giờ thì mình tới nơi?

Để trả lời, em cần đến hai kĩ năng mà lớp 5 đặt cạnh nhau. Kĩ năng thứ nhất là tính toán với số đo thời gian, nơi $60$ phút chứ không phải $100$ phút mới làm thành một giờ. Kĩ năng thứ hai là mối liên hệ giữa vận tốc, quãng đường và thời gian. Nhờ nó, em tìm được một đại lượng khi biết hai đại lượng kia. Cuốn cẩm nang này gom cả hai kĩ năng về một chỗ. Nhờ vậy, mỗi bài toán chuyển động sẽ chỉ còn là vài bước nhẹ nhàng nối tiếp nhau, chứ không còn là một câu đố rối rắm.

:::note Gửi bố mẹ
Bài toán về thời gian trở nên sống động nhất trên những chuyến đi thật. Trên đường đến trường hay về quê, bố mẹ có thể nhờ con ghi lại giờ xuất phát và giờ đến nơi. Sau đó, bố mẹ cùng con tính xem chuyến đi mất bao lâu. Nếu gặp biển báo ghi quãng đường, con còn có thể ước lượng vận tốc trung bình của cả nhà. Đó là một cách thật nhẹ nhàng để con thấy toán học đang kể về chính thế giới ngoài ô cửa xe.
:::

## Kiến thức cần nhớ

:::theorem Các đơn vị đo thời gian
- $1$ thế kỉ $=100$ năm; $1$ năm $=12$ tháng; $1$ tuần $=7$ ngày; $1$ ngày $=24$ giờ.
- $1$ giờ $=60$ phút; $1$ phút $=60$ giây.
- Năm thường có $365$ ngày. Cứ $4$ năm lại có một **năm nhuận** với $366$ ngày, vì khi đó tháng Hai có $29$ ngày.

Khi đổi giữa giờ và phút, em nhân hoặc chia với $60$, không phải $100$: $0{,}5$ giờ $=30$ phút, $0{,}25$ giờ $=15$ phút, $1{,}5$ giờ $=1$ giờ $30$ phút.
:::

:::theorem Cộng, trừ số đo thời gian
1. Cộng hoặc trừ các số đo theo từng loại đơn vị: giờ với giờ, phút với phút.
2. Khi cộng, nếu số phút từ $60$ trở lên thì đổi $60$ phút thành $1$ giờ.
3. Khi trừ, nếu số phút không đủ để trừ thì đổi $1$ giờ thành $60$ phút trước.
:::

:::theorem Nhân, chia số đo thời gian với một số
- **Nhân:** nhân từng số đo với số đó, rồi đổi $60$ phút thành $1$ giờ (và $60$ giây thành $1$ phút) nếu được.
- **Chia:** chia số giờ trước; đổi số giờ dư ra phút, cộng với số phút đã có, rồi chia tiếp số phút.
:::

:::theorem Vận tốc, quãng đường và thời gian của chuyển động đều
Vận tốc của một chuyển động đều là quãng đường đi được trong một đơn vị thời gian:
$$v=s:t,\qquad s=v\times t,\qquad t=s:v.$$
Các đơn vị phải khớp nhau: nếu vận tốc tính bằng km/giờ thì thời gian tính bằng giờ và quãng đường tính bằng ki-lô-mét; nếu vận tốc tính bằng m/giây thì dùng giây và mét.
:::

Sơ đồ đoạn thẳng cho em thấy vì sao $s=v\times t$. Khi một ô tô đi với vận tốc $40$ km/giờ trong $3$ giờ, mỗi giờ trôi qua lại nối thêm một đoạn $40$ km. Vì thế, cả quãng đường dài $40\times3=120$ km.

:::diagram Ô tô đi 40 km/giờ trong 3 giờ: 3 đoạn bằng nhau, mỗi đoạn 40 km
alt: Một đoạn thẳng từ A đến B chia thành ba phần bằng nhau, phía trên mỗi phần ghi 40 km, phía dưới ghi 1 giờ, cả đoạn thẳng ghi 120 km
point A 0,0 below-left
point B 12,0 below-right
point M1 4,-0.25 ""
point N1 4,0.25 ""
point M2 8,-0.25 ""
point N2 8,0.25 ""
segment A B
segment M1 N1
segment M2 N2
label 2,0.6 "40 km"
label 6,0.6 "40 km"
label 10,0.6 "40 km"
label 2,-0.6 "1 giờ"
label 6,-0.6 "1 giờ"
label 10,-0.6 "1 giờ"
label 6,1.4 "120 km"
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Đổi, cộng và trừ số đo thời gian

:::example
a) Viết $2{,}25$ giờ và $135$ phút dưới dạng số giờ và số phút.

b) Tính $3$ giờ $48$ phút $+\ 2$ giờ $25$ phút.

c) Tính $9$ giờ $15$ phút $-\ 4$ giờ $40$ phút.

**Kiến thức:** một giờ có $60$ phút, nên ta đổi theo từng nhóm $60$, không theo chục hay trăm.

**Các bước gợi ý**
1. Câu a): $0{,}25$ giờ là một phần tư của $60$ phút; $135$ phút chứa được bao nhiêu lần $60$ phút?
2. Câu b) và c): tính phần phút trước, đổi đơn vị khi cần.

**Lời giải**

a) $0{,}25$ giờ $=0{,}25\times60=15$ phút, nên $2{,}25$ giờ $=2$ giờ $15$ phút. Ngoài ra $135=2\times60+15$, nên $135$ phút $=2$ giờ $15$ phút.

b) Cộng theo từng loại đơn vị, ta được $5$ giờ $73$ phút. Vì $73$ phút $=1$ giờ $13$ phút nên tổng là $6$ giờ $13$ phút.

c) Số phút ở số bị trừ ít hơn ($15<40$), nên ta đổi $1$ giờ thành $60$ phút:
$$9\ \text{giờ}\ 15\ \text{phút}=8\ \text{giờ}\ 75\ \text{phút}.$$
Khi đó $8$ giờ $75$ phút $-\ 4$ giờ $40$ phút $=4$ giờ $35$ phút.

Vậy a) cả hai đều bằng $2$ giờ $15$ phút; b) $6$ giờ $13$ phút; c) $4$ giờ $35$ phút.
:::

### Dạng 2. Nhân, chia số đo thời gian với một số

:::example
a) Tính $2$ giờ $35$ phút $\times\ 4$.

b) Làm đều tay như nhau, một bác thợ đan được $6$ chiếc giỏ trong $7$ giờ $30$ phút. Hỏi đan một chiếc giỏ hết bao lâu?

**Kiến thức:** nhân hoặc chia theo từng loại đơn vị, rồi đổi giữa giờ và phút.

**Các bước gợi ý**
1. Câu a): nhân số giờ và số phút, rồi đổi phần phút.
2. Câu b): chia $7$ giờ cho $6$, đổi số giờ dư ra phút, rồi chia tiếp số phút.

**Lời giải**

a) $2\times4=8$ (giờ) và $35\times4=140$ (phút), ta được $8$ giờ $140$ phút. Vì $140$ phút $=2$ giờ $20$ phút nên tích là $10$ giờ $20$ phút.

b) Ta tính $7$ giờ $30$ phút $:\ 6$. Trước hết, $7:6=1$ (giờ), dư $1$ giờ. Một giờ dư là $60$ phút, cộng với $30$ phút được $90$ phút. Rồi $90:6=15$ (phút). Vậy đan một chiếc giỏ hết $1$ giờ $15$ phút.

Thử lại: $1$ giờ $15$ phút $\times\ 6=6$ giờ $90$ phút $=7$ giờ $30$ phút. Đúng.

Vậy a) $10$ giờ $20$ phút; b) $1$ giờ $15$ phút.
:::

### Dạng 3. Tìm vận tốc, quãng đường và thời gian

:::example
a) Một người đi xe đạp được $27$ km trong $1$ giờ $30$ phút. Tính vận tốc của người đó.

b) Một vận động viên chạy $100$ m hết $12{,}5$ giây. Tính vận tốc của vận động viên theo m/giây.

c) Một ô tô đi với vận tốc $55$ km/giờ trong $2$ giờ $24$ phút. Hỏi ô tô đi được bao nhiêu ki-lô-mét?

**Kiến thức:** $v=s:t$ và $s=v\times t$, với thời gian viết cùng đơn vị với vận tốc.

**Các bước gợi ý**
1. Đổi $1$ giờ $30$ phút và $2$ giờ $24$ phút ra số giờ dạng số thập phân.
2. Chọn công thức cho đại lượng cần tìm.

**Lời giải**

a) $1$ giờ $30$ phút $=1{,}5$ giờ. Vận tốc của người đi xe đạp là:
$$v=27:1{,}5=18\ \text{(km/giờ)}.$$

b) Vận tốc của vận động viên là:
$$v=100:12{,}5=8\ \text{(m/giây)}.$$

c) $24$ phút $=24:60=0{,}4$ giờ, nên $2$ giờ $24$ phút $=2{,}4$ giờ. Quãng đường ô tô đi được là:
$$s=55\times2{,}4=132\ \text{(km)}.$$

Vậy a) $18$ km/giờ; b) $8$ m/giây; c) $132$ km.
:::

### Dạng 4. Chuyến đi có nghỉ dọc đường

:::example
Một người đi xe máy khởi hành lúc $7$ giờ $20$ phút, đi quãng đường $90$ km với vận tốc $36$ km/giờ và nghỉ dọc đường $15$ phút. Hỏi người đó đến nơi lúc mấy giờ?

**Kiến thức:** thời gian đi trên đường $=s:v$; cộng thêm thời gian nghỉ, rồi cộng tất cả vào giờ khởi hành.

**Các bước gợi ý**
1. Tìm thời gian đi xe và đổi ra giờ, phút.
2. Cộng thêm thời gian nghỉ, rồi cộng vào $7$ giờ $20$ phút.

**Lời giải**

**Hiểu đề.** Đề cho biết giờ khởi hành, quãng đường, vận tốc và thời gian nghỉ. Đề hỏi giờ đến nơi.

**Tìm cách giải.** Tìm thời gian đi xe, cộng thêm thời gian nghỉ, rồi cộng tổng đó vào giờ khởi hành.

**Giải.** Thời gian đi xe là:
$$t=90:36=2{,}5\ \text{(giờ)},$$
tức là $2$ giờ $30$ phút. Kể cả lúc nghỉ, chuyến đi kéo dài:
$$2\ \text{giờ}\ 30\ \text{phút}+15\ \text{phút}=2\ \text{giờ}\ 45\ \text{phút}.$$
Người đó đến nơi lúc:
$$7\ \text{giờ}\ 20\ \text{phút}+2\ \text{giờ}\ 45\ \text{phút}=9\ \text{giờ}\ 65\ \text{phút}=10\ \text{giờ}\ 5\ \text{phút}.$$

**Nhìn lại.** Nếu không nghỉ, người đó sẽ đến lúc $9$ giờ $50$ phút; $15$ phút nghỉ đẩy giờ đến thành $10$ giờ $5$ phút. Kết quả hợp lí.

Vậy người đó đến nơi lúc $10$ giờ $5$ phút.
:::

## Những lỗi dễ mắc

Nhiều bạn nhỏ cũng hay nhầm ở những chỗ dưới đây. Em đọc chậm từng lỗi nhé, lần sau em sẽ tự nhận ra.

:::warning
**Viết số phút như thể là phần mười của giờ.**

**Dễ nhầm.** $1$ giờ $30$ phút $=1{,}3$ giờ.

**Vì sao?** Ba mươi phút là nửa giờ, chứ không phải ba phần mười giờ.

**Sửa lại.** $30$ phút $=30:60=0{,}5$ giờ, nên $1$ giờ $30$ phút $=1{,}5$ giờ.
:::

:::warning
**Lấy số phút lớn trừ số phút bé cho tiện.**

**Dễ nhầm.** $9$ giờ $15$ phút $-\ 4$ giờ $40$ phút $=5$ giờ $25$ phút.

**Vì sao?** Ở đây đã tính $40-15$ thay cho $15-40$. Khi số phút không đủ trừ, em mượn $1$ giờ thành $60$ phút.

**Sửa lại.** $8$ giờ $75$ phút $-\ 4$ giờ $40$ phút $=4$ giờ $35$ phút.
:::

:::warning
**Vận tốc tính theo km/giờ mà thời gian lại tính theo phút.**

**Dễ nhầm.** Đi với vận tốc $45$ km/giờ trong $30$ phút thì quãng đường là $45\times30=1350$ km.

**Vì sao?** Vận tốc cho biết quãng đường đi trong một giờ, nên thời gian phải tính bằng giờ. Kết quả cũng quá dài so với nửa giờ đi đường.

**Sửa lại.** $30$ phút $=0{,}5$ giờ, nên $s=45\times0{,}5=22{,}5$ km.
:::

:::warning
**Coi giờ trên đồng hồ như số thập phân.**

**Dễ nhầm.** Từ $8$ giờ $30$ phút đến $10$ giờ $15$ phút là $10{,}15-8{,}30=1{,}85$ giờ.

**Vì sao?** Số phút được đếm trên $60$, chứ không phải phần trăm của giờ.

**Sửa lại.** $10$ giờ $15$ phút $-\ 8$ giờ $30$ phút $=9$ giờ $75$ phút $-\ 8$ giờ $30$ phút $=1$ giờ $45$ phút.
:::

## Tự luyện theo bốn mức

Em bắt đầu từ mức dễ nhất nhé. Làm xong một bài, em mở lời giải so lại từng bước.

**Tự kiểm tra.** Em quay lại chiếc xe khách ở đầu cẩm nang nhé. Đi $120$ km với vận tốc $48$ km/giờ thì mất bao lâu? Em viết thời gian ấy thành giờ và phút thế nào, và cộng vào $6$ giờ $45$ phút thì được mấy giờ?

### Nhận biết

:::exercise Nhận biết
Viết số thích hợp vào chỗ chấm:

a) $3$ giờ $20$ phút $=\ ?$ phút;

b) $4{,}5$ phút $=\ ?$ giây;

c) $1{,}25$ giờ $=\ ?$ giờ $?$ phút;

d) $2$ ngày $6$ giờ $=\ ?$ giờ.

::hint
**Kiến thức:** $1$ giờ $=60$ phút, $1$ phút $=60$ giây, $1$ ngày $=24$ giờ.

**Các bước gợi ý**
1. Đổi sang đơn vị bé hơn thì nhân với $60$ hoặc với $24$.
2. Ở câu c), chỉ đổi phần thập phân $0{,}25$ giờ ra phút.

::solution
a) $3$ giờ $=3\times60=180$ phút, nên $3$ giờ $20$ phút $=180+20=200$ phút.

b) $4{,}5$ phút $=4{,}5\times60=270$ giây.

c) $0{,}25$ giờ $=0{,}25\times60=15$ phút, nên $1{,}25$ giờ $=1$ giờ $15$ phút.

d) $2$ ngày $=2\times24=48$ giờ, nên $2$ ngày $6$ giờ $=48+6=54$ giờ.

**Đáp số.** a) $200$; b) $270$; c) $1$ giờ $15$ phút; d) $54$.
:::

:::exercise Nhận biết
a) Năm $2028$ có phải năm nhuận không? Tháng Hai năm $2028$ có bao nhiêu ngày, và cả năm $2028$ có bao nhiêu ngày?

b) Năm $2026$ thuộc thế kỉ nào?

::hint
**Kiến thức:** cứ $4$ năm có một năm nhuận, và năm $2024$ là năm nhuận; thế kỉ XXI bắt đầu từ năm $2001$ và kết thúc năm $2100$.

**Các bước gợi ý**
1. Đếm thêm $4$ năm kể từ năm $2024$.
2. Xem năm $2026$ nằm trong khoảng $100$ năm nào.

::solution
a) Năm $2024$ là năm nhuận, và $2024+4=2028$, nên năm $2028$ cũng là năm nhuận. Tháng Hai năm $2028$ có $29$ ngày, và cả năm $2028$ có $366$ ngày.

b) Thế kỉ XXI kéo dài từ năm $2001$ đến năm $2100$, nên năm $2026$ thuộc thế kỉ XXI.

**Đáp số.** a) Có; $29$ ngày và $366$ ngày; b) thế kỉ XXI.
:::

### Thông hiểu

:::exercise Thông hiểu
Tính:

a) $5$ giờ $35$ phút $+\ 3$ giờ $48$ phút;

b) $6$ phút $15$ giây $-\ 2$ phút $40$ giây.

::hint
**Kiến thức:** khi cộng, đổi $60$ phút thành $1$ giờ; khi trừ, mượn $1$ phút thành $60$ giây.

**Các bước gợi ý**
1. Tính với đơn vị bé trước.
2. Đổi hoặc mượn, rồi tính nốt.

::solution
a) Cộng theo từng loại đơn vị, ta được $8$ giờ $83$ phút. Vì $83$ phút $=1$ giờ $23$ phút nên tổng là $9$ giờ $23$ phút.

b) Số giây ở số bị trừ ít hơn ($15<40$), nên ta đổi $1$ phút thành $60$ giây:
$$6\ \text{phút}\ 15\ \text{giây}=5\ \text{phút}\ 75\ \text{giây}.$$
Khi đó $5$ phút $75$ giây $-\ 2$ phút $40$ giây $=3$ phút $35$ giây.

**Đáp số.** a) $9$ giờ $23$ phút; b) $3$ phút $35$ giây.
:::

:::exercise Thông hiểu
Tính:

a) $3$ phút $25$ giây $\times\ 4$;

b) $10$ giờ $48$ phút $:\ 4$.

::hint
**Kiến thức:** nhân hoặc chia theo từng loại đơn vị, rồi đổi giữa hai đơn vị liền nhau.

**Các bước gợi ý**
1. Câu a): nhân, rồi đổi số giây thừa ra phút.
2. Câu b): chia số giờ, đổi số giờ dư ra phút, rồi chia tiếp số phút.

::solution
a) $3\times4=12$ (phút) và $25\times4=100$ (giây), ta được $12$ phút $100$ giây. Vì $100$ giây $=1$ phút $40$ giây nên tích là $13$ phút $40$ giây.

b) $10:4=2$ (giờ), dư $2$ giờ $=120$ phút. Cộng với $48$ phút được $168$ phút, và $168:4=42$ (phút). Vậy thương là $2$ giờ $42$ phút.

**Đáp số.** a) $13$ phút $40$ giây; b) $2$ giờ $42$ phút.
:::

:::exercise Thông hiểu
a) Một ô tô đi được $63$ km trong $1$ giờ $45$ phút. Tính vận tốc của ô tô.

b) Mai đi bộ với vận tốc $4{,}2$ km/giờ trong $30$ phút. Hỏi Mai đi được bao nhiêu ki-lô-mét?

c) Đi xe đạp $13{,}5$ km với vận tốc $9$ km/giờ thì hết bao lâu?

::hint
**Kiến thức:** $v=s:t$, $s=v\times t$, $t=s:v$, với thời gian tính bằng giờ.

**Các bước gợi ý**
1. Đổi $1$ giờ $45$ phút và $30$ phút ra giờ.
2. Chọn công thức cho đại lượng đề hỏi.

::solution
a) $45$ phút $=45:60=0{,}75$ giờ, nên $1$ giờ $45$ phút $=1{,}75$ giờ. Vận tốc của ô tô là:
$$v=63:1{,}75=36\ \text{(km/giờ)}.$$

b) $30$ phút $=0{,}5$ giờ. Quãng đường Mai đi được là:
$$s=4{,}2\times0{,}5=2{,}1\ \text{(km)}.$$

c) Thời gian đi xe đạp là:
$$t=13{,}5:9=1{,}5\ \text{(giờ)},$$
tức là $1$ giờ $30$ phút.

**Đáp số.** a) $36$ km/giờ; b) $2{,}1$ km; c) $1$ giờ $30$ phút.
:::

### Vận dụng

:::exercise Vận dụng
Một xe buýt khởi hành lúc $13$ giờ $45$ phút và đến nơi lúc $16$ giờ $15$ phút. Quãng đường xe đi dài $95$ km.

a) Hỏi xe buýt đi hết bao nhiêu thời gian?

b) Tính vận tốc của xe buýt.

::hint
**Kiến thức:** thời gian đi $=$ giờ đến $-$ giờ khởi hành; rồi $v=s:t$ với $t$ tính bằng giờ.

**Các bước gợi ý**
1. Trừ hai số đo thời gian, mượn $1$ giờ nếu số phút không đủ trừ.
2. Viết thời gian đi thành số giờ dạng số thập phân rồi mới chia.

::solution
Bài giải

a) Thời gian xe buýt đi là:
$$16\ \text{giờ}\ 15\ \text{phút}-13\ \text{giờ}\ 45\ \text{phút}=15\ \text{giờ}\ 75\ \text{phút}-13\ \text{giờ}\ 45\ \text{phút}=2\ \text{giờ}\ 30\ \text{phút}.$$

b) $2$ giờ $30$ phút $=2{,}5$ giờ. Vận tốc của xe buýt là:
$$v=95:2{,}5=38\ \text{(km/giờ)}.$$

Vậy xe buýt đi hết $2$ giờ $30$ phút, với vận tốc $38$ km/giờ.

**Đáp số.** a) $2$ giờ $30$ phút; b) $38$ km/giờ.
:::

:::exercise Vận dụng
Lan đạp xe $3{,}6$ km từ nhà đến trường với vận tốc $12$ km/giờ. Trường vào học lúc $7$ giờ, và Lan muốn đến sớm $5$ phút. Hỏi Lan phải đi từ nhà muộn nhất lúc mấy giờ?

::hint
**Kiến thức:** tính ngược từ giờ Lan muốn đến trường.

**Các bước gợi ý**
1. Đề cho biết gì? Hỏi gì?
2. Tìm thời gian đạp xe theo phút, rồi lấy $6$ giờ $55$ phút trừ đi.

::solution
Bài giải

Lan muốn đến trường lúc $7$ giờ $-\ 5$ phút $=6$ giờ $55$ phút.

Thời gian đạp xe là:
$$t=3{,}6:12=0{,}3\ \text{(giờ)},$$
mà $0{,}3$ giờ $=0{,}3\times60=18$ phút.

Lan phải đi từ nhà muộn nhất lúc:
$$6\ \text{giờ}\ 55\ \text{phút}-18\ \text{phút}=6\ \text{giờ}\ 37\ \text{phút}.$$

Vậy Lan phải đi từ nhà muộn nhất lúc $6$ giờ $37$ phút.

**Đáp số.** $6$ giờ $37$ phút.
:::

:::exercise Vận dụng
Mỗi ngày Nam tập đàn $1$ giờ $15$ phút, mỗi tuần tập $5$ ngày. Hỏi mỗi tuần Nam tập đàn trong bao lâu?

::hint
**Kiến thức:** năm buổi tập như nhau: nhân số đo thời gian với $5$.

**Các bước gợi ý**
1. Nhân số giờ và số phút với $5$.
2. Đổi số phút thừa ra giờ.

::solution
Bài giải

Mỗi tuần Nam tập đàn trong:
$$1\ \text{giờ}\ 15\ \text{phút}\times5=5\ \text{giờ}\ 75\ \text{phút}=6\ \text{giờ}\ 15\ \text{phút}.$$

Vậy mỗi tuần Nam tập đàn $6$ giờ $15$ phút.

**Đáp số.** $6$ giờ $15$ phút.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Hai thị trấn A và B cách nhau $150$ km. Lúc $7$ giờ $30$ phút, một ô tô đi từ A về B với vận tốc $50$ km/giờ, cùng lúc đó một xe máy đi từ B về A với vận tốc $25$ km/giờ.

a) Hỏi hai xe gặp nhau lúc mấy giờ?

b) Chỗ gặp nhau cách A bao nhiêu ki-lô-mét?

::hint
**Kiến thức:** đi ngược chiều nhau, mỗi giờ hai xe lại gần nhau thêm $50+25$ km.

**Các bước gợi ý**
1. Tìm số ki-lô-mét hai xe gần nhau thêm sau mỗi giờ.
2. Lấy quãng đường chia cho số đó để biết sau bao lâu hai xe gặp nhau.

::solution
a) Mỗi giờ hai xe gần nhau thêm:
$$50+25=75\ \text{(km)}.$$
Hai xe gặp nhau sau:
$$150:75=2\ \text{(giờ)},$$
tức là lúc $7$ giờ $30$ phút $+\ 2$ giờ $=9$ giờ $30$ phút.

b) Đến lúc đó, ô tô đã đi được:
$$50\times2=100\ \text{(km)},$$
nên chỗ gặp nhau cách A $100$ km.

Thử lại: xe máy đi được $25\times2=50$ km, và $100+50=150$ km. Đúng.

**Đáp số.** a) Lúc $9$ giờ $30$ phút; b) cách A $100$ km.
:::

:::exercise Vận dụng cao
Một gia đình lái xe $60$ km về thăm ông bà với vận tốc $40$ km/giờ, rồi quay về theo đúng con đường ấy với vận tốc $60$ km/giờ. Tính vận tốc trung bình của cả chuyến đi. Có phải là $50$ km/giờ không?

::hint
**Kiến thức:** vận tốc trung bình $=$ tổng quãng đường $:$ tổng thời gian, chứ không phải trung bình cộng của hai vận tốc.

**Các bước gợi ý**
1. Tìm thời gian của mỗi lượt đi và về.
2. Lấy tổng quãng đường chia cho tổng thời gian.

::solution
Thời gian lượt đi là $60:40=1{,}5$ giờ, thời gian lượt về là $60:60=1$ giờ.

Tổng quãng đường là $60+60=120$ km, tổng thời gian là $1{,}5+1=2{,}5$ giờ, nên vận tốc trung bình là:
$$120:2{,}5=48\ \text{(km/giờ)}.$$

Vận tốc trung bình là $48$ km/giờ chứ không phải $50$ km/giờ, vì cả nhà đi với vận tốc chậm hơn trong thời gian lâu hơn.

**Đáp số.** $48$ km/giờ; không phải.
:::

## Học tiếp

Nếu còn bước nào khiến em vấp, em mở lại bài học của bước đó nhé. Em làm lại ví dụ đầu tiên ra giấy, vừa làm vừa đọc to từng lần đổi đơn vị. Các phương pháp trong cẩm nang này đều bắt nguồn từ những bài học dưới đây.

- [Các đơn vị đo thời gian. Cộng, trừ số đo thời gian](lesson:units-of-time)
- [Nhân, chia số đo thời gian với một số](lesson:multiplying-dividing-times)
- [Vận tốc, quãng đường và thời gian của chuyển động đều](lesson:speed-uniform-motion)
- [Ôn tập: chuyển động đều và toán có lời văn](lesson:g5-review-motion-word-problems)

Khi thấy mình đã sẵn sàng, em thử [bài ôn tập chương](review:g5-time-and-speed) nhé. Trước giờ kiểm tra, em cứ ghi đơn vị bên cạnh mọi con số. Rồi em tự hỏi xem mỗi kết quả có hợp lí với một chuyến đi thật hay không.
