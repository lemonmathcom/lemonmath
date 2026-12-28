---
title: Đề ôn thi cuối kì Xác suất thống kê
description: Đề luyện tự luận 120 phút gồm 11 câu, phủ đủ xác suất có điều kiện, Bayes, biến ngẫu nhiên, các phân phối, định lí giới hạn, ước lượng và kiểm định.
minutes: 120
type: exam
---

Đề này mô phỏng một bài thi cuối kì Xác suất thống kê ở các trường kĩ thuật và kinh tế: toàn tự luận, $11$ câu, làm trong $120$ phút, được dùng bảng phân phối chuẩn và bảng Student nhưng không dùng tài liệu khác. Các câu đi theo thứ tự của học phần, từ xác suất cơ bản đến kiểm định giả thuyết. Bạn hãy bấm giờ, làm trọn đề trên giấy như thi thật, rồi mới mở gợi ý và lời giải để tự chấm.

Trong môn này, điểm được chấm theo từng bước, nên một lời giải đủ ý (đặt biến cố, nêu công thức, thay số, kết luận bằng lời) quan trọng hơn một con số đúng trơ trọi. Câu nào sai, bạn bấm vào đường dẫn "Ôn lại" ở cuối lời giải để quay về đúng bài.

## Phần 1. Xác suất

:::exercise
Hai xạ thủ cùng bắn độc lập vào một bia, mỗi người một viên. Xác suất bắn trúng của người thứ nhất là $0{,}8$, của người thứ hai là $0{,}7$. Tính xác suất: a) có đúng một viên trúng bia; b) bia bị trúng.

::hint
**Kiến thức:** biến cố độc lập; "ít nhất một" dùng biến cố đối.

**Gợi ý các bước:**
1. Gọi $A_1$, $A_2$ là biến cố người thứ nhất, thứ hai bắn trúng.
2. "Đúng một" là $A_1\overline{A_2}+\overline{A_1}A_2$, hai biến cố xung khắc.

::solution
a) $P=0{,}8\cdot0{,}3+0{,}2\cdot0{,}7=0{,}24+0{,}14=0{,}38$.

b) Bia bị trúng khi có ít nhất một viên trúng: $P=1-P\left(\overline{A_1}\,\overline{A_2}\right)=1-0{,}2\cdot0{,}3=0{,}94$.

**Đáp số.** a) $0{,}38$; b) $0{,}94$. Ôn lại: [Biến cố và xác suất](lesson:uni-prob-events).
:::

:::exercise
Một nhà máy có ba máy sản xuất lần lượt $50\%$, $30\%$, $20\%$ tổng số sản phẩm, với tỉ lệ phế phẩm tương ứng $2\%$, $3\%$, $5\%$. Lấy ngẫu nhiên một sản phẩm. a) Tính xác suất sản phẩm đó là phế phẩm. b) Biết sản phẩm lấy ra là phế phẩm, tính xác suất nó do máy thứ ba sản xuất.

::hint
**Kiến thức:** công thức xác suất đầy đủ và công thức Bayes.

**Gợi ý các bước:**
1. Hệ đầy đủ $H_1$, $H_2$, $H_3$: sản phẩm do máy $1$, $2$, $3$ sản xuất.
2. $P(H_3\mid A)=\frac{P(H_3)P(A\mid H_3)}{P(A)}$.

::solution
a) $P(A)=0{,}5\cdot0{,}02+0{,}3\cdot0{,}03+0{,}2\cdot0{,}05=0{,}01+0{,}009+0{,}01=0{,}029$.

b) $P(H_3\mid A)=\frac{0{,}01}{0{,}029}\approx0{,}345$.

Máy thứ ba chỉ làm $20\%$ sản phẩm nhưng chiếm khoảng $34{,}5\%$ số phế phẩm, vì tỉ lệ hỏng của nó cao nhất.

**Đáp số.** a) $0{,}029$; b) khoảng $0{,}345$. Ôn lại: [Xác suất có điều kiện và công thức Bayes](lesson:uni-prob-conditional-bayes).
:::

:::exercise
Tung một con xúc xắc cân đối $5$ lần. Tính xác suất mặt sáu chấm xuất hiện đúng $2$ lần, và xác suất nó xuất hiện ít nhất một lần.

::hint
**Kiến thức:** công thức Bernoulli $C_n^kp^kq^{n-k}$.

**Gợi ý các bước:**
1. $n=5$, $p=\frac16$.
2. "Ít nhất một lần" $=1-\left(\frac56\right)^5$.

::solution
$P(X=2)=C_5^2\left(\frac16\right)^2\left(\frac56\right)^3=10\cdot\frac{125}{7776}\approx0{,}161$.

$P(X\geq1)=1-\left(\frac56\right)^5\approx1-0{,}402=0{,}598$.

**Đáp số.** Khoảng $0{,}161$ và $0{,}598$. Ôn lại: [Các phân phối xác suất thường gặp](lesson:uni-prob-distributions).
:::

## Phần 2. Biến ngẫu nhiên

:::exercise
Số sản phẩm lỗi $X$ trong một lô có bảng phân phối

| $X$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $P$ | $0{,}1$ | $0{,}3$ | $0{,}4$ | $0{,}2$ |

Tính $E(X)$, $V(X)$, $\sigma(X)$ và $P(X\geq2)$.

::hint
**Kiến thức:** $E(X)=\sum x_ip_i$, $V(X)=E\left(X^2\right)-E(X)^2$.

**Gợi ý các bước:**
1. $E(X)$ và $E\left(X^2\right)$.
2. Trừ để được phương sai.

::solution
$E(X)=0+0{,}3+0{,}8+0{,}6=1{,}7$; $E\left(X^2\right)=0+0{,}3+1{,}6+1{,}8=3{,}7$. Do đó $V(X)=3{,}7-2{,}89=0{,}81$, $\sigma(X)=0{,}9$, và $P(X\geq2)=0{,}4+0{,}2=0{,}6$.

**Đáp số.** $E(X)=1{,}7$; $V(X)=0{,}81$; $\sigma=0{,}9$; $P(X\geq2)=0{,}6$. Ôn lại: [Biến ngẫu nhiên rời rạc](lesson:uni-prob-discrete-rv).
:::

:::exercise
Biến ngẫu nhiên liên tục $X$ có hàm mật độ $f(x)=kx^2$ với $0\leq x\leq3$ và $f(x)=0$ ở ngoài. Tìm $k$, tính $P(1<X<2)$, $E(X)$ và trung vị của $X$.

::hint
**Kiến thức:** $\int f=1$; trung vị $m$ thoả $F(m)=\frac12$.

**Gợi ý các bước:**
1. $\int_0^3kx^2\,dx=9k=1$.
2. $F(x)=\frac{x^3}{27}$ trên $[0;3]$.

::solution
$k=\frac19$. $P(1<X<2)=\frac{8-1}{27}=\frac7{27}\approx0{,}259$. $E(X)=\int_0^3\frac{x^3}9\,dx=\frac{81}{36}=\frac94$. Trung vị: $\frac{m^3}{27}=\frac12$, nên $m=\frac3{\sqrt[3]2}\approx2{,}38$.

Trung vị lớn hơn kì vọng $2{,}25$, vì phân phối lệch về phía giá trị lớn.

**Đáp số.** $k=\frac19$; $\frac7{27}$; $E(X)=\frac94$; $m\approx2{,}38$. Ôn lại: [Biến ngẫu nhiên liên tục](lesson:uni-prob-continuous-rv).
:::

:::exercise
Chiều cao của nam sinh viên có phân phối chuẩn $N\left(165;6^2\right)$ (cm). Tính tỉ lệ sinh viên cao trên $174$ cm, và tỉ lệ sinh viên cao từ $159$ cm đến $177$ cm. Biết $\Phi(1)=0{,}8413$, $\Phi(1{,}5)=0{,}9332$, $\Phi(2)=0{,}9772$.

::hint
**Kiến thức:** chuẩn hoá $Z=\frac{X-\mu}\sigma$.

**Gợi ý các bước:**
1. $174$ ứng với $z=1{,}5$.
2. $159$ và $177$ ứng với $z=-1$ và $z=2$.

::solution
$P(X>174)=1-\Phi(1{,}5)=0{,}0668$, khoảng $6{,}7\%$.

$P(159<X<177)=\Phi(2)-\Phi(-1)=0{,}9772-0{,}1587=0{,}8185$, khoảng $81{,}9\%$.

**Đáp số.** Khoảng $6{,}7\%$ và $81{,}9\%$. Ôn lại: [Các phân phối xác suất thường gặp](lesson:uni-prob-distributions).
:::

:::exercise
Số cuộc gọi đến một tổng đài trong một phút có phân phối Poisson với trung bình $3$ cuộc. Tính xác suất trong một phút: a) không có cuộc gọi nào; b) có ít nhất $2$ cuộc gọi.

::hint
**Kiến thức:** $P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}$ với $\lambda=3$.

**Gợi ý các bước:**
1. $P(X=0)=e^{-3}$.
2. $P(X\geq2)=1-P(X=0)-P(X=1)$.

::solution
a) $P(X=0)=e^{-3}\approx0{,}050$. b) $P(X\geq2)=1-e^{-3}(1+3)=1-4e^{-3}\approx0{,}801$.

**Đáp số.** a) Khoảng $0{,}050$; b) khoảng $0{,}801$. Ôn lại: [Các phân phối xác suất thường gặp](lesson:uni-prob-distributions).
:::

:::exercise
Cho bảng phân phối đồng thời của $(X,Y)$:

| | $Y=0$ | $Y=1$ | $Y=2$ |
|---|---|---|---|
| $X=0$ | $0{,}1$ | $0{,}2$ | $0{,}1$ |
| $X=1$ | $0{,}2$ | $0{,}3$ | $0{,}1$ |

Tìm các phân phối biên, tính $\operatorname{cov}(X,Y)$, và cho biết $X$, $Y$ có độc lập không.

::hint
**Kiến thức:** $\operatorname{cov}(X,Y)=E(XY)-E(X)E(Y)$.

**Gợi ý các bước:**
1. Cộng theo hàng, theo cột để được phân phối biên.
2. $E(XY)$ chỉ cần các ô có $x\neq0$, $y\neq0$.

::solution
Biên của $X$: $P(X=0)=0{,}4$, $P(X=1)=0{,}6$. Biên của $Y$: $0{,}3$; $0{,}5$; $0{,}2$. Ta có $E(X)=0{,}6$, $E(Y)=0{,}5+0{,}4=0{,}9$, $E(XY)=1\cdot1\cdot0{,}3+1\cdot2\cdot0{,}1=0{,}5$. Do đó $\operatorname{cov}(X,Y)=0{,}5-0{,}54=-0{,}04$.

$X$, $Y$ không độc lập, vì chẳng hạn $P(X=0,Y=0)=0{,}1\neq0{,}4\cdot0{,}3=0{,}12$ (hiệp phương sai khác $0$ cũng đủ để kết luận).

**Đáp số.** $\operatorname{cov}(X,Y)=-0{,}04$; không độc lập. Ôn lại: [Biến ngẫu nhiên hai chiều](lesson:uni-prob-2d-rv).
:::

## Phần 3. Thống kê

:::exercise Vận dụng
Một lô gồm $100$ bóng đèn, mỗi bóng hỏng độc lập với xác suất $0{,}1$ trong năm đầu. Dùng xấp xỉ chuẩn có hiệu chỉnh liên tục, tính xác suất có không quá $15$ bóng hỏng trong năm đầu. Biết $\Phi(1{,}83)\approx0{,}9664$.

::hint
**Kiến thức:** $B(n;p)\approx N(np;npq)$; $P(X\leq15)\approx\Phi\left(\frac{15{,}5-np}{\sqrt{npq}}\right)$.

**Gợi ý các bước:**
1. $np=10$, $npq=9$, $\sigma=3$.
2. $z=\frac{15{,}5-10}3\approx1{,}83$.

::solution
$P(X\leq15)\approx\Phi(1{,}83)\approx0{,}966$.

Như vậy, nếu nhà cung cấp cam kết "không quá $15$ bóng hỏng mỗi trăm bóng", lời hứa ấy đúng trong khoảng $96{,}6\%$ số lô.

**Đáp số.** Khoảng $0{,}966$. Ôn lại: [Luật số lớn và định lí giới hạn trung tâm](lesson:uni-prob-clt).
:::

:::exercise
a) Cân $36$ gói hàng, được khối lượng trung bình $50$ g, độ lệch chuẩn mẫu $6$ g. Tìm khoảng tin cậy $95\%$ cho khối lượng trung bình. b) Khảo sát $400$ người, có $80$ người dùng một sản phẩm. Tìm khoảng tin cậy $95\%$ cho tỉ lệ người dùng sản phẩm.

::hint
**Kiến thức:** $\overline x\pm1{,}96\frac s{\sqrt n}$; $f\pm1{,}96\sqrt{\frac{f(1-f)}n}$.

**Gợi ý các bước:**
1. a) $\frac s{\sqrt n}=1$.
2. b) $f=0{,}2$, $\sqrt{\frac{0{,}16}{400}}=0{,}02$.

::solution
a) $50\pm1{,}96$, tức $(48{,}04;51{,}96)$ gam.

b) $0{,}2\pm1{,}96\cdot0{,}02=0{,}2\pm0{,}0392$, tức $(0{,}1608;0{,}2392)$, khoảng từ $16\%$ đến $24\%$.

**Đáp số.** a) $(48{,}04;51{,}96)$; b) $(0{,}1608;0{,}2392)$. Ôn lại: [Mẫu thống kê và ước lượng tham số](lesson:uni-stat-estimation).
:::

:::exercise
Thời gian hoàn thành một công việc trước đây trung bình là $20$ phút. Sau khi cải tiến quy trình, đo $25$ lần được trung bình $21{,}2$ phút, độ lệch chuẩn mẫu $3$ phút. Giả sử thời gian có phân phối chuẩn. Với mức ý nghĩa $5\%$, thời gian trung bình có thay đổi không? Biết $t_{0{,}025}(24)=2{,}064$.

::hint
**Kiến thức:** mẫu nhỏ, chưa biết $\sigma$: $t=\frac{\overline x-\mu_0}{s/\sqrt n}$; "thay đổi" là kiểm định hai phía.

**Gợi ý các bước:**
1. $H_0:\mu=20$, $H_1:\mu\neq20$.
2. $\frac s{\sqrt n}=0{,}6$.

::solution
$t=\frac{1{,}2}{0{,}6}=2$. Vì $\lvert t\rvert=2<2{,}064$, chưa đủ cơ sở bác bỏ $H_0$ ở mức $5\%$: dữ liệu chưa cho thấy thời gian trung bình thay đổi.

Kết quả sát ngưỡng; nếu cỡ mẫu lớn hơn một chút với cùng chênh lệch, ta có thể đi đến kết luận khác.

**Đáp số.** Chưa đủ cơ sở kết luận thời gian thay đổi. Ôn lại: [Kiểm định giả thuyết thống kê](lesson:uni-stat-testing).
:::

## Sau khi chấm

Xác suất thống kê có nhiều câu mà một lỗi đặt biến cố ở đầu kéo sai cả lời giải. Khi chấm, bạn hãy đối chiếu từng bước: đã gọi tên biến cố chưa, đã nêu vì sao dùng phân phối ấy chưa, đã viết kết luận bằng lời chưa. Những lỗi về công thức cần đọc lại [tờ công thức Xác suất thống kê](lesson:uni-probability-statistics-formula-sheet). Sau vài ngày, hãy làm lại những câu đã sai mà không nhìn lời giải.
