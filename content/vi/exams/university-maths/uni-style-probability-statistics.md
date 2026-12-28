---
title: "Đề ôn kiểu trắc nghiệm: Xác suất thống kê"
description: Đề 15 câu, 30 phút theo kiểu trắc nghiệm có câu điền đáp số: xác suất có điều kiện, Bayes, phân phối nhị thức, Poisson, chuẩn, ước lượng, kiểm định.
minutes: 30
type: test
---

Xác suất thống kê là môn mà cả khối kĩ thuật lẫn khối kinh tế đều học, và ngày càng nhiều trường cho một phần bài thi dưới dạng trắc nghiệm. Ở dạng này, bạn không có chỗ để trình bày lập luận: chọn sai công thức là mất trọn câu. Đề này giúp bạn tập chọn đúng công thức ngay từ lần đọc đầu.

Đề có 15 câu, làm trong 30 phút, cùng kiểu với [Đề ôn kiểu trắc nghiệm trên máy: Giải tích 1](lesson:uni-style-tech-calculus-1). Đề do Lemonmath soạn, không phải đề thi thật của trường nào. Phần tự luận của môn này, bạn luyện với [Đề ôn cuối kì Xác suất thống kê](lesson:uni-probability-statistics-final).

## Cách làm đề này

| | Câu 1–15 |
|---|---|
| Thời gian | 30 phút |
| Loại câu | 12 câu chọn một phương án, 3 câu điền đáp số |
| Máy tính bỏ túi | được dùng |
| Bảng số | dùng $\Phi(1{,}96) = 0{,}975$ và $\Phi(2) = 0{,}9772$, với $\Phi$ là hàm phân phối chuẩn tắc |

1. Bấm giờ 30 phút, làm liền một lượt rồi bấm nộp để xem điểm.
2. Trước khi tính, bạn gọi tên biến cố hoặc biến ngẫu nhiên bằng một câu ngắn ghi ra nháp. Phần lớn lỗi ở môn này đến từ việc chưa rõ mình đang tính xác suất của cái gì.
3. Câu điền đáp số: viết số thập phân với dấu phẩy, ví dụ $0{,}54$.

## Đề bài

:::quiz test
::mc NB
Cho $P(A) = 0{,}5$, $P(B) = 0{,}4$ và $P(AB) = 0{,}2$. Xác suất $P(A + B)$ bằng
A. $0{,}9$
B. $0{,}7$
C. $0{,}2$
D. $0{,}5$
::key B
Công thức cộng: $P(A + B) = P(A) + P(B) - P(AB) = 0{,}5 + 0{,}4 - 0{,}2 = 0{,}7$.

::sa TH
Hai xạ thủ bắn độc lập, mỗi người một viên, xác suất bắn trúng lần lượt là $0{,}3$ và $0{,}6$. Tính xác suất có đúng một người bắn trúng.
::key 0,54
Đúng một người trúng là "người 1 trúng, người 2 trượt" hoặc "người 1 trượt, người 2 trúng", hai trường hợp xung khắc: $0{,}3 \cdot 0{,}4 + 0{,}7 \cdot 0{,}6 = 0{,}12 + 0{,}42 = 0{,}54$.

::mc VD
Máy I làm ra $60\%$ sản phẩm của một xưởng với tỉ lệ phế phẩm $2\%$, máy II làm ra $40\%$ với tỉ lệ phế phẩm $5\%$. Lấy ngẫu nhiên một sản phẩm thì thấy là phế phẩm. Xác suất sản phẩm đó do máy II làm ra là
A. $0{,}4$
B. $0{,}05$
C. $0{,}032$
D. $0{,}625$
::key D
Xác suất đầy đủ: $P(F) = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05 = 0{,}032$. Theo Bayes, $P(\text{II} \mid F) = \dfrac{0{,}4 \cdot 0{,}05}{0{,}032} = 0{,}625$. Máy II làm ít sản phẩm hơn nhưng lại chiếm phần lớn phế phẩm.

::mc TH
Một hộp có $5$ bi đỏ và $3$ bi xanh. Lấy ngẫu nhiên cùng lúc $2$ bi. Xác suất lấy được $2$ bi đỏ là
A. $\dfrac{5}{14}$
B. $\dfrac{25}{64}$
C. $\dfrac{5}{8}$
D. $\dfrac{3}{14}$
::key A
$P = \dfrac{C_5^2}{C_8^2} = \dfrac{10}{28} = \dfrac{5}{14}$. Phương án $\dfrac{25}{64}$ là đáp số khi lấy có hoàn lại.

::sa TH
Biến ngẫu nhiên $X$ có $P(X = 0) = 0{,}2$, $P(X = 1) = 0{,}5$, $P(X = 2) = 0{,}3$. Tính phương sai $V(X)$.
::key 0,49
$E(X) = 0{,}5 + 0{,}6 = 1{,}1$ và $E(X^2) = 0{,}5 + 1{,}2 = 1{,}7$. Vậy $V(X) = E(X^2) - [E(X)]^2 = 1{,}7 - 1{,}21 = 0{,}49$.

::mc NB
Cho $X \sim B(10;\ 0{,}2)$. Kì vọng và phương sai của $X$ lần lượt là
A. $2$ và $2$
B. $0{,}2$ và $0{,}16$
C. $2$ và $1{,}6$
D. $10$ và $1{,}6$
::key C
Với phân phối nhị thức, $E(X) = np = 2$ và $V(X) = np(1 - p) = 10 \cdot 0{,}2 \cdot 0{,}8 = 1{,}6$.

::mc TH
Số cuộc gọi đến một tổng đài trong một phút là biến ngẫu nhiên có phân phối Poisson với trung bình $2$. Xác suất trong một phút không có cuộc gọi nào xấp xỉ
A. $0{,}2707$
B. $0{,}1353$
C. $0{,}5$
D. $0$
::key B
$P(X = 0) = e^{-\lambda}\dfrac{\lambda^0}{0!} = e^{-2} \approx 0{,}1353$. Phương án $0{,}2707 = 2e^{-2}$ là $P(X = 1)$.

::mc TH
Biến ngẫu nhiên $X$ có hàm mật độ $f(x) = kx^2$ khi $x \in [0; 3]$ và $f(x) = 0$ ở ngoài đoạn ấy. Hằng số $k$ bằng
A. $\dfrac{1}{9}$
B. $\dfrac{1}{3}$
C. $9$
D. $\dfrac{1}{27}$
::key A
Điều kiện $\displaystyle\int_0^3 kx^2\,dx = 9k = 1$ cho $k = \dfrac{1}{9}$.

::mc TH
Thời gian chờ (phút) của một khách có phân phối mũ với trung bình $4$ phút. Xác suất khách phải chờ quá $4$ phút xấp xỉ
A. $0{,}5$
B. $0{,}6321$
C. $0{,}25$
D. $0{,}3679$
::key D
Trung bình $4$ nên $\lambda = \dfrac{1}{4}$, và $P(X > 4) = e^{-4\lambda} = e^{-1} \approx 0{,}3679$. Với phân phối mũ, xác suất vượt quá giá trị trung bình luôn là $e^{-1}$, không phải $0{,}5$.

::mc TH
Cho $X \sim N(50;\ 4^2)$. Xác suất $P(X < 58)$ xấp xỉ
A. $0{,}9545$
B. $0{,}5$
C. $0{,}9772$
D. $0{,}975$
::key C
Chuẩn hoá: $P(X < 58) = \Phi\left(\dfrac{58 - 50}{4}\right) = \Phi(2) \approx 0{,}9772$.

::sa TH
Hai biến ngẫu nhiên độc lập $X, Y$ có $V(X) = 1$, $V(Y) = 2$. Tính $V(2X - 3Y + 1)$.
::key 22
Với $X, Y$ độc lập: $V(2X - 3Y + 1) = 4V(X) + 9V(Y) = 4 + 18 = 22$. Hằng số $1$ không làm thay đổi phương sai, và dấu trừ cũng không làm phương sai giảm đi.

::mc VD
Lấy mẫu ngẫu nhiên cỡ $n = 100$ từ tổng thể có độ lệch chuẩn $\sigma = 10$. Theo định lí giới hạn trung tâm, xác suất trung bình mẫu $\overline{X}$ lệch khỏi trung bình tổng thể không quá $2$ xấp xỉ
A. $0{,}9545$
B. $0{,}9772$
C. $0{,}6827$
D. $0{,}1587$
::key A
$\overline{X}$ xấp xỉ chuẩn với độ lệch chuẩn $\dfrac{\sigma}{\sqrt{n}} = 1$. Vậy $P(|\overline{X} - \mu| < 2) \approx 2\Phi(2) - 1 = 0{,}9545$.

::mc TH
Một mẫu cỡ $n = 36$ có trung bình $\overline{x} = 20$ và độ lệch chuẩn mẫu $s = 3$. Khoảng tin cậy $95\%$ cho trung bình tổng thể (dùng phân phối chuẩn vì mẫu lớn) là
A. $(19{,}5;\ 20{,}5)$
B. $(19{,}02;\ 20{,}98)$
C. $(14{,}12;\ 25{,}88)$
D. $(19{,}18;\ 20{,}82)$
::key B
Sai số $\varepsilon = 1{,}96 \cdot \dfrac{s}{\sqrt{n}} = 1{,}96 \cdot 0{,}5 = 0{,}98$, nên khoảng tin cậy là $(19{,}02;\ 20{,}98)$. Phương án C quên chia cho $\sqrt{n}$.

::mc VD
Kiểm định $H_0: \mu = 50$ với đối thuyết $H_1: \mu \ne 50$, biết $\sigma = 5$, mẫu cỡ $n = 25$ có $\overline{x} = 52$, mức ý nghĩa $5\%$. Kết luận nào đúng?
A. Chấp nhận $H_0$ vì $52$ gần $50$
B. Chấp nhận $H_0$ vì giá trị kiểm định bằng $0{,}4$
C. Bác bỏ $H_0$ vì giá trị kiểm định bằng $0{,}4$
D. Bác bỏ $H_0$ vì giá trị kiểm định bằng $2 > 1{,}96$
::key D
Giá trị kiểm định $z = \dfrac{\overline{x} - \mu_0}{\sigma/\sqrt{n}} = \dfrac{2}{1} = 2$. Vì $|z| > 1{,}96$, ta bác bỏ $H_0$. Phương án B quên chia cho $\sqrt{n}$ ở mẫu số.

::mc TH
Hai biến ngẫu nhiên $X, Y$ có $E(X) = E(Y) = 2$, $V(X) = V(Y) = 2$ và $E(XY) = 5$. Hệ số tương quan của $X$ và $Y$ bằng
A. $1$
B. $2{,}5$
C. $0{,}5$
D. $0$
::key C
$\operatorname{cov}(X, Y) = E(XY) - E(X)E(Y) = 5 - 4 = 1$, nên $\rho = \dfrac{\operatorname{cov}(X, Y)}{\sqrt{V(X)V(Y)}} = \dfrac{1}{2} = 0{,}5$.
:::

## Sau khi chấm

Câu nào sai, bạn ôn lại đúng bài ấy rồi làm lại câu đó sau một ngày.

- Câu 1, 2, 4: Ôn lại: [Biến cố và xác suất](lesson:uni-prob-events)
- Câu 3: Ôn lại: [Xác suất có điều kiện và công thức Bayes](lesson:uni-prob-conditional-bayes)
- Câu 5, 11: Ôn lại: [Biến ngẫu nhiên rời rạc](lesson:uni-prob-discrete-rv)
- Câu 6, 7, 10: Ôn lại: [Các phân phối xác suất thường gặp](lesson:uni-prob-distributions)
- Câu 8, 9: Ôn lại: [Biến ngẫu nhiên liên tục](lesson:uni-prob-continuous-rv)
- Câu 12: Ôn lại: [Luật số lớn và định lí giới hạn trung tâm](lesson:uni-prob-clt)
- Câu 13: Ôn lại: [Mẫu thống kê và ước lượng tham số](lesson:uni-stat-estimation)
- Câu 14: Ôn lại: [Kiểm định giả thuyết thống kê](lesson:uni-stat-testing)
- Câu 15: Ôn lại: [Biến ngẫu nhiên hai chiều](lesson:uni-prob-2d-rv)

Ở đề này, ba phương án nhiễu hay "bắt" nhất là lấy có hoàn lại thay cho không hoàn lại (câu 4), quên chia cho $\sqrt{n}$ (câu 13 và 14), và nghĩ rằng phương sai của hiệu nhỏ hơn phương sai của từng biến (câu 11). Nếu bạn rơi vào một trong số đó, [Tờ công thức Xác suất thống kê](lesson:uni-probability-statistics-formula-sheet) có đủ các công thức để bạn đối chiếu lại.
