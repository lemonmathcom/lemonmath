---
title: Mẫu thống kê và ước lượng tham số
description: Mẫu ngẫu nhiên, trung bình và phương sai mẫu, ước lượng điểm không chệch, khoảng tin cậy cho trung bình và tỉ lệ, và cách chọn cỡ mẫu.
minutes: 60
---

:::goals
- Tính trung bình mẫu, phương sai mẫu hiệu chỉnh và độ lệch chuẩn mẫu từ số liệu thô hoặc bảng tần số.
- Hiểu ước lượng điểm, tính không chệch, và vì sao phương sai mẫu chia cho $n-1$.
- Lập khoảng tin cậy cho trung bình (khi biết và chưa biết $\sigma$) và cho tỉ lệ.
- Chọn cỡ mẫu để đạt độ chính xác mong muốn.
:::

Đến đây, ta luôn biết trước phân phối và tính xác suất của kết quả. Thống kê đi theo chiều ngược lại: ta chỉ có **dữ liệu**, và muốn suy ra điều gì đó về tổng thể chưa biết. Một nhà máy cân $50$ gói mì để biết khối lượng trung bình của hàng triệu gói; một cuộc khảo sát $400$ sinh viên để biết tỉ lệ đi làm thêm của cả trường.

Câu trả lời của thống kê không bao giờ là một con số chắc chắn, mà là một con số kèm theo **độ tin cậy**: "khối lượng trung bình nằm trong khoảng $(74{,}6;75{,}4)$ gam với độ tin cậy $95\%$". Bài này dạy bạn cách lập những khoảng như vậy, và quan trọng không kém, cách hiểu đúng chúng.

:::note Bài này trong đề cương
Ứng với chương 4 (mẫu ngẫu nhiên và các đặc trưng mẫu) và chương 5 (ước lượng tham số) của học phần Xác suất thống kê; ở MIT thuộc 18.05.
:::

## Mẫu ngẫu nhiên và các đặc trưng mẫu

**Tổng thể** là toàn bộ các đối tượng ta quan tâm; một đặc tính số của chúng được mô tả bởi biến ngẫu nhiên $X$ với kì vọng $\mu$ và phương sai $\sigma^2$ chưa biết. Một **mẫu ngẫu nhiên cỡ $n$** là $n$ quan sát độc lập $X_1,\dots,X_n$, cùng phân phối với $X$.

Từ mẫu, ta tính các **đặc trưng mẫu**:
$$\overline{x}=\frac1n\sum_{i=1}^nx_i,\qquad s^2=\frac1{n-1}\sum_{i=1}^n(x_i-\overline{x})^2,\qquad s=\sqrt{s^2}.$$
$s^2$ gọi là **phương sai mẫu hiệu chỉnh**. Khi dữ liệu cho dạng bảng tần số (giá trị $x_i$ xuất hiện $n_i$ lần), ta dùng
$$\overline{x}=\frac1n\sum n_ix_i,\qquad s^2=\frac{n}{n-1}\left(\overline{x^2}-\overline{x}^2\right),\quad\overline{x^2}=\frac1n\sum n_ix_i^2.$$
Hầu hết máy tính cầm tay đều có chế độ thống kê tính sẵn $\overline{x}$ và $s$ (thường kí hiệu $s_x$ hoặc $\sigma_{n-1}$). Bạn hãy luyện dùng thành thạo, vì nó tiết kiệm rất nhiều thời gian trong phòng thi.

:::example Tính đặc trưng mẫu từ bảng tần số
Khảo sát số giờ tự học mỗi tuần của $50$ sinh viên, được bảng:

| Số giờ $x_i$ | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|
| Số sinh viên $n_i$ | $5$ | $15$ | $20$ | $10$ |

Tính $\overline{x}$ và $s$.

**Lời giải.**
$$\overline{x}=\frac{2\cdot5+4\cdot15+6\cdot20+8\cdot10}{50}=\frac{270}{50}=5{,}4.$$
$$\overline{x^2}=\frac{4\cdot5+16\cdot15+36\cdot20+64\cdot10}{50}=\frac{1620}{50}=32{,}4.$$
Do đó $s^2=\frac{50}{49}\left(32{,}4-5{,}4^2\right)=\frac{50}{49}\cdot3{,}24\approx3{,}306$ và $s\approx1{,}82$.

Vậy trung bình mẫu là $5{,}4$ giờ, độ lệch chuẩn mẫu khoảng $1{,}82$ giờ.
:::

## Ước lượng điểm

Một **ước lượng điểm** dùng một con số tính từ mẫu để đoán tham số chưa biết. Ước lượng $\hat\theta$ gọi là **không chệch** nếu $E\left(\hat\theta\right)=\theta$: trung bình qua mọi mẫu có thể, nó đúng bằng tham số cần ước lượng.

- $\overline{X}$ là ước lượng không chệch của $\mu$.
- Tần suất mẫu $f=\frac mn$ là ước lượng không chệch của tỉ lệ tổng thể $p$.
- $S^2$ (chia cho $n-1$) là ước lượng không chệch của $\sigma^2$.

Vì sao chia cho $n-1$ mà không phải $n$? Vì các độ lệch được đo quanh $\overline{x}$, chính là điểm làm tổng bình phương độ lệch nhỏ nhất. Do đó tổng ấy luôn hơi nhỏ hơn tổng độ lệch quanh $\mu$ thật, và chia cho $n-1$ bù lại đúng phần thiếu hụt. Bài thử thách cuối bài sẽ chứng minh điều này.

## Khoảng tin cậy cho trung bình

Ước lượng điểm không cho biết sai số bao nhiêu. **Khoảng tin cậy** với độ tin cậy $\gamma$ (thường $95\%$) là một khoảng $(\overline{x}-\varepsilon;\overline{x}+\varepsilon)$ được lập theo một quy tắc mà, nếu lặp lại việc lấy mẫu nhiều lần, có $\gamma$ phần trăm số khoảng chứa $\mu$. Đại lượng $\varepsilon$ gọi là **độ chính xác** (hay sai số) của ước lượng.

**Trường hợp đã biết $\sigma$** (hoặc $n\geq30$, khi đó thay $\sigma$ bằng $s$):
$$\varepsilon=z_{\alpha/2}\frac{\sigma}{\sqrt n},$$
với $\alpha=1-\gamma$ và $\Phi\left(z_{\alpha/2}\right)=1-\frac\alpha2$. Với $\gamma=95\%$, $z=1{,}96$; với $\gamma=99\%$, $z=2{,}576$; với $\gamma=90\%$, $z=1{,}645$.

**Trường hợp chưa biết $\sigma$, $n<30$, tổng thể chuẩn**: dùng phân phối Student với $n-1$ bậc tự do:
$$\varepsilon=t_{\alpha/2}(n-1)\frac{s}{\sqrt n}.$$
Phân phối Student giống phân phối chuẩn nhưng "đuôi dày" hơn, phản ánh việc ta phải ước lượng thêm $\sigma$. Khi $n$ lớn, nó gần như trùng phân phối chuẩn. Một số giá trị: $t_{0{,}025}(9)=2{,}262$; $t_{0{,}025}(15)=2{,}131$; $t_{0{,}025}(24)=2{,}064$.

:::graph Phân phối Student (nét đứt, $3$ bậc tự do) có đuôi dày hơn phân phối chuẩn tắc (nét liền), nên khoảng tin cậy rộng hơn
alt: Hai đường cong hình chuông cùng tâm tại 0; đường nét liền là mật độ chuẩn tắc cao khoảng 0,4, đường nét đứt là mật độ Student với 3 bậc tự do, thấp hơn ở giữa và cao hơn ở hai đuôi
x: -4..4
y: -0.02..0.45
plot: exp(-x^2/2)/sqrt(2*3.14159) ; -4..4
plot: 0.3676/((1+x^2/3)^2) ; -4..4 ; dashed
:::

:::example Khoảng tin cậy khi đã biết độ lệch chuẩn
Với $36$ sinh viên được khảo sát, số giờ tự học trung bình là $5{,}4$ giờ. Biết độ lệch chuẩn của tổng thể là $\sigma=2$ giờ. Lập khoảng tin cậy $95\%$ cho số giờ tự học trung bình của toàn trường.

**Lời giải.** $\varepsilon=1{,}96\cdot\frac2{\sqrt{36}}\approx0{,}653$. Khoảng tin cậy là
$$(5{,}4-0{,}653;\,5{,}4+0{,}653)\approx(4{,}75;\,6{,}05).$$
Vậy với độ tin cậy $95\%$, số giờ tự học trung bình của sinh viên toàn trường nằm trong khoảng từ $4{,}75$ đến $6{,}05$ giờ mỗi tuần.
:::

:::example Khoảng tin cậy với phân phối Student
Đo thời gian (phút) hoàn thành một bài lab của $16$ sinh viên, được $\overline{x}=20{,}5$ và $s=3{,}2$. Giả sử thời gian có phân phối chuẩn. Lập khoảng tin cậy $95\%$ cho thời gian trung bình.

**Lời giải.** $\sigma$ chưa biết, $n=16<30$, nên dùng Student với $15$ bậc tự do: $t_{0{,}025}(15)=2{,}131$. Do đó
$$\varepsilon=2{,}131\cdot\frac{3{,}2}{\sqrt{16}}=2{,}131\cdot0{,}8\approx1{,}70,$$
và khoảng tin cậy là $(18{,}80;\,22{,}20)$ phút.

Nếu dùng nhầm $z=1{,}96$, ta được khoảng $(18{,}93;22{,}07)$, hẹp hơn và quá lạc quan. Với mẫu nhỏ, sự khác biệt này đáng kể.
:::

## Khoảng tin cậy cho tỉ lệ và cỡ mẫu

Với mẫu lớn ($nf\geq5$ và $n(1-f)\geq5$), khoảng tin cậy cho tỉ lệ tổng thể $p$ là
$$f\pm z_{\alpha/2}\sqrt{\frac{f(1-f)}n}.$$
Để đạt độ chính xác $\varepsilon$, cần cỡ mẫu
$$n\geq\left(\frac{z_{\alpha/2}\,\sigma}\varepsilon\right)^2\ \text{(trung bình)},\qquad n\geq\frac{z_{\alpha/2}^2f(1-f)}{\varepsilon^2}\ \text{(tỉ lệ)}.$$
Khi chưa có thông tin về $f$, ta lấy trường hợp xấu nhất $f=\frac12$. Một quy luật quan trọng: muốn giảm sai số đi một nửa, phải tăng cỡ mẫu **gấp bốn**.

:::example Tỉ lệ sinh viên đi làm thêm
Khảo sát ngẫu nhiên $400$ sinh viên, có $120$ bạn đang đi làm thêm. Lập khoảng tin cậy $95\%$ cho tỉ lệ sinh viên đi làm thêm của toàn trường.

**Lời giải.** $f=\frac{120}{400}=0{,}3$. Do đó
$$\varepsilon=1{,}96\sqrt{\frac{0{,}3\cdot0{,}7}{400}}\approx1{,}96\cdot0{,}0229\approx0{,}045,$$
và khoảng tin cậy là $(0{,}255;\,0{,}345)$.

Vậy với độ tin cậy $95\%$, từ khoảng $25{,}5\%$ đến $34{,}5\%$ sinh viên toàn trường đi làm thêm. Đây chính là dạng câu "sai số $\pm4{,}5$ điểm phần trăm" mà bạn hay thấy trong các bản tin về thăm dò ý kiến.
:::

## Các dạng bài thường gặp trong đề thi

Câu ước lượng thường đi kèm một bảng số liệu và cho điểm ở cả phần tính toán lẫn phần chọn đúng công thức. Trước khi tính, bạn hãy trả lời ba câu hỏi: ước lượng trung bình hay tỉ lệ; đã biết $\sigma$ chưa; mẫu lớn hay nhỏ.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tính đặc trưng mẫu | bảng tần số | dùng máy tính chế độ thống kê; nhớ chia $n-1$ cho $s^2$ |
| Trung bình, biết $\sigma$ hoặc $n\geq30$ | "biết độ lệch chuẩn là...", mẫu lớn | $\overline{x}\pm z\frac{\sigma}{\sqrt n}$ (thay $\sigma$ bằng $s$ nếu chưa biết) |
| Trung bình, chưa biết $\sigma$, $n<30$ | mẫu nhỏ, "giả sử có phân phối chuẩn" | $\overline{x}\pm t(n-1)\frac s{\sqrt n}$ |
| Tỉ lệ | "tỉ lệ", "phần trăm", đếm số đối tượng có tính chất | $f\pm z\sqrt{\frac{f(1-f)}n}$ |
| Cỡ mẫu | "cần điều tra thêm bao nhiêu", "độ chính xác không quá" | giải bất phương trình theo $n$, làm tròn **lên** |
| Độ tin cậy | "với độ chính xác $\varepsilon$ thì độ tin cậy là bao nhiêu" | giải $z=\frac{\varepsilon\sqrt n}\sigma$, rồi $\gamma=2\Phi(z)-1$ |

:::example Khoảng tin cậy từ bảng số liệu (đề thi)
Với bảng số giờ tự học của $50$ sinh viên ở ví dụ bảng tần số, lập khoảng tin cậy $95\%$ cho số giờ tự học trung bình.

**Lời giải.** Đã có $\overline{x}=5{,}4$, $s\approx1{,}82$. Vì $n=50\geq30$, dùng phân phối chuẩn với $s$ thay cho $\sigma$:
$$\varepsilon=1{,}96\cdot\frac{1{,}82}{\sqrt{50}}\approx0{,}50.$$
Khoảng tin cậy là $(4{,}90;\,5{,}90)$ giờ.
:::

:::example Cần điều tra thêm bao nhiêu sinh viên (đề thi)
Với số liệu ở ví dụ trên, muốn độ chính xác của ước lượng không quá $0{,}3$ giờ với độ tin cậy $95\%$ thì cần khảo sát ít nhất bao nhiêu sinh viên? Cần khảo sát thêm bao nhiêu bạn?

**Lời giải.** Dùng $s\approx1{,}8$ làm ước lượng của $\sigma$:
$$n\geq\left(\frac{1{,}96\cdot1{,}8}{0{,}3}\right)^2\approx138{,}3.$$
Cần ít nhất $139$ sinh viên, tức khảo sát thêm $139-50=89$ bạn.

Để ý rằng muốn giảm sai số từ $0{,}5$ xuống $0{,}3$ (khoảng $1{,}7$ lần), cỡ mẫu phải tăng gần $2{,}8$ lần, đúng như quy luật sai số tỉ lệ với $\frac1{\sqrt n}$.
:::

## Thuật ngữ

:::terms
- tổng thể | population
- mẫu ngẫu nhiên | random sample
- trung bình mẫu | sample mean
- phương sai mẫu hiệu chỉnh | sample variance (unbiased)
- ước lượng điểm | point estimate
- ước lượng không chệch | unbiased estimator
- khoảng tin cậy | confidence interval
- độ tin cậy | confidence level
- độ chính xác | margin of error
- phân phối Student | Student's t-distribution
- bậc tự do | degrees of freedom
:::

## Tóm tắt

- $\overline{x}=\frac1n\sum x_i$, $s^2=\frac1{n-1}\sum(x_i-\overline{x})^2$; $\overline{X}$, $f$, $S^2$ là ước lượng không chệch.
- Trung bình: $\overline{x}\pm z\frac\sigma{\sqrt n}$ (biết $\sigma$ hoặc $n\geq30$); $\overline{x}\pm t(n-1)\frac s{\sqrt n}$ (mẫu nhỏ, chưa biết $\sigma$).
- Tỉ lệ: $f\pm z\sqrt{\frac{f(1-f)}n}$.
- Cỡ mẫu: $n\geq\left(\frac{z\sigma}\varepsilon\right)^2$; giảm sai số một nửa cần mẫu gấp bốn.

## Luyện tập

Khi trình bày khoảng tin cậy, bạn hãy kết luận bằng một câu đầy đủ có nhắc lại độ tin cậy và đơn vị. Giảng viên thường chấm điểm riêng cho câu kết luận này.

:::exercise
Một mẫu gồm các số liệu $8$; $10$; $7$; $9$; $11$; $9$. Tính trung bình mẫu, phương sai mẫu hiệu chỉnh và độ lệch chuẩn mẫu.

::hint
**Kiến thức:** $s^2$ chia cho $n-1$.

**Gợi ý các bước:**
1. Tính $\overline{x}$.
2. Tính tổng bình phương độ lệch rồi chia cho $5$.

::solution
$\overline{x}=\frac{54}6=9$. Các độ lệch: $-1$; $1$; $-2$; $0$; $2$; $0$, tổng bình phương $10$. Do đó $s^2=\frac{10}5=2$ và $s=\sqrt2\approx1{,}41$.

**Đáp số.** $9$; $2$; khoảng $1{,}41$.
:::

:::exercise
Khối lượng một loại sản phẩm có độ lệch chuẩn $\sigma=5$ g. Cân $25$ sản phẩm được khối lượng trung bình $48$ g. Lập khoảng tin cậy $95\%$ cho khối lượng trung bình.

::hint
**Kiến thức:** biết $\sigma$: $\varepsilon=1{,}96\frac\sigma{\sqrt n}$.

**Gợi ý các bước:**
1. $\frac5{\sqrt{25}}=1$.
2. $\varepsilon=1{,}96$.

::solution
Khoảng tin cậy là $(48-1{,}96;\,48+1{,}96)=(46{,}04;\,49{,}96)$ g.

**Đáp số.** $(46{,}04;\,49{,}96)$ g.
:::

:::exercise
Với số liệu của bài trên, lập khoảng tin cậy $99\%$. So sánh độ rộng với khoảng $95\%$.

::hint
**Kiến thức:** với độ tin cậy $99\%$, $z=2{,}576$.

**Gợi ý các bước:**
1. $\varepsilon=2{,}576\cdot1$.
2. So sánh hai độ rộng.

::solution
Khoảng tin cậy $99\%$ là $(45{,}42;\,50{,}58)$ g, rộng $5{,}15$ g so với $3{,}92$ g của khoảng $95\%$. Muốn chắc chắn hơn, ta phải chấp nhận một khoảng rộng hơn, tức kém chính xác hơn.

**Đáp số.** $(45{,}42;\,50{,}58)$ g; rộng hơn.
:::

:::exercise
Đo hàm lượng một chất trong $10$ mẫu nước, được $\overline{x}=4{,}2$ mg/l và $s=0{,}6$ mg/l. Giả sử hàm lượng có phân phối chuẩn. Lập khoảng tin cậy $95\%$ cho hàm lượng trung bình, biết $t_{0{,}025}(9)=2{,}262$.

::hint
**Kiến thức:** mẫu nhỏ, chưa biết $\sigma$: dùng Student.

**Gợi ý các bước:**
1. $\frac{0{,}6}{\sqrt{10}}\approx0{,}190$.
2. $\varepsilon=2{,}262\cdot0{,}190$.

::solution
$\varepsilon\approx0{,}429$, nên khoảng tin cậy là $(3{,}77;\,4{,}63)$ mg/l.

**Đáp số.** $(3{,}77;\,4{,}63)$ mg/l.
:::

:::exercise
Kiểm tra ngẫu nhiên $500$ sản phẩm thấy $40$ sản phẩm lỗi. Lập khoảng tin cậy $95\%$ cho tỉ lệ sản phẩm lỗi.

::hint
**Kiến thức:** $f\pm1{,}96\sqrt{\frac{f(1-f)}n}$.

**Gợi ý các bước:**
1. $f=0{,}08$.
2. $\sqrt{\frac{0{,}08\cdot0{,}92}{500}}\approx0{,}0121$.

::solution
$\varepsilon\approx1{,}96\cdot0{,}0121\approx0{,}024$, nên khoảng tin cậy là $(0{,}056;\,0{,}104)$, tức từ $5{,}6\%$ đến $10{,}4\%$.

**Đáp số.** $(0{,}056;\,0{,}104)$.
:::

:::exercise
Một cuộc thăm dò muốn ước lượng tỉ lệ ủng hộ một chính sách với sai số không quá $2$ điểm phần trăm, độ tin cậy $95\%$, khi chưa có thông tin gì về tỉ lệ này. Cần hỏi ít nhất bao nhiêu người?

::hint
**Kiến thức:** trường hợp xấu nhất $f=0{,}5$.

**Gợi ý các bước:**
1. $n\geq\frac{1{,}96^2\cdot0{,}25}{0{,}02^2}$.
2. Làm tròn lên.

::solution
$n\geq\frac{3{,}8416\cdot0{,}25}{0{,}0004}=2401$. Cần hỏi ít nhất $2401$ người.

**Đáp số.** $2401$.
:::

:::exercise
Một khoảng tin cậy $95\%$ cho khối lượng trung bình là $(46{,}04;\,49{,}96)$ g. Bạn An nói: "Có $95\%$ khả năng khối lượng trung bình thật nằm trong khoảng này." Bạn Bình nói: "Nếu lặp lại việc lấy mẫu nhiều lần, khoảng $95\%$ số khoảng lập được sẽ chứa khối lượng trung bình thật." Cách nói nào chính xác hơn?

::hint
**Kiến thức:** $\mu$ là một hằng số chưa biết, còn khoảng tin cậy là ngẫu nhiên.

**Gợi ý các bước:**
1. Sau khi đã có số liệu, khoảng $(46{,}04;49{,}96)$ là cố định.
2. Cái gì là ngẫu nhiên: $\mu$ hay khoảng?

::solution
Cách nói của Bình chính xác hơn. $\mu$ là một số cố định: nó nằm trong khoảng cụ thể này hoặc không, không có xác suất nào cả. Con số $95\%$ mô tả độ tin cậy của **phương pháp** lập khoảng. Trong thực hành, nhiều người vẫn nói như An cho gọn, nhưng trong bài thi bạn nên dùng cách nói của Bình.

**Đáp số.** Cách nói của Bình.
:::

:::exercise
Với mẫu $n=100$, $\overline{x}=50$, $s=10$, người ta đưa ra khoảng $(48;52)$ cho trung bình tổng thể. Khoảng này có độ tin cậy bao nhiêu?

::hint
**Kiến thức:** $\varepsilon=z\frac s{\sqrt n}$, rồi $\gamma=2\Phi(z)-1$.

**Gợi ý các bước:**
1. $\varepsilon=2$, $\frac s{\sqrt n}=1$.
2. $z=2$.

::solution
$z=\frac{2}{1}=2$, nên $\gamma=2\Phi(2)-1\approx2\cdot0{,}9772-1=0{,}954$.

**Đáp số.** Khoảng $95{,}4\%$.
:::

:::exercise Vận dụng
Một nông trường có $10\,000$ cây ăn quả. Cân sản lượng của $100$ cây chọn ngẫu nhiên, được trung bình $24$ kg mỗi cây và độ lệch chuẩn mẫu $5$ kg. Hãy ước lượng tổng sản lượng của cả nông trường với độ tin cậy $95\%$.

::hint
**Kiến thức:** khoảng tin cậy cho trung bình, rồi nhân với số cây.

**Gợi ý các bước:**
1. $\varepsilon=1{,}96\cdot\frac5{10}=0{,}98$ kg.
2. Nhân hai đầu khoảng với $10\,000$.

::solution
Khoảng tin cậy cho sản lượng trung bình mỗi cây là $(23{,}02;\,24{,}98)$ kg. Nhân với $10\,000$ cây, tổng sản lượng nằm trong khoảng từ $230{,}2$ đến $249{,}8$ tấn, với độ tin cậy $95\%$. Chỉ cần cân $1\%$ số cây, nông trường đã ước lượng được tổng sản lượng với sai số khoảng $\pm4\%$.

**Đáp số.** Khoảng $230$ đến $250$ tấn.
:::

:::exercise Thử thách
Chứng minh $S^2=\frac1{n-1}\sum_{i=1}^n\left(X_i-\overline{X}\right)^2$ là ước lượng không chệch của $\sigma^2$.

::hint
**Kiến thức:** $\sum\left(X_i-\overline{X}\right)^2=\sum X_i^2-n\overline{X}^2$; $E\left(X_i^2\right)=\sigma^2+\mu^2$; $E\left(\overline{X}^2\right)=\frac{\sigma^2}n+\mu^2$.

**Gợi ý các bước:**
1. Lấy kì vọng của $\sum X_i^2-n\overline{X}^2$.
2. Chia cho $n-1$.

::solution
$$E\left[\sum\left(X_i-\overline{X}\right)^2\right]=n\left(\sigma^2+\mu^2\right)-n\left(\frac{\sigma^2}n+\mu^2\right)=(n-1)\sigma^2.$$
Chia cho $n-1$ được $E\left(S^2\right)=\sigma^2$. Nếu chia cho $n$, kì vọng chỉ là $\frac{n-1}n\sigma^2$, luôn hơi nhỏ hơn $\sigma^2$.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Ước lượng không chệch của phương sai tổng thể là
A. $\frac1{n-1}\sum(x_i-\overline{x})^2$.
B. $\frac1n\sum(x_i-\overline{x})^2$.
C. $\frac1{n+1}\sum(x_i-\overline{x})^2$.
D. $\sum(x_i-\overline{x})^2$.
::key A
Chia cho $n-1$ để bù phần thiếu do đo độ lệch quanh $\overline{x}$.

::mc TH
Với độ tin cậy $95\%$, $\sigma=6$, $n=36$, độ chính xác của ước lượng trung bình là
A. $0{,}33$.
B. $1{,}96$.
C. $1$.
D. $3{,}92$.
::key B
$1{,}96\cdot\frac6{6}=1{,}96$.

::mc TH
Muốn độ chính xác giảm đi một nửa (các yếu tố khác giữ nguyên), cỡ mẫu phải
A. tăng gấp đôi.
B. tăng gấp tám.
C. giảm một nửa.
D. tăng gấp bốn.
::key D
$\varepsilon$ tỉ lệ với $\frac1{\sqrt n}$, nên muốn $\varepsilon$ giảm một nửa thì $\sqrt n$ phải tăng gấp đôi.

::mc VD
Mẫu nhỏ $n=10$ từ tổng thể chuẩn, chưa biết $\sigma$. Khoảng tin cậy cho trung bình dùng
A. phân phối chuẩn với $\sigma$.
B. phân phối Poisson.
C. phân phối Student với $9$ bậc tự do.
D. phân phối Student với $10$ bậc tự do.
::key C
Số bậc tự do là $n-1=9$.

::tf NB TH TH VD
Khảo sát $100$ khách hàng, có $60$ người hài lòng. Xét tính đúng sai của các mệnh đề sau (độ tin cậy $95\%$):
a) Tần suất mẫu là $0{,}6$.
b) Độ chính xác của ước lượng tỉ lệ là khoảng $0{,}096$.
c) Khoảng tin cậy là khoảng $(0{,}504;\,0{,}696)$.
d) Với độ tin cậy $99\%$, khoảng tin cậy sẽ hẹp hơn.
::key Đ Đ Đ S
a) Đúng. b) Đúng: $1{,}96\sqrt{\frac{0{,}24}{100}}\approx0{,}096$. c) Đúng. d) Sai: độ tin cậy cao hơn cho khoảng rộng hơn.

::sa TH
Một mẫu có các giá trị $2$; $4$; $6$. Tính phương sai mẫu hiệu chỉnh $s^2$.
::key 4
$\overline{x}=4$, tổng bình phương độ lệch $8$, $s^2=\frac82=4$.

::sa VD
Biết $\sigma=10$. Cần cỡ mẫu tối thiểu bao nhiêu để ước lượng trung bình với độ chính xác $2$ và độ tin cậy $95\%$?
::key 97
$n\geq\left(\frac{1{,}96\cdot10}2\right)^2=96{,}04$, nên cần $97$.
:::
