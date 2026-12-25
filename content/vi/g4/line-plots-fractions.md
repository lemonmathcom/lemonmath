---
title: Biểu đồ chấm với số đo phân số (mở rộng)
description: Em đo độ dài đến nửa hoặc một phần tư đơn vị, biểu diễn số liệu bằng biểu đồ chấm, rồi trả lời câu hỏi bằng phép cộng, trừ phân số.
minutes: 25
---

:::goals
- Đo một độ dài đến nửa đơn vị hoặc một phần tư đơn vị gần nhất, rồi viết số đo bằng phân số.
- Biểu diễn các số đo trên biểu đồ chấm: một trục số, mỗi số đo là một chấm.
- Đọc biểu đồ chấm để trả lời: có bao nhiêu số đo, số đo nào gặp nhiều nhất, dài hơn bao nhiêu.
- Tính tổng của nhiều độ dài bằng nhau bằng cách cộng các phân số cùng mẫu số.
:::

Thứ Hai tuần trước, lớp Lan ủ hạt đậu trên bông ẩm. Đến thứ Năm, mười mầm đậu nhỏ đã nhú lên, mỗi mầm cao một khác. Lan muốn vẽ một hình thôi mà cả lớp nhìn vào là biết các mầm cao bao nhiêu. Nhưng phần lớn chiều cao lại không phải số tự nhiên. Em thử nghĩ xem, Lan nên vẽ thế nào?

Biểu đồ chấm được dạy trong chương trình Toán của nhiều nước, chẳng hạn ở Mỹ. Học thêm phần này là một bước tiếp nối thú vị sau bài cộng, trừ phân số. Em đã biết so sánh, cộng và trừ phân số cùng mẫu số. Hôm nay, chính những điều ấy sẽ giúp em đọc các số đo có thật.

## Cùng khám phá

Lan đo mầm đậu bằng một chiếc thước chia theo inch. Trên thước, mỗi inch được chia thành $4$ phần bằng nhau, nên mỗi phần nhỏ dài $\dfrac{1}{4}$ inch. Khi ngọn mầm nằm giữa hai vạch, Lan đọc vạch ở gần hơn. Ta nói Lan đã đo **đến một phần tư inch gần nhất**.

Đây là chiều cao của mười mầm đậu, tính bằng inch:
$$\dfrac{3}{4},\ \dfrac{1}{4},\ 1,\ \dfrac{2}{4},\ \dfrac{3}{4},\ \dfrac{5}{4},\ \dfrac{2}{4},\ \dfrac{3}{4},\ \dfrac{6}{4},\ 1.$$

Nhìn một dãy số như thế, em khó thấy ngay điều gì. Vì vậy, Lan vẽ một trục số từ $0$ đến $\dfrac{6}{4}$, cứ mỗi một phần tư inch lại có một vạch. Với mỗi mầm, Lan chấm một chấm phía trên vạch ghi chiều cao của nó. Nếu hai mầm cao bằng nhau, chấm sau nằm ngay trên chấm trước.

:::diagram Biểu đồ chấm: chiều cao của $10$ mầm đậu (inch)
alt: Trục số có các vạch 0, 1/4, 2/4, 3/4, 1, 5/4 và 6/4. Trên vạch 1/4 có 1 chấm, trên 2/4 có 2 chấm, trên 3/4 có 3 chấm, trên 1 có 2 chấm, trên 5/4 có 1 chấm và trên 6/4 có 1 chấm. Trên vạch 0 không có chấm nào.
point L0 -0.6,0 ""
point L1 7.8,0 ""
segment L0 L1
point T0a 0.0,-0.12 ""
point T0b 0.0,0.12 ""
segment T0a T0b
label 0.0,-0.55 "0"
point T1a 1.2,-0.12 ""
point T1b 1.2,0.12 ""
segment T1a T1b
label 1.2,-0.55 "1/4"
point D11 1.2,0.5 " "
point T2a 2.4,-0.12 ""
point T2b 2.4,0.12 ""
segment T2a T2b
label 2.4,-0.55 "2/4"
point D21 2.4,0.5 " "
point D22 2.4,1.0 " "
point T3a 3.6,-0.12 ""
point T3b 3.6,0.12 ""
segment T3a T3b
label 3.6,-0.55 "3/4"
point D31 3.6,0.5 " "
point D32 3.6,1.0 " "
point D33 3.6,1.5 " "
point T4a 4.8,-0.12 ""
point T4b 4.8,0.12 ""
segment T4a T4b
label 4.8,-0.55 "1"
point D41 4.8,0.5 " "
point D42 4.8,1.0 " "
point T5a 6.0,-0.12 ""
point T5b 6.0,0.12 ""
segment T5a T5b
label 6.0,-0.55 "5/4"
point D51 6.0,0.5 " "
point T6a 7.2,-0.12 ""
point T6b 7.2,0.12 ""
segment T6a T6b
label 7.2,-0.55 "6/4"
point D61 7.2,0.5 " "
:::

Bây giờ, chỉ cần nhìn là em thấy ngay câu chuyện. Cột chấm cao nhất nằm trên vạch $\dfrac{3}{4}$, nên chiều cao $\dfrac{3}{4}$ inch gặp nhiều nhất. Trên vạch $0$ không có chấm nào, vì hạt nào cũng đã nảy mầm. Em để ý thêm: $1$ cũng chính là $\dfrac{4}{4}$, còn $\dfrac{2}{4}$ bằng $\dfrac{1}{2}$.

:::definition Biểu đồ chấm
**Biểu đồ chấm** biểu diễn số liệu trên một trục số. Các vạch trên trục cách đều nhau và có đủ mọi giá trị có thể có. Mỗi số đo được biểu diễn bằng một chấm (có sách dùng dấu ×) đặt phía trên giá trị của nó.
:::

Vì sao biểu đồ chấm lại dễ đọc như vậy? Vì trục số giữ các giá trị theo thứ tự, từ bé đến lớn. Còn độ cao của mỗi cột chấm cho biết giá trị đó gặp bao nhiêu lần. Nhờ thế, chỉ một lần nhìn, em đã thấy số đo bé nhất, lớn nhất và số đo gặp nhiều nhất.

## Ví dụ

Trước hết, mình cùng tự vẽ một biểu đồ chấm từ một dãy số đo.

:::example Vẽ biểu đồ chấm độ dài vỏ ốc
Trên bãi biển, Minh đo $8$ vỏ ốc nhỏ đến nửa xăng-ti-mét gần nhất. Độ dài các vỏ ốc, tính bằng xăng-ti-mét, là:
$$1,\ \dfrac{3}{2},\ 2,\ \dfrac{3}{2},\ 2,\ \dfrac{5}{2},\ 2,\ 3.$$
Vẽ biểu đồ chấm biểu diễn các độ dài đó.

**Lời giải.** Các độ dài tăng theo từng nửa xăng-ti-mét, nên ta chia trục số thành các vạch cách nhau $\dfrac{1}{2}$ cm. Để cùng mẫu số, ta viết các số tự nhiên thành phân số có mẫu số $2$: $1=\dfrac{2}{2}$, $2=\dfrac{4}{2}$, $3=\dfrac{6}{2}$.

Tiếp theo, ta đếm số vỏ ốc ứng với mỗi độ dài:
- $1$ cm: $1$ vỏ ốc;
- $\dfrac{3}{2}$ cm: $2$ vỏ ốc;
- $2$ cm: $3$ vỏ ốc;
- $\dfrac{5}{2}$ cm: $1$ vỏ ốc;
- $3$ cm: $1$ vỏ ốc.

Ta có $1+2+3+1+1=8$, đúng bằng số vỏ ốc, nên không sót độ dài nào. Ta vẽ các vạch từ $\dfrac{1}{2}$ đến $3$ rồi chấm lên trên, như biểu đồ dưới đây.
:::

:::diagram Biểu đồ chấm: độ dài của $8$ vỏ ốc (cm)
alt: Trục số có các vạch 1/2, 1, 3/2, 2, 5/2 và 3. Trên vạch 1/2 không có chấm, trên 1 có 1 chấm, trên 3/2 có 2 chấm, trên 2 có 3 chấm, trên 5/2 có 1 chấm và trên 3 có 1 chấm.
point L0 -0.6,0 ""
point L1 6.6,0 ""
segment L0 L1
point T0a 0.0,-0.12 ""
point T0b 0.0,0.12 ""
segment T0a T0b
label 0.0,-0.55 "1/2"
point T1a 1.2,-0.12 ""
point T1b 1.2,0.12 ""
segment T1a T1b
label 1.2,-0.55 "1"
point D11 1.2,0.5 " "
point T2a 2.4,-0.12 ""
point T2b 2.4,0.12 ""
segment T2a T2b
label 2.4,-0.55 "3/2"
point D21 2.4,0.5 " "
point D22 2.4,1.0 " "
point T3a 3.6,-0.12 ""
point T3b 3.6,0.12 ""
segment T3a T3b
label 3.6,-0.55 "2"
point D31 3.6,0.5 " "
point D32 3.6,1.0 " "
point D33 3.6,1.5 " "
point T4a 4.8,-0.12 ""
point T4b 4.8,0.12 ""
segment T4a T4b
label 4.8,-0.55 "5/2"
point D41 4.8,0.5 " "
point T5a 6.0,-0.12 ""
point T5b 6.0,0.12 ""
segment T5a T5b
label 6.0,-0.55 "3"
point D51 6.0,0.5 " "
:::

Vạch $\dfrac{1}{2}$ không có chấm nào, và điều đó hoàn toàn bình thường. Vạch trống cho em biết không có vỏ ốc nào dài đúng bằng số đo ấy.

Bây giờ, ta thử đọc một biểu đồ chấm và trả lời câu hỏi.

:::example Đọc biểu đồ chấm của mầm đậu
Em dùng biểu đồ chấm của $10$ mầm đậu ở trên.
a) Có bao nhiêu mầm cao từ $1$ inch trở lên?
b) Mầm cao nhất cao hơn mầm thấp nhất bao nhiêu inch?

**Lời giải.** a) "Từ $1$ inch trở lên" nghĩa là cao $1$ inch hoặc hơn. Ta đếm các chấm trên các vạch $1$, $\dfrac{5}{4}$ và $\dfrac{6}{4}$:
$$2+1+1=4.$$
Vậy có $4$ mầm cao từ $1$ inch trở lên.

b) Chấm xa nhất bên phải nằm trên vạch $\dfrac{6}{4}$, chấm xa nhất bên trái nằm trên vạch $\dfrac{1}{4}$. Ta trừ hai giá trị đó, chứ không trừ số chấm:
$$\dfrac{6}{4}-\dfrac{1}{4}=\dfrac{5}{4}\ \text{(inch)}.$$
Vậy mầm cao nhất cao hơn mầm thấp nhất $\dfrac{5}{4}$ inch.
:::

Một cột chấm trên cùng một vạch là một nhóm số đo bằng nhau. Muốn tìm tổng của chúng, ta cộng cùng một phân số nhiều lần.

:::example Xếp nối tiếp những đoạn bằng nhau
Lan cắt $3$ mầm cao $\dfrac{3}{4}$ inch rồi đặt nối tiếp nhau thành một hàng. Hàng mầm đậu đó dài bao nhiêu inch?

**Lời giải.** Trên vạch $\dfrac{3}{4}$ có $3$ chấm, nên ta cộng $\dfrac{3}{4}$ ba lần. Các phân số có cùng mẫu số, nên ta cộng các tử số và giữ nguyên mẫu số:
$$\dfrac{3}{4}+\dfrac{3}{4}+\dfrac{3}{4}=\dfrac{3+3+3}{4}=\dfrac{9}{4}\ \text{(inch)}.$$
Vậy hàng mầm đậu dài $\dfrac{9}{4}$ inch.

**Kiểm tra.** Vì $\dfrac{8}{4}=2$ nên $\dfrac{9}{4}$ inch dài hơn $2$ inch một chút. Ba đoạn, mỗi đoạn gần $1$ inch, nối lại thì dài hơn $2$ inch một chút là hợp lí.
:::

Ở Mỹ, lượng mưa được đo bằng inch, và người ta hay ghi lượng mưa bằng biểu đồ chấm.

:::example Lượng mưa trong mười ngày
Câu lạc bộ thời tiết của một trường học ở Mỹ ghi lượng mưa mỗi ngày trong $10$ ngày. Các bạn đo đến một phần tư inch gần nhất. Biểu đồ chấm của các bạn ở ngay dưới đây. Tính tổng lượng mưa của những ngày mưa $\dfrac{1}{4}$ inch và những ngày mưa $\dfrac{2}{4}$ inch.

**Lời giải.**

*Hiểu đề.* Ta cần hai nhóm ngày: các ngày mưa $\dfrac{1}{4}$ inch và các ngày mưa $\dfrac{2}{4}$ inch. Sau đó, ta cộng hết lượng mưa của các ngày ấy.

*Tìm cách giải.* Đếm số chấm trên mỗi vạch. Mỗi chấm thì cộng phân số đó một lần.

*Giải.* Trên vạch $\dfrac{1}{4}$ có $4$ chấm, trên vạch $\dfrac{2}{4}$ có $2$ chấm. Lượng mưa của các ngày đó là:
$$\dfrac{1}{4}+\dfrac{1}{4}+\dfrac{1}{4}+\dfrac{1}{4}+\dfrac{2}{4}+\dfrac{2}{4}=\dfrac{1+1+1+1+2+2}{4}=\dfrac{8}{4}=2\ \text{(inch)}.$$

*Nhìn lại.* Em có thể đếm theo từng phần tư: nhóm đầu có $4$ phần tư, nhóm sau có $2+2=4$ phần tư. Tất cả là $8$ phần tư, tức là $2$ inch. Hai cách cho cùng một kết quả.

Vậy tổng lượng mưa của những ngày đó là $2$ inch.
:::

:::diagram Biểu đồ chấm: lượng mưa trong $10$ ngày (inch)
alt: Trục số có các vạch 0, 1/4, 2/4, 3/4 và 1. Trên vạch 0 có 3 chấm, trên 1/4 có 4 chấm, trên 2/4 có 2 chấm, trên 3/4 có 1 chấm và trên 1 không có chấm nào.
point L0 -0.6,0 ""
point L1 5.4,0 ""
segment L0 L1
point T0a 0.0,-0.12 ""
point T0b 0.0,0.12 ""
segment T0a T0b
label 0.0,-0.55 "0"
point D01 0.0,0.5 " "
point D02 0.0,1.0 " "
point D03 0.0,1.5 " "
point T1a 1.2,-0.12 ""
point T1b 1.2,0.12 ""
segment T1a T1b
label 1.2,-0.55 "1/4"
point D11 1.2,0.5 " "
point D12 1.2,1.0 " "
point D13 1.2,1.5 " "
point D14 1.2,2.0 " "
point T2a 2.4,-0.12 ""
point T2b 2.4,0.12 ""
segment T2a T2b
label 2.4,-0.55 "2/4"
point D21 2.4,0.5 " "
point D22 2.4,1.0 " "
point T3a 3.6,-0.12 ""
point T3b 3.6,0.12 ""
segment T3a T3b
label 3.6,-0.55 "3/4"
point D31 3.6,0.5 " "
point T4a 4.8,-0.12 ""
point T4b 4.8,0.12 ""
segment T4a T4b
label 4.8,-0.55 "1"
:::

:::warning Những lỗi em hay gặp
- **Lấy số chấm trừ cho nhau.** **Dòng sai** "Cột cao nhất có $3$ chấm, cột thấp nhất có $1$ chấm, nên chênh lệch chiều cao là $2$." **Vì sao?** Số chấm chỉ cho biết có bao nhiêu mầm. Chiều cao là giá trị ghi dưới trục số. **Sửa lại** cao nhất trừ thấp nhất là $\dfrac{6}{4}-\dfrac{1}{4}=\dfrac{5}{4}$ inch.
- **Cộng cả mẫu số.** **Dòng sai** $\dfrac{3}{4}+\dfrac{3}{4}=\dfrac{6}{8}$. **Vì sao?** Các phần vẫn là phần tư inch, gộp lại không biến thành phần tám. **Sửa lại** $\dfrac{3}{4}+\dfrac{3}{4}=\dfrac{6}{4}$.
- **Bỏ vạch trống hoặc chia vạch không đều.** Mỗi phần tư (hay mỗi nửa) cần có vạch riêng, cách đều nhau, kể cả khi không có chấm nào. Nếu không, hình sẽ kéo dài chỗ này, bóp ngắn chỗ kia.
:::

## Thuật ngữ

:::terms
- biểu đồ chấm | line plot
- trục số | number line
- vạch chia | mark
- số đo | measurement
- làm tròn đến nửa đơn vị gần nhất | to the nearest half
- làm tròn đến một phần tư đơn vị gần nhất | to the nearest quarter
- inch | inch
- dữ liệu | data
- giá trị xuất hiện nhiều nhất | most common value
- mẫu số | denominator
:::

## Tóm tắt

- Đo đến một phần tư gần nhất: em đọc vạch phần tư gần đầu vật nhất.
- Biểu đồ chấm là trục số có các vạch cách đều, mỗi số đo là một chấm trên giá trị của nó.
- Số chấm bằng số các số đo; cột chấm cao nhất cho biết giá trị gặp nhiều nhất.
- Dài nhất trừ ngắn nhất: lấy giá trị dưới chấm xa nhất bên phải trừ giá trị dưới chấm xa nhất bên trái.
- Tổng các độ dài bằng nhau: mỗi chấm cộng phân số đó một lần, cộng tử số và giữ nguyên mẫu số.

Quay lại những mầm đậu của Lan: chỉ một biểu đồ chấm đã cho thấy cả mười chiều cao. Vài phép cộng, trừ phân số nhỏ là trả lời được mọi câu hỏi. Lần sau, khi đo một thứ gì đó nhiều lần, em thử ghi kết quả lên biểu đồ chấm nhé. Em sẽ thấy ngay điều gì nổi bật.

## Luyện tập

Em thử tự làm từng bài trên giấy nháp trước nhé. Một biểu đồ chấm tự vẽ, dù còn nguệch ngoạc, cũng giúp em hiểu lời giải nhanh hơn.

:::exercise
Một lớp đo $10$ con bọ cánh cứng đến một phần tư inch gần nhất. Bảng cho biết số chấm trên mỗi vạch của biểu đồ chấm.

| Độ dài (inch) | $\dfrac{1}{4}$ | $\dfrac{2}{4}$ | $\dfrac{3}{4}$ | $1$ |
|---|---|---|---|---|
| Số chấm | $2$ | $3$ | $4$ | $1$ |

a) Kiểm tra xem biểu đồ có đủ $10$ con bọ không.
b) Độ dài nào gặp nhiều nhất?

::hint
**Kiến thức:** mỗi chấm là một con bọ; độ dài gặp nhiều nhất có nhiều chấm nhất.

**Gợi ý các bước:**
1. Cộng số chấm trên các vạch.
2. Tìm vạch có nhiều chấm nhất.

::solution
Mỗi chấm trên biểu đồ ứng với một con bọ.

a) Tổng số chấm là:
$$2+3+4+1=10.$$
Vậy biểu đồ có đủ $10$ con bọ.

b) Vạch $\dfrac{3}{4}$ có $4$ chấm, nhiều hơn mọi vạch khác.

Vậy độ dài gặp nhiều nhất là $\dfrac{3}{4}$ inch.

**Đáp số.** a) $10$ con bọ; b) $\dfrac{3}{4}$ inch.
:::

:::exercise
Em dùng số liệu về bọ cánh cứng ở bài trước. Con bọ dài nhất dài hơn con bọ ngắn nhất bao nhiêu inch?

::hint
**Kiến thức:** dài nhất trừ ngắn nhất là trừ các giá trị trên trục số, không trừ số chấm.

**Gợi ý các bước:**
1. Tìm giá trị bé nhất và lớn nhất có chấm.
2. Viết $1$ thành phân số có mẫu số $4$ rồi trừ.

::solution
Giá trị bé nhất có chấm là $\dfrac{1}{4}$ inch, giá trị lớn nhất có chấm là $1$ inch.

Ta viết $1=\dfrac{4}{4}$. Khi đó:
$$\dfrac{4}{4}-\dfrac{1}{4}=\dfrac{3}{4}\ \text{(inch)}.$$

Vậy con bọ dài nhất dài hơn con bọ ngắn nhất $\dfrac{3}{4}$ inch.

**Đáp số.** $\dfrac{3}{4}$ inch.
:::

:::exercise
Huy đo $7$ mẩu phấn đến nửa xăng-ti-mét gần nhất. Độ dài các mẩu phấn, tính bằng xăng-ti-mét, là:
$$3,\ \dfrac{5}{2},\ 3,\ \dfrac{7}{2},\ 3,\ 4,\ \dfrac{5}{2}.$$
a) Lập bảng cho biết số chấm trên mỗi vạch, từ vạch $\dfrac{5}{2}$ đến vạch $4$.
b) Có bao nhiêu mẩu phấn ngắn hơn $3$ cm?

::hint
**Kiến thức:** mỗi mẩu phấn là một chấm; các vạch cách nhau một nửa xăng-ti-mét.

**Gợi ý các bước:**
1. Viết các vạch $\dfrac{5}{2}$, $3$, $\dfrac{7}{2}$, $4$ rồi đếm số mẩu phấn ở mỗi vạch.
2. Kiểm tra tổng số chấm có bằng $7$ không.

::solution
Các vạch tăng theo từng nửa xăng-ti-mét: $\dfrac{5}{2}$, $3=\dfrac{6}{2}$, $\dfrac{7}{2}$, $4=\dfrac{8}{2}$.

a) Ta đếm số mẩu phấn ứng với mỗi độ dài:

| Độ dài (cm) | $\dfrac{5}{2}$ | $3$ | $\dfrac{7}{2}$ | $4$ |
|---|---|---|---|---|
| Số chấm | $2$ | $3$ | $1$ | $1$ |

Ta có $2+3+1+1=7$, đúng bằng số mẩu phấn.

b) Độ dài ngắn hơn $3$ cm chỉ có $\dfrac{5}{2}$ cm, và vạch này có $2$ chấm.

Vậy có $2$ mẩu phấn ngắn hơn $3$ cm.

**Đáp số.** a) Xem bảng; b) $2$ mẩu phấn.
:::

:::exercise
Em lại dùng số liệu về bọ cánh cứng. Bốn con bọ cùng dài $\dfrac{3}{4}$ inch bò nối đuôi nhau thành một hàng. Hàng bọ đó dài bao nhiêu inch?

::hint
**Kiến thức:** mỗi con bọ thì cộng phân số đó một lần.

**Gợi ý các bước:**
1. Cộng $\dfrac{3}{4}$ bốn lần.
2. Cộng các tử số và giữ nguyên mẫu số.

::solution
Có $4$ con bọ, mỗi con dài $\dfrac{3}{4}$ inch, nên ta cộng $\dfrac{3}{4}$ bốn lần:
$$\dfrac{3}{4}+\dfrac{3}{4}+\dfrac{3}{4}+\dfrac{3}{4}=\dfrac{3+3+3+3}{4}=\dfrac{12}{4}=3\ \text{(inch)}.$$

Vậy hàng bọ dài $3$ inch.

**Đáp số.** $3$ inch.
:::

:::exercise
Trên một biểu đồ chấm có $3$ mầm đậu cao $\dfrac{2}{4}$ inch. Nam tính tổng chiều cao là $\dfrac{2}{4}+\dfrac{2}{4}+\dfrac{2}{4}=\dfrac{6}{12}$ inch. Bạn Nam sai ở đâu? Em hãy tính lại cho đúng.

::hint
**Kiến thức:** cộng các phân số cùng mẫu số thì cộng các tử số và giữ nguyên mẫu số.

**Gợi ý các bước:**
1. Xem Nam đã làm gì với các mẫu số.
2. Cộng lại cho đúng.

::solution
Nam đã cộng cả các mẫu số: $4+4+4=12$. Như vậy là sai, vì các phần vẫn là phần tư inch.

Cộng đúng thì ta giữ nguyên mẫu số $4$:
$$\dfrac{2}{4}+\dfrac{2}{4}+\dfrac{2}{4}=\dfrac{2+2+2}{4}=\dfrac{6}{4}\ \text{(inch)}.$$

**Kiểm tra.** $\dfrac{6}{12}$ chỉ là nửa inch, bằng chiều cao của đúng một mầm. Đó không thể là tổng chiều cao của ba mầm.

Vậy Nam sai vì đã cộng cả mẫu số; tổng chiều cao đúng là $\dfrac{6}{4}$ inch.

**Đáp số.** $\dfrac{6}{4}$ inch.
:::

:::exercise
Một gia đình ở bang Texas (Mỹ) ghi lượng mưa trong $8$ ngày, đo đến một phần tư inch gần nhất. Trên biểu đồ chấm, vạch $0$ có $2$ chấm, vạch $\dfrac{1}{4}$ có $3$ chấm, vạch $\dfrac{2}{4}$ có $2$ chấm và vạch $1$ có $1$ chấm.
a) Có bao nhiêu ngày trời mưa?
b) Tính tổng lượng mưa trong $8$ ngày.

::hint
**Kiến thức:** chấm trên vạch $0$ là ngày không mưa; tổng lượng mưa là tổng các giá trị, mỗi chấm một lần.

**Gợi ý các bước:**
1. Đếm các chấm không nằm trên vạch $0$.
2. Viết $1=\dfrac{4}{4}$ rồi cộng lượng mưa của các ngày mưa.

::solution
Bài giải

a) $2$ chấm trên vạch $0$ là hai ngày không mưa. Số ngày trời mưa là:
$$3+2+1=6\ \text{(ngày)}$$

b) Những ngày không mưa không làm tăng tổng lượng mưa. Ta viết $1=\dfrac{4}{4}$ rồi cộng lượng mưa của $6$ ngày mưa:
$$\dfrac{1}{4}+\dfrac{1}{4}+\dfrac{1}{4}+\dfrac{2}{4}+\dfrac{2}{4}+\dfrac{4}{4}=\dfrac{1+1+1+2+2+4}{4}=\dfrac{11}{4}\ \text{(inch)}$$

Vậy có $6$ ngày trời mưa, và tổng lượng mưa trong $8$ ngày là $\dfrac{11}{4}$ inch.

**Đáp số.** a) $6$ ngày; b) $\dfrac{11}{4}$ inch.
:::

:::exercise
Em hãy nhớ lại bài [cộng, trừ phân số](lesson:g4-adding-fractions). Trên biểu đồ chấm về chiều cao mầm đậu, có một chấm trên vạch $\dfrac{5}{4}$ và một chấm trên vạch $\dfrac{3}{4}$. Mầm nào cao hơn và cao hơn bao nhiêu inch? Em rút gọn kết quả nhé.

::hint
**Kiến thức:** hai phân số cùng mẫu số, phân số nào có tử số lớn hơn thì lớn hơn; muốn tìm hiệu, ta trừ các tử số.

**Gợi ý các bước:**
1. So sánh $\dfrac{5}{4}$ và $\dfrac{3}{4}$.
2. Trừ rồi rút gọn.

::solution
Hai phân số có cùng mẫu số và $5>3$, nên $\dfrac{5}{4}>\dfrac{3}{4}$. Vậy mầm cao $\dfrac{5}{4}$ inch cao hơn.

Mầm đó cao hơn mầm kia:
$$\dfrac{5}{4}-\dfrac{3}{4}=\dfrac{2}{4}=\dfrac{1}{2}\ \text{(inch)}.$$

Vậy mầm cao $\dfrac{5}{4}$ inch cao hơn, và cao hơn $\dfrac{1}{2}$ inch.

**Đáp số.** Mầm cao $\dfrac{5}{4}$ inch, cao hơn $\dfrac{1}{2}$ inch.
:::

:::exercise Thử thách
Mai đo $5$ vỏ lạc đến nửa xăng-ti-mét gần nhất. Tổng độ dài của $5$ vỏ lạc là $\dfrac{25}{2}$ cm. Biểu đồ chấm của Mai chỉ có $4$ chấm, ở các vạch $2$, $\dfrac{5}{2}$, $\dfrac{5}{2}$ và $3$, vì Mai quên mất một vỏ. Chấm còn thiếu phải đặt trên vạch nào?

::hint
**Kiến thức:** độ dài còn thiếu bằng tổng độ dài trừ đi tổng các độ dài đã biết.

**Gợi ý các bước:**
1. Viết $2$ và $3$ thành phân số có mẫu số $2$, rồi cộng bốn độ dài đã biết.
2. Lấy $\dfrac{25}{2}$ trừ đi tổng đó.

::solution
Bài giải

Ta viết các số tự nhiên thành phân số có mẫu số $2$: $2=\dfrac{4}{2}$ và $3=\dfrac{6}{2}$.

Tổng độ dài của bốn vỏ lạc đã biết là:
$$\dfrac{4}{2}+\dfrac{5}{2}+\dfrac{5}{2}+\dfrac{6}{2}=\dfrac{20}{2}\ \text{(cm)}$$

Độ dài của vỏ lạc còn thiếu là:
$$\dfrac{25}{2}-\dfrac{20}{2}=\dfrac{5}{2}\ \text{(cm)}$$

**Thử lại.** $\dfrac{20}{2}+\dfrac{5}{2}=\dfrac{25}{2}$. Đúng.

Vậy chấm còn thiếu phải đặt trên vạch $\dfrac{5}{2}$; khi đó vạch này có $3$ chấm.

**Đáp số.** Vạch $\dfrac{5}{2}$ cm.
:::

## Kiểm tra mini

:::quiz
::mc NB
Trên biểu đồ chấm, mỗi chấm biểu diễn
A. một số đo.
B. một vạch trên trục số.
C. giá trị lớn nhất.
D. tổng của tất cả các số đo.
::key A
Mỗi số đo được chấm một chấm trên giá trị của nó. Phương án B nhầm chấm với vạch.

::mc TH
Các độ dài $\dfrac{1}{4}$, $\dfrac{3}{4}$, $\dfrac{3}{4}$, $\dfrac{2}{4}$ (inch) được biểu diễn trên biểu đồ chấm. Trên vạch $\dfrac{3}{4}$ có bao nhiêu chấm?
A. $1$.
B. $3$.
C. $2$.
D. $4$.
::key C
Giá trị $\dfrac{3}{4}$ xuất hiện hai lần trong dãy. Phương án D là đếm tất cả các số đo.

::mc TH
Trên một biểu đồ chấm, độ dài lớn nhất là $\dfrac{5}{4}$ inch, độ dài bé nhất là $\dfrac{2}{4}$ inch. Độ dài lớn nhất hơn độ dài bé nhất bao nhiêu?
A. $\dfrac{7}{4}$ inch.
B. $\dfrac{3}{8}$ inch.
C. $\dfrac{7}{8}$ inch.
D. $\dfrac{3}{4}$ inch.
::key D
$\dfrac{5}{4}-\dfrac{2}{4}=\dfrac{3}{4}$. Phương án A là cộng thay vì trừ, C là cộng cả tử số lẫn mẫu số.

::mc VD
Hai đoạn dây, mỗi đoạn dài $\dfrac{3}{4}$ inch, được đặt nối tiếp nhau. Cả hai đoạn dài bao nhiêu?
A. $\dfrac{6}{8}$ inch.
B. $\dfrac{6}{4}$ inch.
C. $\dfrac{3}{4}$ inch.
D. $\dfrac{9}{4}$ inch.
::key B
$\dfrac{3}{4}+\dfrac{3}{4}=\dfrac{6}{4}$. Phương án A là cộng cả mẫu số.

::tf NB TH TH VD
Biểu đồ chấm về độ dài các mẩu bút sáp (cm) có $1$ chấm trên vạch $\dfrac{1}{2}$, $3$ chấm trên vạch $1$ và $2$ chấm trên vạch $\dfrac{3}{2}$.
a) Biểu đồ biểu diễn $3$ mẩu bút sáp.
b) Độ dài gặp nhiều nhất là $1$ cm.
c) Mẩu dài nhất dài hơn mẩu ngắn nhất $1$ cm.
d) Tổng độ dài các mẩu dài $\dfrac{3}{2}$ cm là $\dfrac{3}{4}$ cm.
::key S Đ Đ S
a) Sai: có $1+3+2=6$ chấm, tức là $6$ mẩu. b) Đúng: vạch $1$ có nhiều chấm nhất. c) Đúng: $\dfrac{3}{2}-\dfrac{1}{2}=\dfrac{2}{2}=1$. d) Sai: $\dfrac{3}{2}+\dfrac{3}{2}=\dfrac{6}{2}=3$ cm.

::sa TH
Biểu đồ chấm về độ dài những chiếc lá có $2$, $4$, $1$ và $3$ chấm trên bốn vạch. Có bao nhiêu chiếc lá đã được đo?
::key 10
Mỗi chấm là một chiếc lá: $2+4+1+3=10$.

::sa VD
Trong một cuộc đua ốc sên, $2$ chú ốc mỗi chú bò được $\dfrac{2}{4}$ inch, $3$ chú ốc mỗi chú bò được $\dfrac{3}{4}$ inch. Cả năm chú bò được tất cả $\dfrac{?}{4}$ inch. Số nào thay cho dấu hỏi?
::key 13
$\dfrac{2}{4}+\dfrac{2}{4}+\dfrac{3}{4}+\dfrac{3}{4}+\dfrac{3}{4}=\dfrac{13}{4}$, nên số cần điền là $13$.
:::
