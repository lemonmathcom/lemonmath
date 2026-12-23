---
title: Tích phân
description: Hiểu tích phân qua diện tích dưới đồ thị, tính tích phân bằng công thức Newton – Leibniz, dùng các tính chất, xử lí dấu giá trị tuyệt đối.
minutes: 22
---

:::goals
- Hiểu ý nghĩa của tích phân qua diện tích dưới đồ thị và quãng đường đi được.
- Tính tích phân bằng công thức $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$.
- Dùng các tính chất: hằng số nhân, tổng, đổi cận và cộng hai đoạn liền nhau.
- Tính tích phân chứa dấu giá trị tuyệt đối và tích phân của hàm dạng $f(ax+b)$.
:::

Một chiếc xe máy tăng tốc trong $3$ giây. Vận tốc sau $t$ giây là $v(t)=t^2+2$ (m/s): lúc đầu $2$ m/s, sau $1$ giây $3$ m/s, sau $2$ giây $6$ m/s, sau $3$ giây $11$ m/s. Trong $3$ giây đó xe đi được bao nhiêu mét?

Nếu lấy trung bình vận tốc đầu và cuối rồi nhân với thời gian, bạn sẽ được $\dfrac{2+11}{2}\cdot3=19{,}5$ m. Hãy so sánh mức tăng vận tốc trong từng giây. Vận tốc tăng ngày càng nhanh, nên cách tính dành cho chuyển động có gia tốc không đổi này không cho ta quãng đường chính xác.

Bài toán "cộng dồn một đại lượng thay đổi liên tục" có từ thời Archimedes, khi ông tính diện tích hình giới hạn bởi một parabol bằng cách chia nhỏ hình ấy. Phải đến nửa sau thế kỉ XVII, Isaac Newton và Gottfried Wilhelm Leibniz, độc lập với nhau, mới tìm ra con đường ngắn: dùng nguyên hàm (theo MacTutor History of Mathematics, Đại học St Andrews). Ta sẽ đi lại con đường ấy, bắt đầu từ chiếc xe máy.

## Diện tích dưới đồ thị

### Khám phá: chia nhỏ thời gian

Khi xe đi với vận tốc dương không đổi, quãng đường bằng vận tốc nhân với thời gian. Trên đồ thị vận tốc theo thời gian, tích ấy là diện tích một hình chữ nhật. Bây giờ, bạn thử chia khoảng thời gian $[0; 3]$ thành nhiều đoạn ngắn để có thể coi vận tốc gần như không đổi trên từng đoạn.

Với các đoạn dài $1$ giây, lấy vận tốc ở đầu mỗi đoạn ta được một ước lượng thiếu, lấy ở cuối mỗi đoạn được một ước lượng thừa:

$$1\cdot(2+3+6)=11,\qquad 1\cdot(3+6+11)=20.$$

| Độ dài mỗi đoạn | $1$ | $0{,}5$ | $0{,}1$ |
|---|---|---|---|
| Ước lượng thiếu | $11$ | $12{,}875$ | $14{,}555$ |
| Ước lượng thừa | $20$ | $17{,}375$ | $15{,}455$ |

Hai ước lượng kẹp lại gần một số, đó là $15$. Chia đoạn càng nhỏ, hai ước lượng càng sát nhau. Số này chính là **diện tích hình phẳng** dưới đồ thị $v(t)$ từ $t=0$ đến $t=3$.

:::graph Quãng đường là diện tích dưới đồ thị $v(t)=t^2+2$
alt: Đồ thị parabol v bằng t bình phương cộng 2 trên đoạn từ 0 đến 3, phần dưới đồ thị và trên trục hoành được tô màu
x: -0.5..4
y: -1..12
plot: x^2 + 2 ; -0.5..3.3
fill: x^2 + 2 ; 0 ; 0..3
vline: 3 ; dashed
point: (3, 11) "(3; 11)" left
:::

Điều bất ngờ là: nếu $S(t)=\dfrac{t^3}{3}+2t$ là một nguyên hàm của $v(t)$ thì $S(3)-S(0)=9+6-0=15$, đúng bằng con số trên. Đây không phải trùng hợp.

**Vì sao?** Gọi $A(t)$ là diện tích dưới đồ thị từ $0$ đến $t$. Khi $t$ tăng thêm một lượng nhỏ $h$, diện tích tăng thêm một dải hẹp gần như hình chữ nhật, cao $v(t)$, rộng $h$, nên $A(t+h)-A(t)\approx v(t)\cdot h$. Chia cho $h$ rồi cho $h\to0$, ta được $A'(t)=v(t)$: hàm diện tích là một nguyên hàm của $v$. Vì vậy diện tích, tức quãng đường, tính được bằng hiệu hai giá trị của một nguyên hàm.

## Định nghĩa tích phân

:::definition Tích phân
Cho hàm số $f(x)$ liên tục trên đoạn $[a; b]$ và $F(x)$ là một nguyên hàm của $f(x)$ trên đoạn đó. Hiệu $F(b)-F(a)$ gọi là **tích phân** từ $a$ đến $b$ của $f(x)$, kí hiệu
$$\int_a^b f(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a).$$
Số $a$ là **cận dưới**, $b$ là **cận trên**. Ta quy ước $\displaystyle\int_a^a f(x)\,dx=0$ và $\displaystyle\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$.
:::

Kết quả không phụ thuộc nguyên hàm được chọn: thay $F$ bằng $F+C$ thì $(F(b)+C)-(F(a)+C)=F(b)-F(a)$. Tích phân cũng không phụ thuộc tên biến: $\displaystyle\int_a^b f(x)\,dx=\int_a^b f(t)\,dt$.

**Hiểu sâu hơn.** Kí hiệu $\displaystyle\int$ do Leibniz đưa ra; đó là chữ S kéo dài, chữ cái đầu của *summa* (tổng) trong tiếng Latin (theo MacTutor). Kí hiệu nhắc ta rằng tích phân là "tổng của rất nhiều phần nhỏ $f(x)\,dx$". Khác với nguyên hàm (một họ hàm số), tích phân là **một số**.

**Kết nối.** Bài này dùng nguyên hàm (bài trước) và giới hạn (lớp 11). Ở bài sau, tích phân sẽ tính diện tích hình phẳng và thể tích vật thể; trong vật lí, nó tính quãng đường từ vận tốc và công từ lực.

:::theorem Ý nghĩa hình học
Nếu $f$ liên tục và không âm trên $[a; b]$ thì $\displaystyle\int_a^b f(x)\,dx$ là diện tích hình phẳng giới hạn bởi đồ thị $y=f(x)$, trục hoành và hai đường thẳng $x=a$, $x=b$.
:::

**Vì sao đúng?** Gọi $S(x)$ là diện tích phần dưới đồ thị từ $a$ đến $x$. Khi $x$ tăng thêm một lượng nhỏ $h$, diện tích tăng thêm một dải hẹp gần như hình chữ nhật, nên $S(x+h)-S(x)\approx f(x)\cdot h$. Chia cho $h$ rồi cho $h\to0$, ta được $S'(x)=f(x)$, tức $S$ là một nguyên hàm của $f$ với $S(a)=0$. Vậy diện tích cần tìm là $S(b)=S(b)-S(a)=F(b)-F(a)$.

:::example Tích phân của một đa thức
Tính $\displaystyle\int_1^2(3x^2-2x+1)\,dx$.

**Lời giải.** Một nguyên hàm của $3x^2-2x+1$ là $x^3-x^2+x$. Do đó

$$\int_1^2(3x^2-2x+1)\,dx=\Big[x^3-x^2+x\Big]_1^2=(8-4+2)-(1-1+1)=6-1=5.$$

Vậy tích phân bằng $5$.
:::

Bạn có thể bỏ qua giá trị của nguyên hàm tại cận dưới không? Hãy tính thử trong ví dụ lượng giác sau. Giá trị ấy không phải lúc nào cũng bằng $0$.

:::example Hàm lượng giác
Tính $\displaystyle\int_0^{\frac{\pi}{2}}(2\cos x-\sin x)\,dx$.

**Lời giải.** Một nguyên hàm của $2\cos x-\sin x$ là $2\sin x+\cos x$. Do đó (chú ý $\cos0=1$ nên giá trị tại cận dưới khác $0$)

$$\Big[2\sin x+\cos x\Big]_0^{\frac{\pi}{2}}=(2\cdot1+0)-(0+1)=1.$$

Vậy tích phân bằng $1$.
:::

## Tính chất của tích phân

:::theorem Tính chất
Cho $f$, $g$ liên tục trên một khoảng chứa $a$, $b$, $c$ và $k$ là hằng số. Khi đó
- $\displaystyle\int_a^b kf(x)\,dx=k\int_a^b f(x)\,dx$;
- $\displaystyle\int_a^b\big(f(x)\pm g(x)\big)\,dx=\int_a^b f(x)\,dx\pm\int_a^b g(x)\,dx$;
- $\displaystyle\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx$.
:::

Hai tính chất đầu đến từ tính chất của nguyên hàm. Tính chất thứ ba đúng vì $\big(F(c)-F(a)\big)+\big(F(b)-F(c)\big)=F(b)-F(a)$; về hình học, ta cắt một miền thành hai mảnh.

:::example Dùng tính chất khi không biết hàm số
Biết $\displaystyle\int_0^2 f(x)\,dx=3$, $\displaystyle\int_2^5 f(x)\,dx=-1$ và $\displaystyle\int_0^5 g(x)\,dx=4$. Tính $\displaystyle\int_0^5\big(2f(x)-3g(x)\big)\,dx$ và $\displaystyle\int_5^0 f(x)\,dx$.

**Lời giải.** Theo tính chất cộng đoạn tích phân, ta có

$$\int_0^5 f(x)\,dx=3+(-1)=2.$$

Theo tính chất tuyến tính của tích phân, ta có

$$\int_0^5\big(2f(x)-3g(x)\big)\,dx=2\cdot2-3\cdot4=-8.$$

Vì đổi chỗ hai cận thì tích phân đổi dấu nên $\displaystyle\int_5^0 f(x)\,dx=-2$.

Vậy $\displaystyle\int_0^5\big(2f(x)-3g(x)\big)\,dx=-8$ và $\displaystyle\int_5^0 f(x)\,dx=-2$.
:::

Gặp dấu giá trị tuyệt đối, bạn đừng tìm cách mang nó ra ngoài. Hãy tìm chỗ biểu thức đổi dấu, rồi tách đoạn bằng tính chất thứ ba để bỏ dấu trên từng đoạn.

:::example Tích phân chứa dấu giá trị tuyệt đối
Tính $\displaystyle\int_0^2\lvert x^2-1\rvert\,dx$.

**Lời giải.** Trên $[0; 2]$, $x^2-1$ đổi dấu tại $x=1$: âm trên $[0; 1)$, dương trên $(1; 2]$. Bỏ dấu giá trị tuyệt đối trên từng đoạn, ta có

$$\begin{aligned}
\int_0^2\lvert x^2-1\rvert\,dx&=\int_0^1(1-x^2)\,dx+\int_1^2(x^2-1)\,dx\\
&=\Big[x-\frac{x^3}{3}\Big]_0^1+\Big[\frac{x^3}{3}-x\Big]_1^2=\frac23+\left(\frac23+\frac23\right)=2.
\end{aligned}$$

Vậy tích phân bằng $2$, và đó là tổng diện tích hai phần tô màu ở hình dưới.
:::

:::graph Đồ thị $y=\lvert x^2-1\rvert$ trên $[0; 2]$
alt: Đồ thị y bằng trị tuyệt đối của x bình phương trừ 1, chạm trục hoành tại x bằng 1; hai phần dưới đồ thị từ 0 đến 1 và từ 1 đến 2 được tô màu
x: -0.5..2.5
y: -0.5..3.5
plot: abs(x^2 - 1) ; -0.5..2.2
fill: abs(x^2 - 1) ; 0 ; 0..2
vline: 2 ; dashed
point: (1, 0) "1" below
:::

## Hàm dạng $f(ax+b)$

Nếu $F$ là một nguyên hàm của $f$ thì theo quy tắc đạo hàm hàm hợp (lớp 11), $\big(F(ax+b)\big)'=a\,f(ax+b)$. Chia cho $a$ ta được quy tắc:

$$\int f(ax+b)\,dx=\frac1a F(ax+b)+C\qquad(a\neq0).$$

Chẳng hạn $\displaystyle\int\cos 2x\,dx=\frac12\sin2x+C$ và $\displaystyle\int e^{3x}dx=\frac13e^{3x}+C$. Đây là trường hợp đơn giản nhất của phương pháp đổi biến $u=ax+b$.

:::example Đổi biến $u=ax+b$
Tính $\displaystyle\int_0^1(2x+1)^3\,dx$.

**Lời giải.** Đặt $u=2x+1$. Vì nguyên hàm của $u^3$ là $\dfrac{u^4}{4}$ nên theo quy tắc trên (thêm thừa số $\dfrac12$), ta có

$$\int_0^1(2x+1)^3\,dx=\Big[\frac{(2x+1)^4}{8}\Big]_0^1=\frac{81}{8}-\frac18=10.$$

**Kiểm tra.** Khai triển $(2x+1)^3=8x^3+12x^2+6x+1$, nguyên hàm $2x^4+4x^3+3x^2+x$, thay cận được $2+4+3+1=10$.

Vậy tích phân bằng $10$.
:::

## Trở lại chiếc xe máy

:::example Quãng đường của xe máy
Xe máy có vận tốc $v(t)=t^2+2$ (m/s). Tính quãng đường xe đi được trong $3$ giây đầu.

**Lời giải.** Vì vận tốc luôn dương nên quãng đường bằng tích phân của vận tốc trên đoạn $[0; 3]$:

$$\int_0^3(t^2+2)\,dt=\Big[\frac{t^3}{3}+2t\Big]_0^3=9+6=15.$$

Vậy xe đi được $15$ m, không phải $19{,}5$ m như cách đoán bằng trung bình.

**Nhìn lại.** Vì sao cách đoán bằng trung bình cho kết quả lớn hơn? Vận tốc trung bình thật sự là $\dfrac{15}{3}=5$ m/s, nhỏ hơn $\dfrac{2+11}{2}=6{,}5$ m/s, vì vận tốc tăng chậm lúc đầu và tăng nhanh về cuối: phần lớn thời gian xe chạy chậm hơn $6{,}5$ m/s. Cách lấy trung bình hai đầu chỉ đúng khi đồ thị vận tốc là một đường thẳng.
:::

:::warning Những sai lầm thường gặp
- **Trừ ngược.** **Dòng sai** $\displaystyle\int_1^2(3x^2-2x+1)\,dx=F(1)-F(2)=-5$. **Vì sao?** Định nghĩa là $F(\text{cận trên})-F(\text{cận dưới})$. **Sửa lại** $F(2)-F(1)=5$.
- **Coi giá trị tại cận dưới bằng $0$.** **Dòng sai** $\displaystyle\int_0^{\frac{\pi}{2}}\sin x\,dx=-\cos\frac{\pi}{2}=0$. **Vì sao?** $-\cos0=-1\neq0$. **Sửa lại** $\Big[-\cos x\Big]_0^{\frac{\pi}{2}}=0-(-1)=1$.
- **Đưa dấu giá trị tuyệt đối ra ngoài.** **Dòng sai** $\displaystyle\int_0^2\lvert x^2-1\rvert\,dx=\left\lvert\int_0^2(x^2-1)\,dx\right\rvert=\frac23$. **Vì sao?** Phần âm và phần dương bù trừ nhau trong tích phân bên trong. **Sửa lại** Tách tại $x=1$, được $2$.
- **Quên thừa số $\dfrac1a$.** **Dòng sai** $\displaystyle\int_0^1(2x+1)^3dx=\Big[\frac{(2x+1)^4}{4}\Big]_0^1=20$. **Vì sao?** Đạo hàm của $\dfrac{(2x+1)^4}{4}$ là $2(2x+1)^3$. **Sửa lại** Chia thêm cho $2$, được $10$.

Lỗi thứ ba là chỗ dễ sai nhất trong cả bài. Khi gặp dấu giá trị tuyệt đối, bạn nhớ: tách đoạn trước, tính sau.
:::

Bạn hãy nhập đáp án vào ô bên dưới rồi bấm **Kiểm tra**. Hệ thống chấm theo giá trị nên bạn có thể viết đáp án dưới các dạng tương đương. Để nhập phân số hoặc luỹ thừa như trên giấy, hãy mở **Bàn phím toán**.

:::answer Tích phân của đa thức
Tính $\displaystyle\int_0^2(3x^2-2x+1)\,\mathrm dx$.
::key 6
::solution
Một nguyên hàm của $3x^2-2x+1$ là $F(x)=x^3-x^2+x$. Theo công thức Newton – Leibniz:
$$\int_0^2(3x^2-2x+1)\,\mathrm dx=F(2)-F(0)=(8-4+2)-0=6.$$
:::

:::answer Tích phân của hàm $\dfrac1x$
Tính $\displaystyle\int_1^{\mathrm e}\frac2x\,\mathrm dx$.
::key 2
::solution
Trên đoạn $[1;\mathrm e]$ ta có $x>0$, nên một nguyên hàm của $\dfrac2x$ là $2\ln x$. Do đó
$$\int_1^{\mathrm e}\frac2x\,\mathrm dx=2\ln\mathrm e-2\ln1=2\cdot1-2\cdot0=2.$$
:::

## Thuật ngữ

:::terms
- tích phân | definite integral
- cận dưới, cận trên | lower limit, upper limit
- công thức Newton – Leibniz | fundamental theorem of calculus
- hàm dưới dấu tích phân | integrand
- diện tích dưới đồ thị | area under the graph
- tổng xấp xỉ diện tích | approximating sum (Riemann sum)
- đổi biến | substitution
- giá trị tuyệt đối | absolute value
:::

## Tóm tắt

- $\displaystyle\int_a^b f(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$, với $F$ là một nguyên hàm bất kì của $f$.
- $f\ge0$ thì tích phân là diện tích dưới đồ thị; vận tốc dương thì tích phân là quãng đường.
- $\displaystyle\int_a^a=0$, $\displaystyle\int_b^a=-\int_a^b$, $\displaystyle\int_a^b=\int_a^c+\int_c^b$; hằng số nhân và tổng tách được.
- Có dấu giá trị tuyệt đối: tìm chỗ đổi dấu, tách đoạn, bỏ dấu trên từng đoạn.
- $\displaystyle\int f(ax+b)\,dx=\frac1aF(ax+b)+C$.

Trong bài xe máy, vận tốc luôn dương nên diện tích dưới đồ thị vận tốc cho ta quãng đường xe đi được. Để tính tích phân xác định, hãy chọn một nguyên hàm rồi lấy giá trị của nó tại cận trên trừ đi giá trị tại cận dưới.

## Luyện tập

**Gợi ý cho bài đầu.** Bạn hãy viết riêng hai giá trị của nguyên hàm ở hai cận. Giá trị nào đứng trước dấu trừ?

:::exercise
Tính $\displaystyle\int_0^2(x^3-2x+3)\,dx$.

::hint
**Kiến thức:** $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$.

**Gợi ý các bước:**
1. Tìm một nguyên hàm $F(x)=\dfrac{x^4}{4}-x^2+3x$.
2. Tính $F(2)-F(0)$.

::solution
Một nguyên hàm của $f(x)=x^3-2x+3$ là $F(x)=\dfrac{x^4}{4}-x^2+3x$. Áp dụng công thức Newton–Leibniz $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$, ta có
$$\begin{aligned}\int_0^2(x^3-2x+3)\,dx&=\left[\frac{x^4}{4}-x^2+3x\right]_0^2\\&=\left(\frac{2^4}{4}-2^2+3\cdot2\right)-0\\&=(4-4+6)-0=6.\end{aligned}$$

Vậy tích phân bằng $6$.

**Đáp số.** $6$.
:::

:::exercise
Tính $\displaystyle\int_1^4\left(\sqrt x-\frac{1}{x^2}\right)dx$.

::hint
**Kiến thức:** $\sqrt x=x^{\frac12}$ có nguyên hàm $\dfrac23x\sqrt x$; $x^{-2}$ có nguyên hàm $-\dfrac1x$.

**Gợi ý các bước:**
1. Viết một nguyên hàm $F(x)=\dfrac23x\sqrt x+\dfrac1x$.
2. Tính $F(4)-F(1)$, cẩn thận với phân số.

::solution
Ta viết $\sqrt x=x^{\frac12}$ và $\dfrac{1}{x^2}=x^{-2}$. Một nguyên hàm của $\sqrt x-\dfrac{1}{x^2}$ là
$$F(x)=\frac{x^{\frac32}}{\frac32}-\frac{x^{-1}}{-1}=\frac23x\sqrt x+\frac1x.$$

Ta có $F(4)=\dfrac23\cdot4\cdot2+\dfrac14=\dfrac{16}{3}+\dfrac14$ và $F(1)=\dfrac23+1$.

Theo công thức Newton–Leibniz,
$$\int_1^4\left(\sqrt x-\frac{1}{x^2}\right)dx=F(4)-F(1)=\frac{16}{3}+\frac14-\frac23-1=\frac{14}{3}-\frac34=\frac{56-9}{12}=\frac{47}{12}.$$

Vậy tích phân bằng $\dfrac{47}{12}$.

**Đáp số.** $\dfrac{47}{12}$.
:::

:::exercise
Tính $\displaystyle\int_0^{\pi}(\sin x+2)\,dx$.

::hint
**Kiến thức:** nguyên hàm của $\sin x$ là $-\cos x$; $\cos\pi=-1$, $\cos0=1$.

**Gợi ý các bước:**
1. Viết $F(x)=-\cos x+2x$.
2. Tính $F(\pi)-F(0)$.

::solution
Vì $(-\cos x)'=\sin x$ và $(2x)'=2$ nên một nguyên hàm của $\sin x+2$ là $F(x)=-\cos x+2x$.

Ta có $F(\pi)=-\cos\pi+2\pi=1+2\pi$ và $F(0)=-\cos0+0=-1$.

Theo công thức Newton–Leibniz,
$$\int_0^{\pi}(\sin x+2)\,dx=F(\pi)-F(0)=1+2\pi-(-1)=2+2\pi.$$

Vậy tích phân bằng $2+2\pi$.

**Đáp số.** $2+2\pi$.
:::

:::exercise
Biết $\displaystyle\int_1^3 f(x)\,dx=5$ và $\displaystyle\int_1^3 g(x)\,dx=-2$. Tính $\displaystyle\int_1^3\big(3f(x)-2g(x)+x\big)\,dx$.

::hint
**Kiến thức:** tách tổng, đưa hằng số ra ngoài dấu tích phân.

**Gợi ý các bước:**
1. Viết thành $3\cdot5-2\cdot(-2)+\displaystyle\int_1^3x\,dx$.
2. Tính $\displaystyle\int_1^3x\,dx$.

::solution
Trước hết, tính tích phân của $x$:
$$\int_1^3x\,dx=\left[\frac{x^2}{2}\right]_1^3=\frac92-\frac12=4.$$

Theo tính chất tuyến tính của tích phân,
$$\int_1^3\big(3f(x)-2g(x)+x\big)\,dx=3\int_1^3f(x)\,dx-2\int_1^3g(x)\,dx+\int_1^3x\,dx.$$

Thay $\displaystyle\int_1^3f(x)\,dx=5$, $\displaystyle\int_1^3g(x)\,dx=-2$ và $\displaystyle\int_1^3x\,dx=4$, ta được
$$3\cdot5-2\cdot(-2)+4=15+4+4=23.$$

Vậy tích phân cần tính bằng $23$.

**Đáp số.** $23$.
:::

:::exercise
Cho tích phân $I=\displaystyle\int_0^3\lvert x-2\rvert\,dx$. Xét tính đúng sai của các mệnh đề sau:

a) Trên đoạn $[0; 2]$, $\lvert x-2\rvert=2-x$.

b) $I=\left\lvert\displaystyle\int_0^3(x-2)\,dx\right\rvert=\dfrac32$.

c) $I=\dfrac52$.

d) $\displaystyle\int_3^0\lvert x-2\rvert\,dx=\dfrac52$.

::hint
**Kiến thức:** tách đoạn tại chỗ $x-2$ đổi dấu; đổi cận thì đổi dấu.

**Gợi ý các bước:**
1. Xét dấu $x-2$ trên $[0; 2]$ và $[2; 3]$.
2. Tính hai tích phân con rồi cộng.

::solution
Ta có $x-2=0\iff x=2$, nên dấu của $x-2$ đổi tại $x=2$.

a) **Đúng.** Với $x\in[0; 2]$ thì $x\le2$, suy ra $x-2\le0$. Do đó $\lvert x-2\rvert=-(x-2)=2-x$.

b) **Sai.** Ta có $\displaystyle\int_0^3(x-2)\,dx=\left[\frac{x^2}{2}-2x\right]_0^3=\frac92-6=-\frac32$, nên $\left\lvert\displaystyle\int_0^3(x-2)\,dx\right\rvert=\dfrac32$. Tuy nhiên, theo ý c) ta có $I=\dfrac52\neq\dfrac32$. Vậy không thể đưa dấu giá trị tuyệt đối ra ngoài dấu tích phân.

c) **Đúng.** Tách đoạn $[0; 3]$ tại $x=2$: trên $[0; 2]$ ta có $\lvert x-2\rvert=2-x$, trên $[2; 3]$ ta có $\lvert x-2\rvert=x-2$. Do đó
$$I=\int_0^2(2-x)\,dx+\int_2^3(x-2)\,dx=\left[2x-\frac{x^2}{2}\right]_0^2+\left[\frac{x^2}{2}-2x\right]_2^3=2+\frac12=\frac52.$$

d) **Sai.** Đổi chỗ hai cận thì tích phân đổi dấu, nên
$$\int_3^0\lvert x-2\rvert\,dx=-\int_0^3\lvert x-2\rvert\,dx=-\frac52.$$
Giá trị này khác $\dfrac52$.

Vậy các mệnh đề a), c) đúng; các mệnh đề b), d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

:::exercise
Tính $\displaystyle\int_0^1(3x+1)^2\,dx$.

::hint
**Kiến thức:** $\displaystyle\int f(ax+b)\,dx=\frac1aF(ax+b)+C$, ở đây $a=3$.

**Gợi ý các bước:**
1. Một nguyên hàm là $\dfrac{(3x+1)^3}{9}$.
2. Thay cận $1$ và $0$.

::solution
Vì $\big((3x+1)^3\big)'=3(3x+1)^2\cdot3=9(3x+1)^2$ nên một nguyên hàm của $(3x+1)^2$ là $F(x)=\dfrac{(3x+1)^3}{9}$.

Theo công thức Newton–Leibniz,
$$\int_0^1(3x+1)^2\,dx=\left[\frac{(3x+1)^3}{9}\right]_0^1=\frac{4^3}{9}-\frac{1^3}{9}=\frac{64}{9}-\frac19=\frac{63}{9}=7.$$

Vậy tích phân bằng $7$.

**Đáp số.** $7$.
:::

:::exercise
Nước chảy vào một bể với tốc độ $r(t)=40-2t$ (lít/phút), $0\le t\le10$. Tính lượng nước chảy vào bể trong $10$ phút đầu.

::hint
**Kiến thức:** lượng nước chảy vào từ $t=a$ đến $t=b$ là $\displaystyle\int_a^b r(t)\,dt$ (tốc độ không âm).

**Gợi ý các bước:**
1. Viết $\displaystyle\int_0^{10}(40-2t)\,dt$.
2. Tính bằng nguyên hàm $40t-t^2$.

::solution
Lượng nước chảy vào bể bằng tích phân của tốc độ chảy: $\displaystyle\int_0^{10}(40-2t)\,dt=\Big[40t-t^2\Big]_0^{10}=400-100=300$.

Vậy trong $10$ phút đầu có $300$ lít nước chảy vào bể.

**Đáp số.** $300$ lít.
:::

:::exercise Ôn tập
Cho $F(x)$ là một nguyên hàm của $f(x)$ trên $\mathbb{R}$ với $F(1)=2$ và $F(4)=7$. Tính $\displaystyle\int_1^4 f(x)\,dx$ và $\displaystyle\int_1^4\big(2f(x)+1\big)\,dx$.

::hint
**Kiến thức:** định nghĩa tích phân qua nguyên hàm (xem [nguyên hàm](lesson:antiderivatives)).

**Gợi ý các bước:**
1. $\displaystyle\int_1^4f(x)\,dx=F(4)-F(1)$.
2. Tách tổng; $\displaystyle\int_1^41\,dx=3$.

::solution
Vì $F(x)$ là một nguyên hàm của $f(x)$ trên $\mathbb{R}$ nên theo công thức Newton–Leibniz,
$$\int_1^4f(x)\,dx=F(4)-F(1)=7-2=5.$$

Ta có $\displaystyle\int_1^4 1\,dx=\big[x\big]_1^4=4-1=3$.

Theo tính chất tuyến tính,
$$\int_1^4\big(2f(x)+1\big)\,dx=2\int_1^4f(x)\,dx+\int_1^41\,dx=2\cdot5+3=13.$$

Vậy hai tích phân lần lượt bằng $5$ và $13$.

**Đáp số.** $5$ và $13$.
:::

:::exercise Ôn tập
Tính $\displaystyle\int_0^{\ln3}e^x\,dx$ và $\displaystyle\int_1^2 2^x\,dx$ (kết quả của tích phân thứ hai làm tròn đến hàng phần trăm).

::hint
**Kiến thức:** $e^{\ln a}=a$ (lôgarit, lớp 11); nguyên hàm của $2^x$ là $\dfrac{2^x}{\ln2}$.

**Gợi ý các bước:**
1. $\Big[e^x\Big]_0^{\ln3}=e^{\ln3}-e^0$.
2. $\Big[\dfrac{2^x}{\ln2}\Big]_1^2=\dfrac{4-2}{\ln2}$.

::solution
Tích phân thứ nhất: một nguyên hàm của $e^x$ là $e^x$, nên
$$\int_0^{\ln3}e^x\,dx=\Big[e^x\Big]_0^{\ln3}=e^{\ln3}-e^0=3-1=2.$$

Tích phân thứ hai: một nguyên hàm của $2^x$ là $\dfrac{2^x}{\ln2}$ (vì $\displaystyle\int a^x\,dx=\dfrac{a^x}{\ln a}+C$ với $a>0$, $a\ne1$), nên
$$\int_1^22^x\,dx=\left[\frac{2^x}{\ln2}\right]_1^2=\frac{2^2-2^1}{\ln2}=\frac{2}{\ln2}\approx2{,}885.$$

Làm tròn đến hàng phần trăm, ta được $\dfrac{2}{\ln2}\approx2{,}89$.

Vậy hai tích phân lần lượt bằng $2$ và khoảng $2{,}89$.

**Đáp số.** $2$ và $\dfrac{2}{\ln2}\approx2{,}89$.
:::

:::exercise Thử thách
Tính $\displaystyle\int_{-1}^2\lvert x^2-x\rvert\,dx$.

::hint
**Kiến thức:** $x^2-x=x(x-1)$ đổi dấu tại $0$ và $1$; dương ngoài hai nghiệm, âm ở giữa.

**Gợi ý các bước:**
1. Tách thành ba đoạn $[-1; 0]$, $[0; 1]$, $[1; 2]$.
2. Dùng nguyên hàm $G(x)=\dfrac{x^3}{3}-\dfrac{x^2}{2}$ cho từng đoạn, đổi dấu ở đoạn giữa.

::solution
Ta có $x^2-x\ge0$ trên $[-1; 0]$ và $[1; 2]$, $x^2-x\le0$ trên $[0; 1]$. Một nguyên hàm của $x^2-x$ là $G(x)=\dfrac{x^3}{3}-\dfrac{x^2}{2}$, với $G(-1)=-\dfrac56$, $G(0)=0$, $G(1)=-\dfrac16$, $G(2)=\dfrac23$. Ba phần: $G(0)-G(-1)=\dfrac56$; $-(G(1)-G(0))=\dfrac16$; $G(2)-G(1)=\dfrac56$. Vậy tích phân bằng $\dfrac56+\dfrac16+\dfrac56=\dfrac{11}{6}$.

**Đáp số.** $\dfrac{11}{6}$.
:::

## Kiểm tra mini

:::quiz
::mc TH
Tích phân $\displaystyle\int_1^2(2x+1)\,dx$ bằng
A. $6$.
B. $-4$.
C. $4$.
D. $2$.
::key C
Ta có $\displaystyle\int_1^2(2x+1)\,dx=\Big[x^2+x\Big]_1^2=6-2=4$. Phương án A quên trừ giá trị tại cận dưới, B trừ ngược, D tính $f(2)-f(1)$ thay vì dùng nguyên hàm.

::mc TH
Nếu $\displaystyle\int_0^5 f(x)\,dx=7$ và $\displaystyle\int_0^2 f(x)\,dx=3$ thì $\displaystyle\int_2^5 f(x)\,dx$ bằng
A. $10$.
B. $4$.
C. $-4$.
D. $-10$.
::key B
Vì $\displaystyle\int_0^5=\int_0^2+\int_2^5$ nên $\displaystyle\int_2^5 f(x)\,dx=7-3=4$. Phương án A cộng thay vì trừ, C và D sai dấu.

::mc TH
Tích phân $\displaystyle\int_0^{\pi}\sin x\,dx$ bằng
A. $-2$.
B. $1$.
C. $2$.
D. $0$.
::key C
Ta có $\displaystyle\int_0^{\pi}\sin x\,dx=\Big[-\cos x\Big]_0^{\pi}=-(-1)-(-1)=2$. Phương án A dùng nhầm nguyên hàm $\cos x$, B coi giá trị tại cận dưới bằng $0$, D là kết quả của $\cos x$ trên $[0; \pi]$.

::mc TH
Tích phân $\displaystyle\int_0^1 e^{2x}\,dx$ bằng
A. $e^2-1$.
B. $\dfrac{e^2-1}{2}$.
C. $2(e^2-1)$.
D. $\dfrac{e^2}{2}$.
::key B
Một nguyên hàm của $e^{2x}$ là $\dfrac{e^{2x}}{2}$ nên tích phân bằng $\dfrac{e^2-e^0}{2}=\dfrac{e^2-1}{2}$. Phương án A quên thừa số $\dfrac12$, C nhân thay vì chia, D coi $e^0=0$.

::tf TH TH TH VD
Cho hàm số $f(x)=x^2-4x+3$. Xét tính đúng sai của các mệnh đề sau:
a) $\displaystyle\int_0^3 f(x)\,dx=0$.
b) $f(x)\le0$ với mọi $x\in[1; 3]$.
c) $\displaystyle\int_0^3\lvert f(x)\rvert\,dx=0$.
d) $\displaystyle\int_0^3\lvert f(x)\rvert\,dx=\dfrac83$.
::key Đ Đ S Đ
a) Đúng: ta có $\Big[\dfrac{x^3}{3}-2x^2+3x\Big]_0^3=9-18+9=0$. b) Đúng: vì $f$ có hai nghiệm $1$, $3$ và hệ số $a>0$ nên $f(x)\le0$ giữa hai nghiệm. c) Sai: tích phân của hàm không âm, không đồng nhất bằng $0$, thì dương. d) Đúng: ta có $\displaystyle\int_0^1 f=\frac43$ và $\displaystyle\int_1^3(-f)=\frac43$, do đó tổng bằng $\dfrac83$.

::sa VD
Một máy bơm khởi động dần; sau $t$ giờ, lưu lượng nước nó bơm được là $q(t)=t^3+3t^2$ (m³/giờ), $0\le t\le2$. Tính lượng nước (m³) máy bơm được trong $2$ giờ đầu.
::key 12
Lượng nước bằng $\displaystyle\int_0^2(t^3+3t^2)\,dt=\Big[\dfrac{t^4}{4}+t^3\Big]_0^2=4+8=12$. Vậy máy bơm được $12$ m³ nước.

::sa VD
Tính $\displaystyle\int_1^e\left(2x+\frac1x\right)dx$ (làm tròn kết quả đến hàng phần mười).
::key 7,4
Ta có $\displaystyle\int_1^e\left(2x+\frac1x\right)dx=\Big[x^2+\ln x\Big]_1^e=(e^2+1)-(1+0)=e^2\approx7{,}389$. Vậy kết quả làm tròn là $7{,}4$.

::sa VD
Điện thoại của Minh cạn sạch pin. Minh cắm sạc, sau $t$ phút pin được nạp với tốc độ $r(t)=2-0{,}02t$ (phần trăm/phút, $0\le t\le100$). Sau $60$ phút, Minh rút sạc để đi chơi. Lúc đó điện thoại có bao nhiêu phần trăm pin?
::key 84
Lượng pin đã nạp là $\displaystyle\int_0^{60}(2-0{,}02t)\,dt=\Big[2t-0{,}01t^2\Big]_0^{60}=120-36=84$ (phần trăm).
:::
