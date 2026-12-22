---
title: "Toán thuần túy: hàm mũ và lôgarit"
description: "A-level Pure Mathematics: e^x và ln x, quy tắc lôgarit, giải a^x = b, mô hình tăng trưởng và suy giảm, dùng lôgarit biến đường cong thành đường thẳng."
minutes: 45
---

:::goals
- Dùng đồ thị và tính chất của $e^x$, $\ln x$; giải các phương trình như $e^{2x-1}=5$ và $\ln(3x+1)=2$.
- Dùng các quy tắc tính lôgarit và giải phương trình dạng $a^x=b$, kể cả những phương trình "ẩn" một phương trình bậc hai.
- Lập và sử dụng mô hình tăng trưởng, suy giảm theo hàm mũ, nhận xét về hạn chế của mô hình.
- Dùng lôgarit để biến $y=ax^n$ và $y=kb^x$ thành đường thẳng, từ đó tìm các hằng số từ đồ thị.
:::

Một cốc đồ uống nóng đặt trên bàn nguội đi rất nhanh lúc đầu, rồi chậm dần. Thuốc trong máu cũng âm thầm giảm đi theo cách như vậy. Còn một ứng dụng mới, càng có nhiều người dùng thì lại càng thu hút thêm người dùng nhanh hơn. Trong cả ba câu chuyện ấy, tốc độ thay đổi tỉ lệ với lượng hiện có, và mô hình tự nhiên nhất là hàm mũ. Lôgarit là công cụ giúp ta "gỡ" hàm mũ: nó trả lời những câu hỏi như "khi nào đồ uống còn $50$°C?", và biến dữ liệu dạng đường cong thành đường thẳng để ta đọc ra các hằng số. Trong A-level Pure Mathematics, chủ đề này xuất hiện ở cả những câu giải phương trình ngắn gọn lẫn những câu mô hình hoá dài, gắn với bối cảnh đời thực.

:::note Chương trình nào học gì?
Ở Anh (Edexcel 9MA0, AQA 7357, OCR A H240, cùng theo khung nội dung của Bộ Giáo dục Anh), phần hàm mũ và lôgarit gồm cả hệ số góc của $e^{kx}$, mô hình tăng trưởng và suy giảm, và việc dùng $\lg y$ theo $\lg x$ hoặc theo $x$ để ước lượng hằng số. Pure Mathematics được thi trong Paper 1 và Paper 2 của Edexcel (mỗi bài 2 giờ, 100 điểm).

Ở Cambridge 9709, chủ đề này thuộc Paper 3 (Pure Mathematics 3, 1 giờ 50 phút, 75 điểm). Các quy tắc lôgarit được dùng **không kèm công thức đổi cơ số**, vì vậy hãy giải $a^x=b$ bằng cách lấy lôgarit hai vế như trong bài này.

Đối chiếu ngày 21/12/2026 với [chương trình A level Mathematics của Pearson Edexcel](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [khung nội dung của Bộ Giáo dục Anh](https://www.gov.uk/government/publications/gce-as-and-a-level-mathematics) và [chương trình Cambridge 9709 năm 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).
:::

## Hàm số e^x và ln x

:::theorem Hàm số mũ cơ số e và lôgarit tự nhiên
- $y=e^x$ xác định với mọi số thực $x$, và $e^x>0$. Đồ thị đi qua $(0; 1)$ và nhận trục hoành làm tiệm cận khi $x\to-\infty$.
- $y=\ln x$ xác định với $x>0$. Đây là hàm ngược của $e^x$, nên đồ thị của nó đối xứng với đồ thị $y=e^x$ qua đường thẳng $y=x$, và đi qua $(1; 0)$.
- Với mọi số thực $x$, $\ln\left(e^x\right)=x$; với mọi $x>0$, $e^{\ln x}=x$.
:::

Vì sao cơ số $e$ (khoảng $2{,}718$) lại đặc biệt đến vậy? Bởi hệ số góc của tiếp tuyến với $y=e^x$ tại mọi điểm đúng bằng $e^x$, tức là đường cong "lớn lên" nhanh đúng bằng độ cao của chính nó. Tổng quát hơn, $y=Ae^{kx}$ có đạo hàm $kAe^{kx}=ky$: tốc độ thay đổi tỉ lệ với lượng hiện có. Đó chính là tính chất lặng lẽ đứng sau mọi mô hình tăng trưởng và suy giảm trong bài này.

:::graph Đồ thị $y=e^x$ và $y=\ln x$ đối xứng nhau qua đường thẳng $y=x$
alt: Đường cong hàm mũ đi qua (0; 1) và đường cong lôgarit đi qua (1; 0), đối xứng nhau qua đường thẳng y = x vẽ nét đứt
x: -4..6
y: -4..6
plot: e^x ; -4..1.8
plot: ln(x) ; 0.02..6
plot: x ; dashed
point: (0, 1) "(0; 1)" left
point: (1, 0) "(1; 0)" below-right
:::

:::example Phương trình chứa e và ln
Giải các phương trình sau, viết nghiệm ở dạng chính xác và làm tròn đến 3 chữ số có nghĩa:
a) $e^{2x-1}=5$; [3 marks]
b) $\ln(3x+1)=2$. [3 marks]

**Lời giải.** a) Lấy lôgarit tự nhiên hai vế, dùng $\ln\left(e^{2x-1}\right)=2x-1$:
$$2x-1=\ln5\iff x=\frac{1+\ln5}{2}.$$

Vậy $x=\dfrac{1+\ln5}{2}\approx1{,}30$.

b) Lấy $e$ mũ hai vế, dùng $e^{\ln(3x+1)}=3x+1$:
$$3x+1=e^2\iff x=\frac{e^2-1}{3}.$$

Kiểm tra: $3x+1=e^2>0$, nên $\ln(3x+1)$ xác định.

Vậy $x=\dfrac{e^2-1}{3}\approx2{,}13$.
:::

## Quy tắc tính lôgarit và giải phương trình a^x = b

:::theorem Các quy tắc tính lôgarit
Với $a>0$, $a\ne1$ và $x, y>0$:
$$\log_a(xy)=\log_a x+\log_a y,\quad \log_a\frac{x}{y}=\log_a x-\log_a y,\quad \log_a\left(x^k\right)=k\log_a x,$$
$$\log_a a=1,\quad \log_a1=0,\quad a^x=b\iff x=\log_a b.$$
Các quy tắc này cũng đúng với $\ln$ (cơ số $e$) và với $\lg$ (cơ số $10$, phím log trên máy tính).
:::

Để giải $a^x=b$, lấy $\ln$ hai vế: $x\ln a=\ln b$, suy ra $x=\dfrac{\ln b}{\ln a}$. Cách làm giản dị này dùng được cho mọi chương trình. Vì lôgarit chỉ xác định với số dương, mọi nghiệm của phương trình lôgarit đều cần được bạn kiểm tra lại cẩn thận trong phương trình ban đầu.

:::example Phương trình lôgarit cần kiểm tra điều kiện
Giải phương trình $\log_3 x+\log_3(x-8)=2$. [4 marks]

**Lời giải.** Điều kiện xác định: $x>0$ và $x-8>0$, tức là $x>8$.

Dùng quy tắc lôgarit của một tích, phương trình trở thành $\log_3\big(x(x-8)\big)=2$. Do đó
$$x(x-8)=3^2\iff x^2-8x-9=0\iff(x-9)(x+1)=0.$$

Suy ra $x=9$ hoặc $x=-1$. Giá trị $x=-1$ không thoả mãn $x>8$, còn $x=9$ thoả mãn.

Vậy phương trình có nghiệm duy nhất $x=9$.
:::

Có những phương trình mũ thực chất là một phương trình bậc hai khéo "đội lốt". Vì $3^{2x}=\left(3^x\right)^2$, phép đặt $y=3^x$ sẽ đưa chúng về dạng quen thuộc. Chỉ cần bạn nhớ rằng $3^x$ luôn dương.

:::example Một phương trình bậc hai ẩn mình
Giải phương trình $3^{2x}-4\times3^x-5=0$, làm tròn nghiệm đến 3 chữ số có nghĩa. [4 marks]

**Lời giải.** Đặt $y=3^x$, với $y>0$. Vì $3^{2x}=\left(3^x\right)^2=y^2$ nên phương trình trở thành
$$y^2-4y-5=0\iff(y-5)(y+1)=0.$$

Suy ra $y=5$ hoặc $y=-1$. Vì $3^x>0$ nên loại $y=-1$.

Từ $3^x=5$, lấy lôgarit tự nhiên hai vế: $x\ln3=\ln5$, suy ra $x=\dfrac{\ln5}{\ln3}\approx1{,}46$.

Vậy phương trình có nghiệm $x\approx1{,}46$.
:::

## Tăng trưởng và suy giảm theo hàm mũ

Mô hình dạng $N=N_0e^{kt}$ mô tả sự tăng trưởng nếu $k>0$ và sự suy giảm nếu $k<0$. Hằng số $N_0$ là giá trị tại $t=0$. Để tìm thời điểm, ta tách riêng biểu thức mũ rồi lấy $\ln$ hai vế. Bên cạnh tính toán, đề thi còn mời bạn nhận xét về mô hình: điều gì xảy ra khi $t$ rất lớn, và điều đó có hợp lí với đời thực không.

:::example Thuốc trong máu
Sau khi tiêm, nồng độ một loại thuốc trong máu bệnh nhân được mô hình hoá bởi $C=20e^{-0{,}3t}$, trong đó $C$ tính bằng miligam trên lít và $t$ là thời gian tính bằng giờ.
a) Nêu nồng độ thuốc ngay sau khi tiêm. [1 mark]
b) Tìm thời gian để nồng độ giảm xuống còn $5$ miligam trên lít. [3 marks]
c) Nêu một lí do khiến mô hình có thể không chính xác khi $t$ lớn. [1 mark]

**Lời giải.** a) Tại $t=0$, $C=20e^0=20$. Nồng độ ban đầu là $20$ mg/l.

b) Giải phương trình $20e^{-0{,}3t}=5$:
$$e^{-0{,}3t}=\frac14\iff-0{,}3t=\ln\frac14\iff t=\frac{\ln4}{0{,}3}\approx4{,}62.$$

Vậy sau khoảng $4{,}62$ giờ (khoảng $4$ giờ $37$ phút), nồng độ giảm còn $5$ mg/l.

c) Với mọi $t$, $20e^{-0{,}3t}>0$, nên mô hình cho rằng thuốc không bao giờ rời khỏi máu hoàn toàn. Trên thực tế, đến một lúc nồng độ sẽ bằng $0$ (hoặc quá nhỏ để đo được).
:::

## Lôgarit và đồ thị đường thẳng

:::theorem Biến đường cong thành đường thẳng
- Nếu $y=ax^n$ thì $\lg y=\lg a+n\lg x$. Đồ thị của $\lg y$ theo $\lg x$ là đường thẳng có hệ số góc $n$ và tung độ gốc $\lg a$.
- Nếu $y=kb^x$ thì $\lg y=\lg k+x\lg b$. Đồ thị của $\lg y$ theo $x$ là đường thẳng có hệ số góc $\lg b$ và tung độ gốc $\lg k$.
Điều này vẫn đúng khi thay $\lg$ bằng $\ln$.
:::

Vì sao điều này quan trọng? Nếu chỉ nhìn bằng mắt, người làm thí nghiệm rất khó phân biệt một đường cong dạng luỹ thừa với một đường cong dạng mũ. Khi lấy lôgarit rồi xem đồ thị nào thẳng, ta sẽ biết mô hình nào phù hợp, còn hệ số góc và tung độ gốc thì nhẹ nhàng trao cho ta các hằng số.

:::example Quy luật luỹ thừa từ đồ thị
Hai đại lượng được cho là thoả mãn $y=ax^n$. Đồ thị của $\lg y$ theo $\lg x$ là đường thẳng đi qua các điểm $(0{,}5; 1{,}6)$ và $(1{,}5; 3{,}1)$. Tìm $n$ và $a$, làm tròn $a$ đến 3 chữ số có nghĩa. [4 marks]

**Lời giải.** Lấy lôgarit hai vế, $\lg y=\lg a+n\lg x$, nên hệ số góc của đường thẳng là $n$ và tung độ gốc là $\lg a$.

Hệ số góc là
$$n=\frac{3{,}1-1{,}6}{1{,}5-0{,}5}=1{,}5.$$

Thay điểm $(0{,}5; 1{,}6)$ vào $\lg y=\lg a+1{,}5\lg x$:
$$1{,}6=\lg a+1{,}5\times0{,}5\iff\lg a=0{,}85\iff a=10^{0{,}85}\approx7{,}08.$$

Vậy $n=1{,}5$ và $a\approx7{,}08$, mô hình là $y\approx7{,}08x^{1{,}5}$.
:::

:::graph Đường thẳng $\lg y=0{,}85+1{,}5\lg x$; trục ngang biểu diễn $\lg x$, trục đứng biểu diễn $\lg y$
alt: Một đường thẳng đi lên từ điểm (0; 0,85), đi qua hai điểm được đánh dấu (0,5; 1,6) và (1,5; 3,1)
x: -0.2..2
y: -0.2..4
shape: free
plot: 1.5x + 0.85 ; 0..2
point: (0.5, 1.6) "(0,5; 1,6)" above-left
point: (1.5, 3.1) "(1,5; 3,1)" above-left
point: (0, 0.85) "0,85" left
:::

:::example Ứng dụng tăng người dùng
Số người dùng $N$ của một ứng dụng mới sau $t$ tháng kể từ khi ra mắt được mô hình hoá bởi $N=kb^t$. Đồ thị của $\lg N$ theo $t$ là đường thẳng đi qua $(0; 3{,}2)$ và $(10; 4{,}7)$.
a) Tìm $k$ và $b$, làm tròn đến 3 chữ số có nghĩa. [4 marks]
b) Giải thích ý nghĩa của $b$ trong bối cảnh này. [1 mark]
c) Dùng mô hình dự đoán số người dùng sau $12$ tháng kể từ khi ra mắt. [2 marks]

**Lời giải.** a) Lấy lôgarit hai vế, $\lg N=\lg k+t\lg b$, nên tung độ gốc là $\lg k$ và hệ số góc là $\lg b$.

Tung độ gốc cho $\lg k=3{,}2$, suy ra $k=10^{3{,}2}\approx1580$.

Hệ số góc cho $\lg b=\dfrac{4{,}7-3{,}2}{10-0}=0{,}15$, suy ra $b=10^{0{,}15}\approx1{,}41$.

b) Mỗi tháng, số người dùng được nhân lên khoảng $1{,}41$ lần, tức là tăng khoảng $41\%$ mỗi tháng.

c) Khi $t=12$: $\lg N=3{,}2+0{,}15\times12=5$, suy ra $N=10^5=100\,000$.

Vậy mô hình dự đoán có khoảng $100\,000$ người dùng sau $12$ tháng.
:::

:::warning Những cái bẫy thường gặp
- **Lôgarit của một tổng.** $\ln(x+3)$ không bằng $\ln x+\ln3$. Các quy tắc chỉ tách được tích, thương và luỹ thừa.
- **Quên kiểm tra điều kiện.** Mọi nghiệm của phương trình lôgarit phải làm cho từng lôgarit xác định. Trong ví dụ ở trên, $x=-1$ phải bị loại.
- **Chấp nhận $3^x=-1$.** Hàm mũ luôn dương, nên giá trị âm của $y=3^x$ không cho nghiệm.
- **Nhầm hai dạng đường thẳng.** $y=ax^n$ dùng $\lg y$ theo $\lg x$; $y=kb^x$ dùng $\lg y$ theo $x$.
- **Làm tròn quá sớm.** Giữ $\ln4$ hoặc giá trị đầy đủ trên máy tính cho tới dòng cuối.
Hãy nhớ lại cốc đồ uống nóng ở đầu bài: hàm mũ mô tả cách nó nguội dần, còn lôgarit cho bạn biết khi nào nó đạt nhiệt độ mong muốn. Qua những buổi luyện tập đều đặn, bạn sẽ thấy hai thứ ấy hoà lại thành một công cụ duy nhất.
:::

:::tip Kiểm tra bằng máy tính
Sau khi giải $e^{2x-1}=5$, hãy thay giá trị $x$ đã làm tròn vào $e^{2x-1}$: kết quả phải gần $5$. Ở bài thi được dùng máy tính, bảng giá trị hoặc đồ thị của hai vế phương trình mũ sẽ cho bạn biết trước nên chờ đợi bao nhiêu nghiệm.
:::

:::terms
- hàm số mũ | exponential function
- lôgarit tự nhiên | natural logarithm
- các quy tắc tính lôgarit | laws of logarithms
- tiệm cận | asymptote
- tăng theo hàm mũ, giảm theo hàm mũ | exponential growth, exponential decay
- giá trị ban đầu | initial value
- mô hình, hạn chế của mô hình | model, limitation of a model
- hệ số góc, tung độ gốc | gradient, intercept
- quy luật luỹ thừa | power law
:::

Hàm mũ và lôgarit là hai mặt của cùng một ý tưởng, nên đổi qua lại giữa chúng sẽ dần thành phản xạ. Khi thấy dữ liệu mũ, bạn thử lấy lôgarit để biến nó thành một đường thẳng dễ đọc.

## Bài tập tương tự

:::exercise Hai phương trình chứa e và ln
Giải các phương trình sau, viết nghiệm ở dạng chính xác và làm tròn đến 3 chữ số có nghĩa:
a) $e^{3x+2}=20$; [3 marks]
b) $\ln(2x-1)=3$. [3 marks]

::hint
**Kiến thức:** $\ln$ "gỡ" $e$, và $e$ "gỡ" $\ln$.

**Gợi ý các bước:**
1. Ở câu a), lấy $\ln$ hai vế rồi giải phương trình bậc nhất.
2. Ở câu b), viết $2x-1=e^3$.

::solution
a) Lấy lôgarit tự nhiên hai vế:
$$3x+2=\ln20\iff x=\frac{\ln20-2}{3}\approx0{,}332.$$

b) Lấy $e$ mũ hai vế:
$$2x-1=e^3\iff x=\frac{e^3+1}{2}\approx10{,}5.$$

Kiểm tra: $2x-1=e^3>0$, nên $\ln(2x-1)$ xác định.

Vậy các nghiệm là $x=\dfrac{\ln20-2}{3}\approx0{,}332$ và $x=\dfrac{e^3+1}{2}\approx10{,}5$.

**Đáp số.** a) $x\approx0{,}332$; b) $x\approx10{,}5$.
:::

:::exercise Lôgarit của một tích
Giải phương trình $\log_2 x+\log_2(x+2)=3$. [4 marks]

::hint
**Kiến thức:** $\log_2 x+\log_2(x+2)=\log_2\big(x(x+2)\big)$, và nghiệm phải thoả mãn $x>0$.

::solution
Điều kiện xác định: $x>0$ và $x+2>0$, tức là $x>0$.

Dùng quy tắc lôgarit của một tích: $\log_2\big(x(x+2)\big)=3$. Do đó
$$x(x+2)=2^3\iff x^2+2x-8=0\iff(x+4)(x-2)=0.$$

Suy ra $x=-4$ hoặc $x=2$. Giá trị $x=-4$ không thoả mãn $x>0$.

Vậy phương trình có nghiệm duy nhất $x=2$.

**Đáp số.** $x=2$.
:::

:::exercise Thêm một phương trình bậc hai ẩn mình
Giải phương trình $4^{2x}-5\times4^x+6=0$, làm tròn nghiệm đến 3 chữ số có nghĩa khi cần. [5 marks]

::hint
**Kiến thức:** đặt $y=4^x$, khi đó $4^{2x}=y^2$.

**Gợi ý các bước:**
1. Giải $y^2-5y+6=0$.
2. Giải $4^x=2$ và $4^x=3$.

::solution
Đặt $y=4^x$, với $y>0$. Khi đó $4^{2x}=y^2$ và phương trình trở thành
$$y^2-5y+6=0\iff(y-2)(y-3)=0.$$

Suy ra $4^x=2$ hoặc $4^x=3$; cả hai giá trị đều dương.

Từ $4^x=2$: vì $4^{\frac12}=2$ nên $x=\dfrac12$.

Từ $4^x=3$: $x\ln4=\ln3$, suy ra $x=\dfrac{\ln3}{\ln4}\approx0{,}792$.

Vậy phương trình có hai nghiệm $x=0{,}5$ và $x\approx0{,}792$.

**Đáp số.** $x=0{,}5$ hoặc $x\approx0{,}792$.
:::

:::exercise Một mẫu chất phóng xạ
Khối lượng $m$ (gam) của một chất phóng xạ sau $t$ ngày kể từ lúc đo được mô hình hoá bởi $m=80e^{-kt}$. Cứ sau $12$ ngày, khối lượng giảm còn một nửa.
a) Chứng tỏ rằng $k=\dfrac{\ln2}{12}$ và tính $k$, làm tròn đến 3 chữ số có nghĩa. [3 marks]
b) Tìm thời gian để khối lượng giảm còn $5$ gam. [3 marks]

::hint
**Kiến thức:** tại $t=12$, $m=40$; ở câu b), từ $80$ xuống $5$ nghĩa là khối lượng bị chia cho $16=2^4$.

::solution
a) Khi $t=12$ thì $m=40$, nên $80e^{-12k}=40$, tức là $e^{-12k}=\dfrac12$.

Lấy lôgarit tự nhiên hai vế: $-12k=\ln\dfrac12=-\ln2$, suy ra $k=\dfrac{\ln2}{12}\approx0{,}0578$.

b) Giải $80e^{-kt}=5$: $e^{-kt}=\dfrac1{16}$, suy ra $kt=\ln16=4\ln2$.

Do đó $t=\dfrac{4\ln2}{k}=\dfrac{4\ln2}{\ln2/12}=48$.

Vậy sau $48$ ngày (bốn chu kì bán rã), khối lượng còn $5$ gam.

**Đáp số.** a) $k\approx0{,}0578$; b) $48$ ngày.
:::

:::exercise Thêm một quy luật luỹ thừa
Hai đại lượng thoả mãn $y=ax^n$. Đồ thị của $\lg y$ theo $\lg x$ là đường thẳng đi qua $(0; 0{,}3)$ và $(2; 1{,}5)$. Tìm $n$ và $a$, làm tròn $a$ đến 3 chữ số có nghĩa. [4 marks]

::hint
**Kiến thức:** hệ số góc bằng $n$, tung độ gốc bằng $\lg a$.

::solution
Lấy lôgarit hai vế: $\lg y=\lg a+n\lg x$.

Hệ số góc là $n=\dfrac{1{,}5-0{,}3}{2-0}=0{,}6$.

Đường thẳng đi qua $(0; 0{,}3)$, nên tung độ gốc là $\lg a=0{,}3$, suy ra $a=10^{0{,}3}\approx2{,}00$.

Vậy $n=0{,}6$ và $a\approx2{,}00$, mô hình là $y\approx2{,}00x^{0{,}6}$.

**Đáp số.** $n=0{,}6$, $a\approx2{,}00$.
:::

## Bài tập vận dụng

:::exercise Cốc cà phê nguội dần
Nhiệt độ của một cốc cà phê sau khi rót $t$ phút được mô hình hoá bởi $T=20+70e^{-0{,}05t}$ (độ C).
a) Tìm nhiệt độ của cà phê lúc vừa rót. [1 mark]
b) Tìm thời gian để cà phê nguội còn $50$°C. [3 marks]
c) Mô tả điều xảy ra với $T$ khi $t$ rất lớn, và giải thích số $20$ biểu thị điều gì. [2 marks]

::hint
**Kiến thức:** tách riêng $e^{-0{,}05t}$ trước, rồi lấy $\ln$.

::solution
a) Tại $t=0$, $T=20+70=90$, nên cà phê lúc vừa rót có nhiệt độ $90$°C.

b) Giải $20+70e^{-0{,}05t}=50$:
$$70e^{-0{,}05t}=30\iff e^{-0{,}05t}=\frac37\iff t=\frac{\ln(7/3)}{0{,}05}\approx16{,}9.$$

Vậy sau khoảng $16{,}9$ phút, cà phê nguội còn $50$°C.

c) Khi $t$ tăng, $e^{-0{,}05t}$ càng gần $0$, nên $T$ càng gần $20$ nhưng luôn lớn hơn $20$. Số $20$ là nhiệt độ của căn phòng, nhiệt độ mà cà phê tiến dần tới.

**Đáp số.** a) $90$°C; b) khoảng $16{,}9$ phút; c) $T$ tiến dần tới $20$°C, nhiệt độ phòng.
:::

:::exercise Liều thuốc thứ hai
Sau một liều thuốc, nồng độ thuốc trong máu sau $t$ giờ là $12e^{-0{,}2t}$ miligam trên lít. Một liều thứ hai giống hệt được tiêm $6$ giờ sau liều đầu, và nồng độ của hai liều được cộng lại.
a) Tìm thời điểm (tính từ liều đầu) mà nồng độ của riêng liều đầu giảm xuống dưới $1$ miligam trên lít. [3 marks]
b) Tính tổng nồng độ thuốc $10$ giờ sau liều đầu, làm tròn đến 3 chữ số có nghĩa. [3 marks]

::hint
**Kiến thức:** tại thời điểm $t\ge6$, liều thứ hai đã ở trong máu được $t-6$ giờ.

::solution
a) Giải $12e^{-0{,}2t}<1$: $e^{-0{,}2t}<\dfrac1{12}$, suy ra $-0{,}2t<-\ln12$, tức là $t>5\ln12\approx12{,}4$.

Vậy sau khoảng $12{,}4$ giờ, nồng độ của riêng liều đầu giảm xuống dưới $1$ mg/l.

b) Tại $t=10$, liều đầu đóng góp $12e^{-0{,}2\times10}=12e^{-2}\approx1{,}624$.

Liều thứ hai đã ở trong máu $10-6=4$ giờ, nên đóng góp $12e^{-0{,}2\times4}=12e^{-0{,}8}\approx5{,}392$.

Tổng là $1{,}624+5{,}392\approx7{,}02$.

Vậy tổng nồng độ sau $10$ giờ khoảng $7{,}02$ mg/l.

**Đáp số.** a) khoảng $12{,}4$ giờ; b) khoảng $7{,}02$ mg/l.
:::

:::exercise Hai vế khác cơ số
Giải phương trình $5^{2x-1}=3^{x+2}$, làm tròn nghiệm đến 3 chữ số có nghĩa. [4 marks]

::hint
**Kiến thức:** lấy $\ln$ hai vế, rồi gom các số hạng chứa $x$.

::solution
Lấy lôgarit tự nhiên hai vế:
$$(2x-1)\ln5=(x+2)\ln3.$$

Khai triển và gom các số hạng chứa $x$:
$$2x\ln5-x\ln3=\ln5+2\ln3\iff x\left(2\ln5-\ln3\right)=\ln5+2\ln3.$$

Do đó
$$x=\frac{\ln5+2\ln3}{2\ln5-\ln3}\approx1{,}80.$$

**Kiểm tra.** Với $x\approx1{,}795$, cả hai vế đều xấp xỉ $64{,}7$.

Vậy $x\approx1{,}80$.

**Đáp số.** $x\approx1{,}80$.
:::

:::exercise Các hành tinh theo một quy luật luỹ thừa
Thời gian $T$ (năm) để một hành tinh quay hết một vòng quanh Mặt Trời và khoảng cách trung bình $r$ của nó tới Mặt Trời (đơn vị thiên văn, AU) được cho là thoả mãn $T=ar^n$. Với Trái Đất, $r=1$ và $T=1$. Với Sao Mộc, $r=5{,}20$ và $T=11{,}86$ (số liệu từ bảng dữ kiện hành tinh của NASA, đã làm tròn).
a) Giải thích vì sao đồ thị của $\lg T$ theo $\lg r$ là đường thẳng, và dùng hai hành tinh trên để tìm $a$ và $n$, làm tròn $n$ đến 2 chữ số thập phân. [5 marks]
b) Dùng mô hình dự đoán thời gian quay một vòng quanh Mặt Trời của một thiên thể có khoảng cách trung bình $4$ AU. [2 marks]

::hint
**Kiến thức:** $\lg T=\lg a+n\lg r$; Trái Đất cho điểm $(0; 0)$.

**Gợi ý các bước:**
1. Trái Đất cho tung độ gốc $\lg a$.
2. Hệ số góc của đường thẳng qua $(0; 0)$ và $(\lg5{,}20; \lg11{,}86)$ cho $n$.

::solution
a) Lấy lôgarit hai vế của $T=ar^n$, ta được $\lg T=\lg a+n\lg r$, có dạng $Y=c+mX$ với $Y=\lg T$, $X=\lg r$. Vậy đồ thị là đường thẳng có hệ số góc $n$ và tung độ gốc $\lg a$.

Với Trái Đất, $\lg1=0$ trên cả hai trục, nên đường thẳng đi qua $(0; 0)$. Do đó $\lg a=0$ và $a=1$.

Với Sao Mộc, $\lg5{,}20\approx0{,}7160$ và $\lg11{,}86\approx1{,}0741$, nên
$$n=\frac{1{,}0741}{0{,}7160}\approx1{,}50.$$

Vậy $a=1$ và $n\approx1{,}50$, tức là $T\approx r^{1{,}5}$, khớp với định luật thứ ba của Kepler, $T^2$ tỉ lệ với $r^3$.

b) Khi $r=4$: $T=4^{1{,}5}=\left(\sqrt4\right)^3=8$.

Vậy mô hình dự đoán thời gian quay một vòng khoảng $8$ năm.

**Đáp số.** a) $a=1$, $n\approx1{,}50$; b) khoảng $8$ năm.
:::

:::exercise Thử thách: hệ phương trình mũ
Giải hệ phương trình
$$2^x\times3^y=72,\qquad 3^x\times2^y=108.$$
[6 marks]

::hint
**Kiến thức:** lấy $\ln$ hai vế của cả hai phương trình; chú ý $72=2^3\times3^2$ và $108=2^2\times3^3$.

**Gợi ý các bước:**
1. Cộng hai phương trình lôgarit để tìm $x+y$.
2. Trừ chúng để tìm $x-y$.

::solution
Lấy lôgarit tự nhiên hai vế của cả hai phương trình, dùng $72=2^3\times3^2$ và $108=2^2\times3^3$:
$$x\ln2+y\ln3=3\ln2+2\ln3,\quad(1)$$
$$x\ln3+y\ln2=2\ln2+3\ln3.\quad(2)$$

Cộng (1) và (2): $(x+y)(\ln2+\ln3)=5(\ln2+\ln3)$, suy ra $x+y=5$.

Lấy (1) trừ (2): $(x-y)(\ln2-\ln3)=\ln2-\ln3$. Vì $\ln2\ne\ln3$ nên $x-y=1$.

Giải hệ $x+y=5$, $x-y=1$, ta được $x=3$, $y=2$.

**Kiểm tra.** $2^3\times3^2=72$ và $3^3\times2^2=108$.

Vậy hệ phương trình có nghiệm $(x; y)=(3; 2)$.

**Đáp số.** $x=3$, $y=2$.
:::

:::quiz
::mc TH
Cho $\log_a2=p$ và $\log_a3=q$. Biểu thức nào dưới đây bằng $\log_a12$?
A. $2pq$
B. $p^2+q$
C. $2p+q$
D. $p+2q$
::key C
$12=2^2\times3$, nên $\log_a12=2\log_a2+\log_a3=2p+q$.

::mc TH
Nghiệm của phương trình $3^x=20$, làm tròn đến 3 chữ số có nghĩa, là
A. $6{,}67$
B. $2{,}73$
C. $1{,}10$
D. $0{,}367$
::key B
$x=\dfrac{\ln20}{\ln3}\approx2{,}73$. Giá trị $6{,}67$ đến từ việc lấy $20$ chia $3$, còn $0{,}367$ đến từ việc lật ngược phân số.

::mc NB
Hai đại lượng thoả mãn $y=kb^x$. Đồ thị nào dưới đây là một đường thẳng?
A. $\ln y$ theo $x$
B. $\ln y$ theo $\ln x$
C. $y$ theo $\ln x$
D. $y$ theo $x$
::key A
$\ln y=\ln k+x\ln b$ là biểu thức bậc nhất theo $x$. Đồ thị $\ln y$ theo $\ln x$ dành cho $y=ax^n$.

::mc VD
Một đại lượng giảm theo quy luật $N=400e^{-0{,}25t}$. Giá trị của $t$ để $N=100$, làm tròn đến 3 chữ số có nghĩa, là
A. $1{,}39$
B. $0{,}347$
C. $16{,}0$
D. $5{,}55$
::key D
$e^{-0{,}25t}=\dfrac14$, nên $t=\dfrac{\ln4}{0{,}25}\approx5{,}55$. Giá trị $1{,}39$ là $\ln4$ khi chưa chia cho $0{,}25$.

::tf NB TH TH TH
Cho đường cong $y=3+2e^{-x}$. Xét tính đúng sai của các mệnh đề sau:
a) Đường cong đi qua điểm $(0; 5)$.
b) Khi $x\to+\infty$ thì $y\to3$.
c) Đường cong cắt trục hoành.
d) $y$ tăng khi $x$ tăng.
::key Đ Đ S S
a) Đúng: $3+2e^0=5$. b) Đúng: $e^{-x}\to0$. c) Sai: $2e^{-x}>0$ nên $y>3$ với mọi $x$. d) Sai: $e^{-x}$ giảm nên $y$ giảm.

::sa VD
Giải phương trình $\log_3x+\log_3(x+6)=3$.
::key 3
$x(x+6)=27$, suy ra $x^2+6x-27=0$, $(x+9)(x-3)=0$. Chỉ $x=3$ dương.

::sa TH
Hai đại lượng thoả mãn $y=ax^n$, và đồ thị của $\lg y$ theo $\lg x$ có tung độ gốc $0{,}699$. Tìm $a$ (làm tròn kết quả đến hàng đơn vị).
::key 5
$\lg a=0{,}699$, nên $a=10^{0{,}699}\approx5$.
:::
