---
title: Biểu đồ phân tán, đường xu hướng và bảng hai chiều (mở rộng)
description: Vẽ và đọc biểu đồ phân tán, nhận xét mối liên hệ, vẽ đường xu hướng để dự đoán và tìm mối liên hệ trong bảng hai chiều.
minutes: 35
---

:::goals
- Vẽ biểu đồ phân tán từ các cặp số liệu và nhận xét: liên hệ thuận, nghịch hay không liên hệ; tuyến tính hay phi tuyến; cụm điểm và giá trị ngoại lai.
- Vẽ ước lượng một đường xu hướng thẳng và đánh giá độ khớp bằng khoảng cách theo phương thẳng đứng từ các điểm đến đường.
- Dùng phương trình đường xu hướng để dự đoán, giải thích ý nghĩa của hệ số góc và tung độ gốc trong tình huống thực tế.
- Lập và đọc bảng hai chiều với tần số tương đối, nhận xét hai đặc điểm có liên hệ với nhau hay không.
- Giải thích vì sao có liên hệ chưa chứng tỏ được cái này là nguyên nhân của cái kia.
:::

Ở căng tin trường, có một quầy bán trà chanh đá vào giờ ra chơi. Vào những ngày nắng gắt, hàng người xếp dường như dài hơn, nhưng "dường như" thì chưa phải là một phép đo. Trong mười ngày học, bạn phụ trách quầy đã ghi lại hai con số: nhiệt độ cao nhất trong ngày và số cốc trà bán được. Liệu trong những cặp số ấy có ẩn một quy luật, đủ để giúp quầy quyết định ngày mai nên pha bao nhiêu trà?

Bài này đi thêm một bước so với chương trình Toán 8 của Việt Nam. Biểu đồ phân tán và bảng hai chiều được học ở lớp 8 tại Hoa Kỳ và có mặt trong chương trình của nhiều nước khác. Vì thế, đây là một công cụ hữu ích để bạn mang theo trên hành trình học Toán.

## Cùng khám phá

Dưới đây là số liệu của quầy (giả sử, nhưng sát với thực tế). Nhiệt độ tính bằng °C.

| Nhiệt độ ($x$) | $22$ | $24$ | $25$ | $27$ | $28$ | $30$ | $31$ | $33$ | $34$ | $36$ |
|---|---|---|---|---|---|---|---|---|---|---|
| Số cốc bán được ($y$) | $30$ | $34$ | $41$ | $47$ | $53$ | $58$ | $66$ | $70$ | $74$ | $85$ |

Còn một ngày thứ mười một nữa: hôm ấy trời $32^\circ$C, nhưng mưa to đúng giờ ra chơi khiến mọi người ở trong lớp, nên quầy chỉ bán được $20$ cốc.

Mỗi ngày cho ta một cặp số, nên ta biểu diễn nó bằng một điểm $(x; y)$ trên mặt phẳng toạ độ. Hình gồm những điểm như vậy được gọi là **biểu đồ phân tán**.

:::graph Nhiệt độ và số cốc bán được trong 11 ngày
alt: Biểu đồ phân tán với trục ngang là nhiệt độ từ 20 đến 38 độ và trục đứng là số cốc bán được; mười điểm đi lên từ góc dưới bên trái đến góc trên bên phải thành một dải hẹp, còn một điểm ở 32 độ và 20 cốc nằm thấp hẳn so với các điểm khác
x: 20..38
y: 10..90
shape: free
point: (22, 30)
point: (24, 34)
point: (25, 41)
point: (27, 47)
point: (28, 53)
point: (30, 58)
point: (31, 66)
point: (33, 70)
point: (34, 74)
point: (36, 85)
point: (32, 20) "ngày mưa" right
:::

Nếu để ý kĩ, bạn sẽ thấy mười điểm leo dần từ góc dưới bên trái lên góc trên bên phải, gần như dọc theo một đường thẳng. Chỉ riêng ngày mưa nằm lạc hẳn ra ngoài. Trước khi đọc tiếp, bạn thử tự hỏi điểm đơn độc ấy đang kể điều gì, và nó có nên làm thay đổi cách ta nhìn mười điểm còn lại hay không.

## Đọc biểu đồ phân tán

Biểu đồ phân tán biểu diễn **dữ liệu hai biến**: hai số đo được lấy trên cùng một đồ vật, một người hay một ngày. Khi đọc biểu đồ này, ta nhìn hình dạng chung của cả đám điểm trước, rồi mới xét từng điểm riêng lẻ.

:::definition Mối liên hệ trên biểu đồ phân tán
- **Liên hệ thuận**: khi $x$ tăng thì $y$ có xu hướng tăng (các điểm đi lên từ trái sang phải).
- **Liên hệ nghịch**: khi $x$ tăng thì $y$ có xu hướng giảm (các điểm đi xuống từ trái sang phải).
- **Không có liên hệ**: các điểm không cho thấy xu hướng đi lên hay đi xuống.
- Mối liên hệ là **tuyến tính** khi các điểm nằm gần một đường thẳng, và là **phi tuyến** khi các điểm bám theo một đường cong.
- **Cụm điểm** là một nhóm điểm nằm sát nhau; **giá trị ngoại lai** (còn gọi là giá trị bất thường) là điểm nằm xa hẳn xu hướng chung.
:::

**Hiểu sâu hơn.** Chữ "có xu hướng" ở đây rất quan trọng. Liên hệ thuận không hứa rằng mọi ngày nóng hơn đều bán được nhiều hơn mọi ngày mát hơn; nó chỉ mô tả hướng chung của cả đám điểm. Với số liệu thật, vài ngày lệch khỏi quy luật một chút là chuyện hoàn toàn bình thường.

:::example Nhận xét số liệu của quầy trà
Hãy nhận xét mối liên hệ thể hiện trên biểu đồ phân tán của quầy trà, và cho biết ý kiến về ngày mưa.

**Lời giải.** Trước hết ta xét hướng chung. Khi nhiệt độ tăng từ $22^\circ$C lên $36^\circ$C, số cốc bán được tăng từ $30$ lên $85$, nên đây là liên hệ thuận.

Tiếp theo ta xét hình dạng. Mười ngày bình thường nằm trong một dải hẹp, sát một đường thẳng, nên mối liên hệ là tuyến tính và chặt.

Cuối cùng ta tìm điểm bất thường. Ngày $32^\circ$C chỉ bán $20$ cốc nằm thấp hẳn so với dải điểm, trong khi ở nhiệt độ ấy các ngày khác bán khoảng $70$ cốc. Đó là giá trị ngoại lai, và ta biết rõ lí do của nó (trời mưa).

Vậy số liệu cho thấy nhiệt độ và số cốc bán được có liên hệ thuận, tuyến tính và chặt, với một giá trị ngoại lai do trời mưa.
:::

Không phải biểu đồ phân tán nào cũng đi lên. Hai hình tiếp theo lấy từ hai cuộc khảo sát giả sử khác, và mỗi hình giúp ta hiểu thêm một khái niệm mới.

:::graph Thời gian dùng điện thoại trước khi ngủ và số giờ ngủ (8 học sinh)
alt: Biểu đồ phân tán với trục ngang là số phút dùng điện thoại trước khi ngủ từ 0 đến 130 và trục đứng là số giờ ngủ từ 6 đến 9,5; tám điểm đi xuống đều từ góc trên bên trái đến góc dưới bên phải, sát một đường thẳng
x: 0..130
y: 6..9.5
shape: free
point: (10, 9)
point: (20, 8.8)
point: (30, 8.5)
point: (45, 8)
point: (60, 7.6)
point: (75, 7.4)
point: (90, 7)
point: (120, 6.4)
:::

:::graph Nhiệt độ của một cốc trà khi nguội dần
alt: Biểu đồ phân tán với trục ngang là thời gian từ 0 đến 30 phút và trục đứng là nhiệt độ từ 40 đến 90 độ; bảy điểm giảm nhanh lúc đầu rồi chậm dần, bám theo một đường cong
x: 0..32
y: 35..95
shape: free
point: (0, 90)
point: (5, 75)
point: (10, 64)
point: (15, 55)
point: (20, 49)
point: (25, 45)
point: (30, 42)
:::

:::example Liên hệ nghịch và liên hệ phi tuyến
Hãy nhận xét mối liên hệ trên mỗi biểu đồ phân tán ở trên.

**Lời giải.** Ở biểu đồ thứ nhất, khi số phút dùng điện thoại tăng từ $10$ lên $120$, số giờ ngủ giảm từ $9$ xuống $6{,}4$. Các điểm nằm gần một đường thẳng. Do đó đây là liên hệ nghịch và tuyến tính.

Ở biểu đồ thứ hai, nhiệt độ của cốc trà cũng giảm dần, nên đây là liên hệ nghịch. Để xét hình dạng, ta tính mức giảm sau mỗi $5$ phút:
$$90-75=15,\quad 75-64=11,\quad 64-55=9,\quad 55-49=6,\quad 49-45=4,\quad 45-42=3.$$
Các mức giảm nhỏ dần, nên các điểm uốn thành một đường cong chứ không nằm trên một đường thẳng.

Vậy số liệu điện thoại cho thấy liên hệ nghịch tuyến tính, còn số liệu cốc trà cho thấy liên hệ nghịch phi tuyến.
:::

## Đường xu hướng

### Vẽ ước lượng đường xu hướng

Khi các điểm của biểu đồ phân tán nằm gần một đường thẳng, ta có thể vẽ một **đường xu hướng** đi qua giữa đám điểm. Ta vẽ ước lượng bằng mắt, sao cho số điểm nằm trên và nằm dưới đường xấp xỉ nhau, và bỏ qua những giá trị ngoại lai đã rõ nguyên nhân.

Một đường xu hướng tốt giữ cho các điểm nằm gần nó. Để so sánh hai đường, ta đo **khoảng cách theo phương thẳng đứng** từ mỗi điểm đến mỗi đường. Đó là hiệu giữa $y$ thật và $y$ mà đường cho ứng với cùng giá trị $x$. Tổng các khoảng cách ấy càng nhỏ thì đường càng khớp với số liệu.

:::example Đường nào khớp hơn?
Hai bạn vẽ đường xu hướng cho mười ngày bình thường của quầy trà: đường $P$ là $y=4x-60$ và đường $Q$ là $y=3x-28$. Đường nào khớp với số liệu hơn?

**Lời giải.** Với mỗi ngày, ta tính giá trị mà đường cho rồi so với số cốc bán được thật. Chẳng hạn ở ngày $22^\circ$C, đường $P$ cho $4\cdot22-60=28$ nên khoảng cách là $30-28=2$; đường $Q$ cho $3\cdot22-28=38$ nên khoảng cách là $|30-38|=8$.

Làm tương tự cho cả mười ngày, các khoảng cách đến đường $P$ là
$$2,\ 2,\ 1,\ 1,\ 1,\ 2,\ 2,\ 2,\ 2,\ 1,$$
có tổng bằng $16$. Các khoảng cách đến đường $Q$ là
$$8,\ 10,\ 6,\ 6,\ 3,\ 4,\ 1,\ 1,\ 0,\ 5,$$
có tổng bằng $44$.

Các điểm đều cách đường $P$ không quá $2$ cốc, trong khi đường $Q$ lệch khỏi nhiều điểm từ $6$ cốc trở lên.

Vậy đường $P$ khớp với số liệu hơn.
:::

:::graph Đường xu hướng $y=4x-60$
alt: Mười ngày bình thường của quầy trà được biểu diễn bằng các điểm, cùng đường thẳng y bằng 4x trừ 60 đi qua giữa chúng; mọi điểm đều nằm rất sát đường thẳng
x: 20..38
y: 10..90
shape: free
plot: 4x - 60 ; 20..37
point: (22, 30)
point: (24, 34)
point: (25, 41)
point: (27, 47)
point: (28, 53)
point: (30, 58)
point: (31, 66)
point: (33, 70)
point: (34, 74)
point: (36, 85)
:::

### Dùng phương trình của đường xu hướng

Đường xu hướng $y=ax+b$ chính là đồ thị của một hàm số bậc nhất, nên mọi điều bạn đã học ở bài [hệ số góc của đường thẳng](lesson:gradient-of-a-line) đều dùng được ở đây. Trong một tình huống thực tế, cả hai hệ số đều mang ý nghĩa:
- **hệ số góc** $a$ là lượng thay đổi của $y$ khi $x$ tăng thêm $1$ đơn vị (sách Hoa Kỳ gọi là *slope*);
- **tung độ gốc** $b$ là giá trị của $y$ khi $x=0$.

:::example Dự đoán bằng đường xu hướng
Đường xu hướng của quầy trà là $y=4x-60$, trong đó $x$ là nhiệt độ (°C) và $y$ là số cốc bán được.

a) Hệ số góc $4$ có ý nghĩa gì trong tình huống này?

b) Dự đoán số cốc bán được vào một ngày $29^\circ$C.

c) Tung độ gốc $-60$ có ý nghĩa thực tế hay không?

**Lời giải.**

a) Hệ số góc là lượng thay đổi của $y$ khi $x$ tăng thêm $1$. Do đó mỗi khi nhiệt độ tăng thêm $1$ độ, quầy bán thêm được khoảng $4$ cốc.

b) Thay $x=29$ vào phương trình, ta được
$$y=4\cdot29-60=116-60=56.$$
Vậy quầy có thể bán được khoảng $56$ cốc.

c) Tung độ gốc là giá trị của $y$ khi $x=0$, nghĩa là $-60$ cốc vào một ngày $0^\circ$C. Số cốc âm là điều không thể, và trong số liệu không có ngày nào lạnh gần $0^\circ$C. Vậy ở đây tung độ gốc chỉ giúp xác định vị trí của đường thẳng, không có ý nghĩa thực tế.
:::

**Nhận xét.** Dự đoán nằm trong khoảng của số liệu (từ $22^\circ$C đến $36^\circ$C) gọi là **nội suy** và thường đáng tin. Dự đoán ở xa ngoài khoảng ấy, chẳng hạn ở $45^\circ$C, gọi là **ngoại suy**: tại đó quy luật có thể không còn đúng nữa.

## Bảng hai chiều

Có những dữ liệu không phải là số mà là đặc điểm, kiểu "có hay không", "đi bộ hay đạp xe". Khi ghi **hai** đặc điểm cho mỗi người, ta đếm và xếp chúng vào một **bảng hai chiều**: một đặc điểm theo hàng, đặc điểm còn lại theo cột.

:::example Thể thao và giấc ngủ
Một trường hỏi $120$ học sinh lớp 8 hai câu: "Bạn có tham gia câu lạc bộ thể thao không?" và "Bạn có thường ngủ ít nhất $8$ giờ không?" (khảo sát giả sử). Kết quả như sau.

| | Ngủ từ $8$ giờ trở lên | Ngủ ít hơn | Tổng |
|---|---|---|---|
| Có tham gia câu lạc bộ | $35$ | $15$ | $50$ |
| Không tham gia | $28$ | $42$ | $70$ |
| Tổng | $63$ | $57$ | $120$ |

a) Với mỗi hàng, tính tần số tương đối của số học sinh ngủ ít nhất $8$ giờ.

b) Hai câu hỏi có vẻ liên hệ với nhau không?

**Lời giải.**

a) Hai hàng có tổng khác nhau ($50$ và $70$), nên ta so sánh tỉ lệ chứ không so sánh số lượng. Ta chia mỗi số cho tổng của chính hàng đó:
$$\frac{35}{50}=0{,}7=70\%,\qquad \frac{28}{70}=0{,}4=40\%.$$

b) Trong các bạn tham gia câu lạc bộ, $70\%$ ngủ ít nhất $8$ giờ; trong các bạn còn lại, chỉ $40\%$. Nếu hai câu hỏi không liên quan gì đến nhau, hai tỉ lệ này phải gần bằng nhau (và gần với tỉ lệ chung $\dfrac{63}{120}=52{,}5\%$).

Vậy hai câu hỏi có vẻ liên hệ với nhau: trong khảo sát này, học sinh tham gia câu lạc bộ thể thao có tỉ lệ ngủ đủ $8$ giờ cao hơn.
:::

### Có liên hệ chưa chắc là nhân quả

Khảo sát ấy chưa chứng tỏ được rằng vào câu lạc bộ khiến học sinh ngủ nhiều hơn. Có thể những bạn vốn ngủ đủ giấc mới dư sức chơi thể thao. Cũng có thể cả hai thói quen cùng đến từ một yếu tố thứ ba, chẳng hạn lịch học thêm nhẹ hơn. Mỗi khi thấy hai đại lượng cùng tăng giảm, bạn hãy dừng lại một nhịp để hỏi xem có điều gì khác đang chi phối cả hai hay không.

:::example Một yếu tố thứ ba bị ẩn
Xét tất cả các lớp của một trường liên cấp từ lớp 1 đến lớp 9, những học sinh đi giày cỡ lớn hơn có xu hướng đọc nhanh hơn. Có phải bàn chân to giúp ta đọc nhanh hơn không?

**Lời giải.**

*Hiểu đề.* Số liệu cho thấy cỡ giày và tốc độ đọc có liên hệ thuận. Câu hỏi là cái này có phải nguyên nhân của cái kia không.

*Tìm cách giải.* Tìm một đại lượng thứ ba thay đổi cùng với cả hai.

*Giải.* Số liệu trộn lẫn học sinh ở những lứa tuổi rất khác nhau. Học sinh lớn tuổi hơn có bàn chân to hơn, và cũng đã luyện đọc nhiều năm hơn. Tuổi đẩy cả hai con số tăng lên cùng một lúc.

*Nhìn lại.* Nếu chỉ so sánh các bạn cùng độ tuổi, mối liên hệ rất có thể sẽ biến mất. Đó là một cách hay để kiểm tra một yếu tố ẩn mà ta nghi ngờ.

Vậy bàn chân to không làm ta đọc nhanh hơn; tuổi là yếu tố ẩn đứng sau cả hai.
:::

:::warning Những sai lầm thường gặp
- **Coi liên hệ là nhân quả.** **Dòng sai** "số cốc trà bán ra tăng cùng số quạt bán ra, nên mua quạt làm người ta khát nước." **Vì sao?** Trời nóng làm cả hai cùng tăng. **Sửa lại** Chỉ nói "hai đại lượng có liên hệ" và tìm yếu tố thứ ba.
- **So sánh số lượng trong bảng hai chiều.** **Dòng sai** "$35$ bạn trong câu lạc bộ ngủ đủ giấc và $28$ bạn ngoài câu lạc bộ cũng vậy, nên hai nhóm như nhau." **Vì sao?** Hai hàng có tổng khác nhau ($50$ và $70$). **Sửa lại** So sánh $70\%$ với $40\%$.
- **Tin vào ngoại suy.** **Dòng sai** "ở $45^\circ$C quầy sẽ bán $4\cdot45-60=120$ cốc." **Vì sao?** $45^\circ$C nằm xa ngoài số liệu, quy luật có thể không còn đúng. **Sửa lại** Chỉ dự đoán trong, hoặc sát, khoảng của số liệu.
- **Ép đường xu hướng đi qua điểm đầu và điểm cuối.** **Vì sao?** Hai điểm đó có thể nằm trên hoặc dưới xu hướng chung. **Sửa lại** Vẽ đường qua giữa đám điểm rồi kiểm tra các khoảng cách theo phương thẳng đứng.
:::

**Kết nối.** Đường xu hướng chính là hàm số $y=ax+b$ của bài [hàm số bậc nhất và đồ thị](lesson:linear-functions-graphs), nay được dùng làm mô hình cho số liệu thật. Bảng hai chiều dùng lại tần số tương đối của bài [thu thập và phân loại dữ liệu](lesson:g8-collecting-classifying-data). Việc đọc bảng cẩn thận tiếp nối thói quen ở bài [phân tích số liệu dựa vào biểu đồ](lesson:analysing-charts).

## Thuật ngữ

:::terms
- biểu đồ phân tán | scatter plot
- dữ liệu hai biến | bivariate data
- liên hệ thuận | positive association
- liên hệ nghịch | negative association
- liên hệ tuyến tính | linear association
- giá trị ngoại lai | outlier
- cụm điểm | cluster
- đường xu hướng | trend line
- bảng hai chiều | two-way table
- tần số tương đối | relative frequency
- quan hệ nhân quả | causation
:::

## Tóm tắt

- Biểu đồ phân tán biểu diễn mỗi cặp số đo bằng một điểm $(x; y)$.
- Nhận xét theo thứ tự: hướng (thuận, nghịch, không liên hệ), hình dạng (tuyến tính hay phi tuyến), rồi cụm điểm và giá trị ngoại lai.
- Đường xu hướng đi qua giữa đám điểm; các khoảng cách theo phương thẳng đứng càng nhỏ thì đường càng khớp.
- Trong $y=ax+b$, hệ số góc $a$ là lượng thay đổi của $y$ trên mỗi đơn vị của $x$, còn $b$ là giá trị khi $x=0$ (đôi khi không có ý nghĩa thực tế).
- Trong bảng hai chiều, hãy so sánh tần số tương đối trong từng hàng, không so sánh số lượng.
- Có liên hệ không bao giờ chứng minh được đại lượng này là nguyên nhân của đại lượng kia.

Bạn thử nghĩ lại về quầy trà ở đầu bài. Mười cặp số viết trên giấy chẳng nói được bao nhiêu. Nhưng khi thành những điểm trên mặt phẳng toạ độ, chúng xếp hàng và cho ta một quy tắc để chuẩn bị cho ngày mai. Bạn hãy giữ thói quen vẽ số liệu ra trước, và luôn tự hỏi còn điều gì khác có thể giải thích một quy luật.

## Luyện tập

Trước khi mở lời giải, bạn thử phác nhanh các điểm ra giấy nháp nhé. Chỉ một hình vẽ sơ sài thôi cũng giúp lời giải bên dưới dễ theo dõi hơn nhiều.

:::exercise
Tám học sinh ghi lại số giờ tập bóng rổ trong một tuần ($x$) và số quả ném phạt vào rổ trên $20$ lần ném ($y$):
$(1; 6)$, $(2; 8)$, $(3; 9)$, $(4; 11)$, $(5; 12)$, $(6; 14)$, $(7; 15)$, $(8; 17)$.
Hãy nhận xét mối liên hệ giữa $x$ và $y$.

::hint
**Kiến thức:** liên hệ thuận nghĩa là $y$ có xu hướng tăng khi $x$ tăng; tuyến tính nghĩa là các điểm nằm gần một đường thẳng.

**Gợi ý các bước:**
1. Kiểm tra $y$ có tăng khi $x$ tăng không.
2. Xét mức tăng của $y$ từ điểm này sang điểm kế tiếp.

::solution
Khi $x$ tăng từ $1$ đến $8$, $y$ tăng từ $6$ lên $17$, nên đây là liên hệ thuận.

Mức tăng của $y$ từ điểm này sang điểm kế tiếp là
$$2,\ 1,\ 2,\ 1,\ 2,\ 1,\ 2,$$
gần như đều nhau, nên các điểm nằm gần một đường thẳng.

Vậy thời gian tập và số quả ném vào rổ có liên hệ thuận, tuyến tính và chặt.

**Đáp số.** Liên hệ thuận, tuyến tính (chặt).
:::

:::exercise
Với chín học sinh, quãng đường từ nhà đến trường (km) và thời gian đi (phút) lần lượt là:
$(0{,}8; 12)$, $(1; 15)$, $(1{,}2; 17)$, $(1{,}5; 20)$, $(6; 20)$, $(6{,}5; 22)$, $(7; 24)$, $(8; 25)$, $(2; 45)$.
Bốn bạn ở gần nhất đi bộ, bốn bạn tiếp theo đi xe buýt. Hãy chỉ ra các cụm điểm và giá trị ngoại lai.

::hint
**Kiến thức:** cụm điểm là nhóm điểm nằm sát nhau; giá trị ngoại lai nằm xa hẳn xu hướng chung.

**Gợi ý các bước:**
1. Nhóm các điểm theo quãng đường.
2. Tìm điểm có thời gian không phù hợp với quãng đường.

::solution
Bốn điểm đầu có quãng đường từ $0{,}8$ đến $1{,}5$ km và thời gian từ $12$ đến $20$ phút: chúng tạo thành một cụm, là các bạn đi bộ.

Bốn điểm tiếp theo có quãng đường từ $6$ đến $8$ km và thời gian từ $20$ đến $25$ phút: chúng tạo thành cụm thứ hai, là các bạn đi xe buýt.

Điểm $(2; 45)$ có quãng đường ngắn nhưng thời gian dài hơn hẳn mọi bạn khác. Điểm này nằm xa cả hai cụm, nên đó là giá trị ngoại lai (có thể bạn ấy ghé đâu đó trên đường).

Vậy có hai cụm điểm (đi bộ và đi xe buýt) và một giá trị ngoại lai là $(2; 45)$.

**Đáp số.** Hai cụm điểm; giá trị ngoại lai $(2; 45)$.
:::

:::exercise
Với mỗi cặp đại lượng sau, hãy dự đoán chúng có liên hệ thuận, nghịch hay không liên hệ, và mối liên hệ là tuyến tính hay phi tuyến.

a) Số trang của các cuốn sách trong cùng một bộ và khối lượng của mỗi cuốn.

b) Chiều cao của học sinh trong một lớp và tháng sinh của các bạn.

c) Tốc độ của một người đi xe đạp và thời gian để đi hết $6$ km.

d) Độ cao so với mực nước biển trên một con đường lên núi và nhiệt độ không khí ở độ cao đó (trong cùng một ngày).

::hint
**Kiến thức:** hãy tự hỏi "khi đại lượng thứ nhất tăng, đại lượng thứ hai thay đổi thế nào?" và "nó có thay đổi theo những bước đều nhau không?".

**Gợi ý các bước:**
1. Hình dung đại lượng thứ nhất tăng gấp đôi.
2. Xác định hướng, rồi đến hình dạng.

::solution
a) Nhiều trang hơn nghĩa là nhiều giấy hơn, và mỗi trang thêm vào một khối lượng gần như nhau. Do đó đây là liên hệ thuận và tuyến tính.

b) Tháng sinh không ảnh hưởng đến chiều cao của các bạn cùng độ tuổi. Do đó không có liên hệ.

c) Thời gian là $t=\dfrac{6}{v}$ giờ, nên khi tốc độ tăng gấp đôi thì thời gian giảm một nửa. Thời gian giảm, nhưng giảm ít dần, nên đây là liên hệ nghịch và phi tuyến.

d) Càng lên cao, không khí thường càng lạnh hơn, và nhiệt độ giảm những lượng gần như nhau sau mỗi quãng độ cao bằng nhau. Do đó đây là liên hệ nghịch và gần tuyến tính.

Vậy: a) thuận, tuyến tính; b) không liên hệ; c) nghịch, phi tuyến; d) nghịch, tuyến tính.

**Đáp số.** a) thuận, tuyến tính; b) không liên hệ; c) nghịch, phi tuyến; d) nghịch, tuyến tính.
:::

:::exercise
Trên biểu đồ phân tán biểu diễn thời gian ôn bài mỗi tuần $x$ (giờ) và điểm bài kiểm tra $y$ (thang điểm $60$), một bạn vẽ đường xu hướng đi qua hai điểm $(2; 15)$ và $(10; 55)$. Tìm phương trình của đường xu hướng và dự đoán điểm của một bạn ôn bài $7$ giờ.

::hint
**Kiến thức:** hệ số góc của đường thẳng đi qua hai điểm là $a=\dfrac{y_2-y_1}{x_2-x_1}$; sau đó tìm $b$ từ $y=ax+b$.

**Gợi ý các bước:**
1. Tính $a$.
2. Thay toạ độ một điểm để tìm $b$.
3. Thay $x=7$.

::solution
Hệ số góc của đường thẳng là
$$a=\frac{55-15}{10-2}=\frac{40}{8}=5.$$

Thay toạ độ điểm $(2; 15)$ vào $y=5x+b$, ta được $15=10+b$, suy ra $b=5$. Đường xu hướng là $y=5x+5$.

Thay $x=7$, ta được $y=5\cdot7+5=40$.

Vậy đường xu hướng là $y=5x+5$ và điểm dự đoán cho $7$ giờ ôn bài là $40$.

**Đáp số.** $y=5x+5$; khoảng $40$ điểm.
:::

:::exercise
Khi thử nghiệm một chiếc điện thoại phát video liên tục, người ta thấy mức pin được mô tả bởi $B=100-8h$, trong đó $h$ là số giờ kể từ lúc sạc đầy và $B$ tính bằng phần trăm.

a) Giải thích ý nghĩa của hệ số góc và tung độ gốc.

b) Dự đoán mức pin sau $3{,}5$ giờ.

c) Sau bao nhiêu giờ thì pin còn $20\%$?

::hint
**Kiến thức:** hệ số góc là lượng thay đổi của $B$ sau mỗi giờ; tung độ gốc là giá trị của $B$ khi $h=0$.

**Gợi ý các bước:**
1. Đọc $a=-8$ và $b=100$.
2. Thay $h=3{,}5$.
3. Giải phương trình $100-8h=20$.

::solution
a) Hệ số góc bằng $-8$: mỗi giờ phát video làm pin giảm khoảng $8$ điểm phần trăm. Tung độ gốc bằng $100$: tại $h=0$ pin đang đầy.

b) Thay $h=3{,}5$, ta được $B=100-8\cdot3{,}5=100-28=72$. Vậy sau $3{,}5$ giờ pin còn khoảng $72\%$.

c) Ta giải phương trình $100-8h=20$. Suy ra $8h=80$, nên $h=10$.

Vậy pin giảm khoảng $8\%$ mỗi giờ, bắt đầu từ $100\%$, còn khoảng $72\%$ sau $3{,}5$ giờ và còn $20\%$ sau khoảng $10$ giờ.

**Đáp số.** b) $72\%$; c) $10$ giờ.
:::

:::exercise
Một khảo sát $80$ học sinh ghi lại mỗi bạn có chơi nhạc cụ hay không và có ở câu lạc bộ Toán hay không. Trong $30$ bạn chơi nhạc cụ, có $12$ bạn ở câu lạc bộ Toán. Câu lạc bộ Toán có tất cả $20$ thành viên.

a) Hoàn thành bảng hai chiều.

b) Tính tỉ lệ thành viên câu lạc bộ Toán trong nhóm chơi nhạc cụ và trong nhóm còn lại. Hai đặc điểm có vẻ liên hệ với nhau không?

::hint
**Kiến thức:** mỗi hàng và mỗi cột phải cộng lại đúng bằng tổng của nó.

**Gợi ý các bước:**
1. Tính các ô còn thiếu từ các tổng.
2. Chia mỗi số cho tổng của hàng chứa nó.

::solution
a) Số bạn chơi nhạc cụ nhưng không ở câu lạc bộ: $30-12=18$. Số thành viên câu lạc bộ không chơi nhạc cụ: $20-12=8$. Số bạn không chơi nhạc cụ: $80-30=50$, trong đó $50-8=42$ bạn không ở câu lạc bộ.

| | Ở câu lạc bộ Toán | Không ở câu lạc bộ | Tổng |
|---|---|---|---|
| Chơi nhạc cụ | $12$ | $18$ | $30$ |
| Không chơi nhạc cụ | $8$ | $42$ | $50$ |
| Tổng | $20$ | $60$ | $80$ |

b) Trong nhóm chơi nhạc cụ, tỉ lệ ở câu lạc bộ Toán là $\dfrac{12}{30}=40\%$. Trong nhóm còn lại, tỉ lệ ấy là $\dfrac{8}{50}=16\%$.

Vậy hai đặc điểm có vẻ liên hệ với nhau: bạn chơi nhạc cụ có tỉ lệ tham gia câu lạc bộ Toán cao hơn hẳn ($40\%$ so với $16\%$).

**Đáp số.** $40\%$ và $16\%$; có vẻ liên hệ với nhau.
:::

:::exercise
Năm điểm $(1; 3)$, $(2; 6)$, $(3; 7)$, $(4; 9)$, $(5; 11)$ được ước lượng bởi hai đường thẳng $y=2x+1$ và $y=x+4$. Dựa vào tổng các khoảng cách theo phương thẳng đứng, hãy cho biết đường nào khớp hơn.

::hint
**Kiến thức:** khoảng cách theo phương thẳng đứng từ một điểm đến đường thẳng là độ lớn của hiệu giữa $y$ của điểm và $y$ mà đường thẳng cho.

**Gợi ý các bước:**
1. Với mỗi $x$, tính giá trị của từng đường.
2. Cộng các khoảng cách của từng đường.

::solution
Với $y=2x+1$, các giá trị tại $x=1, 2, 3, 4, 5$ là $3, 5, 7, 9, 11$. Các khoảng cách là
$$0,\ 1,\ 0,\ 0,\ 0,$$
có tổng bằng $1$.

Với $y=x+4$, các giá trị là $5, 6, 7, 8, 9$. Các khoảng cách là
$$2,\ 0,\ 0,\ 1,\ 2,$$
có tổng bằng $5$.

Vì $1<5$ nên các điểm nằm gần đường thứ nhất hơn.

Vậy đường $y=2x+1$ khớp với số liệu hơn.

**Đáp số.** $y=2x+1$ (tổng khoảng cách $1$ so với $5$).
:::

:::exercise
Ở tám thị trấn, số nhà thuốc và số tiệm bánh mì có liên hệ thuận rất chặt. Một tờ báo viết: "Muốn thị trấn có thêm nhà thuốc, hãy mở thêm tiệm bánh mì." Hãy chỉ ra chỗ sai của kết luận này.

::hint
**Kiến thức:** có liên hệ chưa chứng tỏ nhân quả; hãy tìm một yếu tố thứ ba tăng cùng với cả hai.

**Gợi ý các bước:**
1. Tự hỏi điều gì khiến một thị trấn có nhiều cửa hàng thuộc mọi loại.
2. Giải thích yếu tố đó tác động lên cả hai con số ra sao.

::solution
Số liệu chỉ cho thấy hai con số cùng tăng. Nó không cho thấy tiệm bánh mì là nguyên nhân sinh ra nhà thuốc.

Thị trấn lớn hơn thì đông dân hơn, và nhiều người hơn thì cần nhiều bánh mì hơn lẫn nhiều thuốc hơn. Do đó số dân của thị trấn làm cả hai con số cùng tăng.

Vậy kết luận trên sai: mối liên hệ đến từ một yếu tố thứ ba bị ẩn (số dân), chứ không phải tiệm bánh mì sinh ra nhà thuốc.

**Đáp số.** Liên hệ không phải nhân quả; số dân chi phối cả hai.
:::

:::exercise Thử thách
Dùng đường xu hướng $y=4x-60$ của quầy trà (số liệu từ $22^\circ$C đến $36^\circ$C).

a) Dự đoán số cốc bán được ở $29^\circ$C, ở $45^\circ$C và ở $10^\circ$C.

b) Quầy có thể tin vào dự đoán nào? Giải thích.

::hint
**Kiến thức:** nội suy (trong khoảng của số liệu) thường đáng tin; ngoại suy ở xa ngoài khoảng đó thì có thể không.

**Gợi ý các bước:**
1. Thay từng giá trị nhiệt độ.
2. So sánh mỗi nhiệt độ với khoảng từ $22$ đến $36$.

::solution
a) Thay vào $y=4x-60$, ta được
$$4\cdot29-60=56,\qquad 4\cdot45-60=120,\qquad 4\cdot10-60=-20.$$

b) Nhiệt độ $29^\circ$C nằm trong khoảng của số liệu, nên dự đoán $56$ cốc là hợp lí.

Nhiệt độ $45^\circ$C nằm xa phía trên số liệu. Không ai biết ở nhiệt độ ấy số cốc có còn tăng nữa không (có thể học sinh ở hết trong lớp), nên con số $120$ không đáng tin.

Ở $10^\circ$C, đường thẳng cho $-20$ cốc, một điều không thể xảy ra. Điều này cho thấy đường thẳng không còn là mô hình tốt khi đi xa khỏi số liệu.

Vậy chỉ có dự đoán ở $29^\circ$C là đáng tin.

**Đáp số.** $56$, $120$, $-20$; chỉ $56$ (ở $29^\circ$C) là đáng tin.
:::

:::exercise
(Ôn lại bài [hệ số góc của đường thẳng](lesson:gradient-of-a-line).) Một đường xu hướng đi qua hai điểm $(24; 36)$ và $(34; 76)$. Tìm hệ số góc $a$ và tung độ gốc $b$ của nó, rồi so sánh với đường $P$ trong bài.

::hint
**Kiến thức:** $a=\dfrac{y_2-y_1}{x_2-x_1}$, sau đó $b=y_1-ax_1$.

**Gợi ý các bước:**
1. Tính hệ số góc.
2. Thay toạ độ một điểm để tìm $b$.

::solution
Hệ số góc là
$$a=\frac{76-36}{34-24}=\frac{40}{10}=4.$$

Thay toạ độ điểm $(24; 36)$ vào $y=4x+b$, ta được $36=96+b$, suy ra $b=-60$.

Đường thẳng là $y=4x-60$, trùng với đường $P$ trong bài.

Vậy $a=4$ và $b=-60$; đây chính là đường xu hướng đã gặp trong bài.

**Đáp số.** $a=4$, $b=-60$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Mười điểm trên một biểu đồ phân tán đi lên từ góc dưới bên trái đến góc trên bên phải, nằm gần một đường thẳng. Mối liên hệ là
A. nghịch và tuyến tính.
B. thuận và tuyến tính.
C. thuận và phi tuyến.
D. không có liên hệ.
::key B
Các điểm đi lên cho biết liên hệ thuận, nằm gần đường thẳng cho biết tuyến tính. A nhầm chiều, C và D bỏ qua hình dạng thẳng của đám điểm.

::mc TH
Đường xu hướng giữa thời gian ôn bài $x$ (giờ) và điểm kiểm tra $y$ là $y=3x+20$. Hệ số góc $3$ có ý nghĩa gì?
A. Bạn ôn bài $0$ giờ được $3$ điểm.
B. Mỗi bạn được hơn bạn trước đó $3$ điểm.
C. Điểm kiểm tra gấp $3$ lần thời gian ôn bài.
D. Mỗi giờ ôn thêm đi kèm khoảng $3$ điểm tăng thêm.
::key D
Hệ số góc là lượng thay đổi của $y$ khi $x$ tăng thêm $1$. A nhầm hệ số góc với tung độ gốc, C quên số hạng $+20$.

::mc TH
Trong một bảng hai chiều, $40$ trên $50$ bạn nam và $30$ trên $60$ bạn nữ đạp xe đến trường. Tần số tương đối của số bạn đạp xe trong nhóm nữ là
A. $50\%$.
B. $43\%$.
C. $30\%$.
D. $60\%$.
::key A
$\dfrac{30}{60}=50\%$. B chia cho tổng số bạn đạp xe ($\dfrac{30}{70}$), C coi số lượng là phần trăm, D lấy số bạn nữ làm phần trăm.

::mc VD
Số liệu của một thành phố cho thấy, theo từng tháng, số máy điều hoà bán ra và số que kem bán ra cùng tăng, cùng giảm. Khẳng định nào đúng?
A. Máy điều hoà khiến người ta thèm ăn kem.
B. Ăn kem làm căn phòng nóng hơn.
C. Hai đại lượng có liên hệ, có lẽ vì thời tiết nóng làm cả hai cùng tăng.
D. Vì có liên hệ nên đại lượng này chắc chắn là nguyên nhân của đại lượng kia.
::key C
Một yếu tố thứ ba là nắng nóng chi phối cả hai đại lượng. A, B và D đều coi liên hệ là nhân quả.

::tf NB TH TH VD
Quầy trà dùng đường xu hướng $y=4x-60$ ($x$ tính bằng °C, số liệu từ $22^\circ$C đến $36^\circ$C). Xét tính đúng sai của các mệnh đề sau:
a) Nhiệt độ và số cốc bán được có liên hệ nghịch.
b) Hệ số góc cho biết mỗi độ tăng thêm đi kèm khoảng $4$ cốc bán thêm.
c) Đường xu hướng dự đoán $56$ cốc ở $29^\circ$C.
d) Dự đoán $120$ cốc ở $45^\circ$C là đáng tin.
::key S Đ Đ S
a) Sai: hệ số góc $4$ dương. b) Đúng: đó là lượng thay đổi của $y$ sau mỗi độ. c) Đúng: $4\cdot29-60=56$. d) Sai: $45^\circ$C nằm xa ngoài số liệu, đây là ngoại suy.

::sa VD
Trong một khảo sát, $35$ trên $50$ thành viên câu lạc bộ thể thao ngủ ít nhất $8$ giờ. Số đó chiếm bao nhiêu phần trăm số thành viên câu lạc bộ?
::key 70
$\dfrac{35}{50}=0{,}7=70\%$.

::sa VD
Chiều cao của một cây hướng dương trong vườn trường theo đường xu hướng $h=7n+10$ ($h$ tính bằng cm, $n$ là số tuần sau khi gieo). Đường xu hướng dự đoán cây cao bao nhiêu xentimét sau $10$ tuần?
::key 80
$h=7\cdot10+10=80$ cm: cây hướng dương đã cao hơn cả nhiều chiếc bàn học.
:::
