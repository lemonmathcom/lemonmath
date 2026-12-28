---
title: "Đề ôn trắc nghiệm Toán cho các nhà kinh tế (khối kinh tế)"
description: Đề 20 câu, 30 phút theo kiểu đề trắc nghiệm của khối kinh tế: cận biên, hệ số co giãn, lợi nhuận tối đa, thặng dư, lãi kép liên tục, hàm sản xuất.
minutes: 30
type: test
---

Ở các trường kinh tế, môn Toán năm nhất hiếm khi hỏi một phép tính khô khan. Mỗi đạo hàm đi kèm một ý nghĩa: doanh thu cận biên, hệ số co giãn của cầu, sản phẩm cận biên của lao động. Đề này giúp bạn tập đọc nhanh câu hỏi kinh tế, nhận ra phép toán nằm phía sau, rồi tính cho đúng.

Đề có 20 câu, làm trong 30 phút. Đề do Lemonmath soạn, theo cấu trúc đề thi Toán cho các nhà kinh tế mà Khoa Toán kinh tế, Đại học Kinh tế Quốc dân đăng công khai: 40 câu trắc nghiệm bốn phương án trong 60 phút, không dùng tài liệu. Đề này dài bằng một nửa đề ấy với tỉ lệ thời gian như cũ, nên cũng là nửa đầu của một buổi thi thật. Đây không phải đề thi thật của trường nào.

## Cách làm đề này

| | Câu 1–20 |
|---|---|
| Thời gian | 30 phút |
| Loại câu | 17 câu chọn một phương án, 3 câu điền đáp số |
| Máy tính bỏ túi | được dùng |

1. Bấm giờ 30 phút, làm liền một lượt rồi bấm nộp để xem điểm.
2. Gặp câu hỏi có lời văn, bạn gạch chân ba thứ trước khi tính: đại lượng nào là biến, đại lượng nào là hàm, và đề hỏi giá trị, đạo hàm hay tích phân.
3. Câu điền đáp số chỉ cần một số nguyên. Câu có số thập phân được làm tròn đến hai chữ số sau dấu phẩy.

## Đề bài

:::quiz test
::mc TH
Hàm cầu của một mặt hàng là $Q = 100 - 2P$. Doanh thu cận biên tại mức sản lượng $Q = 30$ bằng
A. $20$
B. $30$
C. $40$
D. $10$
::key A
Từ hàm cầu, $P = 50 - \dfrac{Q}{2}$, nên doanh thu $R(Q) = PQ = 50Q - \dfrac{Q^2}{2}$ và $MR = R'(Q) = 50 - Q$. Tại $Q = 30$: $MR = 20$.

::mc TH
Với hàm cầu $Q = 100 - 2P$, hệ số co giãn của cầu theo giá tại mức giá $P = 20$ là
A. $-2$
B. $-\dfrac{1}{2}$
C. $-\dfrac{2}{3}$
D. $-\dfrac{3}{2}$
::key C
$\varepsilon = \dfrac{dQ}{dP}\cdot\dfrac{P}{Q}$. Tại $P = 20$ thì $Q = 60$, nên $\varepsilon = -2 \cdot \dfrac{20}{60} = -\dfrac{2}{3}$: giá tăng $1\%$ thì lượng cầu giảm khoảng $0{,}67\%$.

::mc TH
Hàm tổng chi phí $C(Q) = Q^3 - 6Q^2 + 15Q + 20$. Chi phí cận biên nhỏ nhất bằng
A. $2$
B. $3$
C. $12$
D. $15$
::key B
$MC = C'(Q) = 3Q^2 - 12Q + 15$ là một parabol có đỉnh tại $Q = 2$, nên $MC$ nhỏ nhất bằng $12 - 24 + 15 = 3$. Lưu ý: đề hỏi giá trị của $MC$, không hỏi $Q$.

::sa VD
Một hãng độc quyền có hàm cầu ngược $P = 60 - Q$ và hàm chi phí $C(Q) = Q^2 + 12Q + 20$. Tìm lợi nhuận lớn nhất của hãng.
::key 268
Lợi nhuận $\pi(Q) = (60 - Q)Q - Q^2 - 12Q - 20 = -2Q^2 + 48Q - 20$. $\pi'(Q) = 0$ khi $Q = 12$, và $\pi'' = -4 < 0$. Lợi nhuận lớn nhất $\pi(12) = -288 + 576 - 20 = 268$.

::mc NB
Cho hàm cầu $Q_D = 40 - 2P$ và hàm cung $Q_S = -5 + 3P$. Điểm cân bằng thị trường $(P; Q)$ là
A. $(9; 18)$
B. $(8; 24)$
C. $(10; 20)$
D. $(9; 22)$
::key D
Cho $Q_D = Q_S$: $40 - 2P = -5 + 3P$, nên $P = 9$ và $Q = 40 - 18 = 22$.

::mc VD
Hàm cầu ngược $P = 50 - Q^2$, thị trường đang bán $Q_0 = 5$ đơn vị. Thặng dư tiêu dùng bằng
A. $\dfrac{125}{3}$
B. $\dfrac{250}{3}$
C. $125$
D. $\dfrac{375}{2}$
::key B
Tại $Q_0 = 5$ thì $P_0 = 25$. Thặng dư tiêu dùng $\displaystyle CS = \int_0^5 (50 - Q^2)\,dQ - P_0Q_0 = 250 - \frac{125}{3} - 125 = \frac{250}{3}$.

::mc TH
Gửi $100$ triệu đồng với lãi suất $8\%$ một năm, tính lãi kép liên tục. Sau $5$ năm, số tiền (triệu đồng) xấp xỉ
A. $140{,}00$
B. $146{,}93$
C. $149{,}18$
D. $108{,}33$
::key C
Lãi kép liên tục: $V = V_0e^{rt} = 100e^{0{,}4} \approx 149{,}18$. Phương án $146{,}93 = 100 \cdot 1{,}08^5$ là lãi kép theo năm, không phải liên tục.

::mc TH
Giá trị hiện tại của khoản $200$ triệu đồng nhận được sau $10$ năm, với lãi suất $5\%$ một năm tính liên tục, xấp xỉ (triệu đồng)
A. $121{,}31$
B. $122{,}78$
C. $100{,}00$
D. $164{,}87$
::key A
$PV = Ve^{-rt} = 200e^{-0{,}5} \approx 121{,}31$. Phương án $122{,}78 = \dfrac{200}{1{,}05^{10}}$ là chiết khấu theo năm.

::mc NB
Giới hạn $\displaystyle\lim_{x \to +\infty}\left(1 + \frac{2}{x}\right)^x$ bằng
A. $1$
B. $e$
C. $2e$
D. $e^2$
::key D
Viết $\left(1 + \dfrac{2}{x}\right)^x = \left[\left(1 + \dfrac{2}{x}\right)^{x/2}\right]^2 \to e^2$. Đây cũng là lí do lãi kép liên tục có dạng $e^{rt}$.

::sa TH
Hàm sản xuất $Q = 10K^{0{,}4}L^{0{,}6}$. Tính sản phẩm cận biên của lao động $MP_L$ tại $K = 32$, $L = 1$.
::key 24
$MP_L = \dfrac{\partial Q}{\partial L} = 6K^{0{,}4}L^{-0{,}4}$. Vì $32^{0{,}4} = 2^2 = 4$, nên $MP_L = 6 \cdot 4 \cdot 1 = 24$.

::mc TH
Với hàm sản xuất $Q = 10K^{0{,}4}L^{0{,}6}$, hệ số co giãn của sản lượng theo lao động bằng
A. $0{,}6$
B. $0{,}4$
C. $6$
D. $1$
::key A
$\varepsilon_{Q/L} = \dfrac{\partial Q}{\partial L}\cdot\dfrac{L}{Q} = \dfrac{6K^{0{,}4}L^{-0{,}4}\cdot L}{10K^{0{,}4}L^{0{,}6}} = 0{,}6$. Với hàm Cobb–Douglas, hệ số co giãn theo mỗi yếu tố chính là số mũ của yếu tố ấy.

::mc NB
Cho $z = x^2y^3$. Đạo hàm riêng cấp hai $z''_{xy}$ bằng
A. $2xy^3$
B. $6x^2y$
C. $6xy^2$
D. $3x^2y^2$
::key C
$z'_x = 2xy^3$, lấy tiếp đạo hàm theo $y$: $z''_{xy} = 6xy^2$.

::mc VD
Hàm $f(x, y) = x^3 - 3x + y^2 - 2y$
A. đạt cực tiểu tại $(-1; 1)$
B. đạt cực tiểu tại $(1; 1)$ và không đạt cực trị tại $(-1; 1)$
C. đạt cực đại tại $(-1; 1)$ và cực tiểu tại $(1; 1)$
D. đạt cực tiểu tại cả $(1; 1)$ và $(-1; 1)$
::key B
Điểm dừng: $3x^2 - 3 = 0$, $2y - 2 = 0$, cho $(\pm 1; 1)$. Với $A = 6x$, $B = 0$, $C = 2$: tại $(1; 1)$, $AC - B^2 = 12 > 0$ và $A > 0$, cực tiểu; tại $(-1; 1)$, $AC - B^2 = -12 < 0$, không có cực trị.

::mc TH
Dân số $y(t)$ của một đô thị (nghìn người) tăng theo quy luật $y' = 0{,}05y$, với $y(0) = 200$. Khi đó
A. $y(t) = 200 + 0{,}05t$
B. $y(t) = 200e^{-0{,}05t}$
C. $y(t) = 0{,}05e^{200t}$
D. $y(t) = 200e^{0{,}05t}$
::key D
Phương trình tách biến $\dfrac{dy}{y} = 0{,}05\,dt$ cho $y = Ce^{0{,}05t}$, và $y(0) = 200$ cho $C = 200$.

::sa TH
Một dòng thu nhập đều $100$ triệu đồng mỗi năm, kéo dài mãi mãi, với lãi suất $10\%$ một năm tính liên tục. Giá trị hiện tại $\displaystyle\int_0^{+\infty} 100e^{-0{,}1t}\,dt$ bằng bao nhiêu triệu đồng?
::key 1000
$\displaystyle\int_0^{+\infty} 100e^{-0{,}1t}\,dt = \lim_{b \to +\infty}\left[-1000e^{-0{,}1t}\right]_0^b = 1000$.

::mc NB
Hàm tổng chi phí $C(Q) = 5Q + 200$. Khi sản lượng $Q$ rất lớn, chi phí trung bình dần tới
A. $5$
B. $200$
C. $0$
D. $205$
::key A
$AC = \dfrac{C(Q)}{Q} = 5 + \dfrac{200}{Q} \to 5$: chi phí cố định được chia cho rất nhiều sản phẩm nên gần như không đáng kể. Đường $AC = 5$ là tiệm cận ngang.

::mc TH
Đồ thị hàm $y = x^3 - 6x^2$ có điểm uốn tại
A. $x = 0$
B. $x = 4$
C. $x = 2$
D. $x = -2$
::key C
$y'' = 6x - 12$ đổi dấu tại $x = 2$, nên đồ thị có điểm uốn tại $x = 2$.

::mc TH
Hàm chi phí $C(Q) = Q^2 + 5Q$. Khi sản lượng tăng từ $10$ lên $10{,}2$, chi phí tăng xấp xỉ
A. $25$
B. $5$
C. $2{,}5$
D. $0{,}2$
::key B
$\Delta C \approx C'(10)\,\Delta Q = 25 \cdot 0{,}2 = 5$. Giá trị đúng là $5{,}04$, rất gần.

::mc VD
Lượng cầu $Q = 200 - P^2$, giá $P$ tăng với tốc độ $0{,}5$ mỗi tháng. Khi $P = 8$, lượng cầu thay đổi với tốc độ
A. $8$ mỗi tháng
B. $-16$ mỗi tháng
C. $-4$ mỗi tháng
D. $-8$ mỗi tháng
::key D
Theo quy tắc hàm hợp, $\dfrac{dQ}{dt} = \dfrac{dQ}{dP}\cdot\dfrac{dP}{dt} = -2P \cdot 0{,}5 = -8$: lượng cầu giảm $8$ đơn vị mỗi tháng.

::mc TH
Giá trị lớn nhất và nhỏ nhất của $f(x) = x^3 - 3x^2$ trên đoạn $[-1; 3]$ lần lượt là
A. $0$ và $-2$
B. $0$ và $-4$
C. $4$ và $-4$
D. $0$ và $-20$
::key B
$f'(x) = 3x^2 - 6x = 0$ khi $x = 0$ hoặc $x = 2$. So sánh $f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$: lớn nhất là $0$, nhỏ nhất là $-4$.
:::

## Sau khi chấm

Đề này dùng phần lớn kiến thức của Giải tích 1, chỉ khoác thêm lời văn kinh tế. Câu nào sai, bạn ôn lại phần toán phía sau câu ấy.

- Câu 1, 2, 3, 18, 19: Ôn lại: [Đạo hàm và vi phân](lesson:uni-derivatives-differentials)
- Câu 4, 17, 20: Ôn lại: [Khảo sát hàm số và tiệm cận](lesson:uni-curve-sketching)
- Câu 6, 15: Ôn lại: [Tích phân xác định và ứng dụng](lesson:uni-definite-integral-applications), [Tích phân suy rộng](lesson:uni-improper-integrals)
- Câu 9: Ôn lại: [Giới hạn của dãy số](lesson:uni-sequence-limits)
- Câu 10, 11, 12: Ôn lại: [Hàm nhiều biến: giới hạn, đạo hàm riêng và vi phân](lesson:uni-multivariable-differential)
- Câu 13: Ôn lại: [Cực trị của hàm nhiều biến](lesson:uni-multivariable-extrema)
- Câu 14: Ôn lại: [Phương trình vi phân cấp một tách biến và đẳng cấp](lesson:uni-ode-separable)

Các phương án nhiễu ở câu 3, 7 và 8 được đặt ra có chủ ý: lãi kép theo năm thay cho lãi kép liên tục, và giá trị của $Q$ thay cho giá trị của $MC$. Nếu bạn chọn nhầm một trong số đó, lỗi không nằm ở phép tính mà ở chỗ đọc đề, và chỉ cần tập thói quen gạch chân đại lượng được hỏi là sửa được.
