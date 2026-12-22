---
title: "Toán thuần túy: dãy số, chuỗi và khai triển nhị thức"
description: "A-level Pure Mathematics: cấp số cộng, cấp số nhân, tổng vô hạn, kí hiệu sigma, hệ thức truy hồi và khai triển nhị thức với số mũ hữu tỉ."
minutes: 45
---

:::goals
- Dùng số hạng tổng quát và tổng của cấp số cộng, cấp số nhân, tổng của cấp số nhân lùi vô hạn và kí hiệu sigma.
- Làm việc với dãy số cho bởi hệ thức truy hồi; nhận biết dãy số tăng, dãy số giảm và dãy số tuần hoàn.
- Khai triển $(a+bx)^n$ với $n$ nguyên dương, tìm một số hạng hoặc một hệ số cụ thể.
- Khai triển $(1+x)^n$ với $n$ hữu tỉ, nêu các giá trị của $x$ để khai triển đúng, và dùng khai triển để tính gần đúng.
:::

Hãy hình dung bạn thả một quả bóng tennis xuống nền nhà cứng rồi lặng nhìn nó nảy lên, mỗi lần thấp hơn lần trước một chút, cho tới khi nó dường như nằm yên trên sàn. Nếu lần nảy nào cũng đạt cùng một tỉ lệ so với độ cao trước đó, các độ cao ấy tạo thành một cấp số nhân, và một câu hỏi thật đẹp hiện ra: quả bóng nảy mãi, nảy mãi, tưởng như không bao giờ dừng, vậy tổng quãng đường nó đi có thể là một con số hữu hạn không? Nhờ tổng của cấp số nhân lùi vô hạn, câu trả lời hoá ra là một chữ "có" bình thản và chắc chắn, và bạn sẽ tính được chính xác quả bóng đi bao xa.

Dãy số và chuỗi là nơi toán A-level bắt đầu suy nghĩ về những quy luật cứ tiếp diễn mãi. Có dãy lớn lên bằng cách cộng thêm cùng một lượng, có dãy bằng cách nhân với cùng một số, và có dãy được dựng từ số hạng đứng ngay trước nó, giống như một khoản tiết kiệm vừa sinh lãi vừa được gửi thêm mỗi tháng. Khai triển nhị thức cũng thuộc về họ ý tưởng ấy: nó viết một luỹ thừa như $(1+x)^n$ thành một chuỗi, và khi $n$ là phân số hay số âm, chuỗi ấy không bao giờ kết thúc. Các hệ số nhị thức gặp ở đây chính là những hệ số làm nên [phân bố nhị thức](lesson:alevel-stats-binomial-normal), còn hệ thức truy hồi chuẩn bị nền móng cho các phép lặp trong [phương pháp số](lesson:alevel-pure-vectors-numerical).

:::note Chương trình nào học gì?
Ở Anh (Edexcel 9MA0, AQA 7357, OCR A H240, cùng theo khung nội dung của Bộ Giáo dục Anh), chủ đề này gồm dãy số cho bởi số hạng tổng quát hoặc bởi hệ thức truy hồi $x_{n+1}=f(x_n)$, dãy số tăng, giảm và tuần hoàn, kí hiệu sigma, cấp số cộng và cấp số nhân cùng tổng vô hạn khi $|r|<1$, và khai triển nhị thức $(a+bx)^n$, trước hết với $n$ nguyên dương rồi với mọi $n$ hữu tỉ, đúng khi $\left|\dfrac{bx}{a}\right|<1$. Pure Mathematics được thi trong Paper 1 và Paper 2 của Edexcel (mỗi bài 2 giờ, 100 điểm); ở AQA 7357, nội dung này có thể xuất hiện ở cả ba bài thi, mỗi bài 2 giờ, 100 điểm.

Ở Cambridge 9709, cấp số cộng, cấp số nhân, tổng vô hạn và khai triển $(a+b)^n$ với $n$ nguyên dương thuộc Paper 1 (1 giờ 50 phút, 75 điểm). Khai triển $(1+x)^n$ với $n$ hữu tỉ và $|x|<1$, kể cả các dạng biến đổi và khoảng giá trị để khai triển đúng, thuộc Paper 3 (1 giờ 50 phút, 75 điểm); không yêu cầu tìm số hạng tổng quát của khai triển này. Kí hiệu sigma và hệ thức truy hồi không có trong danh mục nội dung Pure Mathematics của 9709, nên các bạn thi Cambridge có thể coi những phần đó trong bài là luyện tập thêm.

Lưu ý về kí hiệu: đề A-level gọi công bội là $r$ và viết hệ số nhị thức là $\dbinom nr$; sách giáo khoa Việt Nam viết công bội là $q$ và hệ số nhị thức là $C_n^r$. Bài này dùng kí hiệu của đề A-level để bạn quen với đề thi.

Đối chiếu ngày 21/12/2026 với [chương trình A level Mathematics của Pearson Edexcel](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [nội dung dãy số và chuỗi của AQA 7357](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/d-sequences-and-series), [tóm tắt chương trình AQA 7357](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance) và [chương trình Cambridge 9709 năm 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).
:::

## Cấp số cộng và cấp số nhân

:::theorem Cấp số cộng và cấp số nhân
- **Cấp số cộng:** số hạng đầu $a$, công sai $d$. Số hạng thứ $n$ là $u_n=a+(n-1)d$, và tổng $n$ số hạng đầu là
$$S_n=\frac n2\big(2a+(n-1)d\big)=\frac n2(a+l),$$
trong đó $l$ là số hạng cuối.
- **Cấp số nhân:** số hạng đầu $a$, công bội $r$. Số hạng thứ $n$ là $u_n=ar^{n-1}$, và với $r\ne1$
$$S_n=\frac{a\left(1-r^n\right)}{1-r}.$$
- **Tổng vô hạn:** nếu $|r|<1$ thì $r^n\to0$ và $S_\infty=\dfrac{a}{1-r}$.
- **Kí hiệu sigma:** $\displaystyle\sum_{r=1}^{n}u_r=u_1+u_2+\dots+u_n$.
:::

Vì sao công thức của cấp số cộng lại đúng? Hãy viết tổng theo chiều xuôi, rồi viết thêm một dòng theo chiều ngược ngay bên dưới. Khi đó mỗi cột đều có cùng một tổng, bằng số hạng đầu cộng số hạng cuối, và có $n$ cột như thế, nên hai lần tổng bằng $n(a+l)$. Công thức của cấp số nhân cũng ra đời nhẹ nhàng như vậy: nhân $S_n$ với $r$, gần như mọi số hạng lại xuất hiện, nên trừ hai dòng cho nhau chỉ còn lại $a-ar^n$.

Tổng vô hạn đáng để ta dừng lại nghĩ một chút, vì lần đầu gặp nó có thể thấy lạ. Khi $|r|<1$, mỗi số hạng mới là một mẩu ngày càng nhỏ, và các tổng riêng nhích dần về một số cố định mà không bao giờ vượt qua nó. Khi $|r|\ge1$, các số hạng không nhỏ đi, và chẳng có tổng hữu hạn nào cả.

:::example Một tổng viết bằng kí hiệu sigma
a) Tính $\displaystyle\sum_{r=1}^{40}(3r+2)$. [3 marks]
b) Tìm giá trị nhỏ nhất của $n$ sao cho $\displaystyle\sum_{r=1}^{n}(3r+2)>1000$. [4 marks]

**Lời giải.** a) Các số hạng là $5, 8, 11, \dots, 122$: một cấp số cộng với $a=5$, $d=3$ và số hạng cuối $l=3\times40+2=122$. Do đó
$$\sum_{r=1}^{40}(3r+2)=\frac{40}{2}(5+122)=20\times127=2540.$$

b) Tổng $n$ số hạng đầu là
$$S_n=\frac n2\big(2\times5+3(n-1)\big)=\frac{n(3n+7)}{2}.$$

Ta cần $n(3n+7)>2000$, tức là $3n^2+7n-2000>0$. Nghiệm dương của $3n^2+7n-2000=0$ là
$$n=\frac{-7+\sqrt{49+24000}}{6}\approx24{,}7.$$

**Kiểm tra.** $S_{24}=\dfrac{24\times79}{2}=948$ và $S_{25}=\dfrac{25\times82}{2}=1025$.

Vậy giá trị nhỏ nhất là $n=25$.
:::

:::example Một cấp số nhân và tổng vô hạn của nó
Số hạng thứ hai của một cấp số nhân là $12$ và số hạng thứ năm là $1{,}5$.
a) Tìm công bội và số hạng đầu. [3 marks]
b) Tính tổng vô hạn. [2 marks]
c) Tìm giá trị nhỏ nhất của $n$ sao cho hiệu giữa $S_\infty$ và $S_n$ nhỏ hơn $0{,}01$. [4 marks]

**Lời giải.** a) Ta có $ar=12$ và $ar^4=1{,}5$. Chia vế theo vế phương trình thứ hai cho phương trình thứ nhất:
$$r^3=\frac{1{,}5}{12}=\frac18,\qquad r=\frac12.$$

Do đó $a=\dfrac{12}{r}=24$.

b) Vì $|r|<1$ nên tổng vô hạn tồn tại:
$$S_\infty=\frac{24}{1-\frac12}=48.$$

c) Ta có
$$S_\infty-S_n=\frac{a}{1-r}-\frac{a\left(1-r^n\right)}{1-r}=\frac{ar^n}{1-r}=48\left(\frac12\right)^n.$$

Ta cần $48\left(\dfrac12\right)^n<0{,}01$, tức là $2^n>4800$. Lấy lôgarit hai vế, $n>\dfrac{\ln4800}{\ln2}\approx12{,}2$.

Vậy giá trị nhỏ nhất là $n=13$.
:::

:::graph Các tổng riêng $S_n=48\left(1-0{,}5^n\right)$ nhích dần lên phía $S_\infty=48$
alt: Một đường cong đi lên rất nhanh từ 24 tại n = 1 rồi thoải dần, nằm ngay dưới đường nằm ngang nét đứt ở độ cao 48, có đánh dấu các tổng riêng với n = 1, 2, 3, 4 và 5
x: 0..10
y: 0..56
shape: free
plot: 48*(1 - 0.5^x) ; 1..10
hline: 48 ; dashed
point: (1, 24) "S1" below-right
point: (2, 36) "S2" below-right
point: (3, 42) "S3" below-right
point: (4, 45) ""
point: (5, 46.5) ""
label: (8, 51) "48"
:::

## Hệ thức truy hồi và tính chất của dãy số

Một dãy số không nhất thiết phải có công thức của số hạng thứ $n$. Nó cũng có thể được dựng lên từng bước, bằng một **hệ thức truy hồi** như $u_{n+1}=f(u_n)$ kèm theo số hạng đầu. Đó chính là cách một tài khoản tiết kiệm lớn lên qua từng tháng, và cũng là cách một phép lặp trên máy tính hoạt động.

:::theorem Mô tả một dãy số
- Dãy số là **dãy tăng** nếu $u_{n+1}>u_n$ với mọi $n$, và là **dãy giảm** nếu $u_{n+1}<u_n$ với mọi $n$.
- Dãy số là **dãy tuần hoàn** nếu các số hạng lặp lại theo chu kì: $u_{n+k}=u_n$ với mọi $n$. Số $k$ nhỏ nhất như vậy là **chu kì** (order) của dãy.
:::

Để biết một dãy có tăng hay không, hãy xét dấu của hiệu $u_{n+1}-u_n$, chứ đừng chỉ nhìn vài số hạng đầu, vì có những dãy lúc đầu tăng rồi về sau quay đầu giảm. Với dãy tuần hoàn, toàn bộ bí quyết là tìm ra một chu kì trọn vẹn, và khi đó những tổng dài dằng dặc bỗng trở nên ngắn gọn.

:::example Hệ thức truy hồi chứa một hằng số chưa biết
Cho dãy số xác định bởi $u_1=2$ và $u_{n+1}=ku_n+1$, trong đó $k$ là một hằng số dương. Biết rằng $u_3=16$:
a) tìm giá trị của $k$; [3 marks]
b) tính $\displaystyle\sum_{r=1}^{4}u_r$; [2 marks]
c) giải thích vì sao dãy số tăng. [2 marks]

**Lời giải.** a) Ta có $u_2=2k+1$, nên $u_3=k(2k+1)+1=2k^2+k+1$. Vì $u_3=16$ nên
$$2k^2+k-15=0\iff(2k-5)(k+3)=0.$$

Suy ra $k=\dfrac52$ hoặc $k=-3$. Vì $k>0$ nên $k=\dfrac52$.

b) Với $k=2{,}5$: $u_2=6$, $u_3=16$, $u_4=2{,}5\times16+1=41$. Do đó
$$\sum_{r=1}^{4}u_r=2+6+16+41=65.$$

c) Vì $u_1=2>0$, và $u_n>0$ kéo theo $u_{n+1}=2{,}5u_n+1>0$, nên mọi số hạng đều dương. Khi đó
$$u_{n+1}-u_n=1{,}5u_n+1>0\quad\text{với mọi } n.$$

Vậy mỗi số hạng đều lớn hơn số hạng đứng trước nó, nên dãy số tăng.
:::

:::example Một dãy số tuần hoàn
Cho dãy số xác định bởi $u_1=2$ và $u_{n+1}=\dfrac{1}{1-u_n}$.
a) Tính $u_2$, $u_3$, $u_4$ và nêu chu kì của dãy. [3 marks]
b) Tính $\displaystyle\sum_{r=1}^{100}u_r$. [3 marks]

**Lời giải.** a) Ta có
$$u_2=\frac{1}{1-2}=-1,\qquad u_3=\frac{1}{1-(-1)}=\frac12,\qquad u_4=\frac{1}{1-\frac12}=2.$$

Vì $u_4=u_1$ và mỗi số hạng chỉ phụ thuộc vào số hạng đứng trước nó, các số hạng lặp lại theo chu kì $2, -1, \dfrac12$. Vậy dãy số tuần hoàn với chu kì $3$.

b) Một chu kì có tổng $2-1+\dfrac12=\dfrac32$. Vì $100=33\times3+1$ nên $100$ số hạng đầu gồm $33$ chu kì trọn vẹn và thêm $u_{100}=u_1=2$. Do đó
$$\sum_{r=1}^{100}u_r=33\times\frac32+2=49{,}5+2=51{,}5.$$

Vậy tổng bằng $51{,}5$.
:::

## Khai triển nhị thức với n nguyên dương

:::theorem Khai triển nhị thức
Với $n$ nguyên dương:
$$(a+b)^n=a^n+\binom n1a^{n-1}b+\binom n2a^{n-2}b^2+\dots+\binom nra^{n-r}b^r+\dots+b^n,$$
trong đó $\dbinom nr=\dfrac{n!}{r!(n-r)!}$. Đặc biệt,
$$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\frac{n(n-1)(n-2)}{3!}x^3+\dots+x^n.$$
:::

Các hệ số này từ đâu mà có? Khi nhân $n$ dấu ngoặc $(a+b)(a+b)\cdots(a+b)$, số hạng $a^{n-r}b^r$ xuất hiện một lần ứng với mỗi cách chọn ra $r$ dấu ngoặc để lấy $b$. Có đúng $\dbinom nr$ cách chọn như vậy, và đó là lí do những con số này xuất hiện cả trong tam giác Pascal lẫn trong xác suất.

:::example Những số hạng đầu và một phép tính gần đúng
a) Tìm bốn số hạng đầu, theo luỹ thừa tăng dần của $x$, trong khai triển nhị thức của $(2-3x)^6$. Viết mỗi số hạng ở dạng gọn nhất. [4 marks]
b) Dùng khai triển với một giá trị $x$ thích hợp để ước lượng $1{,}97^6$, làm tròn đến 4 chữ số có nghĩa. [2 marks]

**Lời giải.** a) Với $a=2$, $b=-3x$ và $n=6$, bốn số hạng đầu là
$$\begin{aligned}(2-3x)^6&=2^6+\binom61 2^5(-3x)+\binom62 2^4(-3x)^2+\binom63 2^3(-3x)^3+\dots\\&=64+6\times32\times(-3x)+15\times16\times9x^2+20\times8\times(-27x^3)+\dots\\&=64-576x+2160x^2-4320x^3+\dots\end{aligned}$$

b) Ta cần $2-3x=1{,}97$, nên $x=0{,}01$. Thay vào, ta được
$$1{,}97^6\approx64-5{,}76+0{,}216-0{,}00432=58{,}45168.$$

Vậy $1{,}97^6\approx58{,}45$ (làm tròn đến 4 chữ số có nghĩa).

**Kiểm tra.** Máy tính cho $1{,}97^6=58{,}4517\ldots$, nên chỉ bốn số hạng đã đủ chính xác đến 4 chữ số có nghĩa, vì $x$ nhỏ.
:::

## Khai triển nhị thức với n hữu tỉ

:::theorem Khai triển nhị thức tổng quát
Với mọi $n$ hữu tỉ và $|x|<1$:
$$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\frac{n(n-1)(n-2)}{3!}x^3+\dots$$
Khi $n$ không phải số nguyên dương, chuỗi không bao giờ dừng. Để khai triển $(a+bx)^n$, trước hết hãy đưa thừa số $a^n$ ra ngoài:
$$(a+bx)^n=a^n\left(1+\frac{b}{a}x\right)^n,\qquad\text{đúng khi }\left|\frac{bx}{a}\right|<1.$$
:::

Vì sao lại cần điều kiện $|x|<1$? Với số mũ là phân số hay số âm, các số hạng của chuỗi chứa $x, x^2, x^3, \dots$ kèm những hệ số không tự nhỏ dần về $0$ đủ nhanh. Nếu $|x|\ge1$, các số hạng không nhỏ đi và chuỗi không thể "dừng" ở một giá trị nào, giống hệt một cấp số nhân có $|r|\ge1$. Còn ở bên trong khoảng ấy, lấy càng nhiều số hạng thì kết quả càng sát, như đồ thị dưới đây cho thấy.

:::graph Ở gần $x=0$, parabol $y=1+\dfrac x2-\dfrac{x^2}{8}$ ôm sát đường cong $y=\sqrt{1+x}$; ra ngoài khoảng $-1<x<1$ hai đường tách xa nhau
alt: Đường cong y bằng căn bậc hai của 1 cộng x bắt đầu từ (-1; 0), và một parabol nét đứt gần như nằm trên nó trong khoảng từ x = -1 đến x = 1 rồi cong xuống tách khỏi nó
x: -1.5..3
y: -0.5..2.5
plot: sqrt(1 + x) ; -1..3
plot: 1 + x/2 - x^2/8 ; dashed
vline: 1 ; dashed
point: (0, 1) "(0; 1)" above-left
:::

:::example Một căn bậc hai và khoảng để khai triển đúng
a) Tìm khai triển nhị thức của $\sqrt{1-4x}$ theo luỹ thừa tăng dần của $x$, đến hết số hạng chứa $x^3$. [4 marks]
b) Nêu các giá trị của $x$ để khai triển đúng. [1 mark]
c) Thay $x=0{,}01$ để tìm giá trị gần đúng của $\sqrt6$, làm tròn đến 5 chữ số thập phân. [3 marks]

**Lời giải.** a) Dùng $(1+y)^{\frac12}$ với $y=-4x$:
$$\begin{aligned}(1-4x)^{\frac12}&=1+\frac12(-4x)+\frac{\frac12\left(-\frac12\right)}{2!}(-4x)^2+\frac{\frac12\left(-\frac12\right)\left(-\frac32\right)}{3!}(-4x)^3+\dots\\&=1-2x-\frac18\times16x^2+\frac1{16}\times(-64x^3)+\dots\\&=1-2x-2x^2-4x^3+\dots\end{aligned}$$

b) Khai triển đúng khi $|-4x|<1$, tức là $|x|<\dfrac14$.

c) Vì $x=0{,}01$ nằm trong khoảng này nên thay vào, ta được
$$\sqrt{0{,}96}\approx1-0{,}02-0{,}0002-0{,}000004=0{,}979796.$$

Mặt khác $\sqrt{0{,}96}=\sqrt{\dfrac{96}{100}}=\dfrac{4\sqrt6}{10}$, nên $\sqrt6=\dfrac{10}{4}\sqrt{0{,}96}\approx2{,}5\times0{,}979796=2{,}44949$.

Vậy $\sqrt6\approx2{,}44949$.
:::

:::example Đưa thừa số ra ngoài rồi nhân
Tìm khai triển của $\dfrac{1+x}{(2-x)^2}$ theo luỹ thừa tăng dần của $x$, đến hết số hạng chứa $x^2$, và nêu các giá trị của $x$ để khai triển đúng. [6 marks]

**Lời giải.** Trước hết đưa thừa số $2^{-2}$ ra ngoài:
$$(2-x)^{-2}=2^{-2}\left(1-\frac x2\right)^{-2}=\frac14\left(1-\frac x2\right)^{-2}.$$

Dùng $(1+y)^{-2}=1-2y+3y^2+\dots$ với $y=-\dfrac x2$, ta có
$$\left(1-\frac x2\right)^{-2}=1+x+\frac34x^2+\dots$$

Nhân với $(1+x)$ và giữ các số hạng đến $x^2$:
$$(1+x)\left(1+x+\frac34x^2\right)=1+2x+\frac74x^2+\dots$$

Do đó
$$\frac{1+x}{(2-x)^2}=\frac14+\frac12x+\frac7{16}x^2+\dots$$

Khai triển của $\left(1-\dfrac x2\right)^{-2}$ đúng khi $\left|\dfrac x2\right|<1$, tức là $|x|<2$.

Vậy $\dfrac{1+x}{(2-x)^2}=\dfrac14+\dfrac12x+\dfrac7{16}x^2+\dots$, đúng khi $|x|<2$.
:::

:::warning Những cái bẫy thường gặp
- **Dùng tổng vô hạn khi $r=1$ hoặc $|r|\ge1$.** $S_\infty=\dfrac{a}{1-r}$ chỉ tồn tại khi $|r|<1$.
- **Đếm sai số số hạng của tổng sigma.** $\displaystyle\sum_{r=0}^{10}$ có $11$ số hạng, không phải $10$.
- **Quên đưa $a^n$ ra ngoài.** $(2-x)^{-2}$ không phải là $2^{-2}\left(1-x\right)^{-2}$, cũng không phải $1-2(2-x)+\dots$; hãy viết $\dfrac14\left(1-\dfrac x2\right)^{-2}$ trước đã.
- **Mất dấu hoặc mất luỹ thừa.** Trong $(-3x)^3$, cả $-3$ lẫn $x$ đều được lập phương, cho $-27x^3$.
- **Nêu sai khoảng để khai triển đúng.** Với $(a+bx)^n$, điều kiện là $\left|\dfrac{bx}{a}\right|<1$, không phải $|x|<1$.
- **Kết luận "dãy tăng" chỉ từ hai số hạng.** Hãy chứng tỏ $u_{n+1}-u_n$ cùng một dấu với mọi $n$.
Sơ suất nào ở đây cũng nhỏ, và sơ suất nào cũng dễ bắt được nếu bạn chịu dừng lại một chút trước khi viết dòng cuối cùng. Hãy nghĩ lại về quả bóng nảy ở đầu bài: nó đi một quãng hữu hạn chỉ vì tỉ lệ nảy nhỏ hơn $1$, và chính điều kiện lặng lẽ ấy, $|r|<1$ hay $|x|<1$, đứng sau mọi thứ cứ tiếp diễn mãi trong chủ đề này.
:::

:::tip Kiểm tra bằng máy tính
Nhiều máy tính có phím $\Sigma$: hãy gõ trực tiếp $\displaystyle\sum_{r=1}^{40}(3r+2)$ rồi so với kết quả tính bằng công thức. Để kiểm tra một khai triển, thay một giá trị nhỏ như $x=0{,}01$ vào cả biểu thức ban đầu lẫn chuỗi bạn tìm được: hai con số phải trùng nhau đến vài chữ số thập phân. Nếu không, hãy xem lại các dấu và thừa số $a^n$ trước tiên.
:::

:::terms
- cấp số cộng, tổng của cấp số cộng | arithmetic sequence, arithmetic series
- công sai | common difference
- cấp số nhân, tổng của cấp số nhân | geometric sequence, geometric series
- công bội | common ratio
- tổng của cấp số nhân lùi vô hạn | sum to infinity
- kí hiệu tổng sigma | sigma notation
- hệ thức truy hồi | recurrence relation
- dãy số tăng, dãy số giảm, dãy số tuần hoàn | increasing, decreasing, periodic sequence
- khai triển nhị thức Newton, hệ số nhị thức | binomial expansion, binomial coefficient
- luỹ thừa tăng dần của $x$ | ascending powers of $x$
- khoảng giá trị để khai triển đúng | range of validity
:::

Cấp số cộng, cấp số nhân và khai triển nhị thức đều xoay quanh việc nhận ra quy luật. Với n hữu tỉ, bạn nhớ nêu khoảng giá trị của x để khai triển có nghĩa.

## Bài tập tương tự

:::exercise Một tổng sigma và một mốc cần vượt
a) Tính $\displaystyle\sum_{r=1}^{30}(5r-1)$. [3 marks]
b) Tìm giá trị nhỏ nhất của $n$ sao cho $\displaystyle\sum_{r=1}^{n}(5r-1)>2000$. [4 marks]

::hint
**Kiến thức:** các số hạng lập thành cấp số cộng với $a=4$ và $d=5$; $S_n=\dfrac n2\big(2a+(n-1)d\big)$.

**Gợi ý các bước:**
1. Tìm số hạng cuối rồi dùng $S_n=\dfrac n2(a+l)$.
2. Viết $S_n$ theo $n$ và giải bất phương trình bậc hai.
3. Kiểm tra hai số nguyên ở hai bên nghiệm.

::solution
a) Các số hạng là $4, 9, 14, \dots$, một cấp số cộng với $a=4$ và $d=5$. Số hạng cuối là $l=5\times30-1=149$. Do đó
$$\sum_{r=1}^{30}(5r-1)=\frac{30}{2}(4+149)=15\times153=2295.$$

b) Tổng $n$ số hạng đầu là
$$S_n=\frac n2\big(8+5(n-1)\big)=\frac{n(5n+3)}{2}.$$

Ta cần $5n^2+3n-4000>0$. Nghiệm dương của $5n^2+3n-4000=0$ là $n=\dfrac{-3+\sqrt{80009}}{10}\approx27{,}99$.

Kiểm tra: $S_{27}=\dfrac{27\times138}{2}=1863$ và $S_{28}=\dfrac{28\times143}{2}=2002$.

Vậy giá trị nhỏ nhất là $n=28$.

**Đáp số.** a) $2295$; b) $n=28$.
:::

:::exercise Hai số hạng của một cấp số nhân
Số hạng thứ ba của một cấp số nhân là $36$ và số hạng thứ sáu là $\dfrac43$.
a) Tìm công bội và số hạng đầu. [3 marks]
b) Tính tổng vô hạn. [2 marks]
c) Tìm giá trị nhỏ nhất của $n$ sao cho $S_\infty-S_n<0{,}1$. [4 marks]

::hint
**Kiến thức:** $ar^2=36$, $ar^5=\dfrac43$; $S_\infty-S_n=\dfrac{ar^n}{1-r}$.

**Gợi ý các bước:**
1. Chia vế theo vế để tìm $r^3$.
2. Dùng $S_\infty=\dfrac{a}{1-r}$.
3. Giải bất phương trình bằng lôgarit.

::solution
a) Chia $ar^5=\dfrac43$ cho $ar^2=36$, ta được $r^3=\dfrac{4}{108}=\dfrac1{27}$, nên $r=\dfrac13$. Do đó $a=\dfrac{36}{r^2}=324$.

b) Vì $|r|<1$ nên
$$S_\infty=\frac{324}{1-\frac13}=486.$$

c) Ta có $S_\infty-S_n=\dfrac{ar^n}{1-r}=486\left(\dfrac13\right)^n$. Ta cần $486\left(\dfrac13\right)^n<0{,}1$, tức là $3^n>4860$, nên $n>\dfrac{\ln4860}{\ln3}\approx7{,}73$.

Kiểm tra: $\dfrac{486}{3^7}\approx0{,}222$ và $\dfrac{486}{3^8}\approx0{,}0741$.

Vậy giá trị nhỏ nhất là $n=8$.

**Đáp số.** a) $r=\dfrac13$, $a=324$; b) $486$; c) $n=8$.
:::

:::exercise Thêm một dãy số tuần hoàn
Cho dãy số xác định bởi $u_1=3$ và $u_{n+1}=1-\dfrac{1}{u_n}$.
a) Chứng minh rằng dãy số tuần hoàn và nêu chu kì của dãy. [3 marks]
b) Tính $\displaystyle\sum_{r=1}^{50}u_r$. [3 marks]

::hint
**Kiến thức:** tính lần lượt các số hạng cho tới khi số hạng đầu xuất hiện trở lại.

**Gợi ý các bước:**
1. Tính $u_2$, $u_3$ và $u_4$.
2. Viết $50$ thành số chu kì trọn vẹn cộng với phần dư.

::solution
a) Ta có
$$u_2=1-\frac13=\frac23,\qquad u_3=1-\frac32=-\frac12,\qquad u_4=1-(-2)=3.$$

Vì $u_4=u_1$ và mỗi số hạng chỉ phụ thuộc vào số hạng đứng trước nó, các số hạng lặp lại theo chu kì $3, \dfrac23, -\dfrac12$. Vậy dãy số tuần hoàn với chu kì $3$.

b) Một chu kì có tổng $3+\dfrac23-\dfrac12=\dfrac{19}{6}$. Vì $50=16\times3+2$ nên $50$ số hạng đầu gồm $16$ chu kì trọn vẹn và thêm $u_{49}=3$, $u_{50}=\dfrac23$. Do đó
$$\sum_{r=1}^{50}u_r=16\times\frac{19}{6}+3+\frac23=\frac{152}{3}+\frac{11}{3}=\frac{163}{3}.$$

Vậy tổng bằng $\dfrac{163}{3}\approx54{,}3$.

**Đáp số.** a) chu kì $3$; b) $\dfrac{163}{3}$.
:::

:::exercise Những số hạng đầu của một khai triển nhị thức
a) Tìm bốn số hạng đầu, theo luỹ thừa tăng dần của $x$, trong khai triển nhị thức của $(3+2x)^5$. [4 marks]
b) Dùng khai triển để ước lượng $3{,}02^5$, làm tròn đến 2 chữ số thập phân. [2 marks]

::hint
**Kiến thức:** $\dbinom51=5$, $\dbinom52=10$, $\dbinom53=10$.

**Gợi ý các bước:**
1. Viết mỗi số hạng dưới dạng $\dbinom5r3^{5-r}(2x)^r$.
2. Chọn $x$ sao cho $3+2x=3{,}02$.

::solution
a) Với $a=3$, $b=2x$ và $n=5$:
$$\begin{aligned}(3+2x)^5&=3^5+5\times3^4(2x)+10\times3^3(2x)^2+10\times3^2(2x)^3+\dots\\&=243+810x+1080x^2+720x^3+\dots\end{aligned}$$

b) Ta cần $3+2x=3{,}02$, nên $x=0{,}01$. Thay vào, ta được
$$3{,}02^5\approx243+8{,}1+0{,}108+0{,}00072=251{,}20872.$$

Vậy $3{,}02^5\approx251{,}21$.

**Đáp số.** a) $243+810x+1080x^2+720x^3$; b) $251{,}21$.
:::

:::exercise Căn bậc hai cần đưa thừa số ra ngoài
a) Tìm khai triển nhị thức của $\sqrt{4-x}$ theo luỹ thừa tăng dần của $x$, đến hết số hạng chứa $x^3$. [5 marks]
b) Nêu các giá trị của $x$ để khai triển đúng. [1 mark]
c) Dùng khai triển với $x=0{,}1$ để ước lượng $\sqrt{3{,}9}$, làm tròn đến 6 chữ số thập phân. [2 marks]

::hint
**Kiến thức:** $\sqrt{4-x}=2\left(1-\dfrac x4\right)^{\frac12}$.

**Gợi ý các bước:**
1. Khai triển $(1+y)^{\frac12}$ với $y=-\dfrac x4$.
2. Nhân mọi số hạng với $2$.
3. Điều kiện là $\left|\dfrac x4\right|<1$.

::solution
a) Đưa thừa số $4^{\frac12}=2$ ra ngoài:
$$\sqrt{4-x}=2\left(1-\frac x4\right)^{\frac12}.$$

Dùng $(1+y)^{\frac12}=1+\dfrac12y-\dfrac18y^2+\dfrac1{16}y^3+\dots$ với $y=-\dfrac x4$:
$$\left(1-\frac x4\right)^{\frac12}=1-\frac x8-\frac{x^2}{128}-\frac{x^3}{1024}+\dots$$

Do đó
$$\sqrt{4-x}=2-\frac x4-\frac{x^2}{64}-\frac{x^3}{512}+\dots$$

b) Khai triển đúng khi $\left|\dfrac x4\right|<1$, tức là $|x|<4$.

c) Thay $x=0{,}1$:
$$\sqrt{3{,}9}\approx2-0{,}025-0{,}00015625-0{,}000001953\approx1{,}974842.$$

Vậy $\sqrt{3{,}9}\approx1{,}974842$, trùng với giá trị trên máy tính đến 6 chữ số thập phân.

**Đáp số.** a) $2-\dfrac x4-\dfrac{x^2}{64}-\dfrac{x^3}{512}$; b) $|x|<4$; c) $1{,}974842$.
:::

## Bài tập vận dụng

:::exercise Mỗi tuần tiết kiệm thêm một chút
Một học sinh tiết kiệm được $20$ bảng Anh trong tuần đầu tiên, và mỗi tuần sau đó tiết kiệm nhiều hơn tuần trước $3$ bảng Anh.
a) Tính số tiền tiết kiệm được trong tuần thứ $20$. [2 marks]
b) Tính tổng số tiền tiết kiệm được trong $20$ tuần đầu. [2 marks]
c) Tìm số tuần cần thiết để tổng số tiền tiết kiệm lần đầu tiên vượt quá $2000$ bảng Anh. [4 marks]

::hint
**Kiến thức:** một cấp số cộng với $a=20$ và $d=3$.

**Gợi ý các bước:**
1. $u_{20}=a+19d$.
2. $S_{20}=\dfrac{20}{2}(a+l)$.
3. Giải $S_n>2000$ và kiểm tra hai số nguyên ở hai bên nghiệm.

::solution
a) Số tiền mỗi tuần lập thành cấp số cộng với $a=20$ và $d=3$. Do đó $u_{20}=20+19\times3=77$.

b) Tổng số tiền trong $20$ tuần là
$$S_{20}=\frac{20}{2}(20+77)=970.$$

c) Tổng số tiền sau $n$ tuần là
$$S_n=\frac n2\big(40+3(n-1)\big)=\frac{n(3n+37)}{2}.$$

Ta cần $3n^2+37n-4000>0$. Nghiệm dương của $3n^2+37n-4000=0$ là $n=\dfrac{-37+\sqrt{49369}}{6}\approx30{,}9$.

Kiểm tra: $S_{30}=\dfrac{30\times127}{2}=1905$ và $S_{31}=\dfrac{31\times130}{2}=2015$.

Vậy học sinh đó tiết kiệm $77$ bảng Anh trong tuần thứ $20$, $970$ bảng Anh trong $20$ tuần đầu, và tổng số tiền lần đầu vượt $2000$ bảng Anh vào tuần thứ $31$.

**Đáp số.** a) $77$ bảng Anh; b) $970$ bảng Anh; c) $31$ tuần.
:::

:::exercise Quả bóng nảy đi được bao xa?
Một quả bóng được thả rơi từ độ cao $2$ m xuống nền nhà cứng. Sau mỗi lần chạm đất, nó nảy lên đến $60\%$ độ cao mà nó vừa rơi xuống.
a) Tính độ cao quả bóng đạt được sau lần nảy thứ năm, theo xentimét, làm tròn đến 1 chữ số thập phân. [2 marks]
b) Tính tổng quãng đường quả bóng đi được cho tới khi dừng hẳn, theo mô hình này. [4 marks]
c) Nêu một lí do khiến mô hình không thực tế. [1 mark]

::hint
**Kiến thức:** độ cao sau mỗi lần nảy lập thành cấp số nhân với số hạng đầu $1{,}2$ và công bội $0{,}6$; mỗi độ cao ấy được đi hai lần, lên và xuống.

**Gợi ý các bước:**
1. Độ cao sau lần nảy thứ năm: $2\times0{,}6^5$.
2. Tổng quãng đường $=2+2\times S_\infty$ của các độ cao nảy.

::solution
a) Sau lần nảy thứ $n$, quả bóng lên đến độ cao $2\times0{,}6^n$ m. Sau lần nảy thứ năm, độ cao này là $2\times0{,}6^5=0{,}15552$ m, tức là khoảng $15{,}6$ cm.

b) Lần rơi đầu tiên dài $2$ m. Sau đó, quả bóng lên và xuống các độ cao $1{,}2; 0{,}72; 0{,}432; \dots$, mỗi độ cao hai lần. Các độ cao này lập thành cấp số nhân với $a=1{,}2$ và $r=0{,}6$, và vì $|r|<1$ nên
$$S_\infty=\frac{1{,}2}{1-0{,}6}=3.$$

Vậy tổng quãng đường là $2+2\times3=8$ m.

c) Mô hình cho quả bóng nảy vô số lần, trong khi quả bóng thật dừng lại sau một số lần hữu hạn, vì một phần năng lượng bị mất theo những cách khác và những lần nảy quá nhỏ không thể xảy ra.

**Đáp số.** a) khoảng $15{,}6$ cm; b) $8$ m.
:::

:::exercise Liều thuốc mỗi ngày
Một bệnh nhân uống $100$ mg thuốc vào mỗi buổi sáng. Đến sáng hôm sau, cơ thể còn lại $40\%$ lượng thuốc. Lượng thuốc $u_n$ mg trong cơ thể ngay sau liều thứ $n$ thoả mãn
$$u_1=100,\qquad u_{n+1}=0{,}4u_n+100.$$
a) Tính $u_2$, $u_3$ và $u_4$. [3 marks]
b) Biết rằng dãy số có giới hạn $L$, tìm giá trị chính xác của $L$. [2 marks]
c) Bác sĩ muốn lượng thuốc ngay sau mỗi liều không bao giờ vượt quá $170$ mg. Dùng mô hình để giải thích xem yêu cầu đó có được đáp ứng không. [2 marks]

::hint
**Kiến thức:** nếu $u_n\to L$ thì cũng có $u_{n+1}\to L$, nên $L=0{,}4L+100$.

**Gợi ý các bước:**
1. Áp dụng hệ thức truy hồi ba lần.
2. Giải $L=0{,}4L+100$.
3. Chứng tỏ mọi số hạng đều nhỏ hơn $L$.

::solution
a) Ta có
$$u_2=0{,}4\times100+100=140,\quad u_3=0{,}4\times140+100=156,\quad u_4=0{,}4\times156+100=162{,}4.$$

b) Nếu dãy số có giới hạn $L$ thì $L=0{,}4L+100$, suy ra $0{,}6L=100$ và $L=\dfrac{500}{3}\approx166{,}7$.

c) Ta có $u_1=100<\dfrac{500}{3}$. Nếu $u_n<\dfrac{500}{3}$ thì $u_{n+1}<0{,}4\times\dfrac{500}{3}+100=\dfrac{500}{3}$. Vì vậy mọi số hạng đều nhỏ hơn $\dfrac{500}{3}\approx166{,}7$ mg.

Vậy theo mô hình, lượng thuốc tăng dần về khoảng $166{,}7$ mg nhưng không bao giờ đạt tới mức đó, nên mức giới hạn $170$ mg không bao giờ bị vượt quá.

**Đáp số.** a) $140$; $156$; $162{,}4$; b) $L=\dfrac{500}{3}$; c) có, mọi lượng thuốc đều dưới $166{,}7$ mg.
:::

:::exercise Số hạng không chứa x
Tìm số hạng không chứa $x$ trong khai triển nhị thức của $\left(2x+\dfrac{1}{x^2}\right)^6$. [4 marks]

::hint
**Kiến thức:** số hạng tổng quát là $\dbinom6r(2x)^{6-r}\left(\dfrac1{x^2}\right)^r$.

**Gợi ý các bước:**
1. Gom luỹ thừa của $x$ trong số hạng tổng quát.
2. Cho số mũ đó bằng $0$ rồi giải tìm $r$.

::solution
Số hạng tổng quát của khai triển là
$$\binom6r(2x)^{6-r}\left(\frac1{x^2}\right)^r=\binom6r2^{6-r}x^{6-r}x^{-2r}=\binom6r2^{6-r}x^{6-3r}.$$

Số hạng không chứa $x$ khi $6-3r=0$, tức là $r=2$.

Số hạng đó là
$$\binom62\times2^4=15\times16=240.$$

Vậy số hạng không chứa $x$ là $240$.

**Đáp số.** $240$.
:::

:::exercise Thử thách: tìm lại n từ những số hạng đầu
Khai triển nhị thức của $(1+ax)^n$ theo luỹ thừa tăng dần của $x$ bắt đầu bằng
$$1-6x+27x^2+\dots$$
trong đó $a$ và $n$ là các hằng số và $n$ không phải số nguyên dương.
a) Tìm giá trị của $a$ và $n$. [5 marks]
b) Tìm hệ số của $x^3$. [2 marks]
c) Nêu các giá trị của $x$ để khai triển đúng. [1 mark]

::hint
**Kiến thức:** đồng nhất hệ số: $na=-6$ và $\dfrac{n(n-1)}{2}a^2=27$.

**Gợi ý các bước:**
1. Bình phương phương trình thứ nhất, rồi chia phương trình thứ hai (đã nhân đôi) cho nó để tìm $\dfrac{n-1}{n}$.
2. Tìm $n$, rồi tìm $a$.
3. Dùng $\dfrac{n(n-1)(n-2)}{3!}a^3$.

::solution
a) Đồng nhất hệ số với $(1+ax)^n=1+nax+\dfrac{n(n-1)}{2}a^2x^2+\dots$, ta có
$$na=-6,\qquad\frac{n(n-1)}{2}a^2=27.$$

Từ phương trình thứ hai, $n(n-1)a^2=54$. Từ phương trình thứ nhất, $n^2a^2=36$. Chia vế theo vế:
$$\frac{n-1}{n}=\frac{54}{36}=\frac32\iff2n-2=3n\iff n=-2.$$

Khi đó $a=\dfrac{-6}{n}=3$.

b) Hệ số của $x^3$ là
$$\frac{n(n-1)(n-2)}{3!}a^3=\frac{(-2)(-3)(-4)}{6}\times27=-4\times27=-108.$$

c) Khai triển của $(1+3x)^{-2}$ đúng khi $|3x|<1$, tức là $|x|<\dfrac13$.

Vậy $a=3$, $n=-2$, hệ số của $x^3$ là $-108$, và khai triển đúng khi $|x|<\dfrac13$.

**Đáp số.** a) $a=3$, $n=-2$; b) $-108$; c) $|x|<\dfrac13$.
:::

:::quiz
::mc NB
Tổng vô hạn của cấp số nhân $8+4+2+1+\dots$ là
A. $\dfrac{16}{3}$
B. $15$
C. $16$
D. Không tồn tại.
::key C
$a=8$, $r=\dfrac12$, nên $S_\infty=\dfrac{8}{1-\frac12}=16$. Phương án A dùng $1+r$ thay cho $1-r$; phương án B chỉ cộng bốn số hạng đầu.

::mc TH
Giá trị của $\displaystyle\sum_{r=1}^{10}(2r+1)$ là
A. $120$
B. $110$
C. $21$
D. $121$
::key A
$2(1+2+\dots+10)+10=110+10=120$. Phương án B quên mười số $1$; phương án D bắt đầu tổng từ $r=0$.

::mc NB
Cho dãy số xác định bởi $u_1=3$ và $u_{n+1}=\dfrac{6}{u_n}$. Khẳng định nào mô tả đúng dãy số này?
A. Dãy số tăng.
B. Dãy số giảm.
C. Dãy số là cấp số cộng.
D. Dãy số tuần hoàn với chu kì $2$.
::key D
Các số hạng là $3, 2, 3, 2, \dots$, nên dãy số tuần hoàn với chu kì $2$.

::mc TH
Khai triển nhị thức của $(1-2x)^{-\frac12}$ theo luỹ thừa tăng dần của $x$ đúng khi
A. $|x|<2$
B. $|x|<\dfrac12$
C. $|x|<1$
D. $x>-\dfrac12$
::key B
Điều kiện là $|-2x|<1$, tức là $|x|<\dfrac12$. Phương án C quên hệ số $2$; phương án A lấy nghịch đảo của nó.

::tf NB TH TH TH
Xét khai triển nhị thức của $(2+x)^5$. Xét tính đúng sai của các mệnh đề sau:
a) Số hạng không chứa $x$ là $32$.
b) Hệ số của $x$ là $10$.
c) Khai triển có $6$ số hạng.
d) Hệ số của $x^2$ là $80$.
::key Đ S Đ Đ
a) Đúng: $2^5=32$. b) Sai: $\dbinom51\times2^4=80$; số $10$ là do quên luỹ thừa của $2$. c) Đúng: có $n+1=6$ số hạng. d) Đúng: $\dbinom52\times2^3=10\times8=80$.

::sa TH
Một cấp số cộng có số hạng đầu $7$ và công sai $4$. Tính tổng $15$ số hạng đầu.
::key 525
$S_{15}=\dfrac{15}{2}(2\times7+14\times4)=\dfrac{15}{2}\times70=525$.

::sa VD
Tìm hệ số của $x^2$ trong khai triển nhị thức của $(1+2x)^{-3}$.
::key 24
$\dfrac{(-3)(-4)}{2!}(2x)^2=6\times4x^2=24x^2$.
:::
