---
title: "Xác suất: sơ đồ cây và biểu đồ Venn"
description: "GCSE Maths mức Higher: thang xác suất, tần suất, bảng không gian mẫu, sơ đồ cây có và không hoàn lại, biểu đồ Ven và xác suất có điều kiện."
minutes: 40
---

:::goals
- Dùng thang xác suất, tính chất tổng xác suất của mọi kết quả bằng $1$, tần suất và số lần kì vọng.
- Liệt kê kết quả bằng bảng không gian mẫu và dùng bảng để tính xác suất.
- Vẽ và dùng sơ đồ cây cho các phép thử có hoàn lại và không hoàn lại.
- Đọc và hoàn thành biểu đồ Ven, dùng kí hiệu $A\cup B$, $A\cap B$ và $A'$.
- Tính xác suất có điều kiện từ bảng hai chiều và biểu đồ Ven.
:::

Một túi có $5$ viên kẹo đỏ và $3$ viên kẹo xanh. Bạn lấy một viên, vui miệng ăn luôn, rồi lấy tiếp viên thứ hai. Xác suất cả hai viên đều đỏ có bằng khi bạn ngoan ngoãn bỏ viên đầu trở lại túi không? Phần lớn mọi người đoán rằng chênh lệch chắc chẳng đáng kể. Thực ra đáp số đổi từ $\dfrac{25}{64}\approx0{,}39$ thành $\dfrac{20}{56}\approx0{,}36$, và đề GCSE được xây dựng đúng trên những chi tiết nhỏ mà tinh tế như thế.

Trong đề Higher, một câu hỏi xác suất thường mở đầu nhẹ nhàng bằng một bảng hay một vòng quay, rồi khép lại bằng sơ đồ cây, biểu đồ Ven hoặc một câu "biết rằng". Tin vui là, ẩn bên dưới tất cả, chỉ có vài ý giản dị: đếm cẩn thận, nhân dọc theo một nhánh, cộng các nhánh với nhau, và luôn tự hỏi "cả nhóm là ai" trước khi chia.

## Thang xác suất, tần suất và số lần kì vọng

Mọi xác suất đều nằm giữa $0$ (không thể) và $1$ (chắc chắn). Nếu các kết quả của một phép thử không thể xảy ra đồng thời và bao hết mọi khả năng, thì tổng xác suất của chúng bằng $1$. Đặc biệt
$$P(\text{không }A)=1-P(A).$$

Khi không thể tính xác suất nhờ tính đối xứng (con xúc xắc lệch, chiếc đinh ghim rơi ngửa mũi), ta ước lượng bằng thực nghiệm. **Tần suất** (tần số tương đối) là
$$\text{tần suất}=\frac{\text{số lần biến cố xảy ra}}{\text{số lần thử}}.$$
Bạn thử càng nhiều lần, ước lượng ấy càng đáng tin. **Số lần kì vọng** để biến cố xảy ra trong $n$ lần thử là $n\times P(A)$. Hãy hiểu nó như một mức trung bình về lâu dài, chứ không phải một lời hứa chắc chắn.

:::example Tìm xác suất còn thiếu
Một vòng quay có thể dừng ở màu đỏ, xanh dương, xanh lá hoặc vàng. Bảng cho một số xác suất.

| Màu | đỏ | xanh dương | xanh lá | vàng |
|---|---|---|---|---|
| Xác suất | $0{,}3$ | $0{,}25$ | $x$ | $2x$ |

Tìm $x$ và xác suất vòng quay **không** dừng ở màu vàng.

**Lời giải.** Bốn kết quả bao hết mọi khả năng, nên tổng xác suất bằng $1$:
$$0{,}3+0{,}25+x+2x=1.$$

Suy ra $3x=0{,}45$, nên $x=0{,}15$ và $P(\text{vàng})=2x=0{,}3$.

Do đó $P(\text{không vàng})=1-0{,}3=0{,}7$.

Vậy $x=0{,}15$ và xác suất không dừng ở màu vàng là $0{,}7$.
:::

:::example Tần suất
Mai quay một vòng quay khác $200$ lần và thấy dừng ở màu đỏ $46$ lần.

a) Ước lượng xác suất vòng quay dừng ở màu đỏ.

b) Mai sẽ quay thêm $500$ lần. Bạn ấy nên kì vọng bao nhiêu lần màu đỏ?

**Lời giải.** a) Tần suất của màu đỏ là
$$\frac{46}{200}=0{,}23.$$

b) Lấy $0{,}23$ làm xác suất, số lần kì vọng ra màu đỏ trong $500$ lần quay là
$$500\times0{,}23=115.$$

Vậy ước lượng là $0{,}23$, và Mai nên kì vọng khoảng $115$ lần màu đỏ. Con số thực tế thường gần $115$, chứ không đúng bằng $115$.
:::

## Bảng không gian mẫu và sơ đồ cây

**Bảng không gian mẫu** liệt kê mọi kết quả của hai phép thử đơn giản trong một lưới ô. Cách liệt kê gọn gàng này rất hợp khi các kết quả đồng khả năng, chẳng hạn hai con xúc xắc cân đối: có $6\times6=36$ kết quả.

:::example Hai con xúc xắc
Gieo hai con xúc xắc cân đối sáu mặt rồi cộng số chấm. Tính xác suất tổng bằng $8$.

**Lời giải.** Không gian mẫu có $6\times6=36$ kết quả đồng khả năng. Các cặp cho tổng bằng $8$ là
$$(2; 6),\ (3; 5),\ (4; 4),\ (5; 3),\ (6; 2).$$

Có $5$ cặp, nên
$$P(\text{tổng bằng }8)=\frac{5}{36}.$$

Vậy xác suất tổng bằng $8$ là $\dfrac{5}{36}$. Lưu ý $(3; 5)$ và $(5; 3)$ là hai kết quả khác nhau, vì hai con xúc xắc là khác nhau.
:::

**Sơ đồ cây** kể lại câu chuyện phép thử này nối tiếp phép thử kia. Chỉ hai quy tắc đơn giản đã làm nên mọi việc:
- **nhân** dọc theo các nhánh để được xác suất của một đường đi ("cái này **và** sau đó cái kia");
- **cộng** kết quả của các đường đi khác nhau cùng cho biến cố cần tìm ("đường này **hoặc** đường kia").

Khi không hoàn lại, các nhánh thứ hai lặng lẽ thay đổi: trong túi còn ít đi một vật, và ít đi một vật cùng màu với vật vừa lấy.

:::diagram Lấy hai viên kẹo không hoàn lại
alt: Sơ đồ cây. Từ điểm bắt đầu, một nhánh xác suất năm phần tám đến Đỏ, một nhánh ba phần tám đến Xanh. Từ Đỏ, hai nhánh xác suất bốn phần bảy và ba phần bảy đến Đỏ và Xanh. Từ Xanh, hai nhánh năm phần bảy và hai phần bảy đến Đỏ và Xanh.
point S 0,0 left "Bắt đầu"
point R1 3,1.6 above "Đỏ"
point B1 3,-1.6 below "Xanh"
point RR 6.5,2.4 right "Đỏ"
point RB 6.5,0.8 right "Xanh"
point BR 6.5,-0.8 right "Đỏ"
point BB 6.5,-2.4 right "Xanh"
segment S R1
segment S B1
segment R1 RR
segment R1 RB
segment B1 BR
segment B1 BB
label 1.2,1.2 "5/8"
label 1.2,-1.2 "3/8"
label 4.7,2.4 "4/7"
label 4.7,0.9 "3/7"
label 4.7,-0.9 "5/7"
label 4.7,-2.4 "2/7"
:::

:::example Cùng màu, có và không hoàn lại
Một túi có $5$ viên kẹo đỏ và $3$ viên kẹo xanh. Lấy ngẫu nhiên hai viên.

a) Tính xác suất hai viên cùng màu nếu viên đầu **không** được bỏ lại.

b) Tính xác suất đó nếu viên đầu **được** bỏ lại túi.

**Lời giải.** a) Không hoàn lại: sau một viên đỏ còn $4$ viên đỏ trong $7$ viên; sau một viên xanh còn $2$ viên xanh trong $7$ viên (xem sơ đồ cây). Nhân dọc mỗi nhánh rồi cộng hai đường đi:
$$P(\text{cùng màu})=\frac58\times\frac47+\frac38\times\frac27=\frac{20}{56}+\frac{6}{56}=\frac{26}{56}=\frac{13}{28}.$$

b) Có hoàn lại: túi kẹo ở lần lấy thứ hai vẫn như cũ:
$$P(\text{cùng màu})=\frac58\times\frac58+\frac38\times\frac38=\frac{25}{64}+\frac{9}{64}=\frac{34}{64}=\frac{17}{32}.$$

Vậy xác suất là $\dfrac{13}{28}\approx0{,}46$ khi không hoàn lại và $\dfrac{17}{32}\approx0{,}53$ khi có hoàn lại. Lấy bớt một viên làm cho viên thứ hai cùng màu khó xảy ra hơn.
:::

## Biểu đồ Ven và kí hiệu tập hợp

Biểu đồ Ven xếp các thành viên của một nhóm vào những tập hợp giao nhau, tất cả nằm gọn trong một hình chữ nhật là **tập vũ trụ** $\xi$.

| Kí hiệu | Nghĩa | Nói cách khác |
|---|---|---|
| $A\cap B$ | thuộc $A$ và thuộc $B$ | phần chung |
| $A\cup B$ | thuộc $A$ hoặc thuộc $B$ hoặc cả hai | mọi thứ bên trong các vòng tròn |
| $A'$ | không thuộc $A$ | mọi thứ bên ngoài vòng tròn $A$ |

Khi điền biểu đồ Ven, bạn hãy luôn đi **từ giữa ra ngoài**: ghi phần chung trước, rồi mới lấy mỗi tập trừ đi phần chung ấy.

:::diagram Ngoại ngữ của 40 học sinh
alt: Một hình chữ nhật chứa hai vòng tròn giao nhau ghi F và S. Phần chỉ thuộc F ghi 16, phần chung ghi 7, phần chỉ thuộc S ghi 11, và số 6 nằm ngoài cả hai vòng tròn.
point P 0,0 ""
point Q 1.6,0 ""
point U1 -1.8,-1.6 ""
point U2 3.4,-1.6 ""
point U3 3.4,1.6 ""
point U4 -1.8,1.6 ""
polygon U1 U2 U3 U4
circle P 1.2
circle Q 1.2
label -0.9,1.0 "F"
label 2.5,1.0 "S"
label -0.4,0 "16"
label 0.8,0 "7"
label 2.0,0 "11"
label 2.9,-1.3 "6"
:::

:::example Đọc biểu đồ Ven
Trong một lớp $40$ học sinh, có $23$ bạn học tiếng Pháp ($F$), $18$ bạn học tiếng Tây Ban Nha ($S$) và $7$ bạn học cả hai.

a) Có bao nhiêu bạn không học thứ tiếng nào trong hai thứ tiếng này?

b) Tính $P(F\cup S)$ và $P(F\cap S')$.

c) Chọn ngẫu nhiên một bạn học tiếng Tây Ban Nha. Tính xác suất bạn đó cũng học tiếng Pháp.

**Lời giải.** a) Ta điền từ giữa ra: $7$ ở phần chung, $23-7=16$ chỉ học tiếng Pháp, $18-7=11$ chỉ học tiếng Tây Ban Nha. Số học sinh bên trong các vòng tròn là $16+7+11=34$, nên
$$40-34=6\text{ bạn không học thứ tiếng nào}.$$

b) $F\cup S$ là mọi thứ bên trong các vòng tròn, nên $P(F\cup S)=\dfrac{34}{40}=\dfrac{17}{20}$.

$F\cap S'$ nghĩa là học tiếng Pháp và không học tiếng Tây Ban Nha, tức là chỉ học tiếng Pháp, nên $P(F\cap S')=\dfrac{16}{40}=\dfrac25$.

c) Giờ ta chỉ xét $18$ bạn học tiếng Tây Ban Nha; $7$ bạn trong số đó học tiếng Pháp, nên
$$P(F\mid S)=\frac{7}{18}.$$

Vậy có $6$ bạn không học thứ tiếng nào, $P(F\cup S)=\dfrac{17}{20}$, $P(F\cap S')=\dfrac25$ và $P(F\mid S)=\dfrac{7}{18}$.
:::

## Xác suất có điều kiện và bảng hai chiều

Câu c) của ví dụ trên chính là một **xác suất có điều kiện**: một khi đã "biết rằng" bạn đó học tiếng Tây Ban Nha, cả nhóm mà ta quan tâm thu hẹp lại chỉ còn những bạn học tiếng Tây Ban Nha. Một cách tổng quát,
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}=\frac{n(A\cap B)}{n(B)}.$$
Hai biến cố **độc lập** khi biến cố này không làm thay đổi xác suất của biến cố kia; khi đó $P(A\mid B)=P(A)$ và $P(A\cap B)=P(A)\times P(B)$.

:::example Ôn bài và kì thi thử
Một giáo viên ghi lại $80$ học sinh có ôn ít nhất $10$ giờ hay không, và có đỗ kì thi thử hay không.

| | Đỗ | Trượt | Tổng |
|---|---|---|---|
| Ôn từ $10$ giờ trở lên | $36$ | $9$ | $45$ |
| Ôn dưới $10$ giờ | $14$ | $21$ | $35$ |
| Tổng | $50$ | $30$ | $80$ |

a) Chọn ngẫu nhiên một học sinh đã ôn từ $10$ giờ trở lên. Tính xác suất học sinh đó đỗ.

b) Chọn ngẫu nhiên một học sinh đã đỗ. Tính xác suất học sinh đó đã ôn từ $10$ giờ trở lên.

**Lời giải.** a) Nhóm cần xét là $45$ học sinh ôn từ $10$ giờ trở lên; $36$ bạn trong số đó đỗ:
$$P(\text{đỗ}\mid\text{ôn}\ge10)=\frac{36}{45}=\frac45.$$

b) Bây giờ nhóm cần xét là $50$ học sinh đã đỗ; $36$ bạn trong số đó ôn từ $10$ giờ trở lên:
$$P(\text{ôn}\ge10\mid\text{đỗ})=\frac{36}{50}=\frac{18}{25}.$$

Vậy hai đáp số là $\dfrac45=0{,}8$ và $\dfrac{18}{25}=0{,}72$. Tử số vẫn là $36$ bạn ấy; chỉ có nhóm ở mẫu số thay đổi, và chính vì thế mà hai kết quả khác nhau.
:::

:::warning Những bẫy hay gặp
- **Không hoàn lại:** khi lấy tiếp cùng màu, giảm **cả** tử và mẫu của phân số thứ hai.
- **"Ít nhất một":** dùng $1-P(\text{không có})$ thay vì cộng nhiều nhánh.
- **Biểu đồ Ven:** điền phần chung trước; ghi $23$ vào phần chỉ học tiếng Pháp là đếm $7$ bạn hai lần.
- **Xác suất có điều kiện:** mẫu số là nhóm "biết rằng", không phải cả mẫu.
- **Số lần kì vọng:** $500\times0{,}23=115$ là con số kì vọng trung bình, đừng làm tròn sang một số "đẹp" hơn.
:::

:::tip Kiểm tra nhanh
Trên sơ đồ cây, các xác suất trên mỗi cặp nhánh xuất phát từ một điểm có tổng bằng $1$, và xác suất của mọi đường đi cuối cùng cũng có tổng bằng $1$. Hãy dành vài giây kiểm tra điều này trước khi trả lời. Ở bài không máy tính, chỉ để phân số chưa rút gọn khi đề cho phép; $\dfrac{26}{56}$ rút gọn thành $\dfrac{13}{28}$.
:::

:::terms
- tần suất (tần số tương đối) | relative frequency
- số lần kì vọng | expected number
- bảng không gian mẫu | sample space diagram
- sơ đồ cây | tree diagram
- có hoàn lại / không hoàn lại | with / without replacement
- biểu đồ Ven | Venn diagram
- tập vũ trụ | universal set
- giao / hợp / phần bù | intersection / union / complement
- xác suất có điều kiện | conditional probability
- biến cố độc lập | independent events
- bảng hai chiều | two-way table
:::

Sơ đồ cây và biểu đồ Venn giúp bạn sắp xếp mọi khả năng một cách rõ ràng. Bạn để ý đề là có hoàn lại hay không hoàn lại, vì điều đó thay đổi các xác suất ở nhánh sau.

## Bài tập tương tự

:::exercise
Một vòng quay bốn ô ghi A, B, C, D. $P(\text{A})=0{,}35$, $P(\text{B})=x$, $P(\text{C})=0{,}25$ và $P(\text{D})=3x$.

a) Tìm $x$.

b) Tính xác suất vòng quay dừng ở A hoặc D.

::hint
**Kiến thức:** tổng bốn xác suất bằng $1$; với hai kết quả không thể cùng xảy ra, $P(\text{A hoặc D})=P(\text{A})+P(\text{D})$.

**Gợi ý các bước:**
1. Lập và giải phương trình ẩn $x$.
2. Cộng $P(\text{A})$ và $P(\text{D})$.

::solution
a) Tổng các xác suất bằng $1$:
$$0{,}35+x+0{,}25+3x=1.$$

Suy ra $4x=0{,}4$, nên $x=0{,}1$.

b) $P(\text{D})=3x=0{,}3$, nên
$$P(\text{A hoặc D})=0{,}35+0{,}3=0{,}65.$$

Vậy $x=0{,}1$ và xác suất dừng ở A hoặc D là $0{,}65$.

**Đáp số.** a) $x=0{,}1$; b) $0{,}65$.
:::

:::exercise
Gieo một con xúc xắc $300$ lần, thấy mặt sáu xuất hiện $72$ lần.

a) Ước lượng xác suất ra mặt sáu của con xúc xắc này.

b) Kết quả có gợi ý rằng con xúc xắc bị lệch không? Nêu lí do.

c) Gieo thêm $50$ lần. Ước lượng số lần ra mặt sáu.

::hint
**Kiến thức:** tần suất $=\dfrac{\text{tần số}}{\text{số lần thử}}$; với xúc xắc cân đối $P(6)=\dfrac16\approx0{,}167$; số lần kì vọng $=n\times P$.

**Gợi ý các bước:**
1. Chia $72$ cho $300$.
2. So sánh với $\dfrac16$.
3. Nhân với $50$.

::solution
a) Tần suất ra mặt sáu là
$$\frac{72}{300}=0{,}24.$$

b) Với xúc xắc cân đối, ta kì vọng khoảng $\dfrac16\times300=50$ lần mặt sáu. Sau nhiều lần gieo mà được $72$ lần, nhiều hơn hẳn $50$, nên kết quả gợi ý con xúc xắc bị lệch về mặt sáu.

c) Số lần kì vọng ra mặt sáu trong $50$ lần gieo là
$$50\times0{,}24=12.$$

Vậy ước lượng là $0{,}24$, con xúc xắc có vẻ bị lệch, và kì vọng khoảng $12$ lần ra mặt sáu.

**Đáp số.** a) $0{,}24$; b) có, $72$ cao hơn nhiều so với $50$ lần kì vọng; c) $12$.
:::

:::exercise
Quay hai vòng quay bốn ô cân đối, mỗi vòng ghi các số $1$, $2$, $3$, $4$.

a) Tính xác suất tổng hai số bằng $5$.

b) Tính xác suất tích hai số là số chẵn.

::hint
**Kiến thức:** bảng không gian mẫu $4\times4$ có $16$ kết quả đồng khả năng; tích là số lẻ chỉ khi cả hai số đều lẻ.

**Gợi ý các bước:**
1. Liệt kê các cặp có tổng $5$.
2. Đếm các cặp có hai số đều lẻ rồi lấy $1$ trừ đi.

::solution
Không gian mẫu có $4\times4=16$ kết quả đồng khả năng.

a) Các cặp có tổng bằng $5$ là $(1; 4)$, $(2; 3)$, $(3; 2)$, $(4; 1)$, nên
$$P(\text{tổng bằng }5)=\frac{4}{16}=\frac14.$$

b) Tích là số lẻ chỉ khi cả hai số đều lẻ: $(1; 1)$, $(1; 3)$, $(3; 1)$, $(3; 3)$. Do đó
$$P(\text{tích chẵn})=1-\frac{4}{16}=\frac{12}{16}=\frac34.$$

Vậy hai xác suất là $\dfrac14$ và $\dfrac34$.

**Đáp số.** a) $\dfrac14$; b) $\dfrac34$.
:::

:::exercise
Một hộp có $4$ bút xanh lá và $6$ bút vàng. Lấy ngẫu nhiên lần lượt hai bút, không hoàn lại.

a) Tính xác suất có ít nhất một bút xanh lá.

b) Tính xác suất hai bút khác màu.

::hint
**Kiến thức:** $P(\text{ít nhất một xanh lá})=1-P(\text{không có xanh lá})$; "khác màu" là xanh lá rồi vàng, hoặc vàng rồi xanh lá.

**Gợi ý các bước:**
1. $P(\text{cả hai vàng})=\dfrac{6}{10}\times\dfrac59$.
2. Cộng hai đường đi cho trường hợp khác màu.

::solution
a) Không có bút xanh lá nghĩa là cả hai bút đều vàng:
$$P(\text{cả hai vàng})=\frac{6}{10}\times\frac59=\frac{30}{90}=\frac13.$$

Do đó $P(\text{ít nhất một xanh lá})=1-\dfrac13=\dfrac23$.

b) Hai đường đi là xanh lá rồi vàng, và vàng rồi xanh lá:
$$P(\text{khác màu})=\frac{4}{10}\times\frac69+\frac{6}{10}\times\frac49=\frac{24}{90}+\frac{24}{90}=\frac{48}{90}=\frac{8}{15}.$$

Vậy hai xác suất là $\dfrac23$ và $\dfrac{8}{15}$.

**Đáp số.** a) $\dfrac23$; b) $\dfrac{8}{15}$.
:::

:::exercise
Hỏi $50$ người, có $28$ người nuôi mèo ($C$), $19$ người nuôi chó ($D$) và $9$ người không nuôi con nào.

a) Có bao nhiêu người nuôi cả mèo và chó?

b) Tính $P(C\cap D')$.

c) Chọn ngẫu nhiên một người nuôi mèo. Tính xác suất người đó cũng nuôi chó.

::hint
**Kiến thức:** $n(C\cup D)=50-9$; $n(C\cap D)=n(C)+n(D)-n(C\cup D)$; $P(D\mid C)=\dfrac{n(C\cap D)}{n(C)}$.

**Gợi ý các bước:**
1. Tìm số người bên trong các vòng tròn.
2. Tìm phần chung rồi điền biểu đồ.
3. Ở câu c), chia cho số người nuôi mèo.

::solution
a) Số người bên trong các vòng tròn là $50-9=41$. Cộng hai tập thì phần chung bị đếm hai lần, nên
$$n(C\cap D)=28+19-41=6.$$

b) Số người chỉ nuôi mèo là $28-6=22$, nên
$$P(C\cap D')=\frac{22}{50}=\frac{11}{25}.$$

c) Nhóm cần xét là $28$ người nuôi mèo, trong đó $6$ người nuôi chó:
$$P(D\mid C)=\frac{6}{28}=\frac{3}{14}.$$

Vậy có $6$ người nuôi cả hai, $P(C\cap D')=\dfrac{11}{25}$ và $P(D\mid C)=\dfrac{3}{14}$.

**Đáp số.** a) $6$; b) $\dfrac{11}{25}$; c) $\dfrac{3}{14}$.
:::

## Bài tập vận dụng

:::exercise
Trên đường đến trường, Linh đi qua hai cột đèn giao thông. Xác suất cột thứ nhất đang đỏ là $0{,}4$. Nếu cột thứ nhất đỏ thì xác suất cột thứ hai đỏ là $0{,}7$; nếu cột thứ nhất không đỏ thì xác suất cột thứ hai đỏ là $0{,}2$.

a) Vẽ sơ đồ cây cho tình huống này.

b) Tính xác suất có đúng một cột đèn đỏ.

c) Tính xác suất có ít nhất một cột đèn đỏ.

::hint
**Kiến thức:** các nhánh thứ hai phụ thuộc nhánh thứ nhất (xác suất có điều kiện); nhân dọc, cộng ngang; $1-P(\text{không cột nào đỏ})$.

**Gợi ý các bước:**
1. Nhánh đầu $0{,}4$ và $0{,}6$; nhánh sau $0{,}7$, $0{,}3$ (sau đỏ) và $0{,}2$, $0{,}8$ (sau không đỏ).
2. Đúng một: đỏ rồi không đỏ, hoặc không đỏ rồi đỏ.
3. Ít nhất một: $1-0{,}6\times0{,}8$.

::solution
a) Cặp nhánh đầu là đỏ $0{,}4$ và không đỏ $0{,}6$. Sau nhánh đỏ, cặp nhánh thứ hai là đỏ $0{,}7$ và không đỏ $0{,}3$. Sau nhánh không đỏ, cặp nhánh thứ hai là đỏ $0{,}2$ và không đỏ $0{,}8$.

b) Có đúng một cột đỏ ở hai đường đi:
$$0{,}4\times0{,}3+0{,}6\times0{,}2=0{,}12+0{,}12=0{,}24.$$

c) Không cột nào đỏ với xác suất $0{,}6\times0{,}8=0{,}48$, nên
$$P(\text{ít nhất một cột đỏ})=1-0{,}48=0{,}52.$$

Vậy xác suất có đúng một cột đỏ là $0{,}24$ và có ít nhất một cột đỏ là $0{,}52$.

**Đáp số.** b) $0{,}24$; c) $0{,}52$.
:::

:::exercise
Một xét nghiệm sàng lọc được làm cho $200$ người, trong đó $20$ người mắc một bệnh. Xét nghiệm dương tính ở $18$ trong $20$ người mắc bệnh và ở $9$ trong $180$ người không mắc bệnh.

a) Lập bảng hai chiều cho các thông tin trên.

b) Một người có kết quả dương tính. Tính xác suất người đó mắc bệnh.

::hint
**Kiến thức:** bảng hai chiều có các hàng "mắc bệnh / không mắc bệnh" và các cột "dương tính / âm tính"; $P(\text{bệnh}\mid\text{dương tính})=\dfrac{n(\text{bệnh và dương tính})}{n(\text{dương tính})}$.

**Gợi ý các bước:**
1. Điền bảng và các ô tổng.
2. Chia cho tổng số người dương tính.

::solution
a) Bảng hai chiều là:

| | Dương tính | Âm tính | Tổng |
|---|---|---|---|
| Mắc bệnh | $18$ | $2$ | $20$ |
| Không mắc bệnh | $9$ | $171$ | $180$ |
| Tổng | $27$ | $173$ | $200$ |

b) Nhóm cần xét là $27$ người dương tính, trong đó $18$ người mắc bệnh:
$$P(\text{bệnh}\mid\text{dương tính})=\frac{18}{27}=\frac23.$$

Vậy kết quả dương tính nghĩa là khả năng mắc bệnh là $\dfrac23$. Khi bệnh hiếm gặp, ngay cả một xét nghiệm tốt cũng cho nhiều báo động nhầm, vì thế kết quả sàng lọc dương tính thường được kiểm tra lại.

**Đáp số.** b) $\dfrac23$.
:::

:::exercise
$\xi=\{1; 2; 3; \ldots; 15\}$, $A$ là tập các bội của $3$ và $B$ là tập các số lẻ trong $\xi$. Chọn ngẫu nhiên một số trong $\xi$.

a) Liệt kê các phần tử của $A\cap B$ và của $A'\cap B$.

b) Tính $P(A\cup B)$.

c) Tính $P(A\mid B)$.

::hint
**Kiến thức:** $A=\{3; 6; 9; 12; 15\}$, $B=\{1; 3; 5; \ldots; 15\}$; $A'$ nghĩa là "không phải bội của $3$".

**Gợi ý các bước:**
1. Viết ra $A$ và $B$.
2. Đếm $A\cup B$ cẩn thận (không đếm số nào hai lần).
3. Ở câu c), chỉ xét trong $B$.

::solution
Ta có $A=\{3; 6; 9; 12; 15\}$ và $B=\{1; 3; 5; 7; 9; 11; 13; 15\}$.

a) Các bội lẻ của $3$ là $A\cap B=\{3; 9; 15\}$. Các số lẻ không chia hết cho $3$ là $A'\cap B=\{1; 5; 7; 11; 13\}$.

b) $A\cup B=\{1; 3; 5; 6; 7; 9; 11; 12; 13; 15\}$ có $10$ phần tử, nên
$$P(A\cup B)=\frac{10}{15}=\frac23.$$

c) Biết số được chọn là số lẻ, nhóm cần xét là $8$ phần tử của $B$, trong đó $3$ phần tử thuộc $A$:
$$P(A\mid B)=\frac38.$$

Vậy $P(A\cup B)=\dfrac23$ và $P(A\mid B)=\dfrac38$.

**Đáp số.** a) $\{3; 9; 15\}$ và $\{1; 5; 7; 11; 13\}$; b) $\dfrac23$; c) $\dfrac38$.
:::

:::exercise
Ở hội chợ trường, mỗi lượt chơi một trò chơi mất $1$ bảng Anh. Người chơi gieo hai con xúc xắc cân đối và được thưởng $5$ bảng Anh nếu hai mặt có cùng số chấm. Trò chơi diễn ra $60$ lượt.

a) Gian hàng nên kì vọng bao nhiêu lượt có người thắng?

b) Gian hàng nên kì vọng lãi bao nhiêu?

::hint
**Kiến thức:** $P(\text{hai mặt giống nhau})=\dfrac{6}{36}$; số lần kì vọng $=n\times P$; lãi $=$ tiền thu $-$ tiền thưởng.

**Gợi ý các bước:**
1. Tính xác suất hai mặt giống nhau.
2. Nhân với $60$.
3. Lấy $60$ bảng Anh trừ tiền thưởng.

::solution
a) Có $6$ cặp giống nhau trong $36$ kết quả, nên $P(\text{giống nhau})=\dfrac{6}{36}=\dfrac16$. Số lượt thắng kì vọng là
$$60\times\frac16=10.$$

b) Gian hàng thu $60\times1=60$ bảng Anh và kì vọng trả $10\times5=50$ bảng Anh tiền thưởng, nên tiền lãi kì vọng là
$$60-50=10\text{ bảng Anh}.$$

Vậy gian hàng nên kì vọng khoảng $10$ lượt thắng và lãi khoảng $10$ bảng Anh.

**Đáp số.** a) $10$; b) $10$ bảng Anh.
:::

:::exercise Thử thách
Một túi có $n$ thẻ đỏ và $3$ thẻ xanh. Lấy ngẫu nhiên lần lượt hai thẻ, không hoàn lại. Xác suất cả hai thẻ đều xanh là $\dfrac{1}{15}$.

a) Chứng minh rằng $n^2+5n-84=0$.

b) Tìm $n$.

::hint
**Kiến thức:** lúc đầu có $n+3$ thẻ, sau khi lấy một thẻ còn $n+2$ thẻ.

**Gợi ý các bước:**
1. Viết $P(\text{cả hai xanh})=\dfrac{3}{n+3}\times\dfrac{2}{n+2}$ và cho bằng $\dfrac{1}{15}$.
2. Nhân chéo rồi khai triển.
3. Phân tích thành nhân tử, giữ nghiệm dương.

::solution
a) Túi có $n+3$ thẻ, nên
$$P(\text{cả hai xanh})=\frac{3}{n+3}\times\frac{2}{n+2}=\frac{6}{(n+3)(n+2)}.$$

Cho biểu thức này bằng $\dfrac{1}{15}$ rồi nhân chéo:
$$(n+3)(n+2)=90.$$

Khai triển, $n^2+5n+6=90$, nên $n^2+5n-84=0$ (điều phải chứng minh).

b) Phân tích thành nhân tử, $(n+12)(n-7)=0$, nên $n=-12$ hoặc $n=7$. Số thẻ không thể âm, nên $n=7$.

**Kiểm tra.** $\dfrac{3}{10}\times\dfrac29=\dfrac{6}{90}=\dfrac{1}{15}$.

Vậy túi có $7$ thẻ đỏ.

**Đáp số.** b) $n=7$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Cho $P(A)=0{,}35$. Giá trị của $P(A')$ là
A. $0{,}35$
B. $0{,}65$
C. $0{,}53$
D. $1{,}35$
::key B
$P(A')=1-0{,}35=0{,}65$.

::mc TH
Tung một đồng xu $60$ lần thấy $18$ lần mặt ngửa. Ước lượng tốt nhất cho số lần mặt ngửa trong $200$ lần tung là
A. $100$
B. $18$
C. $60$
D. $30$
::key C
Tần suất $\dfrac{18}{60}=0{,}3$, và $200\times0{,}3=60$. Phương án A coi đồng xu là cân đối, bỏ qua số liệu thực nghiệm.

::mc TH
Trong một nhóm $30$ người, $n(A)=12$, $n(B)=15$ và $n(A\cap B)=5$. Số người thuộc $(A\cup B)'$ là
A. $8$
B. $3$
C. $22$
D. $13$
::key A
$n(A\cup B)=12+15-5=22$ và $30-22=8$. Phương án B quên trừ phần chung.

::mc VD
Một túi có $3$ quả bóng đỏ và $2$ quả bóng xanh. Lấy lần lượt hai quả, không hoàn lại. Xác suất cả hai quả đều đỏ là
A. $\dfrac{9}{25}$
B. $\dfrac35$
C. $\dfrac{6}{25}$
D. $\dfrac{3}{10}$
::key D
$\dfrac35\times\dfrac24=\dfrac{6}{20}=\dfrac{3}{10}$. Phương án A là đáp số khi có hoàn lại.

::tf TH TH TH VD
Cho $P(A)=0{,}5$, $P(B)=0{,}4$ và $P(A\cap B)=0{,}2$. Xét tính đúng sai của các mệnh đề sau:
a) $A$ và $B$ là hai biến cố xung khắc.
b) $P(A\cup B)=0{,}7$.
c) $P(A\mid B)=0{,}5$.
d) $A$ và $B$ là hai biến cố độc lập.
::key S Đ Đ Đ
a) Sai, vì $P(A\cap B)\ne0$. b) $0{,}5+0{,}4-0{,}2=0{,}7$. c) $\dfrac{0{,}2}{0{,}4}=0{,}5$. d) $0{,}5\times0{,}4=0{,}2=P(A\cap B)$.

::sa TH
Một đồng xu không cân đối có $P(\text{ngửa})=0{,}35$. Tung đồng xu $400$ lần. Bạn kì vọng bao nhiêu lần mặt ngửa?
::key 140
$400\times0{,}35=140$.

::sa VD
Một túi có $4$ thẻ đỏ và $6$ thẻ xanh. Lấy một thẻ, bỏ lại, rồi lấy thẻ thứ hai. Tính xác suất cả hai thẻ đều xanh (viết dưới dạng số thập phân).
::key 0,36
$0{,}6\times0{,}6=0{,}36$.
:::
