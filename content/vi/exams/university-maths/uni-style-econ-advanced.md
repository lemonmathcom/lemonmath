---
title: "Đề ôn Toán cao cấp khối kinh tế: trắc nghiệm và tự luận"
description: Đề 90 phút gồm 15 câu trắc nghiệm và 3 bài tự luận: ma trận, mô hình Leontief, cân bằng thị trường, cực trị có điều kiện, thuế và lợi nhuận.
minutes: 90
type: test
---

Nhiều trường kinh tế ra đề Toán cao cấp gồm hai phần: phần trắc nghiệm kiểm tra bạn có nắm chắc các khái niệm và phép tính hay không, phần tự luận kiểm tra bạn có trình bày được một bài toán kinh tế từ đầu đến cuối hay không. Đề này giúp bạn luyện cả hai, và nhất là luyện cách chia thời gian giữa chúng.

Đề do Lemonmath soạn, theo cách đánh giá ghi trong đề cương học phần Toán cao cấp của Trường Đại học Kinh tế – Luật, Đại học Quốc gia TP.HCM: bài thi cuối kì gồm phần trắc nghiệm chiếm $60\%$ và phần tự luận chiếm $40\%$. Thời gian 90 phút và số câu là lựa chọn của Lemonmath. Đây không phải đề thi thật của trường nào.

## Cách làm đề này

| | Phần I: trắc nghiệm | Phần II: tự luận |
|---|---|---|
| Nội dung | 15 câu, mỗi câu $0{,}4$ điểm | Bài 1 ($1{,}5$ điểm), Bài 2 ($1{,}5$ điểm), Bài 3 ($1$ điểm) |
| Thời gian gợi ý | 40 phút | 50 phút |
| Máy tính bỏ túi | được dùng | được dùng |

1. Làm phần trắc nghiệm trước, hết 40 phút thì bấm nộp để xem điểm phần này.
2. Phần tự luận viết ra giấy, trình bày đủ các bước như khi thi. Làm xong mới mở gợi ý và lời giải để tự chấm theo thang điểm ghi ở đầu mỗi lời giải.
3. Ở phần tự luận, mỗi kết quả kinh tế nên kèm một câu giải thích ý nghĩa. Phần lớn đề kinh tế dành riêng một phần điểm cho câu giải thích ấy.

## Phần I: trắc nghiệm (6 điểm)

:::quiz test
::mc NB
Cho $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. Ma trận $A^2 - 5A$ bằng
A. $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$
B. $\begin{pmatrix} -2 & 0 \\ 0 & -2 \end{pmatrix}$
C. $\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$
D. $\begin{pmatrix} 2 & 10 \\ 15 & 2 \end{pmatrix}$
::key C
$A^2 = \begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}$, nên $A^2 - 5A = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 2I$. Đây cũng là định lí Cayley–Hamilton: $A^2 - 5A - 2I = 0$.

::mc TH
Định thức $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix}$ bằng
A. $(b - a)(c - a)(c - b)$
B. $(a - b)(c - a)(c - b)$
C. $abc$
D. $(b - a)(c - a)(b + c)$
::key A
Lấy $c_2 - c_1$, $c_3 - c_1$ rồi đặt nhân tử chung $(b - a)$ và $(c - a)$, phần còn lại là $\begin{vmatrix} 1 & 1 \\ b + a & c + a \end{vmatrix} = c - b$. Đây là định thức Vandermonde.

::mc VD
Thị trường hai hàng hoá có $Q_{D1} = 10 - 2P_1 + P_2$, $Q_{S1} = -2 + 2P_1$, $Q_{D2} = 15 + P_1 - P_2$, $Q_{S2} = 4 + P_2$. Giá cân bằng $(P_1; P_2)$ là
A. $(8; 5)$
B. $(4; 4)$
C. $(6; 12)$
D. $(5; 8)$
::key D
Cân bằng từng thị trường cho hệ $\begin{cases} 4P_1 - P_2 = 12 \\ -P_1 + 2P_2 = 11 \end{cases}$, có nghiệm $P_1 = 5$, $P_2 = 8$. Hai phương án B và C chỉ thoả phương trình đầu, nên bạn nhớ thay lại vào cả hai phương trình.

::mc TH
Trong mô hình Leontief hai ngành, $a_{ij}$ là giá trị sản phẩm của ngành $i$ mà ngành $j$ cần dùng để sản xuất một đơn vị giá trị sản phẩm. Ma trận hệ số kĩ thuật là $A = \begin{pmatrix} 0{,}2 & 0{,}3 \\ 0{,}4 & 0{,}1 \end{pmatrix}$. Để sản xuất lượng sản phẩm trị giá $100$, ngành 1 cần dùng sản phẩm của ngành 2 trị giá
A. $20$
B. $40$
C. $30$
D. $10$
::key B
Ngành 1 là cột 1, sản phẩm của ngành 2 là dòng 2, nên hệ số cần dùng là $a_{21} = 0{,}4$. Giá trị cần dùng là $0{,}4 \cdot 100 = 40$.

::mc TH
Cho $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & m & 6 \\ 3 & 6 & 9 \end{pmatrix}$. Khẳng định nào đúng?
A. $r(A) = 1$ khi $m = 4$ và $r(A) = 2$ khi $m \ne 4$
B. $r(A) = 2$ với mọi $m$
C. $r(A) = 3$ khi $m \ne 4$
D. $r(A) = 1$ với mọi $m$
::key A
Lấy $d_2 - 2d_1$ và $d_3 - 3d_1$: còn lại các dòng $(1, 2, 3)$, $(0, m - 4, 0)$, $(0, 0, 0)$. Hạng bằng $1$ khi $m = 4$, bằng $2$ khi $m \ne 4$.

::mc TH
Hệ vectơ $u_1 = (1, 2, 1)$, $u_2 = (2, 1, m)$, $u_3 = (1, -1, 1)$ phụ thuộc tuyến tính khi
A. $m = -2$
B. $m = 0$
C. $m = 2$
D. không có giá trị nào của $m$
::key C
Ba vectơ trong $\mathbb{R}^3$ phụ thuộc tuyến tính khi định thức của ma trận ghép từ chúng bằng $0$. Định thức bằng $3m - 6$, bằng $0$ khi $m = 2$.

::mc TH
Cho $A = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 3 & 0 \\ 4 & 5 & 1 \end{pmatrix}$. Khẳng định nào đúng?
A. $A$ không chéo hoá được vì $A$ không đối xứng
B. $A$ có các trị riêng $2, 3, 5$
C. $A$ có các trị riêng $4, 5, 1$
D. $A$ có ba trị riêng phân biệt $1, 2, 3$ nên chéo hoá được
::key D
Ma trận tam giác có trị riêng là các phần tử trên đường chéo chính: $2, 3, 1$. Ma trận cấp 3 có ba trị riêng phân biệt thì chéo hoá được, dù không đối xứng.

::mc TH
Dạng toàn phương $\omega(x, y) = x^2 + 4xy + y^2$ là
A. không xác định dấu
B. xác định dương
C. xác định âm
D. nửa xác định dương
::key A
Ma trận $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ có trị riêng $3$ và $-1$, trái dấu nhau. Thử trực tiếp: $\omega(1, 0) = 1 > 0$ còn $\omega(1, -1) = -2 < 0$.

::mc TH
Hàm cầu $Q = 50P^{-1{,}5}$. Khi giá tăng $2\%$, lượng cầu giảm xấp xỉ
A. $1{,}5\%$
B. $3\%$
C. $2\%$
D. $0{,}75\%$
::key B
Hàm luỹ thừa $Q = aP^{b}$ có hệ số co giãn không đổi $\varepsilon = b = -1{,}5$. Giá tăng $2\%$ thì lượng cầu thay đổi xấp xỉ $-1{,}5 \cdot 2\% = -3\%$.

::mc TH
Hàm lợi ích $U = x^{0{,}5}y^{0{,}5}$. Tỉ lệ thay thế cận biên $MRS_{xy} = \dfrac{U'_x}{U'_y}$ tại giỏ hàng $(4; 9)$ bằng
A. $\dfrac{4}{9}$
B. $1$
C. $\dfrac{9}{4}$
D. $36$
::key C
$\dfrac{U'_x}{U'_y} = \dfrac{0{,}5x^{-0{,}5}y^{0{,}5}}{0{,}5x^{0{,}5}y^{-0{,}5}} = \dfrac{y}{x} = \dfrac{9}{4}$.

::mc TH
Hàm sản xuất $Q = K^{0{,}3}L^{0{,}7}$ có tính chất
A. hiệu quả không đổi theo quy mô
B. hiệu quả tăng theo quy mô
C. hiệu quả giảm theo quy mô
D. không phải hàm thuần nhất
::key A
$Q(tK, tL) = t^{0{,}3 + 0{,}7}Q(K, L) = tQ(K, L)$: hàm thuần nhất bậc $1$. Tăng mọi yếu tố lên $t$ lần thì sản lượng cũng tăng đúng $t$ lần.

::mc NB
Nguyên hàm $\displaystyle\int xe^x\,dx$ bằng
A. $xe^x + C$
B. $(x - 1)e^x + C$
C. $(x + 1)e^x + C$
D. $\dfrac{x^2}{2}e^x + C$
::key B
Từng phần với $u = x$, $dv = e^x\,dx$: $\displaystyle\int xe^x\,dx = xe^x - \int e^x\,dx = (x - 1)e^x + C$.

::mc TH
Chi phí cận biên $MC(Q) = 2Q + 10$, chi phí cố định bằng $50$. Tổng chi phí khi sản xuất $Q = 10$ là
A. $200$
B. $150$
C. $300$
D. $250$
::key D
$C(Q) = \displaystyle\int (2Q + 10)\,dQ = Q^2 + 10Q + C_0$, với $C_0 = C(0) = 50$ là chi phí cố định. Vậy $C(10) = 100 + 100 + 50 = 250$.

::mc TH
Tích phân suy rộng $\displaystyle\int_0^{+\infty} te^{-t}\,dt$
A. bằng $0$
B. phân kì
C. bằng $1$
D. bằng $2$
::key C
Nguyên hàm là $-(t + 1)e^{-t}$. Giới hạn tại $+\infty$ bằng $0$, tại $0$ bằng $-1$, nên tích phân bằng $0 - (-1) = 1$.

::mc VD
Đường đồng lượng $K^{0{,}5}L^{0{,}5} = 10$ xác định $K$ là hàm của $L$. Tại $L = 4$, $\dfrac{dK}{dL}$ bằng
A. $-4$
B. $-\dfrac{1}{4}$
C. $\dfrac{25}{4}$
D. $-\dfrac{25}{4}$
::key D
Từ $KL = 100$ có $K = \dfrac{100}{L}$, nên $\dfrac{dK}{dL} = -\dfrac{100}{L^2} = -\dfrac{25}{4}$ tại $L = 4$. Muốn bớt một đơn vị lao động mà giữ nguyên sản lượng, hãng phải thêm khoảng $6{,}25$ đơn vị vốn.
:::

## Phần II: tự luận (4 điểm)

:::exercise Bài 1. Mô hình Leontief (1,5 điểm)
Một nền kinh tế có hai ngành với ma trận hệ số kĩ thuật $A = \begin{pmatrix} 0{,}2 & 0{,}3 \\ 0{,}4 & 0{,}1 \end{pmatrix}$, theo quy ước $a_{ij}$ là giá trị sản phẩm của ngành $i$ mà ngành $j$ cần dùng để sản xuất một đơn vị giá trị sản phẩm. Cầu cuối cùng đối với sản phẩm của hai ngành là $d = (60; 30)$ (tỉ đồng).

a) Tìm giá trị tổng cầu $x = (x_1; x_2)$ của mỗi ngành.

b) Nếu cầu cuối cùng đối với sản phẩm của ngành 1 tăng thêm $6$ tỉ đồng, cầu của ngành 2 giữ nguyên, thì giá trị sản lượng của mỗi ngành phải tăng bao nhiêu?

c) Ở mức sản lượng tìm được ở câu a, ngành 1 dùng bao nhiêu tỉ đồng sản phẩm của ngành 2?

::hint
**Kiến thức:** tổng cầu thoả phương trình $x = Ax + d$, tức là $(I - A)x = d$. Ma trận $(I - A)^{-1}$ gọi là ma trận hệ số chi phí toàn bộ.

**Gợi ý các bước:**
1. Tính $I - A$, định thức của nó và $(I - A)^{-1}$.
2. Nhân $(I - A)^{-1}$ với $d$.
3. Ở câu b, chỉ cần nhân $(I - A)^{-1}$ với phần tăng thêm $\Delta d = (6; 0)$.
4. Ở câu c, dùng $a_{21}x_1$.

::solution
**Thang điểm:** câu a $0{,}75$ điểm, câu b $0{,}5$ điểm, câu c $0{,}25$ điểm.

a) $I - A = \begin{pmatrix} 0{,}8 & -0{,}3 \\ -0{,}4 & 0{,}9 \end{pmatrix}$, có định thức $0{,}72 - 0{,}12 = 0{,}6 \ne 0$, nên

$$(I - A)^{-1} = \frac{1}{0{,}6}\begin{pmatrix} 0{,}9 & 0{,}3 \\ 0{,}4 & 0{,}8 \end{pmatrix} = \begin{pmatrix} 1{,}5 & 0{,}5 \\ \frac{2}{3} & \frac{4}{3} \end{pmatrix}.$$

Do đó $x = (I - A)^{-1}d = \left(1{,}5 \cdot 60 + 0{,}5 \cdot 30;\ \frac{2}{3}\cdot 60 + \frac{4}{3}\cdot 30\right) = (105; 80)$ (tỉ đồng).

Kiểm tra lại: $x_1 = 0{,}2 \cdot 105 + 0{,}3 \cdot 80 + 60 = 21 + 24 + 60 = 105$, và $x_2 = 0{,}4 \cdot 105 + 0{,}1 \cdot 80 + 30 = 42 + 8 + 30 = 80$. Đúng.

b) $\Delta x = (I - A)^{-1}\Delta d = (1{,}5 \cdot 6;\ \frac{2}{3}\cdot 6) = (9; 4)$. Ngành 1 phải tăng sản lượng thêm $9$ tỉ đồng, ngành 2 thêm $4$ tỉ đồng.

Ý nghĩa: cầu cuối chỉ tăng ở ngành 1, nhưng ngành 2 cũng phải sản xuất thêm, vì ngành 1 dùng sản phẩm của ngành 2 làm đầu vào. Ngành 1 cũng phải tăng nhiều hơn $6$ tỉ, vì chính nó dùng một phần sản phẩm của mình.

c) $a_{21}x_1 = 0{,}4 \cdot 105 = 42$ tỉ đồng.

**Đáp số.** a) $x = (105; 80)$ tỉ đồng; b) tăng $9$ và $4$ tỉ đồng; c) $42$ tỉ đồng.
:::

:::exercise Bài 2. Tối đa hoá sản lượng với ngân sách cố định (1,5 điểm)
Một hãng có hàm sản xuất $Q = 4K^{0{,}5}L^{0{,}5}$, giá thuê một đơn vị vốn là $4$, giá thuê một đơn vị lao động là $1$, và ngân sách dành cho hai yếu tố này là $400$.

a) Dùng phương pháp nhân tử Lagrange, tìm lượng vốn và lao động để sản lượng lớn nhất.

b) Kiểm tra điều kiện đủ và tính sản lượng lớn nhất.

c) Nêu ý nghĩa kinh tế của nhân tử Lagrange tại điểm tối ưu.

::hint
**Kiến thức:** bài toán $\max Q(K, L)$ với ràng buộc $4K + L = 400$. Hàm Lagrange $\mathcal{L} = Q(K, L) + \lambda(400 - 4K - L)$. Điều kiện đủ dùng định thức Hessian bao $|\bar{H}|$: nếu $|\bar{H}| > 0$ thì điểm dừng là điểm cực đại.

**Gợi ý các bước:**
1. Viết ba phương trình $\mathcal{L}'_K = 0$, $\mathcal{L}'_L = 0$, $\mathcal{L}'_\lambda = 0$.
2. Chia hai phương trình đầu cho nhau để khử $\lambda$, được một liên hệ giữa $L$ và $K$.
3. Thay vào ràng buộc ngân sách.
4. Lập $|\bar{H}|$ với dòng đầu $(0;\ 4;\ 1)$, là các hệ số của ràng buộc.

::solution
**Thang điểm:** câu a $0{,}75$ điểm, câu b $0{,}5$ điểm, câu c $0{,}25$ điểm.

a) Hàm Lagrange $\mathcal{L} = 4K^{0{,}5}L^{0{,}5} + \lambda(400 - 4K - L)$. Điều kiện cần:

$$\mathcal{L}'_K = 2K^{-0{,}5}L^{0{,}5} - 4\lambda = 0,\qquad \mathcal{L}'_L = 2K^{0{,}5}L^{-0{,}5} - \lambda = 0,\qquad 4K + L = 400.$$

Chia phương trình đầu cho phương trình thứ hai: $\dfrac{L}{K} = 4$, tức là $L = 4K$. Thay vào ngân sách: $8K = 400$, nên $K = 50$, $L = 200$, và $\lambda = 2\sqrt{\dfrac{K}{L}} = 2 \cdot \dfrac{1}{2} = 1$.

b) Tại $(50; 200)$: $\mathcal{L}''_{KK} = -K^{-1{,}5}L^{0{,}5} = -0{,}04$, $\mathcal{L}''_{LL} = -K^{0{,}5}L^{-1{,}5} = -0{,}0025$, $\mathcal{L}''_{KL} = K^{-0{,}5}L^{-0{,}5} = 0{,}01$. Định thức Hessian bao

$$|\bar{H}| = \begin{vmatrix} 0 & 4 & 1 \\ 4 & -0{,}04 & 0{,}01 \\ 1 & 0{,}01 & -0{,}0025 \end{vmatrix} = 0{,}16 > 0,$$

nên $(50; 200)$ là điểm cực đại có điều kiện. Sản lượng lớn nhất $Q = 4\sqrt{50 \cdot 200} = 4 \cdot 100 = 400$.

c) $\lambda = 1$ cho biết: nếu ngân sách tăng thêm $1$ đơn vị tiền thì sản lượng tối đa tăng xấp xỉ $1$ đơn vị. Có thể kiểm tra: với ngân sách $B$ bất kì, cách làm trên cho $K = \dfrac{B}{8}$, $L = \dfrac{B}{2}$ và $Q_{\max} = B$, nên $\dfrac{dQ_{\max}}{dB} = 1 = \lambda$.

Ở điểm tối ưu, hãng chi đúng một nửa ngân sách cho mỗi yếu tố ($4K = L = 200$). Đây là tính chất chung của hàm Cobb–Douglas: phần ngân sách dành cho mỗi yếu tố tỉ lệ với số mũ của yếu tố ấy.

**Đáp số.** a) $K = 50$, $L = 200$; b) cực đại, $Q_{\max} = 400$; c) $\lambda = 1$.
:::

:::exercise Bài 3. Thuế và lợi nhuận của hãng độc quyền (1 điểm)
Một hãng độc quyền có hàm cầu $Q = 120 - 2P$ và hàm chi phí $C(Q) = 0{,}5Q^2 + 10Q + 200$.

a) Tìm mức sản lượng, giá bán và lợi nhuận khi hãng tối đa hoá lợi nhuận.

b) Nhà nước đánh thuế $t$ trên mỗi đơn vị sản phẩm. Tìm mức thuế $t$ để tổng thuế thu được lớn nhất, và giá bán khi đó.

::hint
**Kiến thức:** lợi nhuận bằng doanh thu trừ chi phí; khi có thuế theo sản lượng, chi phí tăng thêm $tQ$. Hãng chọn $Q$ trước, nhà nước chọn $t$ khi đã biết hãng sẽ phản ứng thế nào.

**Gợi ý các bước:**
1. Viết hàm cầu ngược $P = 60 - \dfrac{Q}{2}$.
2. Lập $\pi(Q)$, giải $\pi'(Q) = 0$.
3. Với thuế $t$, lập $\pi_t(Q) = \pi(Q) - tQ$, tìm $Q(t)$.
4. Tổng thuế $T(t) = t \cdot Q(t)$, tìm $t$ để $T$ lớn nhất.

::solution
**Thang điểm:** câu a $0{,}5$ điểm, câu b $0{,}5$ điểm.

a) $P = 60 - \dfrac{Q}{2}$, nên lợi nhuận

$$\pi(Q) = \left(60 - \frac{Q}{2}\right)Q - 0{,}5Q^2 - 10Q - 200 = 50Q - Q^2 - 200.$$

$\pi'(Q) = 50 - 2Q = 0$ khi $Q = 25$, và $\pi'' = -2 < 0$ nên đây là cực đại. Khi đó $P = 60 - 12{,}5 = 47{,}5$ và $\pi = 1250 - 625 - 200 = 425$.

b) Với thuế $t$: $\pi_t(Q) = 50Q - Q^2 - 200 - tQ$, nên $\pi_t'(Q) = 0$ khi $Q(t) = \dfrac{50 - t}{2}$ (cần $t < 50$).

Tổng thuế $T(t) = t \cdot \dfrac{50 - t}{2} = \dfrac{50t - t^2}{2}$. $T'(t) = \dfrac{50 - 2t}{2} = 0$ khi $t = 25$, và $T'' = -1 < 0$. Thuế lớn nhất $T = \dfrac{25 \cdot 25}{2} = 312{,}5$.

Khi đó $Q = 12{,}5$ và giá bán $P = 60 - 6{,}25 = 53{,}75$.

Ý nghĩa: thuế mỗi đơn vị là $25$ nhưng giá bán chỉ tăng $53{,}75 - 47{,}5 = 6{,}25$. Phần lớn gánh nặng thuế do hãng chịu, vì hãng độc quyền không thể đẩy giá lên cao mà không mất khách.

**Đáp số.** a) $Q = 25$, $P = 47{,}5$, $\pi = 425$; b) $t = 25$, tổng thuế $312{,}5$, giá bán $53{,}75$.
:::

## Sau khi chấm

Cộng điểm hai phần lại trên thang $10$. Câu nào sai, bạn ôn lại phần toán phía sau nó.

- Câu 1, 5: Ôn lại: [Ma trận và các phép toán](lesson:uni-matrices), [Ma trận nghịch đảo và hạng của ma trận](lesson:uni-inverse-rank)
- Câu 2, 6: Ôn lại: [Định thức](lesson:uni-determinants), [Không gian vectơ và độc lập tuyến tính](lesson:uni-vector-spaces)
- Câu 3, 4 và Bài 1: Ôn lại: [Hệ phương trình tuyến tính](lesson:uni-linear-systems)
- Câu 7, 8: Ôn lại: [Trị riêng, vectơ riêng và chéo hoá](lesson:uni-eigen), [Dạng toàn phương và ma trận đối xứng](lesson:uni-quadratic-forms)
- Câu 9, 10, 11, 15: Ôn lại: [Hàm nhiều biến: giới hạn, đạo hàm riêng và vi phân](lesson:uni-multivariable-differential)
- Câu 12, 13, 14: Ôn lại: [Các kĩ thuật tính tích phân bất định](lesson:uni-integration-techniques), [Tích phân suy rộng](lesson:uni-improper-integrals)
- Bài 2, Bài 3: Ôn lại: [Cực trị của hàm nhiều biến](lesson:uni-multivariable-extrema), [Khảo sát hàm số và tiệm cận](lesson:uni-curve-sketching)

Nếu phần trắc nghiệm của bạn tốt mà phần tự luận mất điểm, hãy so bài viết của mình với lời giải ở từng dòng: điểm thường mất ở chỗ quên kiểm tra điều kiện đủ hoặc thiếu câu giải thích ý nghĩa kinh tế, chứ ít khi ở phép tính.
