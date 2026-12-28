---
title: Kiểm định giả thuyết thống kê
description: Giả thuyết không và đối thiết, sai lầm loại một và loại hai, mức ý nghĩa, p-giá trị, kiểm định trung bình và tỉ lệ, so sánh hai trung bình, hai tỉ lệ.
minutes: 60
---

:::goals
- Đặt đúng giả thuyết không $H_0$ và đối thiết $H_1$ từ một câu hỏi thực tế.
- Hiểu sai lầm loại một, loại hai, mức ý nghĩa và p-giá trị.
- Thực hiện kiểm định cho một trung bình (z và t), một tỉ lệ, và so sánh hai trung bình, hai tỉ lệ.
- Diễn đạt kết luận đúng mực: "bác bỏ" hay "chưa đủ cơ sở để bác bỏ".
:::

Một gói mì ghi "$75$ g". Bạn cân $36$ gói, trung bình chỉ được $74{,}2$ g. Nhà sản xuất có đang ăn bớt, hay đó chỉ là dao động ngẫu nhiên? Một phương pháp học mới làm điểm trung bình tăng từ $6{,}5$ lên $7{,}1$: đó là hiệu quả thật hay may mắn? Kiểm định giả thuyết là công cụ trả lời những câu hỏi như vậy một cách khách quan.

Lập luận của kiểm định giống một phiên toà: ta coi bị cáo vô tội (giả thuyết không) cho đến khi có bằng chứng đủ mạnh để kết tội. Nếu dữ liệu quá khó xảy ra khi giả thuyết đúng, ta bác bỏ nó. Đây là bài cuối của học phần, nơi mọi thứ bạn đã học, từ phân phối chuẩn đến định lí giới hạn trung tâm, được dùng để ra quyết định.

:::note Bài này trong đề cương
Ứng với chương 6 (kiểm định giả thuyết thống kê) của học phần Xác suất thống kê; ở MIT thuộc 18.05.
:::

## Giả thuyết, sai lầm và mức ý nghĩa

**Giả thuyết không** $H_0$ là phát biểu "không có gì đặc biệt": trung bình đúng như công bố, phương pháp mới không hiệu quả hơn, hai nhóm như nhau. **Đối thiết** $H_1$ là điều ta muốn tìm bằng chứng ủng hộ. Ví dụ $H_0:\mu=75$ và $H_1:\mu\neq75$ (hai phía), hoặc $H_1:\mu<75$ (một phía).

Khi ra quyết định, ta có thể mắc hai loại sai lầm:

| | $H_0$ đúng | $H_0$ sai |
|---|---|---|
| Bác bỏ $H_0$ | **sai lầm loại một** (xác suất $\alpha$) | đúng |
| Không bác bỏ $H_0$ | đúng | **sai lầm loại hai** (xác suất $\beta$) |

**Mức ý nghĩa** $\alpha$ (thường $0{,}05$) là xác suất tối đa ta chấp nhận cho sai lầm loại một. Trong phiên toà, sai lầm loại một là kết tội người vô tội; ta muốn nó hiếm, nên đặt $\alpha$ nhỏ. Cái giá phải trả là $\beta$ lớn hơn: thả nhầm người có tội. Đại lượng $1-\beta$ gọi là **lực** của kiểm định.

## Các bước của một kiểm định

1. Đặt $H_0$ và $H_1$, chọn mức ý nghĩa $\alpha$.
2. Tính **giá trị kiểm định** từ mẫu, một đại lượng có phân phối đã biết khi $H_0$ đúng.
3. Xác định **miền bác bỏ** (với hai phía: $|z|>z_{\alpha/2}$; một phía: $z>z_\alpha$ hoặc $z<-z_\alpha$).
4. Kết luận: nếu giá trị kiểm định rơi vào miền bác bỏ thì bác bỏ $H_0$; nếu không, ta nói "**chưa đủ cơ sở** để bác bỏ $H_0$".

Cách thứ hai, ngày càng phổ biến, là tính **p-giá trị**: xác suất, khi $H_0$ đúng, thu được một kết quả "cực đoan" ít nhất bằng kết quả đã quan sát. Bác bỏ $H_0$ khi p-giá trị nhỏ hơn $\alpha$. p-giá trị cho biết bằng chứng mạnh đến đâu, không chỉ "có" hay "không".

Các giá trị tới hạn hay dùng: hai phía $\alpha=0{,}05$ cho $z=1{,}96$, $\alpha=0{,}01$ cho $z=2{,}576$; một phía $\alpha=0{,}05$ cho $z=1{,}645$, $\alpha=0{,}01$ cho $z=2{,}33$.

## Kiểm định một trung bình

Kiểm định $H_0:\mu=\mu_0$.

- Biết $\sigma$, hoặc $n\geq30$ (thay $\sigma$ bằng $s$): $z=\dfrac{\overline{x}-\mu_0}{\sigma/\sqrt n}$, so với phân phối chuẩn.
- Chưa biết $\sigma$, $n<30$, tổng thể chuẩn: $t=\dfrac{\overline{x}-\mu_0}{s/\sqrt n}$, so với Student $n-1$ bậc tự do.

:::example Gói mì có đủ khối lượng không
Một gói mì ghi khối lượng $75$ g; theo công bố, độ lệch chuẩn là $2$ g. Cân ngẫu nhiên $36$ gói, được trung bình $74{,}2$ g. Với mức ý nghĩa $5\%$, có thể kết luận khối lượng trung bình khác $75$ g không? Tính p-giá trị.

**Lời giải.** $H_0:\mu=75$, $H_1:\mu\neq75$. Giá trị kiểm định
$$z=\frac{74{,}2-75}{2/\sqrt{36}}=\frac{-0{,}8}{1/3}=-2{,}4.$$
Miền bác bỏ hai phía: $|z|>1{,}96$. Vì $|-2{,}4|>1{,}96$, ta bác bỏ $H_0$.

p-giá trị $=2\big(1-\Phi(2{,}4)\big)\approx0{,}016<0{,}05$, cùng kết luận.

Vậy ở mức ý nghĩa $5\%$, khối lượng trung bình của gói mì khác $75$ g. Nếu khối lượng thật là $75$ g, chỉ có khoảng $1{,}6\%$ khả năng cân được trung bình lệch xa như vậy.
:::

:::graph Kiểm định hai phía mức $5\%$: miền bác bỏ là hai đuôi $|z|>1{,}96$; giá trị kiểm định $z=-2{,}4$ rơi vào miền bác bỏ
alt: Đường cong chuẩn tắc với hai phần đuôi tô màu ở bên trái −1,96 và bên phải 1,96; một điểm đánh dấu tại z = −2,4 nằm trong đuôi trái
x: -4..4
y: -0.02..0.45
plot: exp(-x^2/2)/sqrt(2*3.14159) ; -4..4
fill: exp(-x^2/2)/sqrt(2*3.14159) ; 0 ; -4..-1.96
fill: exp(-x^2/2)/sqrt(2*3.14159) ; 0 ; 1.96..4
point: (-2.4, 0) "z = −2,4"
:::

:::example Phương pháp học mới có hiệu quả không
Điểm trung bình môn Toán của sinh viên trước đây là $6{,}5$. Áp dụng một phương pháp học mới cho $16$ sinh viên, được điểm trung bình $7{,}1$ và độ lệch chuẩn mẫu $1{,}2$. Giả sử điểm có phân phối chuẩn. Với mức ý nghĩa $5\%$, phương pháp mới có làm tăng điểm không? Biết $t_{0{,}05}(15)=1{,}753$.

**Lời giải.** $H_0:\mu=6{,}5$, $H_1:\mu>6{,}5$ (một phía, vì ta hỏi "tăng"). Mẫu nhỏ, chưa biết $\sigma$:
$$t=\frac{7{,}1-6{,}5}{1{,}2/\sqrt{16}}=\frac{0{,}6}{0{,}3}=2.$$
Miền bác bỏ: $t>1{,}753$. Vì $2>1{,}753$, ta bác bỏ $H_0$.

Vậy ở mức ý nghĩa $5\%$, có cơ sở cho rằng phương pháp mới làm tăng điểm trung bình. Lưu ý: nếu đề hỏi "có làm **thay đổi** điểm không" (hai phía), giá trị tới hạn là $t_{0{,}025}(15)=2{,}131>2$, và ta sẽ chưa đủ cơ sở bác bỏ. Cách đặt câu hỏi ảnh hưởng thật sự đến kết luận.
:::

## Kiểm định tỉ lệ và so sánh hai mẫu

**Một tỉ lệ**, $H_0:p=p_0$, mẫu lớn:
$$z=\frac{f-p_0}{\sqrt{p_0(1-p_0)/n}}.$$
**Hai trung bình**, mẫu lớn, $H_0:\mu_1=\mu_2$:
$$z=\frac{\overline{x}_1-\overline{x}_2}{\sqrt{\dfrac{s_1^2}{n_1}+\dfrac{s_2^2}{n_2}}}.$$
**Hai tỉ lệ**, $H_0:p_1=p_2$, dùng tỉ lệ gộp $\bar f=\frac{m_1+m_2}{n_1+n_2}$:
$$z=\frac{f_1-f_2}{\sqrt{\bar f(1-\bar f)\left(\dfrac1{n_1}+\dfrac1{n_2}\right)}}.$$

:::example Nhà sản xuất có nói đúng về tỉ lệ lỗi không
Một nhà sản xuất cam kết tỉ lệ sản phẩm lỗi không quá $5\%$. Kiểm tra ngẫu nhiên $400$ sản phẩm thấy $28$ sản phẩm lỗi. Với mức ý nghĩa $5\%$, cam kết có đáng tin không?

**Lời giải.** $H_0:p=0{,}05$, $H_1:p>0{,}05$. Tần suất mẫu $f=\frac{28}{400}=0{,}07$. Do đó
$$z=\frac{0{,}07-0{,}05}{\sqrt{0{,}05\cdot0{,}95/400}}=\frac{0{,}02}{0{,}0109}\approx1{,}84.$$
Miền bác bỏ một phía: $z>1{,}645$. Vì $1{,}84>1{,}645$, ta bác bỏ $H_0$.

Vậy ở mức ý nghĩa $5\%$, có cơ sở cho rằng tỉ lệ lỗi thật vượt $5\%$, tức cam kết của nhà sản xuất không đáng tin.
:::

:::example So sánh điểm của hai lớp
Lớp $A$ có $50$ sinh viên, điểm trung bình $6{,}8$, độ lệch chuẩn $1{,}5$. Lớp $B$ có $60$ sinh viên, điểm trung bình $6{,}2$, độ lệch chuẩn $1{,}8$. Với mức ý nghĩa $5\%$, điểm trung bình của hai lớp có khác nhau không?

**Lời giải.** $H_0:\mu_A=\mu_B$, $H_1:\mu_A\neq\mu_B$. Mẫu lớn:
$$z=\frac{6{,}8-6{,}2}{\sqrt{\frac{2{,}25}{50}+\frac{3{,}24}{60}}}=\frac{0{,}6}{\sqrt{0{,}045+0{,}054}}\approx\frac{0{,}6}{0{,}315}\approx1{,}91.$$
Vì $|z|=1{,}91<1{,}96$, ta chưa đủ cơ sở bác bỏ $H_0$ ở mức $5\%$.

Kết luận này không có nghĩa là hai lớp "bằng nhau": chênh lệch $0{,}6$ điểm có thể là thật, chỉ là mẫu chưa đủ lớn để khẳng định. Ở mức ý nghĩa $10\%$ (ngưỡng $1{,}645$), ta lại bác bỏ $H_0$. Đây là lí do nhiều nhà thống kê thích báo cáo p-giá trị (ở đây khoảng $0{,}057$) thay vì chỉ "bác bỏ" hay "không".
:::

## Các dạng bài thường gặp trong đề thi

Câu kiểm định thường là câu cuối của đề Xác suất thống kê. Điểm được chấm theo từng bước, nên bạn hãy luôn viết đủ: giả thuyết, giá trị kiểm định, miền bác bỏ, kết luận bằng lời có nhắc mức ý nghĩa.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Một trung bình, mẫu lớn | "có đúng là trung bình bằng...", $n\geq30$ | $z=\frac{\overline{x}-\mu_0}{s/\sqrt n}$ |
| Một trung bình, mẫu nhỏ | $n<30$, "giả sử phân phối chuẩn" | $t$ với $n-1$ bậc tự do |
| Một tỉ lệ | "tỉ lệ có đúng là...", "cam kết không quá..." | $z=\frac{f-p_0}{\sqrt{p_0q_0/n}}$; nhớ dùng $p_0$ trong mẫu số |
| Hai trung bình | hai nhóm, hai phương pháp, hai máy | $z$ với $\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}$ |
| Hai tỉ lệ | tỉ lệ khỏi bệnh, tỉ lệ lỗi ở hai nơi | tỉ lệ gộp $\bar f$ |
| Một phía hay hai phía | "khác", "thay đổi" (hai phía); "tăng", "cao hơn", "không quá" (một phía) | chọn đúng giá trị tới hạn |

:::example So sánh tỉ lệ lỗi của hai nhà máy (đề thi)
Nhà máy $A$: kiểm tra $300$ sản phẩm thấy $15$ lỗi. Nhà máy $B$: kiểm tra $400$ sản phẩm thấy $32$ lỗi. Với mức ý nghĩa $5\%$, tỉ lệ lỗi của hai nhà máy có khác nhau không?

**Lời giải.** $H_0:p_A=p_B$, $H_1:p_A\neq p_B$. $f_A=0{,}05$, $f_B=0{,}08$, tỉ lệ gộp $\bar f=\frac{47}{700}\approx0{,}0671$. Do đó
$$z=\frac{0{,}05-0{,}08}{\sqrt{0{,}0671\cdot0{,}9329\left(\frac1{300}+\frac1{400}\right)}}\approx\frac{-0{,}03}{0{,}0191}\approx-1{,}57.$$
Vì $|z|<1{,}96$, chưa đủ cơ sở bác bỏ $H_0$.

Vậy ở mức ý nghĩa $5\%$, dữ liệu chưa cho thấy tỉ lệ lỗi của hai nhà máy khác nhau. Chênh lệch $3$ điểm phần trăm tưởng lớn, nhưng với số lỗi chỉ vài chục, nó vẫn nằm trong vùng dao động ngẫu nhiên.
:::

:::example Lực của một kiểm định (đề thi)
Ở ví dụ gói mì (kiểm định hai phía mức $5\%$, $\sigma=2$, $n=36$), giả sử khối lượng trung bình thật là $74$ g. Tính xác suất kiểm định phát hiện ra điều đó, tức lực của kiểm định.

**Lời giải.** Kiểm định bác bỏ $H_0$ khi $|z|>1{,}96$, tức khi $\overline{x}<75-1{,}96\cdot\frac13$ hoặc $\overline{x}>75+1{,}96\cdot\frac13$. Khi $\mu=74$, giá trị $z$ tính theo $\mu_0=75$ có phân phối $N(-3;1)$, vì $\frac{74-75}{1/3}=-3$. Do đó
$$1-\beta=P(Z'<-1{,}96)+P(Z'>1{,}96)\approx\Phi(-1{,}96+3)=\Phi(1{,}04)\approx0{,}85,$$
với $Z'\sim N(-3;1)$ (phần đuôi phải gần bằng $0$).

Vậy nếu gói mì thật sự thiếu $1$ g, kiểm định với $36$ gói phát hiện được với xác suất khoảng $85\%$, và bỏ sót với xác suất khoảng $15\%$. Muốn bỏ sót ít hơn, phải cân nhiều gói hơn.
:::

## Thuật ngữ

:::terms
- giả thuyết không | null hypothesis
- đối thiết | alternative hypothesis
- sai lầm loại một | type I error
- sai lầm loại hai | type II error
- mức ý nghĩa | significance level
- lực của kiểm định | power of a test
- giá trị kiểm định | test statistic
- miền bác bỏ | rejection region
- p-giá trị | p-value
- kiểm định một phía, hai phía | one-sided, two-sided test
:::

## Tóm tắt

- Bốn bước: đặt $H_0$, $H_1$ và $\alpha$; tính giá trị kiểm định; xác định miền bác bỏ; kết luận bằng lời.
- Bác bỏ $H_0$ khi giá trị kiểm định rơi vào miền bác bỏ, hay khi p-giá trị $<\alpha$; nếu không thì "chưa đủ cơ sở bác bỏ", không phải "chấp nhận".
- Trung bình: $z=\frac{\overline{x}-\mu_0}{\sigma/\sqrt n}$ hoặc $t$ với $n-1$ bậc tự do; tỉ lệ: $z=\frac{f-p_0}{\sqrt{p_0q_0/n}}$.
- Hai mẫu: $\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}$ cho trung bình; tỉ lệ gộp cho tỉ lệ.

## Luyện tập

Với mỗi bài, bạn hãy viết đủ bốn bước, kể cả câu kết luận bằng lời. Một con số $z$ đúng mà thiếu kết luận thường chỉ được nửa số điểm.

:::exercise
Đặt giả thuyết $H_0$ và đối thiết $H_1$ cho mỗi câu hỏi: a) Thời gian sạc pin trung bình có đúng là $90$ phút như quảng cáo? b) Loại phân bón mới có làm tăng năng suất (trước đây trung bình $5$ tấn/ha)? c) Tỉ lệ khách hàng hài lòng có dưới $80\%$?

::hint
**Kiến thức:** $H_0$ luôn chứa dấu bằng; $H_1$ là điều cần tìm bằng chứng.

**Gợi ý các bước:**
1. Tìm tham số và giá trị đối chiếu.
2. Xác định hai phía hay một phía từ lời văn.

::solution
a) $H_0:\mu=90$, $H_1:\mu\neq90$. b) $H_0:\mu=5$, $H_1:\mu>5$. c) $H_0:p=0{,}8$, $H_1:p<0{,}8$.

**Đáp số.** Như trên.
:::

:::exercise
Một máy đóng chai được chỉnh để rót $500$ ml, độ lệch chuẩn $10$ ml. Kiểm tra $25$ chai, được trung bình $496$ ml. Kiểm định xem máy có rót đúng không, ở mức ý nghĩa $5\%$ và ở mức $1\%$.

::hint
**Kiến thức:** biết $\sigma$, dùng $z$; ngưỡng hai phía $1{,}96$ và $2{,}576$.

**Gợi ý các bước:**
1. $z=\frac{496-500}{10/5}$.
2. So với hai ngưỡng.

::solution
$z=\frac{-4}2=-2$. Ở mức $5\%$: $|z|=2>1{,}96$, bác bỏ $H_0$, máy rót không đúng. Ở mức $1\%$: $|z|<2{,}576$, chưa đủ cơ sở bác bỏ. Cùng một dữ liệu có thể dẫn đến hai kết luận, tuỳ mức độ thận trọng ta chọn.

**Đáp số.** Bác bỏ ở $5\%$; không bác bỏ ở $1\%$.
:::

:::exercise
Đo $9$ mẫu, được $\overline{x}=12{,}5$ và $s=1{,}5$. Giả sử phân phối chuẩn. Kiểm định $H_0:\mu=11{,}5$ với $H_1:\mu\neq11{,}5$ ở mức $5\%$, biết $t_{0{,}025}(8)=2{,}306$.

::hint
**Kiến thức:** mẫu nhỏ: $t=\frac{\overline{x}-\mu_0}{s/\sqrt n}$.

**Gợi ý các bước:**
1. $\frac{s}{\sqrt n}=0{,}5$.
2. So $t$ với $2{,}306$.

::solution
$t=\frac{1}{0{,}5}=2<2{,}306$, nên chưa đủ cơ sở bác bỏ $H_0$.

**Đáp số.** Chưa đủ cơ sở bác bỏ.
:::

:::exercise
Một trường công bố $70\%$ sinh viên tốt nghiệp đúng hạn. Khảo sát $200$ sinh viên, có $128$ bạn tốt nghiệp đúng hạn. Ở mức ý nghĩa $5\%$, kiểm định: a) tỉ lệ thật có khác $70\%$ không; b) tỉ lệ thật có thấp hơn $70\%$ không.

::hint
**Kiến thức:** $z=\frac{f-p_0}{\sqrt{p_0q_0/n}}$; ngưỡng hai phía $1{,}96$, một phía $1{,}645$.

**Gợi ý các bước:**
1. $f=0{,}64$, $\sqrt{0{,}21/200}\approx0{,}0324$.
2. So với từng ngưỡng.

::solution
$z=\frac{0{,}64-0{,}7}{0{,}0324}\approx-1{,}85$.

a) Hai phía: $|z|<1{,}96$, chưa đủ cơ sở bác bỏ. b) Một phía: $z<-1{,}645$, bác bỏ $H_0$, tỉ lệ thật thấp hơn $70\%$.

Kiểm định một phía "nhạy" hơn theo hướng đã chọn, nhưng hướng phải được quyết định **trước** khi xem dữ liệu.

**Đáp số.** a) Không bác bỏ; b) bác bỏ.
:::

:::exercise
Một kiểm định hai phía cho giá trị $z=2{,}4$. Tính p-giá trị. Kết luận ở mức $5\%$ và mức $1\%$ thế nào?

::hint
**Kiến thức:** hai phía: p-giá trị $=2\big(1-\Phi(|z|)\big)$.

**Gợi ý các bước:**
1. $\Phi(2{,}4)\approx0{,}9918$.
2. So p-giá trị với $\alpha$.

::solution
p-giá trị $\approx2(1-0{,}9918)=0{,}0164$. Nhỏ hơn $0{,}05$ nên bác bỏ ở mức $5\%$; lớn hơn $0{,}01$ nên chưa bác bỏ ở mức $1\%$.

**Đáp số.** Khoảng $0{,}016$; bác bỏ ở $5\%$, không bác bỏ ở $1\%$.
:::

:::exercise
Nhóm $A$ gồm $40$ người có thời gian phản xạ trung bình $52$ ms, độ lệch chuẩn $6$ ms; nhóm $B$ gồm $50$ người có trung bình $49$ ms, độ lệch chuẩn $8$ ms. Ở mức $5\%$, thời gian phản xạ của hai nhóm có khác nhau không?

::hint
**Kiến thức:** so sánh hai trung bình, mẫu lớn.

**Gợi ý các bước:**
1. Mẫu số: $\sqrt{\frac{36}{40}+\frac{64}{50}}=\sqrt{2{,}18}$.
2. So $|z|$ với $1{,}96$.

::solution
$z=\frac{3}{\sqrt{2{,}18}}\approx\frac3{1{,}476}\approx2{,}03>1{,}96$, nên bác bỏ $H_0$: hai nhóm có thời gian phản xạ trung bình khác nhau.

**Đáp số.** Có khác nhau.
:::

:::exercise
Trong phép so sánh với phiên toà, giải thích sai lầm loại một và loại hai. Nếu giảm $\alpha$ từ $0{,}05$ xuống $0{,}01$ (với cùng cỡ mẫu), $\beta$ thay đổi thế nào?

::hint
**Kiến thức:** $H_0$ là "bị cáo vô tội".

**Gợi ý các bước:**
1. Bác bỏ $H_0$ nghĩa là kết tội.
2. Ngưỡng khắt khe hơn thì khó bác bỏ hơn.

::solution
Sai lầm loại một là kết tội người vô tội; sai lầm loại hai là tha bổng người có tội. Giảm $\alpha$ làm miền bác bỏ hẹp lại: khó kết tội hơn, nên khả năng tha nhầm người có tội, tức $\beta$, tăng lên. Muốn giảm cả hai cùng lúc, chỉ có cách tăng cỡ mẫu, giống như thu thập thêm chứng cứ.

**Đáp số.** $\beta$ tăng.
:::

:::exercise
Một thử nghiệm lâm sàng: trong $100$ bệnh nhân dùng thuốc $A$, $80$ người khỏi; trong $100$ bệnh nhân dùng thuốc $B$, $65$ người khỏi. Ở mức $5\%$, hai thuốc có hiệu quả khác nhau không?

::hint
**Kiến thức:** so sánh hai tỉ lệ với tỉ lệ gộp.

**Gợi ý các bước:**
1. $\bar f=\frac{145}{200}=0{,}725$.
2. Mẫu số: $\sqrt{0{,}725\cdot0{,}275\cdot\left(\frac1{100}+\frac1{100}\right)}\approx0{,}0631$.

::solution
$z=\frac{0{,}80-0{,}65}{0{,}0631}\approx2{,}38>1{,}96$, nên bác bỏ $H_0$: hai thuốc có hiệu quả khác nhau, thuốc $A$ tốt hơn.

**Đáp số.** Có khác nhau.
:::

:::exercise Vận dụng
Một trang web học tập thử nghiệm hai mẫu trang đăng kí. Mẫu cũ: $2000$ lượt truy cập, $100$ lượt đăng kí. Mẫu mới: $2000$ lượt truy cập, $130$ lượt đăng kí. Ở mức ý nghĩa $5\%$, mẫu mới có hiệu quả hơn thật không?

::hint
**Kiến thức:** so sánh hai tỉ lệ, một phía ($H_1:p_{\text{mới}}>p_{\text{cũ}}$).

**Gợi ý các bước:**
1. $\bar f=\frac{230}{4000}=0{,}0575$.
2. Mẫu số $\sqrt{0{,}0575\cdot0{,}9425\cdot\frac{2}{2000}}\approx0{,}00736$.

::solution
$z=\frac{0{,}065-0{,}05}{0{,}00736}\approx2{,}04>1{,}645$, nên bác bỏ $H_0$: mẫu mới thật sự hiệu quả hơn. p-giá trị một phía khoảng $0{,}02$. Cách làm này gọi là thử nghiệm A/B, được các công ty công nghệ dùng hằng ngày để quyết định thay đổi giao diện.

**Đáp số.** Có, mẫu mới hiệu quả hơn.
:::

:::exercise Thử thách
Với kiểm định ở bài máy đóng chai (hai phía, mức $5\%$, $\sigma=10$, $n=25$), giả sử lượng rót trung bình thật là $495$ ml. Tính xác suất mắc sai lầm loại hai.

::hint
**Kiến thức:** khi $\mu=495$, giá trị $z$ tính theo $\mu_0=500$ có phân phối $N(-2{,}5;1)$.

**Gợi ý các bước:**
1. Không bác bỏ khi $-1{,}96<z<1{,}96$.
2. $\beta=P(-1{,}96<Z'<1{,}96)$ với $Z'\sim N(-2{,}5;1)$.

::solution
$$\beta=\Phi(1{,}96+2{,}5)-\Phi(-1{,}96+2{,}5)=\Phi(4{,}46)-\Phi(0{,}54)\approx1-0{,}705=0{,}295.$$
Dù máy rót thiếu $5$ ml, kiểm định với $25$ chai vẫn bỏ sót khoảng $29{,}5\%$ số lần. Đây là lí do "chưa đủ cơ sở bác bỏ" không bao giờ đồng nghĩa với "$H_0$ đúng".

**Đáp số.** Khoảng $0{,}295$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Sai lầm loại một là
A. không bác bỏ $H_0$ khi $H_0$ sai.
B. bác bỏ $H_0$ khi $H_0$ đúng.
C. bác bỏ $H_0$ khi $H_0$ sai.
D. chọn sai mức ý nghĩa.
::key B
Sai lầm loại một là bác bỏ một giả thuyết đúng; xác suất của nó bị chặn bởi $\alpha$.

::mc TH
Kiểm định hai phía ở mức $5\%$ cho $z=-1{,}8$. Kết luận là
A. bác bỏ $H_0$.
B. chưa đủ cơ sở bác bỏ $H_0$.
C. chấp nhận $H_1$.
D. cần đổi sang mức $1\%$.
::key B
$|z|=1{,}8<1{,}96$.

::mc TH
Câu hỏi "phương pháp mới có làm **giảm** thời gian không" dẫn đến đối thiết
A. $\mu\neq\mu_0$.
B. $\mu>\mu_0$.
C. $\mu<\mu_0$.
D. $\mu=\mu_0$.
::key C
"Giảm" là kiểm định một phía bên trái.

::mc VD
Một kiểm định cho p-giá trị $0{,}03$. Phát biểu nào đúng?
A. Bác bỏ $H_0$ ở mức $5\%$ nhưng không bác bỏ ở mức $1\%$.
B. Xác suất $H_0$ đúng là $0{,}03$.
C. Bác bỏ $H_0$ ở cả mức $5\%$ và $1\%$.
D. Không bác bỏ ở mức nào.
::key A
$0{,}01<0{,}03<0{,}05$. Phương án B là cách hiểu sai phổ biến về p-giá trị.

::tf NB TH TH VD
Kiểm tra $100$ sản phẩm thấy $12$ lỗi; nhà sản xuất cam kết tỉ lệ lỗi là $8\%$. Kiểm định $H_0:p=0{,}08$, $H_1:p>0{,}08$ ở mức $5\%$. Xét tính đúng sai của các mệnh đề sau:
a) Tần suất mẫu là $0{,}12$.
b) Mẫu số của giá trị kiểm định là $\sqrt{0{,}08\cdot0{,}92/100}\approx0{,}027$.
c) Giá trị kiểm định khoảng $1{,}47$.
d) Bác bỏ $H_0$.
::key Đ Đ Đ S
a) Đúng. b) Đúng: dùng $p_0$ trong mẫu số. c) Đúng: $\frac{0{,}04}{0{,}0271}\approx1{,}47$. d) Sai: $1{,}47<1{,}645$, chưa đủ cơ sở bác bỏ.

::sa TH
Kiểm định trung bình với $\mu_0=20$, $\sigma=4$, $n=64$, $\overline{x}=21$. Tính giá trị kiểm định $z$.
::key 2
$z=\frac{1}{4/8}=2$.

::sa VD
Kiểm định hai phía cho $z=1{,}5$. Tính p-giá trị (làm tròn đến hàng phần trăm), biết $\Phi(1{,}5)=0{,}9332$.
::key 0,13
$2(1-0{,}9332)=0{,}1336\approx0{,}13$.
:::
