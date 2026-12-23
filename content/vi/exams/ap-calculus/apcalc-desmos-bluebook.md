---
title: Desmos trong Bluebook: 7 thao tác cho AP Calculus
description: Bảy thao tác Desmos cho AP Calculus 2027: radian, giao điểm đủ chữ số, đạo hàm tại điểm, tích phân, quãng đường, đường cong cực, và phần phải viết tay.
minutes: 35
type: guide
---

:::goals
- Biết phần nào của đề được mở Desmos và phần nào không.
- Làm thành thạo bảy thao tác đủ dùng cho mọi câu có máy tính.
- Giữ đủ chữ số ở các bước giữa để đáp số cuối đúng ba chữ số thập phân.
- Viết đúng phần thiết lập trên giấy trước khi ghi kết quả bấm máy.
:::

Từ khi AP Calculus thi trên Bluebook, máy tính đồ thị Desmos có sẵn ngay trong màn hình đề. Bạn vẫn được mang thêm tối đa hai máy tính đồ thị cầm tay nằm trong danh sách cho phép. Nhiều bạn ở Việt Nam quen với máy fx-580 và nghĩ rằng cầm máy ấy là đủ. Nhưng máy tính khoa học không thay được máy tính đồ thị ở kì thi này, nên Desmos là thứ đáng tập thật kĩ.

Tin vui là bạn không cần biết hết Desmos. Kì thi chỉ đòi bốn khả năng: vẽ đồ thị, giải phương trình, tính đạo hàm tại một điểm và tính tích phân xác định. Bảy thao tác dưới đây phủ kín bốn khả năng ấy.

## Khi nào Desmos xuất hiện

| Phần thi (từ tháng 5/2027) | Số câu | Thời gian | Desmos |
|---|---|---|---|
| Trắc nghiệm, Part A | 29 | 62 phút | không có |
| Trắc nghiệm, Part B | 13 | 38 phút | có, bắt buộc dùng máy tính đồ thị |
| Tự luận, Part A | 2 | 30 phút | có, bắt buộc dùng máy tính đồ thị |
| Tự luận, Part B | 4 | 60 phút | không có |

Đã đối chiếu ngày 23/12/2026 với [trang kì thi AP Calculus AB](https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam) và [quy định về máy tính](https://apcentral.collegeboard.org/exam-administration-ordering-scores/administering-exams/exam-policies/calculator-policy) của College Board. Khoảng hai phần ba thời gian thi là không có máy, nên Desmos giúp bạn ở 15 câu, còn tay vẫn phải vững ở 33 câu kia.

## Bảy thao tác cốt lõi

Mở Desmos trong phần luyện của Bluebook, hoặc bản miễn phí trên web, rồi gõ theo từng dòng. Bản trong phòng thi có thể khác bản trên web ở vài chi tiết. Vì vậy bạn nên thử lại cả bảy thao tác trong Bluebook ít nhất một lần trước ngày thi.

**1. Kiểm tra radian.** Gõ `cos(pi)`. Kết quả phải là $-1$. Nếu ra một số khác, bấm biểu tượng cờ lê và chọn Radians. Làm việc này đầu tiên, vì chế độ độ làm sai mọi câu có hàm lượng giác.

**2. Đặt tên cho hàm số.** Gõ `f(x)=1+2ln(x+1)` và `g(x)=1+x^2/3`. Từ đó bạn chỉ cần viết `f` và `g`, không phải gõ lại công thức. Gõ lại nhiều lần là lúc dễ rơi mất ngoặc nhất.

**3. Tìm giao điểm mà giữ đủ chữ số.** Bấm vào giao điểm, Desmos chỉ hiện ba chữ số thập phân: $(2{,}842, 3{,}692)$. Để có giá trị đầy đủ, gõ thêm một dòng `f(b)~g(b){2<b<4}`. Dấu `~` yêu cầu Desmos tìm $b$, còn ngoặc nhọn giới hạn vùng tìm. Desmos trả về $b=2{,}84176$ và nhớ luôn tên $b$ cho các dòng sau.

**4. Đạo hàm tại một điểm.** Gõ `f'(1.5)`. Đạo hàm cấp hai là `f''(1.5)`. Desmos cho một con số, không cho công thức đạo hàm.

**5. Tích phân xác định.** Gõ `int`, dấu $\int$ hiện ra, rồi điền hai cận và biểu thức: $\displaystyle\int_0^b\big(f(x)-g(x)\big)\,dx$. Nhớ gõ cả `dx`. Kết quả ở đây là $2{,}10809$.

**6. Tổng quãng đường.** Với vận tốc $v$, gõ $\displaystyle\int_0^5|v(t)|\,dt$. Dấu giá trị tuyệt đối nằm trên bàn phím, hoặc gõ `abs(v(t))`. Bỏ dấu này, bạn được độ dời chứ không phải quãng đường.

**7. Đường cong tham số và cực (BC).** Gõ `(x(t),y(t))` cho đường tham số, và `r=3+2sin(2theta)` cho đường cực. Khi tính diện tích, đặt `R(t)=3+2sin(2t)` rồi gõ $\dfrac12\displaystyle\int_0^{\pi/2}R(t)^2\,dt$. Kết quả là $14{,}6394$.

## Được bấm máy, nhưng vẫn phải viết tay

Máy cho con số. Điểm thiết lập lại nằm ở dòng bạn viết *trước* con số ấy. Bảng dưới đây vạch ranh giới giữa hai việc.

| Việc cần làm | Desmos làm giúp | Trên giấy phải có |
|---|---|---|
| Giải phương trình | tìm nghiệm | phương trình, ví dụ $C(t)=U(t)$, rồi nghiệm |
| Đạo hàm tại một điểm | tính giá trị | $C'(8)\approx-1{,}482$, đúng kí hiệu toán |
| Tích phân xác định | tính giá trị | tích phân đủ cận, đủ $dx$, rồi kết quả |
| Giá trị lớn nhất trên đoạn | tính giá trị tại các ứng viên | danh sách ứng viên, bảng so sánh, kết luận |
| Đồng biến, bề lõm, điểm uốn | vẽ đồ thị để bạn *kiểm tra* | lí do bằng dấu của $f'$ hoặc $f''$; "nhìn đồ thị thấy" không được chấp nhận |

Đừng chép cú pháp máy vào bài làm. Người chấm đọc $\displaystyle\int_0^4E(t)\,dt$, không đọc `int(E,0,4)`.

## Ba câu luyện có Desmos

:::example Trắc nghiệm Part B: tốc độ thay đổi bằng nhau
Cho $f(x)=e^{0{,}4x}$ và $g(x)=3\sin x$ với $0\le x\le1{,}5$. Tại giá trị nào của $x$ thì tiếp tuyến của hai đồ thị song song với nhau?
A. $0{,}142$
B. $0{,}402$
C. $1{,}041$
D. $1{,}341$

**Lời giải.** Hai tiếp tuyến song song khi $f'(x)=g'(x)$. Gõ `f'(x)` và `g'(x)` thành hai đồ thị rồi tìm giao điểm trên $[0, 1{,}5]$, ta được $x\approx1{,}341$. Đáp án là **D**.

Phương án B là nghiệm của $f(x)=g(x)$, tức là chỗ hai đồ thị cắt nhau. Gõ nhầm hàm thay cho đạo hàm là lỗi hay gặp nhất ở dạng này.
:::

:::example Trắc nghiệm Part B: quãng đường khác độ dời
Một hạt có vận tốc $v(t)=\cos\left(t^2\right)$ với $0\le t\le2$. Tổng quãng đường hạt đi được gần nhất với số nào?
A. $0{,}461$
B. $0{,}977$
C. $1{,}493$
D. $1{,}955$

**Lời giải.** Tổng quãng đường là $\displaystyle\int_0^2\left|\cos\left(t^2\right)\right|dt\approx1{,}493$. Đáp án là **C**.

Phương án A là $\displaystyle\int_0^2\cos\left(t^2\right)dt$, tức là độ dời. Phương án B là quãng đường đi trước lúc đổi chiều.
:::

:::example Tự luận Part A: từ màn hình ra giấy
Nước chảy vào bể với tốc độ $R(t)=6\sqrt{t}\,e^{-t/5}$ lít mỗi phút, với $0\le t\le10$. Lúc $t=0$ bể có $8$ lít nước. Lúc $t=10$ bể có bao nhiêu lít?

**Lời giải.** Trên màn hình: gõ `R(t)=6sqrt(t)e^(-t/5)` rồi gõ $8+\displaystyle\int_0^{10}R(t)\,dt$.

Trên giấy, bạn viết đúng hai dòng:
$$8+\int_0^{10}R(t)\,dt\approx51{,}906.$$

Vậy lúc $t=10$ phút, bể có khoảng $51{,}906$ lít nước. Dòng đầu được điểm thiết lập, và con số kèm đơn vị được điểm đáp số.
:::

## Những cú trượt tay hay gặp

:::warning
- **Làm tròn giữa chừng.** Dùng $b=2{,}8$ thay cho $2{,}84176$, diện tích ở thao tác 5 ra $2{,}107$ thay vì $2{,}108$. Hãy đặt tên cho giá trị và gọi lại bằng tên.
- **Thiếu ngoặc ở mẫu số.** `1/x+1` là $\dfrac1x+1$, còn `1/(x+1)` mới là $\dfrac{1}{x+1}$.
- **Bình phương nhầm chỗ.** `sin(x)^2` là $\left(\sin x\right)^2$, còn `sin(x^2)` là $\sin\left(x^2\right)$.
- **Tin vào khung nhìn.** Đồ thị có thể có thêm giao điểm ngoài màn hình. Hãy chỉnh trục $x$ đúng bằng khoảng của đề rồi mới đếm nghiệm.
- **Ghi thiếu chữ số.** Đáp số cần đúng ba chữ số sau dấu phẩy: $1{,}303$, không phải $1{,}3$.
:::

Bạn thử dành ba buổi, mỗi buổi 20 phút, chỉ để làm bảy thao tác này cho thật quen tay. Sau đó hãy làm Part A của [đề tự luận AB](lesson:apcalc-frq-exam-ab) hoặc [BC](lesson:apcalc-frq-exam-bc) với đồng hồ 30 phút. Khi ngón tay không còn phải nhớ cú pháp, đầu óc bạn mới thật sự rảnh để nghĩ về bài toán.
