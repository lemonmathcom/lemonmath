---
title: Chọn mẫu ngẫu nhiên để ước lượng (mở rộng)
description: Phân biệt tổng thể và mẫu, chọn mẫu ngẫu nhiên, nhận ra mẫu bị lệch, dùng tỉ lệ và trung bình của mẫu để ước lượng, thấy mỗi mẫu cho kết quả hơi khác.
minutes: 30
---

:::goals
- Phân biệt tổng thể, mẫu và cỡ mẫu trong một cuộc điều tra.
- Giải thích vì sao mẫu ngẫu nhiên thường đại diện cho tổng thể, và nhận ra một mẫu bị lệch.
- Dùng tỉ lệ hoặc số trung bình của mẫu để ước lượng cho cả tổng thể.
- Hiểu rằng các mẫu ngẫu nhiên khác nhau cho ước lượng hơi khác nhau, và mẫu lớn hơn thường cho ước lượng ổn định hơn.
:::

Khi nấu một nồi canh lớn, người nấu không cần ăn hết cả nồi mới biết canh mặn hay nhạt. Họ khuấy thật đều rồi nếm một thìa nhỏ. Nhưng nếu quên khuấy, thìa canh múc ở trên mặt có thể nhạt hơn hẳn phần muối còn đọng dưới đáy nồi. Một thìa nhỏ nói được điều gì về cả nồi canh, và phải múc thế nào thì thìa ấy mới đáng tin?

Thống kê cũng làm đúng như vậy: thay vì hỏi tất cả mọi người, ta hỏi một nhóm nhỏ được chọn khéo léo rồi suy ra cho cả tập thể. Đây là một bài mở rộng: nội dung này có trong chương trình Toán của nhiều nước như Mỹ, Anh, Singapore, và là một bước tiếp nối tự nhiên sau bài [thu thập và phân loại dữ liệu](lesson:g7-collecting-classifying-data) mà bạn đã học.

## Tổng thể và mẫu

Giả sử bếp ăn của một trường có $1\,200$ học sinh muốn biết có bao nhiêu bạn sẽ chọn món mới trong thực đơn tuần sau. Hỏi đủ $1\,200$ bạn thì mất rất nhiều thời gian. Bếp ăn có thể hỏi $60$ bạn, rồi dựa vào câu trả lời của $60$ bạn ấy để đoán cho cả trường.

:::definition Tổng thể, mẫu, cỡ mẫu
- **Tổng thể** là toàn bộ các đối tượng mà ta muốn tìm hiểu.
- **Mẫu** là một phần của tổng thể được chọn ra để thu thập dữ liệu.
- **Cỡ mẫu** là số đối tượng trong mẫu.
:::

Ở ví dụ bếp ăn, tổng thể là $1\,200$ học sinh của trường, mẫu là $60$ bạn được hỏi, cỡ mẫu là $60$. Người ta dùng mẫu vì nhiều lí do: tổng thể quá lớn, việc hỏi hết tốn kém, hoặc việc kiểm tra làm hỏng đồ vật được kiểm tra.

:::example Nhận biết tổng thể, mẫu và cỡ mẫu
Trong mỗi tình huống sau, hãy chỉ ra tổng thể, mẫu và cỡ mẫu:

a) Một tổ kĩ thuật muốn biết khối lượng trung bình của $5\,000$ quả xoài trong một vườn, nên chọn ra $40$ quả để cân.

b) Một nhà máy muốn biết thời gian sử dụng của $20\,000$ viên pin trong một lô hàng, nên lấy $50$ viên để cho chạy đến khi hết điện.

**Lời giải.** a) Tổng thể là $5\,000$ quả xoài trong vườn. Mẫu là $40$ quả được cân, nên cỡ mẫu là $40$.

b) Tổng thể là $20\,000$ viên pin trong lô hàng. Mẫu là $50$ viên được thử, nên cỡ mẫu là $50$.

Ở câu b), nhà máy không thể thử hết cả lô, vì viên pin nào được thử cũng đã dùng cạn và không bán được nữa.

Vậy a) tổng thể: $5\,000$ quả, cỡ mẫu $40$; b) tổng thể: $20\,000$ viên pin, cỡ mẫu $50$.
:::

## Mẫu ngẫu nhiên và mẫu bị lệch

Một mẫu chỉ có ích khi nó giống tổng thể ở điều ta đang quan tâm, giống như thìa canh chỉ đáng tin khi nồi canh đã được khuấy đều. Cách đơn giản nhất để "khuấy đều" là để may rủi quyết định ai được chọn.

:::definition Mẫu ngẫu nhiên, mẫu đại diện, mẫu bị lệch
- Một mẫu được chọn sao cho **mọi đối tượng trong tổng thể đều có khả năng được chọn như nhau** gọi là **mẫu ngẫu nhiên**.
- Mẫu phản ánh đúng đặc điểm của tổng thể gọi là **mẫu đại diện**.
- Mẫu nghiêng về một nhóm nào đó, khiến kết quả lệch so với tổng thể, gọi là **mẫu bị lệch**.
:::

**Vì sao mẫu ngẫu nhiên thường đại diện?** Khi mọi bạn đều có khả năng được chọn như nhau, không nhóm nào được "ưu tiên" hơn nhóm nào. Bạn đi xe đạp, bạn đi bộ, bạn lớp 6 hay lớp 9 đều có mặt trong mẫu gần đúng theo tỉ lệ của họ trong trường. Mẫu ngẫu nhiên không bảo đảm giống hệt tổng thể, nhưng thường cho kết quả gần với tổng thể. Đó cũng là lí do ta có thể tin vào nó.

Để chọn mẫu ngẫu nhiên, ta có thể đánh số mọi đối tượng, rồi bốc thăm hoặc cho máy tính chọn ngẫu nhiên các số. Cách làm này rất gần với các thí nghiệm ngẫu nhiên mà bạn gặp ở bài [làm quen với xác suất](lesson:intro-to-probability).

:::example Cách chọn nào cho mẫu ngẫu nhiên?
Một trường có $1\,200$ học sinh muốn ước lượng tỉ lệ học sinh đi học bằng xe đạp. Có bốn cách chọn $60$ bạn để hỏi:

a) Hỏi $60$ bạn đến sớm nhất ở nhà để xe đạp.

b) Hỏi $60$ bạn trong một lớp 7.

c) Đánh số toàn bộ học sinh từ $1$ đến $1\,200$, cho máy tính chọn ngẫu nhiên $60$ số rồi hỏi các bạn có số đó.

d) Đăng phiếu hỏi lên trang của trường và lấy $60$ câu trả lời đầu tiên.

Cách nào cho mẫu ngẫu nhiên? Các cách còn lại bị lệch thế nào?

**Lời giải.** Ta xét xem ở mỗi cách, mọi học sinh có cùng khả năng được chọn hay không.

a) Chỉ những bạn đến nhà để xe mới có thể được chọn, nên hầu như cả $60$ bạn đều đi xe đạp. Mẫu bị lệch rất mạnh về phía "đi xe đạp".

b) Chỉ học sinh của một lớp được chọn. Các bạn lớp nhỏ ở gần trường hay lớp lớn ở xa trường có thể có thói quen khác, nên mẫu có thể bị lệch.

c) Mỗi học sinh đều có một số và máy tính chọn các số một cách may rủi, nên mọi bạn có khả năng được chọn như nhau. Đây là mẫu ngẫu nhiên.

d) Chỉ những bạn hay xem trang của trường và muốn trả lời mới có mặt trong mẫu. Đây là mẫu tự nguyện, có thể bị lệch.

Vậy chỉ cách c) cho mẫu ngẫu nhiên; các cách a), b), d) có thể cho mẫu bị lệch.
:::

## Dùng mẫu để ước lượng cho tổng thể

Khi đã có một mẫu ngẫu nhiên, ta coi mẫu như một "bản thu nhỏ" của tổng thể. Nếu $35\%$ số bạn trong mẫu chọn món mới, ta đoán khoảng $35\%$ số bạn cả trường cũng vậy.

:::theorem Ước lượng từ một mẫu ngẫu nhiên
- **Tỉ lệ:** tỉ lệ trong tổng thể $\approx$ tỉ lệ trong mẫu. Do đó
$$\text{số đối tượng có đặc điểm trong tổng thể}\approx\text{tỉ lệ trong mẫu}\cdot\text{số đối tượng của tổng thể}.$$
- **Trung bình:** số trung bình của tổng thể $\approx$ số trung bình của mẫu.
:::

Dấu $\approx$ ở đây rất quan trọng. Kết quả chỉ là một **ước lượng**, không phải con số chính xác; phần cuối bài sẽ cho bạn thấy nó có thể lệch đi bao nhiêu.

:::example Bếp ăn chuẩn bị bao nhiêu suất?
Bếp ăn của trường có $1\,200$ học sinh chọn ngẫu nhiên $60$ bạn để hỏi. Có $21$ bạn nói sẽ chọn món mới. Hãy ước lượng số học sinh cả trường sẽ chọn món mới.

**Lời giải.** Tỉ lệ học sinh chọn món mới trong mẫu là
$$\frac{21}{60}=0{,}35=35\%.$$

Vì mẫu được chọn ngẫu nhiên, ta ước lượng tỉ lệ ấy trong cả trường cũng khoảng $35\%$. Do đó số học sinh chọn món mới khoảng
$$0{,}35\cdot1\,200=420\ \text{(học sinh)}.$$

Vậy có khoảng $420$ học sinh sẽ chọn món mới; bếp ăn nên chuẩn bị khoảng $420$ suất và dư thêm một ít.
:::

Với dữ liệu là số đo (thời gian, khối lượng, chiều cao), ta dùng số trung bình của mẫu thay cho tỉ lệ.

:::example Thời gian đọc sách mỗi ngày
Để tìm hiểu thói quen đọc sách của $1\,200$ học sinh trong trường, một nhóm học sinh chọn ngẫu nhiên $10$ bạn và hỏi thời gian đọc sách trong một ngày (đơn vị: phút). Kết quả như sau (số liệu giả định):
$$15;\ 30;\ 0;\ 45;\ 20;\ 25;\ 10;\ 35;\ 20;\ 30.$$

a) Tính thời gian đọc sách trung bình của mẫu.

b) Ước lượng thời gian đọc sách trung bình mỗi ngày của học sinh cả trường, và tổng thời gian đọc sách của cả trường trong một ngày.

**Lời giải.** a) Tổng thời gian đọc sách của $10$ bạn là
$$15+30+0+45+20+25+10+35+20+30=230\ \text{(phút)}.$$
Do đó thời gian trung bình của mẫu là $230:10=23$ (phút).

b) Vì mẫu được chọn ngẫu nhiên, ta ước lượng thời gian đọc sách trung bình của cả trường khoảng $23$ phút mỗi ngày. Khi đó tổng thời gian đọc sách của cả trường trong một ngày khoảng
$$23\cdot1\,200=27\,600\ \text{(phút)}.$$

Vậy trung bình mỗi bạn đọc khoảng $23$ phút một ngày, và cả trường đọc khoảng $27\,600$ phút một ngày.
:::

Ý tưởng "mẫu là bản thu nhỏ của tổng thể" còn giúp ta đếm được những thứ tưởng như không thể đếm, chẳng hạn số cá trong một cái ao.

:::example Ước lượng số cá trong ao
Một người nuôi cá muốn biết trong ao có khoảng bao nhiêu con cá. Người đó bắt $50$ con, đánh dấu từng con rồi thả lại xuống ao. Vài ngày sau, khi cá đã bơi lẫn đều, người đó bắt ngẫu nhiên $80$ con và thấy có $8$ con mang dấu. Hãy ước lượng số cá trong ao.

**Lời giải.**

*Hiểu đề.* Trong ao có $50$ con mang dấu, nhưng chưa biết tổng số cá. Lần bắt thứ hai là một mẫu ngẫu nhiên gồm $80$ con.

*Tìm cách giải.* Tỉ lệ cá mang dấu trong mẫu xấp xỉ tỉ lệ cá mang dấu trong cả ao.

*Giải.* Gọi $N$ là số cá trong ao ($N>0$). Tỉ lệ cá mang dấu trong mẫu là $\dfrac8{80}=\dfrac1{10}$, còn trong cả ao là $\dfrac{50}N$. Ta có
$$\frac{50}N\approx\frac1{10},\qquad\text{suy ra}\qquad N\approx50\cdot10=500.$$

*Nhìn lại.* Cách làm này chỉ hợp lí khi cá mang dấu đã bơi lẫn đều với cá khác, và trong những ngày ấy số cá trong ao không thay đổi nhiều. Nếu lần sau chỉ bắt được $5$ con mang dấu trong $80$ con, ước lượng sẽ thành $50\cdot16=800$ con: một thay đổi nhỏ ở mẫu có thể làm ước lượng thay đổi khá nhiều.

Vậy trong ao có khoảng $500$ con cá.
:::

## Mỗi mẫu một kết quả hơi khác

Nếu một bạn khác cũng chọn ngẫu nhiên $60$ học sinh, liệu bạn ấy có nhận được đúng $21$ câu trả lời "chọn món mới" không? Hầu như chắc chắn là không. Mỗi lần chọn ngẫu nhiên lại cho một mẫu mới, nên ước lượng cũng thay đổi một chút.

Để thấy rõ điều đó, mình đã dùng máy tính tạo một trường giả định gồm $1\,200$ học sinh, trong đó đúng $420$ bạn chọn món mới (đây là số liệu do Lemonmath tự tạo, không phải số liệu thật). Sau đó máy tính rút ngẫu nhiên $5$ mẫu cỡ $60$ và $5$ mẫu cỡ $200$. Bảng dưới đây ghi số bạn chọn món mới trong mỗi mẫu và ước lượng cho cả trường.

| Mẫu | Cỡ $60$: số bạn chọn | Ước lượng cả trường | Cỡ $200$: số bạn chọn | Ước lượng cả trường |
|---|---|---|---|---|
| 1 | $13$ | $260$ | $68$ | $408$ |
| 2 | $16$ | $320$ | $65$ | $390$ |
| 3 | $24$ | $480$ | $72$ | $432$ |
| 4 | $21$ | $420$ | $66$ | $396$ |
| 5 | $21$ | $420$ | $68$ | $408$ |

Với mẫu cỡ $60$, ước lượng $=\dfrac{\text{số bạn chọn}}{60}\cdot1\,200=\text{số bạn chọn}\cdot20$. Với mẫu cỡ $200$, ước lượng $=\text{số bạn chọn}\cdot6$.

:::example Đọc kết quả của nhiều mẫu
Dựa vào bảng trên, hãy trả lời:

a) Với mẫu cỡ $60$, các ước lượng chênh nhau nhiều nhất bao nhiêu học sinh? Với mẫu cỡ $200$ thì sao?

b) Cỡ mẫu nào cho ước lượng ổn định hơn? Mỗi ước lượng ở mẫu cỡ $200$ lệch khỏi con số thật $420$ nhiều nhất bao nhiêu?

**Lời giải.** a) Với mẫu cỡ $60$, ước lượng lớn nhất là $480$, nhỏ nhất là $260$, nên chênh nhau nhiều nhất
$$480-260=220\ \text{(học sinh)}.$$
Với mẫu cỡ $200$, ước lượng lớn nhất là $432$, nhỏ nhất là $390$, nên chênh nhau nhiều nhất
$$432-390=42\ \text{(học sinh)}.$$

b) Vì $42<220$, các mẫu cỡ $200$ cho ước lượng ổn định hơn hẳn. Ta có $|432-420|=12$, $|390-420|=30$, $|396-420|=24$, $|408-420|=12$, nên các ước lượng ở mẫu cỡ $200$ lệch khỏi $420$ nhiều nhất $30$ học sinh.

Vậy a) chênh lệch nhiều nhất là $220$ học sinh (cỡ $60$) và $42$ học sinh (cỡ $200$); b) mẫu cỡ $200$ ổn định hơn, lệch khỏi $420$ nhiều nhất $30$ học sinh.
:::

**Nhận xét.** Các mẫu ngẫu nhiên đều "đúng cách" nhưng vẫn cho kết quả hơi khác nhau; đó là điều tự nhiên chứ không phải là lỗi. Mẫu càng lớn, các ước lượng càng tụ lại gần con số thật. Vì thế, khi đọc một kết quả điều tra, bạn nên tự hỏi thêm: mẫu có ngẫu nhiên không, và mẫu có đủ lớn không?

:::warning Những sai lầm thường gặp
- **Chọn những người dễ hỏi nhất.** **Dòng sai** Hỏi $60$ bạn ở nhà để xe đạp để ước lượng tỉ lệ đi xe đạp. **Vì sao?** Mẫu nghiêng hẳn về một nhóm. **Sửa lại** Chọn ngẫu nhiên từ danh sách toàn trường.
- **Nghĩ rằng mẫu lớn thì hết lệch.** **Dòng sai** Hỏi $500$ bạn ở nhà để xe thì chắc chắn đáng tin. **Vì sao?** Một mẫu bị lệch, dù lớn đến đâu, vẫn lệch. **Sửa lại** Trước hết mẫu phải ngẫu nhiên, sau đó mới cần đủ lớn.
- **Coi ước lượng là con số chính xác.** **Dòng sai** "Đúng $420$ bạn sẽ chọn món mới." **Vì sao?** Một mẫu khác có thể cho $390$ hay $432$. **Sửa lại** "Khoảng $420$ bạn sẽ chọn món mới."
- **Nhân tỉ lệ với nhầm số.** **Dòng sai** $\dfrac{21}{60}\cdot60=21$ bạn trong cả trường. **Vì sao?** Phải nhân với số đối tượng của tổng thể. **Sửa lại** $\dfrac{21}{60}\cdot1\,200=420$.
:::

**Kết nối.** Bài này nối tiếp phần kiểm tra tính đại diện của dữ liệu ở bài thu thập dữ liệu, và dùng lại tỉ lệ phần trăm, số trung bình. Ý tưởng chọn ngẫu nhiên gắn với xác suất mà bạn đang học; lên lớp trên, bạn sẽ học cách đo xem một ước lượng có thể lệch bao nhiêu.

## Thuật ngữ

:::terms
- tổng thể | population
- mẫu | sample
- cỡ mẫu | sample size
- mẫu ngẫu nhiên | random sample
- mẫu đại diện | representative sample
- mẫu bị lệch | biased sample
- ước lượng | estimate
- tỉ lệ trong mẫu | sample proportion
- số trung bình của mẫu | sample mean
:::

## Tóm tắt

- Tổng thể là toàn bộ đối tượng cần tìm hiểu; mẫu là phần được chọn ra; cỡ mẫu là số đối tượng của mẫu.
- Mẫu ngẫu nhiên: mọi đối tượng có khả năng được chọn như nhau, nên mẫu thường đại diện cho tổng thể; mẫu chọn theo sự tiện lợi hay tự nguyện dễ bị lệch.
- Số đối tượng có đặc điểm trong tổng thể $\approx$ tỉ lệ trong mẫu $\cdot$ số đối tượng của tổng thể; trung bình của tổng thể $\approx$ trung bình của mẫu.
- Các mẫu ngẫu nhiên khác nhau cho ước lượng hơi khác nhau; mẫu lớn hơn thường cho ước lượng ổn định hơn.

Trở lại nồi canh ở đầu bài: khuấy đều chính là chọn ngẫu nhiên, còn một thìa đầy hơn thì nếm chắc hơn một giọt. Lần tới khi đọc một con số "theo khảo sát", bạn sẽ biết cần hỏi gì trước khi tin nó.

## Luyện tập

Dù chưa chắc chắn hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dưới đây trở nên dễ nhớ hơn nhiều.

:::exercise
Để tìm hiểu lượng nước sinh hoạt của $2\,500$ hộ gia đình trong một phường, cán bộ phường bốc thăm chọn $100$ hộ và ghi số nước mỗi hộ dùng trong tháng. Hãy chỉ ra tổng thể, mẫu và cỡ mẫu. Vì sao phường không hỏi tất cả các hộ?

::hint
**Kiến thức:** tổng thể là toàn bộ đối tượng cần tìm hiểu; mẫu là phần được chọn ra; cỡ mẫu là số đối tượng trong mẫu.

**Gợi ý các bước:**
1. Xác định nhóm mà phường muốn biết thông tin.
2. Xác định nhóm thực sự được hỏi và đếm số đối tượng.

::solution
Tổng thể là $2\,500$ hộ gia đình trong phường.

Mẫu là $100$ hộ được bốc thăm, nên cỡ mẫu là $100$.

Hỏi cả $2\,500$ hộ tốn nhiều thời gian và công sức, trong khi một mẫu ngẫu nhiên $100$ hộ đã cho ước lượng khá tốt.

Vậy tổng thể là $2\,500$ hộ, mẫu là $100$ hộ được chọn, cỡ mẫu là $100$.

**Đáp số.** Tổng thể: $2\,500$ hộ; mẫu: $100$ hộ được bốc thăm; cỡ mẫu: $100$.
:::

:::exercise
Một trường muốn tìm hiểu môn thể thao được học sinh yêu thích nhất. Cách nào sau đây cho mẫu ngẫu nhiên? Giải thích vì sao các cách còn lại có thể bị lệch.

a) Hỏi $40$ bạn đang chơi ở sân bóng đá.

b) Bốc thăm $40$ tên từ danh sách toàn trường.

c) Hỏi $40$ bạn trong lớp mình.

d) Dán phiếu ở bảng tin, lấy $40$ phiếu đầu tiên được nộp.

::hint
**Kiến thức:** mẫu ngẫu nhiên là mẫu mà mọi học sinh đều có khả năng được chọn như nhau.

**Gợi ý các bước:**
1. Với mỗi cách, tự hỏi: bạn nào không bao giờ được chọn?
2. Nhóm được chọn có nghiêng về một sở thích nào không?

::solution
a) Chỉ những bạn đang ở sân bóng mới được chọn, mà các bạn này nhiều khả năng thích bóng đá. Mẫu bị lệch về phía bóng đá.

b) Mọi học sinh đều có tên trong danh sách và được bốc thăm như nhau. Đây là mẫu ngẫu nhiên.

c) Chỉ học sinh một lớp được chọn, các lớp khác bị bỏ qua. Mẫu có thể bị lệch.

d) Chỉ những bạn để ý bảng tin và muốn trả lời mới nộp phiếu. Mẫu tự nguyện này có thể bị lệch.

Vậy chỉ cách b) cho mẫu ngẫu nhiên.

**Đáp số.** Cách b).
:::

:::exercise
Một kênh truyền hình muốn biết tỉ lệ người dân của một thành phố thường đi xe buýt. Phóng viên phỏng vấn $200$ người đang đứng ở các trạm xe buýt. Vì sao mẫu này bị lệch? Hãy đề xuất một cách chọn mẫu tốt hơn.

::hint
**Kiến thức:** mẫu bị lệch là mẫu nghiêng về một nhóm, khiến kết quả lệch so với tổng thể.

**Gợi ý các bước:**
1. Những người đứng ở trạm xe buýt có điểm gì chung?
2. Làm sao để mọi người dân đều có khả năng được chọn như nhau?

::solution
Những người đứng ở trạm xe buýt hầu như đều đang đi xe buýt, nên tỉ lệ người đi xe buýt trong mẫu sẽ cao hơn nhiều so với cả thành phố. Mẫu này bị lệch.

Một cách tốt hơn là lấy danh sách các hộ trong thành phố, chọn ngẫu nhiên $200$ hộ bằng máy tính rồi hỏi một người trong mỗi hộ.

Vậy mẫu bị lệch vì chỉ gồm những người đang dùng xe buýt; nên chọn ngẫu nhiên từ danh sách toàn thành phố.

**Đáp số.** Mẫu lệch về phía người đi xe buýt; nên chọn ngẫu nhiên từ danh sách các hộ của thành phố.
:::

:::exercise
Giả sử một phường có $2\,500$ hộ gia đình. Chọn ngẫu nhiên $100$ hộ thì thấy có $36$ hộ đã lắp tấm pin mặt trời trên mái nhà. Hãy ước lượng số hộ trong phường đã lắp tấm pin mặt trời.

::hint
**Kiến thức:** số đối tượng trong tổng thể $\approx$ tỉ lệ trong mẫu $\cdot$ số đối tượng của tổng thể.

**Gợi ý các bước:**
1. Tính tỉ lệ $\dfrac{36}{100}$.
2. Nhân với $2\,500$.

::solution
Tỉ lệ hộ đã lắp tấm pin mặt trời trong mẫu là
$$\frac{36}{100}=36\%.$$

Vì mẫu được chọn ngẫu nhiên, số hộ đã lắp trong phường khoảng
$$36\%\cdot2\,500=\frac{36\cdot2\,500}{100}=900\ \text{(hộ)}.$$

Vậy có khoảng $900$ hộ trong phường đã lắp tấm pin mặt trời.

**Đáp số.** Khoảng $900$ hộ.
:::

:::exercise
Một kho có $400$ bao gạo. Người kiểm tra chọn ngẫu nhiên $8$ bao và cân được các khối lượng sau (đơn vị: kg):
$$9{,}8;\ 10{,}1;\ 9{,}9;\ 9{,}9;\ 10{,}2;\ 9{,}7;\ 10{,}0;\ 10{,}0.$$

a) Tính khối lượng trung bình của một bao trong mẫu.

b) Ước lượng tổng khối lượng gạo trong kho.

::hint
**Kiến thức:** trung bình của tổng thể $\approx$ trung bình của mẫu; tổng $\approx$ trung bình $\cdot$ số đối tượng.

**Gợi ý các bước:**
1. Cộng $8$ khối lượng rồi chia cho $8$.
2. Nhân kết quả với $400$.

::solution
a) Tổng khối lượng của $8$ bao trong mẫu là
$$9{,}8+10{,}1+9{,}9+9{,}9+10{,}2+9{,}7+10{,}0+10{,}0=79{,}6\ \text{(kg)}.$$
Do đó khối lượng trung bình của một bao là $79{,}6:8=9{,}95$ (kg).

b) Vì mẫu được chọn ngẫu nhiên, ta ước lượng mỗi bao trong kho nặng trung bình khoảng $9{,}95$ kg. Khi đó tổng khối lượng gạo trong kho khoảng
$$9{,}95\cdot400=3\,980\ \text{(kg)}.$$

Vậy a) trung bình mỗi bao nặng $9{,}95$ kg; b) kho có khoảng $3\,980$ kg gạo.

**Đáp số.** a) $9{,}95$ kg; b) khoảng $3\,980$ kg.
:::

:::exercise
Để ước lượng số cá trong một hồ, người ta bắt $120$ con, đánh dấu rồi thả lại. Một tuần sau, họ bắt ngẫu nhiên $150$ con và thấy có $12$ con mang dấu. Hãy ước lượng số cá trong hồ.

::hint
**Kiến thức:** tỉ lệ cá mang dấu trong mẫu $\approx$ tỉ lệ cá mang dấu trong cả hồ.

**Gợi ý các bước:**
1. Gọi $N$ là số cá trong hồ, viết $\dfrac{120}N\approx\dfrac{12}{150}$.
2. Rút gọn $\dfrac{12}{150}$ rồi tìm $N$.

::solution
Gọi $N$ là số cá trong hồ ($N>0$). Tỉ lệ cá mang dấu trong mẫu là
$$\frac{12}{150}=\frac2{25}.$$

Ta có $\dfrac{120}N\approx\dfrac2{25}$, suy ra
$$N\approx\frac{120\cdot25}2=1\,500.$$

Vậy trong hồ có khoảng $1\,500$ con cá.

**Đáp số.** Khoảng $1\,500$ con.
:::

:::exercise
Một trường có $600$ học sinh bầu chủ tịch câu lạc bộ, có ba ứng viên A, B, C. Trước ngày bầu, ban tổ chức hỏi ngẫu nhiên $50$ bạn và được kết quả: $22$ bạn chọn A, $18$ bạn chọn B, $10$ bạn chọn C.

a) Ước lượng số phiếu mỗi ứng viên nhận được.

b) Có thể khẳng định chắc chắn A sẽ thắng không? Vì sao?

::hint
**Kiến thức:** số phiếu $\approx$ tỉ lệ trong mẫu $\cdot 600$; các mẫu ngẫu nhiên khác nhau cho kết quả hơi khác nhau.

**Gợi ý các bước:**
1. Mỗi bạn trong mẫu "đại diện" cho $600:50=12$ bạn.
2. So sánh khoảng cách giữa A và B với mức chênh lệch có thể có giữa các mẫu.

::solution
a) Mỗi bạn trong mẫu ứng với $600:50=12$ bạn trong trường. Do đó số phiếu ước lượng là:

- A: $22\cdot12=264$ phiếu;
- B: $18\cdot12=216$ phiếu;
- C: $10\cdot12=120$ phiếu.

b) Theo mẫu, A dẫn trước, nên A có nhiều khả năng thắng. Tuy nhiên trong mẫu A chỉ hơn B $4$ phiếu, và một mẫu ngẫu nhiên khác có thể cho kết quả khác đi vài phiếu, nên không thể khẳng định chắc chắn.

Vậy a) A khoảng $264$, B khoảng $216$, C khoảng $120$ phiếu; b) A có nhiều khả năng thắng nhưng chưa chắc chắn.

**Đáp số.** a) $264$; $216$; $120$; b) không khẳng định chắc chắn được.
:::

:::exercise
Một lô hàng có $2\,000$ bóng đèn. Bốn bạn, mỗi bạn chọn ngẫu nhiên $40$ bóng để kiểm tra (các mẫu không trùng nhau), và đếm được số bóng hỏng lần lượt là $2$; $3$; $1$; $2$.

a) Từ mẫu của mỗi bạn, hãy ước lượng số bóng hỏng trong cả lô.

b) Nếu gộp cả bốn mẫu lại thành một mẫu cỡ $160$, ước lượng là bao nhiêu?

::hint
**Kiến thức:** số bóng hỏng $\approx$ tỉ lệ hỏng trong mẫu $\cdot 2\,000$.

**Gợi ý các bước:**
1. Với mẫu cỡ $40$, mỗi bóng hỏng ứng với $2\,000:40=50$ bóng.
2. Gộp bốn mẫu: đếm tổng số bóng hỏng và chia cho $160$.

::solution
a) Mỗi bóng trong mẫu cỡ $40$ ứng với $2\,000:40=50$ bóng trong lô. Do đó các ước lượng là
$$2\cdot50=100;\quad 3\cdot50=150;\quad 1\cdot50=50;\quad 2\cdot50=100.$$

b) Gộp bốn mẫu, ta có $2+3+1+2=8$ bóng hỏng trong $160$ bóng. Tỉ lệ hỏng là $\dfrac8{160}=5\%$, nên số bóng hỏng trong lô khoảng
$$5\%\cdot2\,000=100\ \text{(bóng)}.$$

Các ước lượng ở câu a) dao động từ $50$ đến $150$, còn mẫu gộp lớn hơn nên cho một ước lượng đáng tin hơn.

Vậy a) $100$; $150$; $50$; $100$ bóng; b) khoảng $100$ bóng.

**Đáp số.** a) $100$; $150$; $50$; $100$; b) khoảng $100$ bóng.
:::

:::exercise
Dùng kết quả mẫu ở bài bầu chủ tịch câu lạc bộ ($22$ bạn chọn A, $18$ bạn chọn B, $10$ bạn chọn C, trong $50$ bạn), hãy tính tỉ lệ phần trăm và số đo góc ở tâm của mỗi hình quạt để vẽ biểu đồ hình quạt tròn (xem lại bài [thu thập và phân loại dữ liệu](lesson:g7-collecting-classifying-data)).

::hint
**Kiến thức:** số đo góc ở tâm $=$ tỉ lệ phần trăm $\cdot360^\circ$.

**Gợi ý các bước:**
1. Tính $\dfrac{22}{50}$, $\dfrac{18}{50}$, $\dfrac{10}{50}$ dưới dạng phần trăm.
2. Nhân mỗi tỉ lệ với $360^\circ$, rồi kiểm tra tổng bằng $360^\circ$.

::solution
Tỉ lệ phần trăm của mỗi ứng viên là
$$\frac{22}{50}=44\%,\qquad \frac{18}{50}=36\%,\qquad \frac{10}{50}=20\%.$$

Số đo góc ở tâm tương ứng là
$$44\%\cdot360^\circ=158{,}4^\circ,\qquad 36\%\cdot360^\circ=129{,}6^\circ,\qquad 20\%\cdot360^\circ=72^\circ.$$

Kiểm tra: $158{,}4^\circ+129{,}6^\circ+72^\circ=360^\circ$.

Vậy A: $44\%$, góc $158{,}4^\circ$; B: $36\%$, góc $129{,}6^\circ$; C: $20\%$, góc $72^\circ$.

**Đáp số.** A: $44\%$, $158{,}4^\circ$; B: $36\%$, $129{,}6^\circ$; C: $20\%$, $72^\circ$.
:::

:::exercise Thử thách
Để ước lượng số chữ cái trong một cuốn sách $300$ trang, mỗi trang khoảng $250$ từ, bạn Minh chọn ngẫu nhiên $20$ từ và đếm số chữ cái của mỗi từ (số liệu giả định):
$$3;\ 5;\ 2;\ 7;\ 4;\ 6;\ 1;\ 4;\ 5;\ 3;\ 8;\ 4;\ 2;\ 6;\ 5;\ 3;\ 7;\ 4;\ 6;\ 5.$$

a) Tính số chữ cái trung bình của một từ trong mẫu.

b) Ước lượng tổng số chữ cái trong cuốn sách.

c) Bạn Hà cũng chọn ngẫu nhiên $20$ từ khác và tính được trung bình $4{,}8$ chữ cái mỗi từ. Ước lượng của Hà chênh với ước lượng của Minh bao nhiêu chữ cái? Hai bạn nên làm gì để có ước lượng đáng tin hơn?

::hint
**Kiến thức:** trung bình của tổng thể $\approx$ trung bình của mẫu; mẫu lớn hơn thường cho ước lượng ổn định hơn.

**Gợi ý các bước:**
1. Cộng $20$ số rồi chia cho $20$.
2. Số từ của cuốn sách là $300\cdot250$.
3. Nhân số từ với từng số trung bình rồi trừ hai kết quả.

::solution
a) Tổng số chữ cái của $20$ từ là $90$, nên số chữ cái trung bình của một từ là $90:20=4{,}5$.

b) Cuốn sách có khoảng $300\cdot250=75\,000$ từ. Do đó tổng số chữ cái khoảng
$$4{,}5\cdot75\,000=337\,500\ \text{(chữ cái)}.$$

c) Theo mẫu của Hà, tổng số chữ cái khoảng $4{,}8\cdot75\,000=360\,000$. Hai ước lượng chênh nhau
$$360\,000-337\,500=22\,500\ \text{(chữ cái)}.$$
Hai mẫu ngẫu nhiên khác nhau nên cho ước lượng hơi khác nhau. Để có ước lượng đáng tin hơn, hai bạn có thể gộp hai mẫu thành một mẫu $40$ từ, hoặc chọn thêm nhiều từ hơn nữa.

Vậy a) $4{,}5$ chữ cái; b) khoảng $337\,500$ chữ cái; c) chênh nhau $22\,500$ chữ cái, nên gộp mẫu hoặc chọn mẫu lớn hơn.

**Đáp số.** a) $4{,}5$; b) khoảng $337\,500$; c) $22\,500$ chữ cái.
:::

## Kiểm tra mini

:::quiz
::mc NB
Một trường có $1\,000$ học sinh. Người ta chọn ngẫu nhiên $80$ bạn để khảo sát. Cỡ mẫu là
A. $1\,000$.
B. $80$.
C. $920$.
D. $1\,080$.
::key B
Cỡ mẫu là số đối tượng được chọn để thu thập dữ liệu, tức là $80$. A là số đối tượng của tổng thể; C và D là kết quả của phép trừ, phép cộng không có ý nghĩa ở đây.

::mc TH
Cách nào sau đây cho một mẫu ngẫu nhiên gồm $50$ học sinh của một trường?
A. Hỏi $50$ bạn đến trường sớm nhất.
B. Hỏi $50$ thành viên câu lạc bộ tiếng Anh.
C. Lấy $50$ câu trả lời đầu tiên của một phiếu hỏi trên mạng.
D. Cho máy tính chọn ngẫu nhiên $50$ mã số từ danh sách toàn trường.
::key D
Chỉ ở cách D, mọi học sinh có khả năng được chọn như nhau. A nghiêng về các bạn nhà gần hoặc đi sớm, B nghiêng về một câu lạc bộ, C là mẫu tự nguyện.

::mc TH
Chọn ngẫu nhiên $40$ trong $800$ học sinh của một trường thì có $10$ bạn đeo kính. Ước lượng số học sinh đeo kính của cả trường là
A. $200$.
B. $10$.
C. $25$.
D. $320$.
::key A
Tỉ lệ trong mẫu là $\dfrac{10}{40}=25\%$, nên cả trường có khoảng $25\%\cdot800=200$ bạn. B là số bạn trong mẫu, C là tỉ lệ phần trăm chứ chưa phải số học sinh, D nhầm thành $40\%\cdot800$.

::mc TH
Hai bạn cùng chọn ngẫu nhiên $60$ học sinh của một trường; một bạn thấy $35\%$ thích bơi, bạn kia thấy $40\%$. Khẳng định nào sau đây đúng?
A. Chắc chắn một trong hai bạn đã làm sai.
B. Tỉ lệ trong mẫu luôn bằng đúng tỉ lệ trong tổng thể.
C. Các mẫu ngẫu nhiên khác nhau thường cho ước lượng hơi khác nhau.
D. Tỉ lệ lớn hơn là tỉ lệ đúng.
::key C
Mỗi lần chọn ngẫu nhiên cho một mẫu khác nên kết quả dao động một chút; điều đó không có nghĩa là ai làm sai. B và D coi ước lượng là con số chính xác.

::tf NB TH TH NB
Từ một lô $2\,000$ quả táo, người ta chọn ngẫu nhiên $50$ quả và thấy $4$ quả bị dập. Xét tính đúng sai của các mệnh đề sau:
a) Tổng thể là $50$ quả táo được chọn.
b) Tỉ lệ táo bị dập trong mẫu là $8\%$.
c) Có thể ước lượng lô hàng có khoảng $160$ quả táo bị dập.
d) Lô hàng chắc chắn có đúng $160$ quả táo bị dập.
::key S Đ Đ S
a) Sai: tổng thể là cả lô $2\,000$ quả; $50$ quả là mẫu. b) Đúng: $\dfrac4{50}=8\%$. c) Đúng: $8\%\cdot2\,000=160$. d) Sai: đó chỉ là ước lượng, một mẫu khác có thể cho con số khác.

::sa TH
Một khu dân cư có $1\,500$ hộ. Chọn ngẫu nhiên $25$ hộ thì có $6$ hộ nuôi mèo. Ước lượng số hộ nuôi mèo trong cả khu.
::key 360
Tỉ lệ trong mẫu là $\dfrac6{25}=24\%$, nên số hộ nuôi mèo khoảng $24\%\cdot1\,500=360$.

::sa VD
Một hũ có $600$ hạt cườm nhiều màu. Mai lắc thật đều rồi bốc ngẫu nhiên $30$ hạt, được $7$ hạt màu đỏ. Ước lượng số hạt màu đỏ trong hũ.
::key 140
Tỉ lệ hạt đỏ trong mẫu là $\dfrac7{30}$, nên trong hũ có khoảng $\dfrac7{30}\cdot600=140$ hạt đỏ. Lắc đều hũ cũng giống như khuấy đều nồi canh trước khi nếm.
:::
