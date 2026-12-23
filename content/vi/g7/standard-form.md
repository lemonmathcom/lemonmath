---
title: Dạng chuẩn và kí hiệu khoa học (mở rộng)
description: Viết số rất lớn, rất nhỏ ở dạng a·10^n với 1 ≤ a < 10; so sánh, ước lượng, tính toán, chọn đơn vị và đọc kết quả máy tính.
minutes: 30
---

:::goals
- Hiểu luỹ thừa của $10$ với số mũ nguyên âm: $10^{-n}=\dfrac1{10^n}$.
- Viết một số ở dạng chuẩn $a\cdot10^n$ ($1\leq a<10$, $n$ nguyên) và đổi ngược lại thành số thông thường.
- So sánh hai số ở dạng chuẩn, ước lượng một số lớn gấp bao nhiêu lần số kia.
- Nhân, chia, cộng, trừ các số ở dạng chuẩn; chọn đơn vị hợp lí và đọc kết quả máy tính như `3.2E-5`.
:::

Mặt Trời cách Trái Đất khoảng $149\,600\,000$ km, còn một tế bào hồng cầu trong máu bạn chỉ rộng khoảng $0{,}000\,007$ m. Khi chép những con số như thế vào vở, chỉ cần thiếu hay thừa một chữ số $0$ là kết quả đã lệch đi mười lần. Vậy các nhà khoa học viết chúng thế nào cho gọn, cho khỏi đếm nhầm, và để chỉ liếc qua là biết số nào lớn hơn?

Câu trả lời là một cách viết rất gọn mà bài này sẽ cùng bạn làm quen. Đây là một bài mở rộng: cách viết này có trong chương trình Toán của nhiều nước như Mỹ, Anh, Singapore, và sẽ là một bước chuẩn bị hữu ích khi bạn học Vật lí, Hoá học hay đọc tin tức khoa học.

## Luỹ thừa của 10 với số mũ nguyên

Trước khi đến với cách viết mới, mình cùng nhìn lại các luỹ thừa của $10$ mà bạn đã quen ở bài [luỹ thừa của một số hữu tỉ](lesson:powers-of-rational-numbers). Bạn hãy đọc dãy dưới đây từ trái sang phải và để ý xem mỗi lần giảm số mũ đi $1$ thì giá trị thay đổi ra sao:

$$10^3=1\,000,\qquad 10^2=100,\qquad 10^1=10,\qquad 10^0=1.$$

Cứ mỗi lần số mũ giảm $1$, giá trị lại bị chia cho $10$. Nếu giữ nguyên quy luật ấy và đi tiếp xuống dưới $0$, ta được $10^{-1}=1:10=0{,}1$, rồi $10^{-2}=0{,}01$, rồi $10^{-3}=0{,}001$. Cách viết này giúp số mũ âm có một ý nghĩa rất tự nhiên.

:::definition Luỹ thừa của 10 với số mũ nguyên âm
Với $n$ là số nguyên dương, ta quy ước
$$10^0=1,\qquad 10^{-n}=\dfrac1{10^n}.$$
:::

Chẳng hạn $10^{-4}=\dfrac1{10\,000}=0{,}0001$: số mũ $-4$ cho biết chữ số $1$ đứng ở vị trí thứ tư sau dấu phẩy. Bạn cũng có thể nhớ theo cách này: nhân với $10^{-n}$ giống như chia cho $10^n$, tức là dời dấu phẩy sang trái $n$ chữ số.

## Dạng chuẩn của một số

Một số dù rất lớn hay rất nhỏ cũng có thể tách thành hai phần: một số "vừa tay" nằm từ $1$ đến dưới $10$, và một luỹ thừa của $10$ cho biết độ lớn. Chẳng hạn $149\,600\,000=1{,}496\cdot100\,000\,000=1{,}496\cdot10^8$.

:::definition Dạng chuẩn (kí hiệu khoa học)
Một số dương được viết ở **dạng chuẩn** (còn gọi là **kí hiệu khoa học**) nếu nó có dạng
$$a\cdot10^n,\qquad\text{trong đó } 1\leq a<10 \text{ và } n \text{ là số nguyên}.$$
:::

**Vì sao lại cần điều kiện $1\leq a<10$?** Cùng một số có thể viết theo nhiều cách, như $52\,000=52\cdot10^3=0{,}52\cdot10^5=5{,}2\cdot10^4$. Điều kiện ấy chọn ra đúng một cách duy nhất, nên khi hai người cùng viết một số ở dạng chuẩn, kết quả sẽ giống hệt nhau. Nhờ vậy, chỉ cần nhìn số mũ $n$ là ta biết ngay số đó lớn cỡ nào.

**Một chút về tên gọi và dấu phẩy.** Sách Toán 7 ở Việt Nam gọi cách viết này là **kí hiệu khoa học** hay **dạng chuẩn**, và thường giới thiệu với số mũ $n$ nguyên dương; bài này đi thêm một bước sang số mũ âm. Trong tiếng Anh, người Anh và người Singapore gọi là *standard form*, còn người Mỹ gọi là *scientific notation*. Bạn cũng nhớ rằng tiếng Việt dùng dấu phẩy thập phân và dấu chấm nhân, như $3{,}2\cdot10^5$, còn sách tiếng Anh dùng dấu chấm thập phân và dấu nhân chéo, như 3.2 × 10⁵. Hai cách viết chỉ cùng một số.

Để đổi một số sang dạng chuẩn, bạn đặt dấu phẩy ngay sau chữ số khác $0$ đầu tiên, rồi đếm xem dấu phẩy đã dời đi bao nhiêu chữ số. Số lớn (từ $10$ trở lên) cho số mũ dương, còn số nhỏ hơn $1$ cho số mũ âm.

:::example Đổi qua lại giữa số thông thường và dạng chuẩn
a) Viết các số $52\,000$ và $0{,}000\,304$ ở dạng chuẩn.

b) Viết các số $6{,}02\cdot10^5$ và $4{,}5\cdot10^{-3}$ dưới dạng số thông thường.

**Lời giải.** a) Với $52\,000$, ta đặt dấu phẩy sau chữ số $5$ được $5{,}2$; dấu phẩy đã dời sang trái $4$ chữ số, nên
$$52\,000=5{,}2\cdot10^4.$$

Với $0{,}000\,304$, ta đặt dấu phẩy sau chữ số $3$ được $3{,}04$; dấu phẩy đã dời sang phải $4$ chữ số, số ban đầu nhỏ hơn $1$ nên số mũ âm:
$$0{,}000\,304=3{,}04\cdot10^{-4}.$$

b) Nhân với $10^5$ là dời dấu phẩy sang phải $5$ chữ số (thêm chữ số $0$ khi cần):
$$6{,}02\cdot10^5=602\,000.$$

Nhân với $10^{-3}$ là dời dấu phẩy sang trái $3$ chữ số:
$$4{,}5\cdot10^{-3}=0{,}0045.$$

Vậy $52\,000=5{,}2\cdot10^4$; $0{,}000\,304=3{,}04\cdot10^{-4}$; $6{,}02\cdot10^5=602\,000$; $4{,}5\cdot10^{-3}=0{,}0045$.
:::

## So sánh và ước lượng

Khi hai số dương đã ở dạng chuẩn, bạn không cần viết ra hàng dài chữ số $0$ để so sánh. Số mũ cho biết "cỡ" của số, nên ta nhìn số mũ trước.

:::theorem So sánh hai số ở dạng chuẩn
Với hai số dương $a\cdot10^m$ và $b\cdot10^n$ ở dạng chuẩn:
- Nếu $m>n$ thì $a\cdot10^m>b\cdot10^n$.
- Nếu $m=n$ thì số nào có phần $a$ lớn hơn sẽ lớn hơn.
:::

**Vì sao?** Nếu $m>n$ thì số thứ nhất ít nhất bằng $1\cdot10^m$, còn số thứ hai nhỏ hơn $10\cdot10^n=10^{n+1}\leq10^m$. Một số đã "chạm" tới $10^m$ thì không thể nhỏ hơn một số còn chưa tới $10^m$.

:::example Sắp xếp theo thứ tự tăng dần
Sắp xếp các số sau theo thứ tự tăng dần: $3{,}1\cdot10^5$; $9{,}8\cdot10^4$; $2{,}05\cdot10^5$; $7\cdot10^{-2}$.

**Lời giải.** Các số đều ở dạng chuẩn, nên ta so sánh số mũ trước.

Số mũ nhỏ nhất là $-2$, nên $7\cdot10^{-2}$ là số nhỏ nhất. Tiếp theo là $9{,}8\cdot10^4$ với số mũ $4$.

Hai số còn lại cùng số mũ $5$; vì $2{,}05<3{,}1$ nên $2{,}05\cdot10^5<3{,}1\cdot10^5$.

Vậy thứ tự tăng dần là $7\cdot10^{-2}$; $9{,}8\cdot10^4$; $2{,}05\cdot10^5$; $3{,}1\cdot10^5$.
:::

Bạn để ý rằng $9{,}8\cdot10^4$ có phần $a$ lớn nhất nhưng vẫn nhỏ hơn $2{,}05\cdot10^5$. Số mũ quan trọng hơn phần $a$, giống như $98\,000$ đồng vẫn ít hơn $205\,000$ đồng.

Dạng chuẩn còn giúp ta **ước lượng nhanh**: làm tròn phần $a$ thành một chữ số rồi chia hai luỹ thừa của $10$ cho nhau. Câu hỏi "lớn gấp bao nhiêu lần" khi đó chỉ còn là vài phép tính nhẩm.

:::example Dân số thế giới gấp bao nhiêu lần dân số Việt Nam?
Theo Liên Hợp Quốc, dân số thế giới giữa năm 2024 gần $8{,}2$ tỉ người. Theo Tổng cục Thống kê, dân số Việt Nam lúc 0 giờ ngày 1/4/2024 là $101\,112\,656$ người. Ước lượng xem dân số thế giới gấp khoảng bao nhiêu lần dân số Việt Nam.

**Lời giải.**

*Hiểu đề.* Ta cần một tỉ số gần đúng, không cần chính xác đến từng người.

*Tìm cách giải.* Viết hai số ở dạng chuẩn, làm tròn phần $a$ đến một chữ số, rồi chia.

*Giải.* Ta có $8{,}2$ tỉ $=8\,200\,000\,000=8{,}2\cdot10^9\approx8\cdot10^9$ và $101\,112\,656\approx1{,}01\cdot10^8\approx1\cdot10^8$. Suy ra
$$\frac{8\cdot10^9}{1\cdot10^8}=8\cdot10^{9-8}=8\cdot10=80.$$

*Nhìn lại.* Nếu giữ nhiều chữ số hơn, máy tính cho $\dfrac{8{,}2\cdot10^9}{1{,}01\cdot10^8}\approx81$, rất gần với $80$. Ước lượng bằng một chữ số đã đủ tốt để trả lời câu hỏi "khoảng bao nhiêu lần".

Vậy dân số thế giới gấp khoảng $80$ lần dân số Việt Nam.
:::

## Nhân, chia, cộng, trừ các số ở dạng chuẩn

Khi nhân hay chia, ta xử lí riêng phần $a$ và riêng phần luỹ thừa của $10$, dùng đúng các quy tắc luỹ thừa bạn đã biết: $10^m\cdot10^n=10^{m+n}$ và $10^m:10^n=10^{m-n}$. Các quy tắc này vẫn đúng khi số mũ là số nguyên âm.

:::theorem Nhân và chia
$$(a\cdot10^m)\cdot(b\cdot10^n)=(a\cdot b)\cdot10^{m+n},\qquad (a\cdot10^m):(b\cdot10^n)=(a:b)\cdot10^{m-n}.$$
Nếu phần $a\cdot b$ hoặc $a:b$ không nằm trong khoảng từ $1$ đến dưới $10$ thì ta điều chỉnh lại cho đúng dạng chuẩn.
:::

:::example Nhân và chia
Tính và viết kết quả ở dạng chuẩn:

a) $(4\cdot10^5)\cdot(3\cdot10^{-2})$.

b) $(6\cdot10^8):(1{,}5\cdot10^3)$.

c) $(2\cdot10^{-3}):(8\cdot10^4)$.

**Lời giải.** a) Ta có
$$(4\cdot10^5)\cdot(3\cdot10^{-2})=(4\cdot3)\cdot10^{5+(-2)}=12\cdot10^3.$$
Vì $12$ không nhỏ hơn $10$ nên ta viết $12=1{,}2\cdot10$, suy ra $12\cdot10^3=1{,}2\cdot10^4$.

b) Ta có
$$(6\cdot10^8):(1{,}5\cdot10^3)=(6:1{,}5)\cdot10^{8-3}=4\cdot10^5.$$

c) Ta có
$$(2\cdot10^{-3}):(8\cdot10^4)=(2:8)\cdot10^{-3-4}=0{,}25\cdot10^{-7}.$$
Vì $0{,}25<1$ nên ta viết $0{,}25=2{,}5\cdot10^{-1}$, suy ra $0{,}25\cdot10^{-7}=2{,}5\cdot10^{-8}$.

Vậy a) $1{,}2\cdot10^4$; b) $4\cdot10^5$; c) $2{,}5\cdot10^{-8}$.
:::

Phép chia giữa hai số rất lớn thường trả lời một câu hỏi thực tế rất đẹp. Bạn thử đoán trước khi đọc lời giải: ánh sáng từ Mặt Trời đi mất bao lâu mới tới mắt bạn?

:::example Ánh sáng Mặt Trời đi mất bao lâu?
Khoảng cách trung bình từ Trái Đất đến Mặt Trời là khoảng $1{,}5\cdot10^{11}$ m (đơn vị thiên văn được định nghĩa đúng bằng $149\,597\,870\,700$ m, theo NASA). Tốc độ ánh sáng là khoảng $3\cdot10^8$ m/s. Hỏi ánh sáng đi từ Mặt Trời đến Trái Đất mất khoảng bao nhiêu giây, bao nhiêu phút?

**Lời giải.**

*Hiểu đề.* Biết quãng đường và vận tốc, cần tìm thời gian.

*Tìm cách giải.* Thời gian bằng quãng đường chia cho vận tốc; hai số đều ở dạng chuẩn nên ta chia phần $a$ và chia phần luỹ thừa của $10$.

*Giải.* Ta có
$$t=\frac{1{,}5\cdot10^{11}}{3\cdot10^8}=(1{,}5:3)\cdot10^{11-8}=0{,}5\cdot10^3=5\cdot10^2=500\ \text{(giây)}.$$
Vì $500=8\cdot60+20$ nên $500$ giây bằng $8$ phút $20$ giây.

*Nhìn lại.* Dùng số chính xác hơn ($149\,597\,870\,700$ m và $299\,792\,458$ m/s), máy tính cho khoảng $499$ giây, gần như không đổi. Điều đó cũng có nghĩa là Mặt Trời bạn đang nhìn thấy là Mặt Trời của hơn $8$ phút trước.

Vậy ánh sáng đi từ Mặt Trời đến Trái Đất mất khoảng $500$ giây, tức là khoảng $8$ phút $20$ giây.
:::

Phép cộng và phép trừ thì cần cẩn thận hơn một chút, vì ta chỉ cộng được những "phần" cùng đơn vị. Giống như $3$ trăm cộng $5$ chục không thành $8$ trăm, hai số chỉ cộng gọn phần $a$ khi chúng có **cùng số mũ**.

:::tip Cộng, trừ các số ở dạng chuẩn
1. Viết lại để hai số có cùng luỹ thừa của $10$ (thường là luỹ thừa lớn hơn).
2. Cộng hoặc trừ phần đứng trước, giữ nguyên luỹ thừa của $10$.
3. Điều chỉnh kết quả về dạng chuẩn nếu cần.
:::

:::example Cộng và trừ, kể cả khi trộn hai cách viết
Tính và viết kết quả ở dạng chuẩn:

a) $5{,}2\cdot10^6+3{,}7\cdot10^5$.

b) $4{,}1\cdot10^{-3}-2{,}6\cdot10^{-4}$.

c) $2{,}5\cdot10^4+3\,600$.

**Lời giải.** a) Ta viết $3{,}7\cdot10^5=0{,}37\cdot10^6$ để hai số cùng có $10^6$. Khi đó
$$5{,}2\cdot10^6+0{,}37\cdot10^6=(5{,}2+0{,}37)\cdot10^6=5{,}57\cdot10^6.$$

b) Ta viết $2{,}6\cdot10^{-4}=0{,}26\cdot10^{-3}$. Khi đó
$$4{,}1\cdot10^{-3}-0{,}26\cdot10^{-3}=(4{,}1-0{,}26)\cdot10^{-3}=3{,}84\cdot10^{-3}.$$

c) Số $3\,600$ đang ở dạng thông thường; ta viết $3\,600=0{,}36\cdot10^4$. Khi đó
$$2{,}5\cdot10^4+0{,}36\cdot10^4=2{,}86\cdot10^4.$$

Vậy a) $5{,}57\cdot10^6$; b) $3{,}84\cdot10^{-3}$; c) $2{,}86\cdot10^4$.
:::

**Kiểm tra.** Ở câu c), ta có $2{,}5\cdot10^4=25\,000$ và $25\,000+3\,600=28\,600=2{,}86\cdot10^4$, khớp với kết quả trên.

## Chọn đơn vị hợp lí và đọc kết quả máy tính

Khi một kết quả quá lớn hoặc quá nhỏ, máy tính cầm tay và bảng tính thường hiện nó ở dạng chuẩn nhưng viết tắt bằng chữ E. Chẳng hạn màn hình `3.2E-5` nghĩa là $3{,}2\cdot10^{-5}$, còn `7E8` nghĩa là $7\cdot10^8$. Chữ E ở đây là "nhân với $10$ mũ", không phải phép trừ hay luỹ thừa của $3{,}2$. Máy tính dùng dấu chấm thập phân theo kiểu tiếng Anh, nên khi chép vào vở tiếng Việt bạn đổi thành dấu phẩy.

Các đơn vị đo cũng được xây dựng trên luỹ thừa của $10$. Theo bảng tiền tố đơn vị SI của Văn phòng Cân đo Quốc tế (BIPM), mili là $10^{-3}$, micrô là $10^{-6}$, nanô là $10^{-9}$, còn kilô là $10^3$, mega là $10^6$, giga là $10^9$, tera là $10^{12}$. Vì vậy $7\cdot10^{-6}$ m chính là $7$ micrômét ($7\ \mu\text{m}$), và $1$ terabyte (TB) là $10^{12}$ byte. Chọn được đơn vị vừa vặn, con số sẽ dễ đọc hơn hẳn.

:::example Xếp hàng các tế bào hồng cầu
Một tế bào hồng cầu rộng khoảng $7\ \mu\text{m}$ (theo tài liệu mô học của Đại học Leeds). Bạn Lan bấm máy tính phép chia $7:1\,000\,000$ để đổi ra mét và thấy màn hình hiện `7E-6`.

a) Viết độ rộng của một hồng cầu bằng mét, ở dạng chuẩn.

b) Nếu xếp $1\,000$ hồng cầu sát nhau thành một hàng thẳng, hàng đó dài bao nhiêu mét? Nên dùng đơn vị nào để con số dễ hình dung?

**Lời giải.** a) Màn hình `7E-6` nghĩa là $7\cdot10^{-6}$. Vậy một hồng cầu rộng khoảng $7\cdot10^{-6}$ m.

b) Ta có $1\,000=10^3$, nên độ dài hàng hồng cầu là
$$10^3\cdot7\cdot10^{-6}=7\cdot10^{3+(-6)}=7\cdot10^{-3}\ \text{(m)}.$$
Vì $10^{-3}$ m $=1$ mm nên $7\cdot10^{-3}$ m $=7$ mm. Đơn vị milimét cho một con số gọn, dễ hình dung hơn so với $0{,}007$ m.

Vậy hàng $1\,000$ hồng cầu dài khoảng $7\cdot10^{-3}$ m, tức là khoảng $7$ mm.
:::

:::warning Những sai lầm thường gặp
- **Để phần $a$ ngoài khoảng từ $1$ đến dưới $10$.** **Dòng sai** $12\cdot10^3$ hay $0{,}5\cdot10^{-2}$ là dạng chuẩn. **Vì sao?** Dạng chuẩn đòi hỏi $1\leq a<10$. **Sửa lại** $12\cdot10^3=1{,}2\cdot10^4$ và $0{,}5\cdot10^{-2}=5\cdot10^{-3}$.
- **Nhầm dấu số mũ với số nhỏ.** **Dòng sai** $0{,}000\,45=4{,}5\cdot10^4$. **Vì sao?** Số nhỏ hơn $1$ thì số mũ phải âm; $4{,}5\cdot10^4$ là $45\,000$. **Sửa lại** $0{,}000\,45=4{,}5\cdot10^{-4}$.
- **Cộng số mũ khi cộng hai số.** **Dòng sai** $2\cdot10^3+3\cdot10^4=5\cdot10^7$. **Vì sao?** Chỉ khi nhân mới cộng số mũ. **Sửa lại** $2\cdot10^3+3\cdot10^4=0{,}2\cdot10^4+3\cdot10^4=3{,}2\cdot10^4$.
- **Đọc sai màn hình máy tính.** **Dòng sai** `3.2E-5` là $3{,}2-5$. **Vì sao?** E là "nhân với $10$ mũ". **Sửa lại** `3.2E-5` là $3{,}2\cdot10^{-5}=0{,}000\,032$.
:::

**Kết nối.** Dạng chuẩn dựa trên các quy tắc luỹ thừa của lớp 7 và trên cách làm tròn số đã học. Lên các lớp trên, bạn sẽ gặp lại nó ở Vật lí (khối lượng, khoảng cách, điện tích), Hoá học (số hạt trong một lượng chất) và Tin học (dung lượng bộ nhớ).

## Thuật ngữ

:::terms
- dạng chuẩn | standard form
- kí hiệu khoa học | scientific notation
- luỹ thừa của 10 | power of 10
- số mũ nguyên âm | negative integer exponent
- ước lượng | estimate
- số thông thường | ordinary number
- tiền tố đơn vị | unit prefix
- cấp độ lớn | order of magnitude
:::

## Tóm tắt

- $10^0=1$ và $10^{-n}=\dfrac1{10^n}$; nhân với $10^{-n}$ là dời dấu phẩy sang trái $n$ chữ số.
- Dạng chuẩn: $a\cdot10^n$ với $1\leq a<10$, $n$ nguyên; số từ $10$ trở lên có $n\geq1$, số dương nhỏ hơn $1$ có $n<0$.
- So sánh: nhìn số mũ trước, cùng số mũ thì so sánh phần $a$.
- Nhân, chia: xử lí riêng phần $a$ và cộng, trừ số mũ; cộng, trừ: đưa về cùng luỹ thừa của $10$ trước.
- Máy tính viết `3.2E-5` nghĩa là $3{,}2\cdot10^{-5}$.

Trở lại câu hỏi mở đầu, khoảng cách tới Mặt Trời là khoảng $1{,}496\cdot10^8$ km, còn hồng cầu rộng khoảng $7\cdot10^{-6}$ m. Chỉ cần nhìn số mũ $8$ và $-6$, bạn đã cảm nhận được hai thế giới cách nhau xa đến nhường nào.

## Luyện tập

Trước khi mở lời giải, bạn thử tự viết ra vài dòng nháp đầu tiên xem ý tưởng của mình đi được tới đâu nhé.

:::exercise
Viết các số sau ở dạng chuẩn:

a) $7\,300\,000$.

b) $0{,}000\,61$.

c) $405\,000\,000$.

d) $0{,}08$.

::hint
**Kiến thức:** dạng chuẩn $a\cdot10^n$ với $1\leq a<10$; số nhỏ hơn $1$ có số mũ âm.

**Gợi ý các bước:**
1. Đặt dấu phẩy ngay sau chữ số khác $0$ đầu tiên.
2. Đếm số chữ số mà dấu phẩy đã dời đi để tìm $n$.

::solution
a) Đặt dấu phẩy sau chữ số $7$ được $7{,}3$; dấu phẩy dời sang trái $6$ chữ số. Do đó $7\,300\,000=7{,}3\cdot10^6$.

b) Đặt dấu phẩy sau chữ số $6$ được $6{,}1$; dấu phẩy dời sang phải $4$ chữ số. Do đó $0{,}000\,61=6{,}1\cdot10^{-4}$.

c) Đặt dấu phẩy sau chữ số $4$ được $4{,}05$; dấu phẩy dời sang trái $8$ chữ số. Do đó $405\,000\,000=4{,}05\cdot10^8$.

d) Đặt dấu phẩy sau chữ số $8$ được $8$; dấu phẩy dời sang phải $2$ chữ số. Do đó $0{,}08=8\cdot10^{-2}$.

Vậy các số đã cho lần lượt bằng $7{,}3\cdot10^6$; $6{,}1\cdot10^{-4}$; $4{,}05\cdot10^8$; $8\cdot10^{-2}$.

**Đáp số.** a) $7{,}3\cdot10^6$; b) $6{,}1\cdot10^{-4}$; c) $4{,}05\cdot10^8$; d) $8\cdot10^{-2}$.
:::

:::exercise
Viết các số sau dưới dạng số thông thường:

a) $2{,}7\cdot10^6$.

b) $9{,}1\cdot10^{-4}$.

c) $1{,}005\cdot10^3$.

d) $6\cdot10^{-1}$.

::hint
**Kiến thức:** nhân với $10^n$ ($n>0$) là dời dấu phẩy sang phải $n$ chữ số; nhân với $10^{-n}$ là dời sang trái $n$ chữ số.

**Gợi ý các bước:**
1. Xem số mũ dương hay âm để biết dời dấu phẩy về phía nào.
2. Thêm chữ số $0$ vào chỗ trống khi cần.

::solution
a) Số mũ $6$ dương nên dời dấu phẩy sang phải $6$ chữ số: $2{,}7\cdot10^6=2\,700\,000$.

b) Số mũ $-4$ âm nên dời dấu phẩy sang trái $4$ chữ số: $9{,}1\cdot10^{-4}=0{,}000\,91$.

c) Dời dấu phẩy sang phải $3$ chữ số: $1{,}005\cdot10^3=1\,005$.

d) Dời dấu phẩy sang trái $1$ chữ số: $6\cdot10^{-1}=0{,}6$.

Vậy các số đã cho lần lượt bằng $2\,700\,000$; $0{,}000\,91$; $1\,005$; $0{,}6$.

**Đáp số.** a) $2\,700\,000$; b) $0{,}000\,91$; c) $1\,005$; d) $0{,}6$.
:::

:::exercise
Tính:

a) $10^{-2}$.

b) $5\cdot10^{-3}$.

c) Viết $\dfrac1{100\,000}$ dưới dạng luỹ thừa của $10$.

d) $10^4\cdot10^{-6}$ (viết dưới dạng luỹ thừa của $10$ rồi dưới dạng số thập phân).

::hint
**Kiến thức:** $10^{-n}=\dfrac1{10^n}$; $10^m\cdot10^n=10^{m+n}$ (quy tắc trong bài [luỹ thừa của một số hữu tỉ](lesson:powers-of-rational-numbers), vẫn đúng với số mũ nguyên).

**Gợi ý các bước:**
1. a), b) Đổi $10^{-n}$ thành phân số có mẫu $10^n$ rồi viết dạng thập phân.
2. d) Cộng hai số mũ.

::solution
a) Ta có $10^{-2}=\dfrac1{10^2}=\dfrac1{100}=0{,}01$.

b) Ta có $5\cdot10^{-3}=5\cdot\dfrac1{1\,000}=0{,}005$.

c) Vì $100\,000=10^5$ nên $\dfrac1{100\,000}=\dfrac1{10^5}=10^{-5}$.

d) Ta có $10^4\cdot10^{-6}=10^{4+(-6)}=10^{-2}=0{,}01$.

Vậy a) $0{,}01$; b) $0{,}005$; c) $10^{-5}$; d) $10^{-2}=0{,}01$.

**Đáp số.** a) $0{,}01$; b) $0{,}005$; c) $10^{-5}$; d) $0{,}01$.
:::

:::exercise
Sắp xếp các số sau theo thứ tự tăng dần: $4{,}2\cdot10^{-3}$; $3{,}9\cdot10^{-2}$; $5\cdot10^{-4}$; $1{,}1\cdot10^{-3}$.

::hint
**Kiến thức:** với số ở dạng chuẩn, số mũ lớn hơn thì số lớn hơn; cùng số mũ thì so sánh phần $a$.

**Gợi ý các bước:**
1. Nhớ rằng $-4<-3<-2$.
2. Hai số có cùng số mũ $-3$: so sánh $1{,}1$ và $4{,}2$.

::solution
Các số đều ở dạng chuẩn nên ta so sánh số mũ trước. Vì $-4<-3<-2$ nên $5\cdot10^{-4}$ là số nhỏ nhất và $3{,}9\cdot10^{-2}$ là số lớn nhất.

Hai số $1{,}1\cdot10^{-3}$ và $4{,}2\cdot10^{-3}$ cùng số mũ $-3$; vì $1{,}1<4{,}2$ nên $1{,}1\cdot10^{-3}<4{,}2\cdot10^{-3}$.

Vậy thứ tự tăng dần là $5\cdot10^{-4}$; $1{,}1\cdot10^{-3}$; $4{,}2\cdot10^{-3}$; $3{,}9\cdot10^{-2}$.

**Đáp số.** $5\cdot10^{-4}<1{,}1\cdot10^{-3}<4{,}2\cdot10^{-3}<3{,}9\cdot10^{-2}$.
:::

:::exercise
Tính và viết kết quả ở dạng chuẩn:

a) $(2{,}5\cdot10^4)\cdot(4\cdot10^3)$.

b) $(9\cdot10^{-2}):(3\cdot10^{-5})$.

c) $(1{,}2\cdot10^5)^2$.

::hint
**Kiến thức:** nhân thì nhân phần $a$ và cộng số mũ; chia thì chia phần $a$ và trừ số mũ; $(10^5)^2=10^{10}$.

**Gợi ý các bước:**
1. Tính riêng phần $a$ và phần luỹ thừa của $10$.
2. Điều chỉnh nếu phần $a$ không nằm từ $1$ đến dưới $10$.

::solution
a) Ta có
$$(2{,}5\cdot10^4)\cdot(4\cdot10^3)=(2{,}5\cdot4)\cdot10^{4+3}=10\cdot10^7.$$
Vì $10=1\cdot10^1$ nên $10\cdot10^7=1\cdot10^8$.

b) Ta có
$$(9\cdot10^{-2}):(3\cdot10^{-5})=(9:3)\cdot10^{-2-(-5)}=3\cdot10^3.$$

c) Ta có
$$(1{,}2\cdot10^5)^2=1{,}2^2\cdot(10^5)^2=1{,}44\cdot10^{10}.$$

Vậy a) $1\cdot10^8$; b) $3\cdot10^3$; c) $1{,}44\cdot10^{10}$.

**Đáp số.** a) $1\cdot10^8$; b) $3\cdot10^3$; c) $1{,}44\cdot10^{10}$.
:::

:::exercise
Tính và viết kết quả ở dạng chuẩn:

a) $6{,}4\cdot10^5+8{,}1\cdot10^4$.

b) $3\cdot10^{-2}-4{,}5\cdot10^{-3}$.

::hint
**Kiến thức:** muốn cộng, trừ thì đưa hai số về cùng luỹ thừa của $10$ trước.

**Gợi ý các bước:**
1. a) Viết $8{,}1\cdot10^4=0{,}81\cdot10^5$.
2. b) Viết $4{,}5\cdot10^{-3}=0{,}45\cdot10^{-2}$.

::solution
a) Ta viết $8{,}1\cdot10^4=0{,}81\cdot10^5$. Khi đó
$$6{,}4\cdot10^5+0{,}81\cdot10^5=(6{,}4+0{,}81)\cdot10^5=7{,}21\cdot10^5.$$

b) Ta viết $4{,}5\cdot10^{-3}=0{,}45\cdot10^{-2}$. Khi đó
$$3\cdot10^{-2}-0{,}45\cdot10^{-2}=(3-0{,}45)\cdot10^{-2}=2{,}55\cdot10^{-2}.$$

Vậy a) $7{,}21\cdot10^5$; b) $2{,}55\cdot10^{-2}$.

**Đáp số.** a) $7{,}21\cdot10^5$; b) $2{,}55\cdot10^{-2}$.
:::

:::exercise
Giả sử mỗi bức ảnh chụp bằng điện thoại chiếm khoảng $3$ MB, tức là $3\cdot10^6$ byte. Một điện thoại còn trống $128$ GB, tức là $1{,}28\cdot10^{11}$ byte. Hỏi điện thoại đó lưu thêm được nhiều nhất bao nhiêu bức ảnh như vậy? Viết thêm kết quả gần đúng ở dạng chuẩn, với phần đứng trước làm tròn đến hàng phần mười.

::hint
**Kiến thức:** số ảnh bằng dung lượng trống chia cho dung lượng một ảnh; chia hai số ở dạng chuẩn.

**Gợi ý các bước:**
1. Tính $(1{,}28\cdot10^{11}):(3\cdot10^6)$.
2. Số ảnh phải là số tự nhiên nên lấy phần nguyên.

::solution
Số ảnh lưu được nhiều nhất là phần nguyên của
$$\frac{1{,}28\cdot10^{11}}{3\cdot10^6}=\frac{1{,}28}{3}\cdot10^{11-6}\approx0{,}42667\cdot10^5=42\,666{,}7.$$

Vì số ảnh là số tự nhiên và không được vượt quá dung lượng trống, nên điện thoại lưu được nhiều nhất $42\,666$ bức ảnh.

Ta có $42\,666\approx4{,}27\cdot10^4$; làm tròn phần đứng trước đến hàng phần mười, ta được khoảng $4{,}3\cdot10^4$ bức ảnh.

Vậy điện thoại lưu thêm được nhiều nhất $42\,666$ bức ảnh, tức là khoảng $4{,}3\cdot10^4$ bức.

**Đáp số.** $42\,666$ bức ảnh $\approx4{,}3\cdot10^4$.
:::

:::exercise
Giả sử một con vi khuẩn dài khoảng $2\cdot10^{-6}$ m và một con kiến dài khoảng $4\cdot10^{-3}$ m. Con kiến dài gấp bao nhiêu lần con vi khuẩn? Nên dùng đơn vị nào để nói về độ dài của mỗi con?

::hint
**Kiến thức:** "gấp bao nhiêu lần" là phép chia; $10^{-3}$ m $=1$ mm, $10^{-6}$ m $=1\ \mu\text{m}$.

**Gợi ý các bước:**
1. Tính $(4\cdot10^{-3}):(2\cdot10^{-6})$.
2. Đổi mỗi độ dài sang đơn vị có tiền tố phù hợp.

::solution
Ta có
$$\frac{4\cdot10^{-3}}{2\cdot10^{-6}}=(4:2)\cdot10^{-3-(-6)}=2\cdot10^3=2\,000.$$

Con kiến dài $4\cdot10^{-3}$ m $=4$ mm, nên nói bằng milimét là hợp lí. Con vi khuẩn dài $2\cdot10^{-6}$ m $=2\ \mu\text{m}$, nên nói bằng micrômét là hợp lí.

Vậy con kiến dài gấp $2\,000$ lần con vi khuẩn; nên dùng milimét cho con kiến và micrômét cho con vi khuẩn.

**Đáp số.** $2\,000$ lần; kiến $4$ mm, vi khuẩn $2\ \mu\text{m}$.
:::

:::exercise
Khi tính một bài toán, màn hình máy tính lần lượt hiện hai kết quả `6.4E-7` và `2.5E11`.

a) Viết mỗi kết quả ở dạng chuẩn (theo cách viết tiếng Việt).

b) Tính tích của hai kết quả đó và viết dưới dạng số thông thường.

::hint
**Kiến thức:** `aEn` trên máy tính nghĩa là $a\cdot10^n$; đổi dấu chấm thập phân thành dấu phẩy.

**Gợi ý các bước:**
1. Đọc phần trước và sau chữ E.
2. Nhân phần $a$, cộng số mũ, rồi điều chỉnh.

::solution
a) Màn hình `6.4E-7` nghĩa là $6{,}4\cdot10^{-7}$, còn `2.5E11` nghĩa là $2{,}5\cdot10^{11}$.

b) Ta có
$$(6{,}4\cdot10^{-7})\cdot(2{,}5\cdot10^{11})=(6{,}4\cdot2{,}5)\cdot10^{-7+11}=16\cdot10^4.$$
Vì $16=1{,}6\cdot10$ nên tích bằng $1{,}6\cdot10^5=160\,000$.

Vậy a) $6{,}4\cdot10^{-7}$ và $2{,}5\cdot10^{11}$; b) tích bằng $160\,000$.

**Đáp số.** a) $6{,}4\cdot10^{-7}$; $2{,}5\cdot10^{11}$; b) $160\,000$.
:::

:::exercise Thử thách
Một năm ánh sáng là quãng đường ánh sáng đi được trong một năm. Biết tốc độ ánh sáng khoảng $3\cdot10^5$ km/s và một năm ($365$ ngày) có khoảng $3{,}15\cdot10^7$ giây. Tính gần đúng một năm ánh sáng bằng bao nhiêu kilômét, rồi so sánh với khoảng cách từ Trái Đất đến Mặt Trời là khoảng $1{,}5\cdot10^8$ km: một năm ánh sáng gấp khoảng bao nhiêu lần khoảng cách ấy?

::hint
**Kiến thức:** quãng đường bằng vận tốc nhân thời gian; "gấp bao nhiêu lần" là phép chia.

**Gợi ý các bước:**
1. Kiểm tra $365\cdot24\cdot60\cdot60=31\,536\,000\approx3{,}15\cdot10^7$.
2. Nhân $3\cdot10^5$ với $3{,}15\cdot10^7$.
3. Chia kết quả cho $1{,}5\cdot10^8$.

::solution
Một năm có $365\cdot24\cdot60\cdot60=31\,536\,000\approx3{,}15\cdot10^7$ giây.

Quãng đường ánh sáng đi trong một năm là
$$(3\cdot10^5)\cdot(3{,}15\cdot10^7)=(3\cdot3{,}15)\cdot10^{5+7}=9{,}45\cdot10^{12}\ \text{(km)}.$$

So với khoảng cách từ Trái Đất đến Mặt Trời, ta có
$$\frac{9{,}45\cdot10^{12}}{1{,}5\cdot10^8}=(9{,}45:1{,}5)\cdot10^{12-8}=6{,}3\cdot10^4=63\,000.$$

Vậy một năm ánh sáng dài khoảng $9{,}45\cdot10^{12}$ km, gấp khoảng $63\,000$ lần khoảng cách từ Trái Đất đến Mặt Trời.

**Đáp số.** $\approx9{,}45\cdot10^{12}$ km; gấp khoảng $63\,000$ lần.
:::

## Kiểm tra mini

:::quiz
::mc NB
Số nào sau đây được viết ở dạng chuẩn?
A. $12\cdot10^3$.
B. $0{,}5\cdot10^{-2}$.
C. $3{,}07\cdot10^{-4}$.
D. $10\cdot10^5$.
::key C
Chỉ C có phần đứng trước thoả mãn $1\leq3{,}07<10$. A và D có phần đứng trước không nhỏ hơn $10$, còn B có $0{,}5<1$.

::mc TH
Số $0{,}000\,052$ viết ở dạng chuẩn là
A. $5{,}2\cdot10^{-5}$.
B. $5{,}2\cdot10^5$.
C. $52\cdot10^{-6}$.
D. $5{,}2\cdot10^{-6}$.
::key A
Dấu phẩy dời sang phải $5$ chữ số để được $5{,}2$, và số nhỏ hơn $1$ nên số mũ âm. B quên dấu âm, C chưa đúng dạng chuẩn, D đếm thừa một chữ số.

::mc TH
Kết quả của phép tính $(3\cdot10^4)\cdot(5\cdot10^{-7})$ viết ở dạng chuẩn là
A. $8\cdot10^{-3}$.
B. $1{,}5\cdot10^{-11}$.
C. $1{,}5\cdot10^{-28}$.
D. $1{,}5\cdot10^{-2}$.
::key D
$(3\cdot5)\cdot10^{4+(-7)}=15\cdot10^{-3}=1{,}5\cdot10^{-2}$. A cộng phần đứng trước thay vì nhân, B trừ nhầm số mũ, C nhân hai số mũ.

::mc NB
Máy tính hiện kết quả `4.8E-3`. Số đó bằng
A. $4{,}8^{-3}$.
B. $0{,}0048$.
C. $4\,800$.
D. $1{,}8$.
::key B
`4.8E-3` nghĩa là $4{,}8\cdot10^{-3}=0{,}0048$. A hiểu E là luỹ thừa, C bỏ dấu âm, D hiểu E là phép trừ.

::tf TH TH NB NB
Xét tính đúng sai của các mệnh đề sau:
a) $10^{-2}=-100$.
b) $6{,}1\cdot10^7>9{,}9\cdot10^6$.
c) $2\cdot10^3+3\cdot10^3=5\cdot10^6$.
d) $0{,}000\,71=7{,}1\cdot10^{-4}$.
::key S Đ S Đ
a) Sai: $10^{-2}=\dfrac1{100}=0{,}01$, là số dương. b) Đúng: số mũ $7>6$. c) Sai: cùng số mũ nên chỉ cộng phần đứng trước, $2\cdot10^3+3\cdot10^3=5\cdot10^3$. d) Đúng: dời dấu phẩy sang phải $4$ chữ số.

::sa TH
Biết $(8\cdot10^6):(2\cdot10^2)=4\cdot10^n$. Tìm $n$.
::key 4
$(8:2)\cdot10^{6-2}=4\cdot10^4$, nên $n=4$.

::sa TH
Biết $0{,}000\,36=3{,}6\cdot10^n$. Tìm $n$.
::key -4
Dấu phẩy dời sang phải $4$ chữ số để được $3{,}6$, và số ban đầu nhỏ hơn $1$, nên $n=-4$.

::sa VD
Một bộ phim dung lượng khoảng $4$ GB, tức là $4\cdot10^9$ byte. Một ổ cứng $2$ TB chứa $2\cdot10^{12}$ byte. Ổ cứng đó chứa được bao nhiêu bộ phim như vậy?
::key 500
$\dfrac{2\cdot10^{12}}{4\cdot10^9}=0{,}5\cdot10^3=500$. Một ổ cứng nhỏ cỡ cuốn sổ mà chứa được $500$ bộ phim.
:::
