---
title: Bài chẩn đoán AP Calculus: nên thi AB hay BC?
description: 18 câu trong 35 phút, chấm ngay, gợi ý nên nhắm AB hay BC và chỉ ra ba mảng cần ôn trước, kèm liên kết tới đúng bài học.
minutes: 35
type: test
---

Chọn AB hay BC là câu hỏi nhiều bạn trăn trở nhất, và lời khuyên chung chung thường không giúp được gì. Mười tám câu này cho bạn một căn cứ cụ thể hơn: bạn đang vững ở đâu, và khoảng trống nào cần lấp trước.

Bạn làm trong 35 phút, không dùng máy tính. Gặp câu chưa học thì để trống, đừng đoán. Một câu để trống cho thông tin thật hơn một câu đoán trúng. Mười sáu câu đầu thuộc phần chung của AB và BC, hai câu cuối dành cho phần riêng của BC.

## Mười tám câu

:::quiz test
::mc TH
Giá trị của $\log_28+\ln e^3$ bằng
A. $5$
B. $11$
C. $6$
D. $9$
::key C
$\log_28=3$ và $\ln e^3=3$, tổng bằng $6$. Phương án B cộng $8$ với $3$: quên lấy lôgarit của $8$.

::mc TH
Phương trình $2\sin x=1$ có bao nhiêu nghiệm trên đoạn $[0, 2\pi]$?
A. $1$
B. $2$
C. $3$
D. $4$
::key B
$\sin x=\dfrac12$ cho $x=\dfrac{\pi}{6}$ và $x=\dfrac{5\pi}{6}$. Phương án A chỉ lấy nghiệm bấm máy và bỏ sót nghiệm thứ hai.

::mc TH
Giới hạn $\displaystyle\lim_{x\to2}\frac{x^2-5x+6}{x-2}$ bằng
A. $0$
B. $1$
C. không tồn tại
D. $-1$
::key D
Với $x\ne2$, phân thức bằng $x-3$ và tiến tới $-1$. Phương án C dừng ở dạng $\dfrac00$ mà chưa rút gọn.

::mc VD
Hàm $f$ liên tục trên $[1, 4]$, $f(1)=-2$ và $f(4)=3$. Khẳng định nào chắc chắn đúng?
A. Có ít nhất một $c$ trong $(1, 4)$ sao cho $f(c)=0$.
B. Hàm $f$ đồng biến trên $(1, 4)$.
C. $f(2{,}5)=0{,}5$.
D. Có $c$ trong $(1, 4)$ sao cho $f'(c)=0$.
::key A
$0$ nằm giữa $-2$ và $3$, nên định lí giá trị trung gian cho kết luận A. Đề không nói $f$ khả vi hay đơn điệu nên B, C, D đều chưa chắc.

::mc TH
Nếu $y=\sin\left(x^2\right)$ thì $\dfrac{dy}{dx}$ bằng
A. $\cos\left(x^2\right)$
B. $2x\cos x$
C. $2x\cos\left(x^2\right)$
D. $-2x\cos\left(x^2\right)$
::key C
Quy tắc hàm hợp: đạo hàm của $\sin u$ là $\cos u$, nhân với $u'=2x$. Phương án A quên nhân $u'$.

::mc VD
Hệ số góc của tiếp tuyến với đường tròn $x^2+y^2=25$ tại điểm $(3, 4)$ bằng
A. $-\dfrac34$
B. $\dfrac34$
C. $-\dfrac43$
D. $\dfrac43$
::key A
Đạo hàm hai vế: $2x+2y\dfrac{dy}{dx}=0$, suy ra $\dfrac{dy}{dx}=-\dfrac xy=-\dfrac34$. Phương án D là hệ số góc của bán kính.

::mc TH
Lượng nước trong bể lúc $t$ phút là $V(t)$ lít, và $V'(5)=-3$. Câu nào nêu đúng ý nghĩa của $V'(5)$?
A. Lúc $t=5$, trong bể còn $3$ lít nước.
B. Trong $5$ phút đầu, bể mất $3$ lít nước.
C. Sau $3$ phút, bể mất $5$ lít nước.
D. Lúc $t=5$, lượng nước đang giảm với tốc độ $3$ lít mỗi phút.
::key D
Đạo hàm là tốc độ thay đổi tại một thời điểm, có đơn vị lít mỗi phút. Phương án B hiểu nó thành tổng lượng thay đổi.

::mc VD
Cạnh của một hình lập phương tăng với tốc độ $2$ xăng-ti-mét mỗi giây. Khi cạnh dài $3$ xăng-ti-mét, thể tích tăng với tốc độ bao nhiêu xăng-ti-mét khối mỗi giây?
A. $27$
B. $54$
C. $18$
D. $8$
::key B
$V=s^3$ nên $\dfrac{dV}{dt}=3s^2\dfrac{ds}{dt}=3\cdot9\cdot2=54$. Phương án A quên nhân với $\dfrac{ds}{dt}$.

::mc VD
Cho $f'(x)=x(x-2)^2$. Hàm $f$ đạt cực tiểu tại
A. chỉ $x=2$
B. chỉ $x=0$
C. $x=0$ và $x=2$
D. không có giá trị nào
::key B
$f'$ đổi dấu từ âm sang dương tại $x=0$. Tại $x=2$, thừa số bình phương làm $f'$ không đổi dấu.

::mc VD
Giá trị lớn nhất của $f(x)=x^3-12x$ trên đoạn $[0, 5]$ bằng
A. $0$
B. $16$
C. $65$
D. $-16$
::key C
So sánh $f(0)=0$, $f(2)=-16$ và $f(5)=65$. Phương án B là giá trị tại $x=-2$, nằm ngoài đoạn đang xét.

::mc VD
Cho $g(x)=\displaystyle\int_0^x\sqrt{1+t^3}\,dt$. Giá trị $g'(2)$ bằng
A. $3$
B. $2$
C. $9$
D. $1$
::key A
Theo định lí cơ bản, $g'(x)=\sqrt{1+x^3}$, nên $g'(2)=\sqrt9=3$. Không cần tính tích phân.

::mc VD
Tích phân $\displaystyle\int_0^12x\left(x^2+1\right)^3\,dx$ bằng
A. $\dfrac14$
B. $4$
C. $15$
D. $\dfrac{15}{4}$
::key D
Đặt $u=x^2+1$, cận từ $1$ đến $2$: $\left[\dfrac{u^4}{4}\right]_1^2=\dfrac{16-1}{4}=\dfrac{15}{4}$. Phương án A giữ nguyên cận $0$ và $1$.

::mc VD
Nghiệm của $\dfrac{dy}{dx}=2y$ thoả mãn $y(0)=5$ là
A. $y=5e^{2x}$
B. $y=e^{2x}+4$
C. $y=2e^{5x}$
D. $y=5+2x$
::key A
Phương trình $\dfrac{dy}{dx}=ky$ có nghiệm $y=y(0)e^{kx}$. Phương án B thoả mãn $y(0)=5$ nhưng không thoả mãn phương trình.

::mc TH
Trường hướng của $\dfrac{dy}{dx}=x-y$ có một đoạn nhỏ tại điểm $(1, 2)$. Hệ số góc của đoạn đó bằng
A. $1$
B. $3$
C. $-1$
D. $-2$
::key C
Thay $x=1$, $y=2$ vào vế phải: $1-2=-1$.

::mc VD
Diện tích miền giới hạn bởi $y=x$ và $y=x^2$ bằng
A. $\dfrac13$
B. $\dfrac16$
C. $\dfrac12$
D. $\dfrac56$
::key B
Hai đồ thị cắt nhau tại $x=0$ và $x=1$: $\displaystyle\int_0^1\left(x-x^2\right)dx=\frac12-\frac13=\frac16$. Phương án D cộng hai diện tích thay vì trừ.

::mc VD
Giá trị trung bình của $f(x)=3x^2$ trên đoạn $[0, 2]$ bằng
A. $8$
B. $6$
C. $12$
D. $4$
::key D
$\dfrac{1}{2-0}\displaystyle\int_0^23x^2\,dx=\frac82=4$. Phương án A quên chia cho độ dài đoạn, phương án B lấy trung bình cộng hai đầu mút.

::mc TH
Tổng vô hạn $1+\dfrac13+\dfrac19+\dfrac1{27}+\dots$ bằng
A. $\dfrac43$
B. $\dfrac32$
C. $2$
D. vô hạn
::key B
Đây là tổng cấp số nhân lùi vô hạn: $\dfrac{1}{1-\frac13}=\dfrac32$. Phương án A mới cộng hai số hạng đầu.

::mc VDC
Nguyên hàm $\displaystyle\int xe^x\,dx$ bằng
A. $\dfrac{x^2}{2}e^x+C$
B. $xe^x+C$
C. $xe^x-e^x+C$
D. $xe^x+e^x+C$
::key C
Tích phân từng phần với $u=x$, $dv=e^x\,dx$: $xe^x-\displaystyle\int e^x\,dx$. Bạn kiểm tra lại được bằng cách lấy đạo hàm phương án C.
:::

## Đọc kết quả

Nộp bài xong, trang sẽ gợi ý ngay bên dưới. Nếu làm trên bản in, bạn tự đối chiếu theo bảng này: mảng nào sai cả hai câu thì ôn trước.

<div class="unit-map">

| Câu | Mảng | Nên ôn ở |
|---|---|---|
| 1, 2 | Nền hàm số, lôgarit, lượng giác | [Hàm lượng giác và mô hình tuần hoàn](lesson:apprecalc-trig-functions-modelling) |
| 3, 4 | Unit 1: giới hạn, liên tục | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 5, 6 | Unit 2, 3: quy tắc đạo hàm | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 7, 8 | Unit 4: đạo hàm trong bối cảnh | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 9, 10 | Unit 5: cực trị, lập luận | [Định lí giá trị trung bình, cực trị và khảo sát](lesson:apcalc-analytical-applications) |
| 11, 12 | Unit 6: tích phân, tích luỹ | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 13, 14 | Unit 7: phương trình vi phân | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 15, 16 | Unit 8: ứng dụng tích phân | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 17, 18 | Phần riêng BC: chuỗi, từng phần | [Chuỗi vô hạn, chuỗi Taylor và chuỗi luỹ thừa](lesson:apcalc-bc-series) |

</div>

## Vậy nên chọn AB hay BC?

Lemonmath gợi ý theo kinh nghiệm học, không phải quy định của College Board:

- **Đúng từ 13 câu trở lên trong 16 câu đầu, và đúng ít nhất một câu cuối:** bạn có thể nhắm tới BC.
- **Đúng từ 9 đến 12 câu:** AB là lựa chọn vừa sức. Còn nhiều thời gian thì thử lại sau sáu tuần rồi hãy quyết định.
- **Đúng từ 8 câu trở xuống:** nên dành vài tuần cho phần nền trước khi chọn.

Có ba điều nữa đáng cân nhắc. Hai kì thi diễn ra cùng một buổi, nên mỗi năm bạn chỉ thi được một. Thi BC, bạn vẫn nhận thêm điểm phụ AB cho phần kiến thức chung. Và mỗi trường đại học công nhận điểm theo cách riêng, nên bạn hãy xem chính sách của trường mình muốn vào.

Kết quả hôm nay chỉ là một bức ảnh chụp nhanh. Nó cho biết bạn đang đứng ở đâu, không nói gì về nơi bạn có thể tới.
