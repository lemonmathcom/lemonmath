---
title: Đạo hàm và vi phân
description: Đạo hàm qua định nghĩa, đạo hàm hàm ngược và hàm lượng giác ngược, đạo hàm hàm tham số, đạo hàm cấp cao với công thức Leibniz, vi phân và xấp xỉ tuyến tính.
minutes: 50
---

:::goals
- Tính đạo hàm tại một điểm bằng định nghĩa, nhất là ở những chỗ hàm số đổi công thức.
- Thuộc đạo hàm các hàm lượng giác ngược và hiểu vì sao chúng có dạng như vậy.
- Tính đạo hàm của hàm cho dưới dạng tham số và dùng đạo hàm loga cho hàm mũ có cơ số biến thiên.
- Tìm đạo hàm cấp $n$ bằng công thức Leibniz, dùng vi phân để ước lượng nhanh một đại lượng.
:::

Ở lớp 11, bạn đã tính đạo hàm của $x^3$, $\sin x$, $e^x$ và đã biết đạo hàm là hệ số góc tiếp tuyến, là vận tốc tức thời. Phần lớn những gì ấy vẫn dùng nguyên vẹn ở năm nhất, nên bài này không kể lại từ đầu. Nó lấp những chỗ trống mà đề thi Giải tích I hay hỏi: đạo hàm tại điểm "nối" của hàm nhiều công thức, đạo hàm của $\arcsin x$ và $\arctan x$, đạo hàm cấp $10$ hay cấp $n$, và vi phân.

Có một ý xuyên suốt bài: gần một điểm, đồ thị một hàm khả vi trông gần như một đường thẳng. Phóng to thật nhiều quanh điểm ấy, đường cong sẽ "duỗi thẳng" thành tiếp tuyến. Vi phân chính là cái tên năm nhất đặt cho đường thẳng ấy, và nó cho phép bạn ước lượng $\sqrt{4{,}02}$ hay lượng sơn phủ một quả cầu chỉ bằng một phép nhân.

:::note Bài này trong đề cương
Ứng với mục đạo hàm và vi phân trong chương 1 của học phần Giải tích I; ở MIT là phần đầu của 18.01.
:::

## Đạo hàm tại một điểm

:::definition Đạo hàm
Cho $f$ xác định trên một khoảng chứa $x_0$. Nếu giới hạn
$$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$$
tồn tại và hữu hạn thì ta nói $f$ **khả vi** tại $x_0$ và gọi số đó là đạo hàm của $f$ tại $x_0$. Thay $h\to0$ bằng $h\to0^+$ hoặc $h\to0^-$, ta được **đạo hàm phải** $f'(x_0^+)$ và **đạo hàm trái** $f'(x_0^-)$. $f$ khả vi tại $x_0$ khi và chỉ khi hai đạo hàm một bên tồn tại và bằng nhau.
:::

Nếu $f$ khả vi tại $x_0$ thì $f$ liên tục tại $x_0$, vì $f(x_0+h)-f(x_0)=\dfrac{f(x_0+h)-f(x_0)}{h}\cdot h\to f'(x_0)\cdot0=0$. Chiều ngược lại thì sai: liên tục chưa chắc khả vi. Đồ thị có "góc nhọn" là ví dụ quen thuộc nhất.

Với các hàm sơ cấp, bạn dùng bảng và quy tắc. Định nghĩa chỉ thật sự cần ở những điểm mà công thức không còn dùng được, như chỗ hàm số đổi công thức hay chỗ biểu thức không xác định.

:::example Góc nhọn và chỗ nối trơn
Xét sự khả vi tại $x=0$ của $f(x)=|x|$ và $g(x)=x|x|$.

**Lời giải.** Với $f$, ta có $\dfrac{f(h)-f(0)}{h}=\dfrac{|h|}{h}$. Khi $h\to0^+$, tỉ số bằng $1$; khi $h\to0^-$, tỉ số bằng $-1$. Do đó $f'(0^+)=1\neq-1=f'(0^-)$, và $f$ không khả vi tại $0$, dù nó liên tục tại đó.

Với $g$, ta có $\dfrac{g(h)-g(0)}{h}=\dfrac{h|h|}{h}=|h|\to0$ khi $h\to0$. Do đó $g'(0)=0$.

Vậy $|x|$ không khả vi tại $0$, còn $x|x|$ khả vi tại $0$ với đạo hàm bằng $0$. Thêm một thừa số $x$ đã "mài tròn" góc nhọn.
:::

## Quy tắc tính và đạo hàm hàm ngược

Các quy tắc cộng, nhân, chia và đạo hàm hàm hợp $\left(f(u(x))\right)'=f'(u)\cdot u'(x)$ vẫn như lớp 11. Năm nhất bổ sung một quy tắc cho hàm ngược.

:::theorem Đạo hàm của hàm ngược
Cho $y=f(x)$ liên tục, đơn điệu thực sự trên một khoảng, khả vi tại $x_0$ với $f'(x_0)\neq0$. Khi đó hàm ngược $x=f^{-1}(y)$ khả vi tại $y_0=f(x_0)$ và
$$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}.$$
:::

Về hình học, đồ thị của $f^{-1}$ là ảnh đối xứng của đồ thị $f$ qua đường $y=x$, nên hệ số góc tiếp tuyến đổi thành nghịch đảo. Áp dụng cho $y=\arcsin x$, tức là $x=\sin y$ với $y\in\left[-\frac\pi2;\frac\pi2\right]$, ta có $(\arcsin x)'=\dfrac{1}{\cos y}=\dfrac{1}{\sqrt{1-\sin^2y}}=\dfrac{1}{\sqrt{1-x^2}}$. Lấy căn dương được vì trên đoạn ấy $\cos y\geq0$. Làm tương tự cho các hàm còn lại, ta có bảng sau.

| Hàm số | Đạo hàm | Hàm số | Đạo hàm |
|---|---|---|---|
| $\arcsin x$ | $\dfrac{1}{\sqrt{1-x^2}}$ | $\arctan x$ | $\dfrac{1}{1+x^2}$ |
| $\arccos x$ | $-\dfrac{1}{\sqrt{1-x^2}}$ | $\operatorname{arccot} x$ | $-\dfrac{1}{1+x^2}$ |
| $a^x$ | $a^x\ln a$ | $\log_a x$ | $\dfrac{1}{x\ln a}$ |

Với hàm dạng $u(x)^{v(x)}$, chẳng hạn $x^x$, không dùng được công thức của $x^\alpha$ hay $a^x$, vì cả cơ số lẫn số mũ đều biến thiên. Cách làm là **đạo hàm loga**: lấy $\ln$ hai vế rồi đạo hàm.

:::example Đạo hàm hàm hợp và đạo hàm loga
Tính đạo hàm của $y=\ln\left(x+\sqrt{x^2+1}\right)$ và của $z=x^x$ với $x>0$.

**Lời giải.** Với $y$, đặt $u=x+\sqrt{x^2+1}$. Ta có $u'=1+\dfrac{x}{\sqrt{x^2+1}}=\dfrac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}$. Do đó
$$y'=\frac{u'}{u}=\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}\cdot\frac{1}{x+\sqrt{x^2+1}}=\frac{1}{\sqrt{x^2+1}}.$$

Với $z$, lấy loga hai vế: $\ln z=x\ln x$. Đạo hàm hai vế theo $x$:
$$\frac{z'}{z}=\ln x+x\cdot\frac1x=\ln x+1.$$
Do đó $z'=x^x(\ln x+1)$.

Vậy $y'=\dfrac{1}{\sqrt{x^2+1}}$ và $(x^x)'=x^x(\ln x+1)$. Một biểu thức trông rối như $y$ lại có đạo hàm gọn đến bất ngờ.
:::

### Hàm cho dưới dạng tham số

Nhiều đường cong được mô tả bằng cả $x$ lẫn $y$ theo một tham số $t$, chẳng hạn vị trí một vật theo thời gian. Nếu $x=x(t)$, $y=y(t)$ khả vi và $x'(t)\neq0$ thì hệ số góc tiếp tuyến là
$$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}.$$

:::example Tiếp tuyến của elip
Elip được cho bởi $x=2\cos t$, $y=\sin t$. Tính $\dfrac{dy}{dx}$ tại điểm ứng với $t=\dfrac\pi4$.

**Lời giải.** Ta có $x'(t)=-2\sin t$ và $y'(t)=\cos t$. Do đó
$$\frac{dy}{dx}=\frac{\cos t}{-2\sin t}=-\frac12\cot t.$$

Tại $t=\dfrac\pi4$, ta có $\cot\dfrac\pi4=1$, nên $\dfrac{dy}{dx}=-\dfrac12$.

Vậy tiếp tuyến tại điểm $\left(\sqrt2;\dfrac{\sqrt2}{2}\right)$ có hệ số góc $-\dfrac12$.
:::

## Đạo hàm cấp cao và công thức Leibniz

Đạo hàm cấp hai $f''=(f')'$, và cứ thế lên đến cấp $n$, kí hiệu $f^{(n)}$. Một vài hàm có đạo hàm cấp $n$ viết được thành công thức, vì chúng lặp lại theo một quy luật:
$$\left(e^{ax}\right)^{(n)}=a^ne^{ax},\qquad(\sin x)^{(n)}=\sin\left(x+\frac{n\pi}{2}\right),\qquad\left(\frac{1}{x+a}\right)^{(n)}=\frac{(-1)^n\,n!}{(x+a)^{n+1}}.$$

Với tích hai hàm, đạo hàm cấp $n$ có dạng giống hệt khai triển nhị thức Newton.

:::theorem Công thức Leibniz
Nếu $u$ và $v$ có đạo hàm đến cấp $n$ thì
$$(uv)^{(n)}=\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n-k)}=u^{(n)}v+\binom n1u^{(n-1)}v'+\binom n2u^{(n-2)}v''+\dots+uv^{(n)}.$$
:::

Công thức này đặc biệt có lợi khi một thừa số là đa thức bậc thấp: các đạo hàm cấp cao của nó bằng $0$, nên tổng chỉ còn vài số hạng.

:::example Đạo hàm cấp mười
Tính đạo hàm cấp $10$ của $y=x^2e^x$.

**Lời giải.** Đặt $u=e^x$ và $v=x^2$. Ta có $u^{(k)}=e^x$ với mọi $k$, còn $v'=2x$, $v''=2$ và $v^{(k)}=0$ với $k\geq3$. Theo công thức Leibniz, chỉ ba số hạng đầu khác $0$:
$$y^{(10)}=e^x\cdot x^2+\binom{10}{1}e^x\cdot2x+\binom{10}{2}e^x\cdot2=e^x\left(x^2+20x+90\right).$$

Vậy $y^{(10)}=e^x\left(x^2+20x+90\right)$. Nếu đạo hàm từng lần một, bạn sẽ phải làm mười phép tính dài.
:::

## Vi phân và xấp xỉ tuyến tính

:::definition Vi phân
Nếu $f$ khả vi tại $x$ thì **vi phân** của $f$ tại $x$ ứng với số gia $\Delta x$ là
$$df=f'(x)\,\Delta x.$$
Với $f(x)=x$, ta có $dx=\Delta x$, nên thường viết $df=f'(x)\,dx$.
:::

Số gia thật $\Delta f=f(x+\Delta x)-f(x)$ là độ tăng trên đường cong; vi phân $df$ là độ tăng trên tiếp tuyến. Khi $\Delta x$ nhỏ, hai đại lượng gần bằng nhau, và sai khác của chúng nhỏ hơn hẳn $\Delta x$. Từ đó có công thức xấp xỉ
$$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\,\Delta x.$$
Chẳng hạn với $f(x)=\sqrt x$, $x_0=4$, $\Delta x=0{,}02$, ta có $\sqrt{4{,}02}\approx2+\dfrac{1}{2\sqrt4}\cdot0{,}02=2{,}005$, trong khi giá trị đúng là $2{,}00499\ldots$

:::example Lượng sơn phủ một quả cầu
Một quả cầu trang trí bằng gỗ có bán kính $12$ cm được phủ một lớp sơn dày $0{,}1$ cm. Dùng vi phân, ước lượng thể tích sơn cần dùng, làm tròn đến hàng đơn vị của cm$^3$.

**Lời giải.** Thể tích quả cầu bán kính $r$ là $V=\dfrac43\pi r^3$, nên $V'(r)=4\pi r^2$. Lượng sơn là $\Delta V$ ứng với $r=12$ và $\Delta r=0{,}1$. Ta có
$$\Delta V\approx dV=4\pi r^2\,\Delta r=4\pi\cdot144\cdot0{,}1=57{,}6\pi\approx181\ \text{cm}^3.$$

Vậy cần khoảng $181$ cm$^3$ sơn. Để ý $4\pi r^2$ chính là diện tích mặt cầu: lớp sơn mỏng có thể tích xấp xỉ diện tích nhân độ dày. Giá trị đúng là khoảng $182{,}5$ cm$^3$, sai lệch dưới một phần trăm.
:::

:::warning Những chỗ hay nhầm
- **Tính đạo hàm tại điểm nối bằng cách đạo hàm từng công thức rồi thay số.** Cách này chỉ đúng khi hàm liên tục tại đó; an toàn nhất là dùng định nghĩa.
- **Quên dấu trừ** trong $(\arccos x)'=-\dfrac{1}{\sqrt{1-x^2}}$ và $(\operatorname{arccot}x)'=-\dfrac{1}{1+x^2}$.
- **Áp công thức $(x^\alpha)'=\alpha x^{\alpha-1}$ cho $x^x$.** Kết quả $x\cdot x^{x-1}=x^x$ là sai; phải dùng đạo hàm loga.
- **Với hàm tham số, đạo hàm cấp hai không phải $\dfrac{y''(t)}{x''(t)}$.** Đúng ra là $\dfrac{d}{dx}\left(\dfrac{dy}{dx}\right)=\dfrac{\left(\frac{dy}{dx}\right)'_t}{x'(t)}$.
:::

## Các dạng bài thường gặp trong đề thi

Câu đạo hàm trong đề thi hiếm khi chỉ yêu cầu áp dụng bảng công thức. Nó thường kiểm tra bạn có hiểu định nghĩa và biết chọn kĩ thuật cho từng loại hàm hay không.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Khả vi tại điểm nối | hàm cho từng khúc, hỏi "khả vi tại $x_0$" | kiểm tra liên tục trước, rồi so đạo hàm trái và phải bằng định nghĩa |
| Hàm dạng $u^v$ | biến số ở cả cơ số lẫn số mũ | lấy logarit hai vế rồi đạo hàm |
| Hàm ẩn | $F(x,y)=0$, không giải ra $y$ được | đạo hàm hai vế theo $x$, coi $y=y(x)$ |
| Hàm tham số | $x=x(t)$, $y=y(t)$ | $y'_x=\dfrac{y'(t)}{x'(t)}$ |
| Đạo hàm cấp $n$ | "tìm $y^{(n)}$" | tách phân thức đơn giản, hoặc dùng công thức Leibniz |
| Tính gần đúng | "dùng vi phân tính gần đúng" | $f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$ với $x_0$ dễ tính |

:::example Chọn tham số để hàm khả vi tại điểm nối (đề thi)
Tìm $a$, $b$ để hàm số $f(x)=x^2$ khi $x\le1$ và $f(x)=ax+b$ khi $x>1$ khả vi tại $x=1$.

**Lời giải.** Hàm khả vi thì phải liên tục. Giới hạn phải tại $1$ là $a+b$, còn $f(1)=1$, nên cần $a+b=1$.

Đạo hàm trái tại $1$ là $(x^2)'\big|_{x=1}=2$. Với $a+b=1$, đạo hàm phải là
$$\lim_{h\to0^+}\frac{a(1+h)+b-1}{h}=\lim_{h\to0^+}\frac{ah}{h}=a.$$
Khả vi khi hai đạo hàm một phía bằng nhau: $a=2$, suy ra $b=-1$.

Vậy $a=2$, $b=-1$. Về hình học, đường thẳng $y=2x-1$ chính là tiếp tuyến của parabol tại $(1;1)$, nên hai mảnh nối với nhau trơn tru, không tạo góc.
:::

:::graph Parabol $y=x^2$ nối trơn với tiếp tuyến $y=2x-1$ tại $(1;1)$
alt: Phần bên trái là parabol y bằng x bình phương; từ điểm (1; 1) trở đi, đồ thị tiếp tục bằng đường thẳng y bằng 2x trừ 1, đúng là tiếp tuyến của parabol tại điểm đó nên chỗ nối không có góc gãy
x: -2..3
y: -1..5
plot: x^2 ; -2..1
plot: 2*x-1 ; 1..3
plot: x^2 ; 1..2.2 ; dashed
point: (1, 1)
:::

:::example Tính gần đúng bằng vi phân (đề thi)
Dùng vi phân, tính gần đúng $\sqrt[3]{8{,}06}$.

**Lời giải.** Xét $f(x)=\sqrt[3]x$ tại $x_0=8$, với $\Delta x=0{,}06$. Ta có $f(8)=2$ và
$$f'(x)=\frac1{3\sqrt[3]{x^2}},\qquad f'(8)=\frac1{3\cdot4}=\frac1{12}.$$
Do đó
$$\sqrt[3]{8{,}06}\approx f(8)+f'(8)\cdot0{,}06=2+\frac{0{,}06}{12}=2{,}005.$$

Vậy $\sqrt[3]{8{,}06}\approx2{,}005$. Máy tính cho $2{,}004988\ldots$, nên sai số chỉ khoảng một phần trăm nghìn. Mấu chốt là chọn $x_0$ gần $8{,}06$ mà tại đó $f$ và $f'$ tính nhẩm được.
:::

## Thuật ngữ

:::terms
- đạo hàm | derivative
- khả vi | differentiable
- đạo hàm trái / phải | left / right derivative
- đạo hàm hàm ngược | derivative of an inverse function
- đạo hàm loga | logarithmic differentiation
- hàm cho dưới dạng tham số | parametric function
- đạo hàm cấp cao | higher-order derivative
- vi phân | differential
- xấp xỉ tuyến tính | linear approximation
:::

## Tóm tắt

- $f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$; khả vi kéo theo liên tục, không có chiều ngược lại.
- $(f^{-1})'(y_0)=\frac{1}{f'(x_0)}$; $(\arcsin x)'=\frac{1}{\sqrt{1-x^2}}$, $(\arctan x)'=\frac{1}{1+x^2}$.
- Hàm $u^v$: lấy $\ln$ hai vế rồi đạo hàm. Hàm tham số: $\frac{dy}{dx}=\frac{y'(t)}{x'(t)}$.
- Leibniz: $(uv)^{(n)}=\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$.
- $df=f'(x)\,dx$ và $f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\,\Delta x$.

## Luyện tập

Bạn làm từng bài trên giấy trước. Với bài đạo hàm cấp cao, hãy thử tính vài cấp đầu để tự thấy quy luật.

:::exercise
Cho $f(x)=x^2\sin\dfrac1x$ với $x\neq0$ và $f(0)=0$. Dùng định nghĩa, tính $f'(0)$.

::hint
**Kiến thức:** định nghĩa đạo hàm; nguyên lí kẹp.

**Gợi ý các bước:**
1. Viết tỉ số $\dfrac{f(h)-f(0)}{h}$ và rút gọn.
2. Dùng $\left|\sin\dfrac1h\right|\leq1$.

::solution
Ta có
$$\frac{f(h)-f(0)}{h}=\frac{h^2\sin\frac1h}{h}=h\sin\frac1h.$$

Vì $\left|h\sin\dfrac1h\right|\leq|h|$ và $|h|\to0$ khi $h\to0$, theo nguyên lí kẹp ta có $h\sin\dfrac1h\to0$.

Vậy $f'(0)=0$.

**Đáp số.** $f'(0)=0$.
:::

:::exercise
Tính đạo hàm của $y=x\arcsin x+\sqrt{1-x^2}$ trên khoảng $(-1; 1)$.

::hint
**Kiến thức:** quy tắc tích, $(\arcsin x)'=\dfrac{1}{\sqrt{1-x^2}}$, đạo hàm hàm hợp.

**Gợi ý các bước:**
1. Đạo hàm $x\arcsin x$ bằng quy tắc tích.
2. Đạo hàm $\sqrt{1-x^2}$ rồi cộng lại.

::solution
Ta có
$$\left(x\arcsin x\right)'=\arcsin x+\frac{x}{\sqrt{1-x^2}}$$
và
$$\left(\sqrt{1-x^2}\right)'=\frac{-2x}{2\sqrt{1-x^2}}=-\frac{x}{\sqrt{1-x^2}}.$$

Cộng lại, hai phân số triệt tiêu nhau, nên $y'=\arcsin x$.

Vậy $y'=\arcsin x$. Đây cũng là cách người ta tìm ra một nguyên hàm của $\arcsin x$.

**Đáp số.** $y'=\arcsin x$.
:::

:::exercise
Tính đạo hàm của $y=x^{\sin x}$ với $x>0$.

::hint
**Kiến thức:** đạo hàm loga.

**Gợi ý các bước:**
1. Lấy $\ln$ hai vế: $\ln y=\sin x\ln x$.
2. Đạo hàm hai vế rồi nhân với $y$.

::solution
Lấy loga hai vế: $\ln y=\sin x\cdot\ln x$. Đạo hàm hai vế theo $x$:
$$\frac{y'}{y}=\cos x\ln x+\frac{\sin x}{x}.$$

Do đó $y'=x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}{x}\right)$.

**Đáp số.** $y'=x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}{x}\right)$.
:::

:::exercise
Tìm đạo hàm cấp $n$ của $y=\dfrac{1}{x^2-1}$.

::hint
**Kiến thức:** tách phân thức; $\left(\dfrac{1}{x+a}\right)^{(n)}=\dfrac{(-1)^nn!}{(x+a)^{n+1}}$.

**Gợi ý các bước:**
1. Viết $\dfrac{1}{x^2-1}=\dfrac12\left(\dfrac{1}{x-1}-\dfrac{1}{x+1}\right)$.
2. Áp dụng công thức cho từng phân thức.

::solution
Ta có $\dfrac{1}{x^2-1}=\dfrac{1}{(x-1)(x+1)}=\dfrac12\left(\dfrac{1}{x-1}-\dfrac{1}{x+1}\right)$.

Áp dụng công thức đạo hàm cấp $n$ của $\dfrac{1}{x+a}$ với $a=-1$ và $a=1$, ta được
$$y^{(n)}=\frac{(-1)^n\,n!}{2}\left(\frac{1}{(x-1)^{n+1}}-\frac{1}{(x+1)^{n+1}}\right).$$

Vậy đó là công thức đạo hàm cấp $n$. Với $n=1$, công thức cho $-\dfrac12\left(\dfrac{1}{(x-1)^2}-\dfrac{1}{(x+1)^2}\right)=\dfrac{-2x}{(x^2-1)^2}$, khớp với đạo hàm tính trực tiếp.

**Đáp số.** $y^{(n)}=\dfrac{(-1)^n\,n!}{2}\left(\dfrac{1}{(x-1)^{n+1}}-\dfrac{1}{(x+1)^{n+1}}\right)$.
:::

:::exercise
Tính đạo hàm cấp $20$ của $y=x^2\sin x$.

::hint
**Kiến thức:** công thức Leibniz; $(\sin x)^{(k)}=\sin\left(x+\dfrac{k\pi}{2}\right)$.

**Gợi ý các bước:**
1. Đặt $u=\sin x$, $v=x^2$; chỉ ba số hạng đầu khác $0$.
2. Rút gọn $\sin\left(x+10\pi\right)$, $\sin\left(x+\dfrac{19\pi}{2}\right)$, $\sin(x+9\pi)$.

::solution
Đặt $u=\sin x$ và $v=x^2$. Vì $v^{(k)}=0$ với $k\geq3$, theo công thức Leibniz:
$$y^{(20)}=x^2u^{(20)}+\binom{20}{1}2x\,u^{(19)}+\binom{20}{2}2\,u^{(18)}.$$

Ta có $u^{(20)}=\sin(x+10\pi)=\sin x$, $u^{(19)}=\sin\left(x+\dfrac{19\pi}{2}\right)=-\cos x$ và $u^{(18)}=\sin(x+9\pi)=-\sin x$. Với $\binom{20}{1}=20$ và $\binom{20}{2}=190$, ta được
$$y^{(20)}=x^2\sin x-40x\cos x-380\sin x.$$

**Đáp số.** $y^{(20)}=x^2\sin x-40x\cos x-380\sin x$.
:::

:::exercise
Một điểm trên vành bánh xe lăn không trượt vạch nên đường xicloit $x=t-\sin t$, $y=1-\cos t$. Tính $\dfrac{dy}{dx}$ theo $t$ và giá trị của nó tại $t=\dfrac\pi2$.

::hint
**Kiến thức:** $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$.

**Gợi ý các bước:**
1. Tính $x'(t)$ và $y'(t)$.
2. Lập tỉ số và thay $t=\dfrac\pi2$.

::solution
Ta có $x'(t)=1-\cos t$ và $y'(t)=\sin t$. Với $t$ mà $\cos t\neq1$:
$$\frac{dy}{dx}=\frac{\sin t}{1-\cos t}=\frac{2\sin\frac t2\cos\frac t2}{2\sin^2\frac t2}=\cot\frac t2.$$

Tại $t=\dfrac\pi2$, ta có $\dfrac{dy}{dx}=\cot\dfrac\pi4=1$.

Vậy $\dfrac{dy}{dx}=\cot\dfrac t2$, và bằng $1$ tại $t=\dfrac\pi2$.

**Đáp số.** $\cot\dfrac t2$; tại $t=\dfrac\pi2$ bằng $1$.
:::

:::exercise
Hàm $y=y(x)$ cho bởi phương trình $x^3+y^3=3xy$ (lá Descartes). Tính $y'$ tại điểm $\left(\frac32;\frac32\right)$.

::hint
**Kiến thức:** đạo hàm hai vế theo $x$, coi $y$ là hàm của $x$: $(y^3)'=3y^2y'$, $(xy)'=y+xy'$.

**Các bước:**
1. Đạo hàm hai vế và giải ra $y'$.
2. Thay toạ độ điểm.

::solution
Đạo hàm hai vế theo $x$: $3x^2+3y^2y'=3y+3xy'$, suy ra
$$y'=\frac{y-x^2}{y^2-x}.$$
Điểm $\left(\frac32;\frac32\right)$ nằm trên đường cong vì $\frac{27}8+\frac{27}8=\frac{27}4=3\cdot\frac94$. Tại đó
$$y'=\frac{\frac32-\frac94}{\frac94-\frac32}=\frac{-\frac34}{\frac34}=-1.$$

**Đáp số.** $y'=-1$.
:::

:::exercise
Tìm đạo hàm cấp $n$ của $y=xe^x$.

::hint
**Kiến thức:** công thức Leibniz $(uv)^{(n)}=\sum\binom nk u^{(k)}v^{(n-k)}$.

**Các bước:**
1. Chọn $u=x$, $v=e^x$; chú ý $u^{(k)}=0$ với $k\ge2$.
2. Chỉ còn hai số hạng.

::solution
Với $u=x$, $v=e^x$: $u'=1$, $u^{(k)}=0$ khi $k\ge2$, và $v^{(m)}=e^x$. Công thức Leibniz chỉ còn hai số hạng $k=0$ và $k=1$:
$$y^{(n)}=x\,e^x+\binom n1\cdot1\cdot e^x=(x+n)e^x.$$
Kiểm tra với $n=1$: $y'=e^x+xe^x=(x+1)e^x$, đúng.

**Đáp số.** $y^{(n)}=(x+n)e^x$.
:::

:::exercise Vận dụng
Để đo chiều cao một toà tháp, một người đứng cách chân tháp $50$ m và đo được góc nâng tới đỉnh tháp là $45^\circ$. Chiều cao tháp là $h=50\tan\alpha$. Nếu phép đo góc có thể lệch $1^\circ$, dùng vi phân ước lượng sai số của chiều cao tính được, làm tròn đến hàng phần mười của mét.

::hint
**Kiến thức:** $dh=h'(\alpha)\,d\alpha$, với góc tính bằng radian.

**Gợi ý các bước:**
1. Tính $h'(\alpha)=\dfrac{50}{\cos^2\alpha}$ tại $\alpha=\dfrac\pi4$.
2. Đổi $1^\circ=\dfrac{\pi}{180}$ rad rồi nhân.

::solution
Ta có $h'(\alpha)=\dfrac{50}{\cos^2\alpha}$. Tại $\alpha=\dfrac\pi4$, $\cos^2\alpha=\dfrac12$, nên $h'\left(\dfrac\pi4\right)=100$.

Với $d\alpha=1^\circ=\dfrac{\pi}{180}$ rad, ta có
$$dh=100\cdot\frac{\pi}{180}\approx1{,}7\ \text{m}.$$

Vậy chiều cao tính được có thể sai khoảng $1{,}7$ m. Chỉ một độ lệch góc đã gây sai gần $2$ m, nên người đo đạc rất cần dụng cụ đo góc chính xác.

**Đáp số.** Khoảng $1{,}7$ m.
:::

:::exercise Thử thách
Chứng minh rằng $\arctan x+\arctan\dfrac1x=\dfrac\pi2$ với mọi $x>0$. Bạn được dùng kết quả: hàm số có đạo hàm bằng $0$ trên một khoảng thì là hằng số trên khoảng đó (sẽ chứng minh ở bài sau).

::hint
**Kiến thức:** đạo hàm của $\arctan$ và đạo hàm hàm hợp.

**Gợi ý các bước:**
1. Đặt $F(x)=\arctan x+\arctan\dfrac1x$ và tính $F'(x)$.
2. Tính $F(1)$ để tìm hằng số.

::solution
Đặt $F(x)=\arctan x+\arctan\dfrac1x$ với $x>0$. Ta có
$$F'(x)=\frac{1}{1+x^2}+\frac{1}{1+\frac{1}{x^2}}\cdot\left(-\frac{1}{x^2}\right)=\frac{1}{1+x^2}-\frac{1}{x^2+1}=0.$$

Vì $F'(x)=0$ trên khoảng $(0;+\infty)$ nên $F$ là hằng số trên đó. Ta có $F(1)=\arctan1+\arctan1=\dfrac\pi4+\dfrac\pi4=\dfrac\pi2$.

Vậy $\arctan x+\arctan\dfrac1x=\dfrac\pi2$ với mọi $x>0$. Với $x<0$, tổng ấy bằng $-\dfrac\pi2$: hằng số có thể khác nhau trên hai khoảng rời nhau.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Đạo hàm của $y=\arctan x$ là
A. $\dfrac{1}{\sqrt{1-x^2}}$.
B. $\dfrac{1}{\cos^2x}$.
C. $\dfrac{1}{1+x^2}$.
D. $-\dfrac{1}{1+x^2}$.
::key C
Phương án A là đạo hàm của $\arcsin x$; phương án B là đạo hàm của $\tan x$; phương án D là đạo hàm của $\operatorname{arccot}x$.

::mc TH
Đạo hàm của $y=\ln(\sin x)$ trên khoảng $(0;\pi)$ là
A. $\cot x$.
B. $\dfrac{1}{\sin x}$.
C. $\tan x$.
D. $\cos x\ln(\sin x)$.
::key A
$y'=\dfrac{(\sin x)'}{\sin x}=\dfrac{\cos x}{\sin x}=\cot x$. Phương án B quên nhân với đạo hàm của hàm bên trong.

::mc TH
Đạo hàm cấp $n$ của $y=e^{2x}$ là
A. $2e^{2x}$.
B. $n\,e^{2x}$.
C. $2n\,e^{2x}$.
D. $2^ne^{2x}$.
::key D
Mỗi lần đạo hàm nhân thêm một thừa số $2$, nên sau $n$ lần được $2^ne^{2x}$.

::mc VD
Hàm số $f(x)=|x-1|$ tại $x=1$
A. có đạo hàm bằng $0$.
B. liên tục nhưng không có đạo hàm.
C. không liên tục.
D. có đạo hàm bằng $1$.
::key B
Đạo hàm phải bằng $1$, đạo hàm trái bằng $-1$, nên không có đạo hàm; hàm vẫn liên tục tại $1$.

::tf NB TH TH VD
Cho $f(x)=x^3$, xét tại $x_0=1$ với số gia $\Delta x=dx=0{,}1$. Xét tính đúng sai của các mệnh đề sau:
a) $f'(1)=3$.
b) Vi phân $df=0{,}3$.
c) Số gia $\Delta f=f(1{,}1)-f(1)$ đúng bằng $df$.
d) Theo xấp xỉ tuyến tính, $1{,}01^3\approx1{,}03$.
::key Đ Đ S Đ
a) Đúng: $f'(x)=3x^2$. b) Đúng: $df=3\cdot0{,}1$. c) Sai: $\Delta f=1{,}331-1=0{,}331\neq0{,}3$. d) Đúng: $1+3\cdot0{,}01=1{,}03$, giá trị đúng là $1{,}030301$.

::sa TH
Cho $f(x)=xe^{2x}$. Tính $f''(0)$.
::key 4
$f'(x)=e^{2x}(1+2x)$, $f''(x)=e^{2x}(4+4x)$, nên $f''(0)=4$.

::sa VD
Một tấm đồng hình vuông cạnh $50$ cm được hơ nóng, mỗi cạnh dài thêm $0{,}02$ cm. Dùng vi phân, ước lượng diện tích tấm đồng tăng thêm bao nhiêu cm$^2$.
::key 2
$S=a^2$ nên $dS=2a\,da=2\cdot50\cdot0{,}02=2$ cm$^2$.
:::
