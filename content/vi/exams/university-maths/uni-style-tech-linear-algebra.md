---
title: "Đề ôn kiểu trắc nghiệm trên máy: Đại số (khối kĩ thuật)"
description: Đề 15 câu, 30 phút theo kiểu thi trắc nghiệm trên máy của khối kĩ thuật: số phức, định thức, hạng, hệ phương trình, không gian vectơ, trị riêng.
minutes: 30
type: test
---

Môn Đại số ở năm nhất có rất nhiều khái niệm mới, và đề trắc nghiệm trên máy thường hỏi thẳng vào chỗ dễ nhầm giữa các khái niệm ấy: hạng với định thức, không gian con với tập con bất kì, trị riêng của $A$ với trị riêng của $A^2$. Đề này giúp bạn tập nhận ra những chỗ ấy thật nhanh.

Đề có 15 câu, làm trong 30 phút. Đề do Lemonmath soạn, theo cùng kiểu với [Đề ôn kiểu trắc nghiệm trên máy: Giải tích 1](lesson:uni-style-tech-calculus-1), tức là dựa trên cấu trúc đề minh hoạ các học phần Toán đại cương mà Viện Toán ứng dụng và Tin học, Đại học Bách khoa Hà Nội đăng công khai. Đây không phải đề thi thật của trường nào.

## Cách làm đề này

| | Câu 1–15 |
|---|---|
| Thời gian | 30 phút |
| Loại câu | 12 câu chọn một phương án, 3 câu điền đáp số |
| Tài liệu | không dùng tài liệu |

1. Bấm giờ 30 phút và làm liền một lượt. Hết giờ thì bấm nộp để xem điểm.
2. Với câu hỏi về định thức hay hạng, bạn biến đổi sơ cấp trên dòng trước khi khai triển: thường chỉ sau một hai bước là thấy ngay đáp án.
3. Câu điền đáp số chỉ cần một số nguyên.

## Đề bài

:::quiz test
::mc NB
Số phức $(1 + i)^{10}$ bằng
A. $32$
B. $32i$
C. $-32i$
D. $1024i$
::key B
$1 + i = \sqrt{2}\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)$. Theo công thức Moivre, $(1 + i)^{10} = 2^5\left(\cos\dfrac{5\pi}{2} + i\sin\dfrac{5\pi}{2}\right) = 32i$.

::mc TH
Số nào sau đây là một nghiệm của phương trình $z^3 = -8$?
A. $2$
B. $-1 + i\sqrt{3}$
C. $1 + i\sqrt{3}$
D. $2i$
::key C
$-8 = 8(\cos\pi + i\sin\pi)$, nên các nghiệm là $2\left(\cos\dfrac{\pi + 2k\pi}{3} + i\sin\dfrac{\pi + 2k\pi}{3}\right)$, $k = 0, 1, 2$, tức là $1 + i\sqrt{3}$, $-2$ và $1 - i\sqrt{3}$. Số $-1 + i\sqrt{3}$ có lập phương bằng $8$, không phải $-8$.

::mc TH
Phủ định của mệnh đề "$\forall x,\ P(x) \Rightarrow Q(x)$" là
A. $\exists x,\ P(x) \wedge \overline{Q(x)}$
B. $\forall x,\ P(x) \wedge \overline{Q(x)}$
C. $\exists x,\ \overline{P(x)} \Rightarrow \overline{Q(x)}$
D. $\forall x,\ \overline{P(x)} \vee Q(x)$
::key A
Phủ định của "với mọi" là "tồn tại", và $P \Rightarrow Q$ tương đương $\overline{P} \vee Q$, nên phủ định của nó là $P \wedge \overline{Q}$.

::sa TH
Tính định thức $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 3 & 4 \\ 3 & 4 & 6 \end{vmatrix}$.
::key -1
Lấy $d_2 - 2d_1$ và $d_3 - 3d_1$: định thức bằng $\begin{vmatrix} 1 & 2 & 3 \\ 0 & -1 & -2 \\ 0 & -2 & -3 \end{vmatrix} = (-1)(-3) - (-2)(-2) = 3 - 4 = -1$.

::mc TH
Cho $A$ là ma trận vuông cấp 3 với $\det A = 4$. Khi đó $\det(2A^{-1})$ bằng
A. $\dfrac{1}{2}$
B. $8$
C. $32$
D. $2$
::key D
$\det(2A^{-1}) = 2^3\det(A^{-1}) = \dfrac{8}{\det A} = 2$. Hệ số $2$ ra ngoài thành $2^3$ vì ma trận có ba dòng.

::mc VD
Cho $A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 4 & m \\ 1 & 2 & 3 \end{pmatrix}$. Khẳng định nào đúng?
A. $r(A) = 1$ khi $m = 2$
B. $r(A) = 2$ với mọi $m$
C. $r(A) = 3$ khi $m \ne 2$
D. $r(A) = 2$ khi $m = 2$ và $r(A) = 3$ khi $m \ne 2$
::key B
Cột 2 gấp đôi cột 1 nên $r(A) \le 2$. Dòng 1 và dòng 3 không tỉ lệ nên $r(A) \ge 2$. Vậy $r(A) = 2$ với mọi $m$. Đây là chỗ hay nhầm: thấy tham số là vội nghĩ hạng phải thay đổi.

::mc TH
Hệ $\begin{cases} x + y + z = 1 \\ x + my + z = 2 \\ x + y + mz = 3 \end{cases}$ có nghiệm duy nhất khi và chỉ khi
A. $m \ne 1$
B. $m \ne 0$
C. $m = 1$
D. với mọi $m$
::key A
Định thức của ma trận hệ số bằng $(m - 1)^2$. Theo định lí Cramer, hệ có nghiệm duy nhất khi định thức khác $0$, tức là $m \ne 1$.

::mc NB
Ma trận nghịch đảo của $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ là
A. $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$
B. $\begin{pmatrix} -3 & 1 \\ 5 & -2 \end{pmatrix}$
C. $\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$
D. $\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$
::key C
$\det A = 1$. Với ma trận cấp 2, đổi chỗ hai phần tử trên đường chéo chính, đổi dấu hai phần tử còn lại rồi chia cho định thức.

::mc TH
Tập nào sau đây là không gian vectơ con của $\mathbb{R}^3$?
A. $\{(x, y, z) : x + 2y - z = 1\}$
B. $\{(x, y, z) : x \ge 0\}$
C. $\{(x, y, z) : xy = 0\}$
D. $\{(x, y, z) : x + 2y - z = 0\}$
::key D
Tập D là tập nghiệm của một phương trình tuyến tính thuần nhất nên đóng với phép cộng và phép nhân vô hướng. Tập A không chứa vectơ $0$; tập B không đóng với phép nhân với số âm; tập C không đóng với phép cộng, vì $(1, 0, 0) + (0, 1, 0) = (1, 1, 0)$.

::sa TH
Tìm số chiều của không gian nghiệm của hệ thuần nhất $\begin{cases} x_1 + x_2 + x_4 = 0 \\ x_2 + x_3 + x_4 = 0 \\ x_1 + 2x_2 + x_3 + 2x_4 = 0 \end{cases}$
::key 2
Phương trình thứ ba bằng tổng hai phương trình đầu, nên ma trận hệ số có hạng $2$. Số chiều không gian nghiệm bằng số ẩn trừ hạng: $4 - 2 = 2$.

::mc TH
Cho ánh xạ tuyến tính $f: \mathbb{R}^3 \to \mathbb{R}^2$, $f(x, y, z) = (x + y,\ y + z)$. Số chiều của $\operatorname{Ker} f$ là
A. $0$
B. $1$
C. $2$
D. $3$
::key B
$f(x, y, z) = 0$ khi $x = -y$ và $z = -y$, nên $\operatorname{Ker} f = \operatorname{span}\{(1, -1, 1)\}$ có số chiều $1$. Cũng có thể dùng $\dim\operatorname{Ker} f = 3 - \dim\operatorname{Im} f = 3 - 2$.

::mc NB
Các trị riêng của ma trận $\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ là
A. $2$ và $5$
B. $-2$ và $-5$
C. $1$ và $6$
D. $3$ và $4$
::key A
Đa thức đặc trưng $\lambda^2 - 7\lambda + 10 = 0$ cho $\lambda = 2$ và $\lambda = 5$. Kiểm tra nhanh: tổng bằng vết $7$, tích bằng định thức $10$.

::sa VD
Ma trận vuông $A$ cấp 3 có các trị riêng $1, 2, 3$. Tính $\det(A^2 + I)$.
::key 100
Nếu $Av = \lambda v$ thì $(A^2 + I)v = (\lambda^2 + 1)v$, nên $A^2 + I$ có các trị riêng $2, 5, 10$. Định thức bằng tích các trị riêng: $2 \cdot 5 \cdot 10 = 100$.

::mc TH
Dạng toàn phương $\omega(x, y) = x^2 + 2xy + my^2$ xác định dương khi và chỉ khi
A. $m > 0$
B. $m \ge 1$
C. $m < 1$
D. $m > 1$
::key D
Ma trận của dạng là $\begin{pmatrix} 1 & 1 \\ 1 & m \end{pmatrix}$. Theo tiêu chuẩn Sylvester cần $1 > 0$ và $m - 1 > 0$. Khi $m = 1$ thì $\omega = (x + y)^2$ chỉ nửa xác định dương.

::mc NB
Trong $\mathbb{R}^3$ với tích vô hướng chính tắc, hai vectơ $u = (1, 2, -1)$ và $v = (2, m, 4)$ trực giao khi
A. $m = -1$
B. $m = 0$
C. $m = 1$
D. $m = 2$
::key C
$\langle u, v\rangle = 2 + 2m - 4 = 0$ khi $m = 1$.
:::

## Sau khi chấm

Câu nào sai, bạn ôn lại đúng bài ấy, rồi làm lại câu đó sau một ngày mà không nhìn lời giải.

- Câu 1, 2: Ôn lại: [Số phức](lesson:uni-complex-numbers)
- Câu 3: Ôn lại: [Mệnh đề, lượng từ, tập hợp và ánh xạ](lesson:uni-logic-sets-maps)
- Câu 4, 5: Ôn lại: [Định thức](lesson:uni-determinants)
- Câu 6, 8: Ôn lại: [Ma trận nghịch đảo và hạng của ma trận](lesson:uni-inverse-rank)
- Câu 7: Ôn lại: [Hệ phương trình tuyến tính](lesson:uni-linear-systems)
- Câu 9, 10: Ôn lại: [Không gian vectơ và độc lập tuyến tính](lesson:uni-vector-spaces), [Cơ sở, số chiều và đổi toạ độ](lesson:uni-basis-dimension)
- Câu 11: Ôn lại: [Ánh xạ tuyến tính](lesson:uni-linear-maps)
- Câu 12, 13: Ôn lại: [Trị riêng, vectơ riêng và chéo hoá](lesson:uni-eigen)
- Câu 14: Ôn lại: [Dạng toàn phương và ma trận đối xứng](lesson:uni-quadratic-forms)
- Câu 15: Ôn lại: [Không gian Euclid, trực giao và bình phương tối thiểu](lesson:uni-euclidean-spaces)

Ba câu hay làm mất điểm nhất ở đề kiểu này là câu 5, câu 6 và câu 9: một câu quên mũ khi đưa hằng số ra khỏi định thức, một câu vội kết luận hạng thay đổi theo tham số, một câu quên kiểm tra vectơ $0$. Nếu bạn sai một trong ba câu ấy, hãy đọc lại [Tờ công thức Đại số tuyến tính](lesson:uni-linear-algebra-formula-sheet) và tự đặt thêm một câu tương tự cho mình.
