---
title: 8 thử thách lịch sử Toán học
seotitle: 8 bài toán lịch sử có gợi ý và lời giải | Lemonmath
description: Thử cắt dây theo cách của Euclid, chia bánh bằng phân số Ai Cập và chia quà cùng Pascal. Tám bài cho lớp 6, 9 và 10, có gợi ý, lời giải và nguồn lịch sử.
date: 2026-12-17
---

Bạn thích chia bánh, xếp sỏi hay lăn bánh xe? Hãy đoán trước, rồi thử trên hình. Bạn có thể làm lại bất cứ lúc nào. Phần “Đố cả nhà” có một câu mới để bạn thử cùng người thân. Dưới mỗi hình là bài toán đầy đủ, gợi ý và lời giải.

## Cắt dây cùng Euclid

Trong [quyển VII của bộ *Cơ sở*](https://mathcs.clarku.edu/~djoyce/java/elements/bookVII/propVII2.html), Euclid tìm ước chung lớn nhất bằng cách trừ liên tiếp. Bạn thử đặt hai sợi dây cạnh nhau, rồi tưởng tượng cắt bớt sợi dài theo đúng chiều dài của sợi ngắn.

:::exercise Lớp 6 · Ước chung lớn nhất
Có hai sợi dây dài 252 cm và 105 cm. Cắt cả hai thành các đoạn dài bằng nhau, mỗi đoạn dài một số nguyên xăng-ti-mét, không để thừa dây. Mỗi đoạn dài nhất được bao nhiêu? Khi ấy có tất cả bao nhiêu đoạn?
::hint
Cắt từ sợi dài hai đoạn bằng sợi ngắn. Nếu cả hai sợi ban đầu đều chia vừa thành các đoạn cùng cỡ, phần còn lại có chia vừa theo cỡ ấy không?
::solution
Độ dài cần tìm là ước chung lớn nhất của 252 và 105. Gộp các lần trừ thành một phép chia, ta có $252=2\times105+42$.

Ước chung của 252 và 105 cũng là ước của 42 vì $42=252-2\times105$. Ngược lại, ước chung của 105 và 42 cũng là ước của 252. Vậy ta có thể thay cặp ban đầu bằng 105 và 42.

Tiếp tục, $105=2\times42+21$ và $42=2\times21$. Vì 42 chia hết cho 21 nên độ dài lớn nhất là **21 cm**.

Hai sợi cho $252:21=12$ và $105:21=5$ đoạn. Tổng cộng có **17 đoạn**.
:::

[Toán học Hy Lạp](../#hy-lap-tu-tinh-ra-den-chung-minh) · [Ước chung lớn nhất](lesson:highest-common-factor)

## Vì sao phải gạch số 49?

Phép sàng mang tên [Eratosthenes](https://mathshistory.st-andrews.ac.uk/Biographies/Eratosthenes/) giúp tìm số nguyên tố bằng cách loại dần hợp số. Bạn chỉ cần một tờ giấy và một chiếc bút.

:::exercise Lớp 6 · Số nguyên tố
Viết các số từ 2 đến 50. Giữ lại 2, 3, 5 và với mỗi số ấy, gạch các bội lớn hơn nó. Vì sao 49 vẫn còn và vì sao phải gạch nó ở lượt tiếp theo? Có tất cả bao nhiêu số nguyên tố trong danh sách ban đầu?
::hint
Tìm số nhỏ nhất lớn hơn 5 chưa bị gạch. Bình phương của số đó là bao nhiêu?
::solution
49 không chia hết cho 2, 3 hay 5, nhưng $49=7\times7$. Vậy 49 là hợp số. Ở lượt sàng với 7, các bội 14, 21, 28, 35, 42 đều đã bị gạch. Chỉ cần gạch thêm 49.

Nếu một hợp số có mọi thừa số nguyên tố từ 11 trở lên thì nó ít nhất bằng $11\times11=121$, lớn hơn 50. Vì thế có thể dừng lại.

Còn **15 số nguyên tố** gồm 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43 và 47.
:::

[Toán học Hy Lạp](../#hy-lap-tu-tinh-ra-den-chung-minh) · [Số nguyên tố](lesson:prime-numbers)

## Năm ổ bánh cho sáu người

Trong [giấy cói Rhind](https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/), người Ai Cập thường viết một phân số thành tổng các phân số có tử số 1 và mẫu số khác nhau. Cách viết đó gợi cho ta một cách chia bánh.

:::exercise Lớp 6 · Phân số
Chia đều 5 ổ bánh giống nhau cho 6 người. Mỗi miếng phải bằng $\frac1n$ ổ với $n$ nguyên dương và không nhỏ hơn $\frac13$ ổ. Các miếng của cùng một người phải khác cỡ nhau. Bạn sẽ cắt thế nào?
::hint
Mỗi người được ít hơn một ổ. Những cỡ miếng nào còn có thể dùng?
::solution
Mỗi người được $\frac56$ ổ nên không ai nhận cả ổ. Chỉ còn hai cỡ miếng là $\frac12$ và $\frac13$ ổ.

Ta có $\frac12+\frac13=\frac36+\frac26=\frac56$.

Cắt đôi mỗi ổ trong 3 ổ để có 6 nửa. Chia đều mỗi ổ trong 2 ổ còn lại thành 3 miếng để có 6 miếng một phần ba. Mỗi người nhận **một nửa và một phần ba ổ**, vừa hết bánh.
:::

[Toán học Ai Cập](../#ai-cap-toan-cua-nguoi-do-ruong) · [Cộng và trừ phân số](lesson:g6-add-subtract-fractions)

## Nắm sỏi của Tôn Tử

Bài toán đếm vật trong [*Tôn Tử toán kinh*](https://mathshistory.st-andrews.ac.uk/Biographies/Sun_Zi/) cho ba số dư. Ta giữ nguyên các số dư ấy và đặt thêm một yêu cầu là tìm số vật ít nhất.

:::exercise Lớp 6 · Bội chung
Xếp sỏi thành từng nhóm 3 viên thì dư 2 viên. Xếp thành nhóm 5 viên thì dư 3 viên. Xếp thành nhóm 7 viên lại dư 2 viên. Ít nhất có bao nhiêu viên sỏi?
::hint
Hai lần xếp nào có cùng số dư? Thử bỏ riêng số sỏi dư ấy trước khi xếp.
::solution
Bớt 2 viên thì số còn lại chia hết cho cả 3 và 7. Vì bội chung nhỏ nhất của 3 và 7 là 21 nên các số sỏi có thể có là 2, 23, 44, …

Chia 2 cho 5 dư 2, nên loại. Với 23, ta có $23=4\times5+3$, đúng số dư cần tìm. Vậy ít nhất có **23 viên sỏi**.

Thử lại hai cách xếp kia, $23=7\times3+2$ và $23=3\times7+2$.
:::

[Toán học Trung Hoa](../#trung-hoa-que-tinh-so-am-va-con-so) · [Bội chung nhỏ nhất](lesson:lowest-common-multiple)

## Xóa nợ, số dư tăng hay giảm?

Năm 628, [Brahmagupta](https://mathshistory.st-andrews.ac.uk/Biographies/Brahmagupta/) diễn tả số dương bằng tài sản, số âm bằng món nợ. Hãy thử dùng cách ghi ấy trong sổ của An.

:::exercise Lớp 6 · Số nguyên
An có 45 xu và đang nợ ba người, mỗi người 18 xu. Sau khi trừ các khoản nợ, An còn dư hay còn thiếu bao nhiêu xu? Nếu một người xóa nợ cho An thì sao?
::hint
Ghi mỗi khoản nợ là $-18$. Khi gạch một khoản nợ khỏi sổ, bạn đang trừ đi số nào?
::solution
Ba khoản nợ cộng lại là $3\times18=54$ xu, nhiều hơn số tiền An có. Số dư ban đầu là $45-54=-9$ xu. An còn thiếu **9 xu**.

Khi được xóa một khoản nợ, số dư thành $-9-(-18)=9$ xu. Thử lại bằng cách chỉ tính hai khoản nợ còn lại. Ta có $45-36=9$, đúng là An dư **9 xu**.
:::

[Toán học Ấn Độ](../#an-do-so-0-va-cach-viet-so-cua-ca-the-gioi) · [Cộng và trừ số nguyên](lesson:add-subtract-integers)

## Một vòng bánh xe

[Archimedes](https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/) dùng các đa giác nằm trong và bao ngoài đường tròn để tìm hai cận cho $\pi$. Điều thú vị là ngay cả khi chưa biết chính xác $\pi$, ta vẫn biết một vòng bánh xe dài đến mức nào.

:::exercise Lớp 9 · Độ dài đường tròn
Một bánh xe có đường kính 70 cm. Dùng $\frac{223}{71}<\pi<\frac{22}{7}$ để tìm cận dưới và cận trên cho chu vi bánh xe. Hai cận cách nhau bao nhiêu xăng-ti-mét?
::hint
Chu vi bằng đường kính nhân với $\pi$. Hãy giữ nguyên phân số cho đến khi tính xong hiệu hai cận.
::solution
Gọi $C$ là chu vi tính bằng xăng-ti-mét. Vì $70>0$, khi nhân cả ba vế với 70, chiều của hai bất đẳng thức không đổi.

Cận dưới là $70\times\frac{223}{71}=\frac{15610}{71}$. Cận trên là $70\times\frac{22}{7}=220$.

Vậy $\frac{15610}{71}<C<220$. Hai cận cách nhau $220-\frac{15610}{71}=\frac{10}{71}$ cm, chưa tới 1,5 mm. Nếu lấy 220 cm làm chu vi, ta đã tính thừa một chút.
:::

[Toán học Hy Lạp](../#hy-lap-tu-tinh-ra-den-chung-minh) · [Độ dài cung tròn](lesson:arc-length-sector-area)

## Có bao nhiêu đường tới ô thứ ba?

Trong sách viết năm 1261, Dương Huy giới thiệu tam giác số mà ông biết qua công trình của [Giả Hiến](https://mathshistory.st-andrews.ac.uk/Biographies/Jia_Xian/). Ta có thể đọc mỗi số trong tam giác như một số đếm đường đi.

:::exercise Lớp 10 · Tổ hợp
Bắt đầu từ số 1 ở đỉnh. Mỗi bước, bạn đi xuống một hàng, lệch trái hoặc lệch phải một ô.

<pre class="number-triangle" dir="ltr">     1
    1 1
   1 2 1
  1 3 3 1
 1 4 6 4 1
? ? ? ? ? ?</pre>

Viết hàng tiếp theo. Có bao nhiêu đường đi từ đỉnh tới ô thứ ba từ trái sang của hàng mới?
::hint
Hai ô ngoài cùng chỉ có một lối đến. Với ô thứ ba, hãy chỉ ra hai ô mà bạn có thể đứng ngay trước bước cuối.
::solution
Mỗi đường đến một ô bên trong đều qua một trong hai ô ngay phía trên. Hai nhóm đường đi ấy không trùng nhau, nên ta cộng hai số ở trên.

Hàng mới là **1, 5, 10, 10, 5, 1**. Để tới ô thứ ba, có 4 cách qua ô thứ hai và 6 cách qua ô thứ ba của hàng trước. Tổng cộng có $4+6=10$ đường.

Thử kiểm tra cả hàng. Mỗi bước có 2 lựa chọn nên sau 5 bước có $2^5=32$ đường, đúng bằng tổng các số vừa viết.
:::

[Toán học Trung Hoa](../#trung-hoa-que-tinh-so-am-va-con-so) · [Nhị thức Newton](lesson:binomial-theorem)

## Chia quà khi cuộc chơi dừng lại

Năm 1654, [Pascal và Fermat](https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/) trao đổi thư về cách chia phần thưởng khi một cuộc chơi phải dừng giữa chừng. Nếu chia đôi, liệu cả hai người chơi có thấy công bằng?

:::exercise Lớp 10 · Xác suất
An chỉ cần thắng thêm 1 ván để nhận cả 24 phần quà như nhau. Bình cần thắng thêm 2 ván. Mỗi ván đều có hai kết quả đồng khả năng, An thắng hoặc Bình thắng. Các ván độc lập với nhau.

Nếu phải dừng ngay, hãy chia quà theo cơ hội thắng chung cuộc của mỗi bạn.
::hint
Tưởng tượng trước kết quả của hai ván, kể cả khi chỉ cần chơi một ván. Trong trường hợp nào Bình thắng chung cuộc?
::solution
Kí hiệu A là An thắng một ván, B là Bình thắng. Có bốn cặp kết quả đồng khả năng, **AA, AB, BA, BB**.

Ở AA và AB, An đã thắng ngay ván đầu, nên kết quả giả định của ván thứ hai không làm thay đổi người thắng. Ở BA, An thắng ván sau. Chỉ ở BB thì Bình thắng cả hai ván cần thiết.

An nhận $\frac34\times24=18$ phần quà. Bình nhận $\frac14\times24=6$ phần quà.
:::

[Toán học châu Âu](../#chau-au-chu-so-moi-logarit-toa-do-va-giai-tich) · [Xác suất cổ điển](lesson:events-classical-probability)
