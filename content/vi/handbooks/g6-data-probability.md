---
title: "Thống kê và xác suất thực nghiệm (lớp 6)"
slug: thong-ke-va-xac-suat-thuc-nghiem-lop-6
grade: 6
chapter: g6-data-probability
description: "Toán lớp 6 • Thống kê và xác suất thực nghiệm (lớp 6). Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Mai hỏi năm bạn ngồi gần mình, ba bạn thích cam. Từ đó, Mai có thể kết luận cam là loại quả được yêu thích nhất trong lớp có $40$ học sinh không?

Câu hỏi về Mai cho thấy một điều rất thật: kết luận chỉ đáng tin khi dữ liệu được thu thập đủ và đúng cách. Cẩm nang này đi từ cách ghi chép, đọc bảng và biểu đồ đến xác suất thực nghiệm, để bạn biết nên tin một con số đến đâu.

## Kiến thức cần nhớ

:::definition Hai loại dữ liệu
- **Dữ liệu là số** (còn gọi là **số liệu**): chiều cao, cân nặng, điểm số, nhiệt độ, số anh chị em…
- **Dữ liệu không phải là số**: tên, quê quán, màu sắc yêu thích, môn thể thao yêu thích…
:::

:::definition Kết quả có thể
Khi thực hiện một trò chơi hay một thí nghiệm, mỗi kết quả có thể xảy ra gọi là một **kết quả có thể**. Ta thường viết tập hợp các kết quả có thể, chẳng hạn khi gieo xúc xắc: $\{1;2;3;4;5;6\}$.
:::

:::definition Ba loại sự kiện
- Sự kiện **chắc chắn xảy ra**: luôn xảy ra, dù kết quả là gì. Ví dụ: "số chấm nhỏ hơn $7$".
- Sự kiện **không thể xảy ra**: không bao giờ xảy ra. Ví dụ: "số chấm bằng $7$".
- Sự kiện **có thể xảy ra**: xảy ra với một số kết quả, không xảy ra với các kết quả khác. Ví dụ: "số chấm là số chẵn".
:::

:::definition Xác suất thực nghiệm
Thực hiện một trò chơi, thí nghiệm $n$ lần. Nếu sự kiện $A$ xảy ra $k$ lần thì **xác suất thực nghiệm** của sự kiện $A$ là tỉ số
$$\dfrac{k}{n}=\dfrac{\text{số lần sự kiện } A \text{ xảy ra}}{\text{tổng số lần thực hiện}}.$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Dữ liệu và thu thập dữ liệu. Bảng thống kê và biểu đồ tranh

Bạn dùng dạng này khi cần sắp xếp một danh sách rời rạc thành bảng hay biểu đồ tranh cho dễ đọc.

:::example
Cỡ giày của $15$ bạn trong một nhóm được ghi lại như sau:

$35$; $36$; $35$; $37$; $36$; $36$; $38$; $35$; $36$; $37$; $36$; $35$; $36$; $37$; $36$.

Hãy lập bảng thống kê. Cỡ giày nào có nhiều bạn đi nhất?

**Kiến thức:** kiểm đếm từng giá trị, kiểm tra tổng.

**Các bước gợi ý**
1. Đếm số lần xuất hiện của mỗi cỡ $35$; $36$; $37$; $38$.
2. Kiểm tra tổng bằng $15$, rồi lập bảng.

**Lời giải**

Kiểm đếm từng cỡ giày:

Cỡ $35$ xuất hiện ở các vị trí thứ $1$; $3$; $8$; $12$: $4$ lần.

Cỡ $36$ xuất hiện ở các vị trí thứ $2$; $5$; $6$; $9$; $11$; $13$; $15$: $7$ lần.

Cỡ $37$ xuất hiện ở các vị trí thứ $4$; $10$; $14$: $3$ lần.

Cỡ $38$ xuất hiện ở vị trí thứ $7$: $1$ lần.

Kiểm tra: $4+7+3+1=15$, đúng.

| Cỡ giày | $35$ | $36$ | $37$ | $38$ |
|---|---|---|---|---|
| Số bạn | $4$ | $7$ | $3$ | $1$ |

Vậy cỡ giày $36$ có nhiều bạn đi nhất ($7$ bạn).
:::

### Dạng 2. Biểu đồ cột. Biểu đồ cột kép

Biểu đồ cột kép giúp so sánh hai nhóm ngay trên một hình, miễn là bạn đọc kĩ chú thích và thang chia.

:::example
| Môn thể thao | Bóng đá | Cầu lông | Bơi | Bóng rổ |
|---|---|---|---|---|
| Lớp 6A | 15 | 10 | 5 | 10 |
| Lớp 6B | 12 | 14 | 8 | 6 |

Dựa vào bảng số học sinh yêu thích từng môn, tính tổng số bạn của cả hai lớp yêu thích mỗi môn. Môn nào được yêu thích nhất khi tính chung hai lớp?

**Kiến thức:** cộng hai số trong cùng cột của mỗi môn.

**Các bước gợi ý**
1. Với mỗi môn, cộng số liệu của 6A và 6B.
2. So sánh các tổng.

**Lời giải**

Tổng số bạn của hai lớp yêu thích mỗi môn là:

Bóng đá: $15+12=27$ bạn.

Cầu lông: $10+14=24$ bạn.

Bơi: $5+8=13$ bạn.

Bóng rổ: $10+6=16$ bạn.

Vì $27$ là số lớn nhất nên bóng đá được yêu thích nhất khi tính chung hai lớp.

Vậy bóng đá $27$, cầu lông $24$, bơi $13$, bóng rổ $16$; bóng đá được yêu thích nhất.
:::

### Dạng 3. Kết quả có thể và sự kiện trong trò chơi, thí nghiệm. Xác suất thực nghiệm

Xác suất thực nghiệm đến từ những lần thử thật, nên càng nhiều lần thử thì con số càng đáng tin hơn.

:::example
Bạn Hùng tung một đồng xu $50$ lần, thấy có $23$ lần xuất hiện mặt ngửa. Tính xác suất thực nghiệm của sự kiện "xuất hiện mặt ngửa" và sự kiện "xuất hiện mặt sấp" (viết dưới dạng số thập phân).

**Kiến thức:** xác suất thực nghiệm bằng số lần xảy ra chia cho tổng số lần.

**Các bước gợi ý**
1. Tính $\dfrac{23}{50}$.
2. Tính số lần sấp rồi tính tỉ số.

**Lời giải**

Xác suất thực nghiệm của sự kiện "xuất hiện mặt ngửa" là
$$\dfrac{23}{50}=\dfrac{46}{100}=0{,}46.$$

Số lần xuất hiện mặt sấp là $50-23=27$ (lần). Xác suất thực nghiệm của sự kiện "xuất hiện mặt sấp" là
$$\dfrac{27}{50}=\dfrac{54}{100}=0{,}54.$$

Vậy lần lượt là $0{,}46$ và $0{,}54$.
:::

### Dạng 4. Dữ liệu là số và dữ liệu không phải là số

Trước khi tính toán, bạn nên phân biệt dữ liệu nào là số và dữ liệu nào chỉ là tên gọi hay đặc điểm.

:::example
Khi làm hồ sơ học sinh, cô giáo ghi các thông tin sau của mỗi bạn: họ và tên; chiều cao (cm); môn học yêu thích; số anh chị em; cân nặng (kg). Thông tin nào là số liệu, thông tin nào không phải là số?

**Lời giải**

Chiều cao, số anh chị em và cân nặng được ghi bằng số, nên là số liệu.

Họ và tên, môn học yêu thích được ghi bằng chữ, không phải là số.

Vậy số liệu gồm: chiều cao, số anh chị em, cân nặng; dữ liệu không phải là số gồm: họ và tên, môn học yêu thích.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Quên chú thích của biểu đồ tranh.**

**Dễ nhầm.** Hàng bóng đá có $3$ hình tròn, nên có $3$ bạn thích bóng đá.

**Vì sao?** Mỗi hình tròn ứng với $5$ bạn.

**Sửa lại.** $3\cdot5=15$ bạn.
:::

:::warning
**Nhầm "có thể xảy ra" với "chắc chắn xảy ra".**

**Dễ nhầm.** "Tung đồng xu $10$ lần chắc chắn có $5$ lần ngửa."

**Vì sao?** Mỗi lần tung là may rủi; $10$ lần có thể ra $3$, $5$ hay $7$ lần ngửa.

**Sửa lại.** Chỉ có thể nói số lần ngửa thường vào khoảng một nửa.
:::

:::warning
**Kiểm đếm sót.**

**Dễ nhầm.** Lập bảng xong mà không cộng lại.

**Vì sao?** Rất dễ đếm sót hoặc đếm trùng.

**Sửa lại.** Luôn kiểm tra tổng các số trong bảng bằng tổng số dữ liệu ban đầu.
:::

:::warning
**Lấy số lần xảy ra làm xác suất.**

**Dễ nhầm.** Xác suất thực nghiệm của "mặt sấp" là $18$.

**Vì sao?** Xác suất thực nghiệm là tỉ số, phải chia cho tổng số lần.

**Sửa lại.** $\dfrac{18}{40}=0{,}45$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Khi đọc bảng, dùng ngón tay dò cả hàng lẫn cột. Với một tỉ lệ, hãy nói rõ bạn đang đếm bao nhiêu trường hợp trong tổng số bao nhiêu.

### Nhận biết

:::exercise Nhận biết
| Câu lạc bộ | Toán | Tiếng Anh | Bóng đá | Mĩ thuật | Âm nhạc |
|---|---|---|---|---|---|
| Số học sinh | 12 | 18 | 24 | 9 | 15 |

Dựa vào bảng trên:

a) Câu lạc bộ Tiếng Anh có bao nhiêu học sinh?

b) Những câu lạc bộ nào có nhiều hơn $12$ học sinh?

::hint
**Kiến thức:** đọc số học sinh trong từng cột.

**Các bước gợi ý**
1. Tìm cột Tiếng Anh.
2. So sánh từng số liệu với $12$.

::solution
a) Cột Tiếng Anh có số liệu $18$, nên câu lạc bộ Tiếng Anh có $18$ học sinh.

b) Các số liệu lớn hơn $12$ là: Tiếng Anh ($18$), Bóng đá ($24$), Âm nhạc ($15$). Câu lạc bộ Toán có đúng $12$ học sinh, không nhiều hơn $12$.

Vậy a) $18$ học sinh; b) Tiếng Anh, Bóng đá, Âm nhạc.
:::

:::exercise Nhận biết
Trong các dữ liệu sau, dữ liệu nào là số liệu, dữ liệu nào không phải là số: cân nặng của học sinh; quê quán; điểm kiểm tra; loại hoa quả yêu thích; nhiệt độ buổi trưa?

::hint
**Kiến thức:** số liệu là dữ liệu được ghi bằng số.

**Các bước gợi ý**
1. Với mỗi loại dữ liệu, nghĩ xem nó được ghi bằng số hay bằng chữ.
2. Xếp vào hai nhóm.

::solution
Cân nặng, điểm kiểm tra và nhiệt độ buổi trưa được ghi bằng số, nên là số liệu.

Quê quán và loại hoa quả yêu thích được ghi bằng chữ, nên không phải là số.

Vậy số liệu: cân nặng, điểm kiểm tra, nhiệt độ; không phải là số: quê quán, loại hoa quả yêu thích.

**Đáp số.** Số liệu: cân nặng, điểm kiểm tra, nhiệt độ. Không phải là số: quê quán, hoa quả yêu thích.
:::

### Thông hiểu

:::exercise Thông hiểu
Liệt kê các kết quả có thể trong mỗi trò chơi sau:

a) Gieo một con xúc xắc sáu mặt.

b) Lấy ngẫu nhiên một chiếc bút từ hộp có $2$ bút đỏ, $3$ bút xanh và $1$ bút đen, rồi xem màu của nó.

::hint
**Kiến thức:** kết quả có thể là mọi kết quả có thể xảy ra, mỗi kết quả kể một lần.

**Các bước gợi ý**
1. Xác định ta quan tâm đến điều gì (số chấm, màu…).
2. Liệt kê không lặp lại.

::solution
a) Mặt xuất hiện có thể có từ $1$ đến $6$ chấm, nên các kết quả có thể là $\{1;2;3;4;5;6\}$.

b) Ta quan tâm đến màu của chiếc bút. Bút lấy ra có thể là đỏ, xanh hoặc đen, nên các kết quả có thể là $\{\text{đỏ};\ \text{xanh};\ \text{đen}\}$.

Vậy a) $\{1;2;3;4;5;6\}$; b) $\{\text{đỏ};\ \text{xanh};\ \text{đen}\}$.
:::

:::exercise Thông hiểu
Gieo một con xúc xắc. Liệt kê các kết quả thuận lợi cho mỗi sự kiện sau:

a) "Số chấm chia hết cho $3$".

b) "Số chấm là số lẻ lớn hơn $1$".

::hint
**Kiến thức:** kết quả thuận lợi là kết quả làm cho sự kiện xảy ra.

**Các bước gợi ý**
1. Kiểm tra lần lượt các số từ $1$ đến $6$.
2. Giữ lại các số thoả mãn điều kiện.

::solution
a) Trong các số từ $1$ đến $6$, các số chia hết cho $3$ là $3$ và $6$. Vậy các kết quả thuận lợi là $3$; $6$.

b) Các số lẻ từ $1$ đến $6$ là $1$; $3$; $5$. Trong đó các số lớn hơn $1$ là $3$ và $5$. Vậy các kết quả thuận lợi là $3$; $5$.

**Đáp số.** a) $3$; $6$. b) $3$; $5$.
:::

:::exercise Thông hiểu
| Môn thể thao | Bóng đá | Cầu lông | Bơi | Bóng rổ |
|---|---|---|---|---|
| Lớp 6A | 15 | 10 | 5 | 10 |
| Lớp 6B | 12 | 14 | 8 | 6 |

Dựa vào bảng số học sinh yêu thích từng môn, ở môn nào số bạn yêu thích của hai lớp chênh lệch nhau nhiều nhất?

::hint
**Kiến thức:** chênh lệch bằng số lớn trừ số nhỏ.

**Các bước gợi ý**
1. Tính chênh lệch ở từng môn.
2. Tìm chênh lệch lớn nhất (có thể có nhiều môn).

::solution
Chênh lệch số bạn yêu thích giữa hai lớp ở mỗi môn là:

Bóng đá: $15-12=3$.

Cầu lông: $14-10=4$.

Bơi: $8-5=3$.

Bóng rổ: $10-6=4$.

Chênh lệch lớn nhất là $4$, ở hai môn cầu lông và bóng rổ.

Vậy hai môn cầu lông và bóng rổ có chênh lệch lớn nhất ($4$ bạn).
:::

### Vận dụng

:::exercise Vận dụng
Số giờ tự học trong tuần của năm bạn như sau: An $8$ giờ, Bình $6$ giờ, Chi $10$ giờ, Dũng $7$ giờ, Hà $9$ giờ. Hãy nêu cách vẽ biểu đồ cột biểu diễn dữ liệu này (khoảng chia trên trục đứng, chiều cao mỗi cột).

::hint
**Kiến thức:** các bước vẽ biểu đồ cột.

**Các bước gợi ý**
1. Số liệu lớn nhất là $10$: chọn khoảng chia phù hợp.
2. Chiều cao mỗi cột bằng số giờ.

::solution
Vẽ trục ngang, ghi tên năm bạn cách đều nhau: An, Bình, Chi, Dũng, Hà.

Vẽ trục đứng vuông góc với trục ngang, chia từ $0$ đến $10$, mỗi vạch ứng với $1$ giờ (hoặc mỗi vạch ứng với $2$ giờ cho gọn); ghi đơn vị "Số giờ".

Vẽ năm cột cùng độ rộng, chiều cao lần lượt ứng với $8$; $6$; $10$; $7$; $9$ giờ; ghi số liệu trên đầu mỗi cột.

Ghi tên biểu đồ: "Số giờ tự học trong tuần của năm bạn".

Vậy biểu đồ có năm cột cao lần lượt $8$; $6$; $10$; $7$; $9$ giờ trên trục đứng chia từ $0$ đến $10$.
:::

:::exercise Vận dụng
Để biết các bạn trong lớp ($40$ học sinh) thích loại hoa quả nào nhất, bạn Mai hỏi $5$ bạn ngồi gần mình. Có $3$ bạn trả lời thích cam, nên Mai kết luận: "Cả lớp thích cam nhất." Cách làm và kết luận của Mai có hợp lí không? Bạn sẽ làm thế nào?

::hint
**Kiến thức:** dữ liệu phải đủ nhiều và đại diện cho cả nhóm cần tìm hiểu.

**Các bước gợi ý**
1. So sánh số bạn được hỏi với sĩ số lớp.
2. Đề xuất cách thu thập tốt hơn.

::solution

Trước khi đếm số phiếu cho từng loại quả, hãy xem những bạn ngồi ở các vị trí khác trong lớp có cơ hội trả lời hay chưa.

Mai chỉ hỏi $5$ trong $40$ bạn, và đó lại là những bạn ngồi gần Mai, có thể có sở thích giống nhau. Số bạn được hỏi quá ít và không đại diện cho cả lớp, nên kết luận "cả lớp thích cam nhất" là chưa hợp lí.

Cách làm tốt hơn: phát phiếu hỏi cho cả $40$ bạn (mỗi bạn chọn một loại hoa quả), kiểm đếm, lập bảng thống kê, rồi mới kết luận loại nào được yêu thích nhất.

Vậy kết luận của Mai chưa hợp lí; nên hỏi cả lớp rồi lập bảng thống kê.

**Đáp số.** Chưa hợp lí vì hỏi quá ít bạn; nên hỏi cả lớp.
:::

:::exercise Vận dụng
Trong một biểu đồ tranh, mỗi ● ứng với $6$ bạn, và nửa biểu tượng ◐ ứng với $3$ bạn. Hàng "Bóng đá" có ●●●●◐, hàng "Cầu lông" có ●●.

a) Mỗi môn có bao nhiêu bạn yêu thích?

b) Muốn biểu diễn $15$ bạn yêu thích môn bơi thì cần vẽ những biểu tượng nào?

::hint
**Kiến thức:** ● $=6$ bạn, ◐ $=3$ bạn.

**Các bước gợi ý**
1. Đếm biểu tượng nguyên và nửa biểu tượng ở mỗi hàng.
2. Viết $15=6\cdot2+3$.

::solution
a) Hàng "Bóng đá" có $4$ biểu tượng ● và $1$ nửa biểu tượng ◐, nên số bạn yêu thích bóng đá là
$$4\cdot6+3=27\ (\text{bạn}).$$

Hàng "Cầu lông" có $2$ biểu tượng ●, nên số bạn yêu thích cầu lông là $2\cdot6=12$ (bạn).

b) Ta có $15=2\cdot6+3$. Do đó cần vẽ $2$ biểu tượng ● và $1$ nửa biểu tượng ◐: ●●◐.

Vậy a) bóng đá $27$ bạn, cầu lông $12$ bạn; b) vẽ ●●◐.
:::

### Vận dụng cao

:::exercise Vận dụng cao
| Câu lạc bộ | Toán | Tiếng Anh | Bóng đá | Mĩ thuật | Âm nhạc |
|---|---|---|---|---|---|
| Số học sinh | 12 | 18 | 24 | 9 | 15 |

Dựa vào bảng trên, trung bình mỗi câu lạc bộ có bao nhiêu học sinh? (Làm tròn đến hàng đơn vị.) Câu lạc bộ nào có số học sinh gần với số trung bình đó nhất?

::hint
**Kiến thức:** số trung bình bằng tổng chia cho số câu lạc bộ.

**Các bước gợi ý**
1. Tính $78:5$ rồi làm tròn.
2. So sánh khoảng cách từ mỗi số liệu đến số trung bình.

::solution
Tổng số lượt học sinh là $78$, có $5$ câu lạc bộ. Trung bình mỗi câu lạc bộ có
$$78:5=15{,}6\approx16\ (\text{học sinh}).$$

Khoảng cách từ mỗi số liệu đến $15{,}6$ là: Toán $3{,}6$; Tiếng Anh $2{,}4$; Bóng đá $8{,}4$; Mĩ thuật $6{,}6$; Âm nhạc $0{,}6$.

Khoảng cách nhỏ nhất là $0{,}6$, ứng với câu lạc bộ Âm nhạc ($15$ học sinh).

Vậy trung bình mỗi câu lạc bộ có khoảng $16$ học sinh; câu lạc bộ Âm nhạc gần số trung bình nhất.
:::

:::exercise Vận dụng cao
Bạn An tung đồng xu 40 lần, được 18 mặt ngửa. Bình tung 60 lần, được 36 mặt ngửa. Nếu gộp kết quả của cả hai bạn, cần ít nhất bao nhiêu lần tung thêm để tỉ lệ mặt ngửa có thể đạt đúng 60%?
::hint
Muốn tăng tỉ lệ nhanh nhất, xét trường hợp mọi lần tung thêm đều ngửa.
::solution
Gọi $n$ là số lần tung thêm. Ngay cả khi cả $n$ lần đều ngửa, muốn đạt mục tiêu vẫn cần $54+n\ge0{,}6(100+n)$.

Ban đầu có 54/100 mặt ngửa. Thiếu 6 so với 60%. Mỗi lần ngửa thêm bù $1-0,6=0,4$. Cần $6:0,4=15$ lần. Kiểm tra: $69/115=60\%$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Dữ liệu và thu thập dữ liệu. Bảng thống kê và biểu đồ tranh](lesson:data-collection)
- [Biểu đồ cột. Biểu đồ cột kép](lesson:g6-bar-charts)
- [Kết quả có thể và sự kiện trong trò chơi, thí nghiệm. Xác suất thực nghiệm](lesson:outcomes-and-events)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:g6-data-probability) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
