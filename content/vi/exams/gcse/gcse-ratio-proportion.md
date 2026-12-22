---
title: "Tỉ số, tỉ lệ và tốc độ thay đổi"
description: "GCSE Toán cấp Higher: chia và ghép tỉ số, tỉ lệ thuận và tỉ lệ nghịch, phần trăm ngược, lãi kép, đại lượng ghép và đọc đồ thị chuyển động."
minutes: 45
---

:::goals
- Chia một lượng theo tỉ số cho trước, ghép hai tỉ số thành một, và giải bài toán khi chỉ biết hiệu giữa các phần.
- Lập và dùng công thức tỉ lệ thuận, tỉ lệ nghịch, kể cả dạng $y\propto x^2$ và $y\propto\dfrac1x$.
- Giải các bài toán phần trăm thay đổi, phần trăm ngược, lãi kép và khấu hao bằng hệ số nhân.
- Dùng tốc độ, khối lượng riêng, áp suất, và hiểu hệ số góc của đồ thị quãng đường – thời gian, vận tốc – thời gian là tốc độ thay đổi.
:::

Vào một buổi chiều mùa đông, chiếc áo khoác trong tủ kính của một cửa hàng mang tấm nhãn đỏ nhỏ: "giảm 15%, còn 68 bảng Anh". Người bạn đứng cạnh nhẩm rất nhanh rằng giá cũ chắc là $68$ cộng thêm $15\%$, tức là $78{,}20$ bảng Anh. Nghe thì rất hợp lí, vậy mà lại sai. Con số $15\%$ được tính trên giá cũ chứ không phải trên giá mới, nên đáp án đúng là $80$ bảng Anh. Những câu hỏi mà đáp án đúng nấp ngay sau một cái nhầm rất tự nhiên như thế chính là kiểu câu mà phần này của đề GCSE rất hay hỏi.

Mảng Tỉ số, tỉ lệ và tốc độ thay đổi chiếm $20\%$ số điểm ở cấp Higher và $25\%$ ở cấp Foundation (tỉ trọng của Ofqual, đối chiếu ngày 21/12/2026 với [quy định của Ofqual cho GCSE Toán](https://assets.publishing.service.gov.uk/media/5a80549de5274a2e8ab4f874/GCSE_Subject_Level_Conditions_for_Mathematics_Feb_17.pdf)). Nếu bạn học theo chương trình Việt Nam, phần lớn nội dung sẽ rất quen, vì bạn đã gặp [tỉ số và tỉ số phần trăm](lesson:ratio-percentage-problems) từ tiểu học và [đại lượng tỉ lệ thuận, tỉ lệ nghịch](lesson:direct-proportion) ở lớp 7. Điều GCSE thêm vào, lặng lẽ nhưng chắc chắn, là cách nghĩ bằng hệ số nhân, các công thức tỉ lệ với bình phương và nghịch đảo, cùng ý tưởng rằng hệ số góc của một đồ thị chính là tốc độ thay đổi. Ý tưởng ấy nối chủ đề này với [hệ số góc của đường thẳng](lesson:gradient-of-a-line) và, xa hơn một chút, với [đạo hàm](lesson:derivative-definition) ở lớp 11.

## Tỉ số: chia phần và ghép tỉ số

Một tỉ số như $2:3:7$ so sánh độ lớn của các phần, chứ chưa cho biết bản thân mỗi phần là bao nhiêu. Cách chắc chắn nhất để xử lí mọi câu tỉ số là suy nghĩ theo **phần**: trước hết tìm xem một phần đáng giá bao nhiêu, rồi mọi thứ khác sẽ theo đó mà ra. Khi biết tổng, ta chia tổng cho tổng số phần. Còn khi chỉ biết hiệu giữa hai phần được chia, ta chia hiệu đó cho hiệu số phần tương ứng.

:::example Biết hiệu, không biết tổng
Anh, Bình và Chi chia một số tiền theo tỉ số $2:3:7$. Chi nhận được nhiều hơn Bình $150$ bảng Anh. Tính tổng số tiền mà ba bạn chia nhau. [3 điểm]

**Lời giải.** Chi có $7$ phần, Bình có $3$ phần, nên Chi hơn Bình $7-3=4$ phần. Bốn phần này ứng với $150$ bảng Anh, nên một phần là
$$150:4=37{,}50\ \text{(bảng Anh)}.$$

Tổng số phần là $2+3+7=12$, nên tổng số tiền là
$$12\cdot37{,}50=450\ \text{(bảng Anh)}.$$

**Kiểm tra.** Ba phần tiền là $75$; $112{,}50$ và $262{,}50$ bảng Anh; quả thật $262{,}50-112{,}50=150$.

Vậy ba bạn chia nhau $450$ bảng Anh.
:::

Có khi hai tỉ số cùng chứa một đại lượng chung, và đề bài yêu cầu ghép chúng lại. Đại lượng chung ấy phải được viết với cùng một số phần trong cả hai tỉ số, nên ta nhân từng tỉ số lên cho đến khi chúng khớp nhau, thường là ở bội chung nhỏ nhất.

:::example Ghép hai tỉ số
Trong một túi thẻ, tỉ số giữa số thẻ đỏ và số thẻ xanh dương là $3:4$, còn tỉ số giữa số thẻ xanh dương và số thẻ xanh lá là $6:5$.
a) Tìm tỉ số đỏ : xanh dương : xanh lá ở dạng tối giản. [2 điểm]
b) Trong túi có $40$ thẻ xanh lá. Hỏi có bao nhiêu thẻ đỏ? [2 điểm]

**Lời giải.** a) Màu xanh dương có mặt trong cả hai tỉ số, lần lượt là $4$ và $6$ phần. Bội chung nhỏ nhất của $4$ và $6$ là $12$, nên ta nhân tỉ số thứ nhất với $3$ và tỉ số thứ hai với $2$:
$$\text{đỏ}:\text{xanh dương}=9:12,\qquad \text{xanh dương}:\text{xanh lá}=12:10.$$

Do đó đỏ : xanh dương : xanh lá $=9:12:10$. Ba số $9$, $12$, $10$ không có ước chung lớn hơn $1$, nên đây là dạng tối giản.

b) Thẻ xanh lá chiếm $10$ phần và có $40$ thẻ, nên một phần là $4$ thẻ. Thẻ đỏ chiếm $9$ phần, nên có $9\cdot4=36$ thẻ đỏ.

Vậy a) $9:12:10$; b) có $36$ thẻ đỏ.
:::

## Tỉ lệ thuận và tỉ lệ nghịch

Khi hai đại lượng **tỉ lệ thuận**, chúng cùng tăng theo một tỉ lệ cố định: một đại lượng gấp đôi thì đại lượng kia cũng gấp đôi. Khi hai đại lượng **tỉ lệ nghịch**, một đại lượng tăng thì đại lượng kia giảm sao cho tích của chúng không đổi. Ở cấp Higher, GCSE mở rộng cả hai ý ấy sang bình phương, lập phương và căn bậc hai, nhưng cách làm thì không bao giờ thay đổi, và chính điều đó khiến dạng bài này trở nên dễ chịu trong phòng thi.

:::theorem Bốn dạng thường gặp
$$y\propto x:\ y=kx,\qquad y\propto x^2:\ y=kx^2,\qquad y\propto\frac1x:\ y=\frac kx,\qquad y\propto\frac1{x^2}:\ y=\frac k{x^2}.$$
Cách làm: viết công thức với hệ số tỉ lệ $k$ chưa biết, dùng một cặp giá trị đề cho để tìm $k$, rồi dùng công thức để trả lời câu hỏi.
:::

Vì sao hệ số $k$ lại quan trọng đến vậy? Vì $k$ gói trọn toàn bộ thông tin của đề bài. Một khi đã biết $k$, mọi giá trị khác chỉ cần một lần thay số là tìm được, và bạn không còn phải băn khoăn nên nhân hay nên chia.

:::example Quãng đường phanh và bình phương vận tốc
Giả sử quãng đường phanh $d$ (mét) của một ô tô tỉ lệ thuận với bình phương vận tốc $v$ (km/h). Khi $v=40$ thì $d=16$.
a) Tìm công thức biểu diễn $d$ theo $v$. [3 điểm]
b) Tính quãng đường phanh khi xe chạy $60$ km/h. [1 điểm]
c) Tính vận tốc của xe khi quãng đường phanh là $64$ m. [2 điểm]

**Lời giải.** a) Vì $d\propto v^2$ nên $d=kv^2$. Thay $v=40$ và $d=16$, ta được
$$16=k\cdot40^2=1600k,\quad\text{suy ra}\quad k=0{,}01.$$

Do đó $d=0{,}01v^2$.

b) Khi $v=60$, ta có $d=0{,}01\cdot60^2=0{,}01\cdot3600=36$ (m).

c) Khi $d=64$, ta có $0{,}01v^2=64$, nên $v^2=6400$ và $v=80$ (vì vận tốc dương).

Vậy a) $d=0{,}01v^2$; b) $36$ m; c) $80$ km/h.
:::

Nhận xét. Từ $40$ km/h lên $80$ km/h, vận tốc chỉ gấp đôi nhưng quãng đường phanh lại gấp bốn, từ $16$ m lên $64$ m. Đó là thông điệp lặng lẽ đằng sau mọi lời nhắc giảm tốc độ trên đường, và toán học của $v^2$ giải thích nó chỉ trong một dòng.

:::example Tỉ lệ nghịch với bình phương
$F$ tỉ lệ nghịch với bình phương của $d$. Khi $d=3$ thì $F=20$.
a) Tính $F$ khi $d=6$. [3 điểm]
b) Tìm giá trị dương của $d$ khi $F=45$. [2 điểm]

**Lời giải.** Vì $F\propto\dfrac1{d^2}$ nên $F=\dfrac{k}{d^2}$. Thay $d=3$ và $F=20$, ta được $20=\dfrac k9$, suy ra $k=180$ và
$$F=\frac{180}{d^2}.$$

a) Khi $d=6$, ta có $F=\dfrac{180}{36}=5$.

b) Khi $F=45$, ta có $45=\dfrac{180}{d^2}$, nên $d^2=4$ và $d=2$.

Vậy a) $F=5$; b) $d=2$.
:::

**Nhìn lại.** Khi $d$ tăng gấp đôi, từ $3$ lên $6$, thì $F$ bị chia cho $2^2=4$, từ $20$ còn $5$. Nhìn xem một thay đổi tác động thế nào lên kết quả là một phép kiểm tra nhanh mà bạn có thể dùng cho mọi đáp án về tỉ lệ.

## Phần trăm, hệ số nhân và tăng trưởng

Một **hệ số nhân** biến mọi câu hỏi phần trăm thành một phép nhân duy nhất. Tăng $r\%$ nghĩa là nhân với $1+\dfrac r{100}$, còn giảm $r\%$ nghĩa là nhân với $1-\dfrac r{100}$. Như vậy giảm giá $15\%$ là nhân với $0{,}85$, còn tăng $3{,}2\%$ là nhân với $1{,}032$.

Từ một ý tưởng ấy, ta có ba dạng câu hỏi:
- **phần trăm thay đổi** $=\dfrac{\text{lượng thay đổi}}{\text{giá trị ban đầu}}\cdot100$, luôn so với giá trị ban đầu;
- **phần trăm ngược**: khi biết giá trị *sau* khi thay đổi, ta chia cho hệ số nhân để quay về giá trị ban đầu;
- **thay đổi lặp lại**: lãi kép và khấu hao nhân với cùng một hệ số nhân mỗi năm một lần, nên sau $n$ năm giá trị là $P\cdot(\text{hệ số nhân})^n$.

:::example Trở lại chiếc áo trong tủ kính
Trong đợt giảm giá, một chiếc áo khoác được giảm $15\%$ và hiện có giá $68$ bảng Anh. Tính giá chiếc áo trước đợt giảm giá. [3 điểm]

**Lời giải.** Giảm $15\%$ thì còn lại $85\%$ giá ban đầu, nên hệ số nhân là $0{,}85$. Gọi $x$ (bảng Anh) là giá ban đầu, ta có
$$0{,}85x=68,\quad\text{suy ra}\quad x=\frac{68}{0{,}85}=80.$$

**Kiểm tra.** $15\%$ của $80$ là $12$, và $80-12=68$.

Vậy giá chiếc áo trước đợt giảm giá là $80$ bảng Anh. Đáp án hấp dẫn $68\cdot1{,}15=78{,}20$ là sai, vì $15\%$ thuộc về giá cũ chứ không phải giá mới.
:::

:::example Lãi kép và khấu hao
a) Mai gửi $2500$ bảng Anh vào một tài khoản có lãi kép $3{,}2\%$ mỗi năm. Tính số tiền trong tài khoản sau $4$ năm, làm tròn đến xu (penny). [3 điểm]
b) Một ô tô được mua với giá $18\,000$ bảng Anh. Mỗi năm giá trị của xe giảm $15\%$. Sau bao nhiêu năm tròn thì giá trị xe lần đầu tiên nhỏ hơn $9000$ bảng Anh? [3 điểm]

**Lời giải.** a) Hệ số nhân khi tăng $3{,}2\%$ là $1{,}032$, nhân một lần cho mỗi năm trong $4$ năm:
$$2500\cdot1{,}032^4=2835{,}690\ldots$$

Vậy số tiền trong tài khoản là $2835{,}69$ bảng Anh.

b) Hệ số nhân khi giảm $15\%$ là $0{,}85$. Ta tính giá trị xe theo từng năm:
$$\begin{aligned}18000\cdot0{,}85^4&=9396{,}11\ldots\\18000\cdot0{,}85^5&=7986{,}69\ldots\end{aligned}$$

Sau $4$ năm xe vẫn còn giá trị hơn $9000$ bảng Anh, nhưng sau $5$ năm thì giá trị đã thấp hơn.

Vậy a) $2835{,}69$ bảng Anh; b) sau $5$ năm.
:::

Nhận xét. Giảm $15\%$ mỗi năm không làm giá trị xe giảm một nửa chỉ sau hơn $3$ năm, dù phép nhẩm $3\cdot15=45$ có thể khiến ta nghĩ vậy. Mỗi năm, $15\%$ được lấy trên một số tiền nhỏ hơn năm trước, nên khấu hao, cũng như lãi kép, phải tính bằng luỹ thừa chứ không thể tính bằng phép cộng lặp lại.

## Đại lượng ghép và tốc độ thay đổi

Một **đại lượng ghép** kết hợp hai đại lượng thành một. Ba đại lượng ghép mà GCSE dùng nhiều nhất là
$$\text{tốc độ}=\frac{\text{quãng đường}}{\text{thời gian}},\qquad \text{khối lượng riêng}=\frac{\text{khối lượng}}{\text{thể tích}},\qquad \text{áp suất}=\frac{\text{lực}}{\text{diện tích}}.$$
Đơn vị đi theo công thức: quãng đường tính bằng km và thời gian tính bằng giờ cho tốc độ tính bằng km/h; lực tính bằng niutơn và diện tích tính bằng m$^2$ cho áp suất tính bằng N/m$^2$. Muốn đổi km/h sang m/s, ta nhân với $1000$ rồi chia cho $3600$; chẳng hạn $72$ km/h $=20$ m/s.

:::example Khối lượng riêng của một hợp kim
Người ta nấu chảy và trộn $120$ cm$^3$ đồng với $80$ cm$^3$ kẽm để được một hợp kim. Đồng có khối lượng riêng $8{,}9$ g/cm$^3$, kẽm có khối lượng riêng $7{,}1$ g/cm$^3$. Tính khối lượng riêng của hợp kim, giả sử thể tích không thay đổi khi trộn. [4 điểm]

**Lời giải.** Vì khối lượng $=$ khối lượng riêng $\cdot$ thể tích nên khối lượng của hai kim loại là
$$120\cdot8{,}9=1068\ \text{(g)},\qquad 80\cdot7{,}1=568\ \text{(g)}.$$

Tổng khối lượng là $1068+568=1636$ g và tổng thể tích là $120+80=200$ cm$^3$. Do đó
$$\text{khối lượng riêng}=\frac{1636}{200}=8{,}18\ \text{(g/cm}^3).$$

Vậy khối lượng riêng của hợp kim là $8{,}18$ g/cm$^3$.
:::

Nhận xét. Đáp số không phải là trung bình cộng $\dfrac{8{,}9+7{,}1}2=8$, vì trong hợp kim có nhiều đồng hơn kẽm. Mỗi khi gộp các đại lượng ghép, hãy cộng các tổng trước và chỉ chia ở bước cuối cùng.

Trên **đồ thị quãng đường – thời gian**, hệ số góc là tốc độ. Trên **đồ thị vận tốc – thời gian**, hệ số góc là gia tốc, còn diện tích phần nằm dưới đồ thị là quãng đường đi được. Trong cả hai trường hợp, hệ số góc trả lời câu hỏi "đại lượng này đang thay đổi nhanh đến mức nào?", và đó chính là điều GCSE gọi là **tốc độ thay đổi**. Khi đồ thị là một đường cong, tốc độ thay đổi tại một thời điểm là hệ số góc của tiếp tuyến tại điểm đó, ý tưởng mà ta sẽ phát triển trong bài [Mức Higher: hàm số, phép lặp và chứng minh đại số](lesson:gcse-higher-algebra).

:::graph Đồ thị vận tốc – thời gian của một đoàn tàu giữa hai ga
alt: Đồ thị vận tốc – thời gian đi lên theo đường thẳng từ (0; 0) đến (10; 20), nằm ngang ở mức 20 đến t = 40, rồi đi xuống theo đường thẳng đến (50; 0)
x: -2..54
y: -3..26
shape: free
segment: (0, 0) (10, 20)
segment: (10, 20) (40, 20)
segment: (40, 20) (50, 0)
point: (10, 20) "(10; 20)" above
point: (40, 20) "(40; 20)" above
point: (50, 0) "50" below
label: (25, 23) "v (m/s)"
label: (48, 4) "t (s)"
:::

:::example Đọc đồ thị vận tốc – thời gian
Đồ thị trên mô tả một chuyến tàu ngắn giữa hai ga.
a) Tính gia tốc của tàu trong $10$ giây đầu. [2 điểm]
b) Tính tổng quãng đường tàu đi được. [3 điểm]

**Lời giải.** a) Gia tốc là hệ số góc của đoạn thẳng đầu tiên:
$$\frac{20-0}{10-0}=2\ \text{(m/s}^2).$$

b) Quãng đường bằng diện tích phần nằm dưới đồ thị. Ta chia phần đó thành một tam giác, một hình chữ nhật và một tam giác:
$$\frac12\cdot10\cdot20+30\cdot20+\frac12\cdot10\cdot20=100+600+100=800\ \text{(m)}.$$

Vậy a) $2$ m/s$^2$; b) $800$ m.
:::

**Nhìn lại.** Có cách nào tính diện tích một lần không? Hình này là một hình thang có hai đáy $50$ và $30$, chiều cao $20$, nên diện tích là $\dfrac12(50+30)\cdot20=800$ m, cùng đáp số nhưng bằng một con đường ngắn hơn.

:::warning Những cái bẫy thường gặp
- **Phần trăm ngược.** Sau khi giảm $15\%$ còn $68$ bảng Anh, giá cũ là $68:0{,}85$, không bao giờ là $68\cdot1{,}15$.
- **Phần trăm thay đổi so với nhầm gốc.** Giảm từ $80$ xuống $68$ bảng Anh là giảm $15\%$, vì lượng thay đổi được so với giá ban đầu $80$, không phải với $68$.
- **Phần tiền và số phần.** "Chi nhận nhiều hơn $150$ bảng Anh" ứng với hiệu $4$ phần, không phải với phần của Chi.
- **Tìm $k$ với sai số mũ.** Nếu $d\propto v^2$ thì phải thay $v^2=1600$, không phải $v=40$.
- **Lãi đơn thay cho lãi kép.** $2500$ bảng Anh với lãi kép $3{,}2\%$ trong $4$ năm là $2500\cdot1{,}032^4$, không phải $2500+4\cdot80$.
- **Lẫn đơn vị.** Tốc độ tính bằng km/h đi cùng thời gian tính bằng giây, hay diện tích tính bằng cm$^2$ trong câu hỏi áp suất yêu cầu N/m$^2$, sẽ cho đáp số sai lệch đến hàng nghìn lần hoặc hơn.

Gần như ai cũng từng vấp ít nhất một lần ở những chỗ này, nên đừng lo nếu bạn nhận ra mình trong danh sách trên.
:::

:::tip Những thói quen giữ điểm
- Viết hệ số nhân ra trước khi tính; nhờ vậy các bài phần trăm ngược và phần trăm lặp lại gần như tự động đúng.
- Sau khi chia theo tỉ số, hãy cộng các phần lại và so với tổng hoặc hiệu mà đề đã cho.
- Ở câu tỉ lệ, thử xem chuyện gì xảy ra khi gấp đôi: với $y\propto x^2$ thì $y$ phải gấp bốn, còn với $y\propto\dfrac1x$ thì $y$ phải giảm một nửa.
- Đọc thành tiếng đơn vị cùng với công thức ("ki-lô-gam trên mét khối"), và rất nhiều lỗi đơn vị sẽ dừng lại trước khi kịp xuất hiện trên giấy.
:::

:::terms
- tỉ số, chia theo tỉ số | ratio, share in a ratio
- tỉ lệ thuận | directly proportional
- tỉ lệ nghịch | inversely proportional
- hệ số tỉ lệ | constant of proportionality
- hệ số nhân (số nhân phần trăm) | multiplier
- phần trăm thay đổi | percentage change
- bài toán phần trăm ngược (tìm giá trị ban đầu) | reverse percentage
- lãi kép, khấu hao (giảm giá trị) | compound interest, depreciation
- đại lượng ghép | compound measure
- tốc độ, khối lượng riêng, áp suất | speed, density, pressure
- đồ thị quãng đường – thời gian, đồ thị vận tốc – thời gian | distance–time graph, velocity–time graph
- tốc độ thay đổi | rate of change
:::

Tỉ số và tỉ lệ có mặt trong rất nhiều câu thực tế của đề GCSE. Với bài tăng giảm phần trăm liên tiếp, bạn dùng hệ số nhân để tránh cộng trừ phần trăm sai cách.

## Bài tập tương tự

:::exercise
Ba người bạn chia một số tiền theo tỉ số $3:4:8$. Người thứ ba nhận được nhiều hơn người thứ hai $60$ bảng Anh. Tính tổng số tiền mà ba người chia nhau.

::hint
**Kiến thức:** hiệu giữa hai phần tiền ứng với hiệu số phần.

**Gợi ý các bước:**
1. Tìm hiệu số phần giữa người thứ ba và người thứ hai ($8-4=4$).
2. Tìm giá trị một phần, rồi nhân với tổng số phần.

::solution
Người thứ ba có $8$ phần, người thứ hai có $4$ phần, nên hiệu là $8-4=4$ phần.

Bốn phần này ứng với $60$ bảng Anh, nên một phần là $60:4=15$ (bảng Anh).

Tổng số phần là $3+4+8=15$, nên tổng số tiền là $15\cdot15=225$ (bảng Anh).

Kiểm tra: ba phần tiền là $45$, $60$ và $120$ bảng Anh, và $120-60=60$.

Vậy ba người chia nhau $225$ bảng Anh.

**Đáp số.** $225$ bảng Anh.
:::

:::exercise
Cho $x:y=2:5$ và $y:z=3:4$.
a) Tìm tỉ số $x:y:z$ ở dạng tối giản.
b) Biết $z-x=42$, tìm $x$, $y$ và $z$.

::hint
**Kiến thức:** làm cho đại lượng chung $y$ có cùng số phần trong cả hai tỉ số.

**Gợi ý các bước:**
1. Bội chung nhỏ nhất của $5$ và $3$ là $15$.
2. Ở câu b), $z-x$ ứng với hiệu $20-6=14$ phần.

::solution
a) Đại lượng $y$ ứng với $5$ phần ở tỉ số thứ nhất và $3$ phần ở tỉ số thứ hai. Bội chung nhỏ nhất của $5$ và $3$ là $15$, nên ta nhân tỉ số thứ nhất với $3$ và tỉ số thứ hai với $5$:
$$x:y=6:15,\qquad y:z=15:20.$$

Do đó $x:y:z=6:15:20$, và ba số này không có ước chung lớn hơn $1$.

b) Hiệu $z-x$ ứng với $20-6=14$ phần và bằng $42$, nên một phần bằng $3$.

Suy ra $x=6\cdot3=18$, $y=15\cdot3=45$ và $z=20\cdot3=60$.

**Đáp số.** a) $6:15:20$; b) $x=18$, $y=45$, $z=60$.
:::

:::exercise
$F$ tỉ lệ nghịch với bình phương của $d$. Khi $d=5$ thì $F=12$.
a) Tìm công thức biểu diễn $F$ theo $d$.
b) Tính $F$ khi $d=10$.
c) Tìm giá trị dương của $d$ khi $F=75$.

::hint
**Kiến thức:** $F=\dfrac{k}{d^2}$.

**Gợi ý các bước:**
1. Thay $d=5$, $F=12$ để tìm $k$.
2. Dùng công thức cho câu b) và c).

::solution
a) Vì $F\propto\dfrac1{d^2}$ nên $F=\dfrac{k}{d^2}$. Thay $d=5$ và $F=12$, ta được $12=\dfrac{k}{25}$, suy ra $k=300$. Do đó
$$F=\frac{300}{d^2}.$$

b) Khi $d=10$, ta có $F=\dfrac{300}{100}=3$.

c) Khi $F=75$, ta có $75=\dfrac{300}{d^2}$, nên $d^2=4$ và $d=2$.

**Đáp số.** a) $F=\dfrac{300}{d^2}$; b) $3$; c) $2$.
:::

:::exercise
a) Sau khi được tăng lương $12\%$, Nam nhận $1904$ bảng Anh mỗi tháng. Tính lương mỗi tháng của Nam trước khi tăng.
b) Một khoản tiền $4000$ bảng Anh được gửi với lãi kép $2{,}5\%$ mỗi năm. Tính số tiền sau $3$ năm, làm tròn đến xu.

::hint
**Kiến thức:** phần trăm ngược: chia cho hệ số nhân; lãi kép: nhân với hệ số nhân luỹ thừa $n$.

**Gợi ý các bước:**
1. a) Hệ số nhân khi tăng $12\%$ là $1{,}12$.
2. b) Tính $4000\cdot1{,}025^3$.

::solution
a) Tăng $12\%$ có hệ số nhân $1{,}12$. Gọi $x$ (bảng Anh) là lương trước khi tăng, ta có $1{,}12x=1904$, nên
$$x=\frac{1904}{1{,}12}=1700.$$

Vậy trước khi tăng lương, Nam nhận $1700$ bảng Anh mỗi tháng.

b) Hệ số nhân khi tăng $2{,}5\%$ là $1{,}025$, nhân trong $3$ năm:
$$4000\cdot1{,}025^3=4307{,}5625.$$

Vậy sau $3$ năm số tiền là $4307{,}56$ bảng Anh.

**Đáp số.** a) $1700$ bảng Anh; b) $4307{,}56$ bảng Anh.
:::

:::exercise
Một người đi xe đạp xuất phát từ trạng thái đứng yên, tăng tốc đều lên $15$ m/s trong $6$ giây. Sau đó người ấy đi với vận tốc $15$ m/s trong $20$ giây, rồi giảm tốc đều và dừng lại sau $4$ giây nữa.
a) Tính gia tốc trong $6$ giây đầu.
b) Tính tổng quãng đường đi được.
c) Tính tốc độ trung bình trên cả hành trình.

::hint
**Kiến thức:** trên đồ thị vận tốc – thời gian, hệ số góc là gia tốc, diện tích là quãng đường.

**Gợi ý các bước:**
1. Phác đồ thị: một tam giác, một hình chữ nhật và một tam giác.
2. Tốc độ trung bình $=$ tổng quãng đường $:$ tổng thời gian ($30$ s).

::solution
a) Gia tốc là hệ số góc của đoạn đầu tiên của đồ thị: $\dfrac{15}{6}=2{,}5$ (m/s$^2$).

b) Quãng đường bằng diện tích phần nằm dưới đồ thị:
$$\frac12\cdot6\cdot15+20\cdot15+\frac12\cdot4\cdot15=45+300+30=375\ \text{(m)}.$$

c) Tổng thời gian là $6+20+4=30$ s, nên tốc độ trung bình là $\dfrac{375}{30}=12{,}5$ (m/s).

Vậy a) $2{,}5$ m/s$^2$; b) $375$ m; c) $12{,}5$ m/s.

**Đáp số.** a) $2{,}5$ m/s$^2$; b) $375$ m; c) $12{,}5$ m/s.
:::

## Bài tập vận dụng

:::exercise
Một người thợ xây trộn bê tông từ xi măng, cát và sỏi theo tỉ số khối lượng $1:2:4$. Người thợ có $50$ kg xi măng, $120$ kg cát và $180$ kg sỏi. Tính khối lượng lớn nhất của hỗn hợp bê tông mà người thợ có thể trộn được.

::hint
**Kiến thức:** mỗi loại vật liệu cho phép một phần có khối lượng tối đa nào đó; giá trị nhỏ nhất trong số đó quyết định.

**Gợi ý các bước:**
1. Tính số ki-lô-gam cho một phần mà mỗi vật liệu cho phép: $50:1$, $120:2$, $180:4$.
2. Giá trị nhỏ nhất là khối lượng một phần; hỗn hợp có $7$ phần.

::solution
Một phần của hỗn hợp chính là khối lượng xi măng được dùng. Mỗi loại vật liệu giới hạn khối lượng của một phần:
$$\text{xi măng: } 50:1=50,\qquad \text{cát: } 120:2=60,\qquad \text{sỏi: } 180:4=45.$$

Sỏi hết trước tiên, nên một phần nhiều nhất là $45$ kg. Khi đó hỗn hợp dùng $45$ kg xi măng, $90$ kg cát và $180$ kg sỏi.

Tổng khối lượng là $7\cdot45=315$ (kg).

Vậy người thợ trộn được nhiều nhất $315$ kg hỗn hợp bê tông.

**Đáp số.** $315$ kg.
:::

:::exercise
Lan muốn gửi tiết kiệm $5000$ bảng Anh trong $5$ năm. Ngân hàng A trả lãi đơn $4\%$ mỗi năm. Ngân hàng B trả lãi kép $3{,}6\%$ mỗi năm. Sau $5$ năm, ngân hàng nào cho nhiều tiền hơn, và nhiều hơn bao nhiêu? Làm tròn đến xu.

::hint
**Kiến thức:** lãi đơn cộng thêm một lượng như nhau mỗi năm; lãi kép nhân với $1{,}036$ mỗi năm.

**Gợi ý các bước:**
1. Ngân hàng A: $5000+5\cdot(4\%\text{ của }5000)$.
2. Ngân hàng B: $5000\cdot1{,}036^5$, rồi so sánh.

::solution
Ngân hàng A trả mỗi năm $4\%$ của $5000$ bảng Anh, tức $200$ bảng Anh. Sau $5$ năm, Lan có
$$5000+5\cdot200=6000\ \text{(bảng Anh)}.$$

Ngân hàng B nhân số tiền với $1{,}036$ mỗi năm, nên sau $5$ năm Lan có
$$5000\cdot1{,}036^5=5967{,}175\ldots\approx5967{,}18\ \text{(bảng Anh)}.$$

Hiệu số là $6000-5967{,}18=32{,}82$ (bảng Anh).

Vậy ngân hàng A cho nhiều tiền hơn, nhiều hơn $32{,}82$ bảng Anh. Nếu gửi lâu hơn nữa, lãi kép rồi sẽ vượt lãi đơn, nhưng trong $5$ năm này thì chưa.

**Đáp số.** Ngân hàng A, nhiều hơn $32{,}82$ bảng Anh.
:::

:::exercise
Một xe khách đi $210$ km với tốc độ trung bình $70$ km/h, sau đó đi tiếp $90$ km với tốc độ trung bình $45$ km/h.
a) Chứng tỏ rằng tốc độ trung bình trên cả quãng đường là $60$ km/h.
b) Giải thích vì sao đáp số không phải là $\dfrac{70+45}{2}=57{,}5$ km/h.

::hint
**Kiến thức:** tốc độ trung bình $=$ tổng quãng đường $:$ tổng thời gian.

**Gợi ý các bước:**
1. Tính thời gian của từng chặng: $210:70$ và $90:45$.
2. Chia tổng quãng đường cho tổng thời gian.

::solution
a) Chặng thứ nhất mất $210:70=3$ giờ, chặng thứ hai mất $90:45=2$ giờ.

Tổng quãng đường là $210+90=300$ km và tổng thời gian là $3+2=5$ giờ, nên tốc độ trung bình là
$$\frac{300}{5}=60\ \text{(km/h)}.$$

b) Xe đi $3$ giờ với tốc độ $70$ km/h nhưng chỉ $2$ giờ với tốc độ $45$ km/h. Tốc độ lớn kéo dài lâu hơn nên có "trọng lượng" lớn hơn, trong khi trung bình cộng của hai tốc độ lại coi chúng ngang nhau.

Vậy tốc độ trung bình là $60$ km/h.

**Đáp số.** a) $60$ km/h; b) xe đi lâu hơn ở tốc độ lớn hơn.
:::

:::exercise
Một chiếc hộp có trọng lượng $840$ N đặt trên sàn. Mặt tiếp xúc với sàn là hình chữ nhật kích thước $0{,}6$ m và $0{,}4$ m.
a) Tính áp suất của hộp lên sàn.
b) Người ta lật hộp để nó nằm trên mặt có kích thước $0{,}4$ m và $0{,}35$ m. Tính phần trăm tăng của áp suất, làm tròn đến $1$ chữ số thập phân.

::hint
**Kiến thức:** áp suất $=\dfrac{\text{lực}}{\text{diện tích}}$; phần trăm thay đổi $=\dfrac{\text{lượng thay đổi}}{\text{giá trị ban đầu}}\cdot100$.

**Gợi ý các bước:**
1. Tính hai diện tích (m$^2$) và hai áp suất.
2. So lượng tăng với áp suất ban đầu.

::solution
a) Diện tích tiếp xúc là $0{,}6\cdot0{,}4=0{,}24$ m$^2$, nên áp suất là
$$\frac{840}{0{,}24}=3500\ \text{(N/m}^2).$$

b) Diện tích mới là $0{,}4\cdot0{,}35=0{,}14$ m$^2$, nên áp suất mới là $\dfrac{840}{0{,}14}=6000$ N/m$^2$.

Áp suất tăng $6000-3500=2500$ N/m$^2$, nên phần trăm tăng là
$$\frac{2500}{3500}\cdot100=71{,}428\ldots\approx71{,}4\%.$$

Vậy lúc đầu áp suất là $3500$ N/m$^2$, và sau khi lật hộp, áp suất tăng khoảng $71{,}4\%$.

**Đáp số.** a) $3500$ N/m$^2$; b) $71{,}4\%$.
:::

:::exercise Thử thách
$y$ tỉ lệ nghịch với bình phương của $x$. Giá trị của $x$ tăng thêm $20\%$. Tính phần trăm giảm của $y$, làm tròn đến $1$ chữ số thập phân.

::hint
**Kiến thức:** $y=\dfrac{k}{x^2}$; tăng $20\%$ nghĩa là $x$ được nhân với $1{,}2$.

**Gợi ý các bước:**
1. Thay $x$ bằng $1{,}2x$ trong công thức.
2. So giá trị mới của $y$ với giá trị cũ.

::solution
Ta có $y=\dfrac{k}{x^2}$. Khi thay $x$ bằng $1{,}2x$, giá trị mới của $y$ là
$$\frac{k}{(1{,}2x)^2}=\frac{k}{1{,}44x^2}=\frac{1}{1{,}44}\cdot\frac{k}{x^2}.$$

Như vậy $y$ được nhân với $\dfrac{1}{1{,}44}=0{,}6944\ldots$

Lượng giảm là $1-0{,}6944\ldots=0{,}3055\ldots$, tức khoảng $30{,}6\%$.

Vậy $y$ giảm khoảng $30{,}6\%$. Ta không cần biết hệ số $k$: đáp số chỉ phụ thuộc vào dạng tỉ lệ.

**Đáp số.** Khoảng $30{,}6\%$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Chia $84$ bảng Anh theo tỉ số $3:4$. Phần nhỏ hơn là
A. $12$ bảng Anh
B. $28$ bảng Anh
C. $36$ bảng Anh
D. $48$ bảng Anh
::key C
Một phần là $84:7=12$, nên phần nhỏ hơn là $3\cdot12=36$. Phương án A mới chỉ là một phần; D là phần lớn hơn.

::mc TH
$y$ tỉ lệ nghịch với $x$. Khi $x=4$ thì $y=6$. Khi $x=8$ thì $y$ bằng
A. $3$
B. $12$
C. $1{,}5$
D. $24$
::key A
$k=4\cdot6=24$ và $y=\dfrac{24}{8}=3$. Phương án B coi là tỉ lệ thuận; C dùng $\dfrac{1}{x^2}$.

::mc TH
Sau khi tăng $25\%$, giá một trò chơi là $75$ bảng Anh. Giá trước khi tăng là
A. $93{,}75$ bảng Anh
B. $56{,}25$ bảng Anh
C. $50$ bảng Anh
D. $60$ bảng Anh
::key D
$75:1{,}25=60$. Phương án B là $75\cdot0{,}75$, tức lấy $25\%$ của giá mới thay vì giá cũ.

::mc VD
Một ô tô trị giá $20\,000$ bảng Anh, mỗi năm mất $10\%$ giá trị. Giá trị của xe sau $3$ năm là
A. $14\,000$ bảng Anh
B. $14\,580$ bảng Anh
C. $26\,620$ bảng Anh
D. $16\,200$ bảng Anh
::key B
$20000\cdot0{,}9^3=14580$. Phương án A trừ $2000$ bảng Anh mỗi năm; C dùng $1{,}1$ thay cho $0{,}9$; D là giá trị sau $2$ năm.

::tf TH TH NB VD
Một ô tô tăng tốc đều từ trạng thái đứng yên lên $24$ m/s trong $12$ giây. Xét tính đúng sai của các mệnh đề sau:
a) Gia tốc của xe là $0{,}5$ m/s$^2$.
b) Trong $12$ giây đó, xe đi được $144$ m.
c) $24$ m/s bằng $86{,}4$ km/h.
d) Vận tốc của xe sau $5$ giây là $12$ m/s.
::key S Đ Đ S
a) Sai: $\dfrac{24}{12}=2$ m/s$^2$; $0{,}5$ là do lật ngược phân số. b) Đúng: diện tích là $\dfrac12\cdot12\cdot24=144$. c) Đúng: $24\cdot3{,}6=86{,}4$. d) Sai: $2\cdot5=10$ m/s.

::sa TH
$y$ tỉ lệ thuận với $x^2$. Khi $x=3$ thì $y=18$. Tính $y$ khi $x=5$.
::key 50
$k=\dfrac{18}{9}=2$, nên $y=2\cdot25=50$.

::sa VD
Một mức giá được tăng $20\%$, sau đó giá mới lại giảm $20\%$. Giá cuối cùng thấp hơn giá ban đầu bao nhiêu phần trăm?
::key 4
Hệ số nhân chung là $1{,}2\cdot0{,}8=0{,}96$, nên giá cuối thấp hơn giá ban đầu $4\%$.
:::
