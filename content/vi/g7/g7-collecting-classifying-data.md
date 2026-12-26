---
title: Thu thập và phân loại dữ liệu. Biểu đồ hình quạt tròn
description: Phân loại dữ liệu định tính, định lượng; kiểm tra tính hợp lí; đọc, tính phần trăm, góc ở tâm và vẽ biểu đồ hình quạt tròn.
minutes: 40
---

:::goals
- Phân biệt được dữ liệu định tính và dữ liệu định lượng.
- Nhận ra dữ liệu chưa hợp lí hoặc chưa đại diện, và lập được bảng thống kê từ danh sách phiếu khảo sát.
- Đọc được biểu đồ hình quạt tròn; tính được tỉ lệ phần trăm và góc ở tâm của mỗi hình quạt.
- Vẽ được biểu đồ hình quạt tròn từ bảng số liệu, và nhớ rằng tổng các tỉ lệ phần trăm bằng $100\%$.
:::

Lớp 7A có $40$ bạn. Cô chủ nhiệm muốn biết các bạn đến trường bằng cách nào để bàn chuyện chỗ để xe và giờ vào lớp. Cô phát phiếu, mỗi bạn ghi đúng một cách: đi bộ, xe đạp, xe buýt hoặc được bố mẹ đưa bằng xe máy. Thu phiếu về, cô đếm được: đi bộ $4$ bạn, xe đạp $12$ bạn, xe buýt $8$ bạn, xe máy $16$ bạn (số liệu giả định).

Nếu chỉ nhìn vào bốn số vừa đếm được, bạn có biết ngay cứ $10$ bạn thì có bao nhiêu bạn được bố mẹ chở bằng xe máy không? Ta thử sắp xếp các câu trả lời, kiểm tra lại số liệu rồi vẽ biểu đồ hình quạt tròn để xem mỗi nhóm chiếm bao nhiêu phần của cả lớp.

## Thu thập và phân loại dữ liệu

### Thu thập dữ liệu

**Dữ liệu** là những thông tin, số liệu ta ghi lại để tìm hiểu một vấn đề. Có hai cách thu thập quen thuộc. Cách thứ nhất là **thu thập trực tiếp**: tự quan sát, tự đo đếm, phỏng vấn, phát phiếu khảo sát như cô chủ nhiệm lớp 7A. Cách thứ hai là lấy từ **nguồn có sẵn**: sách, báo, các trang thông tin chính thống.

### Hai loại dữ liệu

Bạn thử ghi kết quả kiểm đếm vào hai cột. Cột “Cách đến trường” có các tên gọi như đi bộ, xe đạp, xe buýt, xe máy. Cột “Số bạn” ghi lần lượt $4$, $12$, $8$, $16$. Vì sao ta cộng được $4+12+8+16$ để tìm sĩ số, còn cộng “xe đạp” với “xe buýt” lại chẳng có nghĩa gì? Chính sự khác biệt ấy giúp ta phân loại dữ liệu.

:::definition Dữ liệu định tính và dữ liệu định lượng
- **Dữ liệu định tính** không phải là số: nó cho biết một tính chất, thuộc về một loại (môn thể thao yêu thích, màu sắc, học lực).
- **Dữ liệu định lượng** là số, thu được bằng cách đếm hoặc đo (chiều cao, số anh chị em ruột, điểm kiểm tra), và ta có thể tính toán với nó.
:::

:::note Chú ý
Có những dữ liệu trông như số nhưng chỉ để gọi tên, chẳng hạn số áo của cầu thủ hay số điện thoại. Ta không cộng, không tính trung bình được, nên chúng vẫn là dữ liệu định tính.
:::

### Bảng thống kê và tính hợp lí của dữ liệu

Sau khi thu thập, ta phân loại dữ liệu rồi đếm số lần mỗi giá trị xuất hiện, ghi vào **bảng thống kê**. Cách đếm thuận tiện là kiểm đếm bằng vạch: gặp một phiếu thì gạch một vạch vào nhóm tương ứng.

Nhưng bảng đẹp chưa chắc đã đáng tin. Trước khi dùng dữ liệu, ta tự hỏi ba câu:

- **Có đại diện không?** Ta hỏi đúng đối tượng cần tìm hiểu, và hỏi đủ nhiều, không thiên về một nhóm.
- **Có chính xác không?** Không có số vô lí do ghi nhầm hoặc đo sai.
- **Có khớp không?** Mỗi người nằm đúng một nhóm, và tổng các nhóm bằng số người được hỏi.

Ta cùng làm ba ví dụ đầu.

:::example Phân loại dữ liệu
Dữ liệu sau là dữ liệu định tính hay định lượng?

a) Môn thể thao yêu thích của mỗi bạn trong lớp.

b) Chiều cao (cm) của mỗi bạn trong lớp.

c) Số anh, chị, em ruột của mỗi bạn trong lớp.

d) Học lực (Tốt, Khá, Đạt, Chưa đạt) của mỗi bạn trong lớp.

**Lời giải.**

Ta xét dữ liệu có phải là số đếm hoặc đo được hay không.

a) Môn thể thao là tên gọi (bóng đá, bơi…), không phải số, nên đây là dữ liệu định tính.

b) Chiều cao là số đo bằng xăng-ti-mét, nên đây là dữ liệu định lượng.

c) Số anh, chị, em ruột là số đếm được ($0$, $1$, $2$…), nên đây là dữ liệu định lượng.

d) Học lực là tên các mức (Tốt, Khá…), không phải số, nên đây là dữ liệu định tính.

Vậy a) và d) là dữ liệu định tính; b) và c) là dữ liệu định lượng.
:::

Sau khi phân loại, bạn hãy kiểm tra xem các số liệu có hợp lí và có giúp trả lời câu hỏi ban đầu không.

:::example Tính hợp lí của dữ liệu
Hà muốn biết môn thể thao yêu thích của $800$ học sinh trong trường.

a) Hà chỉ hỏi $10$ bạn trong đội bóng đá của trường. Dữ liệu thu được có hợp lí không?

b) Ở một lần khác, Hà ghi tuổi của $6$ bạn lớp 7 là $12$; $13$; $13$; $12$; $31$; $13$. Số liệu nào đáng nghi?

**Lời giải.**

a) Các bạn trong đội bóng đá nhiều khả năng thích bóng đá hơn các bạn khác, và $10$ bạn là quá ít so với $800$ bạn. Vậy mẫu này không đại diện cho cả trường, dữ liệu chưa hợp lí. Hà nên hỏi nhiều bạn hơn, ở nhiều khối lớp khác nhau.

b) Học sinh lớp 7 thường $12$ hoặc $13$ tuổi, nên số liệu $31$ vô lí. Có thể Hà đã ghi ngược chữ số của $13$. Ta không tự ý sửa mà cần hỏi lại bạn đó.

Vậy a) dữ liệu không đại diện; b) số liệu $31$ đáng nghi.
:::

Cuối cùng là việc quen thuộc nhất: biến một chồng phiếu thành bảng.

:::example Lập bảng thống kê
Hà hỏi $20$ bạn lớp 7A về môn thể thao yêu thích (mỗi bạn chọn đúng một môn). Kết quả ghi theo thứ tự phiếu, với BĐ: bóng đá, CL: cầu lông, B: bơi, BR: bóng rổ:

BĐ, CL, B, BĐ, BR, BĐ, CL, B, BĐ, CL, BR, BĐ, B, CL, BĐ, BR, BĐ, CL, B, BĐ.

a) Dữ liệu này thuộc loại nào?

b) Lập bảng thống kê số bạn chọn mỗi môn và kiểm tra tổng.

**Lời giải.**

a) Môn thể thao là tên gọi, không phải số, nên đây là dữ liệu định tính.

b) Ta đọc lần lượt $20$ phiếu và đếm theo từng môn:

Bóng đá (BĐ) xuất hiện ở các phiếu thứ $1$; $4$; $6$; $9$; $12$; $15$; $17$; $20$, tức là $8$ lần.

Cầu lông (CL) xuất hiện ở các phiếu thứ $2$; $7$; $10$; $14$; $18$, tức là $5$ lần.

Bơi (B) xuất hiện ở các phiếu thứ $3$; $8$; $13$; $19$, tức là $4$ lần.

Bóng rổ (BR) xuất hiện ở các phiếu thứ $5$; $11$; $16$, tức là $3$ lần.

| Môn | Bóng đá | Cầu lông | Bơi | Bóng rổ | Tổng |
|---|---|---|---|---|---|
| Số bạn | $8$ | $5$ | $4$ | $3$ | $20$ |

Ta có $8+5+4+3=20$, bằng số phiếu, nên bảng khớp với dữ liệu.

Vậy bảng thống kê là bảng trên.
:::

## Biểu đồ hình quạt tròn

Bảng thống kê cho ta số liệu chính xác, nhưng để thấy "phần của mỗi nhóm trong cả tập thể" thì có một cách trực quan hơn. Ta quay lại với lớp 7A. Mỗi nhóm chiếm bao nhiêu phần trăm sĩ số? Cả hình tròn là $40$ bạn, vậy mỗi nhóm nên chiếm một "miếng" lớn bao nhiêu?

| Cách đến trường | Số bạn | Tỉ lệ phần trăm | Góc ở tâm |
|---|---|---|---|
| Đi bộ | $4$ | $10\%$ | $36^\circ$ |
| Xe đạp | $12$ | $30\%$ | $108^\circ$ |
| Xe buýt | $8$ | $20\%$ | $72^\circ$ |
| Xe máy | $16$ | $40\%$ | $144^\circ$ |
| Tổng | $40$ | $100\%$ | $360^\circ$ |

Bạn thử nhìn cách ta tính. Tỉ lệ của nhóm đi bộ là $\dfrac{4}{40}=0{,}1=10\%$. Cả hình tròn ứng với $360^\circ$ và $40$ bạn, nên mỗi bạn ứng với $360^\circ:40=9^\circ$. Nhóm đi bộ có $4$ bạn, ứng với $4\cdot9^\circ=36^\circ$. Nhóm xe máy có $16$ bạn, ứng với $16\cdot 9^\circ=144^\circ$.

:::definition Biểu đồ hình quạt tròn
**Hình quạt tròn** là phần hình tròn giới hạn bởi hai bán kính và cung tròn nằm giữa chúng. Góc tạo bởi hai bán kính ấy là **góc ở tâm** của hình quạt.

**Biểu đồ hình quạt tròn** dùng một hình tròn chia thành các hình quạt. Cả hình tròn biểu diễn toàn bộ dữ liệu ($100\%$), mỗi hình quạt biểu diễn một nhóm; nhóm nào chiếm tỉ lệ càng lớn thì hình quạt có góc ở tâm càng lớn.
:::

:::theorem Tính tỉ lệ phần trăm và góc ở tâm
Giả sử cả tập dữ liệu có $N$ phần tử, và một nhóm có $n$ phần tử. Khi đó:

$$\text{tỉ lệ phần trăm}=\dfrac{n}{N}\cdot100\%,\qquad \text{góc ở tâm}=\dfrac{n}{N}\cdot360^\circ.$$

Tổng các tỉ lệ phần trăm của mọi nhóm bằng $100\%$, và tổng các góc ở tâm bằng $360^\circ$.
:::

**Vì sao đúng?** Cả hình tròn ứng với cả $N$ phần tử, tức là $360^\circ$ và $100\%$. Nhóm chiếm $\dfrac{n}{N}$ của cả tập thì cũng chiếm $\dfrac{n}{N}$ của hình tròn, nên góc ở tâm là $\dfrac{n}{N}\cdot360^\circ$. Vì $360:100=3{,}6$, ta còn có cách đổi nhanh: **góc ở tâm bằng tỉ lệ phần trăm nhân $3{,}6^\circ$**. Chẳng hạn $25\%$ ứng với $25\cdot3{,}6^\circ=90^\circ$, đúng bằng một phần tư hình tròn.

Bạn hãy nhìn biểu đồ hình quạt tròn của lớp 7A. Bắt đầu từ bán kính hướng thẳng lên trên, ta lần lượt vẽ các hình quạt theo chiều kim đồng hồ.

:::diagram Cách đến trường của $40$ học sinh lớp 7A
alt: Biểu đồ hình quạt tròn gồm bốn hình quạt: đi bộ 10 phần trăm, xe đạp 30 phần trăm, xe buýt 20 phần trăm, xe máy 40 phần trăm; hình quạt xe máy lớn nhất
point O 0,0 ""
point EA -7,-5.2 ""
point EB 7,5.2 ""
point P0 0.00,3.00 ""
point P1 1.76,2.43 ""
point P2 1.76,-2.43 ""
point P3 -1.76,-2.43 ""
circle O 3
segment O P0
segment O P1
segment O P2
segment O P3
label 1.36,4.18 "Đi bộ 10%"
label 5.00,0.00 "Xe đạp 30%"
label 0.00,-4.00 "Xe buýt 20%"
label -4.76,1.55 "Xe máy 40%"
:::

Bây giờ ta tập đọc biểu đồ.

:::example Đọc biểu đồ hình quạt tròn
Quan sát biểu đồ "Cách đến trường của $40$ học sinh lớp 7A".

a) Cách đến trường nào được nhiều bạn chọn nhất, cách nào ít nhất?

b) Có bao nhiêu bạn đi xe đạp?

c) Số bạn đi xe máy gấp mấy lần số bạn đi bộ?

**Lời giải.**

a) Hình quạt xe máy lớn nhất ($40\%$), hình quạt đi bộ nhỏ nhất ($10\%$). Vậy xe máy được chọn nhiều nhất, đi bộ ít nhất.

b) Hình quạt xe đạp chiếm $30\%$ của $40$ bạn, nên số bạn đi xe đạp là
$$40\cdot30\%=40\cdot0{,}3=12\ (\text{bạn}).$$

c) Ta có $40\%:10\%=4$, nên số bạn đi xe máy gấp $4$ lần số bạn đi bộ (cũng là $16:4=4$).

Vậy a) xe máy nhiều nhất, đi bộ ít nhất; b) $12$ bạn; c) gấp $4$ lần.
:::

Đọc được rồi thì ta vẽ. Bạn cần một compa và một thước đo độ.

:::tip Các bước vẽ biểu đồ hình quạt tròn
1. Lập bảng thống kê, tính tổng $N$ rồi tính tỉ lệ phần trăm của từng nhóm. Kiểm tra tổng bằng $100\%$.
2. Tính góc ở tâm của từng nhóm. Kiểm tra tổng bằng $360^\circ$.
3. Vẽ hình tròn tâm $O$ và một bán kính $OA$. Dùng thước đo độ, vẽ lần lượt các hình quạt theo góc ở tâm đã tính, nối tiếp nhau theo một chiều.
4. Ghi tên nhóm và tỉ lệ phần trăm lên mỗi hình quạt, ghi tên biểu đồ.
:::

Biểu đồ dưới đây là kết quả của ví dụ tiếp theo, dựng từ bảng thống kê môn thể thao ở ví dụ trước.

:::diagram Môn thể thao yêu thích của $20$ bạn lớp 7A
alt: Biểu đồ hình quạt tròn gồm bốn hình quạt: bóng đá 40 phần trăm, cầu lông 25 phần trăm, bơi 20 phần trăm, bóng rổ 15 phần trăm
point O 0,0 ""
point EA -7,-5.2 ""
point EB 7,5.2 ""
point P0 0.00,3.00 ""
point P1 1.76,-2.43 ""
point P2 -2.43,-1.76 ""
point P3 -2.43,1.76 ""
circle O 3
segment O P0
segment O P1
segment O P2
segment O P3
label 4.76,1.55 "Bóng đá 40%"
label -0.63,-3.95 "Cầu lông 25%"
label -5.00,0.00 "Bơi 20%"
label -2.00,3.92 "Bóng rổ 15%"
:::

:::example Tính phần trăm, góc ở tâm và vẽ biểu đồ
Từ bảng thống kê môn thể thao yêu thích của $20$ bạn (bóng đá $8$, cầu lông $5$, bơi $4$, bóng rổ $3$), hãy tính tỉ lệ phần trăm và góc ở tâm của mỗi môn, rồi nêu cách vẽ biểu đồ hình quạt tròn.

**Lời giải.**

Tổng số bạn là $N=20$. Ta áp dụng công thức $\dfrac{n}{N}\cdot100\%$ và $\dfrac{n}{N}\cdot360^\circ$.

Bóng đá: $\dfrac{8}{20}=0{,}4=40\%$; góc ở tâm $0{,}4\cdot360^\circ=144^\circ$.

Cầu lông: $\dfrac{5}{20}=0{,}25=25\%$; góc ở tâm $0{,}25\cdot360^\circ=90^\circ$.

Bơi: $\dfrac{4}{20}=0{,}2=20\%$; góc ở tâm $0{,}2\cdot360^\circ=72^\circ$.

Bóng rổ: $\dfrac{3}{20}=0{,}15=15\%$; góc ở tâm $0{,}15\cdot360^\circ=54^\circ$.

Kiểm tra: $40+25+20+15=100$ và $144+90+72+54=360$.

Vẽ hình tròn tâm $O$ và bán kính $OA$ thẳng đứng. Dùng thước đo độ, vẽ lần lượt theo chiều kim đồng hồ các hình quạt có góc ở tâm $144^\circ$, $90^\circ$, $72^\circ$, $54^\circ$. Ghi tên môn và tỉ lệ phần trăm lên từng hình quạt.

Vậy biểu đồ có bốn hình quạt với góc ở tâm $144^\circ$; $90^\circ$; $72^\circ$; $54^\circ$ như hình trên.
:::

Ví dụ cuối là một tình huống đời sống, nên ta làm chậm theo bốn bước.

:::example Chi tiêu của một gia đình
Giả sử thu nhập $12$ triệu đồng mỗi tháng của một gia đình được dùng như sau: ăn uống $4{,}2$ triệu đồng; nhà ở, điện, nước $3$ triệu đồng; học tập $2{,}4$ triệu đồng; tiết kiệm $1{,}8$ triệu đồng; đi lại $0{,}6$ triệu đồng.

a) Tính tỉ lệ phần trăm và góc ở tâm của mỗi khoản khi vẽ biểu đồ hình quạt tròn.

b) Khoản nào chiếm đúng một phần tư thu nhập?

**Lời giải.**

*Hiểu đề.* Tổng các khoản là $4{,}2+3+2{,}4+1{,}8+0{,}6=12$ (triệu đồng), đúng bằng thu nhập, nên cả hình tròn ứng với $12$ triệu đồng.

*Tìm cách giải.* Chia số tiền mỗi khoản cho $12$ để được tỉ lệ, rồi nhân với $360^\circ$ để được góc ở tâm. Một phần tư thu nhập tương ứng với $25\%$.

*Giải.*

a) Ăn uống: $\dfrac{4{,}2}{12}=0{,}35=35\%$; góc ở tâm $0{,}35\cdot360^\circ=126^\circ$.

Nhà ở, điện, nước: $\dfrac{3}{12}=0{,}25=25\%$; góc ở tâm $90^\circ$.

Học tập: $\dfrac{2{,}4}{12}=0{,}2=20\%$; góc ở tâm $72^\circ$.

Tiết kiệm: $\dfrac{1{,}8}{12}=0{,}15=15\%$; góc ở tâm $54^\circ$.

Đi lại: $\dfrac{0{,}6}{12}=0{,}05=5\%$; góc ở tâm $18^\circ$.

b) Chỉ có khoản nhà ở, điện, nước chiếm $25\%$, tức là một phần tư.

Vậy a) các tỉ lệ là $35\%$; $25\%$; $20\%$; $15\%$; $5\%$ và các góc là $126^\circ$; $90^\circ$; $72^\circ$; $54^\circ$; $18^\circ$; b) khoản nhà ở, điện, nước.

*Nhìn lại.* Tổng các tỉ lệ là $35+25+20+15+5=100$ và tổng các góc là $126+90+72+54+18=360$, nên kết quả khớp. Khoản đi lại chỉ ứng với góc $18^\circ$, hình quạt rất hẹp, nên khi vẽ ta nên ghi số liệu ngay cạnh hình quạt. Nếu thu nhập tăng mà mỗi khoản vẫn giữ nguyên tỉ lệ, các góc ở tâm có thay đổi không? (Không, vì góc chỉ phụ thuộc tỉ lệ.)
:::

:::warning Những chỗ hay nhầm
- **Tổng các phần trăm không bằng $100\%$.** **Dòng sai** ghi $35\%$; $25\%$; $20\%$; $15\%$; $10\%$ cho một biểu đồ ($105\%$). **Vì sao?** Các hình quạt ghép lại phải vừa đủ một hình tròn. **Sửa lại** Luôn cộng lại để kiểm tra, đúng bằng $100\%$ (sau khi làm tròn, tổng có thể lệch một chút, ví dụ $99{,}9\%$).
- **Lấy phần trăm làm số đo góc.** **Dòng sai** nhóm $25\%$ vẽ góc $25^\circ$. **Vì sao?** Cả hình tròn là $360^\circ$, không phải $100^\circ$. **Sửa lại** Góc $=25\cdot3{,}6^\circ=90^\circ$.
- **Chia cho nhóm lớn nhất thay vì chia cho tổng.** **Dòng sai** tỉ lệ nhóm xe đạp là $12:16=75\%$. **Vì sao?** Cả hình tròn là cả $40$ bạn. **Sửa lại** $12:40=30\%$.
- **Mỗi bạn chọn nhiều đáp án rồi vẫn chia cho số bạn.** **Dòng sai** tổng các tỉ lệ vượt $100\%$ (xem bài tập 9). **Vì sao?** Biểu đồ quạt chỉ dùng được khi mỗi đối tượng nằm đúng một nhóm. **Sửa lại** Chia cho tổng số lượt chọn.
- **Quên hỏi đối tượng được khảo sát.** Biểu đồ đẹp đến đâu cũng không cứu được dữ liệu không đại diện.
:::

## Thuật ngữ

:::terms
- dữ liệu | data
- thu thập dữ liệu | data collection
- phân loại dữ liệu | classifying data
- dữ liệu định tính | qualitative (categorical) data
- dữ liệu định lượng | quantitative (numerical) data
- tính hợp lí của dữ liệu | reasonableness of data
- bảng thống kê | frequency table
- kiểm đếm | tally
- hình quạt tròn | sector
- góc ở tâm | angle at the centre
- biểu đồ hình quạt tròn | pie chart
- tỉ lệ phần trăm | percentage
:::

## Tóm tắt

- Dữ liệu định tính là tên gọi, tính chất; dữ liệu định lượng là số đếm hoặc số đo, có thể tính toán.
- Trước khi dùng dữ liệu, ta kiểm tra: có đại diện không, có số vô lí không, tổng các nhóm có khớp số người được hỏi không.
- Bảng thống kê ghi số lần xuất hiện của từng nhóm; tổng bằng số đối tượng được khảo sát.
- Tỉ lệ phần trăm của nhóm là $\dfrac{n}{N}\cdot100\%$; góc ở tâm là $\dfrac{n}{N}\cdot360^\circ$, hay tỉ lệ phần trăm nhân $3{,}6^\circ$.
- Trong biểu đồ hình quạt tròn, tổng các tỉ lệ phần trăm bằng $100\%$ và tổng các góc ở tâm bằng $360^\circ$.

Trên biểu đồ của lớp 7A, hình quạt biểu thị nhóm đi xe máy có góc ở tâm $144^\circ$ và chiếm $40\%$ hình tròn. Vậy cứ $10$ bạn thì có $4$ bạn được bố mẹ chở bằng xe máy. Nếu muốn so sánh số bạn ở từng nhóm, bạn có thể vẽ biểu đồ cột. Nếu muốn biết mỗi nhóm chiếm bao nhiêu phần của cả lớp, bạn hãy thử vẽ biểu đồ hình quạt tròn. Sang bài sau, ta sẽ dùng biểu đồ đoạn thẳng để theo dõi sự thay đổi theo thời gian.

## Luyện tập

**Gợi ý cho bài đầu.** Dữ liệu đang mô tả một loại hay đo một đại lượng?

:::exercise
Dữ liệu sau là dữ liệu định tính hay định lượng?

a) Màu sắc yêu thích của mỗi bạn trong lớp.

b) Số quyển sách mỗi bạn đọc trong tháng.

c) Thời gian chạy $50$ m (giây) của mỗi bạn.

d) Loại nhạc cụ mỗi bạn muốn học.

::hint
**Kiến thức:** dữ liệu là số đếm hoặc số đo thì định lượng; dữ liệu là tên gọi, tính chất thì định tính.

**Gợi ý các bước:**
1. Với từng câu hỏi, bạn thử hình dung một câu trả lời. Bạn vừa nêu một tên gọi hay một số đếm, số đo?
2. Câu b) đếm số quyển, câu c) đo thời gian.

::solution
Ta xét câu trả lời của mỗi bạn là một số (đếm, đo) hay một tên gọi.

a) Màu sắc là tên gọi nên là dữ liệu định tính.

b) Số quyển sách là số đếm nên là dữ liệu định lượng.

c) Thời gian chạy là số đo nên là dữ liệu định lượng.

d) Loại nhạc cụ là tên gọi nên là dữ liệu định tính.

Vậy a) và d) là dữ liệu định tính; b) và c) là dữ liệu định lượng.

**Đáp số.** a) định tính; b) định lượng; c) định lượng; d) định tính.
:::

:::exercise
a) Số giờ ngủ mỗi đêm của $6$ bạn được ghi là $8$; $9$; $7{,}5$; $30$; $8$; $8{,}5$. Số liệu nào không hợp lí? Vì sao?

b) Mai muốn biết thể loại nhạc yêu thích của cả khối 7 nên chỉ phát phiếu cho các thành viên câu lạc bộ âm nhạc. Cách làm này có hợp lí không?

::hint
**Kiến thức:** dữ liệu hợp lí phải chính xác và đại diện cho đối tượng cần tìm hiểu.

**Gợi ý các bước:**
1. Một ngày chỉ có $24$ giờ: số giờ ngủ $30$ có xảy ra được không?
2. Các thành viên câu lạc bộ âm nhạc có giống toàn khối 7 về sở thích nhạc không?

::solution
a) Một ngày chỉ có $24$ giờ nên không ai ngủ $30$ giờ mỗi đêm. Vậy số liệu $30$ không hợp lí, có thể do ghi nhầm (chẳng hạn $3$ hoặc $8$). Ta cần hỏi lại bạn đó chứ không tự sửa.

b) Các thành viên câu lạc bộ âm nhạc thường quan tâm đến nhạc nhiều hơn các bạn khác, nên mẫu này nghiêng về một nhóm. Vậy dữ liệu không đại diện cho cả khối 7. Mai nên phát phiếu cho các bạn ở nhiều lớp, nhiều sở thích khác nhau.

Vậy a) số liệu $30$ không hợp lí; b) cách làm không hợp lí.

**Đáp số.** a) $30$; b) không hợp lí.
:::

:::exercise
Số anh, chị, em ruột của $15$ bạn lớp 7B được ghi lại như sau:

$1$; $2$; $0$; $1$; $1$; $3$; $2$; $1$; $0$; $2$; $1$; $1$; $2$; $0$; $1$.

a) Lập bảng thống kê số bạn ứng với mỗi giá trị $0$; $1$; $2$; $3$.

b) Có bao nhiêu bạn có nhiều hơn $1$ anh, chị, em ruột?

::hint
**Kiến thức:** bảng thống kê ghi số lần xuất hiện của mỗi giá trị; tổng phải bằng $15$.

**Gợi ý các bước:**
1. Đếm lần lượt số lần xuất hiện của $0$, rồi $1$, $2$, $3$.
2. "Nhiều hơn $1$" nghĩa là $2$ hoặc $3$.

::solution
a) Đếm số lần xuất hiện của từng giá trị trong $15$ số đã cho: giá trị $0$ xuất hiện $3$ lần; giá trị $1$ xuất hiện $7$ lần; giá trị $2$ xuất hiện $4$ lần; giá trị $3$ xuất hiện $1$ lần.

| Số anh, chị, em ruột | $0$ | $1$ | $2$ | $3$ | Tổng |
|---|---|---|---|---|---|
| Số bạn | $3$ | $7$ | $4$ | $1$ | $15$ |

Ta có $3+7+4+1=15$, khớp với số bạn được hỏi.

b) Các bạn có nhiều hơn $1$ anh, chị, em ruột là các bạn có $2$ hoặc $3$, tức là $4+1=5$ (bạn).

Vậy có $5$ bạn có nhiều hơn $1$ anh, chị, em ruột.

**Đáp số.** a) bảng trên; b) $5$ bạn.
:::

:::exercise
Theo biểu đồ "Cách đến trường của $40$ học sinh lớp 7A":

a) Hai nhóm đi xe đạp và đi xe buýt chiếm tất cả bao nhiêu phần trăm?

b) Hai nhóm đó có tất cả bao nhiêu bạn?

![Cách đến trường: đi bộ 10%, xe đạp 30%, xe buýt 20%, xe máy 40%.](/assets/question-bank-figures/bank-commute.svg)

::hint
**Kiến thức:** cộng các tỉ lệ phần trăm; số bạn $=$ tỉ lệ $\cdot$ sĩ số.

**Gợi ý các bước:**
1. Đọc tỉ lệ của xe đạp ($30\%$) và xe buýt ($20\%$) rồi cộng lại.
2. Nhân tổng tỉ lệ với $40$.

::solution
a) Hình quạt xe đạp chiếm $30\%$, hình quạt xe buýt chiếm $20\%$. Do đó hai nhóm chiếm $30\%+20\%=50\%$.

b) Số bạn của hai nhóm là $40\cdot50\%=40\cdot0{,}5=20$ (bạn).

Kiểm tra: $12+8=20$, đúng với số liệu ban đầu.

Vậy a) $50\%$; b) $20$ bạn.

**Đáp số.** a) $50\%$; b) $20$ bạn.
:::

:::exercise
Khảo sát $20$ bạn lớp 7B về thể loại phim yêu thích (mỗi bạn chọn một thể loại): hoạt hình $9$ bạn, phiêu lưu $6$ bạn, khoa học viễn tưởng $3$ bạn, hài $2$ bạn. Tính tỉ lệ phần trăm và góc ở tâm của mỗi thể loại khi vẽ biểu đồ hình quạt tròn.

::hint
**Kiến thức:** tỉ lệ $=\dfrac{n}{N}\cdot100\%$, góc ở tâm $=\dfrac{n}{N}\cdot360^\circ$, với $N=20$.

**Gợi ý các bước:**
1. Tính $\dfrac{9}{20}$, $\dfrac{6}{20}$, $\dfrac{3}{20}$, $\dfrac{2}{20}$ dưới dạng số thập phân.
2. Đổi sang phần trăm và nhân $360^\circ$; cuối cùng cộng lại để kiểm tra.

::solution
Tổng số bạn là $9+6+3+2=20$.

Hoạt hình: $\dfrac{9}{20}=0{,}45=45\%$; góc ở tâm $0{,}45\cdot360^\circ=162^\circ$.

Phiêu lưu: $\dfrac{6}{20}=0{,}3=30\%$; góc ở tâm $0{,}3\cdot360^\circ=108^\circ$.

Khoa học viễn tưởng: $\dfrac{3}{20}=0{,}15=15\%$; góc ở tâm $0{,}15\cdot360^\circ=54^\circ$.

Hài: $\dfrac{2}{20}=0{,}1=10\%$; góc ở tâm $0{,}1\cdot360^\circ=36^\circ$.

Kiểm tra: $45+30+15+10=100$ và $162+108+54+36=360$.

Vậy các tỉ lệ là $45\%$; $30\%$; $15\%$; $10\%$ và các góc ở tâm là $162^\circ$; $108^\circ$; $54^\circ$; $36^\circ$.

**Đáp số.** $45\%$, $162^\circ$; $30\%$, $108^\circ$; $15\%$, $54^\circ$; $10\%$, $36^\circ$.
:::

:::exercise
Giả sử một khu phố thu gom $400$ kg rác trong một tuần. Biểu đồ hình quạt tròn phân loại rác có góc ở tâm: rác hữu cơ $162^\circ$, rác nhựa $90^\circ$, rác giấy $72^\circ$, rác khác $36^\circ$.

a) Tính khối lượng mỗi loại rác.

b) Rác nhựa và rác giấy chiếm tất cả bao nhiêu phần trăm?

::hint
**Kiến thức:** khối lượng của nhóm $=\dfrac{\text{góc ở tâm}}{360^\circ}\cdot400$ kg; tỉ lệ phần trăm $=$ góc ở tâm $:3{,}6$.

**Gợi ý các bước:**
1. Hình quạt $90^\circ$ chiếm $\dfrac{90}{360}=\dfrac14$ cả hình tròn, tức $\dfrac14$ của $400$ kg.
2. Làm tương tự cho ba loại còn lại, rồi cộng khối lượng để kiểm tra bằng $400$.

::solution
a) Cả hình tròn ứng với $400$ kg và $360^\circ$, nên khối lượng mỗi loại bằng $\dfrac{\text{góc}}{360^\circ}\cdot400$.

Rác hữu cơ: $\dfrac{162}{360}\cdot400=180$ (kg).

Rác nhựa: $\dfrac{90}{360}\cdot400=100$ (kg).

Rác giấy: $\dfrac{72}{360}\cdot400=80$ (kg).

Rác khác: $\dfrac{36}{360}\cdot400=40$ (kg).

Kiểm tra: $180+100+80+40=400$.

b) Rác nhựa chiếm $90:3{,}6=25\%$ và rác giấy chiếm $72:3{,}6=20\%$. Do đó hai loại chiếm $25\%+20\%=45\%$ (tức $100+80=180$ kg, bằng $45\%$ của $400$ kg).

Vậy a) $180$ kg; $100$ kg; $80$ kg; $40$ kg; b) $45\%$.

**Đáp số.** a) $180$; $100$; $80$; $40$ (kg); b) $45\%$.
:::

:::exercise
Biểu đồ hình quạt tròn biểu diễn học lực của $40$ học sinh lớp 7C có các tỉ lệ: Tốt $25\%$, Khá $45\%$, Đạt $20\%$, Chưa đạt $x\%$.

a) Tìm $x$.

b) Tính số học sinh của mỗi loại học lực.

c) Tính góc ở tâm của hình quạt "Khá".

::hint
**Kiến thức:** tổng các tỉ lệ phần trăm bằng $100\%$; số học sinh $=$ tỉ lệ $\cdot$ $40$; góc ở tâm $=$ tỉ lệ $\cdot3{,}6^\circ$.

**Gợi ý các bước:**
1. Cộng $25+45+20$ rồi lấy $100$ trừ đi.
2. Nhân từng tỉ lệ với $40$, rồi cộng để kiểm tra bằng $40$.

::solution
a) Vì tổng các tỉ lệ bằng $100\%$ nên
$$x=100-(25+45+20)=100-90=10.$$
Vậy $x=10$, tức là loại Chưa đạt chiếm $10\%$.

b) Số học sinh mỗi loại là:

Tốt: $40\cdot25\%=10$ (học sinh).

Khá: $40\cdot45\%=18$ (học sinh).

Đạt: $40\cdot20\%=8$ (học sinh).

Chưa đạt: $40\cdot10\%=4$ (học sinh).

Kiểm tra: $10+18+8+4=40$.

c) Góc ở tâm của hình quạt "Khá" là $45\cdot3{,}6^\circ=162^\circ$.

Vậy a) $x=10$; b) $10$; $18$; $8$; $4$ học sinh; c) $162^\circ$.

**Đáp số.** a) $10$; b) $10$, $18$, $8$, $4$; c) $162^\circ$.
:::

:::exercise
Lớp 7A có $45$ bạn, trong đó $18$ bạn thích bóng đá. Lớp 7B có $30$ bạn, trong đó $14$ bạn thích bóng đá. Lớp nào có tỉ lệ bạn thích bóng đá cao hơn? (Làm tròn đến hàng phần mười của phần trăm.)

::hint
**Kiến thức:** để so sánh hai tập thể có sĩ số khác nhau, ta so sánh tỉ lệ phần trăm, không so số bạn.

**Gợi ý các bước:**
1. Tính $\dfrac{18}{45}\cdot100\%$.
2. Tính $\dfrac{14}{30}\cdot100\%$ rồi so sánh hai kết quả.

::solution
Tỉ lệ bạn thích bóng đá của lớp 7A là
$$\dfrac{18}{45}\cdot100\%=40\%.$$

Tỉ lệ bạn thích bóng đá của lớp 7B là
$$\dfrac{14}{30}\cdot100\%\approx46{,}7\%.$$

Vì $46{,}7\%>40\%$ nên lớp 7B có tỉ lệ cao hơn, dù số bạn thích bóng đá của 7B ($14$) ít hơn của 7A ($18$).

Vậy lớp 7B có tỉ lệ bạn thích bóng đá cao hơn ($46{,}7\%$ so với $40\%$).

**Đáp số.** Lớp 7B ($46{,}7\%$ so với $40\%$).
:::

:::exercise Thử thách
Một bạn hỏi $20$ bạn lớp 7A về các môn thể thao yêu thích, mỗi bạn được chọn nhiều môn. Kết quả: bóng đá $12$ lượt, cầu lông $9$ lượt, bơi $8$ lượt, bóng rổ $5$ lượt.

a) Nếu tính tỉ lệ của mỗi môn so với $20$ bạn, tổng các tỉ lệ là bao nhiêu? Có vẽ được biểu đồ hình quạt tròn không?

b) Nếu tính trên tổng số lượt chọn, hình quạt bóng đá có tỉ lệ phần trăm và góc ở tâm là bao nhiêu? (Làm tròn tỉ lệ đến hàng phần mười, góc đến hàng đơn vị.)

::hint
**Kiến thức:** biểu đồ hình quạt tròn chỉ dùng khi tổng các tỉ lệ bằng $100\%$, tức là mỗi đối tượng nằm đúng một nhóm.

**Gợi ý các bước:**
1. Tính $\dfrac{12}{20}$, $\dfrac{9}{20}$, $\dfrac{8}{20}$, $\dfrac{5}{20}$ rồi cộng lại.
2. Tính tổng số lượt chọn $12+9+8+5$, rồi lấy $12$ chia cho tổng đó.

::solution
a) So với $20$ bạn, các tỉ lệ là $\dfrac{12}{20}=60\%$; $\dfrac{9}{20}=45\%$; $\dfrac{8}{20}=40\%$; $\dfrac{5}{20}=25\%$. Tổng là $60+45+40+25=170$, tức $170\%$, lớn hơn $100\%$. Vì mỗi bạn được chọn nhiều môn, nên các nhóm chồng lên nhau và không ghép được thành một hình tròn. Vậy không vẽ được biểu đồ hình quạt tròn theo cách này.

b) Tổng số lượt chọn là $12+9+8+5=34$. Tỉ lệ của bóng đá là
$$\dfrac{12}{34}\cdot100\%\approx35{,}3\%.$$
Góc ở tâm là
$$\dfrac{12}{34}\cdot360^\circ\approx127{,}06^\circ\approx127^\circ.$$

Vậy a) tổng là $170\%$, không vẽ được; b) khoảng $35{,}3\%$ và $127^\circ$.

**Nhận xét.** Biểu đồ ở câu b) nói về tỉ lệ trong các lượt chọn, không phải trong số bạn. Muốn so sánh số bạn chọn mỗi môn, biểu đồ cột phù hợp hơn.

**Đáp số.** a) $170\%$; b) $35{,}3\%$ và $127^\circ$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Dữ liệu nào sau đây là dữ liệu định tính?
A. Chiều cao của các bạn trong lớp.
B. Loại trái cây yêu thích của mỗi bạn.
C. Số anh, chị, em ruột của mỗi bạn.
D. Số tiền tiêu vặt mỗi tuần của mỗi bạn.
::key B
Loại trái cây là tên gọi nên là dữ liệu định tính; ba dữ liệu còn lại là số đo hoặc số đếm nên là định lượng.

::mc TH
Trong $40$ học sinh có $14$ bạn đi xe buýt. Tỉ lệ phần trăm số bạn đi xe buýt là
A. $14\%$.
B. $28\%$.
C. $35\%$.
D. $65\%$.
::key C
$\dfrac{14}{40}\cdot100\%=35\%$. A lấy số bạn làm phần trăm; D là tỉ lệ của các bạn không đi xe buýt.

::mc TH
Một hình quạt của biểu đồ hình quạt tròn chiếm $25\%$. Góc ở tâm của hình quạt đó là
A. $100^\circ$.
B. $25^\circ$.
C. $75^\circ$.
D. $90^\circ$.
::key D
$25\cdot3{,}6^\circ=90^\circ$, bằng một phần tư của $360^\circ$. B nhầm phần trăm với độ.

::mc TH
Một hình quạt có góc ở tâm $72^\circ$ chiếm bao nhiêu phần trăm cả hình tròn?
A. $20\%$.
B. $36\%$.
C. $5\%$.
D. $72\%$.
::key A
$72^\circ:3{,}6=20$, nên hình quạt chiếm $20\%$ (vì $\dfrac{72}{360}=\dfrac15$). C là kết quả chia ngược $360:72$.

::tf TH TH NB VD
Theo biểu đồ "Cách đến trường của $40$ học sinh lớp 7A" (đi bộ $10\%$, xe đạp $30\%$, xe buýt $20\%$, xe máy $40\%$). Xét tính đúng sai của các mệnh đề sau:

<img src="/assets/question-bank-figures/bank-commute.svg" alt="Đi bộ 10%, xe đạp 30%, xe buýt 20%, xe máy 40%" width="452">

a) Hình quạt xe máy có góc ở tâm là $40^\circ$.
b) Có $12$ bạn đi xe đạp.
c) Hai nhóm đi bộ và đi xe buýt chiếm $30\%$.
d) Số bạn đi xe máy bằng số bạn đi xe đạp và xe buýt cộng lại.
::key S Đ Đ S
a) Sai: góc là $40\cdot3{,}6^\circ=144^\circ$. b) Đúng: $40\cdot30\%=12$. c) Đúng: $10\%+20\%=30\%$. d) Sai: xe máy $16$ bạn, còn xe đạp và xe buýt $12+8=20$ bạn.

::sa VD
Trong biểu đồ hình quạt tròn biểu diễn $40$ học sinh, hình quạt "Xe buýt" có góc ở tâm $72^\circ$. Có bao nhiêu học sinh đi xe buýt?
::key 8
$\dfrac{72}{360}\cdot40=8$ (học sinh).

::sa VD
Một lớp có $25$ bạn, trong đó $7$ bạn thích bóng rổ. Hình quạt "Bóng rổ" có góc ở tâm bao nhiêu độ? (làm tròn kết quả đến hàng đơn vị)
::key 101
$\dfrac{7}{25}\cdot360^\circ=100{,}8^\circ\approx101^\circ$.
:::
