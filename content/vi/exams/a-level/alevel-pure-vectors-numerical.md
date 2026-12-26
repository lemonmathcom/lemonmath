---
title: "Toán thuần túy: vectơ và phương pháp số"
description: "A-level Pure Mathematics: vectơ trong mặt phẳng và không gian, tìm nghiệm bằng đổi dấu, phép lặp với biểu đồ mạng nhện, bậc thang, phương pháp Newton–Raphson."
minutes: 45
---

:::goals
- Làm việc với vectơ trong mặt phẳng và trong không gian: độ dài, vectơ đơn vị, hướng và vectơ vị trí.
- Dùng vectơ để giải các bài hình học như ba điểm thẳng hàng, trung điểm và hình bình hành.
- Xác định khoảng chứa nghiệm bằng sự đổi dấu và tính gần đúng nghiệm bằng phép lặp $x_{n+1}=g(x_n)$, giải thích sự hội tụ bằng biểu đồ mạng nhện và biểu đồ bậc thang.
- Dùng phương pháp Newton–Raphson và giải thích khi nào phương pháp này thất bại.
:::

Hãy hình dung một chiếc drone giao hàng nhỏ cất cánh từ một sân thượng và bay theo đường thẳng tới ban công của toà nhà bên kia đường. Trước khi rời mặt đất, nó cần được cho biết phải hướng về đâu và bay bao xa, mà lại là trong không gian ba chiều chứ không phải trên một tấm bản đồ phẳng, và đó chính là việc của vectơ. Về sau, khi các kĩ sư mô hình hoá cách pin cạn dần, họ gặp một phương trình như $e^{0{,}1t}=0{,}4t+1$, thứ mà chẳng công thức nào trong sách giải đúng được. Lúc ấy họ cần đến phương pháp số: một cách kiên nhẫn để "nhốt" nghiệm giữa hai con số rồi siết dần, từng bước một, cho tới khi đủ chính xác như mong muốn.

Thoạt nhìn, hai chủ đề này dường như không liên quan, nhưng chúng có chung một tinh thần. Cả hai đều biến một câu hỏi trông có vẻ khó thành một chuỗi những bước nhỏ, chắc chắn, mà bước nào bạn cũng đã biết cách đi.

Vectơ và phương pháp số thuộc phần nội dung Pure. Ở AQA 7357, vectơ thuộc Paper 2 (Pure và Mechanics), còn phương pháp số thuộc nội dung của Paper 1, phần có thể được kiểm tra ở cả ba bài thi. Ở Edexcel 9MA0, cả hai chủ đề nằm trong nội dung Pure được thi ở Paper 1 và Paper 2, còn OCR A H240 có câu hỏi Pure trong cả ba bài thi. Ở Cambridge 9709, cả hai chủ đề thuộc Paper 3.

Đối chiếu ngày 21/12/2026 với [chương trình Pearson Edexcel 9MA0](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [tóm tắt chương trình AQA 7357](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance), [nội dung vectơ của AQA 7357](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/j-vectors), [nội dung phương pháp số của AQA 7357](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/i-numerical-methods), [tóm tắt chương trình OCR H240](https://ocr-live-prd95.cambridgeassessment.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/specification-at-a-glance) và [chương trình Cambridge 9709 năm 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).

## Vectơ trong mặt phẳng và trong không gian

Một vectơ có độ dài và hướng. Trong không gian, ta viết vectơ theo các vectơ đơn vị $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ trên các trục $Ox$, $Oy$, $Oz$, hoặc viết thành cột: $3\mathbf{i}+4\mathbf{j}-12\mathbf{k}=\begin{pmatrix}3\\4\\-12\end{pmatrix}$.

:::theorem Độ dài, vectơ đơn vị và khoảng cách
- Độ dài của $\mathbf{a}=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}$ là $|\mathbf{a}|=\sqrt{x^2+y^2+z^2}$.
- Vectơ đơn vị cùng hướng với $\mathbf{a}$ là $\hat{\mathbf{a}}=\dfrac{\mathbf{a}}{|\mathbf{a}|}$.
- Nếu $A$ và $B$ có vectơ vị trí $\mathbf{a}$ và $\mathbf{b}$ thì $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$ và khoảng cách $AB=|\mathbf{b}-\mathbf{a}|$.
:::

Vì sao công thức độ dài lại có ba bình phương dưới dấu căn? Hãy tưởng tượng bạn đi ngang qua sàn một căn phòng rồi leo thẳng lên theo một góc tường. Định lí Pythagore trên mặt sàn cho $\sqrt{x^2+y^2}$, rồi dùng Pythagore thêm một lần nữa, lần này với độ cao $z$, ta được cả quãng đường. Công thức quen thuộc trong mặt phẳng chỉ là trường hợp đặc biệt $z=0$, nên chẳng điều gì bạn đã học trước đây bị bỏ phí.

:::example Độ dài, vectơ đơn vị và hướng
a) Tính độ dài của $\mathbf{a}=3\mathbf{i}+4\mathbf{j}-12\mathbf{k}$ và tìm vectơ đơn vị cùng hướng với $\mathbf{a}$. [3 marks]
b) Tính góc giữa vectơ $\mathbf{p}=2\mathbf{i}-5\mathbf{j}$ và chiều dương của trục $Ox$. [2 marks]

**Lời giải.** a) Ta có $|\mathbf{a}|=\sqrt{3^2+4^2+(-12)^2}=\sqrt{169}=13$.

Do đó vectơ đơn vị cùng hướng với $\mathbf{a}$ là $\hat{\mathbf{a}}=\dfrac{1}{13}(3\mathbf{i}+4\mathbf{j}-12\mathbf{k})$.

b) Vectơ $\mathbf{p}$ hướng sang phải $2$ đơn vị và xuống dưới $5$ đơn vị. Góc $\theta$ nằm dưới chiều dương của trục $Ox$ thoả mãn $\tan\theta=\dfrac52$, nên $\theta\approx68{,}2^\circ$.

Vậy $|\mathbf{a}|=13$, và $\mathbf{p}$ tạo với chiều dương của trục $Ox$ một góc $68{,}2^\circ$ về phía dưới.
:::

## Vectơ vị trí và các bài toán hình học

Vectơ có một cách rất đẹp để biến hình học thành đại số: thay vì nhìn chằm chằm vào hình vẽ và mong nhận ra một quy luật, bạn viết ra vài cột số và để phép tính kể lại câu chuyện. Hai vectơ **cùng phương** khi vectơ này bằng một số nhân với vectơ kia. Nếu $\overrightarrow{PQ}$ và $\overrightarrow{QR}$ cùng phương và có chung điểm $Q$ thì $P$, $Q$, $R$ nằm trên một đường thẳng: chúng **thẳng hàng**.

:::example Khoảng cách và điểm chia một đoạn thẳng
Cho hai điểm $A(1; 2; -1)$ và $B(4; -2; 11)$.
a) Tìm $\overrightarrow{AB}$ và khoảng cách $AB$. [3 marks]
b) Điểm $C$ nằm trên đoạn $AB$ sao cho $AC:CB=1:2$. Tìm toạ độ của $C$. [2 marks]

**Lời giải.** a) Ta có $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}=(4-1)\mathbf{i}+(-2-2)\mathbf{j}+(11+1)\mathbf{k}=3\mathbf{i}-4\mathbf{j}+12\mathbf{k}$.

Do đó $AB=\sqrt{9+16+144}=\sqrt{169}=13$.

b) Vì $AC:CB=1:2$ nên $C$ nằm ở một phần ba quãng đường từ $A$ đến $B$:
$$\overrightarrow{OC}=\mathbf{a}+\frac13\overrightarrow{AB}=(\mathbf{i}+2\mathbf{j}-\mathbf{k})+\left(\mathbf{i}-\frac43\mathbf{j}+4\mathbf{k}\right)=2\mathbf{i}+\frac23\mathbf{j}+3\mathbf{k}.$$

Vậy $AB=13$ và $C$ là điểm $\left(2; \dfrac23; 3\right)$.
:::

:::example Chứng minh ba điểm thẳng hàng
Cho ba điểm $P(2; 1; 3)$, $Q(5; 7; 0)$ và $R(9; 15; -4)$. Chứng minh rằng $P$, $Q$, $R$ thẳng hàng và tìm tỉ số $PQ:QR$. [4 marks]

**Lời giải.** Ta có
$$\overrightarrow{PQ}=\begin{pmatrix}3\\6\\-3\end{pmatrix},\qquad\overrightarrow{QR}=\begin{pmatrix}4\\8\\-4\end{pmatrix}=\frac43\begin{pmatrix}3\\6\\-3\end{pmatrix}=\frac43\overrightarrow{PQ}.$$

Suy ra $\overrightarrow{PQ}$ và $\overrightarrow{QR}$ cùng phương. Hai vectơ này có chung điểm $Q$, nên $P$, $Q$, $R$ nằm trên một đường thẳng.

Vì $QR=\dfrac43PQ$ nên $PQ:QR=3:4$.

Vậy ba điểm thẳng hàng và $PQ:QR=3:4$.
:::

:::note Chỗ các chương trình khác nhau
Edexcel và AQA yêu cầu vectơ trong mặt phẳng và trong không gian: độ dài và hướng, vectơ đơn vị, vectơ vị trí, khoảng cách và các bài toán hình học, như trong bài này. Paper 3 của Cambridge 9709 đi xa hơn, với phương trình vectơ của đường thẳng $\mathbf{r}=\mathbf{a}+t\mathbf{b}$ và tích vô hướng, những phần bài này không đề cập. Mặt khác, chương trình Cambridge ghi rõ chỉ cần kết quả về trung điểm, không cần định lí chia đoạn theo tỉ số tổng quát, nên dạng điểm chia đoạn thẳng theo tỉ số như $1:2$ thường gặp ở đề thi của Anh hơn.
:::

## Tìm khoảng chứa nghiệm và phép lặp

Nhiều phương trình, chẳng hạn $x^3+2x-5=0$, không có công thức giải thuận tiện, và đó không phải lỗi của phần đại số bạn học, mà đơn giản là cách hầu hết phương trình ngoài đời thực vẫn thế. Tin vui là ta vẫn tìm được nghiệm của chúng chính xác đến mức tuỳ ý. Nếu $f$ liên tục trên một khoảng và $f(a)$, $f(b)$ trái dấu thì đồ thị phải cắt trục hoành ở đâu đó giữa $a$ và $b$, nên có một nghiệm ở đó. Đây là phương pháp **đổi dấu**.

Phương pháp này có thể đánh lừa bạn theo hai cách. Nếu khoảng quá rộng, hai nghiệm có thể cùng nấp bên trong và dấu không đổi. Nếu $f$ không liên tục, chẳng hạn $f(x)=\dfrac{1}{x-2}$, dấu đổi tại $x=2$ nhưng ở đó không có nghiệm.

Để tính gần đúng một nghiệm, ta biến đổi $f(x)=0$ về dạng $x=g(x)$ rồi lặp: $x_{n+1}=g(x_n)$. Trên đồ thị, nghiệm là giao điểm của $y=x$ và $y=g(x)$. Nếu các giá trị lặp tiến dần về nghiệm từ một phía, hình vẽ là một **bậc thang**; nếu chúng nhảy qua nhảy lại hai bên nghiệm, hình vẽ là một **mạng nhện**. Phép lặp hội tụ khi đường cong $y=g(x)$ không quá dốc ở gần nghiệm, tức là khi $|g'(x)|<1$ ở đó.

:::example Sự đổi dấu
Chứng minh rằng phương trình $x^3+2x-5=0$ có một nghiệm nằm giữa $1{,}3$ và $1{,}4$. [2 marks]

**Lời giải.** Đặt $f(x)=x^3+2x-5$, là hàm số liên tục. Ta có
$$f(1{,}3)=2{,}197+2{,}6-5=-0{,}203<0,\qquad f(1{,}4)=2{,}744+2{,}8-5=0{,}544>0.$$

Vì $f$ liên tục và đổi dấu nên phương trình có một nghiệm nằm giữa $1{,}3$ và $1{,}4$.
:::

:::example Phép lặp và biểu đồ mạng nhện
Phương trình $x^3+2x-5=0$ có thể viết lại thành $x=\sqrt[3]{5-2x}$.
a) Dùng phép lặp $x_{n+1}=\sqrt[3]{5-2x_n}$ với $x_0=1{,}3$ để tìm $x_1$, $x_2$, $x_3$ và $x_4$, làm tròn đến $4$ chữ số thập phân. [3 marks]
b) Mô tả cách các giá trị lặp tiến về nghiệm. [1 mark]
c) Giải thích vì sao cách viết lại $x=\dfrac{5-x^3}{2}$ không dùng được để tìm nghiệm này. [2 marks]

**Lời giải.** a) Mỗi lần đều dùng phím Ans của máy tính, ta được
$$x_1=1{,}3389,\quad x_2=1{,}3243,\quad x_3=1{,}3298,\quad x_4=1{,}3277.$$

b) Các giá trị lặp lần lượt nằm trên rồi dưới nghiệm, nên chúng tạo thành một mạng nhện khép dần vào nghiệm, khoảng $1{,}328$.

c) Với $g(x)=\dfrac{5-x^3}{2}$, ta có $g'(x)=-\dfrac{3x^2}{2}\approx-2{,}6$ ở gần nghiệm, nên $|g'(x)|>1$. Bắt đầu từ $1{,}3$ ta được $1{,}4015$, $1{,}1236$, $1{,}7908$, mỗi lần lại xa nghiệm hơn.

Vậy phép lặp thứ nhất hội tụ theo kiểu mạng nhện, còn phép lặp thứ hai phân kì.
:::

:::graph Biểu đồ mạng nhện của phép lặp $x_{n+1}=\sqrt[3]{5-2x_n}$
alt: Đường thẳng y = x và đường cong y bằng căn bậc ba của 5 trừ 2x, với các đoạn nằm ngang và thẳng đứng xoáy dần vào giao điểm của chúng gần x = 1,328
x: 1.28..1.36
y: 1.28..1.36
plot: x
plot: (5 - 2x)^(1/3)
segment: (1.3, 1.3) (1.3, 1.3389)
segment: (1.3, 1.3389) (1.3389, 1.3389)
segment: (1.3389, 1.3389) (1.3389, 1.3243)
segment: (1.3389, 1.3243) (1.3243, 1.3243)
segment: (1.3243, 1.3243) (1.3243, 1.3298)
segment: (1.3243, 1.3298) (1.3298, 1.3298)
point: (1.3, 1.3) "x0" below-right
:::

## Phương pháp Newton–Raphson

Phương pháp Newton–Raphson dựa trên một ý tưởng giản dị mà khá tinh tế: ở gần một điểm, đường cong trông gần như trùng với tiếp tuyến của nó, nên ta để tiếp tuyến "đứng thay" cho đường cong. Từ giá trị gần đúng $x_n$, ta đi theo tiếp tuyến tại $(x_n; f(x_n))$ xuống tới trục hoành; giao điểm đó là giá trị gần đúng tiếp theo.

:::theorem Công thức Newton–Raphson
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.$$
:::

Vì sao lại là công thức này? Tiếp tuyến tại $x_n$ có hệ số góc $f'(x_n)$ và đi qua $(x_n; f(x_n))$. Cho $y=0$ trong $y-f(x_n)=f'(x_n)(x-x_n)$, ta được đúng $x=x_n-\dfrac{f(x_n)}{f'(x_n)}$. Khi phương pháp hoạt động tốt, nó rất nhanh: số chữ số đúng gần như tăng gấp đôi sau mỗi bước.

Phương pháp thất bại khi tiếp tuyến nằm ngang hoặc gần như nằm ngang. Nếu $f'(x_n)=0$, công thức phải chia cho $0$. Nếu $f'(x_n)$ rất nhỏ, tiếp tuyến cắt trục hoành ở rất xa và phương pháp có thể nhảy sang một nghiệm khác, hoặc chẳng tới đâu có ích.

:::example Phương pháp Newton–Raphson
Dùng phương pháp Newton–Raphson với $x_0=1{,}5$ để tìm nghiệm của $x^3+2x-5=0$, chính xác đến $4$ chữ số thập phân. [5 marks]

**Lời giải.** Đặt $f(x)=x^3+2x-5$, khi đó $f'(x)=3x^2+2$. Công thức lặp là
$$x_{n+1}=x_n-\frac{x_n^3+2x_n-5}{3x_n^2+2}.$$

Từ $x_0=1{,}5$: $x_1=1{,}5-\dfrac{1{,}375}{8{,}75}=1{,}342857\dots$, rồi $x_2=1{,}328384\dots$ và $x_3=1{,}328269\dots$

Để kiểm tra độ chính xác, ta dùng sự đổi dấu: $f(1{,}32825)\approx-0{,}00014<0$ và $f(1{,}32835)\approx0{,}00059>0$. Vậy nghiệm nằm giữa $1{,}32825$ và $1{,}32835$.

Vậy nghiệm bằng $1{,}3283$ (chính xác đến $4$ chữ số thập phân).

**Nhìn lại.** Newton–Raphson đạt $4$ chữ số thập phân chỉ sau ba bước, trong khi phép lặp mạng nhện ở ví dụ trước vẫn còn thay đổi ở chữ số thập phân thứ ba sau bốn bước.
:::

:::example Khi Newton–Raphson thất bại
Phương trình $x^3-3x+1=0$ có một nghiệm nằm giữa $1{,}5$ và $1{,}6$.
a) Giải thích vì sao không thể dùng $x_0=1$ làm giá trị ban đầu cho phương pháp Newton–Raphson. [2 marks]
b) Tìm $x_1$ khi $x_0=1{,}01$ và nhận xét về kết quả. [2 marks]

**Lời giải.** a) Đặt $f(x)=x^3-3x+1$, khi đó $f'(x)=3x^2-3$. Tại $x_0=1$, $f'(1)=0$: tiếp tuyến nằm ngang, không bao giờ cắt trục hoành, và công thức sẽ phải chia cho $0$.

b) Tại $x_0=1{,}01$: $f(1{,}01)=-0{,}999699$ và $f'(1{,}01)=0{,}0603$. Khi đó
$$x_1=1{,}01-\frac{-0{,}999699}{0{,}0603}\approx17{,}6.$$

Hệ số góc rất nhỏ ở gần $x=1$, nên tiếp tuyến cắt trục hoành ở rất xa và $x_1\approx17{,}6$ chẳng gần nghiệm chút nào.

Vậy chọn giá trị ban đầu gần một điểm dừng sẽ khiến phương pháp thất bại.
:::

:::note Chỗ các chương trình khác nhau
Edexcel và AQA có phương pháp đổi dấu, phép lặp với biểu đồ mạng nhện và bậc thang, và phương pháp Newton–Raphson, kèm hiểu biết về việc mỗi phương pháp có thể thất bại thế nào. Paper 3 của Cambridge 9709 có phương pháp đổi dấu và phép lặp $x_{n+1}=F(x_n)$, và yêu cầu hiểu rằng một phép lặp có thể không hội tụ; Newton–Raphson không có trong chương trình Cambridge.
:::

:::warning Những cái bẫy thường gặp
- **Trừ ngược thứ tự.** $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$: điểm cuối trừ điểm đầu.
- **Quên chia cho độ dài** khi đề hỏi vectơ đơn vị.
- **Chỉ viết "$f$ đổi dấu" rồi dừng.** Hãy nói rằng $f$ liên tục và có sự đổi dấu, rồi mới kết luận.
- **Làm tròn các giá trị lặp quá sớm.** Giữ nguyên độ chính xác trên máy, chỉ làm tròn những gì bạn viết ra.
- **Khẳng định độ chính xác chỉ vì hai giá trị lặp bằng nhau.** Muốn chứng tỏ nghiệm đúng đến $4$ chữ số thập phân, hãy xét dấu của $f$ tại hai đầu của khoảng làm tròn.
- **Bắt đầu Newton–Raphson gần một điểm dừng**, nơi $f'(x)$ bằng $0$ hoặc rất nhỏ.
Mỗi sơ suất này đều làm mất điểm của những bạn thật ra đã hiểu phương pháp rất rõ, và điều đó thật đáng tiếc. Viết trọn câu kết luận của một bài tính gần đúng, bình tĩnh và có kèm lí do, là cách tự bảo vệ dễ nhất mà bạn có. Và hãy nghĩ lại về chiếc drone ở đầu bài: vài cột số đã chỉ cho nó đường bay, còn vài vòng lặp kiên nhẫn đã cho các kĩ sư biết khi nào pin sắp cạn.
:::

:::tip Lặp nhanh trên máy tính
Gõ giá trị ban đầu rồi bấm "=". Sau đó gõ công thức bằng phím "Ans", chẳng hạn $\sqrt[3]{5-2\,\text{Ans}}$, rồi bấm "=" liên tiếp. Mỗi lần bấm cho một giá trị lặp mới, không phải gõ lại và không bị sai số làm tròn.
:::

:::terms
- vectơ, độ dài | vector, magnitude
- vectơ đơn vị | unit vector
- vectơ vị trí (vectơ toạ độ) | position vector
- thẳng hàng | collinear
- đổi dấu | change of sign
- phép lặp, giá trị lặp | iteration, iterate
- hội tụ, phân kì | converge, diverge
- biểu đồ mạng nhện, biểu đồ bậc thang | cobweb diagram, staircase diagram
- phương pháp Newton–Raphson | Newton–Raphson method
- giá trị ban đầu | starting value
:::

Vectơ cho bạn một cách gọn gàng để mô tả vị trí và hướng. Với phương pháp số, bạn ghi rõ từng lần lặp để thấy kết quả hội tụ ra sao.

## Bài tập tương tự

:::exercise Vectơ đơn vị và vectơ có độ dài cho trước
Cho vectơ $\mathbf{a}=2\mathbf{i}-\mathbf{j}+2\mathbf{k}$.
a) Tìm vectơ đơn vị cùng hướng với $\mathbf{a}$. [2 marks]
b) Tìm vectơ có độ dài $12$ và cùng hướng với $\mathbf{a}$. [1 mark]

::hint
**Kiến thức:** $|\mathbf{a}|=\sqrt{x^2+y^2+z^2}$ và $\hat{\mathbf{a}}=\dfrac{\mathbf{a}}{|\mathbf{a}|}$.

**Gợi ý các bước:**
1. Tính $|\mathbf{a}|$.
2. Chia cho độ dài đó, rồi nhân vectơ đơn vị với $12$.

::solution
a) Ta có $|\mathbf{a}|=\sqrt{4+1+4}=3$. Do đó vectơ đơn vị là
$$\hat{\mathbf{a}}=\frac13(2\mathbf{i}-\mathbf{j}+2\mathbf{k})=\frac23\mathbf{i}-\frac13\mathbf{j}+\frac23\mathbf{k}.$$

b) Nhân vectơ đơn vị với $12$: $12\hat{\mathbf{a}}=8\mathbf{i}-4\mathbf{j}+8\mathbf{k}$.

Vậy vectơ đơn vị là $\dfrac23\mathbf{i}-\dfrac13\mathbf{j}+\dfrac23\mathbf{k}$ và vectơ cần tìm là $8\mathbf{i}-4\mathbf{j}+8\mathbf{k}$.

**Đáp số.** a) $\dfrac13(2\mathbf{i}-\mathbf{j}+2\mathbf{k})$; b) $8\mathbf{i}-4\mathbf{j}+8\mathbf{k}$.
:::

:::exercise Khoảng cách và trung điểm
Cho hai điểm $A(2; -1; 5)$ và $B(8; 2; -1)$. Tính khoảng cách $AB$ và tìm toạ độ trung điểm của $AB$. [4 marks]

::hint
**Kiến thức:** $AB=|\mathbf{b}-\mathbf{a}|$; trung điểm có vectơ vị trí $\dfrac12(\mathbf{a}+\mathbf{b})$.

**Gợi ý các bước:**
1. Tìm $\overrightarrow{AB}$.
2. Tính độ dài của nó, rồi lấy trung bình cộng các toạ độ.

::solution
Ta có $\overrightarrow{AB}=6\mathbf{i}+3\mathbf{j}-6\mathbf{k}$, nên
$$AB=\sqrt{36+9+36}=\sqrt{81}=9.$$

Trung điểm $M$ có vectơ vị trí $\dfrac12(\mathbf{a}+\mathbf{b})=\dfrac12(10\mathbf{i}+\mathbf{j}+4\mathbf{k})$, nên $M=\left(5; \dfrac12; 2\right)$.

Vậy $AB=9$ và trung điểm là $\left(5; \dfrac12; 2\right)$.

**Đáp số.** $AB=9$; $\left(5; \dfrac12; 2\right)$.
:::

:::exercise Đỉnh thứ tư của hình bình hành
Ba điểm $A(1; 0; 2)$, $B(3; 4; -1)$ và $C(6; 5; 0)$ là ba đỉnh của hình bình hành $ABCD$. Tìm toạ độ của $D$. [3 marks]

::hint
**Kiến thức:** trong hình bình hành $ABCD$, $\overrightarrow{AD}=\overrightarrow{BC}$.

**Gợi ý các bước:**
1. Tìm $\overrightarrow{BC}$.
2. Cộng nó vào vectơ vị trí của $A$.

::solution
Trong hình bình hành $ABCD$, ta có $\overrightarrow{AD}=\overrightarrow{BC}$. Ta có
$$\overrightarrow{BC}=(6-3)\mathbf{i}+(5-4)\mathbf{j}+(0+1)\mathbf{k}=3\mathbf{i}+\mathbf{j}+\mathbf{k}.$$

Do đó $\overrightarrow{OD}=\mathbf{a}+\overrightarrow{BC}=(1+3)\mathbf{i}+(0+1)\mathbf{j}+(2+1)\mathbf{k}=4\mathbf{i}+\mathbf{j}+3\mathbf{k}$.

Vậy $D$ là điểm $(4; 1; 3)$.

**Đáp số.** $D(4; 1; 3)$.
:::

:::exercise Đổi dấu và biểu đồ bậc thang
Cho $f(x)=e^x-3x$.
a) Chứng minh rằng phương trình $f(x)=0$ có một nghiệm nằm giữa $1{,}5$ và $1{,}6$. [2 marks]
b) Dùng phép lặp $x_{n+1}=\ln(3x_n)$ với $x_0=1{,}5$ để tìm $x_1$, $x_2$ và $x_3$, làm tròn đến $4$ chữ số thập phân. [2 marks]
c) Chứng minh rằng nghiệm bằng $1{,}512$ (chính xác đến $3$ chữ số thập phân). [2 marks]

::hint
**Kiến thức:** sự đổi dấu của một hàm số liên tục; ở câu c), xét $1{,}5115$ và $1{,}5125$.

**Gợi ý các bước:**
1. Tính $f(1{,}5)$ và $f(1{,}6)$.
2. Lặp bằng phím "Ans".
3. Xét dấu của $f$ tại hai đầu của khoảng làm tròn.

::solution
a) Hàm số $f$ liên tục. Ta có $f(1{,}5)=e^{1{,}5}-4{,}5\approx-0{,}0183<0$ và $f(1{,}6)=e^{1{,}6}-4{,}8\approx0{,}1530>0$. Vì $f$ đổi dấu nên có một nghiệm nằm giữa $1{,}5$ và $1{,}6$.

b) Thực hiện phép lặp: $x_1=\ln4{,}5\approx1{,}5041$, $x_2\approx1{,}5068$, $x_3\approx1{,}5086$. Các giá trị tăng dần đều về phía nghiệm, đó là một biểu đồ bậc thang.

c) Ta có $f(1{,}5115)\approx-0{,}00097<0$ và $f(1{,}5125)\approx0{,}00056>0$. Vì $f$ đổi dấu nên nghiệm nằm giữa $1{,}5115$ và $1{,}5125$.

Vậy nghiệm bằng $1{,}512$ (chính xác đến $3$ chữ số thập phân).

**Đáp số.** b) $1{,}5041$; $1{,}5068$; $1{,}5086$; c) $1{,}512$.
:::

:::exercise Hai bước Newton–Raphson
Dùng phương pháp Newton–Raphson với $x_0=2$ để tìm $x_1$ và $x_2$ cho phương trình $x^3-2x-2=0$. Làm tròn $x_2$ đến $4$ chữ số thập phân. [4 marks]

::hint
**Kiến thức:** $f'(x)=3x^2-2$ và $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$.

**Gợi ý các bước:**
1. $f(2)=2$ và $f'(2)=10$.
2. Lặp lại với $x_1$.

::solution
Đặt $f(x)=x^3-2x-2$, khi đó $f'(x)=3x^2-2$.

Với $x_0=2$: $f(2)=8-4-2=2$ và $f'(2)=10$, nên $x_1=2-\dfrac{2}{10}=1{,}8$.

Với $x_1=1{,}8$: $f(1{,}8)=5{,}832-3{,}6-2=0{,}232$ và $f'(1{,}8)=9{,}72-2=7{,}72$, nên
$$x_2=1{,}8-\frac{0{,}232}{7{,}72}\approx1{,}7699.$$

Vậy $x_1=1{,}8$ và $x_2\approx1{,}7699$.

**Đáp số.** $x_1=1{,}8$; $x_2\approx1{,}7699$.
:::

## Bài tập vận dụng

:::exercise Chiếc drone giao hàng
Một drone cất cánh từ điểm $A(40; 30; 0)$ và bay theo đường thẳng tới một ban công tại $B(160; 120; 80)$. Khoảng cách tính bằng mét, trục $Oz$ hướng thẳng đứng lên trên.
a) Tính khoảng cách $AB$. [2 marks]
b) Drone bay với tốc độ không đổi $10$ m/s. Tính thời gian bay và vectơ vận tốc của nó. [3 marks]
c) Tính góc giữa đường bay $AB$ và mặt phẳng nằm ngang. [2 marks]

::hint
**Kiến thức:** vận tốc $=$ tốc độ $\times$ vectơ đơn vị chỉ hướng; độ cao tăng thêm là thành phần theo $z$.

**Gợi ý các bước:**
1. $\overrightarrow{AB}=120\mathbf{i}+90\mathbf{j}+80\mathbf{k}$.
2. Chia cho $|\overrightarrow{AB}|$ rồi nhân với $10$.
3. $\sin\theta=\dfrac{\text{độ cao tăng thêm}}{AB}$.

::solution
a) Ta có $\overrightarrow{AB}=120\mathbf{i}+90\mathbf{j}+80\mathbf{k}$, nên
$$AB=\sqrt{14400+8100+6400}=\sqrt{28900}=170.$$

b) Thời gian bay là $\dfrac{170}{10}=17$ giây. Vận tốc bằng $10$ lần vectơ đơn vị cùng hướng với $\overrightarrow{AB}$:
$$\mathbf{v}=\frac{10}{170}(120\mathbf{i}+90\mathbf{j}+80\mathbf{k})=\frac{1}{17}(120\mathbf{i}+90\mathbf{j}+80\mathbf{k})\approx7{,}06\mathbf{i}+5{,}29\mathbf{j}+4{,}71\mathbf{k}.$$

c) Drone lên cao thêm $80$ m trên quãng bay dài $170$ m, nên góc $\theta$ với phương ngang thoả mãn $\sin\theta=\dfrac{80}{170}$, suy ra $\theta\approx28{,}1^\circ$.

Vậy quãng bay dài $170$ m, mất $17$ s, và drone bay lên theo góc khoảng $28{,}1^\circ$ so với phương ngang.

**Đáp số.** a) $170$ m; b) $17$ s, $\dfrac{1}{17}(120\mathbf{i}+90\mathbf{j}+80\mathbf{k})$ m/s; c) $28{,}1^\circ$.
:::

:::exercise Khi nào hai mô hình lại khớp nhau?
Một công ti mô hình hoá doanh số hằng tháng theo hai cách. Sau $t$ tháng, mô hình $A$ dự báo $50e^{0{,}1t}$ sản phẩm, còn mô hình $B$ dự báo $20t+50$ sản phẩm. Cả hai đều cho $50$ khi $t=0$.
a) Chứng minh rằng hai mô hình lại cho cùng một giá trị tại một $t$ nằm giữa $20$ và $25$. [2 marks]
b) Dùng phép lặp $t_{n+1}=10\ln(0{,}4t_n+1)$ với $t_0=20$ để tìm $t_1$, $t_2$ và $t_3$, làm tròn đến $3$ chữ số thập phân. [3 marks]
c) Tìm giá trị đó của $t$, làm tròn đến $1$ chữ số thập phân, có giải thích. [2 marks]

::hint
**Kiến thức:** hai mô hình khớp nhau khi $e^{0{,}1t}=0{,}4t+1$, tức là khi $f(t)=e^{0{,}1t}-0{,}4t-1=0$.

**Gợi ý các bước:**
1. Tính $f(20)$ và $f(25)$.
2. Lặp bằng phím "Ans".
3. Xét dấu của $f$ tại $23{,}35$ và $23{,}45$.

::solution
a) Hai mô hình khớp nhau khi $50e^{0{,}1t}=20t+50$, tức là $e^{0{,}1t}=0{,}4t+1$. Đặt $f(t)=e^{0{,}1t}-0{,}4t-1$, là hàm số liên tục. Ta có $f(20)=e^2-9\approx-1{,}61<0$ và $f(25)=e^{2{,}5}-11\approx1{,}18>0$, nên có một nghiệm nằm giữa $20$ và $25$.

b) Lặp từ $t_0=20$: $t_1=10\ln9\approx21{,}972$, $t_2\approx22{,}812$, $t_3\approx23{,}150$.

c) Ta có $f(23{,}35)\approx-0{,}0105<0$ và $f(23{,}45)\approx0{,}0533>0$. Vì $f$ đổi dấu nên nghiệm nằm giữa $23{,}35$ và $23{,}45$.

Vậy hai mô hình lại khớp nhau khi $t\approx23{,}4$, tức là sau khoảng $23$ tháng.

**Đáp số.** b) $21{,}972$; $22{,}812$; $23{,}150$; c) $t\approx23{,}4$.
:::

:::exercise Chọn giá trị ban đầu
Cho $f(x)=2x^3-3x^2-1$.
a) Chứng minh rằng phương trình $f(x)=0$ có một nghiệm nằm giữa $1{,}6$ và $1{,}7$. [2 marks]
b) Giải thích vì sao không thể dùng $x_0=1$ làm giá trị ban đầu cho phương pháp Newton–Raphson. [2 marks]
c) Dùng phương pháp Newton–Raphson với $x_0=1{,}7$ để tìm nghiệm chính xác đến $4$ chữ số thập phân. [4 marks]

::hint
**Kiến thức:** $f'(x)=6x^2-6x$.

**Gợi ý các bước:**
1. Tính $f(1{,}6)$ và $f(1{,}7)$.
2. Tính $f'(1)$.
3. Lặp cho tới khi hai giá trị liên tiếp trùng nhau đến $4$ chữ số thập phân, rồi kiểm tra bằng sự đổi dấu.

::solution
a) Đa thức $f$ liên tục, với $f(1{,}6)=8{,}192-7{,}68-1=-0{,}488<0$ và $f(1{,}7)=9{,}826-8{,}67-1=0{,}156>0$. Vì $f$ đổi dấu nên có một nghiệm nằm giữa $1{,}6$ và $1{,}7$.

b) Ta có $f'(x)=6x^2-6x$, nên $f'(1)=0$. Tiếp tuyến tại $x=1$ nằm ngang nên không cắt trục hoành, và công thức sẽ phải chia cho $0$.

c) Công thức lặp là $x_{n+1}=x_n-\dfrac{2x_n^3-3x_n^2-1}{6x_n^2-6x_n}$. Từ $x_0=1{,}7$: $x_1\approx1{,}678151$, $x_2\approx1{,}677651$, $x_3\approx1{,}677651$.

Kiểm tra: $f(1{,}67755)<0$ và $f(1{,}67775)>0$, vì nghiệm $1{,}677651\dots$ nằm giữa hai số này. Vậy nghiệm bằng $1{,}6777$ (chính xác đến $4$ chữ số thập phân).

**Đáp số.** c) $1{,}6777$.
:::

:::exercise Thử thách: giao điểm của hai đường trong hình bình hành
Cho hình bình hành $OABC$ với $\overrightarrow{OA}=\mathbf{a}$ và $\overrightarrow{OC}=\mathbf{c}$. Điểm $M$ là trung điểm của $AB$, và đường thẳng $OM$ cắt đường chéo $AC$ tại $P$. Tìm các tỉ số $OP:PM$ và $AP:PC$. [6 marks]

::hint
**Kiến thức:** biểu diễn $\overrightarrow{OP}$ theo hai cách, dùng $\lambda$ trên $OM$ và $\mu$ trên $AC$; $\mathbf{a}$ và $\mathbf{c}$ không cùng phương nên ta có thể đồng nhất hệ số.

**Gợi ý các bước:**
1. $\overrightarrow{OM}=\mathbf{a}+\dfrac12\mathbf{c}$ (vì $\overrightarrow{AB}=\overrightarrow{OC}$).
2. $\overrightarrow{OP}=\lambda\left(\mathbf{a}+\dfrac12\mathbf{c}\right)$ và $\overrightarrow{OP}=\mathbf{a}+\mu(\mathbf{c}-\mathbf{a})$.
3. Đồng nhất hệ số của $\mathbf{a}$ và của $\mathbf{c}$.

::solution
Vì $OABC$ là hình bình hành nên $\overrightarrow{AB}=\overrightarrow{OC}=\mathbf{c}$. Khi đó $\overrightarrow{OM}=\mathbf{a}+\dfrac12\mathbf{c}$ và $\overrightarrow{AC}=\mathbf{c}-\mathbf{a}$.

Điểm $P$ nằm trên $OM$, nên $\overrightarrow{OP}=\lambda\left(\mathbf{a}+\dfrac12\mathbf{c}\right)$ với một số $\lambda$ nào đó. Điểm $P$ cũng nằm trên $AC$, nên $\overrightarrow{OP}=\mathbf{a}+\mu(\mathbf{c}-\mathbf{a})=(1-\mu)\mathbf{a}+\mu\mathbf{c}$ với một số $\mu$ nào đó.

Vì $\mathbf{a}$ và $\mathbf{c}$ không cùng phương nên ta đồng nhất hệ số:
$$\lambda=1-\mu,\qquad\frac12\lambda=\mu.$$

Suy ra $\lambda=1-\dfrac12\lambda$, nên $\lambda=\dfrac23$ và $\mu=\dfrac13$.

Vì $\lambda=\dfrac23$ nên $OP=\dfrac23OM$, do đó $OP:PM=2:1$. Vì $\mu=\dfrac13$ nên $AP=\dfrac13AC$, do đó $AP:PC=1:2$.

Vậy $OP:PM=2:1$ và $AP:PC=1:2$.

**Đáp số.** $OP:PM=2:1$; $AP:PC=1:2$.
:::

:::quiz
::mc NB
Độ dài của vectơ $2\mathbf{i}-3\mathbf{j}+6\mathbf{k}$ là
A. $11$
B. $7$
C. $49$
D. $\sqrt{13}$
::key B
$\sqrt{4+9+36}=\sqrt{49}=7$. Phương án A là cộng các thành phần mà không bình phương; phương án C quên lấy căn bậc hai.

::mc TH
Cho $f(x)=x^3-x-3$. Phương trình $f(x)=0$ có một nghiệm nằm giữa hai số nguyên liên tiếp nào?
A. $0$ và $1$
B. $-1$ và $0$
C. $2$ và $3$
D. $1$ và $2$
::key D
$f(1)=-3<0$ và $f(2)=3>0$, và $f$ liên tục, nên có một nghiệm nằm giữa $1$ và $2$.

::mc TH
Áp dụng phương pháp Newton–Raphson cho $f(x)=x^2-5$ với $x_0=2$. Giá trị của $x_1$ là
A. $2{,}25$
B. $2{,}5$
C. $1{,}75$
D. $2{,}2$
::key A
$x_1=2-\dfrac{f(2)}{f'(2)}=2-\dfrac{-1}{4}=2{,}25$. Phương án C lấy sai dấu của $f(2)$.

::mc VD
Phép lặp $x_{n+1}=2+\dfrac{1}{x_n}$ bắt đầu từ $x_0=2$. Giá trị của $x_2$ là
A. $2{,}5$
B. $2{,}25$
C. $2{,}4$
D. $2{,}4142$
::key C
$x_1=2+\dfrac12=2{,}5$, rồi $x_2=2+\dfrac{1}{2{,}5}=2{,}4$. Phương án A là $x_1$; phương án D là giới hạn $1+\sqrt2$.

::tf TH TH VD TH
Cho hai điểm $A(1; 2; 3)$ và $B(3; 0; 4)$. Xét tính đúng sai của các mệnh đề sau:
a) $\overrightarrow{AB}=2\mathbf{i}-2\mathbf{j}+\mathbf{k}$.
b) $AB=3$.
c) Vectơ đơn vị cùng hướng với $\overrightarrow{AB}$ là $\dfrac19(2\mathbf{i}-2\mathbf{j}+\mathbf{k})$.
d) Trung điểm của $AB$ là $(2; 1; 3{,}5)$.
::key Đ Đ S Đ
a) Đúng: điểm cuối trừ điểm đầu. b) Đúng: $\sqrt{4+4+1}=3$. c) Sai: phải chia cho độ dài $3$, không phải cho $9$. d) Đúng.

::sa TH
Tính khoảng cách từ gốc toạ độ đến điểm $(2; 6; 9)$.
::key 11
$\sqrt{4+36+81}=\sqrt{121}=11$.

::sa VD
Áp dụng phương pháp Newton–Raphson cho phương trình $x^3-10=0$ với $x_0=2$. Tìm $x_1$ (làm tròn đến 2 chữ số thập phân).
::key 2,17
$x_1=2-\dfrac{8-10}{12}=2+\dfrac16\approx2{,}17$.
:::
