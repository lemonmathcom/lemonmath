---
title: "Toán thuần túy: tích phân"
description: "A-level Pure Mathematics: nguyên hàm, tích phân, diện tích hình phẳng, đổi biến, từng phần, phân thức đơn giản, quy tắc hình thang, phương trình vi phân."
minutes: 50
---

:::goals
- Tìm nguyên hàm và tính tích phân của các hàm số cơ bản.
- Tính diện tích hình phẳng dưới một đường cong và giữa hai đường cong, cẩn thận với phần nằm dưới trục hoành.
- Tính tích phân bằng phương pháp đổi biến, từng phần và tách phân thức đơn giản.
- Ước lượng tích phân bằng quy tắc hình thang và giải phương trình vi phân cấp một tách biến trong tình huống thực tế.
:::

Chiếc đồng hồ nước ở góc nhà cho biết nước chảy nhanh bao nhiêu lít mỗi phút, nhưng hoá đơn cuối tháng lại tính tổng lượng nước đã dùng. Đồng hồ tốc độ trên xe máy cho biết vận tốc, còn công-tơ-mét lặng lẽ ghi lại quãng đường. Trong cả hai câu chuyện ấy, ta biết một tốc độ và muốn tìm một tổng, và tích phân chính là bước nối cái này với cái kia. Vì thế, tích phân trong A-level Pure Mathematics không bao giờ chỉ là những dòng công thức khô khan: nó đo diện tích, quãng đường, lượng nước, và cả cách một cốc trà nguội đi.

Tích phân có mặt ở mọi bài thi có phần Pure Mathematics. Ở Anh, Edexcel 9MA0 có hai bài Pure (Paper 1 và Paper 2, mỗi bài 2 giờ, 100 điểm), còn AQA 7357 và OCR A H240 mỗi kì thi có ba bài 2 giờ, 100 điểm, bài nào cũng có câu Pure. Với Cambridge 9709, nguyên hàm cơ bản và diện tích nằm ở Paper 1, còn đổi biến, từng phần, phân thức đơn giản và phương trình vi phân nằm ở Paper 3. Paper 1 của Cambridge còn có thể tích khối tròn xoay quanh một trục, nhưng phần này bài học chưa đề cập đến.

Đối chiếu ngày 21/12/2026 với [chương trình Pearson Edexcel 9MA0](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [tổng quan AQA 7357](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance), [nội dung phương pháp số của AQA 7357](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/i-numerical-methods), [tổng quan OCR H240](https://ocr-live-prd95.cambridgeassessment.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/specification-at-a-glance) và [chương trình Cambridge 9709 năm 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).

## Nguyên hàm và tích phân

Nói một cách giản dị, tích phân là phép toán ngược của đạo hàm. Nếu $F'(x)=f(x)$ thì $\displaystyle\int f(x)\,dx=F(x)+c$, trong đó $c$ là hằng số: nhiều hàm số có cùng một đạo hàm, và chúng chỉ khác nhau một hằng số.

:::theorem Các nguyên hàm cơ bản
$\displaystyle\int x^n\,dx=\frac{x^{n+1}}{n+1}+c$ $(n\neq-1)$, $\displaystyle\int\frac1x\,dx=\ln|x|+c$, $\displaystyle\int e^{kx}\,dx=\frac1ke^{kx}+c$,

$\displaystyle\int\sin kx\,dx=-\frac1k\cos kx+c$, $\displaystyle\int\cos kx\,dx=\frac1k\sin kx+c$, $\displaystyle\int\sec^2kx\,dx=\frac1k\tan kx+c$.

Tích phân: $\displaystyle\int_a^b f(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$.
:::

Vì sao $\dfrac1x$ lại cần một công thức riêng? Bởi nếu dùng công thức luỹ thừa, ta sẽ phải chia cho $n+1=0$. Thật may, hàm lôgarit lấp vừa khít chỗ trống đó, vì $\dfrac{d}{dx}(\ln x)=\dfrac1x$.

:::example Một nguyên hàm và một tích phân
a) Tìm $\displaystyle\int\left(6x^2+\frac4x-e^{-x}\right)dx$. [3 marks]
b) Tính $\displaystyle\int_1^4\left(3\sqrt{x}-\frac{2}{x^2}\right)dx$. [4 marks]

**Lời giải.** a) Lấy nguyên hàm từng số hạng:
$$\int\left(6x^2+\frac4x-e^{-x}\right)dx=2x^3+4\ln|x|+e^{-x}+c.$$

Số hạng cuối: $\displaystyle\int e^{-x}\,dx=-e^{-x}$, nên $-\displaystyle\int e^{-x}\,dx=+e^{-x}$.

b) Viết biểu thức dưới dấu tích phân dưới dạng luỹ thừa: $3x^{\frac12}-2x^{-2}$. Ta có
$$\int_1^4\left(3x^{\frac12}-2x^{-2}\right)dx=\Big[2x^{\frac32}+2x^{-1}\Big]_1^4=\left(16+\frac12\right)-(2+2)=\frac{25}{2}.$$

Vậy kết quả là $2x^3+4\ln|x|+e^{-x}+c$ và $\dfrac{25}{2}$.
:::

## Diện tích dưới đường cong và giữa hai đường cong

Tích phân $\displaystyle\int_a^b f(x)\,dx$ cho diện tích phần giữa đường cong và trục hoành khi đường cong nằm phía trên trục. Còn ở phía dưới trục, tích phân lại mang dấu âm. Khi tìm diện tích giữa hai đường cong, ta lấy tích phân của (đường trên $-$ đường dưới) giữa hoành độ các giao điểm.

:::example Diện tích giữa đường cong và đường thẳng
Đường thẳng $y=x+2$ cắt đường cong $y=x^2-4x+6$ tại hai điểm $A$ và $B$. Tính diện tích hình phẳng giới hạn bởi đường thẳng và đường cong. [6 marks]

**Lời giải.** Hoành độ giao điểm thoả mãn $x^2-4x+6=x+2$, tức là $x^2-5x+4=0$, nên $(x-1)(x-4)=0$ và $x=1$ hoặc $x=4$.

Với $1<x<4$, đường thẳng nằm trên đường cong (tại $x=2$, đường thẳng cho $4$ còn đường cong cho $2$). Do đó diện tích là
$$\int_1^4\Big[(x+2)-\left(x^2-4x+6\right)\Big]dx=\int_1^4\left(-x^2+5x-4\right)dx.$$

Tính tích phân:
$$\Big[-\frac{x^3}{3}+\frac{5x^2}{2}-4x\Big]_1^4=\left(-\frac{64}{3}+40-16\right)-\left(-\frac13+\frac52-4\right)=\frac83+\frac{11}{6}=\frac92.$$

Vậy diện tích hình phẳng là $\dfrac92$ đơn vị diện tích.
:::

:::graph Hình phẳng giữa $y=x+2$ và $y=x^2-4x+6$
alt: Một đường thẳng và một parabol quay bề lõm lên trên cắt nhau tại x = 1 và x = 4, phần nằm giữa chúng được tô màu
x: -1..6
y: -1..10
shape: free
plot: x + 2
plot: x^2 - 4x + 6
fill: x + 2 ; x^2 - 4x + 6 ; 1..4
point: (1, 3) "A" left
point: (4, 6) "B" above-left
:::

Ví dụ tiếp theo cho thấy vì sao một hình phác nhỏ lại quý đến vậy: một tích phân có thể bằng $0$ dù hình phẳng rõ ràng có diện tích.

:::example Hình phẳng nằm dưới trục hoành
Tính tổng diện tích hình phẳng giới hạn bởi đường cong $y=x^2-4x+3$, trục hoành và hai đường thẳng $x=0$, $x=3$. [5 marks]

**Lời giải.** Ta có $y=(x-1)(x-3)$, nên đường cong cắt trục hoành tại $x=1$ và $x=3$. Đường cong nằm trên trục khi $0<x<1$ và nằm dưới trục khi $1<x<3$, nên ta tính tích phân trên từng phần.

Đặt $F(x)=\dfrac{x^3}{3}-2x^2+3x$. Ta có
$$\int_0^1\left(x^2-4x+3\right)dx=F(1)-F(0)=\frac43,\qquad\int_1^3\left(x^2-4x+3\right)dx=F(3)-F(1)=0-\frac43=-\frac43.$$

Tích phân thứ hai âm vì phần đó nằm dưới trục hoành; diện tích của nó là $\dfrac43$.

Vậy tổng diện tích là $\dfrac43+\dfrac43=\dfrac83$ đơn vị diện tích. (Một tích phân duy nhất từ $0$ đến $3$ bằng $0$, và đó không phải diện tích.)
:::

## Phương pháp đổi biến và phương pháp từng phần

Đổi biến thực chất là quy tắc hàm hợp chạy ngược. Ta đổi biến để biểu thức dưới dấu tích phân trở nên đơn giản hơn; với tích phân có cận, hãy đổi cận luôn để khỏi phải quay về biến $x$.

Tương tự, tích phân từng phần là quy tắc đạo hàm của tích chạy ngược:

:::theorem Tích phân từng phần
$$\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx.$$
Chọn $u$ là thừa số trở nên đơn giản hơn khi lấy đạo hàm (một luỹ thừa của $x$), trừ khi có $\ln x$: khi đó $\ln x$ thường là lựa chọn tốt hơn cho $u$.
:::

:::example Phương pháp đổi biến
Dùng phép đổi biến $u=2x-1$, tính giá trị chính xác của $\displaystyle\int_1^5 x\sqrt{2x-1}\,dx$. [6 marks]

**Lời giải.** Từ $u=2x-1$ ta có $x=\dfrac{u+1}{2}$ và $\dfrac{du}{dx}=2$, nên $dx=\dfrac12\,du$.

Đổi cận: khi $x=1$ thì $u=1$; khi $x=5$ thì $u=9$.

Thay vào:
$$\int_1^5 x\sqrt{2x-1}\,dx=\int_1^9\frac{u+1}{2}\cdot u^{\frac12}\cdot\frac12\,du=\frac14\int_1^9\left(u^{\frac32}+u^{\frac12}\right)du.$$

Tính tích phân:
$$\frac14\Big[\frac25u^{\frac52}+\frac23u^{\frac32}\Big]_1^9=\frac14\left[\left(\frac{486}{5}+18\right)-\left(\frac25+\frac23\right)\right]=\frac14\cdot\frac{1712}{15}=\frac{428}{15}.$$

Vậy tích phân bằng $\dfrac{428}{15}$.
:::

:::example Phương pháp từng phần
Tính giá trị chính xác của $\displaystyle\int_0^1 xe^{2x}\,dx$. [5 marks]

**Lời giải.** Đặt $u=x$ và $\dfrac{dv}{dx}=e^{2x}$. Khi đó $\dfrac{du}{dx}=1$ và $v=\dfrac12e^{2x}$.

Theo công thức tích phân từng phần:
$$\int_0^1 xe^{2x}\,dx=\Big[\frac12xe^{2x}\Big]_0^1-\int_0^1\frac12e^{2x}\,dx=\frac12e^2-\Big[\frac14e^{2x}\Big]_0^1.$$

Do đó
$$\int_0^1 xe^{2x}\,dx=\frac12e^2-\left(\frac14e^2-\frac14\right)=\frac{e^2+1}{4}.$$

Vậy tích phân bằng $\dfrac{e^2+1}{4}$.
:::

:::note Chỗ các chương trình khác nhau
Edexcel yêu cầu những trường hợp đơn giản của đổi biến và từng phần, và không có công thức truy hồi. Paper 3 của Cambridge yêu cầu dùng một phép đổi biến cho sẵn và nhận ra khi nào nên dùng từng phần. Ở cả hai, phép đổi biến thường được cho trong đề.
:::

## Phân thức đơn giản, quy tắc hình thang và phương trình vi phân

Một phân thức như $\dfrac{5x+1}{(x-1)(x+2)}$ khá khó lấy nguyên hàm trực tiếp. Nhưng khi được tách thành **các phân thức đơn giản**, nó trở thành tổng của những số hạng dạng $\dfrac{A}{x-1}$, và mỗi số hạng có nguyên hàm là một lôgarit.

:::example Tích phân nhờ tách phân thức
a) Tách $\dfrac{5x+1}{(x-1)(x+2)}$ thành tổng các phân thức đơn giản. [3 marks]
b) Từ đó chứng minh rằng $\displaystyle\int_2^4\frac{5x+1}{(x-1)(x+2)}\,dx=\ln\frac{243}{8}$. [4 marks]

**Lời giải.** a) Viết $\dfrac{5x+1}{(x-1)(x+2)}=\dfrac{A}{x-1}+\dfrac{B}{x+2}$, suy ra $5x+1=A(x+2)+B(x-1)$.

Thay $x=1$: $6=3A$, nên $A=2$. Thay $x=-2$: $-9=-3B$, nên $B=3$.

Do đó $\dfrac{5x+1}{(x-1)(x+2)}=\dfrac{2}{x-1}+\dfrac{3}{x+2}$.

b) Lấy tích phân từng phân thức:
$$\int_2^4\left(\frac{2}{x-1}+\frac{3}{x+2}\right)dx=\Big[2\ln(x-1)+3\ln(x+2)\Big]_2^4=(2\ln3+3\ln6)-(0+3\ln4).$$

Dùng các tính chất của lôgarit:
$$2\ln3+3\ln\frac64=\ln9+\ln\frac{27}{8}=\ln\frac{243}{8}.$$

Vậy tích phân bằng $\ln\dfrac{243}{8}$.
:::

Có những tích phân mà dù cố gắng đến đâu ta cũng không tìm được công thức: $e^{x^2}$ không có nguyên hàm biểu diễn qua các hàm sơ cấp. **Quy tắc hình thang** ước lượng diện tích bằng $n$ dải có cùng bề rộng $h$:
$$\int_a^b y\,dx\approx\frac h2\Big[y_0+2\left(y_1+y_2+\dots+y_{n-1}\right)+y_n\Big].$$
Nếu đường cong lồi (cong lên), mỗi hình thang nằm phía trên đường cong và quy tắc cho ước lượng thừa; ngược lại, nếu đường cong lõm, quy tắc cho ước lượng thiếu.

:::example Quy tắc hình thang
Dùng quy tắc hình thang với $4$ dải để ước lượng $\displaystyle\int_0^1 e^{x^2}\,dx$, làm tròn kết quả đến $3$ chữ số thập phân. Cho biết ước lượng này thừa hay thiếu, có giải thích. [5 marks]

**Lời giải.** Ta có $h=\dfrac{1-0}{4}=0{,}25$. Các tung độ, làm tròn đến $4$ chữ số thập phân:

| $x$ | $0$ | $0{,}25$ | $0{,}5$ | $0{,}75$ | $1$ |
|---|---|---|---|---|---|
| $y=e^{x^2}$ | $1$ | $1{,}0645$ | $1{,}2840$ | $1{,}7551$ | $2{,}7183$ |

Theo quy tắc hình thang:
$$\int_0^1 e^{x^2}\,dx\approx\frac{0{,}25}{2}\Big[1+2{,}7183+2(1{,}0645+1{,}2840+1{,}7551)\Big]=0{,}125\times11{,}9255\approx1{,}491.$$

Đạo hàm cấp hai của $e^{x^2}$ là $(4x^2+2)e^{x^2}>0$, nên đường cong lồi. Cạnh trên của các hình thang nằm phía trên đường cong.

Vậy ước lượng là $1,491$ và đây là ước lượng thừa.
:::

**Phương trình vi phân** kể câu chuyện về mối liên hệ giữa một đại lượng và tốc độ biến thiên của chính nó. Khi tách được biến, $\dfrac{dy}{dx}=f(x)g(y)$, ta viết lại thành $\displaystyle\int\frac{1}{g(y)}\,dy=\int f(x)\,dx$, lấy nguyên hàm hai vế với một hằng số, rồi dùng điều kiện cho trước để tìm hằng số đó.

:::example Cốc trà nguội dần
Một cốc trà được pha ở $90^\circ$C trong căn phòng $20^\circ$C. Nhiệt độ $\theta$ ($^\circ$C) của trà sau $t$ phút thoả mãn $\dfrac{d\theta}{dt}=-k(\theta-20)$, trong đó $k$ là hằng số dương. Sau $5$ phút, nhiệt độ là $70^\circ$C.
a) Chứng minh rằng $\theta=20+70e^{-kt}$ và tìm $k$. [6 marks]
b) Sau bao lâu thì trà nguội đến $40^\circ$C? [2 marks]

**Lời giải.** a) Tách biến:
$$\int\frac{1}{\theta-20}\,d\theta=\int-k\,dt\quad\Rightarrow\quad\ln(\theta-20)=-kt+c.$$

Khi $t=0$ thì $\theta=90$, nên $c=\ln70$. Suy ra $\ln\dfrac{\theta-20}{70}=-kt$, tức là $\theta=20+70e^{-kt}$.

Khi $t=5$ thì $\theta=70$: $50=70e^{-5k}$, nên $e^{-5k}=\dfrac57$ và
$$k=\frac15\ln\frac75\approx0{,}0673.$$

b) Khi $\theta=40$: $20=70e^{-kt}$, nên $e^{-kt}=\dfrac27$ và $t=\dfrac{1}{k}\ln\dfrac72=\dfrac{5\ln3{,}5}{\ln1{,}4}\approx18{,}6$.

Vậy $k\approx0,0673$, và trà nguội đến $40^\circ$C sau khoảng $18,6$ phút.

**Nhìn lại.** Mô hình cho thấy trà không bao giờ hạ hẳn xuống $20^\circ$C, vì $70e^{-kt}>0$ với mọi $t$. Điều đó khớp với những gì ta vẫn thấy hằng ngày: trà càng gần nhiệt độ phòng thì nguội càng chậm.
:::

:::note Chỗ các chương trình khác nhau
Edexcel và AQA có quy tắc hình thang trong A-level Mathematics. Với Cambridge 9709, quy tắc hình thang nằm ở Paper 2, bài chỉ dành cho thí sinh thi AS, và không có trong Paper 3. Cả chương trình Anh lẫn Cambridge đều có phương trình vi phân cấp một tách biến trong tình huống thực tế.
:::

:::warning Những cái bẫy thường gặp
- **Quên $+c$** khi tìm nguyên hàm, hoặc thêm nó vào tích phân có cận.
- **Diện tích âm.** Tích phân trên phần nằm dưới trục hoành mang dấu âm. Hãy tìm chỗ đường cong cắt trục rồi chia tích phân.
- **Không đổi cận** khi đổi biến, hoặc quên thay $dx$.
- **Chọn sai $u$ khi tính từng phần.** Với $x\ln x$, hãy chọn $u=\ln x$, vì $\ln x$ khó lấy nguyên hàm nhưng dễ lấy đạo hàm.
- **Đếm sai số dải hoặc số tung độ.** $4$ dải cần $5$ tung độ, và chỉ các tung độ ở giữa được nhân đôi.
- **Thiếu hằng số** trong phương trình vi phân. Thêm hằng số ngay khi lấy nguyên hàm, rồi tìm nó từ điều kiện.
Mỗi lỗi ở đây chỉ là một sơ suất nhỏ làm mất điểm, chứ không phải một lỗ hổng kiến thức, nên bạn cứ yên tâm. Một hình phác nhanh và một dòng cuối viết chậm rãi sẽ bắt được phần lớn chúng.
:::

:::tip Kiểm tra bằng máy tính
Máy tính khoa học tính được tích phân bằng phương pháp số. Sau khi tìm ra một đáp số chính xác như $\dfrac{e^2+1}{4}$, hãy so giá trị thập phân của nó ($2,097$) với kết quả của máy. Giám khảo cần một lời giải chính xác, nên hãy coi máy tính là người bạn giúp kiểm tra, chứ không phải phương pháp.
:::

:::terms
- nguyên hàm, hằng số | indefinite integral, constant of integration
- tích phân | definite integral
- diện tích hình phẳng giới hạn bởi hai đường cong | area between two curves
- phương pháp đổi biến | integration by substitution
- phương pháp tích phân từng phần | integration by parts
- phân thức đơn giản (tách phân thức) | partial fractions
- quy tắc hình thang, tung độ, dải | trapezium rule, ordinate, strip
- ước lượng thừa, ước lượng thiếu | overestimate, underestimate
- phương trình vi phân | differential equation
- tách biến | separating the variables
:::

Tích phân đòi hỏi bạn nhận ra dạng trước khi bắt tay tính toán. Bạn đừng quên hằng số C và cận tích phân, vì đó là những chỗ dễ sót nhất.

## Bài tập tương tự

:::exercise Tích phân của các luỹ thừa
Tính $\displaystyle\int_1^9\frac{x-3}{\sqrt{x}}\,dx$. [4 marks]

::hint
**Kiến thức:** $\dfrac{x-3}{\sqrt{x}}=x^{\frac12}-3x^{-\frac12}$.

**Gợi ý các bước:**
1. Tách phân thức thành hai luỹ thừa của $x$.
2. Lấy nguyên hàm rồi thay cận.

::solution
Ta có $\dfrac{x-3}{\sqrt{x}}=x^{\frac12}-3x^{-\frac12}$. Khi đó
$$\int_1^9\left(x^{\frac12}-3x^{-\frac12}\right)dx=\Big[\frac23x^{\frac32}-6x^{\frac12}\Big]_1^9.$$

Thay cận:
$$\left(\frac23\cdot27-6\cdot3\right)-\left(\frac23-6\right)=0-\left(-\frac{16}{3}\right)=\frac{16}{3}.$$

Vậy tích phân bằng $\dfrac{16}{3}$.

**Đáp số.** $\dfrac{16}{3}$.
:::

:::exercise Diện tích giữa đường cong và đường thẳng
Tính diện tích hình phẳng giới hạn bởi đường cong $y=6x-x^2$ và đường thẳng $y=2x$. [5 marks]

::hint
**Kiến thức:** giữa hai giao điểm, đường cong nằm trên đường thẳng.

**Gợi ý các bước:**
1. Giải $6x-x^2=2x$.
2. Tính tích phân của $\left(6x-x^2\right)-2x$ giữa hai nghiệm.

::solution
Hoành độ giao điểm thoả mãn $6x-x^2=2x$, tức là $x^2-4x=0$, nên $x=0$ hoặc $x=4$.

Với $0<x<4$, đường cong nằm trên đường thẳng (tại $x=1$: $5>2$). Do đó diện tích là
$$\int_0^4\left(4x-x^2\right)dx=\Big[2x^2-\frac{x^3}{3}\Big]_0^4=32-\frac{64}{3}=\frac{32}{3}.$$

Vậy diện tích hình phẳng là $\dfrac{32}{3}$ đơn vị diện tích.

**Đáp số.** $\dfrac{32}{3}$.
:::

:::exercise Phép đổi biến cho sẵn
Dùng phép đổi biến $u=1+\sin x$, tính $\displaystyle\int_0^{\frac{\pi}{2}}\cos x\,(1+\sin x)^3\,dx$. [5 marks]

::hint
**Kiến thức:** $\dfrac{du}{dx}=\cos x$, nên $\cos x\,dx=du$.

**Gợi ý các bước:**
1. Đổi cận: $x=0$ cho $u=1$, $x=\dfrac{\pi}{2}$ cho $u=2$.
2. Lấy nguyên hàm của $u^3$.

::solution
Đặt $u=1+\sin x$. Ta có $\dfrac{du}{dx}=\cos x$, nên $\cos x\,dx=du$.

Khi $x=0$ thì $u=1$; khi $x=\dfrac{\pi}{2}$ thì $u=2$. Do đó
$$\int_0^{\frac{\pi}{2}}\cos x\,(1+\sin x)^3\,dx=\int_1^2u^3\,du=\Big[\frac{u^4}{4}\Big]_1^2=4-\frac14=\frac{15}{4}.$$

Vậy tích phân bằng $\dfrac{15}{4}$.

**Đáp số.** $\dfrac{15}{4}$.
:::

:::exercise Từng phần với lôgarit
Tính giá trị chính xác của $\displaystyle\int_1^e x^2\ln x\,dx$. [5 marks]

::hint
**Kiến thức:** đặt $u=\ln x$ và $\dfrac{dv}{dx}=x^2$.

**Gợi ý các bước:**
1. $\dfrac{du}{dx}=\dfrac1x$ và $v=\dfrac{x^3}{3}$.
2. Tích phân mới là $\displaystyle\int\frac{x^2}{3}\,dx$.

::solution
Đặt $u=\ln x$ và $\dfrac{dv}{dx}=x^2$. Khi đó $\dfrac{du}{dx}=\dfrac1x$ và $v=\dfrac{x^3}{3}$. Theo công thức từng phần:
$$\int_1^e x^2\ln x\,dx=\Big[\frac{x^3}{3}\ln x\Big]_1^e-\int_1^e\frac{x^2}{3}\,dx=\frac{e^3}{3}-\Big[\frac{x^3}{9}\Big]_1^e.$$

Do đó
$$\int_1^e x^2\ln x\,dx=\frac{e^3}{3}-\frac{e^3-1}{9}=\frac{2e^3+1}{9}.$$

Vậy tích phân bằng $\dfrac{2e^3+1}{9}$.

**Đáp số.** $\dfrac{2e^3+1}{9}$.
:::

:::exercise Tách phân thức
a) Tách $\dfrac{4}{(x-1)(x+1)}$ thành tổng các phân thức đơn giản. [2 marks]
b) Từ đó tính $\displaystyle\int_3^5\frac{4}{(x-1)(x+1)}\,dx$, viết kết quả dưới dạng $\ln k$. [4 marks]

::hint
**Kiến thức:** $4=A(x+1)+B(x-1)$; sau đó $\ln a-\ln b=\ln\dfrac ab$.

**Gợi ý các bước:**
1. Thay $x=1$ và $x=-1$.
2. Nguyên hàm là $2\ln\dfrac{x-1}{x+1}$.

::solution
a) Viết $\dfrac{4}{(x-1)(x+1)}=\dfrac{A}{x-1}+\dfrac{B}{x+1}$, suy ra $4=A(x+1)+B(x-1)$. Thay $x=1$ được $A=2$; thay $x=-1$ được $B=-2$.

Do đó $\dfrac{4}{(x-1)(x+1)}=\dfrac{2}{x-1}-\dfrac{2}{x+1}$.

b) Lấy tích phân:
$$\int_3^5\left(\frac{2}{x-1}-\frac{2}{x+1}\right)dx=\Big[2\ln\frac{x-1}{x+1}\Big]_3^5=2\ln\frac46-2\ln\frac24.$$

Dùng tính chất của lôgarit:
$$2\ln\left(\frac23:\frac12\right)=2\ln\frac43=\ln\frac{16}{9}.$$

Vậy tích phân bằng $\ln\dfrac{16}{9}$.

**Đáp số.** a) $\dfrac{2}{x-1}-\dfrac{2}{x+1}$; b) $\ln\dfrac{16}{9}$.
:::

## Bài tập vận dụng

:::exercise Lượng nước chảy qua một khúc sông
Các kĩ sư đo độ sâu của một con sông rộng $12$ m, cứ $2$ m một lần, từ bờ này sang bờ kia:

| khoảng cách tới bờ (m) | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ |
|---|---|---|---|---|---|---|---|
| độ sâu (m) | $0$ | $1{,}2$ | $2{,}0$ | $2{,}4$ | $2{,}1$ | $1{,}3$ | $0$ |

a) Dùng quy tắc hình thang với toàn bộ số liệu để ước lượng diện tích mặt cắt ngang của dòng sông. [3 marks]
b) Nước chảy với tốc độ trung bình $0,5$ m/s. Ước lượng thể tích nước chảy qua mặt cắt này mỗi giây. [2 marks]

::hint
**Kiến thức:** $h=2$, $6$ dải; thể tích mỗi giây $=$ diện tích $\times$ tốc độ.

**Gợi ý các bước:**
1. Cộng hai độ sâu ở hai đầu với hai lần tổng các độ sâu ở giữa.
2. Nhân với $\dfrac h2=1$.

::solution
a) Ta có $h=2$, nên $\dfrac h2=1$. Theo quy tắc hình thang:
$$A\approx1\times\Big[0+0+2(1{,}2+2{,}0+2{,}4+2{,}1+1{,}3)\Big]=2\times9{,}0=18{,}0.$$

Vậy mặt cắt có diện tích khoảng $18,0$ m².

b) Mỗi giây, khối nước chảy qua là một lăng trụ có đáy là mặt cắt này và chiều dài $0,5$ m:
$$V\approx18{,}0\times0{,}5=9{,}0.$$

Vậy mỗi giây có khoảng $9,0$ m³ nước chảy qua.

**Đáp số.** a) $18{,}0$ m²; b) $9{,}0$ m³ mỗi giây.
:::

:::exercise Bể nước bị rò
Nước rò ra khỏi một bể qua một lỗ ở đáy. Độ sâu của nước, $h$ m, sau $t$ phút thoả mãn $\dfrac{dh}{dt}=-0{,}2\sqrt{h}$. Lúc đầu nước sâu $16$ m.
a) Giải phương trình vi phân để chứng minh rằng $\sqrt{h}=4-0{,}1t$. [5 marks]
b) Sau bao lâu thì bể cạn? [1 mark]
c) Nêu một hạn chế của mô hình. [1 mark]

::hint
**Kiến thức:** $\displaystyle\int h^{-\frac12}\,dh=2h^{\frac12}$.

**Gợi ý các bước:**
1. Tách biến: $\displaystyle\int h^{-\frac12}\,dh=\int-0{,}2\,dt$.
2. Dùng điều kiện $h=16$ khi $t=0$.

::solution
a) Tách biến:
$$\int h^{-\frac12}\,dh=\int-0{,}2\,dt\quad\Rightarrow\quad2\sqrt{h}=-0{,}2t+c.$$

Khi $t=0$ thì $h=16$: $2\cdot4=c$, nên $c=8$. Chia hai vế cho $2$, ta được $\sqrt{h}=4-0{,}1t$.

b) Bể cạn khi $h=0$, tức là $4-0{,}1t=0$, nên $t=40$.

c) Chẳng hạn, sau $40$ phút công thức cho $4-0{,}1t<0$, không thể là giá trị của $\sqrt{h}$, nên mô hình chỉ đúng với $0\le t\le40$. Mô hình cũng giả sử lỗ rò không bao giờ bị tắc.

Vậy bể cạn sau $40$ phút.

**Đáp số.** b) $40$ phút.
:::

:::exercise Người đi xe đạp xuất phát
Một người đi xe đạp xuất phát từ trạng thái đứng yên ở đèn giao thông. Vận tốc của người đó sau $t$ giây được mô hình hoá bởi $v=10te^{-0{,}5t}$ m/s với $0\le t\le4$. Tính chính xác quãng đường đi được trong $4$ giây đầu, rồi làm tròn đến $3$ chữ số có nghĩa. [6 marks]

::hint
**Kiến thức:** quãng đường $=\displaystyle\int_0^4 v\,dt$; tích phân từng phần với $u=t$.

**Gợi ý các bước:**
1. $\displaystyle\int te^{-0{,}5t}\,dt=-2te^{-0{,}5t}+2\int e^{-0{,}5t}\,dt$.
2. Thay cận rồi nhân với $10$.

::solution
Quãng đường là $s=\displaystyle\int_0^4 10te^{-0{,}5t}\,dt$.

Đặt $u=t$ và $\dfrac{dv}{dt}=e^{-0{,}5t}$, nên $\dfrac{du}{dt}=1$ và $v=-2e^{-0{,}5t}$. Theo công thức từng phần:
$$\int te^{-0{,}5t}\,dt=-2te^{-0{,}5t}+\int2e^{-0{,}5t}\,dt=-2te^{-0{,}5t}-4e^{-0{,}5t}+c.$$

Do đó
$$s=10\Big[-2te^{-0{,}5t}-4e^{-0{,}5t}\Big]_0^4=10\Big[\left(-8e^{-2}-4e^{-2}\right)-(-4)\Big]=40-120e^{-2}.$$

Vậy quãng đường là $40-120e^{-2}\approx23,8$ m.

**Đáp số.** $40-120e^{-2}\approx23{,}8$ m.
:::

:::exercise Thử thách: tin tức lan truyền
Trong một trường học, tỉ lệ $p$ học sinh đã nghe một tin, $t$ giờ sau khi tin bắt đầu lan truyền, được mô hình hoá bởi $\dfrac{dp}{dt}=0{,}8p(1-p)$. Tại $t=0$, $p=0{,}1$.
a) Chứng minh rằng $\dfrac{1}{p(1-p)}=\dfrac1p+\dfrac{1}{1-p}$. [1 mark]
b) Giải phương trình vi phân để chứng minh rằng $\ln\dfrac{p}{1-p}=0{,}8t-\ln9$. [5 marks]
c) Sau bao lâu thì $90\%$ học sinh đã nghe tin? [2 marks]

::hint
**Kiến thức:** $\displaystyle\int\frac{1}{1-p}\,dp=-\ln(1-p)$.

**Gợi ý các bước:**
1. Tách biến: $\displaystyle\int\frac{1}{p(1-p)}\,dp=\int0{,}8\,dt$.
2. Dùng kết quả tách phân thức ở câu a).
3. Tìm hằng số từ $p=0{,}1$, rồi thay $p=0{,}9$.

::solution
a) Ta có $\dfrac1p+\dfrac{1}{1-p}=\dfrac{(1-p)+p}{p(1-p)}=\dfrac{1}{p(1-p)}$.

b) Tách biến và dùng câu a):
$$\int\left(\frac1p+\frac{1}{1-p}\right)dp=\int0{,}8\,dt\quad\Rightarrow\quad\ln p-\ln(1-p)=0{,}8t+c.$$

Khi $t=0$ thì $p=0{,}1$: $c=\ln\dfrac{0{,}1}{0{,}9}=\ln\dfrac19=-\ln9$. Do đó $\ln\dfrac{p}{1-p}=0{,}8t-\ln9$.

c) Khi $p=0{,}9$: $\ln9=0{,}8t-\ln9$, nên $t=\dfrac{2\ln9}{0{,}8}=2{,}5\ln9\approx5{,}49$.

Vậy sau khoảng $5,49$ giờ thì $90\%$ học sinh đã nghe tin.

**Đáp số.** c) $2{,}5\ln9\approx5{,}49$ giờ.
:::

:::quiz
::mc NB
$\displaystyle\int e^{3x}\,dx$ bằng
A. $3e^{3x}+c$
B. $\dfrac13e^{3x}+c$
C. $e^{3x}+c$
D. $\dfrac{1}{3x}e^{3x}+c$
::key B
Đạo hàm của $\dfrac13e^{3x}$ là $e^{3x}$. Phương án A là lấy đạo hàm thay vì lấy nguyên hàm.

::mc TH
$\displaystyle\int_1^e\frac2x\,dx$ bằng
A. $1$
B. $2e-2$
C. $2$
D. $e$
::key C
$\Big[2\ln x\Big]_1^e=2\ln e-2\ln1=2$.

::mc TH
Với phép đổi biến $u=x^2+1$, $\displaystyle\int\frac{2x}{x^2+1}\,dx$ bằng
A. $\ln\left(x^2+1\right)+c$
B. $\dfrac{1}{x^2+1}+c$
C. $2\ln\left(x^2+1\right)+c$
D. $x^2\ln\left(x^2+1\right)+c$
::key A
$du=2x\,dx$, nên tích phân trở thành $\displaystyle\int\frac1u\,du=\ln u+c$. Phương án C quên rằng $2x\,dx$ chính là $du$.

::mc VD
Dùng quy tắc hình thang để ước lượng $\displaystyle\int_0^1 f(x)\,dx$. Với hàm số nào thì ước lượng là ước lượng thừa?
A. $f(x)=\ln(x+1)$
B. $f(x)=\sqrt{x+1}$
C. $f(x)=\sin x$
D. $f(x)=e^x$
::key D
$e^x$ lồi ($f''(x)=e^x>0$), nên các hình thang nằm trên đường cong. Ba hàm còn lại lõm trên $[0; 1]$.

::tf TH TH TH VD
Đường cong $y=x^2$ và đường thẳng $y=2x$ giới hạn một hình phẳng $R$. Xét tính đúng sai của các mệnh đề sau:
a) Đường cong và đường thẳng cắt nhau tại $x=0$ và $x=2$.
b) Diện tích của $R$ là $\displaystyle\int_0^2\left(x^2-2x\right)dx$.
c) Diện tích của $R$ là $\dfrac43$.
d) $\displaystyle\int_0^2 x^2\,dx=\dfrac83$.
::key T F T T
a) Đúng: $x^2=2x$ cho $x=0$ hoặc $x=2$. b) Sai: đường thẳng nằm trên đường cong, nên diện tích là $\displaystyle\int_0^2\left(2x-x^2\right)dx$; tích phân đã viết bằng $-\dfrac43$. c) Đúng: $4-\dfrac83=\dfrac43$. d) Đúng.

::sa TH
Tính $\displaystyle\int_0^2\left(3x^2+1\right)dx$.
::key 10
$\Big[x^3+x\Big]_0^2=8+2=10$.

::sa VD
Nghiệm của $\dfrac{dy}{dx}=2xy$ thoả mãn $y=3$ khi $x=0$ là $y=3e^{x^2}$. Tính $y$ khi $x=1$ (làm tròn kết quả đến hàng phần mười).
::key 8,2
$y=3e^{1}\approx8{,}15$, làm tròn đến hàng phần mười được $8,2$.
:::
