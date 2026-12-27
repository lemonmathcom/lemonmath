---
title: Hàm số sơ cấp, hàm hợp và hàm ngược
description: Hàm hợp và tập xác định của nó, khi nào một hàm số có hàm ngược, các hàm lượng giác ngược arcsin, arccos, arctan và hàm hyperbolic.
minutes: 45
---

:::goals
- Lập hàm hợp và tìm đúng tập xác định của nó.
- Nhận biết khi nào một hàm số có hàm ngược và tìm công thức hàm ngược.
- Dùng thành thạo các hàm lượng giác ngược $\arcsin$, $\arccos$, $\arctan$ cùng tập giá trị của chúng.
- Làm quen với các hàm hyperbolic $\sinh$, $\cosh$, $\tanh$ và một ứng dụng thực tế của chúng.
:::

Bạn bấm $\sin^{-1}(0{,}5)$ trên máy tính và nhận được $30^\circ$. Nhưng $\sin150^\circ$ cũng bằng $0{,}5$, và $\sin390^\circ$ cũng vậy. Vậy máy tính đã "chọn" $30^\circ$ theo quy tắc nào? Câu trả lời nằm ở khái niệm hàm ngược, một khái niệm mà giáo trình Giải tích năm nhất dùng ngay từ tuần đầu, chẳng hạn khi tính đạo hàm của $\arctan x$ hay tích phân $\displaystyle\int\frac{dx}{1+x^2}$.

Bài học này ôn lại hàm hợp, rồi đi sâu vào hàm ngược và hai họ hàm mà lớp 12 chưa gặp: hàm lượng giác ngược và hàm hyperbolic. Khi đã nắm chắc tập xác định và tập giá trị của chúng, bạn sẽ tránh được nhiều cái bẫy mà ngay cả người làm tính nhanh cũng hay sa vào.

:::note Bài này trong đề cương
Ứng với phần đầu chương 1 (Phép tính vi phân hàm một biến) của học phần Giải tích I: hàm số, hàm ngược, các hàm số sơ cấp cơ bản.
:::

## Hàm hợp và tập xác định

Với hai hàm số $f$ và $g$, **hàm hợp** $f\circ g$ được cho bởi $(f\circ g)(x)=f\big(g(x)\big)$: ta tính $g$ trước, rồi đưa kết quả vào $f$. Hàm hợp chỉ xác định tại những $x$ mà $g(x)$ xác định **và** $g(x)$ nằm trong tập xác định của $f$. Chỗ này rất dễ bị bỏ qua khi ta rút gọn công thức quá vội.

:::example Thứ tự hợp và tập xác định
Cho $f(x)=\sqrt x$ và $g(x)=x^2-1$. Tìm $f\circ g$, $g\circ f$ và tập xác định của mỗi hàm.

**Lời giải.** Ta có $(f\circ g)(x)=f(x^2-1)=\sqrt{x^2-1}$. Hàm này xác định khi $x^2-1\ge0$, tức là $x\le-1$ hoặc $x\ge1$. Vậy tập xác định là $(-\infty; -1]\cup[1; +\infty)$.

Ta có $(g\circ f)(x)=g\left(\sqrt x\right)=\left(\sqrt x\right)^2-1=x-1$. Công thức cuối trông như xác định trên cả $\mathbb{R}$, nhưng muốn tính $g\circ f$ thì trước hết phải tính được $\sqrt x$, nên cần $x\ge0$.

Vậy $(f\circ g)(x)=\sqrt{x^2-1}$ với tập xác định $(-\infty; -1]\cup[1; +\infty)$, còn $(g\circ f)(x)=x-1$ với tập xác định $[0; +\infty)$. Hai hàm hợp khác nhau, cho thấy phép hợp hàm không giao hoán.
:::

## Hàm ngược

Ở bài trước, ta đã thấy một ánh xạ có ánh xạ ngược khi và chỉ khi nó là song ánh. Với hàm số một biến, có một dấu hiệu rất tiện để nhận ra song ánh.

:::theorem Điều kiện có hàm ngược
Nếu $f$ liên tục và đồng biến (hoặc nghịch biến) **thực sự** trên một khoảng $I$ thì $f$ là song ánh từ $I$ lên $J=f(I)$. Hàm ngược $f^{-1}: J\to I$ cũng liên tục và cùng tính đơn điệu với $f$. Trên cùng một hệ trục, đồ thị của $f$ và $f^{-1}$ đối xứng nhau qua đường thẳng $y=x$.
:::

Vì sao lại đối xứng qua $y=x$? Điểm $(a; b)$ nằm trên đồ thị $f$ nghĩa là $f(a)=b$, cũng có nghĩa là $f^{-1}(b)=a$, tức là điểm $(b; a)$ nằm trên đồ thị $f^{-1}$. Đổi chỗ hai toạ độ chính là lấy đối xứng qua $y=x$.

Để tìm công thức hàm ngược, ta giải phương trình $y=f(x)$ theo $x$, rồi đổi tên biến cho quen mắt.

:::example Tìm hàm ngược
Chứng minh hàm số $f(x)=\ln(x-1)+2$ có hàm ngược trên khoảng $(1; +\infty)$ và tìm hàm ngược đó.

**Lời giải.** Hàm $f$ liên tục và đồng biến thực sự trên $(1; +\infty)$, vì $\ln$ là hàm đồng biến. Khi $x\to1^+$ thì $f(x)\to-\infty$, khi $x\to+\infty$ thì $f(x)\to+\infty$, nên $f\big((1; +\infty)\big)=\mathbb{R}$. Do đó $f$ có hàm ngược $f^{-1}:\mathbb{R}\to(1; +\infty)$.

Giải $y=\ln(x-1)+2$ theo $x$:
$$\ln(x-1)=y-2\iff x-1=e^{y-2}\iff x=e^{y-2}+1.$$

Vậy hàm ngược là $f^{-1}(x)=e^{x-2}+1$, xác định trên $\mathbb{R}$.
:::

## Các hàm lượng giác ngược

Hàm $\sin$ không phải song ánh trên $\mathbb{R}$: mỗi giá trị trong $[-1; 1]$ được nhận vô số lần. Muốn có hàm ngược, ta **hạn chế** $\sin$ trên một khoảng mà nó đồng biến và nhận đủ mọi giá trị từ $-1$ đến $1$. Quy ước chung là khoảng $\left[-\dfrac\pi2; \dfrac\pi2\right]$. Đó chính là quy tắc mà máy tính đã dùng khi trả về $30^\circ$.

:::definition Hàm lượng giác ngược
- $y=\arcsin x\iff \sin y=x$ và $-\dfrac\pi2\le y\le\dfrac\pi2$; xác định với $x\in[-1; 1]$.
- $y=\arccos x\iff \cos y=x$ và $0\le y\le\pi$; xác định với $x\in[-1; 1]$.
- $y=\arctan x\iff \tan y=x$ và $-\dfrac\pi2<y<\dfrac\pi2$; xác định với mọi $x\in\mathbb{R}$.
:::

Máy tính thường viết $\sin^{-1}$ thay cho $\arcsin$. Kí hiệu này nghĩa là hàm ngược, **không** phải $\dfrac{1}{\sin x}$.

:::graph Đồ thị $y=\arctan x$ và hai tiệm cận ngang $y=\pm\dfrac\pi2$
alt: Đường cong arctan đi lên qua gốc toạ độ, tiến dần tới đường y bằng pi chia 2 bên phải và y bằng âm pi chia 2 bên trái
x: -6..6
y: -2..2
plot: arctan(x)
hline: 1.5708 ; dashed
hline: -1.5708 ; dashed
label: (4, 1.85) "y = π/2"
label: (-4, -1.85) "y = −π/2"
:::

:::example Tính giá trị và một cái bẫy
Tính $\arcsin\left(-\dfrac12\right)$, $\arccos\left(-\dfrac{\sqrt2}{2}\right)$, $\arctan\sqrt3$ và $\arcsin\left(\sin\dfrac{5\pi}{6}\right)$.

**Lời giải.** Ta tìm góc nằm trong đúng tập giá trị của từng hàm.

Vì $\sin\left(-\dfrac\pi6\right)=-\dfrac12$ và $-\dfrac\pi6\in\left[-\dfrac\pi2; \dfrac\pi2\right]$, nên $\arcsin\left(-\dfrac12\right)=-\dfrac\pi6$.

Vì $\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2}$ và $\dfrac{3\pi}{4}\in[0; \pi]$, nên $\arccos\left(-\dfrac{\sqrt2}{2}\right)=\dfrac{3\pi}{4}$.

Vì $\tan\dfrac\pi3=\sqrt3$ và $\dfrac\pi3\in\left(-\dfrac\pi2; \dfrac\pi2\right)$, nên $\arctan\sqrt3=\dfrac\pi3$.

Với biểu thức cuối, ta có $\sin\dfrac{5\pi}{6}=\dfrac12$, nên $\arcsin\left(\sin\dfrac{5\pi}{6}\right)=\arcsin\dfrac12=\dfrac\pi6$. Kết quả không phải $\dfrac{5\pi}{6}$, vì $\dfrac{5\pi}{6}$ nằm ngoài $\left[-\dfrac\pi2; \dfrac\pi2\right]$.

Vậy bốn giá trị lần lượt là $-\dfrac\pi6$, $\dfrac{3\pi}{4}$, $\dfrac\pi3$ và $\dfrac\pi6$.
:::

Khi cần tính một hàm lượng giác của một hàm lượng giác ngược, cách gọn nhất là vẽ một tam giác vuông, hoặc dùng hệ thức $\sin^2+\cos^2=1$ kèm dấu đúng của góc.

:::example Hàm lượng giác của arctan
Tính $\cos(\arctan2)$.

**Lời giải.** Đặt $\alpha=\arctan2$. Khi đó $\tan\alpha=2$ và $\alpha\in\left(-\dfrac\pi2; \dfrac\pi2\right)$, nên $\cos\alpha>0$.

Từ $1+\tan^2\alpha=\dfrac{1}{\cos^2\alpha}$, ta có $\cos^2\alpha=\dfrac{1}{1+4}=\dfrac15$. Vì $\cos\alpha>0$ nên $\cos\alpha=\dfrac{1}{\sqrt5}$.

Vậy $\cos(\arctan2)=\dfrac{1}{\sqrt5}=\dfrac{\sqrt5}{5}$.
:::

## Hàm hyperbolic

Ba hàm số sau được ghép từ $e^x$ và $e^{-x}$, nhưng lại có nhiều tính chất giống hàm lượng giác, nên gọi là các hàm hyperbolic:
$$\sinh x=\frac{e^x-e^{-x}}{2},\qquad \cosh x=\frac{e^x+e^{-x}}{2},\qquad \tanh x=\frac{\sinh x}{\cosh x}.$$
Hệ thức cơ bản của chúng là $\cosh^2x-\sinh^2x=1$, nghe như $\cos^2x+\sin^2x=1$ nhưng với một dấu trừ. Hàm $\sinh$ đồng biến trên $\mathbb{R}$, nên có hàm ngược $\operatorname{arsinh}x=\ln\left(x+\sqrt{x^2+1}\right)$.

Điều làm $\cosh$ nổi tiếng là một sợi dây mềm, đồng chất, treo hai đầu luôn võng xuống thành đường $y=a\cosh\dfrac xa$, gọi là **đường dây xích**. Đó là hình dạng của dây điện giữa hai cột hay sợi xích chắn ở bãi đỗ xe.

:::example Độ võng của dây cáp
Một dây cáp treo giữa hai cột cao bằng nhau, cách nhau $40$ m. Chọn hệ trục sao cho dây có dạng $y=50\cosh\dfrac{x}{50}$ với $x\in[-20; 20]$ (đơn vị mét). Tính độ võng của dây, tức là hiệu độ cao giữa điểm treo và điểm thấp nhất (làm tròn đến hàng phần trăm).

**Lời giải.** Hàm $\cosh$ chẵn và đồng biến trên $[0; +\infty)$, nên điểm thấp nhất của dây ở $x=0$, với $y(0)=50\cosh0=50$. Hai điểm treo ở $x=\pm20$, có độ cao
$$y(20)=50\cosh0{,}4=50\cdot\frac{e^{0{,}4}+e^{-0{,}4}}{2}\approx50\cdot1{,}081072=54{,}0536.$$

Độ võng là $y(20)-y(0)\approx54{,}0536-50\approx4{,}05$ (m).

Vậy dây cáp võng xuống khoảng $4{,}05$ m so với hai điểm treo.
:::

:::warning Những chỗ hay nhầm
- **$\arcsin(\sin x)=x$ với mọi $x$.** Điều này chỉ đúng khi $x\in\left[-\dfrac\pi2; \dfrac\pi2\right]$. Ngược lại, $\sin(\arcsin x)=x$ đúng với mọi $x\in[-1; 1]$.
- **Đọc $\sin^{-1}x$ là $\dfrac{1}{\sin x}$.** Trên máy tính và trong nhiều sách, $\sin^{-1}$ là $\arcsin$.
- **Rút gọn hàm hợp rồi quên tập xác định ban đầu.** $\left(\sqrt x\right)^2=x$ chỉ khi $x\ge0$.
- **Tìm hàm ngược của hàm không đơn điệu.** Phải hạn chế trên một khoảng đơn điệu trước, như với $\sin$ và $\cos$.
:::

## Các dạng bài thường gặp trong đề thi

Bài này là nền móng cho Giải tích 1: tập xác định, hàm ngược và các hàm lượng giác ngược xuất hiện trong gần như mọi bài giới hạn, đạo hàm và tích phân sau đó. Câu hỏi riêng về chúng thường ngắn, nhưng hay có "bẫy" về miền giá trị.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Tập xác định của hàm hợp | căn, $\ln$, $\arcsin$, phân thức lồng nhau | viết đủ mọi điều kiện: căn bậc chẵn $\geq0$, $\ln$ cần $>0$, $\arcsin$, $\arccos$ cần $[-1;1]$, mẫu $\neq0$; rồi lấy giao |
| Tìm hàm ngược | "chứng minh có hàm ngược và tìm nó" | chứng minh đơn điệu (hoặc song ánh), giải $y=f(x)$ theo $x$, đổi tên biến; nhớ ghi tập xác định của $f^{-1}$ |
| Tính giá trị lượng giác ngược | $\arcsin(\sin a)$ với $a$ ngoài $\left[-\frac\pi2;\frac\pi2\right]$ | đưa $a$ về đúng miền giá trị bằng tính tuần hoàn và đối xứng |
| Hợp với hàm lượng giác | $\cos(\arctan a)$, $\sin(\arccos a)$ | đặt góc $t$, vẽ tam giác vuông hoặc dùng hệ thức cơ bản, chú ý dấu |
| Phương trình lượng giác ngược | $\arctan x+\arctan2x=\frac\pi4$ | lấy $\tan$ hai vế, giải, rồi **thử lại** vì có thể có nghiệm ngoại lai |
| Hàm hyperbolic | $\sinh$, $\cosh$, $e^x\pm e^{-x}$ | viết lại theo $e^x$, đặt $t=e^x>0$ |

:::example Tập xác định của một hàm hợp (đề thi)
Tìm tập xác định của $y=\arcsin\dfrac{x-1}2+\ln\left(4-x^2\right)$.

**Lời giải.** Cần đồng thời hai điều kiện.

$\arcsin u$ xác định khi $-1\leq u\leq1$: $-1\leq\dfrac{x-1}2\leq1\iff-1\leq x\leq3$.

$\ln v$ xác định khi $v>0$: $4-x^2>0\iff-2<x<2$.

Lấy giao: $-1\leq x<2$. Vậy tập xác định là $D=[-1;2)$. Chú ý đầu mút $-1$ được lấy vì $\arcsin(-1)$ có nghĩa, còn đầu mút $2$ bị loại vì $\ln0$ không có nghĩa.
:::

:::example Phương trình chứa arctan và nghiệm ngoại lai (đề thi)
Giải phương trình $\arctan x+\arctan2x=\dfrac\pi4$.

**Lời giải.** Lấy $\tan$ hai vế, dùng công thức cộng:
$$\frac{x+2x}{1-2x^2}=1\iff2x^2+3x-1=0\iff x=\frac{-3\pm\sqrt{17}}4.$$
Phải thử lại, vì phép lấy $\tan$ không phải phép biến đổi tương đương: hai góc có cùng $\tan$ có thể khác nhau một bội của $\pi$.

Với $x=\frac{-3-\sqrt{17}}4\approx-1{,}78<0$, cả $\arctan x$ và $\arctan2x$ đều âm, nên tổng âm, không thể bằng $\frac\pi4$: loại.

Với $x=\frac{-3+\sqrt{17}}4\approx0{,}28$, cả hai góc dương và nhỏ, tổng nằm trong $\left(0;\frac\pi2\right)$ và có $\tan$ bằng $1$, nên bằng $\frac\pi4$: nhận.

Vậy phương trình có đúng một nghiệm $x=\dfrac{\sqrt{17}-3}4$. Đồ thị dưới cho thấy vế trái là hàm đồng biến, nên chỉ cắt đường $y=\frac\pi4$ đúng một lần.
:::

:::graph Hàm $y=\arctan x+\arctan2x$ đồng biến nên cắt đường $y=\dfrac\pi4$ đúng một lần
alt: Đồ thị tăng dần từ gần âm pi xuống bên trái đến gần pi bên phải, cắt đường nằm ngang y bằng pi phần tư tại một điểm duy nhất có hoành độ khoảng 0,28
x: -4..4
y: -3.2..3.2
plot: arctan(x)+arctan(2*x) ; -4..4
hline: 0.7854 ; dashed
point: (0.2808, 0.7854) "nghiệm"
:::

## Thuật ngữ

:::terms
- hàm hợp | composite function
- hàm ngược | inverse function
- đơn điệu thực sự | strictly monotonic
- tập xác định / tập giá trị | domain / range
- hàm lượng giác ngược | inverse trigonometric function
- hàm hyperbolic | hyperbolic function
- đường dây xích | catenary
- tiệm cận ngang | horizontal asymptote
:::

## Tóm tắt

- $(f\circ g)(x)=f\big(g(x)\big)$, xác định khi $g(x)$ xác định và nằm trong tập xác định của $f$.
- Hàm liên tục, đơn điệu thực sự trên một khoảng thì có hàm ngược; hai đồ thị đối xứng qua $y=x$.
- $\arcsin: [-1; 1]\to\left[-\frac\pi2; \frac\pi2\right]$, $\arccos: [-1; 1]\to[0; \pi]$, $\arctan:\mathbb{R}\to\left(-\frac\pi2; \frac\pi2\right)$.
- $\cosh^2x-\sinh^2x=1$; dây treo hai đầu có dạng $y=a\cosh\frac xa$.

## Luyện tập

Bạn thử tự viết vài dòng nháp trước khi mở lời giải; chỗ nào thấy vướng chính là chỗ đáng xem kĩ nhất.

:::exercise
Cho $f(x)=\dfrac{1}{x-2}$ và $g(x)=x^2+1$. Tìm $f\circ g$, $g\circ f$ và tập xác định của mỗi hàm.

::hint
**Kiến thức:** $(f\circ g)(x)=f\big(g(x)\big)$; mẫu số phải khác $0$.

**Gợi ý các bước:**
1. Thay $g(x)$ vào chỗ của $x$ trong $f$.
2. Tìm các giá trị làm mẫu bằng $0$.

::solution
Ta có
$$(f\circ g)(x)=\frac{1}{(x^2+1)-2}=\frac{1}{x^2-1}.$$
Hàm này xác định khi $x^2-1\neq0$, tức là $x\neq\pm1$.

Ta có
$$(g\circ f)(x)=\left(\frac{1}{x-2}\right)^2+1.$$
Hàm này xác định khi $x\neq2$.

Vậy $(f\circ g)(x)=\dfrac{1}{x^2-1}$ với tập xác định $\mathbb{R}\setminus\{-1; 1\}$, và $(g\circ f)(x)=\dfrac{1}{(x-2)^2}+1$ với tập xác định $\mathbb{R}\setminus\{2\}$.

**Đáp số.** $\dfrac{1}{x^2-1}$ trên $\mathbb{R}\setminus\{\pm1\}$; $\dfrac{1}{(x-2)^2}+1$ trên $\mathbb{R}\setminus\{2\}$.
:::

:::exercise
Tìm hàm ngược của hàm số $f(x)=\dfrac{3x-1}{x+2}$, $f:\mathbb{R}\setminus\{-2\}\to\mathbb{R}\setminus\{3\}$.

::hint
**Kiến thức:** giải $y=f(x)$ theo $x$.

**Gợi ý các bước:**
1. Nhân chéo rồi gom các số hạng chứa $x$ về một vế.
2. Chia cho hệ số của $x$, chú ý điều kiện $y\neq3$.

::solution
Với $y\neq3$, giải phương trình $y=\dfrac{3x-1}{x+2}$ theo $x\neq-2$:
$$y(x+2)=3x-1\iff yx-3x=-1-2y\iff x(y-3)=-(2y+1)\iff x=\frac{2y+1}{3-y}.$$

Giá trị này khác $-2$, vì $\dfrac{2y+1}{3-y}=-2$ dẫn đến $2y+1=2y-6$, vô lí. Do đó với mỗi $y\neq3$ có đúng một $x$, nên $f$ là song ánh.

Vậy $f^{-1}(x)=\dfrac{2x+1}{3-x}$, với $x\neq3$.

**Đáp số.** $f^{-1}(x)=\dfrac{2x+1}{3-x}$.
:::

:::exercise
Tính $\arcsin\dfrac{\sqrt3}{2}$, $\arccos\left(-\dfrac12\right)$, $\arctan(-1)$ và $\arccos\left(\cos\dfrac{4\pi}{3}\right)$.

::hint
**Kiến thức:** tập giá trị của $\arcsin$, $\arccos$, $\arctan$.

**Gợi ý các bước:**
1. Tìm góc có giá trị lượng giác đã cho nằm trong đúng tập giá trị.
2. Với biểu thức cuối, tính $\cos\dfrac{4\pi}{3}$ trước.

::solution
Vì $\sin\dfrac\pi3=\dfrac{\sqrt3}{2}$ và $\dfrac\pi3\in\left[-\dfrac\pi2; \dfrac\pi2\right]$ nên $\arcsin\dfrac{\sqrt3}{2}=\dfrac\pi3$.

Vì $\cos\dfrac{2\pi}{3}=-\dfrac12$ và $\dfrac{2\pi}{3}\in[0; \pi]$ nên $\arccos\left(-\dfrac12\right)=\dfrac{2\pi}{3}$.

Vì $\tan\left(-\dfrac\pi4\right)=-1$ và $-\dfrac\pi4\in\left(-\dfrac\pi2; \dfrac\pi2\right)$ nên $\arctan(-1)=-\dfrac\pi4$.

Ta có $\cos\dfrac{4\pi}{3}=-\dfrac12$, nên $\arccos\left(\cos\dfrac{4\pi}{3}\right)=\arccos\left(-\dfrac12\right)=\dfrac{2\pi}{3}$.

Vậy bốn giá trị là $\dfrac\pi3$, $\dfrac{2\pi}{3}$, $-\dfrac\pi4$ và $\dfrac{2\pi}{3}$.

**Đáp số.** $\dfrac\pi3$; $\dfrac{2\pi}{3}$; $-\dfrac\pi4$; $\dfrac{2\pi}{3}$.
:::

:::exercise
Tính $\sin\left(\arccos\left(-\dfrac35\right)\right)$ và $\tan\left(\arcsin\dfrac{5}{13}\right)$.

::hint
**Kiến thức:** $\sin^2\alpha+\cos^2\alpha=1$; dấu của hàm lượng giác trên tập giá trị của hàm ngược.

**Gợi ý các bước:**
1. Đặt $\alpha=\arccos\left(-\dfrac35\right)\in[0; \pi]$, nên $\sin\alpha\ge0$.
2. Đặt $\beta=\arcsin\dfrac5{13}\in\left[-\dfrac\pi2; \dfrac\pi2\right]$, nên $\cos\beta\ge0$.

::solution
Đặt $\alpha=\arccos\left(-\dfrac35\right)$. Khi đó $\cos\alpha=-\dfrac35$ và $\alpha\in[0; \pi]$, nên $\sin\alpha\ge0$. Do đó
$$\sin\alpha=\sqrt{1-\frac{9}{25}}=\frac45.$$

Đặt $\beta=\arcsin\dfrac5{13}$. Khi đó $\sin\beta=\dfrac5{13}$ và $\beta\in\left[-\dfrac\pi2; \dfrac\pi2\right]$, nên $\cos\beta\ge0$. Do đó
$$\cos\beta=\sqrt{1-\frac{25}{169}}=\frac{12}{13},\qquad \tan\beta=\frac{\sin\beta}{\cos\beta}=\frac{5}{12}.$$

Vậy $\sin\left(\arccos\left(-\dfrac35\right)\right)=\dfrac45$ và $\tan\left(\arcsin\dfrac5{13}\right)=\dfrac5{12}$.

**Đáp số.** $\dfrac45$; $\dfrac5{12}$.
:::

:::exercise
Chứng minh rằng với mọi $x>0$, $\arctan x+\arctan\dfrac1x=\dfrac\pi2$.

::hint
**Kiến thức:** trong tam giác vuông, hai góc nhọn phụ nhau; $\tan$ của một góc nhọn bằng cạnh đối chia cạnh kề.

**Gợi ý các bước:**
1. Vẽ tam giác vuông có hai cạnh góc vuông $1$ và $x$.
2. Viết hai góc nhọn bằng $\arctan$.

::solution
Xét tam giác $ABC$ vuông tại $C$ với $BC=x$ và $AC=1$. Hai góc $A$ và $B$ là góc nhọn và $A+B=\dfrac\pi2$.

Ta có $\tan A=\dfrac{BC}{AC}=x$ và $\tan B=\dfrac{AC}{BC}=\dfrac1x$. Vì $A$, $B$ nằm trong $\left(0; \dfrac\pi2\right)\subset\left(-\dfrac\pi2; \dfrac\pi2\right)$, nên $A=\arctan x$ và $B=\arctan\dfrac1x$.

Do đó $\arctan x+\arctan\dfrac1x=A+B=\dfrac\pi2$.

Vậy đẳng thức đúng với mọi $x>0$. (Với $x<0$, tổng bằng $-\dfrac\pi2$.)

**Đáp số.** Đã chứng minh.
:::

:::exercise
Giải các phương trình:

a) $\arcsin(2x-1)=\dfrac\pi6$;

b) $\arctan\left(x^2-1\right)=\dfrac\pi4$.

::hint
**Kiến thức:** $\arcsin u=\alpha$ với $\alpha\in\left[-\frac\pi2; \frac\pi2\right]$ khi và chỉ khi $u=\sin\alpha$; tương tự với $\arctan$.

**Gợi ý các bước:**
1. Lấy $\sin$ (hoặc $\tan$) hai vế.
2. Giải phương trình đại số nhận được.

::solution
a) Vì $\dfrac\pi6\in\left[-\dfrac\pi2; \dfrac\pi2\right]$, phương trình tương đương với $2x-1=\sin\dfrac\pi6=\dfrac12$. Suy ra $x=\dfrac34$.

b) Vì $\dfrac\pi4\in\left(-\dfrac\pi2; \dfrac\pi2\right)$, phương trình tương đương với $x^2-1=\tan\dfrac\pi4=1$, tức là $x^2=2$. Suy ra $x=\pm\sqrt2$.

Vậy a) $x=\dfrac34$; b) $x=\sqrt2$ hoặc $x=-\sqrt2$.

**Đáp số.** a) $x=\dfrac34$; b) $x=\pm\sqrt2$.
:::

:::exercise
Chứng minh $f(x)=e^{2x}+1$ có hàm ngược và tìm hàm ngược đó, kèm tập xác định.

::hint
**Kiến thức:** hàm đồng biến thực sự thì có hàm ngược; tập xác định của $f^{-1}$ là tập giá trị của $f$.

**Các bước:**
1. Xét tính đơn điệu và tập giá trị của $f$.
2. Giải $y=e^{2x}+1$ theo $x$.

::solution
$f'(x)=2e^{2x}>0$ nên $f$ đồng biến trên $\mathbb R$, do đó là song ánh từ $\mathbb R$ lên tập giá trị $(1;+\infty)$ (vì $e^{2x}$ nhận mọi giá trị dương). Giải $y=e^{2x}+1$: $e^{2x}=y-1$, $x=\frac12\ln(y-1)$.

**Đáp số.** $f^{-1}(x)=\dfrac12\ln(x-1)$, xác định trên $(1;+\infty)$.
:::

:::exercise
Tính $\arcsin(\sin10)$ (góc đo bằng radian).

::hint
**Kiến thức:** $\arcsin(\sin a)=a$ chỉ khi $a\in\left[-\frac\pi2;\frac\pi2\right]$; với góc khác, phải tìm góc trong khoảng ấy có cùng giá trị sin.

**Các bước:**
1. So sánh $10$ với các bội của $\pi\approx3{,}14$: $3\pi\approx9{,}42$.
2. Dùng $\sin(3\pi+t)=-\sin t$.

::solution
Viết $10=3\pi+t$ với $t=10-3\pi\approx0{,}58$. Khi đó $\sin10=\sin(3\pi+t)=-\sin t=\sin(-t)$. Góc $-t=3\pi-10\approx-0{,}58$ nằm trong $\left[-\frac\pi2;\frac\pi2\right]$, nên
$$\arcsin(\sin10)=3\pi-10.$$
Một lỗi rất hay gặp là trả lời $10$; nhưng $\arcsin$ chỉ cho giá trị trong $\left[-\frac\pi2;\frac\pi2\right]$, mà $10$ nằm ngoài khoảng đó.

**Đáp số.** $3\pi-10$.
:::

:::exercise Vận dụng
Một bức tranh cao $1{,}5$ m treo trên tường, mép dưới của tranh cao hơn tầm mắt người xem $0{,}5$ m. Người xem đứng cách tường $x$ mét. Góc nhìn bức tranh (góc giữa hai tia nhìn tới mép dưới và mép trên) là
$$\theta(x)=\arctan\frac2x-\arctan\frac{0{,}5}{x}.$$
Tính $\theta$ khi người xem đứng cách tường $1$ m và $2$ m (làm tròn đến hàng phần mười của độ). Đứng ở vị trí nào thì thấy tranh "lớn" hơn?

::hint
**Kiến thức:** tia nhìn tới mép trên lên cao $0{,}5+1{,}5=2$ m so với tầm mắt; góc tạo bởi tia nhìn và phương ngang là $\arctan\dfrac{\text{độ cao}}{x}$.

**Gợi ý các bước:**
1. Thay $x=1$ rồi $x=2$.
2. So sánh hai góc.

::solution
Tia nhìn tới mép trên hợp với phương ngang góc $\arctan\dfrac2x$, tia nhìn tới mép dưới hợp với phương ngang góc $\arctan\dfrac{0{,}5}{x}$. Góc nhìn bức tranh là hiệu hai góc ấy.

Với $x=1$: $\theta(1)=\arctan2-\arctan0{,}5\approx63{,}43^\circ-26{,}57^\circ\approx36{,}9^\circ$.

Với $x=2$: $\theta(2)=\arctan1-\arctan0{,}25\approx45^\circ-14{,}04^\circ\approx31{,}0^\circ$.

Vậy đứng cách tường $1$ m thì góc nhìn khoảng $36{,}9^\circ$, lớn hơn góc $31{,}0^\circ$ khi đứng cách $2$ m, nên tranh trông "lớn" hơn. Ở bài khảo sát hàm số, bạn sẽ tìm được khoảng cách cho góc nhìn lớn nhất.

**Đáp số.** $\theta(1)\approx36{,}9^\circ$; $\theta(2)\approx31{,}0^\circ$; đứng cách $1$ m.
:::

:::exercise Thử thách
a) Chứng minh rằng $\cosh^2x-\sinh^2x=1$ với mọi $x\in\mathbb{R}$.

b) Chứng minh hàm $\cosh$ có hàm ngược trên $[0; +\infty)$ và tìm công thức của hàm ngược $\cosh^{-1}:[1; +\infty)\to[0; +\infty)$.

::hint
**Kiến thức:** định nghĩa $\cosh$, $\sinh$ qua $e^x$; giải phương trình bậc hai theo ẩn $t=e^x$.

**Gợi ý các bước:**
1. Câu a): khai triển hai bình phương.
2. Câu b): đặt $t=e^x\ge1$, giải $t^2-2yt+1=0$ rồi chọn nghiệm $t\ge1$.

::solution
a) Ta có
$$\cosh^2x-\sinh^2x=\frac{e^{2x}+2+e^{-2x}}{4}-\frac{e^{2x}-2+e^{-2x}}{4}=\frac44=1.$$

b) Với $0\le x_1<x_2$, ta có $\cosh x_2-\cosh x_1=\dfrac{(e^{x_2}-e^{x_1})(1-e^{-x_1-x_2})}{2}>0$, vì $e^{x_2}>e^{x_1}$ và $e^{-x_1-x_2}<1$. Do đó $\cosh$ đồng biến thực sự và liên tục trên $[0; +\infty)$, với $\cosh0=1$ và $\cosh x\to+\infty$ khi $x\to+\infty$. Vậy $\cosh$ là song ánh từ $[0; +\infty)$ lên $[1; +\infty)$.

Cho $y\ge1$, giải $y=\dfrac{e^x+e^{-x}}{2}$ với $x\ge0$. Đặt $t=e^x\ge1$, ta được $t^2-2yt+1=0$, nên
$$t=y\pm\sqrt{y^2-1}.$$

Hai nghiệm có tích bằng $1$, nên nghiệm $y-\sqrt{y^2-1}\le1$ và nghiệm $y+\sqrt{y^2-1}\ge1$. Vì $t\ge1$, ta chọn $t=y+\sqrt{y^2-1}$, suy ra $x=\ln\left(y+\sqrt{y^2-1}\right)$.

Vậy $\cosh^{-1}x=\ln\left(x+\sqrt{x^2-1}\right)$ với $x\ge1$.

**Đáp số.** a) Đã chứng minh; b) $\cosh^{-1}x=\ln\left(x+\sqrt{x^2-1}\right)$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Tập giá trị của hàm số $y=\arcsin x$ là
A. $[-1; 1]$.
B. $[0; \pi]$.
C. $\left[-\dfrac\pi2; \dfrac\pi2\right]$.
D. $\left(-\dfrac\pi2; \dfrac\pi2\right)$.
::key C
$\arcsin$ là hàm ngược của $\sin$ hạn chế trên đoạn $\left[-\frac\pi2; \frac\pi2\right]$. Phương án A là tập xác định, phương án B là tập giá trị của $\arccos$.

::mc TH
Giá trị của $\arccos\left(-\dfrac{\sqrt3}{2}\right)$ là
A. $-\dfrac\pi6$.
B. $\dfrac{5\pi}{6}$.
C. $\dfrac{2\pi}{3}$.
D. $\dfrac\pi6$.
::key B
Cần góc trong $[0; \pi]$ có $\cos$ bằng $-\frac{\sqrt3}{2}$, đó là $\frac{5\pi}{6}$. Phương án A sai vì $\arccos$ không nhận giá trị âm.

::mc TH
Cho $f(x)=2x+3$ và $g(x)=x^2$. Giá trị của $(g\circ f)(1)$ là
A. $5$.
B. $11$.
C. $16$.
D. $25$.
::key D
$(g\circ f)(1)=g\big(f(1)\big)=g(5)=25$. Phương án A là $(f\circ g)(1)=f(1)=5$, tức là hợp theo thứ tự ngược.

::mc VD
Hàm ngược của hàm số $f(x)=e^{2x}-1$, $f:\mathbb{R}\to(-1; +\infty)$, là
A. $f^{-1}(x)=\dfrac12\ln(x+1)$.
B. $f^{-1}(x)=\ln(2x+1)$.
C. $f^{-1}(x)=2\ln(x+1)$.
D. $f^{-1}(x)=\dfrac12\ln x+1$.
::key A
Từ $y=e^{2x}-1$ ta có $e^{2x}=y+1$, nên $x=\frac12\ln(y+1)$.

::tf NB TH TH VD
Cho hàm số $f(x)=\arctan x$. Xét tính đúng sai của các mệnh đề sau:
a) Tập xác định của $f$ là $\mathbb{R}$.
b) Tập giá trị của $f$ là $\left[-\dfrac\pi2; \dfrac\pi2\right]$.
c) $f$ là hàm số lẻ.
d) $\arctan\left(\tan\dfrac{3\pi}{4}\right)=\dfrac{3\pi}{4}$.
::key Đ S Đ S
a) Đúng. b) Sai: tập giá trị là khoảng mở $\left(-\frac\pi2; \frac\pi2\right)$, vì $\tan$ không xác định tại $\pm\frac\pi2$. c) Đúng: $\arctan(-x)=-\arctan x$. d) Sai: $\tan\frac{3\pi}{4}=-1$, nên kết quả là $-\frac\pi4$.

::sa TH
Tính giá trị của biểu thức $4\sin\left(\arccos0{,}6\right)$.
::key 3,2
$\arccos0{,}6\in[0; \pi]$ nên $\sin$ của nó không âm và bằng $\sqrt{1-0{,}36}=0{,}8$. Do đó biểu thức bằng $4\cdot0{,}8=3{,}2$.

::sa VD
Sợi xích chắn ở cổng một bãi đỗ xe treo giữa hai cột cách nhau $20$ m và có dạng $y=25\cosh\dfrac{x}{25}$ với $x\in[-10; 10]$ (đơn vị mét). Xích võng xuống bao nhiêu mét so với hai điểm treo (làm tròn kết quả đến hàng phần trăm)?
::key 2,03
Độ võng là $25\cosh0{,}4-25\cosh0=25(\cosh0{,}4-1)\approx25\cdot0{,}081072\approx2{,}03$ m.
:::
