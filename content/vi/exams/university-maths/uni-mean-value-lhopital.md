---
title: Định lí giá trị trung bình và quy tắc L'Hôpital
description: Định lí Fermat, Rolle, Lagrange và Cauchy, cách dùng chúng để chứng minh nghiệm và bất đẳng thức, rồi quy tắc L'Hôpital cho mọi dạng vô định.
minutes: 50
---

:::goals
- Phát biểu và hiểu ý nghĩa hình học của các định lí Fermat, Rolle, Lagrange và Cauchy.
- Dùng định lí Rolle để chứng minh phương trình có nghiệm hoặc có đúng một nghiệm.
- Dùng định lí Lagrange để chứng minh bất đẳng thức.
- Tính giới hạn bằng quy tắc L'Hôpital cho các dạng $\frac00$, $\frac\infty\infty$, $0\cdot\infty$, $\infty-\infty$, $0^0$, $\infty^0$, $1^\infty$.
:::

Trên nhiều tuyến cao tốc, camera không đo tốc độ tại một điểm mà ghi giờ xe vào và giờ xe ra một đoạn đường dài. Nếu tốc độ trung bình vượt giới hạn, xe bị phạt, dù không ai "bắt quả tang" xe chạy nhanh ở chỗ nào. Lí lẽ đằng sau cách phạt ấy là một định lí toán học: nếu tốc độ trung bình là $120$ km/h thì phải có ít nhất một lúc đồng hồ tốc độ chỉ đúng $120$.

Định lí ấy là **định lí giá trị trung bình Lagrange**, và nó là sợi dây nối đạo hàm, một khái niệm tại một điểm, với hành vi của hàm số trên cả một khoảng. Nhờ nó, ta chứng minh được những điều trước giờ coi là hiển nhiên, chẳng hạn đạo hàm dương thì hàm đồng biến. Cuối bài là quy tắc L'Hôpital, một hệ quả của định lí Cauchy, giúp bạn tính những giới hạn mà bảng vô cùng bé chưa đủ sức.

:::note Bài này trong đề cương
Ứng với mục các định lí về hàm khả vi và quy tắc L'Hôpital trong chương 1 của học phần Giải tích I; ở MIT thuộc 18.01.
:::

## Cực trị và định lí Fermat

:::theorem Định lí Fermat
Nếu $f$ đạt cực trị địa phương tại điểm $c$ nằm trong một khoảng mở và $f$ khả vi tại $c$ thì $f'(c)=0$.
:::

Lí do rất trực quan: tại đỉnh một ngọn đồi, nếu tiếp tuyến còn dốc lên thì đi thêm một chút sẽ cao hơn, trái với giả thiết đó là đỉnh. Chiều ngược lại không đúng: $f(x)=x^3$ có $f'(0)=0$ nhưng $0$ không phải điểm cực trị.

## Ba định lí giá trị trung bình

:::theorem Rolle, Lagrange và Cauchy
Cho $f$, $g$ liên tục trên $[a; b]$ và khả vi trên $(a; b)$.
- **Rolle.** Nếu $f(a)=f(b)$ thì tồn tại $c\in(a; b)$ sao cho $f'(c)=0$.
- **Lagrange.** Tồn tại $c\in(a; b)$ sao cho $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
- **Cauchy.** Nếu $g'(x)\neq0$ trên $(a; b)$ thì tồn tại $c\in(a; b)$ sao cho $\dfrac{f'(c)}{g'(c)}=\dfrac{f(b)-f(a)}{g(b)-g(a)}$.
:::

Về hình học, Lagrange nói rằng có một điểm mà tiếp tuyến song song với dây cung nối hai đầu đồ thị. Rolle là trường hợp riêng khi dây cung nằm ngang. Cách chứng minh Lagrange cũng đi qua Rolle: hàm $\varphi(x)=f(x)-\dfrac{f(b)-f(a)}{b-a}(x-a)$ có $\varphi(a)=\varphi(b)$, nên $\varphi'(c)=0$ tại một điểm $c$ nào đó.

Từ Lagrange có ngay ba hệ quả dùng suốt cả năm học. Trên một khoảng: nếu $f'(x)=0$ thì $f$ là hằng số; nếu $f'(x)>0$ thì $f$ đồng biến; nếu $f'(x)<0$ thì $f$ nghịch biến. Chẳng hạn, với $x_1<x_2$ ta có $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$, và dấu của vế phải là dấu của $f'(c)$.

:::example Dùng Rolle chứng minh có nghiệm
Cho các số thực $a$, $b$, $c$. Chứng minh phương trình $4ax^3+3bx^2+2cx=a+b+c$ có ít nhất một nghiệm trong khoảng $(0; 1)$.

**Lời giải.** Vế trái trông như đạo hàm của một đa thức bậc bốn. Xét
$$F(x)=ax^4+bx^3+cx^2-(a+b+c)x.$$
$F$ là đa thức nên liên tục trên $[0; 1]$ và khả vi trên $(0; 1)$. Ta có $F(0)=0$ và $F(1)=a+b+c-(a+b+c)=0$.

Theo định lí Rolle, tồn tại $x_0\in(0; 1)$ sao cho $F'(x_0)=0$, tức là $4ax_0^3+3bx_0^2+2cx_0-(a+b+c)=0$.

Vậy phương trình có ít nhất một nghiệm trong $(0; 1)$. Mẹo chung: khi đề hỏi về nghiệm của một biểu thức "trông như đạo hàm", hãy tìm nguyên hàm của nó và áp dụng Rolle.
:::

:::example Dùng Lagrange chứng minh bất đẳng thức
Chứng minh rằng với mọi $x>0$, ta có $\dfrac{x}{1+x}<\ln(1+x)<x$.

**Lời giải.** Xét $f(t)=\ln(1+t)$ trên đoạn $[0; x]$. Hàm này liên tục và khả vi, với $f'(t)=\dfrac{1}{1+t}$. Theo định lí Lagrange, tồn tại $c\in(0; x)$ sao cho
$$\ln(1+x)-\ln1=\frac{1}{1+c}\cdot x,\quad\text{tức là}\quad\ln(1+x)=\frac{x}{1+c}.$$

Vì $0<c<x$ nên $1<1+c<1+x$, do đó $\dfrac{x}{1+x}<\dfrac{x}{1+c}<x$.

Vậy $\dfrac{x}{1+x}<\ln(1+x)<x$ với mọi $x>0$. Ta không cần biết $c$ bằng bao nhiêu, chỉ cần biết nó nằm ở đâu.
:::

:::example Camera đo tốc độ trung bình
Một ô tô đi qua điểm đầu của đoạn cao tốc dài $24$ km lúc $8$ giờ $00$ phút và qua điểm cuối lúc $8$ giờ $12$ phút. Giới hạn tốc độ là $100$ km/h. Chứng minh rằng có một thời điểm xe chạy đúng $120$ km/h.

**Lời giải.** Gọi $s(t)$ là quãng đường xe đã đi (km) sau $t$ giờ tính từ lúc $8$ giờ. Quãng đường biến đổi liên tục và có đạo hàm là vận tốc tức thời $v(t)=s'(t)$. Ta có $s(0)=0$ và $12$ phút bằng $0{,}2$ giờ, nên $s(0{,}2)=24$.

Theo định lí Lagrange trên $[0; 0{,}2]$, tồn tại $t_0\in(0; 0{,}2)$ sao cho
$$v(t_0)=\frac{s(0{,}2)-s(0)}{0{,}2-0}=\frac{24}{0{,}2}=120.$$

Vậy tại thời điểm $t_0$, xe chạy đúng $120$ km/h, vượt giới hạn $20$ km/h. Lời giải này cũng cho thấy vì sao không cần camera nào đứng đúng chỗ xe chạy nhanh.
:::

## Quy tắc L'Hôpital

:::theorem Quy tắc L'Hôpital
Giả sử $f$, $g$ khả vi trong một lân cận của $a$ (có thể trừ $a$), $g'(x)\neq0$ ở đó, và $\displaystyle\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=0$, hoặc cả hai cùng tiến tới $\pm\infty$. Nếu $\displaystyle\lim_{x\to a}\frac{f'(x)}{g'(x)}=L$ (hữu hạn hoặc vô cực) thì
$$\lim_{x\to a}\frac{f(x)}{g(x)}=L.$$
Kết quả vẫn đúng khi $x\to a^\pm$ hoặc $x\to\pm\infty$.
:::

Ý tưởng là dùng định lí Cauchy: với dạng $\frac00$, $\dfrac{f(x)}{g(x)}=\dfrac{f(x)-f(a)}{g(x)-g(a)}=\dfrac{f'(c)}{g'(c)}$ với $c$ nằm giữa $a$ và $x$, và khi $x\to a$ thì $c\to a$. Chú ý: ta đạo hàm riêng tử và riêng mẫu, **không** đạo hàm cả phân thức.

:::example Dạng $\frac00$ dùng L'Hôpital nhiều lần
Tính $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$.

**Lời giải.** Khi $x\to0$, tử và mẫu đều tiến tới $0$. Áp dụng quy tắc L'Hôpital:
$$\lim_{x\to0}\frac{x-\sin x}{x^3}=\lim_{x\to0}\frac{1-\cos x}{3x^2}.$$
Giới hạn mới vẫn có dạng $\frac00$. Khi $x\to0$, ta có $1-\cos x\sim\dfrac{x^2}{2}$, nên
$$\lim_{x\to0}\frac{1-\cos x}{3x^2}=\lim_{x\to0}\frac{x^2/2}{3x^2}=\frac16.$$

Vậy giới hạn bằng $\dfrac16$. Ở đây bảng tương đương không dùng ngay được, vì $x-\sin x$ là một hiệu; L'Hôpital mở đường, rồi bảng tương đương kết thúc nhanh.
:::

### Các dạng vô định khác

Các dạng còn lại đều đưa được về $\frac00$ hoặc $\frac\infty\infty$:
- $0\cdot\infty$: viết $uv=\dfrac{u}{1/v}$.
- $\infty-\infty$: quy đồng thành một phân thức.
- $0^0$, $\infty^0$, $1^\infty$: viết $u^v=e^{v\ln u}$, rồi tính giới hạn của $v\ln u$ (dạng $0\cdot\infty$).

Hai kết quả nên nhớ: với mọi $n>0$, $\displaystyle\lim_{x\to+\infty}\frac{x^n}{e^x}=0$ và $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x^n}=0$. Nói gọn: hàm mũ lớn nhanh hơn mọi luỹ thừa, và luỹ thừa lớn nhanh hơn logarit.

:::warning Những chỗ hay nhầm
- **Dùng L'Hôpital khi không có dạng vô định.** $\displaystyle\lim_{x\to0}\frac{\cos x}{x+1}=1$, nhưng đạo hàm tử và mẫu sẽ cho $\frac{-\sin0}{1}=0$, sai.
- **Đạo hàm cả phân thức** bằng quy tắc thương thay vì đạo hàm riêng tử và mẫu.
- **Kết luận giới hạn không tồn tại khi $\lim\frac{f'}{g'}$ không tồn tại.** Với $\displaystyle\lim_{x\to\infty}\frac{x+\sin x}{x}$, tỉ số đạo hàm $1+\cos x$ dao động, nhưng chia cả tử và mẫu cho $x$ thì thấy giới hạn bằng $1$. Quy tắc chỉ nói một chiều.
- **Quên kiểm tra điều kiện "liên tục trên đoạn" khi dùng Rolle**, chẳng hạn với $f(x)=\dfrac1{x^2}$ trên $[-1; 1]$.
:::

## Các dạng bài thường gặp trong đề thi

Bài này cho đề thi hai loại câu: câu chứng minh dùng định lí giá trị trung bình, và câu tính giới hạn dùng L'Hôpital. Loại thứ nhất được chấm nặng phần kiểm tra giả thiết, loại thứ hai được chấm nặng phần nhận dạng dạng vô định.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Chứng minh phương trình có nghiệm | "tồn tại $c$ sao cho…", "$f'$ có nghiệm" | tìm hàm có hai giá trị bằng nhau, dùng Rolle |
| Bất đẳng thức | hiệu $f(b)-f(a)$ so với $b-a$ | Lagrange, rồi chặn $f'(c)$ |
| Nghiệm duy nhất | "có đúng một nghiệm" | giá trị trung gian cho tồn tại, đơn điệu (hoặc Rolle) cho duy nhất |
| $\frac00$, $\frac\infty\infty$ | thay số ra hai dạng này | L'Hôpital, có thể nhiều lần, rút gọn sau mỗi lần |
| $0\cdot\infty$, $\infty-\infty$ | tích hoặc hiệu | đưa về thương: $fg=\dfrac{f}{1/g}$, quy đồng |
| $1^\infty$, $0^0$, $\infty^0$ | luỹ thừa có biến ở số mũ | lấy logarit: $\lim u^v=e^{\lim v\ln u}$ |

:::example Dạng $\infty^0$ (đề thi)
Tính $\displaystyle\lim_{x\to+\infty}\left(x+e^x\right)^{1/x}$.

**Lời giải.** Cơ số dần tới $+\infty$, số mũ dần về $0$: dạng $\infty^0$. Đặt $y=(x+e^x)^{1/x}$, ta có
$$\ln y=\frac{\ln(x+e^x)}{x},$$
dạng $\frac\infty\infty$. Áp dụng L'Hôpital hai lần:
$$\lim_{x\to+\infty}\frac{\ln(x+e^x)}{x}=\lim_{x\to+\infty}\frac{1+e^x}{x+e^x}=\lim_{x\to+\infty}\frac{e^x}{1+e^x}=1.$$
Lần cuối có thể chia cả tử và mẫu cho $e^x$ thay vì dùng L'Hôpital.

Vậy $\ln y\to1$, nên giới hạn cần tìm bằng $e$. Trực giác: khi $x$ lớn, $e^x$ lấn át $x$, nên biểu thức gần với $(e^x)^{1/x}=e$.
:::

:::example Khi L'Hôpital không dùng được (đề thi)
Tính $\displaystyle\lim_{x\to+\infty}\frac{x+\sin x}{x-\sin x}$. Vì sao không dùng được quy tắc L'Hôpital?

**Lời giải.** Đây là dạng $\frac\infty\infty$. Nếu đạo hàm tử và mẫu, ta được $\dfrac{1+\cos x}{1-\cos x}$, một biểu thức dao động mãi và không có giới hạn. Quy tắc L'Hôpital chỉ khẳng định điều gì đó **khi** giới hạn của thương các đạo hàm tồn tại, nên ở đây nó không cho kết luận.

Chia tử và mẫu cho $x$:
$$\frac{x+\sin x}{x-\sin x}=\frac{1+\frac{\sin x}x}{1-\frac{\sin x}x}\to\frac{1+0}{1-0}=1,$$
vì $\left|\frac{\sin x}x\right|\le\frac1x\to0$.

Vậy giới hạn bằng $1$. Bài học: khi L'Hôpital cho một biểu thức không có giới hạn, điều đó **không** có nghĩa là giới hạn ban đầu không tồn tại, mà chỉ là phải đổi cách làm.
:::

:::graph Đồ thị $y=\dfrac{x+\sin x}{x-\sin x}$ dao động nhỏ dần quanh đường $y=1$
alt: Đồ thị dao động lên xuống quanh đường nằm ngang y bằng 1, biên độ dao động nhỏ dần khi x tăng từ 2 đến 40
x: 0..40
y: 0..3
plot: (x+sin(x))/(x-sin(x)) ; 2..40
hline: 1 ; dashed
:::

## Thuật ngữ

:::terms
- cực trị địa phương | local extremum
- định lí Fermat | Fermat's theorem
- định lí Rolle | Rolle's theorem
- định lí giá trị trung bình Lagrange | Lagrange's mean value theorem
- định lí Cauchy | Cauchy's mean value theorem
- dây cung | chord
- quy tắc L'Hôpital | L'Hôpital's rule
- dạng vô định | indeterminate form
:::

## Tóm tắt

- Fermat: cực trị địa phương tại điểm trong và khả vi thì $f'(c)=0$.
- Rolle: $f(a)=f(b)$ thì có $c$ với $f'(c)=0$. Lagrange: $f'(c)=\frac{f(b)-f(a)}{b-a}$.
- Hệ quả: $f'=0$ thì hằng; $f'>0$ thì đồng biến trên khoảng.
- L'Hôpital: dạng $\frac00$ hoặc $\frac\infty\infty$ thì $\lim\frac fg=\lim\frac{f'}{g'}$ nếu vế phải tồn tại.
- Dạng $0^0$, $\infty^0$, $1^\infty$: viết $u^v=e^{v\ln u}$.

## Luyện tập

Với mỗi bài dùng định lí, bạn hãy kiểm tra đủ các giả thiết trước khi kết luận, vì đó là chỗ người chấm nhìn vào đầu tiên.

:::exercise
Kiểm tra rằng $f(x)=x^2-4x+3$ thoả mãn các giả thiết của định lí Rolle trên $[1; 3]$ và tìm điểm $c$ tương ứng.

::hint
**Kiến thức:** định lí Rolle.

**Gợi ý các bước:**
1. Kiểm tra tính liên tục, khả vi và $f(1)=f(3)$.
2. Giải $f'(c)=0$.

::solution
$f$ là đa thức nên liên tục trên $[1; 3]$ và khả vi trên $(1; 3)$. Ta có $f(1)=1-4+3=0$ và $f(3)=9-12+3=0$, nên $f(1)=f(3)$.

Ta có $f'(x)=2x-4$, nên $f'(c)=0$ khi $c=2\in(1; 3)$.

Vậy $f$ thoả mãn định lí Rolle trên $[1; 3]$, với $c=2$.

**Đáp số.** $c=2$.
:::

:::exercise
Tìm điểm $c$ trong định lí Lagrange cho $f(x)=x^3$ trên đoạn $[0; 2]$.

::hint
**Kiến thức:** $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.

**Gợi ý các bước:**
1. Tính hệ số góc dây cung $\dfrac{f(2)-f(0)}{2}$.
2. Giải $3c^2$ bằng số đó, chọn nghiệm thuộc $(0; 2)$.

::solution
Hệ số góc dây cung là $\dfrac{f(2)-f(0)}{2-0}=\dfrac{8}{2}=4$. Ta có $f'(c)=3c^2$, nên $3c^2=4$, tức là $c=\pm\dfrac{2}{\sqrt3}$.

Chỉ $c=\dfrac{2}{\sqrt3}\approx1{,}15$ thuộc $(0; 2)$.

Vậy $c=\dfrac{2}{\sqrt3}$.

**Đáp số.** $c=\dfrac{2}{\sqrt3}$.
:::

:::exercise
Chứng minh rằng với mọi số thực $a$, $b$, ta có $|\arctan a-\arctan b|\leq|a-b|$.

::hint
**Kiến thức:** định lí Lagrange; $(\arctan x)'=\dfrac{1}{1+x^2}\leq1$.

**Gợi ý các bước:**
1. Trường hợp $a=b$ là hiển nhiên.
2. Với $a\neq b$, áp dụng Lagrange trên đoạn nối $a$ và $b$.

::solution
Nếu $a=b$ thì hai vế cùng bằng $0$. Giả sử $a\neq b$. Hàm $f(x)=\arctan x$ liên tục và khả vi trên $\mathbb{R}$, với $f'(x)=\dfrac{1}{1+x^2}$. Theo định lí Lagrange, tồn tại $c$ nằm giữa $a$ và $b$ sao cho
$$\arctan a-\arctan b=\frac{1}{1+c^2}(a-b).$$

Vì $0<\dfrac{1}{1+c^2}\leq1$ nên $|\arctan a-\arctan b|\leq|a-b|$.

Vậy bất đẳng thức đúng với mọi $a$, $b$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0}\frac{\tan x-x}{x-\sin x}$.

::hint
**Kiến thức:** quy tắc L'Hôpital; $\tan^2x=\dfrac{1}{\cos^2x}-1$.

**Gợi ý các bước:**
1. Đạo hàm tử và mẫu một lần.
2. Rút gọn $\dfrac{\tan^2x}{1-\cos x}$ bằng vô cùng bé tương đương.

::solution
Khi $x\to0$, tử và mẫu đều tiến tới $0$. Áp dụng quy tắc L'Hôpital:
$$\lim_{x\to0}\frac{\tan x-x}{x-\sin x}=\lim_{x\to0}\frac{\frac{1}{\cos^2x}-1}{1-\cos x}=\lim_{x\to0}\frac{\tan^2x}{1-\cos x}.$$

Khi $x\to0$, ta có $\tan^2x\sim x^2$ và $1-\cos x\sim\dfrac{x^2}{2}$, nên giới hạn bằng $\dfrac{x^2}{x^2/2}=2$.

Vậy giới hạn bằng $2$.

**Đáp số.** $2$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0^+}x^x$.

::hint
**Kiến thức:** dạng $0^0$; $u^v=e^{v\ln u}$.

**Gợi ý các bước:**
1. Viết $x^x=e^{x\ln x}$.
2. Tính $\lim x\ln x=\lim\dfrac{\ln x}{1/x}$ bằng L'Hôpital.

::solution
Ta có $x^x=e^{x\ln x}$. Tính giới hạn của số mũ, dạng $0\cdot\infty$:
$$\lim_{x\to0^+}x\ln x=\lim_{x\to0^+}\frac{\ln x}{1/x}=\lim_{x\to0^+}\frac{1/x}{-1/x^2}=\lim_{x\to0^+}(-x)=0.$$

Do hàm mũ liên tục, $\displaystyle\lim_{x\to0^+}x^x=e^0=1$.

Vậy giới hạn bằng $1$.

**Đáp số.** $1$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0}\left(\frac1x-\frac{1}{e^x-1}\right)$.

::hint
**Kiến thức:** dạng $\infty-\infty$: quy đồng rồi dùng L'Hôpital hoặc vô cùng bé tương đương.

**Gợi ý các bước:**
1. Quy đồng: $\dfrac{e^x-1-x}{x(e^x-1)}$.
2. Thay $e^x-1\sim x$ ở mẫu (là thừa số), rồi dùng L'Hôpital cho $\dfrac{e^x-1-x}{x^2}$.

::solution
Quy đồng, ta được
$$\frac1x-\frac{1}{e^x-1}=\frac{e^x-1-x}{x(e^x-1)}.$$

Ở mẫu, $e^x-1$ là một thừa số và $e^x-1\sim x$, nên giới hạn cần tìm bằng $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$. Đây là dạng $\frac00$; áp dụng L'Hôpital:
$$\lim_{x\to0}\frac{e^x-1-x}{x^2}=\lim_{x\to0}\frac{e^x-1}{2x}=\lim_{x\to0}\frac{x}{2x}=\frac12.$$

Vậy giới hạn bằng $\dfrac12$.

**Đáp số.** $\dfrac12$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to+\infty}x^{1/x}$.

::hint
**Kiến thức:** dạng $\infty^0$; lấy logarit rồi dùng L'Hôpital.

**Các bước:**
1. Đặt $y=x^{1/x}$, tính $\lim\ln y=\lim\dfrac{\ln x}x$.
2. Suy ra $\lim y$.

::solution
Đặt $y=x^{1/x}$, ta có $\ln y=\dfrac{\ln x}x$, dạng $\frac\infty\infty$. Theo L'Hôpital,
$$\lim_{x\to+\infty}\frac{\ln x}x=\lim_{x\to+\infty}\frac{1/x}{1}=0.$$
Do đó $\lim y=e^0=1$.

**Đáp số.** $1$.
:::

:::exercise
Dùng định lí Lagrange, chứng minh rằng với mọi $x>0$:
$$\frac{x}{1+x}<\ln(1+x)<x.$$

::hint
**Kiến thức:** Lagrange cho $f(t)=\ln t$ trên đoạn $[1; 1+x]$.

**Các bước:**
1. Viết $\ln(1+x)-\ln1=\dfrac1c\cdot x$ với $1<c<1+x$.
2. Chặn $\dfrac1c$ giữa $\dfrac1{1+x}$ và $1$.

::solution
Hàm $f(t)=\ln t$ liên tục trên $[1; 1+x]$ và khả vi trên $(1; 1+x)$. Theo Lagrange, có $c\in(1; 1+x)$ với
$$\ln(1+x)-\ln1=\frac1c\cdot x.$$
Vì $1<c<1+x$ nên $\dfrac1{1+x}<\dfrac1c<1$. Nhân với $x>0$:
$$\frac{x}{1+x}<\ln(1+x)<x.$$

**Đáp số.** Đã chứng minh.
:::

:::exercise Vận dụng
Một tách cà phê nguội từ $90^\circ$C xuống $30^\circ$C trong $20$ phút. Coi nhiệt độ là hàm khả vi theo thời gian. Chứng minh có một thời điểm cà phê nguội đi với tốc độ đúng $3^\circ$C mỗi phút.

::hint
**Kiến thức:** định lí Lagrange cho hàm nhiệt độ $T(t)$.

**Gợi ý các bước:**
1. Đặt $T(0)=90$, $T(20)=30$.
2. Tính tốc độ thay đổi trung bình rồi áp dụng Lagrange.

::solution
Gọi $T(t)$ là nhiệt độ (°C) sau $t$ phút. $T$ liên tục trên $[0; 20]$ và khả vi trên $(0; 20)$, với $T(0)=90$ và $T(20)=30$.

Theo định lí Lagrange, tồn tại $t_0\in(0; 20)$ sao cho
$$T'(t_0)=\frac{T(20)-T(0)}{20-0}=\frac{30-90}{20}=-3.$$

Vậy tại thời điểm $t_0$, nhiệt độ giảm với tốc độ đúng $3^\circ$C mỗi phút. Thực tế cà phê nguội nhanh lúc đầu và chậm dần, nên $t_0$ thường rơi vào những phút đầu.

**Đáp số.** Đã chứng minh, với $T'(t_0)=-3$.
:::

:::exercise Thử thách
Chứng minh phương trình $x^5+x-1=0$ có đúng một nghiệm thực.

::hint
**Kiến thức:** định lí giá trị trung gian cho sự tồn tại; định lí Rolle cho tính duy nhất.

**Gợi ý các bước:**
1. Xét $f(0)$ và $f(1)$ để có ít nhất một nghiệm.
2. Giả sử có hai nghiệm $a<b$, áp dụng Rolle và xem dấu của $f'$.

::solution
Đặt $f(x)=x^5+x-1$, là đa thức nên liên tục và khả vi trên $\mathbb{R}$.

Tồn tại: $f(0)=-1<0$ và $f(1)=1>0$, nên theo định lí giá trị trung gian, phương trình có ít nhất một nghiệm trong $(0; 1)$.

Duy nhất: giả sử phương trình có hai nghiệm $a<b$. Khi đó $f(a)=f(b)=0$, và theo định lí Rolle tồn tại $c\in(a; b)$ sao cho $f'(c)=0$. Nhưng $f'(x)=5x^4+1\geq1>0$ với mọi $x$, mâu thuẫn.

Vậy phương trình có đúng một nghiệm thực, và nghiệm ấy nằm trong $(0; 1)$.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Với $f$ liên tục trên $[a; b]$ và khả vi trên $(a; b)$, định lí Lagrange khẳng định tồn tại $c\in(a; b)$ sao cho
A. $f'(c)=0$.
B. $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
C. $f(c)=0$.
D. $f'(c)=f(b)-f(a)$.
::key B
Phương án A là định lí Rolle, chỉ đúng khi $f(a)=f(b)$. Phương án D thiếu phép chia cho $b-a$.

::mc TH
$\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$ bằng
A. $1$.
B. $0$.
C. $\dfrac12$.
D. $+\infty$.
::key C
L'Hôpital hai lần: $\frac{e^x-1}{2x}\to\frac{e^x}{2}\to\frac12$.

::mc TH
$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}$ bằng
A. $0$.
B. $1$.
C. $2$.
D. $+\infty$.
::key A
L'Hôpital: $\frac{1/x}{1/(2\sqrt x)}=\frac{2}{\sqrt x}\to0$. Luỹ thừa lớn nhanh hơn logarit.

::mc VD
Cho $f(x)=x(x-1)(x-2)(x-3)$. Phương trình $f'(x)=0$ có bao nhiêu nghiệm thực?
A. $1$.
B. $2$.
C. $4$.
D. $3$.
::key D
Rolle trên $[0;1]$, $[1;2]$, $[2;3]$ cho ít nhất ba nghiệm; $f'$ là đa thức bậc ba nên có không quá ba nghiệm.

::tf NB TH TH VD
Cho $f(x)=x^2$. Xét tính đúng sai của các mệnh đề sau:
a) $f$ thoả mãn các giả thiết của định lí Lagrange trên $[0; 2]$.
b) Điểm $c$ trong định lí Lagrange trên $[0; 2]$ là $c=1$.
c) $f$ thoả mãn các giả thiết của định lí Rolle trên $[0; 2]$.
d) Điểm $c$ trong định lí Rolle trên $[-1; 1]$ là $c=1$.
::key Đ Đ S S
a) Đúng: đa thức. b) Đúng: $2c=\frac{4-0}{2}=2$. c) Sai: $f(0)\neq f(2)$. d) Sai: $c=0$, và $c$ phải nằm trong khoảng mở $(-1;1)$.

::sa TH
Tính $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$ (làm tròn kết quả đến hàng phần trăm).
::key 0,17
Giới hạn bằng $\frac16\approx0{,}17$.

::sa VD
Một bể nước có $600$ lít được xả cạn trong $40$ phút. Theo định lí Lagrange, có một thời điểm nước chảy ra với tốc độ đúng bao nhiêu lít mỗi phút?
::key 15
Tốc độ trung bình là $\frac{600}{40}=15$ lít mỗi phút, và theo Lagrange có lúc tốc độ tức thời bằng đúng số đó.
:::
