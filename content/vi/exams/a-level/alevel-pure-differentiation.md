---
title: "Toán thuần túy: đạo hàm"
description: "A-level Pure Mathematics: định nghĩa đạo hàm, quy tắc hàm hợp, tích, thương, điểm dừng, tiếp tuyến, tốc độ biến thiên, hàm ẩn và phương trình tham số."
minutes: 50
---

:::goals
- Tính đạo hàm bằng định nghĩa và dùng đạo hàm của $x^n$, $e^x$, $\ln x$, $\sin x$, $\cos x$, $\tan x$.
- Dùng quy tắc đạo hàm của hàm hợp, của tích và của thương, kể cả cho bài toán tốc độ biến thiên liên quan.
- Tìm điểm dừng, xác định loại điểm dừng, viết phương trình tiếp tuyến, pháp tuyến và tìm điểm uốn.
- Tính đạo hàm của đường cong cho dưới dạng hàm ẩn hoặc phương trình tham số.
:::

Trong một buổi khám bệnh, bác sĩ cho bệnh nhân uống một viên thuốc. Lượng thuốc trong máu từ từ tăng lên, đạt đỉnh rồi giảm dần. Lúc nào lượng thuốc cao nhất? Lúc nào nó giảm nhanh nhất? Cả hai câu hỏi ấy đều hỏi một đại lượng thay đổi nhanh hay chậm khi đại lượng kia thay đổi, và đó đúng là điều mà đạo hàm đo được. Trong phần Pure Mathematics của A-level, đạo hàm là công cụ bạn sẽ dùng đến nhiều nhất: nó tìm giá trị lớn nhất, nhỏ nhất, tiếp tuyến, pháp tuyến, và cả tốc độ một quả bóng bay phồng lên hay một vũng nước loang ra.

Đạo hàm có mặt ở mọi bài thi có phần Pure Mathematics. Ở Anh, Edexcel 9MA0 có hai bài Pure (Paper 1 và Paper 2, mỗi bài 2 giờ, 100 điểm), còn AQA 7357 và OCR A H240 mỗi kì thi có ba bài 2 giờ, 100 điểm, bài nào cũng có câu Pure. Với Cambridge 9709, đạo hàm cơ bản nằm ở Paper 1 (Pure Mathematics 1), còn đạo hàm của tích, của thương, hàm ẩn và phương trình tham số nằm ở Paper 3. Các chương trình khác nhau ở vài chỗ nhỏ, và bài học sẽ cẩn thận ghi rõ những chỗ đó để bạn không bị bất ngờ.

Đối chiếu ngày 21/12/2026 với [chương trình Pearson Edexcel 9MA0](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [tổng quan AQA 7357](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance), [nội dung đạo hàm của AQA 7357](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/g-differentiation), [tổng quan OCR H240](https://ocr-live-prd95.cambridgeassessment.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/specification-at-a-glance) và [chương trình Cambridge 9709 năm 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).

## Định nghĩa đạo hàm và các đạo hàm cơ bản

Hệ số góc của đường cong tại một điểm, nói một cách hình ảnh, là giới hạn của hệ số góc những dây cung cứ ngắn dần lại. Lấy hai điểm trên $y=f(x)$, tại $x$ và tại $x+h$. Dây cung nối chúng có hệ số góc $\dfrac{f(x+h)-f(x)}{h}$. Khi $h$ dần tới $0$, dây cung trở thành tiếp tuyến:

:::theorem Đạo hàm theo định nghĩa
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}.$$
Các kết quả cơ bản: $\dfrac{d}{dx}\left(x^n\right)=nx^{n-1}$, $\dfrac{d}{dx}\left(e^{kx}\right)=ke^{kx}$, $\dfrac{d}{dx}(\ln x)=\dfrac1x$, $\dfrac{d}{dx}(\sin kx)=k\cos kx$, $\dfrac{d}{dx}(\cos kx)=-k\sin kx$, $\dfrac{d}{dx}(\tan kx)=k\sec^2 kx$ (góc đo bằng radian).
:::

Có bao giờ bạn thắc mắc vì sao phải dùng radian không? Kết quả $\dfrac{d}{dx}(\sin x)=\cos x$ dựa trên giới hạn $\dfrac{\sin h}{h}\to1$ khi $h\to0$, và điều này chỉ đúng khi $h$ đo bằng radian. Nếu cứ dùng độ, mọi đạo hàm lượng giác đều phải kéo theo một thừa số lủng củng là $\dfrac{\pi}{180}$. (Đề A-level viết $\sec x=\dfrac{1}{\cos x}$.)

Edexcel và AQA yêu cầu chứng minh bằng định nghĩa cho các luỹ thừa nguyên dương nhỏ của $x$ và cho $\sin x$, $\cos x$. Cambridge mô tả hệ số góc là giới hạn của hệ số góc các dây cung, nên ý tưởng đẹp này cũng quan trọng không kém ở đó.

:::example Tính đạo hàm bằng định nghĩa
Chứng minh bằng định nghĩa rằng đạo hàm của $x^3$ là $3x^2$. [4 marks]

**Lời giải.** Đặt $f(x)=x^3$. Khai triển $(x+h)^3$, ta có
$$f(x+h)-f(x)=x^3+3x^2h+3xh^2+h^3-x^3=3x^2h+3xh^2+h^3.$$

Chia cho $h$ (với $h\neq0$):
$$\frac{f(x+h)-f(x)}{h}=3x^2+3xh+h^2.$$

Khi $h\to0$, các số hạng $3xh$ và $h^2$ dần tới $0$. Do đó
$$f'(x)=\lim_{h\to0}\left(3x^2+3xh+h^2\right)=3x^2.$$

Vậy đạo hàm của $x^3$ là $3x^2$.
:::

## Quy tắc hàm hợp, tích và thương

Phần lớn các hàm số trong đề được ghép lại từ những hàm đơn giản hơn: hàm này lồng trong hàm kia, hai hàm nhân với nhau, hoặc hàm này chia cho hàm kia. Ứng với mỗi cách ghép là một quy tắc riêng, gọn gàng và dễ nhớ.

:::theorem Ba quy tắc
- Hàm hợp (chain rule): nếu $y=f(u)$ và $u=g(x)$ thì $\dfrac{dy}{dx}=\dfrac{dy}{du}\times\dfrac{du}{dx}$.
- Tích (product rule): $\dfrac{d}{dx}(uv)=u\dfrac{dv}{dx}+v\dfrac{du}{dx}$.
- Thương (quotient rule): $\dfrac{d}{dx}\left(\dfrac{u}{v}\right)=\dfrac{v\dfrac{du}{dx}-u\dfrac{dv}{dx}}{v^2}$.
:::

Quy tắc thương giải thích đạo hàm của $\tan x$: với $u=\sin x$ và $v=\cos x$, tử số là $\cos^2x+\sin^2x=1$, nên $\dfrac{d}{dx}(\tan x)=\dfrac{1}{\cos^2x}=\sec^2x$. Trong thực tế, các quy tắc còn đan vào nhau: riêng $e^{3x}$ đã cần quy tắc hàm hợp, ngay cả trước khi ta nhân nó với bất cứ thứ gì.

:::example Quy tắc tích và điểm dừng
Cho đường cong $y=x^2e^{3x}$.
a) Tính $\dfrac{dy}{dx}$. [3 marks]
b) Tìm toạ độ chính xác các điểm dừng của đường cong. [3 marks]

**Lời giải.** a) Đặt $u=x^2$ và $v=e^{3x}$. Ta có $\dfrac{du}{dx}=2x$ và, theo quy tắc hàm hợp, $\dfrac{dv}{dx}=3e^{3x}$. Theo quy tắc tích:
$$\frac{dy}{dx}=x^2\cdot3e^{3x}+e^{3x}\cdot2x=xe^{3x}(3x+2).$$

b) Điểm dừng thoả mãn $\dfrac{dy}{dx}=0$. Vì $e^{3x}>0$ với mọi $x$ nên ta cần $x(3x+2)=0$, suy ra $x=0$ hoặc $x=-\dfrac23$.

Với $x=0$ thì $y=0$. Với $x=-\dfrac23$ thì $y=\dfrac49e^{-2}$.

Vậy các điểm dừng là $(0; 0)$ và $\left(-\dfrac23; \dfrac49e^{-2}\right)$.
:::

Ví dụ tiếp theo cần đến quy tắc thương, và đáp số của nó là nơi lôgarit gặp gỡ luỹ thừa một cách rất duyên dáng.

:::example Quy tắc thương và điểm cực đại
Cho đường cong $y=\dfrac{\ln x}{x}$, $x>0$. Tìm toạ độ điểm dừng và chứng minh đó là điểm cực đại. [6 marks]

**Lời giải.** Đặt $u=\ln x$ và $v=x$. Theo quy tắc thương:
$$\frac{dy}{dx}=\frac{x\cdot\dfrac1x-\ln x\cdot1}{x^2}=\frac{1-\ln x}{x^2}.$$

Cho $\dfrac{dy}{dx}=0$, ta được $\ln x=1$, suy ra $x=e$ và $y=\dfrac{\ln e}{e}=\dfrac1e$.

Để xác định loại điểm dừng, ta xét dấu của $\dfrac{dy}{dx}$. Mẫu $x^2$ luôn dương. Với $x<e$ thì $\ln x<1$, nên $\dfrac{dy}{dx}>0$. Với $x>e$ thì $\ln x>1$, nên $\dfrac{dy}{dx}<0$.

Hệ số góc đổi dấu từ dương sang âm, nên điểm dừng $\left(e; \dfrac1e\right)$ là điểm cực đại.
:::

## Điểm dừng, tiếp tuyến, pháp tuyến và tính lồi lõm

Tại điểm dừng, $\dfrac{dy}{dx}=0$. Khi đã tìm được điểm dừng, đạo hàm cấp hai thường cho ta biết đó là loại điểm nào: nếu $\dfrac{d^2y}{dx^2}>0$ thì là điểm cực tiểu, nếu $\dfrac{d^2y}{dx^2}<0$ thì là điểm cực đại. Nếu $\dfrac{d^2y}{dx^2}=0$ thì phép thử này không kết luận được gì, và ta xét dấu của $\dfrac{dy}{dx}$ ở hai bên.

Không chỉ vậy, đạo hàm cấp hai còn kể cho ta nghe về hình dạng của đường cong. Theo cách dùng của A-level, đường cong **lồi** (convex) ở nơi $f''(x)>0$ (cong lên như cái cốc) và **lõm** (concave) ở nơi $f''(x)<0$. **Điểm uốn** là điểm mà đường cong chuyển từ lồi sang lõm hoặc ngược lại, nên $f''(x)$ đổi dấu tại đó.

**Tiếp tuyến** tại một điểm có hệ số góc bằng hệ số góc của đường cong tại điểm ấy. **Pháp tuyến** vuông góc với tiếp tuyến, nên nếu tiếp tuyến có hệ số góc $m$ thì pháp tuyến có hệ số góc $-\dfrac1m$.

:::note Chỗ các chương trình khác nhau
Chương trình Edexcel và AQA có phần lồi, lõm và điểm uốn; nếu bạn thi OCR, hãy kiểm tra cách diễn đạt trong chương trình của OCR. Chương trình Cambridge 9709 dùng đạo hàm cấp hai để tìm cực đại, cực tiểu, nhưng ghi rõ không yêu cầu kiến thức về điểm uốn.
:::

:::example Cực đại, cực tiểu và điểm uốn
Cho đường cong $y=x^3-3x^2-9x+5$.
a) Tìm toạ độ các điểm dừng và xác định loại của chúng. [6 marks]
b) Tìm điểm uốn và tập hợp các giá trị của $x$ mà trên đó đường cong lõm. [3 marks]

**Lời giải.** a) Ta có $\dfrac{dy}{dx}=3x^2-6x-9=3(x+1)(x-3)$.

Cho $\dfrac{dy}{dx}=0$, ta được $x=-1$ hoặc $x=3$. Thay vào phương trình đường cong: với $x=-1$, $y=-1-3+9+5=10$; với $x=3$, $y=27-27-27+5=-22$.

Đạo hàm cấp hai là $\dfrac{d^2y}{dx^2}=6x-6$.

Tại $x=-1$: $\dfrac{d^2y}{dx^2}=-12<0$, nên $(-1; 10)$ là điểm cực đại.

Tại $x=3$: $\dfrac{d^2y}{dx^2}=12>0$, nên $(3; -22)$ là điểm cực tiểu.

b) $\dfrac{d^2y}{dx^2}=6x-6=0$ khi $x=1$, và $y=1-3-9+5=-6$. Đạo hàm cấp hai âm khi $x<1$ và dương khi $x>1$, nên nó đổi dấu tại $x=1$.

Vậy $(1; -6)$ là điểm uốn, và đường cong lõm khi $x<1$.
:::

:::graph Đường cong $y=x^3-3x^2-9x+5$
alt: Đường cong bậc ba đi lên tới điểm cực đại (-1; 10), đi xuống qua điểm uốn (1; -6) tới điểm cực tiểu (3; -22) rồi lại đi lên
x: -3..5
y: -26..14
shape: free
plot: x^3 - 3x^2 - 9x + 5
point: (-1, 10) "cực đại (-1; 10)" above
point: (3, -22) "cực tiểu (3; -22)" below
point: (1, -6) "điểm uốn (1; -6)" right
vline: 1 ; dashed
:::

Hình vẽ cho thấy, thật trực quan, đúng điều mà phép tính đã nói: bên trái đường nét đứt, đường cong cong xuống; còn bên phải, nó cong lên.

:::example Tiếp tuyến và pháp tuyến
Cho đường cong $C$ có phương trình $y=x\ln x$, $x>0$. Viết phương trình tiếp tuyến và pháp tuyến của $C$ tại điểm có hoành độ $x=e$. [5 marks]

**Lời giải.** Với $x=e$ thì $y=e\ln e=e$, nên tiếp điểm là $(e; e)$.

Theo quy tắc tích, $\dfrac{dy}{dx}=x\cdot\dfrac1x+\ln x=1+\ln x$. Tại $x=e$, hệ số góc là $1+1=2$.

Tiếp tuyến: $y-e=2(x-e)$, tức là $y=2x-e$.

Pháp tuyến có hệ số góc $-\dfrac12$, nên phương trình là $y-e=-\dfrac12(x-e)$, tức là $y=-\dfrac12x+\dfrac{3e}{2}$.

Vậy tiếp tuyến là $y=2x-e$ và pháp tuyến là $y=-\dfrac12x+\dfrac{3e}{2}$.
:::

## Tốc độ biến thiên liên quan, hàm ẩn và phương trình tham số

Trong đời sống, nhiều đại lượng cùng lúc thay đổi theo thời gian. Nếu bán kính quả bóng phụ thuộc thời gian và thể tích phụ thuộc bán kính, thì quy tắc hàm hợp nối các tốc độ lại với nhau: $\dfrac{dV}{dt}=\dfrac{dV}{dr}\times\dfrac{dr}{dt}$. Trước khi tính, bạn hãy bình tĩnh viết ra điều đã biết, điều cần tìm và mối liên hệ giữa chúng.

:::example Tốc độ biến thiên liên quan
Người ta bơm khí vào một quả bóng hình cầu với tốc độ không đổi $50$ cm³ mỗi giây. Tính tốc độ tăng của bán kính tại thời điểm bán kính bằng $10$ cm. [4 marks]

**Lời giải.** Gọi $V$ (cm³) là thể tích và $r$ (cm) là bán kính tại thời điểm $t$ (s). Ta có $V=\dfrac43\pi r^3$, nên $\dfrac{dV}{dr}=4\pi r^2$.

Theo quy tắc hàm hợp, $\dfrac{dV}{dt}=\dfrac{dV}{dr}\times\dfrac{dr}{dt}$, suy ra
$$\frac{dr}{dt}=\frac{dV/dt}{dV/dr}=\frac{50}{4\pi\cdot10^2}=\frac{1}{8\pi}\approx0{,}0398.$$

Vậy bán kính đang tăng khoảng $0,0398$ cm mỗi giây.
:::

Không phải đường cong nào cũng viết được dưới dạng $y=f(x)$. Với $x^2+xy+y^2=7$, việc rút $y$ theo $x$ khá vất vả, nhưng ta vẫn có thể lấy đạo hàm từng số hạng theo $x$. Số hạng chứa $y$ được lấy đạo hàm theo quy tắc hàm hợp: $\dfrac{d}{dx}\left(y^2\right)=2y\dfrac{dy}{dx}$. Đó là **đạo hàm của hàm ẩn**.

:::example Đạo hàm của hàm ẩn
Cho đường cong có phương trình $x^2+xy+y^2=7$.
a) Chứng tỏ điểm $(1; 2)$ thuộc đường cong. [1 mark]
b) Viết phương trình tiếp tuyến của đường cong tại $(1; 2)$ dưới dạng $ax+by+c=0$. [5 marks]

**Lời giải.** a) Thay $x=1$, $y=2$: $1+2+4=7$, nên điểm này thuộc đường cong.

b) Lấy đạo hàm từng số hạng theo $x$ (quy tắc tích cho $xy$, quy tắc hàm hợp cho $y^2$):
$$2x+\left(y+x\frac{dy}{dx}\right)+2y\frac{dy}{dx}=0.$$

Gom các số hạng chứa $\dfrac{dy}{dx}$:
$$\frac{dy}{dx}(x+2y)=-(2x+y)\quad\Rightarrow\quad\frac{dy}{dx}=-\frac{2x+y}{x+2y}.$$

Tại $(1; 2)$: $\dfrac{dy}{dx}=-\dfrac{4}{5}$.

Tiếp tuyến: $y-2=-\dfrac45(x-1)$, tức là $5y-10=-4x+4$, hay $4x+5y-14=0$.

Vậy tiếp tuyến tại $(1; 2)$ là $4x+5y-14=0$.
:::

Khi cả $x$ và $y$ cho theo một tham số $t$, quy tắc hàm hợp cho $\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}$. Nhờ vậy, ta không cần đến phương trình dạng $y$ theo $x$ mà vẫn tìm được hệ số góc.

:::example Đạo hàm theo tham số
Cho đường cong $x=e^t$, $y=t^2-4t$.
a) Tính $\dfrac{dy}{dx}$ theo $t$. [2 marks]
b) Tìm toạ độ điểm dừng. [2 marks]
c) Viết phương trình tiếp tuyến tại điểm ứng với $t=0$. [2 marks]

**Lời giải.** a) Ta có $\dfrac{dx}{dt}=e^t$ và $\dfrac{dy}{dt}=2t-4$, nên
$$\frac{dy}{dx}=\frac{2t-4}{e^t}.$$

b) $\dfrac{dy}{dx}=0$ khi $2t-4=0$, tức là $t=2$. Khi đó $x=e^2$ và $y=4-8=-4$, nên điểm dừng là $\left(e^2; -4\right)$.

c) Khi $t=0$: $x=1$, $y=0$ và $\dfrac{dy}{dx}=\dfrac{-4}{1}=-4$. Tiếp tuyến là $y-0=-4(x-1)$, tức là $y=-4x+4$.

Vậy điểm dừng là $\left(e^2; -4\right)$ và tiếp tuyến tại $t=0$ là $y=-4x+4$.
:::

Bạn hãy để ý điều này: mọi kĩ thuật trong mục vừa rồi đều là quy tắc hàm hợp khoác lên một chiếc áo khác. Một khi nhận ra mối liên hệ ấy, những chủ đề tưởng như mới sẽ bớt lạ lẫm đi rất nhiều. Edexcel và AQA chỉ yêu cầu đạo hàm cấp một cho hàm ẩn và phương trình tham số, và Paper 3 của Cambridge cũng yêu cầu đạo hàm cấp một của những đường cong như vậy.

:::warning Những cái bẫy thường gặp
- **Quên đạo hàm của hàm bên trong.** $\dfrac{d}{dx}\left(e^{3x}\right)$ là $3e^{3x}$, không phải $e^{3x}$; $\dfrac{d}{dx}(\sin 2x)$ là $2\cos2x$.
- **Đảo thứ tự trong quy tắc thương.** Tử số là $v\,u'-u\,v'$: có dấu trừ nên thứ tự rất quan trọng.
- **Dùng độ trong bài giải tích.** Các đạo hàm lượng giác chỉ đúng khi góc đo bằng radian.
- **Thay nhầm phương trình.** Tung độ của điểm dừng lấy từ phương trình đường cong, không lấy từ $\dfrac{dy}{dx}$.
- **Kết luận chỉ vì $f''(x)=0$.** Đạo hàm cấp hai bằng $0$ chưa đủ để có điểm uốn; phải kiểm tra $f''(x)$ đổi dấu.
- **Số hạng của hàm ẩn.** $\dfrac{d}{dx}(xy)=y+x\dfrac{dy}{dx}$, không chỉ là $\dfrac{dy}{dx}$.
Những lỗi này xảy ra cả với những bạn học rất giỏi, nên nếu gặp chúng thì bạn đừng tự trách mình. Thói quen nhỏ soát lại từng số hạng với đúng quy tắc mình định dùng sẽ bắt được phần lớn chúng.
:::

:::tip Kiểm tra hệ số góc bằng máy tính
Nhiều máy tính khoa học tính được hệ số góc của hàm số tại một điểm bằng phương pháp số. Sau khi tìm $\dfrac{dy}{dx}$ bằng tay, hãy thay một giá trị $x$ và so với kết quả của máy. Nếu hai số khác nhau, thật may, bạn đã phát hiện ra lỗi trước cả giám khảo. Dù vậy, lời giải vẫn phải viết đầy đủ, vì điểm được chấm cho phương pháp.
:::

:::terms
- đạo hàm | derivative, gradient function
- định nghĩa đạo hàm (bằng giới hạn) | first principles
- quy tắc đạo hàm của hàm hợp | chain rule
- quy tắc đạo hàm của tích, của thương | product rule, quotient rule
- điểm dừng | stationary point
- đạo hàm cấp hai | second derivative
- điểm uốn | point of inflection
- lồi, lõm | convex, concave
- tiếp tuyến, pháp tuyến | tangent, normal
- tốc độ biến thiên liên quan | connected rates of change
- đạo hàm của hàm ẩn | implicit differentiation
- phương trình tham số | parametric equations
:::

Đạo hàm là công cụ bạn sẽ dùng xuyên suốt phần Pure, từ tìm cực trị đến tốc độ biến thiên liên quan. Mỗi khi viết một bước, bạn tự hỏi đã dùng quy tắc nào để giám khảo dễ theo dõi.

## Bài tập tương tự

:::exercise Đạo hàm bằng định nghĩa
Chứng minh bằng định nghĩa rằng đạo hàm của $x^2-5x$ là $2x-5$. [4 marks]

::hint
**Kiến thức:** $f'(x)=\lim\limits_{h\to0}\dfrac{f(x+h)-f(x)}{h}$.

**Gợi ý các bước:**
1. Khai triển $f(x+h)=(x+h)^2-5(x+h)$.
2. Trừ đi $f(x)$, chia cho $h$, rồi cho $h\to0$.

::solution
Đặt $f(x)=x^2-5x$. Ta có
$$f(x+h)-f(x)=x^2+2xh+h^2-5x-5h-x^2+5x=2xh+h^2-5h.$$

Chia cho $h$ (với $h\neq0$):
$$\frac{f(x+h)-f(x)}{h}=2x+h-5.$$

Khi $h\to0$, số hạng $h$ dần tới $0$, nên $f'(x)=2x-5$.

Vậy đạo hàm của $x^2-5x$ là $2x-5$.

**Đáp số.** $f'(x)=2x-5$.
:::

:::exercise Tích với hàm mũ
Cho đường cong $y=x^3e^{-x}$. Tìm toạ độ chính xác các điểm dừng. [5 marks]

::hint
**Kiến thức:** quy tắc tích, và $\dfrac{d}{dx}\left(e^{-x}\right)=-e^{-x}$.

**Gợi ý các bước:**
1. Lấy đạo hàm rồi đặt nhân tử chung $x^2e^{-x}$.
2. Nhớ rằng $e^{-x}$ không bao giờ bằng $0$.

::solution
Đặt $u=x^3$ và $v=e^{-x}$, nên $\dfrac{du}{dx}=3x^2$ và $\dfrac{dv}{dx}=-e^{-x}$. Theo quy tắc tích:
$$\frac{dy}{dx}=x^3\left(-e^{-x}\right)+3x^2e^{-x}=x^2e^{-x}(3-x).$$

Vì $e^{-x}>0$ nên $\dfrac{dy}{dx}=0$ khi $x^2=0$ hoặc $3-x=0$, tức là $x=0$ hoặc $x=3$.

Với $x=0$ thì $y=0$. Với $x=3$ thì $y=27e^{-3}$.

Vậy các điểm dừng là $(0; 0)$ và $\left(3; 27e^{-3}\right)$.

**Đáp số.** $(0; 0)$ và $\left(3; 27e^{-3}\right)$.
:::

:::exercise Một thương
Cho đường cong $y=\dfrac{2x+1}{x^2+2}$. Tìm toạ độ các điểm dừng. [6 marks]

::hint
**Kiến thức:** quy tắc thương với $u=2x+1$, $v=x^2+2$.

**Gợi ý các bước:**
1. Rút gọn tử số $2\left(x^2+2\right)-(2x+1)\cdot2x$.
2. Cho tử số bằng $0$ rồi phân tích thành nhân tử.

::solution
Đặt $u=2x+1$ và $v=x^2+2$, nên $\dfrac{du}{dx}=2$ và $\dfrac{dv}{dx}=2x$. Theo quy tắc thương:
$$\frac{dy}{dx}=\frac{2\left(x^2+2\right)-(2x+1)2x}{\left(x^2+2\right)^2}=\frac{-2x^2-2x+4}{\left(x^2+2\right)^2}=\frac{-2(x+2)(x-1)}{\left(x^2+2\right)^2}.$$

Mẫu số không bao giờ bằng $0$, nên $\dfrac{dy}{dx}=0$ khi $x=1$ hoặc $x=-2$.

Với $x=1$ thì $y=\dfrac{3}{3}=1$. Với $x=-2$ thì $y=\dfrac{-3}{6}=-\dfrac12$.

Vậy các điểm dừng là $(1; 1)$ và $\left(-2; -\dfrac12\right)$.

**Đáp số.** $(1; 1)$ và $\left(-2; -\dfrac12\right)$.
:::

:::exercise Loại điểm dừng và điểm uốn
Cho đường cong $y=2x^3-3x^2-12x+4$.
a) Tìm các điểm dừng và xác định loại của chúng. [6 marks]
b) Tìm điểm uốn và tập hợp các giá trị của $x$ mà trên đó đường cong lồi. [3 marks]

::hint
**Kiến thức:** $\dfrac{dy}{dx}=6x^2-6x-12$ và $\dfrac{d^2y}{dx^2}=12x-6$.

**Gợi ý các bước:**
1. Giải $6(x-2)(x+1)=0$.
2. Xét dấu $\dfrac{d^2y}{dx^2}$ tại từng điểm.
3. Giải $12x-6=0$ và kiểm tra sự đổi dấu.

::solution
a) Ta có $\dfrac{dy}{dx}=6x^2-6x-12=6(x-2)(x+1)$, bằng $0$ khi $x=2$ hoặc $x=-1$.

Với $x=2$ thì $y=16-12-24+4=-16$. Với $x=-1$ thì $y=-2-3+12+4=11$.

Đạo hàm cấp hai là $\dfrac{d^2y}{dx^2}=12x-6$. Tại $x=2$ nó bằng $18>0$, nên $(2; -16)$ là điểm cực tiểu. Tại $x=-1$ nó bằng $-18<0$, nên $(-1; 11)$ là điểm cực đại.

b) $12x-6=0$ khi $x=\dfrac12$, và khi đó $y=\dfrac14-\dfrac34-6+4=-\dfrac52$. Đạo hàm cấp hai âm khi $x<\dfrac12$ và dương khi $x>\dfrac12$, nên nó đổi dấu.

Vậy $\left(\dfrac12; -\dfrac52\right)$ là điểm uốn và đường cong lồi khi $x>\dfrac12$.

**Đáp số.** a) cực đại $(-1; 11)$, cực tiểu $(2; -16)$; b) $\left(\dfrac12; -\dfrac52\right)$, lồi khi $x>\dfrac12$.
:::

:::exercise Pháp tuyến của một đường cong cho dưới dạng ẩn
Cho đường cong $x^3+y^3=9$. Viết phương trình pháp tuyến của đường cong tại điểm $(1; 2)$. [5 marks]

::hint
**Kiến thức:** $\dfrac{d}{dx}\left(y^3\right)=3y^2\dfrac{dy}{dx}$; hệ số góc pháp tuyến là $-\dfrac1m$.

**Gợi ý các bước:**
1. Lấy đạo hàm hàm ẩn và tính $\dfrac{dy}{dx}$ tại $(1; 2)$.
2. Lấy nghịch đảo đổi dấu rồi dùng $y-y_1=m(x-x_1)$.

::solution
Trước hết, $1^3+2^3=9$, nên $(1; 2)$ thuộc đường cong.

Lấy đạo hàm hai vế theo $x$:
$$3x^2+3y^2\frac{dy}{dx}=0\quad\Rightarrow\quad\frac{dy}{dx}=-\frac{x^2}{y^2}.$$

Tại $(1; 2)$, hệ số góc tiếp tuyến là $-\dfrac14$, nên hệ số góc pháp tuyến là $4$.

Pháp tuyến: $y-2=4(x-1)$, tức là $y=4x-2$.

Vậy pháp tuyến tại $(1; 2)$ là $y=4x-2$.

**Đáp số.** $y=4x-2$.
:::

## Bài tập vận dụng

:::exercise Rót nước vào phễu
Nước được rót với tốc độ $6$ cm³ mỗi giây vào một bình hình nón đặt ngược (đỉnh ở dưới). Khi mực nước sâu $h$ cm thì thể tích nước là $V=\dfrac{1}{12}\pi h^3$ cm³. Tính tốc độ tăng của độ sâu khi $h=4$. [4 marks]

::hint
**Kiến thức:** $\dfrac{dV}{dt}=\dfrac{dV}{dh}\times\dfrac{dh}{dt}$.

**Gợi ý các bước:**
1. Tính $\dfrac{dV}{dh}$ rồi thay $h=4$.
2. Lấy $6$ chia cho giá trị đó.

::solution
Ta có $V=\dfrac{1}{12}\pi h^3$, nên $\dfrac{dV}{dh}=\dfrac14\pi h^2$. Khi $h=4$, $\dfrac{dV}{dh}=\dfrac14\pi\cdot16=4\pi$.

Theo quy tắc hàm hợp, $\dfrac{dV}{dt}=\dfrac{dV}{dh}\times\dfrac{dh}{dt}$, suy ra
$$\frac{dh}{dt}=\frac{6}{4\pi}=\frac{3}{2\pi}\approx0{,}477.$$

Vậy khi nước sâu $4$ cm, độ sâu đang tăng khoảng $0,477$ cm mỗi giây.

**Đáp số.** $\dfrac{3}{2\pi}\approx0{,}477$ cm/s.
:::

:::exercise Lon nước tốn ít kim loại nhất
Một lon hình trụ có nắp phải chứa được $330$ cm³ nước uống. Bán kính đáy là $r$ cm.
a) Chứng minh rằng diện tích toàn phần là $A=2\pi r^2+\dfrac{660}{r}$. [3 marks]
b) Tìm $r$ để $A$ nhỏ nhất và chứng minh đó là giá trị nhỏ nhất. Ghi diện tích nhỏ nhất với $3$ chữ số có nghĩa. [5 marks]

::hint
**Kiến thức:** thể tích $\pi r^2h=330$; diện tích toàn phần $2\pi r^2+2\pi rh$.

**Gợi ý các bước:**
1. Biểu diễn $h$ theo $r$ rồi thay vào.
2. Giải $\dfrac{dA}{dr}=0$, sau đó xét dấu $\dfrac{d^2A}{dr^2}$.

::solution
a) Gọi $h$ (cm) là chiều cao. Từ thể tích, $\pi r^2h=330$, nên $h=\dfrac{330}{\pi r^2}$. Diện tích hai đáy và mặt xung quanh là
$$A=2\pi r^2+2\pi rh=2\pi r^2+2\pi r\cdot\frac{330}{\pi r^2}=2\pi r^2+\frac{660}{r}.$$

b) Lấy đạo hàm, $\dfrac{dA}{dr}=4\pi r-\dfrac{660}{r^2}$. Cho biểu thức này bằng $0$:
$$4\pi r^3=660\quad\Rightarrow\quad r^3=\frac{165}{\pi}\quad\Rightarrow\quad r\approx3{,}74.$$

Đạo hàm cấp hai là $\dfrac{d^2A}{dr^2}=4\pi+\dfrac{1320}{r^3}$, dương với mọi $r>0$, nên đây là giá trị nhỏ nhất.

Thay $r\approx3{,}745$: $A\approx2\pi(3{,}745)^2+\dfrac{660}{3{,}745}\approx264$.

Vậy diện tích nhỏ nhất khi $r\approx3,74$ cm, và diện tích nhỏ nhất khoảng $264$ cm². (Khi đó chiều cao $h\approx7,49$ cm, gấp đôi bán kính.)

**Đáp số.** $r\approx3{,}74$ cm; $A\approx264$ cm².
:::

:::exercise Một đường cong tham số
Cho đường cong $x=2t-1$, $y=t^3-3t^2$.
a) Tính $\dfrac{dy}{dx}$ theo $t$. [2 marks]
b) Tìm toạ độ các điểm dừng. [3 marks]
c) Viết phương trình pháp tuyến tại điểm ứng với $t=1$. [3 marks]

::hint
**Kiến thức:** $\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}$.

**Gợi ý các bước:**
1. $\dfrac{dx}{dt}=2$ và $\dfrac{dy}{dt}=3t^2-6t$.
2. Điểm dừng: $3t^2-6t=0$.
3. Tại $t=1$, tìm điểm và hệ số góc, rồi lấy nghịch đảo đổi dấu.

::solution
a) Ta có $\dfrac{dx}{dt}=2$ và $\dfrac{dy}{dt}=3t^2-6t$, nên $\dfrac{dy}{dx}=\dfrac{3t^2-6t}{2}$.

b) $\dfrac{dy}{dx}=0$ khi $3t(t-2)=0$, tức là $t=0$ hoặc $t=2$. Với $t=0$, điểm là $(-1; 0)$; với $t=2$, điểm là $(3; 8-12)=(3; -4)$.

c) Khi $t=1$: $x=1$, $y=1-3=-2$, và $\dfrac{dy}{dx}=\dfrac{3-6}{2}=-\dfrac32$. Pháp tuyến có hệ số góc $\dfrac23$, nên phương trình là
$$y+2=\frac23(x-1)\iff3y+6=2x-2\iff2x-3y-8=0.$$

Vậy các điểm dừng là $(-1; 0)$ và $(3; -4)$, còn pháp tuyến tại $t=1$ là $2x-3y-8=0$.

**Đáp số.** a) $\dfrac{3t^2-6t}{2}$; b) $(-1; 0)$, $(3; -4)$; c) $2x-3y-8=0$.
:::

:::exercise Thuốc trong máu
Nồng độ một loại thuốc trong máu bệnh nhân, $t$ giờ sau khi uống, được mô hình hoá bởi $C=20te^{-0{,}5t}$ mg mỗi lít.
a) Tìm thời điểm nồng độ cao nhất và nồng độ cao nhất (làm tròn đến $3$ chữ số có nghĩa). [5 marks]
b) Chứng minh rằng $\dfrac{d^2C}{dt^2}=5(t-4)e^{-0{,}5t}$, từ đó tìm thời điểm nồng độ giảm nhanh nhất. [4 marks]

::hint
**Kiến thức:** quy tắc tích; nồng độ giảm nhanh nhất khi $\dfrac{dC}{dt}$ nhỏ nhất, tức là tại điểm uốn.

**Gợi ý các bước:**
1. $\dfrac{dC}{dt}=20e^{-0{,}5t}(1-0{,}5t)$.
2. Lấy đạo hàm lần nữa bằng quy tắc tích.
3. Giải $\dfrac{d^2C}{dt^2}=0$ và kiểm tra sự đổi dấu.

::solution
a) Theo quy tắc tích:
$$\frac{dC}{dt}=20e^{-0{,}5t}+20t\left(-0{,}5e^{-0{,}5t}\right)=20e^{-0{,}5t}(1-0{,}5t).$$

Vì $e^{-0{,}5t}>0$ nên $\dfrac{dC}{dt}=0$ khi $t=2$. Đạo hàm dương khi $t<2$ và âm khi $t>2$, nên đây là giá trị lớn nhất. Khi đó $C=40e^{-1}\approx14{,}7$.

b) Lấy đạo hàm của $\dfrac{dC}{dt}=20e^{-0{,}5t}-10te^{-0{,}5t}$ một lần nữa:
$$\frac{d^2C}{dt^2}=-10e^{-0{,}5t}-10e^{-0{,}5t}+5te^{-0{,}5t}=5(t-4)e^{-0{,}5t}.$$

Biểu thức này bằng $0$ khi $t=4$; nó âm khi $t<4$ và dương khi $t>4$. Do đó $\dfrac{dC}{dt}$ nhỏ nhất tại $t=4$, khi đó $\dfrac{dC}{dt}=20e^{-2}(1-2)\approx-2{,}71$.

Vậy nồng độ cao nhất khoảng $14,7$ mg mỗi lít sau $2$ giờ, và nồng độ giảm nhanh nhất vào thời điểm $4$ giờ sau khi uống thuốc.

**Đáp số.** a) $t=2$ giờ, $C\approx14{,}7$ mg/l; b) $t=4$ giờ.
:::

:::exercise Thử thách: tiếp tuyến nằm ngang
Cho đường cong $x^2-xy+y^2=12$. Tìm toạ độ các điểm trên đường cong mà tại đó tiếp tuyến song song với trục $Ox$. [6 marks]

::hint
**Kiến thức:** đạo hàm của hàm ẩn; tiếp tuyến nằm ngang nghĩa là $\dfrac{dy}{dx}=0$, tức là tử số bằng $0$.

**Gợi ý các bước:**
1. Tính $\dfrac{dy}{dx}$ theo $x$ và $y$.
2. Tử số cho một hệ thức giữa $y$ và $x$.
3. Thay hệ thức đó vào phương trình đường cong.

::solution
Lấy đạo hàm hàm ẩn:
$$2x-\left(y+x\frac{dy}{dx}\right)+2y\frac{dy}{dx}=0\quad\Rightarrow\quad\frac{dy}{dx}(2y-x)=y-2x\quad\Rightarrow\quad\frac{dy}{dx}=\frac{y-2x}{2y-x}.$$

Tiếp tuyến song song với trục $Ox$ khi $\dfrac{dy}{dx}=0$, tức là $y=2x$ (với $2y-x\neq0$).

Thay $y=2x$ vào phương trình đường cong:
$$x^2-2x^2+4x^2=12\iff3x^2=12\iff x=2\ \text{hoặc}\ x=-2.$$

Suy ra $y=4$ hoặc $y=-4$. Tại các điểm này $2y-x$ bằng $6$ và $-6$, khác $0$.

Vậy tiếp tuyến song song với trục $Ox$ tại $(2; 4)$ và $(-2; -4)$.

**Đáp số.** $(2; 4)$ và $(-2; -4)$.
:::

:::quiz
::mc NB
Đạo hàm $\dfrac{d}{dx}(\sin3x)$ bằng
A. $\cos3x$
B. $-3\cos3x$
C. $3\cos3x$
D. $3\sin3x$
::key C
Theo quy tắc hàm hợp, đạo hàm bên trong là $3$ nhân với $\cos3x$. Phương án A quên số $3$; phương án B lấy nhầm dấu của đạo hàm hàm côsin.

::mc TH
Đạo hàm $\dfrac{d}{dx}\big(\ln(2x)\big)$ bằng
A. $\dfrac1x$
B. $\dfrac{1}{2x}$
C. $\dfrac2x$
D. $\ln2$
::key A
$\ln(2x)=\ln2+\ln x$, nên đạo hàm là $\dfrac1x$. Phương án B quên nhân với đạo hàm bên trong là $2$.

::mc TH
Hệ số góc của đường cong $y=x^2\sin x$ tại $x=\pi$ bằng
A. $2\pi$
B. $\pi^2$
C. $0$
D. $-\pi^2$
::key D
$\dfrac{dy}{dx}=2x\sin x+x^2\cos x$; tại $x=\pi$ giá trị là $0+\pi^2(-1)=-\pi^2$. Phương án B quên rằng $\cos\pi=-1$.

::mc VD
Với đường cong $y^2=4x$, hệ số góc tại điểm $(1; 2)$ bằng
A. $2$
B. $1$
C. $4$
D. $\dfrac12$
::key B
$2y\dfrac{dy}{dx}=4$, nên $\dfrac{dy}{dx}=\dfrac2y=1$ tại $y=2$. Phương án A quên chia cho $y$.

::tf TH TH VD VD
Cho đường cong $y=x^3-6x^2$. Xét tính đúng sai của các mệnh đề sau:
a) $\dfrac{dy}{dx}=3x^2-6x$.
b) Đường cong có điểm dừng tại $x=0$ và $x=4$.
c) Điểm $(4; -32)$ là điểm cực tiểu.
d) Đường cong có điểm uốn tại $(2; -16)$.
::key F T T T
$\dfrac{dy}{dx}=3x^2-12x=3x(x-4)$, nên a) sai và b) đúng. c) Đúng: $\dfrac{d^2y}{dx^2}=6x-12=12>0$ tại $x=4$, và $y=64-96=-32$. d) Đúng: $6x-12$ đổi dấu tại $x=2$, và $y=8-24=-16$.

::sa VD
Bán kính một hình tròn tăng $0,5$ cm mỗi giây. Tính tốc độ tăng diện tích, theo cm² mỗi giây, khi bán kính bằng $4$ cm (làm tròn kết quả đến hàng phần mười).
::key 12,6
$\dfrac{dA}{dt}=2\pi r\dfrac{dr}{dt}=2\pi\cdot4\cdot0{,}5=4\pi\approx12{,}6$.

::sa TH
Tính hệ số góc của đường cong $y=e^{2x}$ tại điểm có hoành độ $x=\ln3$.
::key 18
$\dfrac{dy}{dx}=2e^{2x}=2e^{2\ln3}=2\cdot9=18$.
:::
